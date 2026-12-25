import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import RangeBar from '@/components/admin/control/RangeBar';
import VisitTrack from '@/components/admin/control/VisitTrack';
import { Empty, Problem, Tabs, link } from '@/components/admin/control/ui';
import { adminBase } from '@/lib/adminBase';
import { loadReport, one, type Params } from '@/lib/leadReport';
import { CHANNEL_LABELS, type Channel } from '@/lib/leads/channels';
import { seconds } from '@/lib/leads/clock';
import { ago, dateOf, number, pageName, place, timeOf } from '@/lib/leads/format';
import { engagedSeconds, has, isEngaged, landingOf } from '@/lib/leads/report';
import type { Visit } from '@/lib/leads/types';

export const dynamic = 'force-dynamic';

const STEP = 40;
const LIVE_MS = 5 * 60_000;

const VIEWS: { key: string; label: string; test: (v: Visit, now: string) => boolean; empty: string }[] = [
    { key: 'engaged', label: 'Stayed to read', test: isEngaged, empty: 'Nobody read a second page or stayed 30 seconds in this period.' },
    { key: 'live', label: 'On the site now', test: (v, now) => Date.parse(now) - Date.parse(v.lastAt) < LIVE_MS, empty: 'Nobody has been active in the last 5 minutes.' },
    { key: 'leads', label: 'Leads', test: (v) => Boolean(v.leadId), empty: 'No visit in this period belongs to a lead.' },
    { key: 'dropped', label: 'Started the form, did not send', test: (v) => has(v, 'form_start') && !has(v, 'generate_lead'), empty: 'Everyone who started the form sent it.' },
    { key: 'other', label: 'Used WhatsApp or email', test: (v) => has(v, 'whatsapp_click', 'email_click', 'phone_click'), empty: 'Nobody used WhatsApp, email or phone in this period.' },
    { key: 'returning', label: 'Came back', test: (v) => v.returning, empty: 'No repeat visits in this period.' },
    { key: 'all', label: 'All visits', test: () => true, empty: 'No visits in this period. They are recorded from the day this version goes live.' },
];

function result(v: Visit): string | null {
    if (has(v, 'generate_lead')) return 'Sent the form';
    if (has(v, 'whatsapp_click')) return 'Opened WhatsApp';
    if (has(v, 'email_click', 'phone_click')) return 'Clicked email or phone';
    if (has(v, 'form_start')) return 'Started the form, did not send it';
    if (has(v, 'estimator_complete')) return 'Finished the cost estimator';
    return null;
}

export default async function VisitorsPage({ searchParams }: { searchParams: Params }) {
    const base = adminBase();
    const r = await loadReport(searchParams);
    const view = VIEWS.find((v) => v.key === one(searchParams, 'show')) ?? VIEWS[0];
    const channel = one(searchParams, 'channel') as Channel | '';
    const count = Math.min(1000, Math.max(STEP, Number(one(searchParams, 'n')) || STEP));
    const pool = r.visits.filter((v) => !channel || v.channel === channel);
    const list = pool.filter((v) => view.test(v, r.now));
    const href = (changes: Record<string, string>) => {
        const q = new URLSearchParams({ days: String(r.days), market: r.market, show: view.key, ...(channel ? { channel } : {}), ...changes });
        for (const [k, v] of Array.from(q.entries())) if (!v) q.delete(k);
        return `${base}/visitors?${q}`;
    };

    return (
        <AdminShell title="Visitors">
            {r.problem && <Problem>{r.problem}</Problem>}
            {r.cut && <Problem>There are more visits than one report can hold, so the oldest are left out. Choose a shorter period for exact numbers.</Problem>}
            <RangeBar days={r.days} market={r.market} />
            <Tabs label="Kinds of visit" items={VIEWS.map((v) => ({ label: v.label, href: href({ show: v.key }), active: v.key === view.key, count: pool.filter((x) => v.test(x, r.now)).length }))} />
            {channel && (
                <p className="pt-4 text-sm text-foreground-secondary">Only visits from {CHANNEL_LABELS[channel] ?? channel}. <Link href={href({ channel: '' })} className={link}>Show every source</Link></p>
            )}
            {list.length === 0 ? <div className="mt-6"><Empty title={view.empty} /></div> : (
                <ul className="border-b border-border">
                    {list.slice(0, count).map((v) => {
                        const outcome = result(v);
                        return (
                            <li key={v.id} className="border-t border-border first:border-t-0">
                                <details className="group">
                                    <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-4 hover:bg-background-secondary/60 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_7rem_6rem] md:px-2 [&::-webkit-details-marker]:hidden">
                                        <span className="col-span-2 min-w-0 md:col-span-1">
                                            <span className="block truncate font-medium text-foreground">
                                                <span aria-hidden className="mr-2 inline-block text-foreground-muted transition-transform group-open:rotate-90">›</span>
                                                {pageName(landingOf(v))}
                                            </span>
                                            <span className={`block pl-4 text-sm ${outcome?.startsWith('Sent') || outcome?.startsWith('Opened') ? 'font-medium text-accent' : 'text-foreground-secondary'}`}>{outcome ?? (v.pages.length > 1 ? `Then ${v.pages.length - 1} more ${v.pages.length === 2 ? 'page' : 'pages'}` : 'One page')}</span>
                                        </span>
                                        <span className="col-span-2 min-w-0 pl-4 text-sm text-foreground-secondary md:col-span-1 md:pl-0"><span className="block truncate text-foreground">{v.source}</span><span className="block truncate">{[place(v.city, v.country), v.device, v.returning ? 'came back' : ''].filter(Boolean).join(', ')}</span></span>
                                        <span className="pl-4 text-sm tabular-nums text-foreground-secondary md:pl-0">{engagedSeconds(v) > 0 ? `${seconds(engagedSeconds(v))} reading` : 'A glance'}</span>
                                        <span className="text-right text-sm text-foreground-muted">{ago(v.startedAt, r.now)}</span>
                                    </summary>
                                    <div className="pb-7 pl-4 pt-2 md:px-6">
                                        <p className="mb-5 text-sm text-foreground-secondary">
                                            {dateOf(v.startedAt)}, {timeOf(v.startedAt)} IST. {v.browser} on {v.os}.
                                            {v.campaign && <> Campaign “{v.campaign}”.</>}
                                            {v.leadId && <> <Link href={`${base}/leads/${v.leadId}`} className={link}>Open the lead</Link></>}
                                        </p>
                                        <VisitTrack visit={v} />
                                    </div>
                                </details>
                            </li>
                        );
                    })}
                </ul>
            )}
            {list.length > count && <p className="mt-5"><Link href={href({ n: String(count + STEP) })} scroll={false} className={link}>Show more ({number(list.length - count)} left)</Link></p>}

            <div className="mt-16 max-w-2xl border-t border-border pt-6 text-sm leading-relaxed text-foreground-secondary">
                <h2 className="mb-1 font-medium text-foreground">Leave your own visits out</h2>
                <p>
                    Open <a href={`${process.env.NODE_ENV === 'production' ? 'https://brynex.in' : ''}/?bx=off`} target="_blank" rel="noopener" className={link}>the website with this link</a> once in every browser your team uses. Test forms sent from there are marked as tests. Use <code className="text-foreground">?bx=on</code> to undo it.
                </p>
                <h2 className="mb-1 mt-5 font-medium text-foreground">Who is not counted</h2>
                <p>Robots, and people whose browser asks not to be tracked. In Europe nothing is stored on the device, so repeat visits from there look new. Visits that never became a lead are deleted after 180 days.</p>
            </div>
        </AdminShell>
    );
}
