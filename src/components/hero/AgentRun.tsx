'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/tracking';

/**
 * The site's signature: a job an agent does, played on a time axis.
 *
 * Visitors pick a job and watch each step run in real time, including the
 * point where a guardrail stops or clears it. It illustrates the kind of agent
 * we build, it is not client data, and the caption says so. Motion is CSS only
 * (`.run-*` in globals.css); picking a job or "Play again" remounts the run.
 */

type Step = { name: string; detail: string; start: number; end: number; guard?: boolean };
export type JobId = 'refund' | 'invoice' | 'policy';
type Job = { id: JobId; label: string; steps: Step[]; resultLabel: string; result: string };

const JOBS: Job[] = [
    {
        id: 'refund',
        label: 'Refund a damaged order',
        steps: [
            { name: 'Reads the message', detail: '“Order #4821 arrived damaged”', start: 0, end: 0.8 },
            { name: 'Looks up the order', detail: 'Delivered two days ago, ₹2,340, paid online', start: 0.8, end: 2.1 },
            { name: 'Checks the refund policy', detail: 'Damaged within 7 days, so it qualifies', start: 2.1, end: 3.3 },
            { name: 'Guardrail', detail: 'Under the ₹5,000 limit, no sign-off needed', start: 3.3, end: 3.6, guard: true },
            { name: 'Issues the refund', detail: 'Raised in the payment system', start: 3.6, end: 4.4 },
            { name: 'Replies on WhatsApp', detail: 'And logs every step', start: 4.4, end: 4.9 },
        ],
        resultLabel: 'The customer gets',
        result: 'Sorry about that. Your refund of ₹2,340 has started and should reach you in 5–7 days.',
    },
    {
        id: 'invoice',
        label: 'Check a supplier invoice',
        steps: [
            { name: 'Reads the PDF', detail: '12 line items, ₹84,300', start: 0, end: 1 },
            { name: 'Finds the purchase order', detail: 'Matched by number and supplier', start: 1, end: 1.9 },
            { name: 'Compares line by line', detail: 'One quantity does not match', start: 1.9, end: 3.3 },
            { name: 'Guardrail', detail: 'Mismatch found, so payment is held', start: 3.3, end: 3.6, guard: true },
            { name: 'Drafts the query', detail: 'An email to the supplier, ready to send', start: 3.6, end: 4.6 },
            { name: 'Hands it to accounts', detail: 'A person decides', start: 4.6, end: 5.1 },
        ],
        resultLabel: 'Accounts sees',
        result: 'Line 7 bills 40 units, the order says 30. Payment is on hold and the supplier email is drafted.',
    },
    {
        id: 'policy',
        label: 'Answer a staff question',
        steps: [
            { name: 'Reads the question', detail: '“How much leave can I carry over?”', start: 0, end: 0.6 },
            { name: 'Guardrail', detail: 'Only searches files this person can open', start: 0.6, end: 0.9, guard: true },
            { name: 'Searches the documents', detail: 'By keyword and by meaning', start: 0.9, end: 2.1 },
            { name: 'Picks the best passages', detail: 'Keeps 3 of 20', start: 2.1, end: 3 },
            { name: 'Checks the answer', detail: 'Every claim must be in the source', start: 3, end: 3.9 },
            { name: 'Replies with the page', detail: 'Or says it does not know', start: 3.9, end: 4.5 },
        ],
        resultLabel: 'The employee gets',
        result: 'Up to 5 days, if you use them by 31 March. Source: Leave Policy, page 14.',
    },
];

const pct = (n: number, total: number) => `${((n / total) * 100).toFixed(2)}%`;

