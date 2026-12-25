import { seconds } from '@/lib/leads/clock';
import { pageName, timeOf } from '@/lib/leads/format';
import { engagedSeconds } from '@/lib/leads/report';
import { EVENT_LABELS, type Visit, type VisitEvent } from '@/lib/leads/types';

const KEY_EVENTS = new Set(['generate_lead', 'lead_qualified', 'whatsapp_click', 'email_click', 'phone_click']);

function eventText(e: VisitEvent): string {
    const detail = e.m && e.m !== 'unspecified' ? e.m.replace(/[-_]/g, ' ') : '';
    if (e.t === 'cta_click') return `Clicked “${detail || 'a button'}”`;
    return detail ? `${EVENT_LABELS[e.t]} (${detail})` : EVENT_LABELS[e.t];
}

/**
 * A visit drawn like the job runs on the home page: each page is a bar that
 * starts where the last one ended and is as long as the time spent reading.
 */
export default function VisitTrack({ visit }: { visit: Visit }) {
    const total = Math.max(1, engagedSeconds(visit));
    let start = 0;
    const rows = visit.pages.map((page, i) => {
        const next = visit.pages[i + 1]?.at ?? '9999';
        const row = {
            page,
            left: (start / total) * 100,
            width: (page.s / total) * 100,
            events: visit.events.filter((e) => (i === 0 || e.at >= page.at) && e.at < next),
        };
        start += page.s;
        return row;
    });
    return (
        <ol className="space-y-3">
            {rows.map(({ page, left, width, events }, i) => (
                <li key={i} className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[minmax(0,13rem)_1fr_4.5rem]">
                    <span className="truncate font-medium text-foreground" title={page.p}>{pageName(page.p)}</span>
                    <span aria-hidden className="relative order-3 my-auto block h-2 rounded bg-background-tertiary/60 sm:order-none">
                        <span
                            className="absolute inset-y-0 min-w-[4px] rounded bg-[#33405A] dark:bg-[#8FA3C8]"
                            style={{ left: `min(${left}%, calc(100% - 4px))`, width: `${width}%` }}
                        />
                    </span>
                    <span className="text-foreground-secondary sm:text-right" title={`Scrolled ${page.d}% of the page, from ${timeOf(page.at)}`}>
                        {page.s > 0 ? seconds(page.s) : 'a glance'}
                    </span>
                    {events.length > 0 && (
                        <ul className="order-4 flex flex-wrap gap-x-4 gap-y-1 sm:col-span-3">
                            {events.map((e, j) => (
                                <li key={j} className={`flex items-center gap-1.5 ${KEY_EVENTS.has(e.t) ? 'font-semibold text-accent' : e.t === 'form_error' ? 'font-medium text-red-700 dark:text-red-300' : 'text-foreground-secondary'}`}>
                                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />{eventText(e)}
                                </li>
                            ))}
                        </ul>
                    )}
                </li>
            ))}
        </ol>
    );
}
