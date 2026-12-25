import 'server-only';
import { ObjectId, type WithId } from 'mongodb';
import { getDb, isDbConfigured } from './mongodb';
import { classify, type Channel } from './leads/channels';
import { dayLabel } from './leads/format';
import { scoreLead, type ScoreReason } from './leads/score';
import {
    CONTACT_TYPES, LOST_REASONS, STAGE_LABELS, money, stageOf,
    type Activity, type ActivityType, type Currency, type LeadRecord, type LeadStatus, type LostReason, type Touch,
} from './leads/types';
import type { CleanUpdate } from './leads/validate';
import { deadline } from './deadline';
import { claimVisits, deleteVisitsOf, visitsOf } from './visitStore';

const COLLECTION = 'contact_submissions';

// Pipeline: new → contacted → qualified → proposal → won/lost.
// 'closed' is the legacy terminal status from before the pipeline existed.
export type { LeadStatus };
export type EmailStatus = 'sent' | 'failed' | 'pending';

export interface LeadNote {
    id: string;
    text: string;
    createdAt: string;
}

export interface ContactSubmissionInput {
    name: string;
    email: string;
    phone?: string;
    /** Optional preferred call slot (step 2 of the lead form). */
    preferredDate?: string;
    preferredTime?: string;
    timezone: string;
    /** What they need (LEAD_NEEDS value in src/data/site.ts). */
    need?: string;
    /** Budget band (LEAD_BUDGETS value). Added in step 2. */
    budget?: string;
    /** Timeline (LEAD_TIMELINES value). Added in step 2. */
    timeline?: string;
    /** Which CTA opened the form, e.g. "Hero Primary Button". */
    ctaSource?: string;
    /** Google Ads click id, when present on the landing URL. */
    gclid?: string;
    msclkid?: string;
    /** ISO time the visitor completed the optional step 2. */
    qualifiedAt?: string;
    projectDetails?: string;
    /** Page path the form was submitted from (e.g. "/services/ai-agents-automation"). */
    sourcePath?: string;
    userAgent?: string;
    // First-touch marketing attribution (captured client-side) + geo (server-side).
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmTerm?: string;
    utmContent?: string;
    referrer?: string;
    landingPage?: string;
    country?: string;
    city?: string;
    region?: string;
    ip?: string;
    /** Browser language, e.g. "en-IN". */
    language?: string;
    // Session engagement before submitting (client-tracked).
    pagesVisited?: string[];
    pageCount?: number;
    sessionSeconds?: number;
    // Automated enrichment.
    emailType?: 'business' | 'personal';
    companyDomain?: string;
    /** 0–100 automated fit/engagement score. */
    leadScore?: number;
    /** The project text was written by one of our tools, so it says nothing about effort. */
    prefilled?: boolean;
    /** The visit the form was sent from, and the browser it came from (src/lib/journey.ts). */
    visitId?: string;
    visitorId?: string;
    /** 'manual' when added by hand in the admin. Absent on form leads. */
    origin?: 'manual';
    /** Hand-added leads: how they got in touch, as told. */
    reachedBy?: string;
    channel?: Channel;
    source?: string;
    firstTouch?: Touch;
    lastTouch?: Touch;
    visitCount?: number;
    /** Test or spam: kept, but left out of every number. */
    excluded?: boolean;
    company?: string;
}

export interface ContactSubmission extends ContactSubmissionInput {
    id: string;
    status: LeadStatus;
    emailStatus: EmailStatus;
    emailAttempts: number;
    lastEmailError?: string;
    emailSentAt?: string;
    createdAt: string;
    updatedAt: string;
    /** Starred / high-priority flag. */
    priority?: boolean;
    /** Estimated deal value, in `valueCurrency` (USD on leads from before it was stored). */
    value?: number;
    valueCurrency?: Currency;
    /** First time anyone got back to them. */
    firstContactedAt?: string;
    /** When the lead entered its current stage. */
    stageAt?: string;
    lostReason?: LostReason;
    activities?: Activity[];
    repeatOf?: string;
    /** ISO date (yyyy-mm-dd) the next follow-up is due. */
    followUpAt?: string;
    notes?: LeadNote[];
}

