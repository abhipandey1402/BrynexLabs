import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import SectionWrapper from '@/components/SectionWrapper';
import StartProjectButton from '@/components/StartProjectButton';
import { DEFAULT_OG, getBreadcrumbJsonLd, getWebPageJsonLd, SITE_EMAIL } from '@/lib/seo';

/**
 * Due-diligence page for buyers outside India: contracts, IP, access, data,
 * certifications, hours and payment. Every statement about Brynex already
 * appears elsewhere on the site; keep it that way, and add nothing here that is
 * not true today.
 */
const PATH = '/security-and-contracts';
const TITLE = 'Contracts, IP & Security for Overseas Clients | Brynex Labs';
const DESCRIPTION =
    'How Brynex Labs works with overseas clients: NDA, IP assignment, access to your code and data, certifications, time-zone overlap and USD billing.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: { ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: PATH, type: 'website' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const GLANCE: { q: string; a: string }[] = [
    { q: 'NDA', a: 'Yours or ours, signed before you share details' },
    { q: 'Who owns the code', a: 'You do. The contract assigns it to you' },
    { q: 'Where the code lives', a: 'In your repositories, from the first commit' },
    { q: 'Where the data lives', a: 'In your cloud account' },
    { q: 'SOC 2 or ISO 27001', a: 'We do not hold either' },
    { q: 'Billing', a: 'USD invoice, no Indian GST. Projects by milestone, engineers monthly' },
];

const ACCESS: { title: string; text: string }[] = [
    { title: 'Your accounts, not ours', text: 'We work in the GitHub, cloud and ticketing accounts you own. You can see every commit, and you can remove us at any time.' },
    { title: 'Only the access the job needs', text: 'Each engineer gets the lowest permissions that let them do the work. Secrets stay in your vault. Access ends the day the engagement does.' },
    { title: 'No real data in development', text: 'We build and demo with made-up data. If a task needs real records, we agree what, where and for how long first.' },
    { title: 'AI models and your data', text: 'Your data is never used to train public models. Where it cannot leave your cloud, we use regional endpoints or models you host.' },
    { title: 'AI coding assistants', text: 'Our engineers use them for routine work, and a senior engineer reviews everything that merges. If your policy limits these tools, tell us on the first call so the contract can say so.' },
    { title: 'Data processing terms', text: 'If we handle personal data for you, we sign data processing terms before we get access. Buyers under GDPR need this in writing.' },
];

const OVERLAP: { place: string; hours: string }[] = [
    { place: 'UK', hours: 'Your morning, about 9 am to 1 pm' },
    { place: 'US East Coast', hours: '3–5 hours in your morning. We shift our day to cover it' },
    { place: 'US West Coast', hours: 'A shorter window, usually early morning, agreed up front' },
    { place: 'UAE', hours: 'Most of your working day' },
    { place: 'Singapore', hours: 'From late morning to the end of your day' },
    { place: 'Sydney and Melbourne', hours: 'Your afternoon' },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Security and contracts', href: PATH },
        ]),
    ],
};

const h2 = 'text-3xl font-bold tracking-tight text-foreground md:text-4xl';
const body = 'leading-relaxed text-foreground-secondary';
const inline = 'font-semibold text-foreground underline decoration-accent/40 underline-offset-4 hover:text-accent';

