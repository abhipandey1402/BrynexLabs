'use client';

/**
 * First-touch attribution and the pages of this session, attached to the lead
 * form. The visit record (src/lib/journey.ts) says more; this is the fallback
 * for when it could not be saved. It follows the same privacy rules.
 */
import { mayStore, optedOut, outsideReferrer } from './visitPrivacy';

export interface Attribution {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmTerm?: string;
    utmContent?: string;
    gclid?: string;
    msclkid?: string;
    referrer?: string;
    landingPage?: string;
}

export interface Engagement {
    pagesVisited: string[];
    pageCount: number;
    sessionSeconds: number;
}

/** Used where nothing may be stored on the device: it lives as long as the page. */
const memory = new Map<string, string>();
const read = (key: string) => (mayStore() ? window.sessionStorage.getItem(key) : memory.get(key) ?? null);
const write = (key: string, value: string) => {
    if (mayStore()) window.sessionStorage.setItem(key, value);
    else memory.set(key, value);
};

const KEY = 'bx-attribution';
const VISIT_START_KEY = 'bx-visit-start';
const PAGES_KEY = 'bx-pages';

/** Call on first page load (root Analytics component). First touch wins. */
export function captureAttribution(): void {
    try {
        if (optedOut() || read(KEY)) return;
        const params = new URLSearchParams(window.location.search);
        const attribution: Attribution = {
            utmSource: params.get('utm_source') ?? undefined,
            utmMedium: params.get('utm_medium') ?? undefined,
            utmCampaign: params.get('utm_campaign') ?? undefined,
            utmTerm: params.get('utm_term') ?? undefined,
            utmContent: params.get('utm_content') ?? undefined,
            gclid: params.get('gclid') ?? params.get('gbraid') ?? params.get('wbraid') ?? undefined,
            msclkid: params.get('msclkid') ?? undefined,
            referrer: outsideReferrer(),
            landingPage: window.location.pathname,
        };
        write(KEY, JSON.stringify(attribution));
    } catch {
        // Storage unavailable: attribution is best-effort.
    }
}

export function getAttribution(): Attribution {
    try {
        const raw = optedOut() ? null : read(KEY);
        return raw ? (JSON.parse(raw) as Attribution) : {};
    } catch {
        return {};
    }
}

/** Call on every route change: builds the engagement trail for lead scoring. */
export function recordPageVisit(pathname: string): void {
    if (pathname.startsWith('/super-admin')) return;
    try {
        if (optedOut()) return;
        if (!read(VISIT_START_KEY)) write(VISIT_START_KEY, String(Date.now()));
        const pages: string[] = JSON.parse(read(PAGES_KEY) ?? '[]');
        if (pages[pages.length - 1] !== pathname) {
            pages.push(pathname);
            write(PAGES_KEY, JSON.stringify(pages.slice(-25)));
        }
    } catch {
        // best-effort
    }
}

export function getEngagement(): Engagement {
    const nothing = { pagesVisited: [], pageCount: 0, sessionSeconds: 0 };
    try {
        if (optedOut()) return nothing;
        const pages: string[] = JSON.parse(read(PAGES_KEY) ?? '[]');
        const start = Number(read(VISIT_START_KEY) ?? Date.now());
        return {
            pagesVisited: pages,
            pageCount: pages.length,
            sessionSeconds: Math.max(0, Math.round((Date.now() - start) / 1000)),
        };
    } catch {
        return nothing;
    }
}
