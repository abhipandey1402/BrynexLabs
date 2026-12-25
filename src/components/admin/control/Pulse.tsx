'use client';

import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { pageName, place } from '@/lib/leads/format';

interface Live { id: string; page: string; pages: number; source: string; city?: string; country?: string; leadId?: string }
interface PulseData { live: Live[]; lead: { id: string; name: string; source?: string; createdAt: string } | null }

const PulseContext = createContext<PulseData | null>(null);
const EVERY_MS = 30_000;

/** Where admin links start: '' on admin.<domain>, '/super-admin' elsewhere. */
export function useBase(): string {
    return usePathname()?.startsWith('/super-admin') ? '/super-admin' : '';
}

/** Checks twice a minute, only while the tab is in view, and says when a new lead arrives. */
export function PulseProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<PulseData | null>(null);
    const [fresh, setFresh] = useState<PulseData['lead']>(null);
    const known = useRef<string | null | undefined>(undefined);
    const base = useBase();
    const router = useRouter();

    useEffect(() => {
        let stopped = false;
        const check = async () => {
            if (document.visibilityState !== 'visible') return;
            try {
                const res = await fetch('/api/admin/pulse', { cache: 'no-store' });
                if (!res.ok || stopped) return;
                const next = (await res.json()) as PulseData;
                setData(next);
                const id = next.lead?.id ?? null;
                if (known.current !== undefined && id && id !== known.current && Date.now() - Date.parse(next.lead!.createdAt) < 10 * 60_000) {
                    setFresh(next.lead);
                    router.refresh();
                }
                known.current = id;
            } catch {
                // Offline for a moment: the next check will do.
            }
        };
        check();
        const timer = window.setInterval(check, EVERY_MS);
        document.addEventListener('visibilitychange', check);
        return () => { stopped = true; window.clearInterval(timer); document.removeEventListener('visibilitychange', check); };
    }, [router]);

    return (
        <PulseContext.Provider value={data}>
            {children}
            <div aria-live="polite" className="fixed bottom-5 right-5 z-[60] max-w-[calc(100vw-2.5rem)]">
                {fresh && (
                    <div className="flex items-center gap-5 rounded-xl bg-[#0A0F19] px-5 py-4 text-sm text-white ring-1 ring-white/15">
                        <p><span className="block font-semibold">New lead: {fresh.name}</span>{fresh.source && <span className="text-white/75">Found us through {fresh.source}</span>}</p>
                        <Link href={`${base}/leads/${fresh.id}`} onClick={() => setFresh(null)} className="font-semibold text-[#FB923C] underline underline-offset-4">Open</Link>
                        <button type="button" onClick={() => setFresh(null)} className="min-h-[32px] text-white/75 hover:text-white">Dismiss</button>
                    </div>
                )}
            </div>
        </PulseContext.Provider>
    );
}

/** "3 on the site now", in the sidebar. */
export function LiveCount({ onNavigate }: { onNavigate?: () => void }) {
    const data = useContext(PulseContext);
    const base = useBase();
    const n = data?.live.length ?? 0;
    return (
        <Link href={`${base}/visitors?show=live`} onClick={onNavigate} className="flex min-h-[40px] items-center gap-2.5 rounded-lg px-3 text-sm text-foreground-secondary hover:bg-background-secondary hover:text-foreground">
            <span aria-hidden className={`h-2 w-2 rounded-full ${n > 0 ? 'bg-green-600 motion-safe:animate-pulse' : 'bg-foreground-muted/50'}`} />
            {data === null ? 'Checking the site' : n === 0 ? 'Nobody on the site now' : `${n} on the site now`}
        </Link>
    );
}

/** Live visitors on the overview. Draws nothing when the site is quiet. */
export function LiveList() {
    const data = useContext(PulseContext);
    const base = useBase();
    if (!data || data.live.length === 0) return null;
    return (
        <section aria-label="On the site now">
            <h2 className="mb-3 flex items-center gap-2.5 text-xl font-medium text-foreground">
                <span aria-hidden className="h-2 w-2 rounded-full bg-green-600 motion-safe:animate-pulse" />On the site now
            </h2>
            <ul className="border-b border-border">
                {data.live.slice(0, 5).map((v) => (
                    <li key={v.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-3 text-sm">
                        <span className="font-medium text-foreground">{pageName(v.page)}{v.leadId && <> (<Link href={`${base}/leads/${v.leadId}`} className="text-accent underline underline-offset-4">a lead</Link>)</>}</span>
                        <span className="text-foreground-secondary">{[v.source, place(v.city, v.country), `${v.pages} ${v.pages === 1 ? 'page' : 'pages'}`].filter(Boolean).join(', ')}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
