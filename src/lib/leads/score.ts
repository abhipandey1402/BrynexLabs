/**
 * Lead score, 0 to 100, with the reasons behind it so nobody has to trust a
 * bare number. Plain rules, not a model.
 */

const HIGH_INTENT_PATHS = ['/services/', '/hire-ai-developers', '/ai-development-company-in-india', '/contact'];
const PRICE_PATHS = ['/pricing', '/tools/software-cost-estimator'];
const TARGET_MARKETS = new Set(['IN', 'US', 'GB', 'AU', 'CA', 'AE', 'SG']);

export interface ScoreInput {
    emailType: 'business' | 'personal';
    hasPhone: boolean;
    /** Length of what the person wrote, without text our tools filled in for them. */
    projectDetailsLength: number;
    pageCount: number;
    sessionSeconds: number;
    sourcePath?: string;
    landingPage?: string;
    pagesVisited?: string[];
    /** Came back at least once before writing. */
    returned?: boolean;
    country?: string;
    budget?: string;
    timeline?: string;
}

export interface ScoreReason { points: number; text: string }

export function scoreLead(i: ScoreInput): { score: number; reasons: ScoreReason[] } {
    const reasons: ScoreReason[] = [];
    const add = (points: number, text: string) => { reasons.push({ points, text }); };
    const paths = [i.sourcePath, i.landingPage, ...(i.pagesVisited ?? [])].filter((p): p is string => Boolean(p));

    if (i.emailType === 'business') add(25, 'Company email address');
    if (i.hasPhone) add(15, 'Left a phone number');
    if (i.projectDetailsLength > 200) add(15, 'Described the project in detail');
    else if (i.projectDetailsLength > 50) add(8, 'Wrote a few lines about the project');
    // '20l-plus' is the old top band, still on leads saved before the bands were split.
    if (['5-20l', '20-50l', '50l-plus', '20l-plus'].includes(i.budget ?? '')) add(15, 'Budget of ₹5 lakh or more');
    else if (i.budget === '1-5l') add(8, 'Budget of ₹1–5 lakh');
    if (i.timeline === 'asap' || i.timeline === '1-3m') add(10, 'Wants to start within 3 months');
    if (i.pageCount >= 6) add(15, 'Read 6 or more pages');
    else if (i.pageCount >= 3) add(10, 'Read 3 or more pages');
    if (i.sessionSeconds >= 300) add(15, 'Spent over 5 minutes on the site');
    else if (i.sessionSeconds >= 120) add(10, 'Spent over 2 minutes on the site');
    if (paths.some((p) => HIGH_INTENT_PATHS.some((h) => p.startsWith(h)))) add(10, 'Looked at a service or hire page');
    if (paths.some((p) => PRICE_PATHS.includes(p))) add(5, 'Looked at prices');
    if (i.returned) add(5, 'Came back before writing');
    if (i.country && TARGET_MARKETS.has(i.country)) add(5, 'In a market we serve');
    return { score: Math.min(100, reasons.reduce((n, r) => n + r.points, 0)), reasons };
}

export const HOT = 70;
export const heatOf = (score?: number): 'Hot' | 'Warm' | 'Cool' | null =>
    score === undefined ? null : score >= HOT ? 'Hot' : score >= 40 ? 'Warm' : 'Cool';
