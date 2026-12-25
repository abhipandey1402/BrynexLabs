/**
 * Every number in the control centre comes from these pure functions, so one
 * definition is shared by all screens and can be tested without a database.
 *
 * - Visitor: one browser. Where no id is stored (Europe, blocked storage) each
 *   visit counts as its own visitor.
 * - Converted visitor: sent the form during a visit in the range. Both halves of
 *   the rate come from tracked visits, so hand-added leads cannot inflate it.
 * - Lead counts come from the leads list and include hand-added ones.
 * - Excluded leads (tests, spam) are dropped before anything is counted, and
 *   someone who writes twice within a month is one lead. Stages and deal values
 *   are counted per enquiry.
 * - Days are Indian calendar days.
 */
import { CHANNEL_LABELS, type Channel } from './channels';
import { addDays, deskMinutes, istDay, replyDueAt, REPLY_PROMISE_MINUTES } from './clock';
import { DIRECT_CONTACT, isOpen, stageOf, toInr, type LeadRecord, type Visit } from './types';

/** Below this many visitors a percentage says more about luck than the page. */
export const MIN_SAMPLE = 30;

export const visitorKey = (v: Visit) => v.vid ?? v.id;
export const engagedSeconds = (v: Visit) => v.pages.reduce((n, p) => n + p.s, 0);
/** Read a second page, or stayed 30 seconds or more. */
export const isEngaged = (v: Visit) => v.pages.length > 1 || engagedSeconds(v) >= 30;
export const has = (v: Visit, ...types: string[]) => v.events.some((e) => types.includes(e.t));
export const landingOf = (v: Visit) => v.pages[0]?.p ?? '/';

/** Unknown countries belong to neither India nor abroad, only to "everywhere". */
export const inMarket = (market: string, country?: string) =>
    market === 'in' ? country === 'IN' : market === 'abroad' ? Boolean(country) && country !== 'IN' : true;

export const isCounted = (l: LeadRecord) => !l.excluded && !l.repeatOf;

/** Stages and money belong to enquiries: a second project from the same person is a second deal. */
export const isDeal = (l: LeadRecord) => !l.excluded;

/**
 * Settles who is the repeat. The stored mark says "wrote before"; if that first
 * enquiry was since deleted or marked as spam, the next one takes its place, so
 * a person is counted once and never zero times.
 */
export function settleRepeats(leads: LeadRecord[]): LeadRecord[] {
    const byId = new Map(leads.map((l) => [l.id, l]));
    const rootOf = (l: LeadRecord) => {
        let id = l.id;
        for (let next = l.repeatOf, i = 0; next && i < 20; i += 1) { id = next; next = byId.get(next)?.repeatOf; }
        return id;
    };
    const counted = new Map<string, LeadRecord>();
    for (const l of leads) {
        if (l.excluded) continue;
        const root = rootOf(l);
        const known = counted.get(root);
        if (!known || l.createdAt < known.createdAt) counted.set(root, l);
    }
    return leads.map((l) => {
        const first = counted.get(rootOf(l));
        const repeatOf = !first || first.id === l.id ? undefined : first.id;
        return repeatOf === l.repeatOf ? l : { ...l, repeatOf };
    });
}
const unique = (visits: Visit[]) => new Set(visits.map(visitorKey)).size;

export function median(values: number[]): number | null {
    if (values.length === 0) return null;
    const s = [...values].sort((a, b) => a - b);
    const mid = s.length >> 1;
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/** Whole-number percent, or null when there is nothing to divide by. */
export const pct = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : null);

/** Change against the previous period, or null when the base is too small to mean anything. */
export function change(now: number, before: number): number | null {
    return before >= 5 ? ((now - before) / before) * 100 : null;
}

export interface Summary {
    visitors: number;
    visits: number;
    engaged: number;
    converted: number;
    leads: number;
    qualified: number;
    won: number;
    wonInr: number;
    openInr: number;
    /** Median desk-hours minutes to first contact, and how many leads that covers. */
    replyMinutes: number | null;
    replied: number;
    repliedInTime: number;
}

const QUALIFIED = new Set(['qualified', 'proposal', 'won']);

