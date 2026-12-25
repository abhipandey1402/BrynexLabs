import type { Channel } from './channels';

/** One page inside a visit. `s` is time actually spent reading, not tab-open time. */
export interface PageHit {
    p: string;
    at: string;
    /** Engaged seconds. */
    s: number;
    /** Deepest scroll, 0 to 100. */
    d: number;
}

export interface VisitEvent {
    t: VisitEventType;
    at: string;
    /** Page it happened on. */
    p: string;
    /** Short detail: the button name, the need, the budget. Never what was typed. */
    m?: string;
}

export const VISIT_EVENTS = [
    'cta_click', 'whatsapp_click', 'email_click', 'phone_click', 'form_start', 'form_error',
    'generate_lead', 'lead_qualified', 'estimator_start', 'estimator_complete', 'agent_demo', 'service_circle',
] as const;
export type VisitEventType = (typeof VISIT_EVENTS)[number];
/** Ways of reaching us that are not the form. */
export const DIRECT_CONTACT: VisitEventType[] = ['whatsapp_click', 'email_click', 'phone_click'];
/** Visits that never become a lead are deleted after this many days. The privacy page promises it. */
export const VISIT_DAYS = 180;

export const EVENT_LABELS: Record<VisitEventType, string> = {
    cta_click: 'Clicked',
    whatsapp_click: 'Opened WhatsApp',
    email_click: 'Clicked our email address',
    phone_click: 'Clicked our phone number',
    form_start: 'Started the form',
    form_error: 'Form did not send',
    generate_lead: 'Sent the form',
    lead_qualified: 'Added budget and timing',
    estimator_start: 'Started the cost estimator',
    estimator_complete: 'Finished the cost estimator',
    agent_demo: 'Played with the agent demo',
    service_circle: 'Explored what we do',
};

export interface Touch {
    channel: Channel;
    source: string;
    campaign?: string;
    landing?: string;
    at: string;
}

export interface Visit {
    id: string;
    /** Random id kept in the visitor's browser; absent where we do not store one. */
    vid?: string;
    startedAt: string;
    lastAt: string;
    channel: Channel;
    source: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
    referrer?: string;
    country?: string;
    city?: string;
    device: 'Phone' | 'Tablet' | 'Computer';
    browser: string;
    os: string;
    /** Had an earlier visit from the same browser. */
    returning: boolean;
    pages: PageHit[];
    events: VisitEvent[];
    leadId?: string;
}

export type Stage = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost';

export const STAGES: Stage[] = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'];
export const STAGE_LABELS: Record<Stage, string> = {
    new: 'New', contacted: 'Contacted', qualified: 'Qualified', proposal: 'Proposal sent', won: 'Won', lost: 'Lost',
};
export type LeadStatus = Stage | 'closed';
/** 'closed' is the end state from before the pipeline existed. */
export const stageOf = (status: LeadStatus): Stage => (status === 'closed' ? 'lost' : status);
export const isOpen = (status: LeadStatus) => !['won', 'lost', 'closed'].includes(status);

export const LOST_REASONS = {
    budget: 'Budget too low',
    timing: 'Not the right time',
    competitor: 'Chose someone else',
    'no-reply': 'Stopped replying',
    'not-fit': 'Not work we do',
    'in-house': 'Doing it in-house',
    other: 'Something else',
} as const;
export type LostReason = keyof typeof LOST_REASONS;

export const ACTIVITY_LABELS = {
    call: 'Call', whatsapp: 'WhatsApp', email: 'Email', meeting: 'Meeting', note: 'Note',
    stage: 'Stage', value: 'Deal value', followup: 'Follow-up',
} as const;
export type ActivityType = keyof typeof ACTIVITY_LABELS;
/** Activities that mean we got back to the person. */
export const CONTACT_TYPES: ActivityType[] = ['call', 'whatsapp', 'email', 'meeting'];

export interface Activity {
    id: string;
    type: ActivityType;
    at: string;
    text: string;
}

export type Currency = 'INR' | 'USD';
/** The rate the public site already uses for its lead budgets. */
export const INR_PER_USD = 90;
export const toInr = (value: number, currency: Currency) => (currency === 'USD' ? value * INR_PER_USD : value);

export function money(value: number, currency: Currency): string {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
        style: 'currency', currency, maximumFractionDigits: 0,
    }).format(value);
}

/** Totals in rupees: ₹85,000, ₹4.2 lakh, ₹1.3 crore. */
export function inrShort(value: number): string {
    if (value >= 1e7) return `₹${trim(value / 1e7)} crore`;
    if (value >= 1e5) return `₹${trim(value / 1e5)} lakh`;
    return money(value, 'INR');
}
const trim = (n: number) => n.toFixed(n >= 100 ? 0 : 1).replace(/\.0$/, '');

/** The parts of a lead that reports need. */
export interface LeadRecord {
    id: string;
    name: string;
    email: string;
    phone?: string;
    status: LeadStatus;
    createdAt: string;
    country?: string;
    channel: Channel;
    source: string;
    first?: Touch;
    last?: Touch;
    /** 'site' for the form, 'manual' when added by hand. */
    origin: 'site' | 'manual';
    /** Test or spam: kept, but left out of every number. */
    excluded?: boolean;
    /** Earlier lead by the same person, when they wrote again within a month. */
    repeatOf?: string;
    value?: number;
    currency: Currency;
    firstContactedAt?: string;
    stageAt?: string;
    followUpAt?: string;
    leadScore?: number;
    lostReason?: string;
    emailStatus?: string;
    need?: string;
    companyDomain?: string;
    priority?: boolean;
}