type SubmissionDoc = Omit<ContactSubmission, 'id'>;

let indexesEnsured = false;

async function collection() {
    const db = await getDb();
    const col = db.collection<SubmissionDoc>(COLLECTION);
    if (!indexesEnsured) {
        indexesEnsured = true;
        Promise.all([
            col.createIndex({ createdAt: -1 }),
            col.createIndex({ status: 1, createdAt: -1 }),
            col.createIndex({ emailStatus: 1 }),
            col.createIndex({ email: 1 }),
            col.createIndex({ visitorId: 1 }, { sparse: true }),
            col.createIndex({ visitId: 1 }, { sparse: true }),
        ]).catch(() => { indexesEnsured = false; });
    }
    return col;
}

function toSubmission(doc: WithId<SubmissionDoc>): ContactSubmission {
    const { _id, ...rest } = doc;
    return { id: _id.toHexString(), ...rest };
}

const REPEAT_DAYS = 30;
const digits = (phone?: string) => (phone ?? '').replace(/\D/g, '').slice(-10);

/** An earlier lead by the same person: same email, or the same phone when both left one. */
/** Extras must never hold up saving a lead: too slow or broken means going on without. */
const LOOKUP_MS = 2_500;

async function findRepeat(email: string, phone?: string): Promise<string | undefined> {
    const col = await collection();
    const since = new Date(Date.now() - REPEAT_DAYS * 86_400_000).toISOString();
    const recent = await col
        .find({ createdAt: { $gte: since }, excluded: { $ne: true } }, { projection: { email: 1, phone: 1, repeatOf: 1 } })
        .sort({ createdAt: 1 })
        .toArray();
    const tail = digits(phone);
    const match = recent.find((l) =>
        (email && l.email?.toLowerCase() === email.toLowerCase()) || (tail.length === 10 && digits(l.phone) === tail));
    return match ? match.repeatOf ?? match._id.toHexString() : undefined;
}

/** First and last touch, from the visits themselves when we have them. */
async function touches(input: ContactSubmissionInput, now: string): Promise<Partial<SubmissionDoc>> {
    const visits = await deadline(LOOKUP_MS, visitsOf(input)).catch(() => []);
    const direct = classify(input);
    const fromForm: Touch = { ...direct, campaign: input.utmCampaign, landing: input.landingPage, at: now };
    const asTouch = (v: (typeof visits)[number]): Touch =>
        ({ channel: v.channel, source: v.source, campaign: v.campaign, landing: v.pages[0]?.p, at: v.startedAt });
    // A visit typed in directly says nothing about where someone found us, so it
    // never hides an earlier or later visit that does.
    const named = visits.filter((v) => v.channel !== 'direct');
    const first = named[0] ?? visits[0];
    const last = named[named.length - 1] ?? visits[visits.length - 1];
    // The same goes for the form's own record of the session, when it knows better.
    const known = named.length === 0 && direct.channel !== 'direct';
    const firstTouch = first && !known ? asTouch(first) : fromForm;
    const lastTouch = last && !known ? asTouch(last) : fromForm;
    return {
        firstTouch, lastTouch, channel: firstTouch.channel, source: firstTouch.source,
        visitCount: visits.length || undefined,
    };
}

const activity = (type: ActivityType, text: string, at = new Date().toISOString()): Activity =>
    ({ id: new ObjectId().toHexString(), type, at, text });

/** Remove undefined values: the driver would store them as null. */
const compact = <T extends object>(doc: T): T =>
    Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined)) as T;

/** What we were told, unless the linked visits show where the person really found us. */
async function manualTouches(input: ContactSubmissionInput, now: string) {
    const told: Touch = { channel: input.channel!, source: input.source!, at: now };
    const seen = input.visitId ? await touches(input, now) : undefined;
    return seen?.firstTouch && seen.firstTouch.channel !== 'direct'
        ? { ...seen, reachedBy: told.source }
        : { ...seen, firstTouch: told, lastTouch: told, channel: told.channel, source: told.source, reachedBy: told.source };
}