export function summarise(visits: Visit[], leads: LeadRecord[]): Summary {
    const counted = leads.filter(isCounted);
    const deals = leads.filter(isDeal);
    const won = deals.filter((l) => l.status === 'won');
    const replies = counted
        .filter((l) => l.firstContactedAt && l.origin === 'site')
        .map((l) => deskMinutes(l.createdAt, l.firstContactedAt!));
    const inr = (list: LeadRecord[]) => list.reduce((n, l) => n + toInr(l.value ?? 0, l.currency), 0);
    return {
        visitors: unique(visits),
        visits: visits.length,
        engaged: unique(visits.filter(isEngaged)),
        converted: unique(visits.filter((v) => has(v, 'generate_lead'))),
        leads: counted.length,
        qualified: deals.filter((l) => QUALIFIED.has(l.status)).length,
        won: won.length,
        wonInr: inr(won),
        openInr: inr(deals.filter((l) => isOpen(l.status))),
        replyMinutes: median(replies),
        replied: replies.length,
        repliedInTime: replies.filter((m) => m <= REPLY_PROMISE_MINUTES).length,
    };
}

/** Visits, not visitors: visits can be added up over days, people cannot. */
export interface DayPoint { day: string; visits: number; leads: number }

export function daily(visits: Visit[], leads: LeadRecord[], from: string, to: string): DayPoint[] {
    const perDay = (times: string[]) => {
        const count = new Map<string, number>();
        for (const day of times.map(istDay)) count.set(day, (count.get(day) ?? 0) + 1);
        return count;
    };
    const visited = perDay(visits.map((v) => v.startedAt));
    const wrote = perDay(leads.filter(isCounted).map((l) => l.createdAt));
    const out: DayPoint[] = [];
    for (let day = from; day <= to; day = addDays(day, 1)) {
        out.push({ day, visits: visited.get(day) ?? 0, leads: wrote.get(day) ?? 0 });
    }
    return out;
}

export type Credit = 'first' | 'last';

export interface SourceRow {
    key: string;
    channel: Channel;
    source?: string;
    visitors: number;
    engaged: number;
    leads: number;
    qualified: number;
    won: number;
    wonInr: number;
}

/** Channel or source that gets credit for a lead: what first brought them, or the visit they wrote from. */
export function creditOf(lead: LeadRecord, credit: Credit): { channel: Channel; source: string } {
    const touch = credit === 'first' ? lead.first : lead.last;
    return touch ?? { channel: lead.channel, source: lead.source };
}

export function bySource(visits: Visit[], leads: LeadRecord[], credit: Credit, detail: boolean): SourceRow[] {
    const rows = new Map<string, SourceRow & { people: Set<string>; keen: Set<string> }>();
    const row = (channel: Channel, source: string) => {
        const key = detail ? `${channel}|${source}` : channel;
        if (!rows.has(key)) {
            rows.set(key, {
                key, channel, source: detail ? source : undefined, visitors: 0, engaged: 0, leads: 0,
                qualified: 0, won: 0, wonInr: 0, people: new Set(), keen: new Set(),
            });
        }
        return rows.get(key)!;
    };
    for (const v of visits) {
        const r = row(v.channel, v.source);
        r.people.add(visitorKey(v));
        if (isEngaged(v)) r.keen.add(visitorKey(v));
    }
    for (const l of leads) {
        if (!isDeal(l)) continue;
        const c = creditOf(l, credit);
        const r = row(c.channel, c.source);
        if (isCounted(l)) r.leads += 1;
        if (QUALIFIED.has(l.status)) r.qualified += 1;
        if (l.status === 'won') { r.won += 1; r.wonInr += toInr(l.value ?? 0, l.currency); }
    }
    return Array.from(rows.values())
        .map(({ people, keen, ...r }) => ({ ...r, visitors: people.size, engaged: keen.size }))
        .sort((a, b) => b.leads - a.leads || b.visitors - a.visitors || a.key.localeCompare(b.key));
}

export interface PageRow {
    path: string;
    visitors: number;
    /** Visits that began here. */
    entries: number;
    /** Visits that ended here without reaching us. */
    exits: number;
    medianSeconds: number;
    /** Visitors who saw this page and sent the form in the same visit, at or after it. */
    beforeLead: number;
}

