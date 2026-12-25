import 'server-only';
import { getSubmissions, toRecord } from './contactStore';
import { isDbConfigured } from './mongodb';
import { getVisits } from './visitStore';
import { addDays, istDay, istDayStart } from './leads/clock';
import type { LeadRecord, Visit } from './leads/types';

export type Params = Record<string, string | string[] | undefined>;
export const one = (params: Params, key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? '';
};

export const RANGES = [7, 30, 90, 365] as const;
export type Market = 'all' | 'in' | 'abroad';

export interface Report {
    days: number;
    market: Market;
    /** First and last Indian calendar day, both included. */
    from: string;
    to: string;
    now: string;
    visits: Visit[];
    before: Visit[];
    /** Every lead in the chosen market, whatever its date: the desk and pipeline need them all. */
    allLeads: LeadRecord[];
    leads: LeadRecord[];
    leadsBefore: LeadRecord[];
    /** Some old visits were left out of a very large range. */
    cut: boolean;
    problem: string | null;
}

export async function loadReport(params: Params): Promise<Report> {
    const asked = Number(one(params, 'days'));
    const days = (RANGES as readonly number[]).includes(asked) ? asked : 30;
    const pick = one(params, 'market');
    const market: Market = pick === 'in' || pick === 'abroad' ? pick : 'all';
    const now = new Date().toISOString();
    const to = istDay(now);
    const from = addDays(to, 1 - days);
    const beforeFrom = addDays(from, -days);

    let visits: Visit[] = [];
    let allLeads: LeadRecord[] = [];
    let cut = false;
    let problem: string | null = null;
    if (!isDbConfigured()) {
        problem = 'No database is connected. Add MONGODB_URI to see leads and visits.';
    } else {
        try {
            const [v, l] = await Promise.all([
                getVisits(istDayStart(beforeFrom), istDayStart(addDays(to, 1))),
                getSubmissions(),
            ]);
            visits = v.visits;
            cut = v.cut;
            allLeads = l.map(toRecord);
        } catch (err) {
            console.error('[admin] Could not load the report:', err);
            problem = 'The database did not answer. Reload in a minute; if it keeps happening, check MONGODB_URI.';
        }
    }

    const inMarket = (country?: string) =>
        market === 'all' || (market === 'in' ? country === 'IN' : Boolean(country) && country !== 'IN');
    visits = visits.filter((v) => inMarket(v.country));
    allLeads = allLeads.filter((l) => inMarket(l.country));
    const start = istDayStart(from).toISOString();
    const startBefore = istDayStart(beforeFrom).toISOString();
    return {
        days, market, from, to, now, cut, problem, allLeads,
        visits: visits.filter((v) => v.startedAt >= start),
        before: visits.filter((v) => v.startedAt < start),
        leads: allLeads.filter((l) => l.createdAt >= start),
        leadsBefore: allLeads.filter((l) => l.createdAt < start && l.createdAt >= startBefore),
    };
}
