'use client';

import type { AnchorHTMLAttributes } from 'react';
import { trackEvent } from '@/lib/tracking';

/**
 * External contact link (WhatsApp, email) that reports the click, so enquiries
 * that skip the form still show up in analytics.
 */
export default function TrackedLink({
    event,
    location,
    onClick,
    ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: 'whatsapp_click' | 'email_click'; location: string }) {
    return (
        <a
            {...props}
            onClick={(e) => {
                trackEvent(event, { location });
                onClick?.(e);
            }}
        />
    );
}
