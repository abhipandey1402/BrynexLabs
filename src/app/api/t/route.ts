import { NextResponse } from 'next/server';
import { isDbConfigured } from '@/lib/mongodb';
import { recordVisit, type VisitBeacon } from '@/lib/visitStore';
import { VISIT_EVENTS, type VisitEventType } from '@/lib/leads/types';

export const runtime = 'nodejs';

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|gtmetrix|monitor|uptime|scrap|python|curl|wget|axios|node-fetch|go-http|java\/|phantom|puppeteer|playwright|facebookexternalhit|embedly|whatsapp\/|vercel/i;
const ID = /^[0-9a-f]{32}$/;
const MAX_BODY = 16_000;
const MAX_INDEX = 60;
const DAY_MS = 86_400_000;

const text = (value: unknown, max: number) =>
    (typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : undefined);
const between = (value: unknown, min: number, max: number) =>
    (typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : min);
const list = (value: unknown) => (Array.isArray(value) ? value.slice(0, MAX_INDEX) : []) as Record<string, unknown>[];
const index = (value: unknown) =>
    (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < MAX_INDEX ? value : null);
const path = (value: unknown) => {
    const p = text(value, 200)?.split(/[?#]/)[0];
    return p?.startsWith('/') && !p.startsWith('/super-admin') ? p : undefined;
};
const decode = (value: string | null) => {
    if (!value) return undefined;
    try { return decodeURIComponent(value).slice(0, 80); } catch { return value.slice(0, 80); }
};

function fromOurPages(request: Request): boolean {
    try {
        return new URL(request.headers.get('origin') ?? '').host === request.headers.get('host');
    } catch {
        return false;
    }
}

/**
 * Receives visit beacons (src/lib/journey.ts). Always answers 204: the page has
 * no use for an error, and a robot should not learn that it was ignored.
 * Times are sent as "how long ago", so a wrong clock on a phone does no harm.
 */
export async function POST(request: Request) {
    const done = new NextResponse(null, { status: 204 });
    const userAgent = request.headers.get('user-agent')?.slice(0, 400) ?? '';
    // Preview deployments share the production database but are only seen by us.
    if (!isDbConfigured() || process.env.VERCEL_ENV === 'preview') return done;
    if (!userAgent || BOT.test(userAgent) || !fromOurPages(request)) return done;

    try {
        const raw = await request.text();
        if (raw.length > MAX_BODY) return done;
        const body = JSON.parse(raw) as Record<string, unknown>;
        const visitId = text(body.s, 32);
        const visitorId = text(body.v, 32);
        if (!visitId || !ID.test(visitId) || (visitorId && !ID.test(visitorId))) return done;

        const now = Date.now();
        const at = (ago: unknown) => new Date(now - between(ago, 0, DAY_MS)).toISOString();
        const from = (body.from ?? {}) as Record<string, unknown>;
        const beacon: VisitBeacon = {
            visitId,
            visitorId,
            from: {
                utmSource: text(from.utmSource, 120), utmMedium: text(from.utmMedium, 120),
                utmCampaign: text(from.utmCampaign, 160), utmTerm: text(from.utmTerm, 160), utmContent: text(from.utmContent, 160),
                gclid: text(from.gclid, 200), msclkid: text(from.msclkid, 200), referrer: text(from.referrer, 300),
            },
            pages: list(body.pages).flatMap((p) => {
                const i = index(p?.i);
                const where = path(p?.p);
                return i === null || !where ? [] : [{ i, p: where, at: at(p.ago), s: between(p.s, 0, 7200), d: between(p.d, 0, 100) }];
            }),
            events: list(body.events).flatMap((e) => {
                const i = index(e?.i);
                const where = path(e?.p);
                const known = (VISIT_EVENTS as readonly unknown[]).includes(e?.t);
                return i === null || !where || !known
                    ? []
                    : [{ i, t: e.t as VisitEventType, p: where, at: at(e.ago), ...(text(e.m, 120) ? { m: text(e.m, 120) } : {}) }];
            }),
        };
        if (beacon.pages.length + beacon.events.length === 0) return done;
        await recordVisit(beacon, {
            userAgent,
            country: text(request.headers.get('x-vercel-ip-country'), 2),
            city: decode(request.headers.get('x-vercel-ip-city')),
        });
    } catch (err) {
        console.error('[visits] Could not record a beacon:', err instanceof Error ? err.message : err);
    }
    return done;
}
