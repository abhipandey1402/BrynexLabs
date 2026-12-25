import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import AddLead from '@/components/admin/control/AddLead';
import DayChart from '@/components/admin/control/DayChart';
import DeskList from '@/components/admin/control/DeskList';
import { LiveList } from '@/components/admin/control/Pulse';
import RangeBar from '@/components/admin/control/RangeBar';
import { BarRow, Empty, Figure, Heat, Problems, Section, StageTag, link } from '@/components/admin/control/ui';
import { adminBase } from '@/lib/adminBase';
import { loadReport, type Params } from '@/lib/leadReport';
import { CHANNEL_LABELS } from '@/lib/leads/channels';
import { REPLY_PROMISE_MINUTES, deskTime } from '@/lib/leads/clock';
import { ago, number, place } from '@/lib/leads/format';
import { MIN_SAMPLE, bySource, change, daily, desk, insights, isDeal, pct, summarise } from '@/lib/leads/report';
import { INR_PER_USD, STAGES, STAGE_LABELS, inrShort, isOpen, stageOf, toInr } from '@/lib/leads/types';

export const dynamic = 'force-dynamic';

function versus(now: number, before: number, days: number): string {
    const delta = change(now, before);
    const period = `the ${days} days before`;
    if (delta === null) return before === 0 ? `None in ${period}` : `${number(before)} in ${period}`;
    if (Math.round(delta) === 0) return `Same as ${period}`;
    return `${delta > 0 ? 'Up' : 'Down'} ${Math.abs(Math.round(delta))}% on ${period}`;
}