export default function SecurityAndContractsPage() {
    return (
        <div className="pb-16">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <section className="relative overflow-hidden px-6 pb-4 pt-24 md:px-8 md:pb-6 md:pt-28">
                <PageHeroBackdrop />
                <div className="relative mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Security and contracts' }]} className="" />
                    <div className="mt-6 grid items-start gap-12 md:mt-8 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <h1 className="text-4xl font-medium leading-[1.05] text-foreground md:text-5xl lg:text-[3.6rem]">
                                Contracts, IP and security for clients outside India
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                                We sign an NDA first, you own all the code, and we work inside your own accounts. This page answers
                                what your legal, security and finance teams will ask before you hire a team in India, including what
                                we do not have.
                            </p>
                            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                                <StartProjectButton source="Security Hero" label="Talk to an engineer" />
                                <a href={`mailto:${SITE_EMAIL}?subject=Security%20questionnaire`} className="py-3 text-lg font-semibold text-foreground underline sm:px-2 decoration-border underline-offset-4 transition-colors hover:decoration-accent">
                                    Send your security questionnaire
                                </a>
                            </div>
                        </div>
                        <section aria-labelledby="glance" className="lg:col-span-5">
                            <div className="border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-1">
                                <h2 id="glance" className="text-sm font-medium text-accent">At a glance</h2>
                                <dl className="mt-4 divide-y divide-border">
                                    {GLANCE.map((g) => (
                                        <div key={g.q} className="grid gap-1 py-3 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                                            <dt className="text-[15px] text-foreground-secondary">{g.q}</dt>
                                            <dd className="text-[15px] font-semibold text-foreground">{g.a}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </section>
                    </div>
                </div>
            </section>

            <SectionWrapper ariaLabel="Who owns the code">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <h2 className={`${h2} lg:col-span-4`}>Who owns the code, and the clause to check</h2>
                    <div className={`space-y-5 text-lg lg:col-span-8 ${body}`}>
                        <p>
                            You own it. The contract assigns the code, designs and documentation to you. There is no licence fee and
                            nothing to buy back at the end.
                        </p>
                        <p>
                            Read the assignment clause in any contract with an Indian vendor, ours included. Under{' '}
                            <a href="https://copyright.gov.in/Documents/CopyrightRules1957.pdf" target="_blank" rel="noopener" className={inline}>section 19 of India&apos;s Copyright Act</a>,
                            an assignment that does not state a period is treated as five years, and one that does not state a
                            territory is presumed to cover India only. Rights you do not use within a year can lapse unless the
                            contract says otherwise. So ask for three things in writing: worldwide, permanent, and no lapse.
                        </p>
                        <p>
                            US buyers should not rely on the words &ldquo;work made for hire&rdquo; alone. The{' '}
                            <a href="https://www.law.cornell.edu/uscode/text/17/101" target="_blank" rel="noopener" className={inline}>US definition</a>{' '}
                            lists the kinds of commissioned work that qualify, and software is not named among them. A written
                            assignment is the safer route.
                        </p>
                        <p className="text-base text-foreground-muted">This is general information, not legal advice. Have your own lawyer read the contract.</p>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Access and data" className="border-y border-border bg-background-secondary/50">
                <h2 className={h2}>How we handle access and data</h2>
                <ul className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
                    {ACCESS.map((a) => (
                        <li key={a.title}>
                            <h3 className="text-xl tracking-[-0.02em] font-medium text-foreground">{a.title}</h3>
                            <p className={`mt-2 ${body}`}>{a.text}</p>
                        </li>
                    ))}
                </ul>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Certifications">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <h2 className={`${h2} lg:col-span-4`}>What we do not have</h2>
                    <div className={`space-y-5 text-lg lg:col-span-8 ${body}`}>
                        <p>
                            <strong className="text-foreground">No SOC 2 report and no ISO 27001 certificate.</strong> We are a studio of
                            5+ senior engineers. If your policy requires either from every vendor, we are not the right fit today.
                            Working inside your own accounts limits what we can reach.
                        </p>
                        <p>
                            <strong className="text-foreground">No HIPAA certificate, because no official one exists.</strong> For US
                            healthcare work we build HIPAA-style controls: encryption, least-privilege access, audit logs and a US
                            hosting region. If you need a Business Associate Agreement, raise it on the first call and we discuss it
                            during scoping. More on our{' '}
                            <Link href="/services/healthcare-software-development" className={inline}>healthcare software development</Link> page.
                        </p>
                        <p>
                            <strong className="text-foreground">No large bench.</strong> We usually place one to three engineers with a
                            client. If you need twenty people next month, a bigger vendor will serve you better.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Working hours" className="border-y border-border bg-background-secondary/50">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4">
                        <h2 className={h2}>When we overlap with your day</h2>
                        <p className={`mt-5 ${body}`}>
                            You also get a written update at the end of our day and a working demo every week, so little depends on a
                            live call.
                        </p>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-border bg-background-card lg:col-span-8">
                        <table className="w-full text-left">
                            <caption className="sr-only">Live overlap by region</caption>
                            <thead className="bg-background-secondary text-foreground">
                                <tr><th scope="col" className="p-4 font-semibold">Where you are</th><th scope="col" className="p-4 font-semibold">Live overlap, your time</th></tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {OVERLAP.map((o) => (
                                    <tr key={o.place}>
                                        <th scope="row" className="p-4 align-top font-medium text-foreground">{o.place}</th>
                                        <td className="p-4 text-foreground-secondary">{o.hours}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Pricing and payment">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <h2 className={`${h2} lg:col-span-4`}>How quotes and payment work</h2>
                    <div className={`space-y-5 text-lg lg:col-span-8 ${body}`}>
                        <p>
                            After a free 30-minute call you get a written scope, timeline and one fixed price in USD, within 72 hours.
                            You pay by milestone, usually an advance and then after each demo. We do not add Indian GST for clients outside India.
                        </p>
                        <p>
                            Prefer an engineer inside your own team? You can{' '}
                            <Link href="/hire-ai-developers" className={inline}>hire dedicated AI developers</Link> from $3,000 a month, with a
                            replacement in the first two weeks if the fit is wrong.
                        </p>
                        <p>
                            Still comparing vendors? Our guide to{' '}
                            <Link href="/blog/outsourcing-ai-development-to-india" className={inline}>outsourcing AI development to India</Link>{' '}
                            covers the risks and the contract terms in more detail.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Get in touch">
                <div className="night dark rounded-2xl px-6 py-14 sm:px-12 md:py-20">
                    <h2 className={h2}>Have a question your lawyer asked?</h2>
                    <p className="mt-4 max-w-2xl text-lg text-foreground-secondary">
                        Send it over. An engineer answers, and says so plainly when the answer is no.
                    </p>
                    <div className="mt-8 flex ">
                        <StartProjectButton source="Security Footer" label="Ask us" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