export async function saveSubmission(input: ContactSubmissionInput): Promise<ContactSubmission> {
    const col = await collection();
    const now = new Date().toISOString();
    const [repeatOf, source] = await Promise.all([
        deadline(LOOKUP_MS, findRepeat(input.email, input.phone)).catch(() => undefined),
        input.origin === 'manual' ? manualTouches(input, now) : touches(input, now),
    ]);
    const doc: SubmissionDoc = compact({
        ...input,
        ...source,
        repeatOf,
        valueCurrency: (input.country && input.country !== 'IN' ? 'USD' : 'INR') as Currency,
        status: 'new',
        stageAt: now,
        // Nothing to email for a lead we typed in ourselves.
        emailStatus: input.origin === 'manual' ? 'sent' : 'pending',
        emailAttempts: 0,
        createdAt: now,
        updatedAt: now,
    } as SubmissionDoc);
    const scored = scoreOf({ id: '', ...doc });
    doc.leadScore = input.origin === 'manual' && !input.visitId ? undefined : scored.score;
    const result = await col.insertOne(compact(doc) as SubmissionDoc & { _id?: ObjectId });
    const id = result.insertedId.toHexString();
    await deadline(LOOKUP_MS, claimVisits(id, input)).catch((err) => console.error('[leads] Could not link visits:', err));
    return { id, ...doc };
}

/** The score and why, worked out from what is stored. */
export function scoreOf(l: ContactSubmission): { score: number; reasons: ScoreReason[] } {
    return scoreLead({
        emailType: l.emailType ?? 'personal',
        hasPhone: Boolean(l.phone),
        projectDetailsLength: l.prefilled ? 0 : (l.projectDetails ?? '').length,
        pageCount: l.pageCount ?? 0,
        sessionSeconds: l.sessionSeconds ?? 0,
        sourcePath: l.sourcePath,
        landingPage: l.landingPage,
        pagesVisited: l.pagesVisited,
        returned: (l.visitCount ?? 1) > 1,
        country: l.country,
        budget: l.budget,
        timeline: l.timeline,
    });
}

/** The slim form of a lead that lists and reports use. */
export function toRecord(l: ContactSubmission): LeadRecord {
    const found = l.channel ? { channel: l.channel, source: l.source ?? '' } : classify(l);
    return compact({
        id: l.id, name: l.name, email: l.email, phone: l.phone, status: l.status, createdAt: l.createdAt,
        country: l.country, ...found, first: l.firstTouch, last: l.lastTouch, origin: l.origin ?? 'site' as const,
        excluded: l.excluded, repeatOf: l.repeatOf, value: l.value, currency: l.valueCurrency ?? 'USD' as const,
        firstContactedAt: l.firstContactedAt, stageAt: l.stageAt, followUpAt: l.followUpAt, leadScore: l.leadScore,
        lostReason: l.lostReason ? LOST_REASONS[l.lostReason] : undefined, emailStatus: l.emailStatus, need: l.need,
        companyDomain: l.company ?? l.companyDomain, priority: l.priority,
    });
}

export async function recordEmailResult(
    id: string,
    result: { ok: boolean; attempts: number; error?: string },
): Promise<void> {
    const col = await collection();
    const now = new Date().toISOString();
    await col.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: {
                emailStatus: (result.ok ? 'sent' : 'failed') as EmailStatus,
                ...(result.ok
                    ? { emailSentAt: now }
                    : { lastEmailError: result.error ?? 'Unknown error' }),
                updatedAt: now,
            },
            ...(result.ok ? { $unset: { lastEmailError: '' } } : {}),
            $inc: { emailAttempts: result.attempts },
        },
    );
}

export interface LeadQualification {
    budget?: string;
    timeline?: string;
    projectDetails?: string;
    preferredDate?: string;
    preferredTime?: string;
    leadScore?: number;
}

