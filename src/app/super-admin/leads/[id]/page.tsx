import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { DealBox, DeleteNote, LeadMenu, LogBox, ResendEmail, StagePicker } from '@/components/admin/control/LeadControls';
import VisitTrack from '@/components/admin/control/VisitTrack';
import { emailLink, whatsappLink } from '@/components/admin/control/contact';
import { Heat, Section, link, primary, secondary } from '@/components/admin/control/ui';
import { LEAD_BUDGETS, LEAD_NEEDS, LEAD_TIMELINES } from '@/data/site';
import { adminBase } from '@/lib/adminBase';
import { getSubmissionById, samePerson, scoreOf, toRecord } from '@/lib/contactStore';
import { CHANNEL_LABELS } from '@/lib/leads/channels';
import { REPLY_PROMISE_MINUTES, deskMinutes, deskTime, lateBy, replyDueAt, seconds } from '@/lib/leads/clock';
import { dateOf, dayLabel, pageName, place, timeOf } from '@/lib/leads/format';
import { engagedSeconds, landingOf } from '@/lib/leads/report';
import { story } from '@/lib/leads/story';
import { ACTIVITY_LABELS, isOpen, type Visit } from '@/lib/leads/types';
import { visitsOf } from '@/lib/visitStore';

export const dynamic = 'force-dynamic';

type Item =
    | { kind: 'visit'; at: string; visit: Visit }
    | { kind: 'entry'; at: string; title: string; text?: string; strong?: boolean; note?: string };

const labelOf = (list: { value: string; label: string }[], value?: string) => list.find((o) => o.value === value)?.label;

