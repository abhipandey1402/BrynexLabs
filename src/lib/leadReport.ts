import 'server-only';
import { getSubmissions, toRecord } from './contactStore';
import { isDbConfigured } from './mongodb';
import { getVisits } from './visitStore';
import { addDays, istDay, istDayStart } from './leads/clock';
import { inMarket, settleRepeats } from './leads/report';
import type { LeadRecord, Visit } from './leads/types';

export type Params = Record<string, string | string[] | undefined>;
/** The first value of an address parameter, or ''. */
export const param = (params: Params, key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? '';
};

/** Up to 90 days: visits are kept for 180, and each period is compared with the one before it. */
export const RANGES = [7, 30, 90] as const;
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
    /** Every lead, everywhere: nobody waits longer because of a filter. */
    everyLead: LeadRecord[];
    /** Every lead in the chosen market, whatever its date. */
    allLeads: LeadRecord[];
    leads: LeadRecord[];
    leadsBefore: LeadRecord[];
    /** Some old visits were left out of a very large range. */
    cut: boolean;
    problem: string | null;
}

export const loadLeads = async (): Promise<LeadRecord[]> => settleRepeats((await getSubmissions()).map(toRecord));

export async function loadReport(params: Params): Promise<Report> {
    const asked = Number(param(params, 'days'));
    const days = (RANGES as readonly number[]).includes(asked) ? asked : 30;
    const pick = param(params, 'market');
    const market: Market = pick === 'in' || pick === 'abroad' ? pick : 'all';
    const now = new Date().toISOString();
    const to = istDay(now);
    const from = addDays(to, 1 - days);
    const beforeFrom = addDays(from, -days);

    let visits: Visit[] = [];
    let everyLead: LeadRecord[] = [];
    let cut = false;
    let problem: string | null = null;
    if (!isDbConfigured()) {
        problem = 'No database is connected. Add MONGODB_URI to see leads and visits.';
    } else {
        try {
            const [v, l] = await Promise.all([
                getVisits(istDayStart(beforeFrom), istDayStart(addDays(to, 1))),
                loadLeads(),
            ]);
            visits = v.visits;
            cut = v.cut;
            everyLead = l;
        } catch (err) {
            console.error('[admin] Could not load the report:', err);
            problem = 'The database did not answer. Reload in a minute; if it keeps happening, check MONGODB_URI.';
        }
    }

    // A test or spam lead takes its visits out of the numbers with it.
    const ignored = new Set(everyLead.filter((l) => l.excluded).map((l) => l.id));
    visits = visits.filter((v) => inMarket(market, v.country) && !(v.leadId && ignored.has(v.leadId)));
    const allLeads = everyLead.filter((l) => inMarket(market, l.country));
    const start = istDayStart(from).toISOString();
    const startBefore = istDayStart(beforeFrom).toISOString();
    return {
        days, market, from, to, now, cut, problem, everyLead, allLeads,
        visits: visits.filter((v) => v.startedAt >= start),
        before: visits.filter((v) => v.startedAt < start),
        leads: allLeads.filter((l) => l.createdAt >= start),
        leadsBefore: allLeads.filter((l) => l.createdAt < start && l.createdAt >= startBefore),
    };
}