export function byPage(visits: Visit[]): PageRow[] {
    const rows = new Map<string, { people: Set<string>; keen: Set<string>; entries: number; exits: number; secs: number[] }>();
    const row = (path: string) => {
        if (!rows.has(path)) rows.set(path, { people: new Set(), keen: new Set(), entries: 0, exits: 0, secs: [] });
        return rows.get(path)!;
    };
    for (const v of visits) {
        if (v.pages.length === 0) continue;
        const sentAt = v.events.find((e) => e.t === 'generate_lead')?.at;
        const time = new Map<string, number>();
        for (const p of v.pages) {
            row(p.p).people.add(visitorKey(v));
            time.set(p.p, (time.get(p.p) ?? 0) + p.s);
            if (sentAt && p.at <= sentAt) row(p.p).keen.add(visitorKey(v));
        }
        time.forEach((s, path) => row(path).secs.push(s));
        row(v.pages[0].p).entries += 1;
        if (!has(v, 'generate_lead', ...DIRECT_CONTACT)) row(v.pages[v.pages.length - 1].p).exits += 1;
    }
    return Array.from(rows.entries())
        .map(([path, r]) => ({
            path, visitors: r.people.size, entries: r.entries, exits: r.exits,
            medianSeconds: median(r.secs) ?? 0, beforeLead: r.keen.size,
        }))
        .sort((a, b) => b.visitors - a.visitors || a.path.localeCompare(b.path));
}

export interface FunnelStep { label: string; hint: string; count: number }

/** Each step only counts visitors who also passed the one before it. */
export function funnel(visits: Visit[]): FunnelStep[] {
    const by = new Map<string, Visit[]>();
    for (const v of visits) by.set(visitorKey(v), [...(by.get(visitorKey(v)) ?? []), v]);
    const people = Array.from(by.values());
    const sent = (vs: Visit[]) => vs.some((v) => has(v, 'generate_lead'));
    const began = (vs: Visit[]) => sent(vs) || vs.some((v) => has(v, 'form_start'));
    const reached = (vs: Visit[]) => began(vs) || vs.some((v) => has(v, 'cta_click') || v.pages.some((p) => p.p === '/contact'));
    const engaged = (vs: Visit[]) => reached(vs) || vs.some(isEngaged);
    return [
        { label: 'Visited', hint: 'Opened any page', count: people.length },
        { label: 'Stayed', hint: 'Read a second page, or 30 seconds', count: people.filter(engaged).length },
        { label: 'Went to the form', hint: 'Clicked a button or opened Contact', count: people.filter(reached).length },
        { label: 'Started it', hint: 'Clicked into the form', count: people.filter(began).length },
        { label: 'Became a lead', hint: 'Sent the form', count: people.filter(sent).length },
    ];
}

/** Visitors who used WhatsApp, email or phone instead of the form. */
export function wroteElsewhere(visits: Visit[]): number {
    const sent = new Set(visits.filter((v) => has(v, 'generate_lead')).map(visitorKey));
    return new Set(
        visits.filter((v) => has(v, ...DIRECT_CONTACT)).map(visitorKey).filter((k) => !sent.has(k)),
    ).size;
}