/** Their clock, so nobody calls the US at 3 in the morning. */
function theirTime(timezone?: string): string | null {
    try {
        if (!timezone || timezone === 'Unknown') return null;
        return new Intl.DateTimeFormat('en-GB', { timeZone: timezone, weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date());
    } catch {
        return null;
    }
}

export default async function LeadPage({ params }: { params: { id: string } }) {
    const lead = await getSubmissionById(params.id);
    if (!lead) notFound();
    const base = adminBase();
    const now = new Date().toISOString();
    const [visits, others] = await Promise.all([visitsOf(lead), samePerson(lead)]);
    const record = toRecord(lead);
    const scored = scoreOf(lead);
    const after = visits.filter((v) => v.startedAt > lead.createdAt);
    const whatsapp = whatsappLink(record);
    const email = emailLink(record);
    const clock = theirTime(lead.timezone);

    const items: Item[] = [
        ...visits.map((visit): Item => ({ kind: 'visit', at: visit.startedAt, visit })),
        ...(lead.activities ?? []).map((a): Item => ({ kind: 'entry', at: a.at, title: ACTIVITY_LABELS[a.type], text: a.text })),
        ...(lead.notes ?? []).map((n): Item => ({ kind: 'entry', at: n.createdAt, title: 'Note', text: n.text, note: n.id })),
        ...(lead.qualifiedAt ? [{ kind: 'entry', at: lead.qualifiedAt, title: 'Added budget and timing', text: [labelOf(LEAD_BUDGETS, lead.budget), labelOf(LEAD_TIMELINES, lead.timeline)].filter(Boolean).join(', ') } as Item] : []),
        { kind: 'entry', at: lead.createdAt, strong: true, title: lead.origin === 'manual' ? 'Added by hand' : 'Became a lead', text: lead.origin === 'manual' ? (lead.reachedBy && `Got in touch through ${lead.reachedBy}`) : `Sent the form on ${pageName(lead.sourcePath ?? '/contact')}` },
    ];
    items.sort((a, b) => b.at.localeCompare(a.at));

    const waited = lead.firstContactedAt ? deskMinutes(lead.createdAt, lead.firstContactedAt) : null;
    const due = replyDueAt(lead.createdAt).toISOString();
    const reply = lead.origin === 'manual' ? null
        : waited !== null ? `Replied in ${deskTime(waited)}${waited > REPLY_PROMISE_MINUTES ? ', later than promised' : ''}`
            : !isOpen(lead.status) || lead.status !== 'new' ? null
                : due < now ? `Reply is ${lateBy(due, now)} late` : `Reply due by ${timeOf(due)} IST`;

    const facts: [string, React.ReactNode][] = ([
        ['Email', email ? <a key="e" href={email} className={link}>{lead.email}</a> : null],
        ['Phone', lead.phone],
        ['Company', lead.company ?? (lead.companyDomain ? <a key="c" href={`https://${lead.companyDomain}`} target="_blank" rel="noopener noreferrer" className={link}>{lead.companyDomain}</a> : null)],
        ['Needs', labelOf(LEAD_NEEDS, lead.need)],
        ['Budget', labelOf(LEAD_BUDGETS, lead.budget)],
        ['Wants to start', labelOf(LEAD_TIMELINES, lead.timeline)],
        ['Asked for a call', lead.preferredDate ? `${dayLabel(lead.preferredDate)}${lead.preferredTime ? `, ${lead.preferredTime} their time` : ''}` : null],
        ['Place', place(lead.city, lead.country)],
        ['Their time now', clock],
        ['First found through', record.first ? `${record.first.source}${record.first.campaign ? `, campaign “${record.first.campaign}”` : ''}` : record.source],
        ['Last visit came from', record.last && record.last.source !== record.first?.source ? record.last.source : null],
        ['Channel', CHANNEL_LABELS[record.channel]],
        ['Lost because', record.lostReason],
        ['Button they used', lead.ctaSource],
    ] as [string, React.ReactNode][]).filter(([, value]) => Boolean(value));

    return (
        <AdminShell title={lead.name} actions={<Link href={`${base}/leads`} className={secondary}>All leads</Link>}>
            <div className="grid gap-x-16 gap-y-12 xl:grid-cols-[minmax(0,1fr)_22rem]">
                <div className="min-w-0 space-y-12">
                    <div>
                        {lead.emailStatus === 'failed' && !lead.firstContactedAt && <ResendEmail id={lead.id} />}
                        {lead.excluded && <p className="mb-5 text-sm font-medium text-foreground-secondary">Marked as a test or spam, so it is left out of every number.</p>}
                        <p className="max-w-3xl text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">{story({ ...lead, channel: record.channel, source: record.source, first: record.first }, visits)}</p>
                        {after.length > 0 && isOpen(lead.status) && (
                            <p className="mt-4 max-w-3xl border-l-2 border-accent pl-4 leading-relaxed text-foreground">
                                Back on the site since then: last on {dateOf(after[after.length - 1].startedAt)}, reading {pageName(landingOf(after[after.length - 1]))}. A good moment to get in touch.
                            </p>
                        )}
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener" className={primary}>Reply on WhatsApp</a>}
                            {email && <a href={email} className={whatsapp ? secondary : primary}>Reply by email</a>}
                            {lead.phone && <a href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`} className={secondary}>Call</a>}
                            {reply && <span className={`text-sm font-medium ${/late/.test(reply) ? 'text-red-700 dark:text-red-300' : 'text-foreground-secondary'}`}>{reply}</span>}
                        </div>
                    </div>

                    <Section title="Stage"><StagePicker id={lead.id} name={lead.name} status={lead.status} /></Section>

                    {lead.projectDetails && (
                        <Section title="What they wrote">
                            <p className="max-w-3xl whitespace-pre-line leading-relaxed text-foreground-secondary">{lead.projectDetails}</p>
                        </Section>
                    )}

                    <Section title="Log what you did"><div className="max-w-3xl"><LogBox id={lead.id} /></div></Section>

                    <Section title="Everything so far" note="Newest first. In a visit, each bar is a page and its length is the time spent reading.">
                        <ol className="border-b border-border">
                            {items.map((item, i) => (
                                <li key={i} className="grid gap-x-8 gap-y-3 border-t border-border py-5 md:grid-cols-[8rem_minmax(0,1fr)]">
                                    <p className="text-sm text-foreground-muted">{dateOf(item.at)}<br className="hidden md:block" /><span className="md:hidden">, </span>{timeOf(item.at)}</p>
                                    {item.kind === 'entry' ? (
                                        <div className="min-w-0">
                                            <p className={`font-medium ${item.strong ? 'text-accent' : 'text-foreground'}`}>{item.title}</p>
                                            {item.text && <p className="mt-0.5 whitespace-pre-line break-words text-sm leading-relaxed text-foreground-secondary">{item.text}</p>}
                                            {item.note && <DeleteNote id={lead.id} note={item.note} />}
                                        </div>
                                    ) : (
                                        <div className="min-w-0">
                                            <p className="mb-4 font-medium text-foreground">
                                                Visited from {item.visit.source === 'Direct or unknown' ? 'a direct or unknown link' : item.visit.source}
                                                <span className="ml-2 text-sm font-normal text-foreground-secondary">{[item.visit.device, engagedSeconds(item.visit) > 0 ? `${seconds(engagedSeconds(item.visit))} reading` : null].filter(Boolean).join(', ')}</span>
                                            </p>
                                            <VisitTrack visit={item.visit} />
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </Section>
                </div>

                <aside className="space-y-10">
                    <Section title="Deal"><DealBox key={`${lead.value}-${lead.valueCurrency}`} id={lead.id} value={lead.value} currency={record.currency} followUpAt={lead.followUpAt} now={now} /></Section>
                    <Section title="Details">
                        <dl className="border-b border-border text-sm">
                            {facts.map(([name, value]) => (
                                <div key={name} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3 border-t border-border py-2.5">
                                    <dt className="text-foreground-muted">{name}</dt><dd className="break-words text-foreground">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </Section>
                    {lead.leadScore !== undefined && (
                        <Section title="Why this score" action={<Heat score={lead.leadScore} />}>
                            <ul className="border-b border-border text-sm">
                                {scored.reasons.map((r) => (
                                    <li key={r.text} className="flex justify-between gap-4 border-t border-border py-2.5"><span className="text-foreground-secondary">{r.text}</span><span className="tabular-nums text-foreground">+{r.points}</span></li>
                                ))}
                                {scored.score !== lead.leadScore && <li className="border-t border-border py-2.5 text-foreground-muted">The rules have changed since this lead was scored; today it would be {scored.score}.</li>}
                            </ul>
                        </Section>
                    )}
                    {others.length > 0 && (
                        <Section title="Same person">
                            <ul className="border-b border-border text-sm">
                                {others.map((o) => <li key={o.id} className="border-t border-border py-2.5"><Link href={`${base}/leads/${o.id}`} className={link}>{labelOf(LEAD_NEEDS, o.need) ?? 'Lead'}, {dateOf(o.createdAt)}</Link></li>)}
                            </ul>
                        </Section>
                    )}
                    <LeadMenu id={lead.id} name={lead.name} priority={Boolean(lead.priority)} excluded={Boolean(lead.excluded)} />
                </aside>
            </div>
        </AdminShell>
    );
}
