/* eslint-disable @typescript-eslint/no-explicit-any */
import { recordEvent } from './journey';

/** The parts of an event worth keeping on the lead: which button, what they need. */
const DETAIL_KEYS = ['cta', 'location', 'need', 'budget', 'timeline', 'job', 'type'];

/**
 * Core Telemetry & Tracking Utility
 * Safely triggers conversion events across all loaded tracking pixels (GA4, Meta).
 * Fails gracefully if adblockers block the tracking scripts.
 */

export const trackEvent = (eventName: string, params?: Record<string, any>) => {
    // 0. Our own visit record, which works even when the scripts below are blocked.
    recordEvent(eventName, params && DETAIL_KEYS.map((k) => params[k]).filter(Boolean).join(', '));
    try {
        // 1. Google Analytics 4 (gtag)
        if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
            (window as any).gtag('event', eventName, params);
        }

        // 2. Meta Pixel (fbq)
        if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
            // Meta natively supports Standard Events (like 'Lead', 'Contact') or Custom Events.
            // If the event name isn't a standard Meta event, we map it as a custom event natively.
            const standardMetaEvents = ['AddPaymentInfo', 'AddToCart', 'CompleteRegistration', 'Contact', 'CustomizeProduct', 'Donate', 'FindLocation', 'InitiateCheckout', 'Lead', 'Purchase', 'Schedule', 'Search', 'StartTrial', 'SubmitApplication', 'Subscribe', 'ViewContent'];
            
            if (standardMetaEvents.includes(eventName)) {
                (window as any).fbq('track', eventName, params);
            } else {
                (window as any).fbq('trackCustom', eventName, params);
            }
        }
    } catch {
        // Silently fail if tracking is physically blocked locally by PiHole/Brave/uBlock.
        console.warn('Telemetry blocker explicitly prevented tracking event:', eventName);
    }
};

/**
 * High-Level Conversion Shortcuts
 */

let lastCtaSource: string | undefined;

/** The CTA that most recently opened the lead form (stored on the lead). */
export const getLastCtaSource = (): string | undefined => lastCtaSource;

export const trackConversion_StartProjectClick = (source: string) => {
    lastCtaSource = source;
    // A click is intent, not a lead: the lead events fire from ContactForm on submit.
    trackEvent('cta_click', { cta: source, page: typeof window !== 'undefined' ? window.location.pathname : undefined });
};

/** @deprecated ContactForm fires generate_lead itself; kept as a no-op for old call sites. */
export const trackConversion_FormSubmit = () => {};

export const trackConversion_ServiceView = (serviceName: string) => {
    trackEvent('view_service', {
        event_category: 'engagement',
        event_label: serviceName
    });
    // Meta Mapping
    trackEvent('ViewContent', { content_name: serviceName, content_category: 'Service Page' });
};
