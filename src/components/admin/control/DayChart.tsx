'use client';

import { useState } from 'react';
import { dayLabel, number } from '@/lib/leads/format';

interface Point { day: string; value: number }

/** One measure per day (or per week over long periods). One scale, one colour. */
export default function DayChart({ title, unit, points, accent = false }: { title: string; unit: [string, string]; points: Point[]; accent?: boolean }) {
    const [on, setOn] = useState<number | null>(null);
    const size = points.length > 100 ? 7 : 1;
    const bars: { from: string; to: string; value: number }[] = [];
    // Weeks count back from today, so the newest bar is always a full week.
    for (let end = points.length; end > 0; end -= size) {
        const part = points.slice(Math.max(0, end - size), end);
        bars.unshift({ from: part[0].day, to: part[part.length - 1].day, value: part.reduce((n, p) => n + p.value, 0) });
    }
    const total = points.reduce((n, p) => n + p.value, 0);
    const top = Math.max(1, ...bars.map((b) => b.value));
    const shown = on === null ? null : bars[on];
    const name = (b: { from: string; to: string }) => (b.from === b.to ? dayLabel(b.from) : `${dayLabel(b.from)} to ${dayLabel(b.to)}`);
    const count = (n: number) => `${number(n)} ${n === 1 ? unit[0] : unit[1]}`;

    return (
        <figure>
            <figcaption className="flex items-baseline justify-between gap-4 text-sm">
                <span className="font-medium text-foreground">{title}</span>
                <span className="tabular-nums text-foreground-secondary" aria-live="polite">
                    {shown ? <><strong className="font-semibold text-foreground">{count(shown.value)}</strong>, {name(shown)}</> : count(total)}
                </span>
            </figcaption>
            <div className="relative mt-8 h-32 border-b border-border" onPointerLeave={() => setOn(null)}>
                <span aria-hidden className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
                <span aria-hidden className="absolute -top-5 right-0 text-xs tabular-nums text-foreground-muted">{number(top)}</span>
                <div className="absolute inset-0 flex items-end">
                    {bars.map((b, i) => (
                        <div key={b.from} className="flex h-full min-w-0 flex-1 items-end justify-center px-px" onPointerEnter={() => setOn(i)} onPointerDown={() => setOn(i)}>
                            <span
                                className={`w-full max-w-[22px] rounded-t-[4px] transition-opacity ${accent ? 'bg-accent dark:bg-[#FB923C]' : 'bg-[#33405A] dark:bg-[#8FA3C8]'} ${on !== null && on !== i ? 'opacity-40' : ''}`}
                                style={{ height: b.value ? `max(3px, ${(b.value / top) * 100}%)` : 0 }}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div aria-hidden className="mt-2 flex justify-between text-xs text-foreground-muted">
                <span>{dayLabel(points[0].day)}</span>
                <span>Today</span>
            </div>
            <details className="mt-2 text-sm">
                <summary className="inline-flex min-h-[32px] cursor-pointer items-center text-foreground-muted hover:text-foreground">Show as a table</summary>
                <div className="mt-2 max-h-56 overflow-y-auto">
                    <table className="w-full text-left tabular-nums">
                        <thead className="sr-only"><tr><th>Date</th><th>{title}</th></tr></thead>
                        <tbody>
                            {[...bars].reverse().map((b) => (
                                <tr key={b.from} className="border-t border-border"><td className="py-1.5 text-foreground-secondary">{name(b)}</td><td className="py-1.5 text-right text-foreground">{number(b.value)}</td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </details>
        </figure>
    );
}
