import 'server-only';
import { getDb, isDbConfigured } from './mongodb';
import { classify } from './leads/channels';
import type { PageHit, Visit, VisitEvent } from './leads/types';

const COLLECTION = 'visits';
/** Visits that never became a lead are deleted after this long (stated in /privacy). */
export const VISIT_DAYS = 180;
/** More visits than this in one report are cut to the newest, and the page says so. */
export const VISIT_LIMIT = 20_000;

type Numbered<T> = Record<string, T>;
interface VisitDoc extends Omit<Visit, 'id' | 'pages' | 'events' | 'returning'> {
    _id: string;
    returning?: boolean;
    /** Kept as numbered fields, not a list, so a repeated beacon overwrites itself. */
    pages?: Numbered<PageHit>;
    events?: Numbered<VisitEvent>;
    /** Read by the database's own clean-up; absent once the visit belongs to a lead. */
    expireAt?: Date;
}

export interface VisitBeacon {
    visitId: string;
    visitorId?: string;
    from: {
        utmSource?: string; utmMedium?: string; utmCampaign?: string; utmTerm?: string; utmContent?: string;
        gclid?: string; msclkid?: string; referrer?: string;
    };
    pages: (PageHit & { i: number })[];
    events: (VisitEvent & { i: number })[];
}
export interface VisitContext { userAgent: string; country?: string; city?: string }

let indexed = false;
async function collection() {
    const db = await getDb();
    const col = db.collection<VisitDoc>(COLLECTION);
    if (!indexed) {
        indexed = true;
        Promise.all([
            col.createIndex({ startedAt: -1 }),
            col.createIndex({ vid: 1, startedAt: 1 }),
            col.createIndex({ leadId: 1 }, { sparse: true }),
            col.createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
        ]).catch(() => { indexed = false; });
    }
    return col;
}

export function deviceOf(ua: string): Pick<Visit, 'device' | 'browser' | 'os'> {
    const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ? 'Tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'Phone' : 'Computer';
    const browser = /Edg(A|iOS)?\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
        : /Firefox\/|FxiOS/.test(ua) ? 'Firefox' : /Chrome\/|CriOS/.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
    const os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows'
        : /Mac OS X/.test(ua) ? 'macOS' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
    return { device, browser, os };
}

function toVisit({ _id, pages, events, returning, ...rest }: VisitDoc): Visit {
    const doc = { ...rest };
    delete doc.expireAt;
    const inOrder = <T>(items?: Numbered<T>) =>
        Object.entries(items ?? {}).sort((a, b) => Number(a[0]) - Number(b[0])).map(([, item]) => item);
    return {
        ...doc, id: _id, returning: Boolean(returning),
        pages: inOrder(pages).map((p) => ({ p: p.p, at: p.at, s: p.s ?? 0, d: p.d ?? 0 })),
        events: inOrder(events),
    };
}

export async function recordVisit(beacon: VisitBeacon, context: VisitContext): Promise<void> {
    const col = await collection();
    const now = new Date().toISOString();
    const { from } = beacon;
    const startedAt = [...beacon.pages, ...beacon.events].reduce((min, x) => (x.at < min ? x.at : min), now);

    const $set: Record<string, unknown> = {};
    const $min: Record<string, unknown> = {};
    const $max: Record<string, unknown> = { lastAt: now };
    for (const { i, p, at, s, d } of beacon.pages) {
        $set[`pages.${i}.p`] = p;
        $min[`pages.${i}.at`] = at;
        $max[`pages.${i}.s`] = s;
        $max[`pages.${i}.d`] = d;
    }
    for (const { i, ...event } of beacon.events) $set[`events.${i}`] = event;

    const update = {
        ...(Object.keys($set).length ? { $set } : {}),
        ...(Object.keys($min).length ? { $min } : {}),
        $max,
        $setOnInsert: Object.fromEntries(Object.entries({
            vid: beacon.visitorId,
            startedAt,
            ...classify({ ...from, userAgent: context.userAgent }),
            medium: from.utmMedium, campaign: from.utmCampaign, term: from.utmTerm, content: from.utmContent,
            referrer: from.referrer, country: context.country, city: context.city,
            ...deviceOf(context.userAgent),
            expireAt: new Date(Date.now() + VISIT_DAYS * 86_400_000),
        }).filter(([, value]) => value !== undefined)),
    };
    const write = () => col.updateOne({ _id: beacon.visitId }, update, { upsert: true });
    // Two first beacons can race to create the visit; the loser simply tries again.
    const result = await write().catch((err: { code?: number }) => {
        if (err?.code === 11000) return write();
        throw err;
    });
    if (result.upsertedCount !== 1) return;

    // First beacon of a visit: is this someone we have seen, or already know by name?
    const vid = beacon.visitorId;
    const db = await getDb();
    const [earlier, lead] = await Promise.all([
        vid ? col.findOne({ vid, _id: { $ne: beacon.visitId } }, { projection: { _id: 1 } }) : null,
        db.collection('contact_submissions').findOne(
            { $or: [{ visitId: beacon.visitId }, ...(vid ? [{ visitorId: vid }] : [])] },
            { projection: { _id: 1 }, sort: { createdAt: -1 } },
        ),
    ]);
    if (earlier || lead) {
        await col.updateOne({ _id: beacon.visitId }, {
            $set: { ...(earlier ? { returning: true } : {}), ...(lead ? { leadId: String(lead._id) } : {}) },
            ...(lead ? { $unset: { expireAt: '' } } : {}),
        });
    }
}

