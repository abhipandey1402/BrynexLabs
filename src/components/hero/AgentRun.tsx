'use client';

import { useState } from 'react';

/**
 * Hero visual: one production agent run, played step by step.
 *
 * It is an illustration of the kind of agent we build (tools, a policy lookup,
 * a guardrail, a traced reply), not client data, and the caption says so.
 * The sequence is pure CSS (`.run-*` in globals.css), so it plays without JS,
 * never delays the headline (the LCP element) and is static under
 * prefers-reduced-motion. "Replay" remounts the list to restart it.
 */

type Step = { title: string; detail: string; at: string; kind: 'read' | 'tool' | 'policy' | 'guard' | 'act' };

const STEPS: Step[] = [
    { kind: 'read', title: 'Understands the request', detail: 'Refund request for order #4821, item damaged', at: '0.8 s' },
    { kind: 'tool', title: 'Looks up the order', detail: 'Delivered 2 days ago, ₹2,340, paid online', at: '2.1 s' },
    { kind: 'policy', title: 'Checks the refund policy', detail: 'Damaged on arrival, within 7 days: eligible', at: '3.4 s' },
    { kind: 'guard', title: 'Guardrail check', detail: 'Under the ₹5,000 auto-approve limit. Larger refunds go to a person', at: '3.6 s' },
    { kind: 'act', title: 'Starts the refund and replies', detail: 'Refund raised in the payment system, reply sent', at: '4.9 s' },
];

function StepIcon({ kind }: { kind: Step['kind'] }) {
    const common = { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
    switch (kind) {
        case 'read':
            return <svg {...common}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
        case 'tool':
            return <svg {...common}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></svg>;
        case 'policy':
            return <svg {...common}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /><path d="M8 13h8M8 17h5" /></svg>;
        case 'guard':
            return <svg {...common}><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>;
        case 'act':
            return <svg {...common}><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></svg>;
    }
}

export default function AgentRun() {
    const [run, setRun] = useState(0);

    return (
        <figure className="relative m-0">
            {/* Warm light behind the card; decorative. */}
            <div className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 rounded-[3rem] bg-[radial-gradient(60%_55%_at_60%_40%,rgba(234,88,12,0.16),transparent_70%)] dark:bg-[radial-gradient(60%_55%_at_60%_40%,rgba(234,88,12,0.22),transparent_70%)]" aria-hidden="true" />

            <div
                key={run}
                className="run overflow-hidden rounded-[1.75rem] border border-border bg-background-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-20px_rgba(120,40,0,0.25)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
            >
                {/* Header */}
                <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-white" aria-hidden="true">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></svg>
                        </span>
                        <span>
                            <span className="block text-sm font-semibold text-foreground">Support agent</span>
                            <span className="block text-xs text-foreground-muted">WhatsApp, order desk</span>
                        </span>
                    </div>
                    <span className="relative inline-flex h-7 items-center overflow-hidden rounded-full border border-border px-3 text-xs font-semibold">
                        <span className="run-status-live inline-flex items-center gap-1.5 text-foreground-secondary">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-glow-pulse" aria-hidden="true" />
                            Working
                        </span>
                        <span className="run-status-done absolute inset-0 inline-flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                            Resolved
                        </span>
                    </span>
                </div>

                <div className="px-5 pb-5 pt-5 sm:px-6">
                    {/* Incoming message */}
                    <p className="run-msg ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-background-tertiary px-4 py-2.5 text-[0.95rem] leading-snug text-foreground">
                        Hi, order #4821 arrived damaged. Can I get a refund?
                    </p>

                    {/* Steps */}
                    <ol className="relative mt-5 space-y-3.5" aria-label="What the agent does">
                        <span className="absolute bottom-3 left-[15px] top-3 w-px bg-border" aria-hidden="true" />
                        <span className="run-rail absolute left-[15px] top-3 w-px origin-top bg-accent" style={{ bottom: '0.75rem' }} aria-hidden="true" />
                        {STEPS.map((step, i) => (
                            <li key={step.title} className="run-step relative flex gap-3.5" style={{ ['--i' as string]: i }}>
                                <span
                                    className={`relative z-10 mt-0.5 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border ${
                                        step.kind === 'guard'
                                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'border-border bg-background-card text-accent'
                                    }`}
                                >
                                    <StepIcon kind={step.kind} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="flex items-baseline justify-between gap-3">
                                        <span className="text-[0.95rem] font-semibold text-foreground">{step.title}</span>
                                        <span className="shrink-0 text-xs tabular-nums text-foreground-muted">{step.at}</span>
                                    </span>
                                    <span className="mt-0.5 block text-sm leading-snug text-foreground-secondary">{step.detail}</span>
                                </span>
                            </li>
                        ))}
                    </ol>

                    {/* Agent reply */}
                    <p className="run-reply mt-5 w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-accent-gradient px-4 py-2.5 text-[0.95rem] leading-snug text-white">
                        Sorry about that. Your refund of ₹2,340 has started and should reach you in 5–7 days.
                    </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-border bg-background-secondary/60 px-5 py-3 text-xs text-foreground-secondary sm:px-6">
                    <span>Every step traced and evaluated</span>
                    <button
                        type="button"
                        onClick={() => setRun((n) => n + 1)}
                        className="inline-flex items-center gap-1.5 rounded-md font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
                        Replay
                    </button>
                </div>
            </div>

            <figcaption className="mt-4 text-center text-sm text-foreground-muted lg:text-left">
                Illustration of a production agent we build: tools, a policy lookup, a guardrail and a full trace.
            </figcaption>
        </figure>
    );
}