export default function AgentRun({ jobs, className = '' }: { jobs?: JobId[]; className?: string }) {
    const available = jobs ? jobs.flatMap((id) => JOBS.filter((j) => j.id === id)) : JOBS;
    const [jobId, setJobId] = useState<JobId>(available[0].id);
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
            { threshold: 0.15 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const job = available.find((j) => j.id === jobId) ?? available[0];
    const total = job.steps[job.steps.length - 1].end;
    const start = (id: JobId) => {
        setJobId(id);
        setRun((n) => n + 1);
        setPlay(true);
        trackEvent('agent_demo', { job: id });
    };

    return (
        <figure ref={ref} className={`relative m-0 ${className}`}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="text-[0.95rem] text-foreground-secondary">{available.length > 1 ? 'Give it a job:' : `Watch one job: ${job.label.toLowerCase()}`}</p>
                {available.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                        {available.map((j) => (
                            <button
                                key={j.id}
                                type="button"
                                aria-pressed={j.id === job.id}
                                onClick={() => start(j.id)}
                                className={`rounded-full border px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                                    j.id === job.id
                                        ? 'border-foreground bg-foreground text-background'
                                        : 'border-border text-foreground-secondary hover:border-border-hover hover:text-foreground'
                                }`}
                            >
                                {j.label}
                            </button>
                        ))}
                    </div>
                )}
                <button
                    type="button"
                    onClick={() => start(job.id)}
                    className="ml-auto text-[0.95rem] font-medium text-foreground-secondary underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                    Play again
                </button>
            </div>

            <div
                key={`${job.id}-${run}`}
                className={`run ${play ? 'run-play' : ''} mt-6`}
                style={{ ['--total' as string]: `${total}s` }}
            >
                <div className="relative overflow-hidden border-y border-border py-5 md:py-6">
                    {/* Second marks */}
                    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
                        {[1, 2, 3, 4].filter((s) => s < total).map((s) => (
                            <span key={s} className="absolute inset-y-0 w-px bg-foreground/[0.07]" style={{ left: pct(s, total) }} />
                        ))}
                    </div>
                    {/* Playhead: a line of light that crosses the axis in real time */}
                    <div className="run-head pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
                        <span className="run-glow absolute left-0 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2" />
                        <span className="absolute inset-y-0 left-0 w-px bg-[#FF9A5C]" />
                    </div>

                    <ol className="relative space-y-5 md:space-y-1.5" aria-label={`Steps the agent takes: ${job.label}`}>
                        {job.steps.map((s) => {
                            // The label sits after the bar while there is room, and before it near the end.
                            const after = s.end / total <= 0.56;
                            return (
                                <li
                                    key={s.name}
                                    className="relative md:h-10"
                                    style={{
                                        ['--s' as string]: `${s.start}s`,
                                        ['--d' as string]: `${(s.end - s.start).toFixed(2)}s`,
                                        ['--l' as string]: after ? `calc(${pct(s.end, total)} + 16px)` : '0px',
                                        ['--r' as string]: after ? '0px' : `calc(${pct(total - s.start, total)} + 16px)`,
                                    }}
                                >
                                    <span
                                        className={`run-label flex flex-col gap-x-3 md:absolute md:inset-y-0 md:left-[var(--l)] md:right-[var(--r)] md:flex-row md:items-center ${after ? '' : 'md:justify-end'}`}
                                    >
                                        <span className="shrink-0 text-[1.05rem] font-medium text-foreground">{s.name}</span>
                                        <span className="text-[0.95rem] text-foreground-secondary md:truncate">{s.detail}</span>
                                    </span>
                                    <span className="relative mt-2 block h-2 md:absolute md:inset-x-0 md:inset-y-1.5 md:mt-0 md:h-auto" aria-hidden="true">
                                        <span
                                            className={`run-bar absolute inset-y-0 rounded-[5px] ${s.guard ? 'bg-[#3DD6A0]' : 'bg-[#F4631E]'}`}
                                            style={{ left: pct(s.start, total), width: pct(s.end - s.start, total) }}
                                        />
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-12 md:gap-8">
                    <p className="run-result text-lg leading-snug text-foreground md:col-span-8">
                        <span className="text-foreground-secondary">{job.resultLabel}: </span>
                        {job.result}
                    </p>
                    <figcaption className="text-sm leading-relaxed text-foreground-muted md:col-span-4 md:text-right">
                        {total} seconds from start to finish. An illustration of the agents we build, not client data.
                    </figcaption>
                </div>
            </div>
        </figure>
    );
}
