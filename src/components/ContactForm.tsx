'use client';

import TrackedLink from './TrackedLink';
import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { api } from '@/lib/api';
import { getAttribution, getEngagement } from '@/lib/attribution';
import { journeyIds } from '@/lib/journey';
import { trackEvent, getLastCtaSource } from '@/lib/tracking';
import { LEAD_NEEDS, LEAD_BUDGETS, LEAD_TIMELINES, needFromPath, whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';
import { countryFromTimezone, isIndianVisitor, replyNoteFor } from '@/lib/visitorLocale';
import 'react-international-phone/style.css';

// Load the country/flag picker client-side only, so its large country dataset
// and flag assets don't bloat the initial payload or INP of the conversion page.
const PhoneInput = dynamic(() => import('react-international-phone').then((mod) => mod.PhoneInput), {
    ssr: false,
    loading: () => <PhonePlaceholder />,
});

function PhonePlaceholder() {
    return (
        <input
            type="tel"
            disabled
            aria-label="Phone number, loading"
            placeholder="Loading…"
            className="w-full px-4 py-2.5 rounded-lg bg-background-secondary border border-border text-foreground-muted"
        />
    );
}

/** The picker pre-fills a dial code, so an untouched field holds "+91", not a number. */
const realPhone = (phone: string) => (phone.replace(/\D/g, '').length >= 7 ? phone : '');

interface ContactFormProps {
    onSuccess?: () => void;
    className?: string;
    isModal?: boolean;
    /** Pre-select the "what do you need" option (else inferred from the page). */
    defaultNeed?: string;
    /** Context sent with step 1 as project details (e.g. a cost-estimator summary). */
    contextNote?: string;
    /** Label for the step-1 submit button. */
    submitLabel?: string;
}

type Step = 'contact' | 'qualify' | 'done';

const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-background-secondary border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-foreground placeholder:text-foreground-muted';
const labelClass = 'block text-sm font-medium text-foreground-secondary mb-1.5';

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={selected}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                selected
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-background-secondary text-foreground-secondary hover:border-border-hover hover:text-foreground'
            }`}
        >
            {children}
        </button>
    );
}

export default function ContactForm({ onSuccess, className = '', isModal = false, defaultNeed, contextNote, submitLabel }: ContactFormProps) {
    const [step, setStep] = useState<Step>('contact');
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [leadId, setLeadId] = useState<string | null>(null);
    const [contact, setContact] = useState({ name: '', email: '', phone: '', need: defaultNeed ?? '', website: '' });
    const [qualify, setQualify] = useState({ budget: '', timeline: '', projectDetails: '', date: '', time: '' });
    const [userTimezone, setUserTimezone] = useState('');
    const started = useRef(false);
    const inIndia = isIndianVisitor(userTimezone);
    const replyNote = replyNoteFor(userTimezone);

    useEffect(() => {
        setUserTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Etc/Unknown');
        if (!defaultNeed) {
            const inferred = needFromPath(window.location.pathname);
            if (inferred) setContact((c) => (c.need ? c : { ...c, need: inferred }));
        }
    }, [defaultNeed]);

    const markStarted = () => {
        if (started.current) return;
        started.current = true;
        trackEvent('form_start', { form: 'lead', page: window.location.pathname });
    };

    const submitContact = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setSubmitError(null);
        try {
            const res = await api.post('/contact', {
                ...contact,
                phone: realPhone(contact.phone),
                ...(contextNote ? { projectDetails: contextNote } : {}),
                timezone: userTimezone,
                source: window.location.pathname,
                ctaSource: getLastCtaSource(),
                attribution: getAttribution(),
                engagement: getEngagement(),
                journey: journeyIds(),
                prefilled: Boolean(contextNote),
            });
            setLeadId((res.data as { id?: string | null })?.id ?? null);
            trackEvent('generate_lead', { form: 'lead', need: contact.need || 'unspecified', page: window.location.pathname });
            trackEvent('Lead', { content_name: contact.need || 'unspecified' });
            setStep('qualify');
            onSuccess?.();
        } catch (error) {
            console.error('Handled error in component:', error);
            trackEvent('form_error', { page: window.location.pathname });
            setSubmitError('We could not send your request. Please try again, or message us on WhatsApp.');
        } finally {
            setIsLoading(false);
        }
    };

    const submitQualify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!leadId) {
            setStep('done');
            return;
        }
        setIsLoading(true);
        try {
            const projectDetails = contextNote && qualify.projectDetails
                ? `${contextNote}\n\n${qualify.projectDetails}`
                : qualify.projectDetails || undefined;
            await api.post('/contact/qualify', { id: leadId, ...qualify, projectDetails });
            trackEvent('lead_qualified', { budget: qualify.budget || 'unspecified', timeline: qualify.timeline || 'unspecified' });
        } catch (error) {
            // The lead is already saved in step 1; never block the visitor here.
            console.error('Qualification update failed:', error);
        } finally {
            setIsLoading(false);
            setStep('done');
        }
    };

    if (step === 'done') {
        return (
            <div className={`text-center py-6 ${className}`}>
                <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Thanks, {contact.name.split(' ')[0] || 'there'}. We&apos;re on it.</h3>
                <p className="text-foreground-secondary mb-5 leading-relaxed">
                    A senior engineer will reply with next steps and, where we can, a rough price. {replyNote}
                </p>
                <ol className="mx-auto mb-6 max-w-sm space-y-2 text-left text-sm text-foreground-secondary">
                    <li><span className="font-semibold text-foreground">1.</span> We review what you sent and check fit.</li>
                    <li><span className="font-semibold text-foreground">2.</span> A 30-minute call to scope it, free.</li>
                    <li><span className="font-semibold text-foreground">3.</span> A fixed-scope proposal, usually within 72 hours.</li>
                </ol>
                <a
                    href={whatsappHref(`Hi Brynex Labs, I just sent a project request (${contact.name}).`)}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackEvent('whatsapp_click', { location: 'form_success' })}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-background-secondary"
                >
                    Need it faster? WhatsApp us
                </a>
                {!isModal && (
                    <div className="mt-4">
                        <button
                            onClick={() => {
                                setStep('contact');
                                setLeadId(null);
                            }}
                            className="text-accent hover:text-accent-hover font-medium transition-colors text-sm"
                        >
                            Send another request
                        </button>
                    </div>
                )}
            </div>
        );
    }

    if (step === 'qualify') {
        return (
            <form onSubmit={submitQualify} className={`space-y-5 ${className}`}>
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-600 dark:text-green-400" role="status">
                    Got it, your request is saved. A few optional questions help us send a more accurate estimate:
                </div>
                <fieldset>
                    <legend className={labelClass}>Rough budget</legend>
                    <div className="flex flex-wrap gap-2">
                        {LEAD_BUDGETS.map((o) => (
                            <Chip key={o.value} selected={qualify.budget === o.value} onClick={() => setQualify({ ...qualify, budget: o.value })}>
                                {inIndia ? o.label : o.labelUsd}
                            </Chip>
                        ))}
                    </div>
                </fieldset>
                <fieldset>
                    <legend className={labelClass}>When do you want to start?</legend>
                    <div className="flex flex-wrap gap-2">
                        {LEAD_TIMELINES.map((o) => (
                            <Chip key={o.value} selected={qualify.timeline === o.value} onClick={() => setQualify({ ...qualify, timeline: o.value })}>
                                {o.label}
                            </Chip>
                        ))}
                    </div>
                </fieldset>
                <div>
                    <label htmlFor="lead-details" className={labelClass}>What are you building? (optional)</label>
                    <textarea
                        id="lead-details"
                        rows={3}
                        className={`${inputClass} resize-none py-3`}
                        placeholder="The problem, who uses it, any deadline or existing system we should know about…"
                        value={qualify.projectDetails}
                        onChange={(e) => setQualify({ ...qualify, projectDetails: e.target.value })}
                    />
                </div>
                <div>
                    <p className={labelClass}>Preferred call time (optional)</p>
                    <div className="grid grid-cols-2 gap-3">
                        <input
                            type="date"
                            aria-label="Preferred date"
                            className={inputClass}
                            value={qualify.date}
                            onChange={(e) => setQualify({ ...qualify, date: e.target.value })}
                        />
                        <input
                            type="time"
                            aria-label="Preferred time"
                            className={inputClass}
                            value={qualify.time}
                            onChange={(e) => setQualify({ ...qualify, time: e.target.value })}
                        />
                    </div>
                    {userTimezone && <p className="mt-1.5 text-xs text-foreground-muted">Your timezone: {userTimezone}</p>}
                </div>
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => setStep('done')}
                        className="w-full rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground-secondary hover:bg-background-secondary sm:w-auto"
                    >
                        Skip
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 rounded-lg bg-accent px-6 py-3 font-bold text-white transition-all hover:bg-accent-hover disabled:opacity-70"
                    >
                        {isLoading ? 'Saving…' : 'Send details'}
                    </button>
                </div>
            </form>
        );
    }

    return (
        <form onSubmit={submitContact} onFocus={markStarted} className={`space-y-4 ${className}`}>
            {submitError && (
                <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-500">
                    {submitError}
                </div>
            )}

            <fieldset>
                <legend className={labelClass}>What do you need?</legend>
                <div className="flex flex-wrap gap-2">
                    {LEAD_NEEDS.map((o) => (
                        <Chip key={o.value} selected={contact.need === o.value} onClick={() => { markStarted(); setContact({ ...contact, need: o.value }); }}>
                            {o.label}
                        </Chip>
                    ))}
                </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className={labelClass}>Your name</label>
                    <input
                        type="text"
                        id="name"
                        required
                        autoComplete="name"
                        className={inputClass}
                        placeholder="Full name"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    />
                </div>
                <div>
                    <label htmlFor="email" className={labelClass}>Work email</label>
                    <input
                        type="email"
                        id="email"
                        required
                        autoComplete="email"
                        className={inputClass}
                        placeholder="you@company.com"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="phone" className={labelClass}>
                    Phone / WhatsApp <span className="font-normal text-foreground-muted">(optional, for a faster reply)</span>
                </label>
                <div className="contact-phone-input">
                    {/* The picker reads defaultCountry once, on mount, so wait for the time zone. */}
                    {userTimezone ? (
                        <PhoneInput
                            defaultCountry={countryFromTimezone(userTimezone)}
                            value={contact.phone}
                            onChange={(phone) => setContact((c) => ({ ...c, phone }))}
                            inputProps={{ id: 'phone', name: 'phone', autoComplete: 'tel' }}
                        />
                    ) : (
                        <PhonePlaceholder />
                    )}
                </div>
                <style jsx global>{`
                    .contact-phone-input .react-international-phone-input-container { width: 100%; }
                    .contact-phone-input .react-international-phone-input {
                        width: 100%;
                        background-color: rgb(var(--background-secondary)) !important;
                        color: rgb(var(--foreground)) !important;
                        border-color: rgba(var(--border)) !important;
                        border-radius: 0 8px 8px 0 !important;
                        height: 42px !important;
                    }
                    .contact-phone-input .react-international-phone-input:focus { border-color: var(--accent) !important; }
                    .contact-phone-input .react-international-phone-country-selector-button {
                        background-color: rgb(var(--background-secondary)) !important;
                        border-color: rgba(var(--border)) !important;
                        border-radius: 8px 0 0 8px !important;
                        border-right: none !important;
                        height: 42px !important;
                    }
                    .contact-phone-input .react-international-phone-country-selector-dropdown {
                        background-color: rgb(var(--background-card)) !important;
                        color: rgb(var(--foreground)) !important;
                        border: 1px solid rgba(var(--border-hover)) !important;
                        border-radius: 12px !important;
                        padding: 4px !important;
                        z-index: 100;
                    }
                    .contact-phone-input .react-international-phone-country-selector-dropdown__list-item {
                        background-color: rgb(var(--background-card)) !important;
                        color: rgb(var(--foreground)) !important;
                        border-radius: 8px !important;
                    }
                    .contact-phone-input .react-international-phone-country-selector-dropdown__list-item:hover,
                    .contact-phone-input .react-international-phone-country-selector-dropdown__list-item--focused {
                        background-color: rgb(var(--background-secondary)) !important;
                    }
                    .contact-phone-input .react-international-phone-country-selector-dropdown__list-item-country-name { color: rgb(var(--foreground)) !important; }
                `}</style>
            </div>

            {/* Honeypot: hidden from people, irresistible to bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                    type="text"
                    id="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={contact.website}
                    onChange={(e) => setContact({ ...contact, website: e.target.value })}
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-6 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 mt-2 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
                {isLoading ? (
                    <>
                        <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending…</span>
                    </>
                ) : (
                    <>
                        {submitLabel ?? 'Get my free estimate'}
                    </>
                )}
            </button>

            <p className="text-center text-xs text-foreground-muted">
                Free, no obligation. NDA on request. {replyNote} Or call/WhatsApp{' '}
                <TrackedLink event="whatsapp_click" location="form" href={whatsappHref()} target="_blank" rel="noopener" className="font-semibold text-foreground-secondary hover:text-accent">
                    {SITE_PHONE_DISPLAY}
                </TrackedLink>
                .
            </p>
        </form>
    );
}
