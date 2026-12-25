'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/tracking';
import { Written, useOnScreen, vars } from './runParts';

/**
 * A job an agent does, from request to result: the hero of the AI service pages.
 *
 * It plays by itself. The request arrives, a beam crosses the time axis while
 * each step fills, a guardrail clears or holds the work, and the result is
 * written out. Then the next job starts. The bar under the active tab is the
 * timer, so pausing the CSS animations also pauses the rotation.
 *
 * The jobs are everyday ones any company has. They illustrate the kind of
 * agent we build, they are not client data, and the caption says so. Motion is
 * CSS only (`.run-*` in globals.css); starting a job remounts the run.
 */

type Step = { name: string; detail: string; seconds: number; guard?: boolean };
export type JobId = 'enquiry' | 'booking' | 'invoice' | 'report' | 'question';
type Job = {
    id: JobId;
    label: string;
    from: string;
    request: string;
    steps: Step[];
    to: string;
    result: string;
};

const JOBS: Job[] = [
    {
        id: 'enquiry',
        label: 'Answer a new enquiry',
        from: 'A message from your website',
        request: 'Hi, what would this cost for a team of 40, and how soon could we start?',
        steps: [
            { name: 'Understands the message', detail: 'Price, and a start date', seconds: 1 },
            { name: 'Finds the answers', detail: 'In your price list and calendar', seconds: 1.4 },
            { name: 'Writes the reply', detail: 'In your tone of voice', seconds: 1.5 },
            { name: 'Guardrail', detail: 'Price matches the list', seconds: 0.7, guard: true },
            { name: 'Sends and records it', detail: 'Follow-up set for Thursday', seconds: 1 },
        ],
        to: 'The customer gets',
        result: 'Thanks for asking. The Team plan fits 40 people, and you could start on Monday. Here is the price, with two times for a call.',
    },
    {
        id: 'booking',
        label: 'Move a booking',
        from: 'A WhatsApp message',
        request: 'Something came up. Can I move my Tuesday appointment to Friday?',
        steps: [
            { name: 'Understands the message', detail: 'Wants a different day', seconds: 0.9 },
            { name: 'Finds the booking', detail: 'Tuesday, 3 pm', seconds: 1.1 },
            { name: 'Checks the calendar', detail: 'Friday, 3 pm or 5 pm', seconds: 1.5 },
            { name: 'Guardrail', detail: 'Over a day ahead, so allowed', seconds: 0.7, guard: true },
            { name: 'Moves it and confirms', detail: 'Calendar and reminder set', seconds: 1.2 },
        ],
        to: 'The customer gets',
        result: 'Done. You are now booked for Friday at 3 pm. If 5 pm suits you better, just reply “5”.',
    },
    {
        id: 'invoice',
        label: 'Check an invoice',
        from: 'An email with a PDF',
        request: 'Please find attached our invoice for this month. 12 items, due in 15 days.',
        steps: [
            { name: 'Reads the PDF', detail: 'All 12 items and the total', seconds: 1.1 },
            { name: 'Finds the order', detail: 'By number and supplier', seconds: 1 },
            { name: 'Compares every line', detail: 'One quantity does not match', seconds: 1.7 },
            { name: 'Guardrail', detail: 'Mismatch, so payment waits', seconds: 0.7, guard: true },
            { name: 'Drafts the question', detail: 'Ready for a person to send', seconds: 1.1 },
        ],
        to: 'Your team sees',
        result: 'Line 7 bills for 40, but the order says 30. Payment is on hold and an email to the supplier is ready for you to check.',
    },
    {
        id: 'report',
        label: 'Write the weekly report',
        from: 'Every Monday at 8 am',
        request: 'Send the team a summary of last week, and flag anything unusual.',
        steps: [
            { name: 'Collects the numbers', detail: 'Sales, support and website', seconds: 1.2 },
            { name: 'Compares the weeks', detail: 'Against the four before it', seconds: 1.2 },
            { name: 'Finds what changed', detail: 'Slower replies on Thursday', seconds: 1.4 },
            { name: 'Guardrail', detail: 'Every figure has a source', seconds: 0.8, guard: true },
            { name: 'Writes and sends it', detail: 'In the team channel by 9 am', seconds: 1 },
        ],
        to: 'Your team gets',
        result: 'Enquiries rose for the third week. Replies slowed on Thursday, when two people were away. One thing to decide today: cover for next Thursday.',
    },
    {
        id: 'question',
        label: 'Answer a staff question',
        from: 'A question in the team chat',
        request: 'How many days of leave can I carry over to next year?',
        steps: [
            { name: 'Understands the question', detail: 'Leave, carried over', seconds: 0.8 },
            { name: 'Guardrail', detail: 'Only files this person can open', seconds: 0.7, guard: true },
            { name: 'Searches your documents', detail: 'By keyword and by meaning', seconds: 1.5 },
            { name: 'Checks the answer', detail: 'Every claim needs a source', seconds: 1.3 },
            { name: 'Replies with the page', detail: 'Or says it does not know', seconds: 1 },
        ],
        to: 'The employee gets',
        result: 'Up to 5 days, if you use them by 31 March. Source: Leave Policy, page 14.',
    },
];

