'use client';

/**
 * First-party visit tracking: which pages someone read, for how long, and what
 * they clicked, so a lead arrives with its story. Sent to /api/t and nowhere else.
 *
 * - Never records what is typed, query strings, or anything about the device
 *   beyond what the browser already sends.
 * - Global Privacy Control or Do Not Track: nothing is recorded.
 * - Europe: nothing is stored on the device. The visit lives in memory and ends
 *   with the tab, so nobody there is recognised on a later visit.
 * - Reading time counts only while the tab is visible and in use.
 * - Every page and event has a fixed number inside its visit, so a beacon that
 *   arrives twice changes nothing.
 */
import type { TouchInput } from './leads/channels';
import { VISIT_EVENTS, type VisitEventType } from './leads/types';
import { mayStore, optedOut, outsideReferrer } from './visitPrivacy';

const KEY = 'bx-journey';
const OFF = 'bx-off';
const IDLE_MS = 30 * 60_000;
const ACTIVE_MS = 30_000;
const TICK_MS = 5_000;
const MAX = 60;

interface Origin extends Omit<TouchInput, 'userAgent'> {
    utmTerm?: string;
    utmContent?: string;
}
interface State {
    /** Browser id; absent where nothing may be stored. */
    v?: string;
    /** Visit id. */
    s: string;
    /** Last activity. */
    t: number;
    pages: number;
    events: number;
    from: Origin;
}
interface Page { i: number; p: string; start: number; s: number; d: number }
interface Event { i: number; t: VisitEventType; p: string; at: number; m?: string }

let state: State | null = null;
let page: Page | null = null;
let dirtyPages = new Map<number, Page>();
let pendingEvents: Event[] = [];
let lastInput = 0;
let timer: number | undefined;
let timerDue = 0;
let started = false;

const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

/** This browser belongs to the team (set once with ?bx=off). */
export function isInternalBrowser(): boolean {
    try {
        return window.localStorage.getItem(OFF) === '1';
    } catch {
        return false;
    }
}

function load(): State | null {
    if (!mayStore()) return state;
    try {
        const raw = window.localStorage.getItem(KEY);
        return raw ? (JSON.parse(raw) as State) : state;
    } catch {
        return state;
    }
}

function save(isNewVisit = false): void {
    if (!state || !mayStore()) return;
    try {
        // Another tab has started a newer visit: that one is the shared one now.
        if (!isNewVisit && load()?.s !== state.s) return;
        window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
        // Storage blocked: the visit stays in memory.
    }
}

/**
 * Tabs share one visit. Before taking the next number or saving, pick up what
 * another tab has used since, so two pages or clicks never get the same one.
 */
function syncTabs(): void {
    if (!state) return;
    const other = load();
    if (!other || other.s !== state.s) return;
    state.pages = Math.max(state.pages, other.pages);
    state.events = Math.max(state.events, other.events);
}

/** How this page load was reached. Only known tags are read from the address. */
function readOrigin(): Origin {
    const q = new URLSearchParams(window.location.search);
    const get = (k: string) => q.get(k)?.slice(0, 160) || undefined;
    return {
        utmSource: get('utm_source'), utmMedium: get('utm_medium'), utmCampaign: get('utm_campaign'),
        utmTerm: get('utm_term'), utmContent: get('utm_content'),
        gclid: get('gclid') ?? get('gbraid') ?? get('wbraid'), msclkid: get('msclkid'),
        referrer: outsideReferrer(),
    };
}

const isCampaign = (o: Origin) => Boolean(o.utmSource || o.utmCampaign || o.gclid || o.msclkid);

function ensureState(firstPageOfLoad: boolean): State {
    const now = Date.now();
    const known = load();
    const from = firstPageOfLoad ? readOrigin() : {};
    const sameCampaign = known && ['utmSource', 'utmCampaign', 'gclid', 'msclkid']
        .every((k) => known.from[k as keyof Origin] === from[k as keyof Origin]);
    const fresh = !known || now - known.t > IDLE_MS || (firstPageOfLoad && isCampaign(from) && !sameCampaign);
    state = fresh
        ? { v: mayStore() ? known?.v ?? randomId() : undefined, s: randomId(), t: now, pages: 0, events: 0, from }
        : { ...known, t: now };
    save(true);
    return state;
}

function send(): void {
    window.clearTimeout(timer);
    timer = undefined;
    if (!state || (dirtyPages.size === 0 && pendingEvents.length === 0)) return;
    const now = Date.now();
    const body = JSON.stringify({
        s: state.s,
        v: state.v,
        from: state.from,
        pages: Array.from(dirtyPages.values()).map(({ i, p, start, s, d }) => ({ i, p, ago: now - start, s, d })),
        events: pendingEvents.map(({ i, t, p, at, m }) => ({ i, t, p, ago: now - at, m })),
    });
    dirtyPages = new Map();
    pendingEvents = [];
    const blob = new Blob([body], { type: 'application/json' });
    if (!navigator.sendBeacon?.('/api/t', blob)) {
        fetch('/api/t', { method: 'POST', body: blob, keepalive: true }).catch(() => {});
    }
}

/** Send within this time. A page or click never waits for a slower reading-time update. */
function sendSoon(ms: number): void {
    const due = Date.now() + ms;
    if (timer !== undefined && timerDue <= due) return;
    window.clearTimeout(timer);
    timerDue = due;
    timer = window.setTimeout(send, ms);
}

