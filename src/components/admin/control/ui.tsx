import Link from 'next/link';
import type { ReactNode } from 'react';
import { STAGE_LABELS, stageOf, type LeadStatus } from '@/lib/leads/types';
import { heatOf } from '@/lib/leads/score';

/** Shared, server-safe pieces of the control centre. Open sections, no boxes. */

export const button = 'inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:opacity-60';
export const primary = `${button} bg-accent text-white hover:bg-accent-dark`;
export const secondary = `${button} border border-border text-foreground hover:border-border-hover hover:bg-background-secondary`;
export const field = 'min-h-[40px] w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none';
/** A dropdown: same box as a field, with our own arrow so it keeps its distance from the edge. */
export const chooser = `${field} appearance-none truncate bg-chevron bg-[length:16px] bg-[position:right_10px_center] bg-no-repeat pr-9`;
export const link = 'font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

export function Section({ title, note, action, children, className = '' }: {
    title: string; note?: ReactNode; action?: ReactNode; children: ReactNode; className?: string;
}) {
    return (
        <section className={className} aria-label={title}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <div className="max-w-2xl">
                    <h2 className="text-xl font-medium text-foreground">{title}</h2>
                    {note && <p className="mt-1 text-sm leading-relaxed text-foreground-secondary">{note}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

export function Figure({ label, value, note, tone }: { label: string; value: string; note?: ReactNode; tone?: 'bad' }) {
    return (
        <div className="border-t border-border pt-4">
            <p className="text-sm text-foreground-secondary">{label}</p>
            <p className={`mt-1 text-[2rem] font-medium leading-tight tracking-tight ${tone === 'bad' ? 'text-red-600 dark:text-red-400' : 'text-foreground'}`}>{value}</p>
            {note && <p className="mt-1 text-sm leading-snug text-foreground-muted">{note}</p>}
        </div>
    );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div className="border-y border-border py-10">
            <p className="font-medium text-foreground">{title}</p>
            {children && <div className="mt-1 max-w-xl text-sm leading-relaxed text-foreground-secondary">{children}</div>}
        </div>
    );
}

export function Problem({ children }: { children: ReactNode }) {
    return <p role="alert" className="mb-8 rounded-lg border border-red-500/40 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">{children}</p>;
}

/** What is wrong or missing in a report, above everything else. */
export function Problems({ report }: { report: { problem: string | null; cut: boolean } }) {
    return (
        <>
            {report.problem && <Problem>{report.problem}</Problem>}
            {report.cut && <Problem>There are more visits than one report can hold, so the oldest are left out. Choose a shorter period for exact numbers.</Problem>}
        </>
    );
}

export function StageTag({ status }: { status: LeadStatus }) {
    const stage = stageOf(status);
    const tone = stage === 'won' ? 'text-green-700 dark:text-green-400' : stage === 'lost' ? 'text-foreground-muted' : 'text-foreground';
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium ${tone}`}>
            <span aria-hidden className={`h-2 w-2 rounded-full ${stage === 'won' ? 'bg-green-600' : stage === 'lost' ? 'bg-foreground-muted/50' : stage === 'new' ? 'bg-accent' : 'bg-chart'}`} />
            {STAGE_LABELS[stage]}
        </span>
    );
}

export function Heat({ score }: { score?: number }) {
    const heat = heatOf(score);
    if (!heat) return <span className="text-sm text-foreground-muted">No score</span>;
    return (
        <span className={`whitespace-nowrap text-sm tabular-nums ${heat === 'Hot' ? 'font-semibold text-accent' : 'text-foreground-secondary'}`}>
            {heat} {score}
        </span>
    );
}

/** One row of a ranked list: name, a thin bar, the number. */
export function BarRow({ name, count, max, detail, href }: { name: ReactNode; count: number; max: number; detail?: ReactNode; href?: string }) {
    const body = (
        <>
            <span className="flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0 truncate font-medium text-foreground">{name}</span>
                <span className="shrink-0 tabular-nums text-foreground-secondary">{detail ?? count}</span>
            </span>
            <span aria-hidden className="mt-2 block h-1.5 rounded-r-[4px] bg-chart" style={{ width: `${max > 0 ? Math.max(count > 0 ? 1 : 0, (count / max) * 100) : 0}%` }} />
        </>
    );
    return (
        <li>
            {href ? <Link href={href} className="block rounded py-2.5 hover:[&_span:first-child>span:first-child]:text-accent">{body}</Link> : <div className="py-2.5">{body}</div>}
        </li>
    );
}

export function Tabs({ items, label }: { items: { label: string; href: string; active: boolean; count?: number }[]; label: string }) {
    return (
        <nav aria-label={label} className="-mx-5 flex gap-6 overflow-x-auto border-b border-border px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {items.map((t) => (
                <Link
                    key={t.label}
                    href={t.href}
                    scroll={false}
                    aria-current={t.active ? 'page' : undefined}
                    className={`-mb-px flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 text-sm font-medium transition-colors ${
                        t.active ? 'border-accent text-foreground' : 'border-transparent text-foreground-secondary hover:text-foreground'
                    }`}
                >
                    {t.label}
                    {t.count !== undefined && <span className="tabular-nums text-foreground-muted">{t.count}</span>}
                </Link>
            ))}
        </nav>
    );
}
