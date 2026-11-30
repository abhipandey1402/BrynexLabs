'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hero visual: one production agent run, shown as a chat next to its trace.
 *
 * It illustrates the kind of agent we build (tools, a policy lookup, a
 * guardrail, a traced reply). It is not client data, and the caption says so.
 * The sequence is pure CSS (`.ar-*` in globals.css). With JS it waits until
 * the window is on screen, so visitors actually see it play; without JS it
 * plays on load. It never delays the headline (the LCP element) and shows the
 * finished run under prefers-reduced-motion. "Replay" remounts the window.
 */

const TOTAL = 4.9; // seconds, end of the last span

type Span = { name: string; detail: string; start: number; end: number; guard?: boolean };

const SPANS: Span[] = [
    { name: 'Reads the message', detail: 'Refund request, item damaged', start: 0, end: 0.8 },
    { name: 'Looks up order #4821', detail: 'Delivered 2 days ago, ₹2,340, paid online', start: 0.8, end: 2.1 },
    { name: 'Checks the refund policy', detail: 'Damaged on arrival, within 7 days: eligible', start: 2.1, end: 3.4 },
    { name: 'Guardrail: refund limit', detail: 'Under ₹5,000, so no human sign-off needed', start: 3.4, end: 3.6, guard: true },
    { name: 'Issues the refund', detail: 'Refund raised in the payment system', start: 3.6, end: 4.4 },
    { name: 'Replies on WhatsApp', detail: 'Answer sent to the customer', start: 4.4, end: 4.9 },
];

const TOOLS = ['Order database', 'Refund policy', 'Payment gateway', 'WhatsApp'];

const pct = (n: number) => `${((n / TOTAL) * 100).toFixed(2)}%`;

export default function AgentRun() {
    const [run, setRun] = useState(0);
    const [play, setPlay] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) {
            setPlay(true);
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setPlay(true);
                    io.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <figure ref={ref} className="ar-stage relative m-0">
            <div
                key={run}
                className={`ar ar-window ${play ? 'ar-play' : ''} relative overflow-hidden rounded-[22px] border border-border bg-background-card shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_30px_80px_-30px_rgba(120,45,10,0.35),0_8px_24px_-12px_rgba(0,0,0,0.12)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]`}
            >
                {/* Title bar */}
                <div className="flex items-center justify-between gap-4 border-b border-border bg-background-secondary/70 px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                        </span>
                        <span className="truncate text-sm font-medium text-foreground">Support agent, order desk</span>
                    </div>
                    <span className="relative inline-flex h-7 shrink-0 items-center overflow-hidden rounded-full border border-border bg-background-card px-3 text-xs font-semibold">
                        <span className="ar-live inline-flex items-center gap-1.5 text-foreground-secondary">
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                            </span>
                            Working
                        </span>
                        <span className="ar-done absolute inset-0 inline-flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                            Resolved
                        </span>
                    </span>
                </div>

                <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
                    {/* Chat */}
                    <div className="flex flex-col gap-3 border-b border-border bg-background-secondary/40 p-4 sm:p-5 md:border-b-0 md:border-r">
                        <p className="text-xs font-medium text-foreground-muted">Customer on WhatsApp</p>
                        <p className="ar-msg w-fit max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-background-card px-3.5 py-2.5 text-[0.9rem] leading-snug text-foreground">
                            Hi, order #4821 arrived damaged. Can I get a refund?
                        </p>
                        {/* Typing dots and the reply share one cell, so the reply lands without a layout shift. */}
                        <div className="grid justify-items-end">
                            <span className="ar-typing flex w-fit gap-1 self-start rounded-2xl rounded-tr-md bg-background-tertiary px-3.5 py-3 [grid-area:1/1]" aria-hidden="true">
                                <span className="ar-dot h-1.5 w-1.5 rounded-full bg-foreground-muted" />
                                <span className="ar-dot h-1.5 w-1.5 rounded-full bg-foreground-muted [animation-delay:.15s]" />
                                <span className="ar-dot h-1.5 w-1.5 rounded-full bg-foreground-muted [animation-delay:.3s]" />
                            </span>
                            <p className="ar-reply w-fit max-w-[92%] rounded-2xl rounded-tr-md bg-accent px-3.5 py-2.5 text-[0.9rem] leading-snug text-white [grid-area:1/1]">
                                Sorry about that. Your refund of ₹2,340 has started and should reach you in 5–7 days.
                            </p>
                        </div>

                        <div className="mt-auto hidden pt-6 md:block">
                            <p className="text-xs font-medium text-foreground-muted">Connected to</p>
                            <ul className="mt-2 flex flex-wrap gap-1.5 text-xs text-foreground-secondary">
                                {TOOLS.map((t) => (
                                    <li key={t} className="rounded-md border border-border bg-background-card px-2 py-1">{t}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Trace */}
                    <div className="p-4 sm:p-5">
                        <div className="mb-3 flex items-baseline justify-between text-xs font-medium text-foreground-muted">
                            <span>What the agent did</span>
                            <span className="tabular-nums">0 s to {TOTAL} s</span>
                        </div>
                        <ol className="relative space-y-2.5" aria-label="Steps the agent took">
                            {SPANS.map((s, i) => (
                                <li
                                    key={s.name}
                                    className="ar-row grid grid-cols-1 gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-4"
                                    style={{ ['--s' as string]: `${s.start}s`, ['--d' as string]: `${(s.end - s.start).toFixed(2)}s`, ['--i' as string]: i }}
                                >
                                    <span className="min-w-0">
                                        <span className="flex items-center gap-1.5 text-[0.9rem] font-medium text-foreground">
                                            {s.guard && (
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
                                            )}
                                            {s.name}
                                        </span>
                                        <span className="block truncate text-[0.8rem] text-foreground-muted">{s.detail}</span>
                                    </span>
                                    <span className="flex items-center gap-2.5">
                                        <span className="relative h-2 flex-1 rounded-full bg-foreground/[0.06]">
                                            <span
                                                className={`ar-bar absolute inset-y-0 rounded-full ${s.guard ? 'bg-emerald-500' : 'bg-accent-gradient'}`}
                                                style={{ left: pct(s.start), width: `max(6px, ${pct(s.end - s.start)})` }}
                                            />
                                        </span>
                                        <span className="ar-time w-9 shrink-0 text-right text-xs tabular-nums text-foreground-secondary">
                                            {(s.end - s.start).toFixed(1)} s
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-xs text-foreground-secondary sm:px-5">
                    <span className="ar-summary">Resolved in {TOTAL} seconds. Every step logged and checked.</span>
                    <button
                        type="button"
                        onClick={() => setRun((n) => n + 1)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
                        Replay
                    </button>
                </div>
            </div>

            <figcaption className="mt-4 text-center text-sm text-foreground-muted">
                An illustration of the kind of agent we build: it uses your tools, follows your policy and stops at a guardrail.
            </figcaption>
        </figure>
    );
}