/** Seconds before the first step (the request arrives) and after the last (time to read the result). */
const LEAD = 1.1;
const HOLD = 4.6;

export default function AgentRun({ jobs, className = '' }: { jobs: JobId[]; className?: string }) {
    const available = jobs.flatMap((id) => JOBS.filter((j) => j.id === id));
    const [index, setIndex] = useState(0);
    const [run, setRun] = useState(0);
    const [ref, onScreen] = useOnScreen<HTMLElement>();
    const [paused, setPaused] = useState(false);
    const job = available[index] ?? available[0];
    const total = job.steps.reduce((sum, s) => sum + s.seconds, 0);
    const done = LEAD + total;

    const start = (i: number) => {
        setIndex(i);
        setRun((n) => n + 1);
    };
    const choose = (i: number) => {
        setPaused(false);
        start(i);
        trackEvent('agent_demo', { job: available[i].id });
    };

    let clock = 0;
    const steps = job.steps.map((s) => {
        const from = clock;
        clock += s.seconds;
        return { ...s, from };
    });

    const timer = (
        <span
            key={run}
            className="run-timer absolute inset-0 origin-left bg-accent"
            style={vars({ '--cycle': `${(done + HOLD).toFixed(2)}s` })}
            onAnimationEnd={() => start((index + 1) % available.length)}
        />
    );

    return (
        <figure ref={ref} className={`run m-0 ${onScreen && !paused ? 'run-play' : ''} ${className}`}>
            <div className="overflow-hidden rounded-2xl border border-border bg-background-card shadow-stage">
                {/* The jobs. The line under the active one fills as its run plays. */}
                {available.length > 1 ? (
                    <div className={`grid grid-cols-2 border-b border-border ${available.length > 2 ? 'lg:grid-cols-4' : ''}`}>
                        {available.map((j, i) => (
                            <button
                                key={j.id}
                                type="button"
                                aria-pressed={i === index}
                                onClick={() => choose(i)}
                                className={`relative px-4 py-3.5 text-left text-[0.95rem] font-medium leading-snug transition-colors sm:px-6 sm:py-4 lg:text-center lg:text-base ${
                                    i === index ? 'text-foreground' : 'text-foreground-muted hover:text-foreground'
                                }`}
                            >
                                {j.label}
                                <span className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden" aria-hidden="true">
                                    {i === index && timer}
                                </span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="relative border-b border-border px-5 py-4 font-medium text-foreground sm:px-6">
                        {job.label}
                        <span className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden" aria-hidden="true">{timer}</span>
                    </div>
                )}

                <div
                    key={`${job.id}-${run}`}
                    className="grid text-left lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3.4fr)]"
                    style={vars({ '--lead': `${LEAD}s`, '--total': `${total.toFixed(2)}s`, '--done': `${done.toFixed(2)}s` })}
                >
                    {/* What comes in */}
                    <div className="relative p-5 sm:p-6 lg:p-7">
                        <p className="text-sm text-foreground-muted">{job.from}</p>
                        <p className="mt-3 min-h-[4.9rem] text-lg leading-snug text-foreground lg:text-[1.2rem] lg:leading-[1.4] xl:text-[1.4rem]">
                            <Written text={job.request} at={0.15} gap={0.05} />
                        </p>
                    </div>

                    {/* What the agent does */}
                    <div className="relative overflow-hidden border-y border-border bg-background-secondary/60 px-5 py-5 sm:px-6 lg:border-x lg:border-y-0 lg:px-8 lg:py-6">
                        <div className="run-head pointer-events-none absolute inset-y-0 left-[3.25rem] right-5 sm:left-14 sm:right-6 lg:left-16 lg:right-8" aria-hidden="true">
                            <span className="run-trail absolute inset-y-0 left-0 w-40 -translate-x-full" />
                            <span className="run-beam absolute inset-y-0 left-0 w-px" />
                        </div>
                        <ol className="relative space-y-4 lg:space-y-5" aria-label={`Steps the agent takes: ${job.label}`}>
                            {steps.map((s) => (
                                <li
                                    key={s.name}
                                    className={`grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 ${s.guard ? 'run-guard' : ''}`}
                                    style={vars({ '--s': `${(LEAD + s.from).toFixed(2)}s`, '--d': `${s.seconds}s`, '--e': `${(LEAD + s.from + s.seconds).toFixed(2)}s` })}
                                >
                                    <span className="run-dot relative mt-0.5 h-5 w-5 rounded-full" aria-hidden="true">
                                        <span className="run-now absolute inset-0 rounded-full" />
                                        <svg className="run-tick absolute inset-0 rounded-full" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m6 10.4 2.7 2.6L14 7.4" />
                                        </svg>
                                    </span>
                                    <span className="run-label flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                                        <span className="shrink-0 font-medium text-foreground">{s.name}</span>
                                        <span className="truncate text-[0.86rem] text-foreground-secondary sm:text-[0.95rem]">{s.detail}</span>
                                    </span>
                                    <span className="relative col-start-2 mt-2 h-1.5 rounded-full bg-foreground/[0.07]" aria-hidden="true">
                                        <span
                                            className="run-bar absolute inset-y-0 rounded-full"
                                            style={{ left: `${((s.from / total) * 100).toFixed(2)}%`, width: `${((s.seconds / total) * 100).toFixed(2)}%` }}
                                        />
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* What goes out */}
                    <div className="relative p-5 sm:p-6 lg:p-7">
                        <span className="run-arrive pointer-events-none absolute inset-0" aria-hidden="true" />
                        <p className="relative text-sm text-foreground-muted">{job.to}</p>
                        <div className="relative mt-3 min-h-[11rem] min-[380px]:min-h-[8.5rem] sm:min-h-[5rem]">
                            <span className="run-wait absolute inset-x-0 top-1.5 space-y-3" aria-hidden="true">
                                {['w-full', 'w-11/12', 'w-3/5'].map((w) => (
                                    <span key={w} className={`block h-3 rounded-full bg-foreground/[0.06] ${w}`} />
                                ))}
                            </span>
                            <p className="relative text-lg leading-snug text-foreground lg:text-[1.2rem] lg:leading-[1.4] xl:text-[1.4rem]">
                                <Written text={job.result} at={done + 0.2} gap={0.055} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex items-start justify-between gap-6 text-sm text-foreground-muted">
                <figcaption className="text-left">An illustration of the agents we build, not client data.</figcaption>
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="shrink-0 font-medium text-foreground-secondary underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground motion-reduce:hidden"
                >
                    {paused ? 'Play' : 'Pause'}
                </button>
            </div>
        </figure>
    );
}
