import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import RangeBar from '@/components/admin/control/RangeBar';
import { BarRow, Empty, Problem, Section, link } from '@/components/admin/control/ui';
import { adminBase } from '@/lib/adminBase';
import { loadReport, type Params } from '@/lib/leadReport';
import { seconds } from '@/lib/leads/clock';
import { countryName, number, pageName } from '@/lib/leads/format';
import { MIN_SAMPLE, byPage, funnel, tally, wroteElsewhere } from '@/lib/leads/report';

export const dynamic = 'force-dynamic';

export default async function PagesPage({ searchParams }: { searchParams: Params }) {
    const base = adminBase();
    const r = await loadReport(searchParams);
    const steps = funnel(r.visits);
    const people = steps[0].count;
    const pages = byPage(r.visits);
    const elsewhere = wroteElsewhere(r.visits);
    const helped = pages.filter((p) => p.beforeLead > 0 && p.path !== '/contact').sort((a, b) => b.beforeLead - a.beforeLead).slice(0, 8);
    const groups = [
        { title: 'Countries', items: tally(r.visits, (v) => countryName(v.country) ?? 'Unknown').slice(0, 8) },
        { title: 'Devices', items: tally(r.visits, (v) => v.device) },
        { title: 'Browsers', items: tally(r.visits, (v) => v.browser).slice(0, 6) },
    ];

    return (
        <AdminShell title="Funnel and pages">
            {r.problem && <Problem>{r.problem}</Problem>}
            {r.cut && <Problem>There are more visits than one report can hold, so the oldest are left out. Choose a shorter period for exact numbers.</Problem>}
            <RangeBar days={r.days} market={r.market} />
            {people === 0 ? <Empty title="No visits in this period">Visits are recorded from the day this version goes live.</Empty> : (
                <div className="space-y-16">
                    <Section title="From visit to lead" note={people < MIN_SAMPLE ? `Only ${people} ${people === 1 ? 'visitor' : 'visitors'} so far, so read the shape, not the percentages.` : 'Each step counts people who also made it through the step before.'}>
                        <ol className="space-y-5">
                            {steps.map((s, i) => {
                                const kept = i === 0 || steps[i - 1].count === 0 ? null : Math.round((s.count / steps[i - 1].count) * 100);
                                return (
                                    <li key={s.label} className="grid gap-x-8 gap-y-2 md:grid-cols-[15rem_minmax(0,1fr)_11rem] md:items-center">
                                        <span><span className="block font-medium text-foreground">{s.label}</span><span className="block text-sm text-foreground-muted">{s.hint}</span></span>
                                        <span aria-hidden className="block h-9 rounded-md bg-background-secondary">
                                            <span className={`block h-full rounded-md ${i === steps.length - 1 ? 'bg-accent dark:bg-[#FB923C]' : 'bg-[#33405A] dark:bg-[#8FA3C8]'}`} style={{ width: `${s.count ? Math.max(0.5, (s.count / people) * 100) : 0}%` }} />
                                        </span>
                                        <span className="md:text-right"><strong className="text-lg font-medium tabular-nums text-foreground">{number(s.count)}</strong>{kept !== null && <span className="ml-2 text-sm text-foreground-secondary md:ml-0 md:block">{kept}% of the step before</span>}</span>
                                    </li>
                                );
                            })}
                        </ol>
                        {elsewhere > 0 && (
                            <p className="mt-7 max-w-2xl leading-relaxed text-foreground-secondary">
                                Another {number(elsewhere)} {elsewhere === 1 ? 'person' : 'people'} used WhatsApp, email or phone instead of the form. WhatsApp messages carry a reference code: use it when you add the person as a lead, and their visits come along. <Link href={`${base}/visitors?show=other&days=${r.days}&market=${r.market}`} className={link}>See these visits</Link>
                            </p>
                        )}
                    </Section>

                    <Section title="Pages people read before writing" note="Visitors who saw the page and sent the form later in the same visit. It shows what leads read, not proof that the page convinced them.">
                        {helped.length === 0 ? <Empty title="No leads with a recorded visit in this period" /> : (
                            <ul className="grid grid-cols-1 gap-x-14 lg:grid-cols-2">
                                {helped.map((p) => <BarRow key={p.path} name={pageName(p.path)} count={p.beforeLead} max={helped[0].beforeLead} detail={`${p.beforeLead} of ${number(p.visitors)} who saw it`} />)}
                            </ul>
                        )}
                    </Section>

                    <Section title="Every page">
                        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                            <table className="w-full min-w-[640px] text-left text-sm">
                                <thead className="text-foreground-muted">
                                    <tr className="[&>th]:py-3 [&>th]:font-normal"><th className="w-[44%]">Page</th><th className="text-right">Visitors</th><th className="text-right">Visits began here</th><th className="text-right">Ended here</th><th className="text-right">Usual reading time</th></tr>
                                </thead>
                                <tbody>
                                    {pages.slice(0, 60).map((p) => (
                                        <tr key={p.path} className="border-t border-border tabular-nums text-foreground">
                                            <td className="py-3 pr-6"><span className="block font-medium">{pageName(p.path)}</span><span className="block text-foreground-muted">{p.path}</span></td>
                                            <td className="py-3 text-right">{number(p.visitors)}</td>
                                            <td className="py-3 text-right text-foreground-secondary">{number(p.entries)}</td>
                                            <td className="py-3 text-right text-foreground-secondary">{number(p.exits)}</td>
                                            <td className="py-3 text-right text-foreground-secondary">{p.medianSeconds > 0 ? seconds(p.medianSeconds) : 'A glance'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm text-foreground-muted">“Ended here” leaves out visits that sent the form or used WhatsApp, email or phone.{pages.length > 60 && ` Showing the 60 most visited of ${pages.length} pages.`}</p>
                    </Section>

                    <Section title="Who visits">
                        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                            {groups.map((g) => (
                                <div key={g.title}>
                                    <h3 className="mb-2 text-sm text-foreground-muted">{g.title}, by visits</h3>
                                    <ul>{g.items.map((i) => <BarRow key={i.name} name={i.name} count={i.count} max={g.items[0].count} />)}</ul>
                                </div>
                            ))}
                        </div>
                    </Section>
                </div>
            )}
        </AdminShell>
    );
}
