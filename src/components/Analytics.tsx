/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import { captureAttribution, recordPageVisit } from '@/lib/attribution';
import { recordPage } from '@/lib/journey';

function AnalyticsInner() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
    const metaId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

    // First-touch attribution for lead tracking (UTM, referrer, landing page).
    useEffect(() => {
        captureAttribution();
    }, []);

    // Engagement trail (pages visited + time on site) for lead scoring.
    useEffect(() => {
        if (!pathname) return;
        recordPageVisit(pathname);
        recordPage(pathname);
    }, [pathname]);

    // One page_view per route (initial load included). The init below sets
    // send_page_view:false so the first view isn't counted twice. gtag is
    // queued through dataLayer, so this works even before gtag.js has loaded.
    useEffect(() => {
        if (!pathname || !gaId || typeof window === 'undefined') return;
        const w = window as any;
        w.dataLayer = w.dataLayer || [];
        if (!w.__bxGaInit) {
            // Must match gtag's own stub exactly: GA only processes the arguments
            // object, and silently ignores a rest-parameter array.
            // eslint-disable-next-line prefer-rest-params
            w.gtag = w.gtag || function gtag() { w.dataLayer.push(arguments); };
            w.gtag('js', new Date());
            w.gtag('config', gaId, { send_page_view: false });
            w.__bxGaInit = true;
        }
        const query = searchParams.toString();
        w.gtag('event', 'page_view', {
            page_path: pathname + (query ? `?${query}` : ''),
            page_location: window.location.href,
            page_title: document.title,
        });
    }, [pathname, searchParams, gaId]);

    return (
        <>
            {/* Google Analytics 4 */}
            {gaId && (
                <>
                    {/* Init + page_view are queued in the effect above; this loads the library. */}
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
                </>
            )}

            {/* Microsoft Clarity (UX Heatmaps/Recordings) */}
            {clarityId && (
                <Script id="microsoft-clarity" strategy="lazyOnload">
                    {`
                        (function(c,l,a,r,i,t,y){
                            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                        })(window, document, "clarity", "script", "${clarityId}");
                    `}
                </Script>
            )}

            {/* Meta (Facebook) Pixel */}
            {metaId && (
                <Script id="meta-pixel" strategy="lazyOnload">
                    {`
                        !function(f,b,e,v,n,t,s)
                        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window, document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', '${metaId}');
                        fbq('track', 'PageView');
                    `}
                </Script>
            )}
        </>
    );
}

export default function Analytics() {
    return (
        <Suspense fallback={null}>
            <AnalyticsInner />
        </Suspense>
    );
}