/** Every visit by the browser that sent a lead, oldest first. */
export async function visitsOf(ids: { visitId?: string; visitorId?: string }): Promise<Visit[]> {
    const $or = [
        ...(ids.visitId ? [{ _id: ids.visitId }] : []),
        ...(ids.visitorId ? [{ vid: ids.visitorId }] : []),
    ];
    if ($or.length === 0 || !isDbConfigured()) return [];
    const col = await collection();
    return (await col.find({ $or }).sort({ startedAt: 1 }).limit(100).toArray()).map(toVisit);
}

/** Tie visits to a lead and keep them for as long as the lead is kept. */
export async function claimVisits(leadId: string, ids: { visitId?: string; visitorId?: string }): Promise<void> {
    const $or = [
        ...(ids.visitId ? [{ _id: ids.visitId }] : []),
        ...(ids.visitorId ? [{ vid: ids.visitorId }] : []),
    ];
    if ($or.length === 0) return;
    const col = await collection();
    await col.updateMany({ $or }, { $set: { leadId }, $unset: { expireAt: '' } });
}

/** Deleting a lead deletes the browsing history that identified them. */
export async function deleteVisitsOf(leadId: string): Promise<void> {
    const col = await collection();
    await col.deleteMany({ leadId });
}

/** The visit behind a "Ref: 7F3A2C" code in a WhatsApp message. */
export async function visitByRef(ref: string): Promise<Visit | null> {
    const code = ref.trim().toLowerCase().replace(/^ref:?\s*/, '');
    if (!/^[0-9a-f]{6}$/.test(code)) return null;
    const col = await collection();
    const doc = await col.findOne({ _id: { $regex: `^${code}` } }, { sort: { startedAt: -1 } });
    return doc ? toVisit(doc) : null;
}

export async function getVisits(from: Date, to: Date): Promise<{ visits: Visit[]; cut: boolean }> {
    if (!isDbConfigured()) return { visits: [], cut: false };
    const col = await collection();
    const docs = await col
        .find({ startedAt: { $gte: from.toISOString(), $lt: to.toISOString() } })
        .sort({ startedAt: -1 })
        .limit(VISIT_LIMIT + 1)
        .toArray();
    return { visits: docs.slice(0, VISIT_LIMIT).map(toVisit), cut: docs.length > VISIT_LIMIT };
}

export async function getVisit(id: string): Promise<Visit | null> {
    if (!/^[0-9a-f]{32}$/.test(id)) return null;
    const col = await collection();
    const doc = await col.findOne({ _id: id });
    return doc ? toVisit(doc) : null;
}

/** Visits with activity in the last few minutes. */
export async function liveVisits(minutes = 5): Promise<Visit[]> {
    if (!isDbConfigured()) return [];
    const col = await collection();
    const since = new Date(Date.now() - minutes * 60_000).toISOString();
    return (await col.find({ lastAt: { $gte: since } }).sort({ lastAt: -1 }).limit(50).toArray()).map(toVisit);
}
