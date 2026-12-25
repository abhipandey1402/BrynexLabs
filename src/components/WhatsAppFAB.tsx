'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { whatsappHref } from '@/data/site';
import { trackEvent } from '@/lib/tracking';

/**
 * Floating WhatsApp button. Appears after a short delay so it never competes
 * with the hero, and sits above the sticky CTA on mobile.
 */
export default function WhatsAppFAB() {
    const [visible, setVisible] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const timer = window.setTimeout(() => setVisible(true), 4000);
        return () => window.clearTimeout(timer);
    }, []);

    const message = `Hi Brynex Labs, I'm on ${pathname || '/'} and would like to discuss a project.`;

    return (
        <a
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener"
            aria-label="Chat with Brynex Labs on WhatsApp"
            onClick={() => trackEvent('whatsapp_click', { location: 'fab', page: pathname })}
            className={`[body[data-menu-open]_&]:hidden fixed right-4 bottom-24 md:right-6 md:bottom-6 z-[91] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-all duration-500 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
                visible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-6'
            }`}
        >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.47-9.47 9.47zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.77.63.66 5.73.66 12a11.3 11.3 0 0 0 1.52 5.68L.57 23.5l5.96-1.56a11.36 11.36 0 0 0 5.5 1.4h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.32-8.04z" />
            </svg>
        </a>
    );
}