export function tally<T>(items: T[], key: (item: T) => string | undefined): { name: string; count: number }[] {
    const m = new Map<string, number>();
    for (const item of items) {
        const k = key(item);
        if (k) m.set(k, (m.get(k) ?? 0) + 1);
    }
    return Array.from(m.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** What to do next, most urgent first. */
export type DeskKind = 'reply' | 'followup' | 'quiet';
export interface DeskItem {
    kind: DeskKind;
    lead: LeadRecord;
    /** When it was, or will be, late. */
    due: string;
    late: boolean;
}

export const QUIET_DAYS = 5;

export function desk(leads: LeadRecord[], now: string): DeskItem[] {
    const today = istDay(now);
    const items: DeskItem[] = [];
    for (const lead of leads) {
        if (lead.excluded || !isOpen(lead.status)) continue;
        if (!lead.firstContactedAt && lead.status === 'new') {
            const due = replyDueAt(lead.createdAt).toISOString();
            items.push({ kind: 'reply', lead, due, late: due < now });
        } else if (lead.followUpAt) {
            if (lead.followUpAt <= today) items.push({ kind: 'followup', lead, due: lead.followUpAt, late: lead.followUpAt < today });
        } else if (stageOf(lead.status) !== 'new') {
            // Moving along but nobody set a next step, and nothing has happened for days.
            const since = lead.stageAt ?? lead.createdAt;
            if (addDays(istDay(since), QUIET_DAYS) <= today) items.push({ kind: 'quiet', lead, due: since, late: false });
        }
    }
    const rank: Record<DeskKind, number> = { reply: 0, followup: 1, quiet: 2 };
    return items.sort((a, b) => rank[a.kind] - rank[b.kind] || a.due.localeCompare(b.due));
}

export interface Insight { text: string; href?: string }

/** A few plain sentences, only where the sample is big enough to stand behind. */
export function insights(visits: Visit[], leads: LeadRecord[]): Insight[] {
    const out: Insight[] = [];
    const sources = bySource(visits, leads, 'first', false);
    const rated = sources.filter((s) => s.visitors >= MIN_SAMPLE && s.channel !== 'direct');
    const conv = (channel: Channel) => {
        const list = visits.filter((v) => v.channel === channel);
        return pct(unique(list.filter((v) => has(v, 'generate_lead'))), unique(list)) ?? 0;
    };
    const best = rated.map((s) => ({ s, rate: conv(s.channel) })).sort((a, b) => b.rate - a.rate)[0];
    const all = pct(unique(visits.filter((v) => has(v, 'generate_lead'))), unique(visits)) ?? 0;
    if (best && best.rate > all * 1.3 && best.rate > 0) {
        out.push({ text: `${CHANNEL_LABELS[best.s.channel]} turns ${best.rate.toFixed(1)}% of visitors into leads, against ${all.toFixed(1)}% overall.`, href: `/sources?channel=${best.s.channel}` });
    }
    const started = visits.filter((v) => has(v, 'form_start'));
    const dropped = started.filter((v) => !has(v, 'generate_lead'));
    if (started.length >= 10 && dropped.length / started.length >= 0.4) {
        out.push({ text: `${dropped.length} of ${started.length} visits that started the form did not send it.`, href: '/visitors?show=dropped' });
    }
    const pages = byPage(visits);
    const leak = pages.filter((p) => p.entries >= MIN_SAMPLE).map((p) => {
        const landed = visits.filter((v) => landingOf(v) === p.path);
        return { p, left: landed.filter((v) => !isEngaged(v)).length / landed.length };
    }).sort((a, b) => b.left - a.left)[0];
    if (leak && leak.left >= 0.6) {
        out.push({ text: `${Math.round(leak.left * 100)}% of people who land on ${leak.p.path} leave within 30 seconds.`, href: '/pages' });
    }
    const counted = leads.filter(isCounted);
    const lost = tally(counted.filter((l) => stageOf(l.status) === 'lost'), (l) => l.lostReason);
    const lostTotal = lost.reduce((n, l) => n + l.count, 0);
    if (lostTotal >= 5 && lost[0].count / lostTotal >= 0.4) {
        out.push({ text: `“${lost[0].name}” is why ${lost[0].count} of ${lostTotal} lost leads went away.`, href: '/leads?view=lost' });
    }
    return out;
}

/**
 * Spend is typed in per month; a range usually cuts months in half, so each
 * month counts by the share of its days inside the range. The running month
 * holds what was spent so far, so it is spread over the days up to `to`.
 */
export function spendInRange(spend: { month: string; channel: Channel; inr: number }[], from: string, to: string): Map<Channel, number> {
    const totals = new Map<Channel, number>();
    const length = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000) + 1;
    for (const s of spend) {
        const [year, month] = s.month.split('-').map(Number);
        const start = `${s.month}-01`;
        const last = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
        const end = last < to ? last : to;
        const inside = start > from ? start : from;
        if (inside > end) continue;
        totals.set(s.channel, (totals.get(s.channel) ?? 0) + (s.inr * length(inside, end)) / length(start, end));
    }
    return totals;
}