/**
 * Step 2 of the public lead form. Only qualification fields can be written,
 * only once, and only within 6 hours of the lead being created, so a leaked
 * id can't be used to rewrite a lead later.
 */
export async function addQualification(id: string, q: LeadQualification): Promise<ContactSubmission | null> {
    if (!ObjectId.isValid(id)) return null;
    const col = await collection();
    const now = new Date();
    const cutoff = new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString();
    const $set: Record<string, unknown> = { qualifiedAt: now.toISOString(), updatedAt: now.toISOString() };
    for (const [key, value] of Object.entries(q)) {
        if (value !== undefined && value !== '') $set[key] = value;
    }
    const doc = await col.findOneAndUpdate(
        { _id: new ObjectId(id), qualifiedAt: { $exists: false }, createdAt: { $gte: cutoff } },
        { $set },
        { returnDocument: 'after' },
    );
    return doc ? toSubmission(doc) : null;
}

/** Work the score out again after the lead gained details. */
export async function rescore(lead: ContactSubmission): Promise<number> {
    const { score } = scoreOf(lead);
    const col = await collection();
    await col.updateOne({ _id: new ObjectId(lead.id) }, { $set: { leadScore: score } });
    return score;
}

/** The admin loads every lead at once; far above what a studio collects in a year. */
export const LEAD_LIMIT = 5000;

export async function getSubmissions(options?: { limit?: number }): Promise<ContactSubmission[]> {
    if (!isDbConfigured()) return [];
    const col = await collection();
    const docs = await col.find({}).sort({ createdAt: -1 }).limit(options?.limit ?? LEAD_LIMIT).toArray();
    return docs.map(toSubmission);
}

export async function getSubmissionById(id: string): Promise<ContactSubmission | null> {
    if (!ObjectId.isValid(id)) return null;
    const col = await collection();
    const doc = await col.findOne({ _id: new ObjectId(id) });
    return doc ? toSubmission(doc) : null;
}

export async function updateSubmission(id: string, update: CleanUpdate): Promise<boolean> {
    if (!ObjectId.isValid(id)) return false;
    const col = await collection();
    const _id = new ObjectId(id);
    const before = await col.findOne({ _id });
    if (!before) return false;

    const now = new Date().toISOString();
    const $set: Record<string, unknown> = { updatedAt: now };
    const $unset: Record<string, ''> = {};
    const log: Activity[] = [];

    if (update.status !== undefined && update.status !== before.status) {
        $set.status = update.status;
        $set.stageAt = now;
        const reason = update.status === 'lost' ? update.lostReason : undefined;
        if (reason) $set.lostReason = reason;
        else if (before.lostReason) $unset.lostReason = '';
        // Moving someone past New means we have spoken to them; losing them does not.
        if (!before.firstContactedAt && !['new', 'lost'].includes(update.status)) $set.firstContactedAt = now;
        log.push(activity('stage',
            `${STAGE_LABELS[stageOf(before.status)]} to ${STAGE_LABELS[stageOf(update.status)]}${reason ? `: ${LOST_REASONS[reason].toLowerCase()}` : ''}`, now));
    }
    if (update.priority !== undefined) $set.priority = update.priority;
    if (update.excluded !== undefined) $set.excluded = update.excluded;
    if (update.valueCurrency !== undefined) $set.valueCurrency = update.valueCurrency;
    if (update.value !== undefined) {
        if (update.value === null) {
            $unset.value = '';
            if (before.value !== undefined) log.push(activity('value', 'Removed the deal value', now));
        } else {
            $set.value = update.value;
            const currency = update.valueCurrency ?? before.valueCurrency ?? 'USD';
            if (update.value !== before.value || currency !== (before.valueCurrency ?? 'USD')) {
                log.push(activity('value', `Set to ${money(update.value, currency)}`, now));
            }
        }
    }
    if (update.followUpAt !== undefined) {
        if (update.followUpAt === null) $unset.followUpAt = '';
        else $set.followUpAt = update.followUpAt;
        if ((update.followUpAt ?? undefined) !== before.followUpAt) {
            log.push(activity('followup', update.followUpAt ? `Set for ${dayLabel(update.followUpAt)}` : 'Cleared', now));
        }
    }

    await col.updateOne({ _id }, {
        $set,
        ...(Object.keys($unset).length > 0 ? { $unset } : {}),
        ...(log.length > 0 ? { $push: { activities: { $each: log } } } : {}),
    });
    return true;
}

