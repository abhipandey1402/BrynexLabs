'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Runs on every client-side page change:
 * - Scrolls to the very top (instantly, overriding CSS smooth-scroll), except on
 *   Back/Forward, where the browser restores the previous position, and when the
 *   URL targets an #anchor.
 * - Moves keyboard focus to <main> so keyboard and screen-reader users start at
 *   the new content instead of wherever the old page left them.
 * - Announces the new page title through a polite live region.
 */
export default function RouteChangeHandler() {
    const pathname = usePathname();
    // The path we last handled. Comparing paths (not counting renders) keeps the
    // initial load untouched even when React runs effects twice in development.
    const lastPath = useRef<string | null>(null);
    const cameFromHistory = useRef(false);
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
        const onPopState = () => {
            cameFromHistory.current = true;
        };
        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    useEffect(() => {
        if (lastPath.current === null || lastPath.current === pathname) {
            lastPath.current = pathname;
            return;
        }
        lastPath.current = pathname;

        const fromHistory = cameFromHistory.current;
        cameFromHistory.current = false;

        if (!fromHistory && !window.location.hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        }

        const main = document.getElementById('main-content');
        if (main) {
            if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
            main.focus({ preventScroll: true });
        }

        // Wait a frame so the new page's <title> is in place before announcing it.
        const id = window.requestAnimationFrame(() => setAnnouncement(document.title));
        return () => window.cancelAnimationFrame(id);
    }, [pathname]);

    return (
        <div aria-live="polite" aria-atomic="true" className="sr-only">
            {announcement}
        </div>
    );
}
