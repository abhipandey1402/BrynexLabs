import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import LinkMaker from '@/components/admin/control/LinkMaker';
import RangeBar from '@/components/admin/control/RangeBar';
import SpendForm from '@/components/admin/control/SpendForm';
import { Empty, Problems, Section, Tabs, link } from '@/components/admin/control/ui';
import { adminBase } from '@/lib/adminBase';
import { loadReport, param, type Params } from '@/lib/leadReport';
import { CHANNEL_LABELS, type Channel } from '@/lib/leads/channels';
import { number, pageName } from '@/lib/leads/format';
import { bySource, isCounted, landingOf, spendInRange, tally, type Credit } from '@/lib/leads/report';
import { INR_PER_USD, inrShort, money } from '@/lib/leads/types';
import { getSpend } from '@/lib/spendStore';

export const dynamic = 'force-dynamic';

export default async function SourcesPage({ searchParams }: { searchParams: Params }) {
    const base = adminBase();
    const r = await loadReport(searchParams);
    const credit: Credit = param(searchParams, 'credit') === 'last' ? 'last' : 'first';
    const channel = param(searchParams, 'channel') as Channel | '';
    const spend = spendInRange(r.problem ? [] : await getSpend(r.from.slice(0, 7), r.to.slice(0, 7)), r.from, r.to);
    // Spend is not split by country, so it only makes sense next to every lead.
    const showSpend = spend.size > 0 && r.market === 'all';
    const rows = bySource(r.visits, r.leads, credit, false);
    spend.forEach((_, c) => {
        if (showSpend && !rows.some((x) => x.channel === c)) rows.push({ key: c, channel: c, visitors: 0, engaged: 0, leads: 0, qualified: 0, won: 0, wonInr: 0 });
    });
    const detail = channel ? bySource(r.visits, r.leads, credit, true).filter((s) => s.channel === channel) : [];
    const visits = channel ? r.visits.filter((v) => v.channel === channel) : r.visits;
    const landings = tally(visits, landingOf).slice(0, 8);
    const campaignLeads = new Map<string, number>();
    for (const l of r.leads.filter(isCounted)) {
        const name = (credit === 'last' ? l.last : l.first)?.campaign;
        if (name) campaignLeads.set(name, (campaignLeads.get(name) ?? 0) + 1);
    }
    const campaigns = tally(visits, (v) => v.campaign).slice(0, 8);
    const most = Math.max(1, ...rows.map((s) => s.visitors));
    const href = (changes: Record<string, string>) => {
        const q = new URLSearchParams({ days: String(r.days), market: r.market, credit, ...(channel ? { channel } : {}), ...changes });
        for (const [k, v] of Array.from(q.entries())) if (!v) q.delete(k);
        return `${base}/sources?${q}`;
    };
    const cells = 'py-3.5 text-right tabular-nums';

    const table = (list: typeof rows, nameOf: (s: (typeof rows)[number]) => React.ReactNode, caption: string, withSpend: boolean) => (
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">{caption}</caption>
                <thead className="text-foreground-muted">
                    <tr className="[&>th]:py-3 [&>th]:font-normal">
                        <th className="w-[30%]">Source</th><th className="text-right">Visitors</th><th className="text-right">Stayed to read</th><th className="text-right">Leads</th><th className="text-right">Qualified</th><th className="text-right">Won</th><th className="text-right">Won value</th>
                        {withSpend && <><th className="text-right">Spent</th><th className="text-right">Cost per lead</th></>}
                    </tr>
                </thead>
                <tbody>
                    {list.map((s) => {
                        const cost = spend.get(s.channel) ?? 0;
                        return (
                            <tr key={s.key} className="border-t border-border text-foreground">
                                <td className="py-3.5 pr-6">
                                    <span className="font-medium">{nameOf(s)}</span>
                                    <span aria-hidden className="mt-2 block h-1.5 rounded-r-[4px] bg-chart" style={{ width: `${s.visitors ? Math.max(1, (s.visitors / most) * 100) : 0}%` }} />
                                </td>
                                <td className={cells}>{number(s.visitors)}</td>
                                <td className={`${cells} text-foreground-secondary`}>{s.visitors ? number(s.engaged) : ''}</td>
                                <td className={`${cells} font-semibold`}>{s.leads}</td>
                                <td className={`${cells} text-foreground-secondary`}>{s.qualified}</td>
                                <td className={`${cells} text-foreground-secondary`}>{s.won}</td>
                                <td className={`${cells} text-foreground-secondary`}>{s.wonInr ? inrShort(s.wonInr) : 'None'}</td>
                                {withSpend && <><td className={cells}>{cost ? money(cost, 'INR') : 'None'}</td><td className={cells}>{cost && s.leads ? money(cost / s.leads, 'INR') : cost ? 'No leads' : ''}</td></>}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
    const list = (items: { name: string; count: number }[], name: (s: string) => string, leads?: Map<string, number>) => (
        <ul className="border-b border-border text-sm">
            {items.map((i) => (
                <li key={i.name} className="flex justify-between gap-6 border-t border-border py-2.5"><span className="min-w-0 truncate text-foreground" title={i.name}>{name(i.name)}</span><span className="shrink-0 tabular-nums text-foreground-secondary">{number(i.count)} {i.count === 1 ? 'visit' : 'visits'}{leads && <>, <strong className="font-semibold text-foreground">{leads.get(i.name) ?? 0} {leads.get(i.name) === 1 ? 'lead' : 'leads'}</strong></>}</span></li>
            ))}
        </ul>
    );

    return (
        <AdminShell title="Sources">
            <Problems report={r} />
            <RangeBar days={r.days} market={r.market} />
            <div className="space-y-16">
                <Section title="Which sources bring leads" note="People often find us in one place and write after coming back from another. Choose which of the two gets the credit.">
                    <Tabs label="Credit" items={[
                        { label: 'Where they first found us', href: href({ credit: 'first' }), active: credit === 'first' },
                        { label: 'Where they came from last', href: href({ credit: 'last' }), active: credit === 'last' },
                    ]} />
                    {rows.length === 0 ? <div className="mt-6"><Empty title="Nothing in this period">Visits are recorded from the day this version goes live.</Empty></div>
                        : table(rows, (s) => <Link href={href({ channel: channel === s.channel ? '' : s.channel })} scroll={false} aria-current={channel === s.channel ? 'true' : undefined} className={channel === s.channel ? 'text-accent' : 'hover:text-accent'}>{CHANNEL_LABELS[s.channel]}</Link>, 'Leads by source', showSpend)}
                    <p className="mt-4 text-sm text-foreground-muted">Won counts leads that arrived in this period, whenever they were won. Dollar deals count at ₹{INR_PER_USD}.{spend.size > 0 && r.market !== 'all' && ' Spend is shown when the market is Everywhere.'}</p>
                </Section>

                {channel && detail.length > 0 && (
                    <Section title={`Inside ${CHANNEL_LABELS[channel] ?? channel}`} action={<div className="flex gap-6 text-sm"><Link href={`${base}/visitors?days=${r.days}&market=${r.market}&channel=${channel}`} className={link}>See the visits</Link><Link href={href({ channel: '' })} scroll={false} className={link}>Show every source</Link></div>}>
                        {table(detail, (s) => s.source, `Sources inside ${CHANNEL_LABELS[channel]}`, false)}
                    </Section>
                )}

                <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
                    <Section title={channel ? `Where ${CHANNEL_LABELS[channel] ?? channel} visitors land` : 'Where visits begin'}>{landings.length ? list(landings, pageName) : <Empty title="No visits in this period" />}</Section>
                    <Section title="Campaigns">{campaigns.length ? list(campaigns, (s) => s, campaignLeads) : <Empty title="No tagged links used">Make one below, and its visits and leads show up here by name.</Empty>}</Section>
                </div>

                <Section title="Make a link you can trace" note="Use one for every post, ad and profile. Without it, clicks from apps and PDFs show up as “Direct or unknown”."><LinkMaker /></Section>
                <Section title="What you spent" note="Add what you paid in a month to see the cost of each lead. For this month, enter what you have spent so far."><SpendForm month={r.to.slice(0, 7)} /></Section>
            </div>
        </AdminShell>
    );
}