/** Record a call, message or meeting. The first one stops the reply clock. */
export async function addActivity(id: string, type: ActivityType, text: string): Promise<Activity | null> {
    if (!ObjectId.isValid(id)) return null;
    const col = await collection();
    const _id = new ObjectId(id);
    const entry = activity(type, text);
    const reached = CONTACT_TYPES.includes(type);
    const lead = await col.findOneAndUpdate(
        { _id },
        { $push: { activities: entry }, $set: { updatedAt: entry.at } },
        { returnDocument: 'before' },
    );
    if (!lead) return null;
    if (reached && !lead.firstContactedAt) await col.updateOne({ _id }, { $set: { firstContactedAt: entry.at } });
    if (reached && lead.status === 'new') await updateSubmission(id, { status: 'contacted' });
    return entry;
}

export async function addNote(id: string, text: string): Promise<LeadNote | null> {
    if (!ObjectId.isValid(id)) return null;
    const col = await collection();
    const note: LeadNote = {
        id: new ObjectId().toHexString(),
        text,
        createdAt: new Date().toISOString(),
    };
    const result = await col.updateOne(
        { _id: new ObjectId(id) },
        {
            $push: { notes: { $each: [note], $position: 0 } },
            $set: { updatedAt: note.createdAt },
        },
    );
    return result.matchedCount === 1 ? note : null;
}

export async function deleteNote(id: string, noteId: string): Promise<boolean> {
    if (!ObjectId.isValid(id)) return false;
    const col = await collection();
    const result = await col.updateOne(
        { _id: new ObjectId(id), 'notes.id': noteId },
        { $pull: { notes: { id: noteId } }, $set: { updatedAt: new Date().toISOString() } },
    );
    return result.modifiedCount === 1;
}

export async function deleteSubmission(id: string): Promise<boolean> {
    if (!ObjectId.isValid(id)) return false;
    const col = await collection();
    const _id = new ObjectId(id);
    const lead = await col.findOne({ _id }, { projection: { visitorId: 1 } });
    if (!lead) return false;
    const shared = lead.visitorId
        ? await col.findOne({ visitorId: lead.visitorId, _id: { $ne: _id } }, { projection: { _id: 1 } })
        : null;
    // Visits first: if that fails the lead is still here to try again.
    await deleteVisitsOf(id, shared ? undefined : lead.visitorId);
    return (await col.deleteOne({ _id })).deletedCount === 1;
}

export async function countNewLeads(): Promise<number> {
    if (!isDbConfigured()) return 0;
    try {
        const col = await collection();
        return await col.countDocuments({ status: 'new', excluded: { $ne: true } });
    } catch {
        return 0;
    }
}

/** The newest lead, for the "new lead" notice. */
export async function latestLead(): Promise<{ id: string; name: string; source?: string; createdAt: string } | null> {
    const col = await collection();
    const doc = await col.findOne(
        { excluded: { $ne: true } },
        { sort: { createdAt: -1 }, projection: { name: 1, source: 1, createdAt: 1 } },
    );
    return doc ? { id: doc._id.toHexString(), name: doc.name, source: doc.source, createdAt: doc.createdAt } : null;
}

/** Other leads by the same person. */
export async function samePerson(lead: ContactSubmission): Promise<ContactSubmission[]> {
    const col = await collection();
    const root = lead.repeatOf ?? lead.id;
    const docs = await col.find({
        _id: { $ne: new ObjectId(lead.id) },
        $or: [{ repeatOf: root }, { _id: new ObjectId(root) }, ...(lead.email ? [{ email: lead.email }] : [])],
    }).sort({ createdAt: -1 }).limit(20).toArray();
    return docs.map(toSubmission);
}