export default async function OverviewPage({ searchParams }: { searchParams: Params }) {
    const base = adminBase();
    const r = await loadReport(searchParams);
    const now = summarise(r.visits, r.leads);
    const then = summarise(r.before, r.leadsBefore);
    const waiting = desk(r.everyLead, r.now);
    const days = daily(r.visits, r.leads, r.from, r.to);
    const sources = bySource(r.visits, r.leads, 'first', false).filter((s) => s.leads > 0 || s.visitors > 0).slice(0, 6);
    const topVisitors = Math.max(1, ...sources.map((s) => s.visitors));
    const rate = pct(now.converted, now.visitors);
    const notes = insights(r.visits, r.leads);
    const pipeline = r.allLeads.filter(isDeal);
    const query = `days=${r.days}&market=${r.market}`;

    return (
        <AdminShell title="Overview" actions={<AddLead />}>
            <Problems report={r} />
            <div className="space-y-14">
                <Section
                    title={waiting.length === 0 ? 'Nothing is waiting for you' : `${waiting.length} ${waiting.length === 1 ? 'thing needs' : 'things need'} you`}
                    note="The site promises a reply within 2 hours, 8 am to 11 pm. Night hours do not count against you."
                >
                    <DeskList items={waiting} now={r.now} />
                </Section>

                <LiveList />

                <div>
                    <RangeBar days={r.days} market={r.market} />
                    <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 xl:grid-cols-4">
                        <Figure label="Visitors" value={number(now.visitors)} note={versus(now.visitors, then.visitors, r.days)} />
                        <Figure label="Leads" value={number(now.leads)} note={versus(now.leads, then.leads, r.days)} />
                        <Figure
                            label="Visitors who sent the form"
                            value={rate === null || now.visitors < MIN_SAMPLE ? `${now.converted} of ${now.visitors}` : `${rate.toFixed(1)}%`}
                            note={now.visitors < MIN_SAMPLE ? `A rate appears after ${MIN_SAMPLE} visitors` : `${now.converted} of ${number(now.visitors)}`}
                        />
                        <Figure
                            label="Usual time to first reply"
                            value={now.replyMinutes === null ? 'None yet' : deskTime(now.replyMinutes)}
                            tone={now.replyMinutes !== null && now.replyMinutes > REPLY_PROMISE_MINUTES ? 'bad' : undefined}
                            note={now.replied > 0 ? `${now.repliedInTime} of ${now.replied} inside the 2-hour promise` : 'Log a call or message on a lead to start'}
                        />
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                        <DayChart title="Visits" unit={['visit', 'visits']} points={days.map((d) => ({ day: d.day, value: d.visits }))} />
                        <DayChart title="Leads" unit={['lead', 'leads']} points={days.map((d) => ({ day: d.day, value: d.leads }))} accent />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
                    <Section title="Where people come from" action={<Link href={`${base}/sources?${query}`} className={`${link} text-sm`}>All sources</Link>}>
                        {sources.length === 0
                            ? <Empty title="No visits in this period">Visits are recorded from the day this version goes live.</Empty>
                            : (
                                <ul>
                                    {sources.map((s) => (
                                        <BarRow
                                            key={s.key}
                                            name={CHANNEL_LABELS[s.channel]}
                                            count={s.visitors}
                                            max={topVisitors}
                                            href={`${base}/visitors?${query}&channel=${s.channel}`}
                                            detail={<>{number(s.visitors)} {s.visitors === 1 ? 'visitor' : 'visitors'}, <strong className="font-semibold text-foreground">{s.leads} {s.leads === 1 ? 'lead' : 'leads'}</strong></>}
                                        />
                                    ))}
                                </ul>
                            )}
                    </Section>
                    <Section title="Worth knowing">
                        {notes.length === 0
                            ? <Empty title="Nothing stands out yet">Observations appear here once there are enough visits to trust them.</Empty>
                            : (
                                <ul className="border-b border-border">
                                    {notes.map((n) => (
                                        <li key={n.text} className="border-t border-border py-4 leading-relaxed text-foreground">
                                            {n.text}{' '}
                                            {n.href && <Link href={`${base}${n.href}${n.href.includes('?') ? '&' : '?'}${query}`} className={`${link} whitespace-nowrap text-sm`}>Look closer</Link>}
                                        </li>
                                    ))}
                                </ul>
                            )}
                    </Section>
                </div>

                <Section
                    title="Pipeline"
                    note={`Every lead so far, not only this period. Open deals add up to ${inrShort(pipeline.filter((l) => isOpen(l.status)).reduce((n, l) => n + toInr(l.value ?? 0, l.currency), 0))}, counting a dollar as ₹${INR_PER_USD}.`}
                    action={<Link href={`${base}/leads?layout=board&market=${r.market}`} className={`${link} text-sm`}>Open the board</Link>}
                >
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 xl:grid-cols-6">
                        {STAGES.map((stage) => {
                            const list = pipeline.filter((l) => stageOf(l.status) === stage);
                            const worth = list.reduce((n, l) => n + toInr(l.value ?? 0, l.currency), 0);
                            return (
                                <li key={stage} className="border-t border-border pt-3">
                                    <Link href={`${base}/leads?stage=${stage}&market=${r.market}`} className="block hover:[&_.name]:text-accent">
                                        <span className="name block text-sm text-foreground-secondary">{STAGE_LABELS[stage]}</span>
                                        <span className="mt-0.5 block text-2xl font-medium tabular-nums text-foreground">{list.length}</span>
                                        <span className="block text-sm text-foreground-muted">{worth > 0 ? inrShort(worth) : 'No value set'}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </Section>

                <Section title="Latest leads" action={<Link href={`${base}/leads`} className={`${link} text-sm`}>All leads</Link>}>
                    {r.allLeads.length === 0 ? <Empty title="No leads yet">They appear here the moment someone sends the form.</Empty> : (
                        <ul className="border-b border-border">
                            {r.allLeads.filter((l) => !l.excluded).slice(0, 6).map((l) => (
                                <li key={l.id}>
                                    <Link href={`${base}/leads/${l.id}`} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-border py-3.5 hover:bg-background-secondary/60 md:grid-cols-[1.4fr_1.4fr_7rem_6rem_5rem] md:px-2">
                                        <span className="truncate font-medium text-foreground">{l.name}</span>
                                        <span className="order-3 truncate text-sm text-foreground-secondary md:order-none">{[l.source, place(undefined, l.country)].filter(Boolean).join(', ')}</span>
                                        <StageTag status={l.status} />
                                        <span className="hidden md:block"><Heat score={l.leadScore} /></span>
                                        <span className="order-4 text-right text-sm text-foreground-muted md:order-none">{ago(l.createdAt, r.now)}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Section>
            </div>
        </AdminShell>
    );
}