function scrollDepth(): number {
    const { scrollHeight, clientHeight } = document.documentElement;
    if (scrollHeight <= clientHeight) return 100;
    return Math.min(100, Math.round(((window.scrollY + clientHeight) / scrollHeight) * 100));
}

/** Short code that ties a WhatsApp message to this visit. */
const refCode = () => state?.s.slice(0, 6).toUpperCase();

function onClick(e: MouseEvent): void {
    const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link || !state || !page) return;
    const href = link.getAttribute('href') ?? '';
    if (/^https:\/\/wa\.me\//.test(href)) {
        const url = new URL(href);
        const text = (url.searchParams.get('text') ?? 'Hi Brynex Labs,').replace(/\s*Ref: [0-9A-F]{6}$/, '');
        link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}\n\nRef: ${refCode()}`)}`;
        recordEvent('whatsapp_click');
    } else if (href.startsWith('mailto:')) {
        recordEvent('email_click');
    } else if (href.startsWith('tel:')) {
        recordEvent('phone_click');
    }
}

function start(): void {
    if (started) return;
    started = true;
    const active = () => { lastInput = Date.now(); };
    active();
    for (const type of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart']) {
        window.addEventListener(type, active, { passive: true, capture: true });
    }
    document.addEventListener('click', onClick, true);
    window.setInterval(() => {
        if (!page || document.visibilityState !== 'visible' || Date.now() - lastInput > ACTIVE_MS) return;
        page.s += TICK_MS / 1000;
        page.d = Math.max(page.d, scrollDepth());
        dirtyPages.set(page.i, page);
        if (state) { syncTabs(); state.t = Date.now(); save(); }
        sendSoon(30_000);
    }, TICK_MS);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'hidden') return;
        if (page) { page.d = Math.max(page.d, scrollDepth()); dirtyPages.set(page.i, page); }
        send();
    });
    window.addEventListener('pagehide', send);
}

/** Shown to the team after opening ?bx=off or ?bx=on. */
function announce(text: string): void {
    const note = document.createElement('div');
    note.setAttribute('role', 'status');
    note.textContent = text;
    note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:200;background:#0c111b;color:#fff;padding:12px 18px;border-radius:10px;font-size:14px;max-width:90vw';
    document.body.appendChild(note);
    window.setTimeout(() => note.remove(), 6000);
}

function readSwitch(): void {
    const value = new URLSearchParams(window.location.search).get('bx');
    if (value !== 'off' && value !== 'on') return;
    try {
        if (value === 'off') window.localStorage.setItem(OFF, '1');
        else window.localStorage.removeItem(OFF);
        announce(value === 'off' ? 'Visits from this browser are no longer counted.' : 'Visits from this browser are counted again.');
    } catch {
        // Storage blocked: nothing to switch.
    }
}

/** Call on every route change. */
export function recordPage(path: string): void {
    try {
        if (window.location.hostname.startsWith('admin.') || path.startsWith('/super-admin')) {
            // Going into the admin ends the visit: no reading time, no codes on our own messages.
            if (page) send();
            page = null;
            return;
        }
        if (page?.p === path) return;
        if (!page) readSwitch();
        if (optedOut() || isInternalBrowser()) return;
        if (page) { page.d = Math.max(page.d, scrollDepth()); dirtyPages.set(page.i, page); }
        // A new visit starts after a long pause; what is waiting still belongs to the old one.
        if (state && (load()?.s !== state.s || Date.now() - state.t > IDLE_MS)) send();
        const current = ensureState(!started);
        start();
        lastInput = Date.now();
        if (current.pages >= MAX) return;
        page = { i: current.pages, p: path.slice(0, 200), start: Date.now(), s: 0, d: 0 };
        current.pages += 1;
        save();
        dirtyPages.set(page.i, page);
        // A short wait keeps instant bounces by robots out and groups quick clicks.
        sendSoon(2_000);
    } catch {
        // Tracking must never break a page.
    }
}

/** Called for every analytics event; only the ones that matter to a lead are kept. */
export function recordEvent(type: string, detail?: string): void {
    try {
        if (!state || !page || !(VISIT_EVENTS as readonly string[]).includes(type)) return;
        const m = detail?.slice(0, 120) || undefined;
        const last = pendingEvents[pendingEvents.length - 1];
        if (last && last.t === type && Date.now() - last.at < 500) {
            // The click listener saw it first; this call adds which button it was.
            last.m = last.m ?? m;
            return;
        }
        syncTabs();
        if (state.events >= MAX) return;
        pendingEvents.push({ i: state.events, t: type as VisitEventType, p: page.p, at: Date.now(), m });
        state.events += 1;
        state.t = Date.now();
        save();
        sendSoon(1_000);
    } catch {
        // Tracking must never break a page.
    }
}

/** Sent with the lead form so the lead and its visits can be joined. */
export function journeyIds(): { visitId?: string; visitorId?: string; internal?: boolean } {
    if (isInternalBrowser()) return { internal: true };
    try {
        if (state) send();
    } catch {
        // The form matters more than the visit.
    }
    return state ? { visitId: state.s, visitorId: state.v } : {};
}
