import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import Breadcrumbs from '@/components/Breadcrumbs';
import StartProjectButton from '@/components/StartProjectButton';
import { PRICE_PACKAGES, PRICE_DRIVERS } from '@/data/pricing';
import { absoluteUrl, getBreadcrumbJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG } from '@/lib/seo';

const TITLE = 'AI & Software Development Pricing (2026) | Brynex Labs';
const DESCRIPTION =
    'Transparent prices: AI agent pilots from ₹49,999, MVPs from ₹99,999, SaaS platforms from ₹2,49,999, SaaS SEO from ₹50K/month. Fixed scope, milestone billing.';
const PATH = '/pricing';
const UPDATED = '2026-11-24';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
        ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: PATH, type: 'website' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const faqs = [
    {
        q: 'How much does it cost to build an AI agent in India?',
        a: 'At Brynex Labs an AI agent pilot that automates one workflow starts at ₹49,999 and goes live in 2–4 weeks. A production agent system with integrations, orchestration and monitoring starts at ₹1,49,999. Model and hosting costs are billed separately at cost.',
    },
    {
        q: 'How much does MVP development cost in India?',
        a: 'A production-ready MVP starts at ₹99,999 and usually takes 6–10 weeks. A multi-tenant SaaS platform with subscription billing starts at ₹2,49,999. The final price depends on features, integrations and platforms, and we quote it up front.',
    },
    {
        q: 'Are your prices fixed or hourly?',
        a: 'Projects are fixed scope and fixed price, billed by milestone, so you know the full investment before work starts. Only dedicated-engineer engagements are billed monthly.',
    },
    {
        q: 'Do prices include GST?',
        a: 'No. GST at 18% is added to INR invoices, and we issue GST invoices. International clients are invoiced without Indian GST.',
    },
    {
        q: 'Can international clients pay in USD?',
        a: 'Yes. INR is our reference price list, and international clients can be invoiced in USD at the prevailing rate. Dedicated AI engineers for international teams start at $3,000 per month.',
    },
    {
        q: 'What is not included in the price?',
        a: 'Third-party running costs: LLM API usage, cloud hosting, paid APIs and app-store fees. We estimate these during scoping and you pay providers directly or at cost, so there is no markup hidden in them.',
    },
    {
        q: 'Who owns the code?',
        a: 'You do. Every engagement includes full transfer of code and intellectual property, and an NDA on request before you share anything.',
    },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            ...getWebPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
            dateModified: UPDATED,
        },
        {
            '@type': 'OfferCatalog',
            '@id': `${absoluteUrl(PATH)}#catalog`,
            name: 'Brynex Labs price list',
            provider: organizationRef(),
            itemListElement: PRICE_PACKAGES.filter((p) => p.amount !== null).map((p) => ({
                '@type': 'Offer',
                name: p.name,
                description: `${p.bestFor}. Timeline: ${p.timeline}.`,
                url: absoluteUrl(p.serviceHref),
                priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    price: p.amount,
                    priceCurrency: p.currency,
                    ...(p.unit === 'month' ? { unitText: 'MONTH', billingDuration: 'P1M' } : {}),
                    ...(p.from ? { minPrice: p.amount } : {}),
                },
                itemOffered: { '@type': 'Service', name: p.service, provider: organizationRef() },
            })),
        },
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Pricing', href: PATH },
        ]),
        {
            '@type': 'FAQPage',
            '@id': `${absoluteUrl(PATH)}#faq`,
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

export default function PricingPage() {
    return (
        <div className="pb-16">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <section className="relative overflow-hidden px-6 pt-32 pb-12 md:px-8 md:pt-40">
                <PageHeroBackdrop />
                <div className="relative mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} className="mb-8" />
                    <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                        AI &amp; software development pricing
                    </h1>
                    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        No &ldquo;contact us for pricing&rdquo;. Every project is fixed scope and fixed price, billed by milestone, and quoted
                        before work starts. Here is what things cost at Brynex Labs.
                    </p>

                    {/* Answer-first summary, written to be quoted as-is by search and AI assistants. */}
                    <div className="mt-8 max-w-3xl rounded-2xl border border-accent/30 bg-accent/5 p-6">
                        <p className="text-sm font-bold uppercase tracking-widest text-accent">Quick answer</p>
                        <p className="mt-2 text-base leading-relaxed text-foreground md:text-lg">
                            At Brynex Labs (India), an AI agent pilot costs from <strong>₹49,999</strong>, a production AI agent system from{' '}
                            <strong>₹1,49,999</strong>, an MVP from <strong>₹99,999</strong>, a multi-tenant SaaS platform from{' '}
                            <strong>₹2,49,999</strong>, and SaaS SEO from <strong>₹50,000/month</strong>. Dedicated AI engineers for international
                            teams start at <strong>$3,000/month</strong>. GST is extra on INR invoices.
                        </p>
                        <p className="mt-3 text-xs text-foreground-muted">Last updated {new Date(UPDATED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                        <StartProjectButton source="Pricing Hero" label="Get a fixed quote" />
                        <Link
                            href="/tools/software-cost-estimator"
                            className="inline-flex items-center justify-center gap-2 rounded-button border border-border px-8 py-4 text-lg font-medium text-foreground transition-colors hover:border-border-hover hover:bg-background-tertiary"
                        >
                            Estimate your project <span aria-hidden="true">&rarr;</span>
                        </Link>
                    </div>
                </div>
            </section>

            <SectionWrapper ariaLabel="Packages">
                <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-4xl">Packages and starting prices</h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {PRICE_PACKAGES.map((p) => (
                        <article key={p.id} className="flex flex-col rounded-2xl border border-border bg-background-card p-7">
                            <p className="text-xs font-bold uppercase tracking-widest text-foreground-muted">{p.service}</p>
                            <h3 className="mt-2 text-xl font-bold text-foreground">{p.name}</h3>
                            <p className="mt-4 text-3xl font-black tracking-tight text-foreground">
                                {p.from && <span className="mr-1 text-sm font-semibold text-foreground-muted">from</span>}
                                {p.price}
                                <span className="ml-1 text-sm font-semibold text-foreground-muted">/{p.unit}</span>
                            </p>
                            <p className="mt-1 text-sm text-foreground-secondary">Timeline: {p.timeline}</p>
                            <p className="mt-4 text-sm font-medium text-foreground">Best for: <span className="font-normal text-foreground-secondary">{p.bestFor}</span></p>
                            <ul className="mt-4 flex-1 space-y-2 text-sm text-foreground-secondary">
                                {p.includes.map((item) => (
                                    <li key={item} className="flex gap-2">
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href={p.serviceHref} className="mt-6 text-sm font-semibold text-accent hover:underline">
                                See {p.service.toLowerCase()} details &rarr;
                            </Link>
                        </article>
                    ))}
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="What drives the price">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">What moves the price</h2>
                        <p className="mt-4 text-foreground-secondary leading-relaxed">
                            Two projects with the same name can differ 5&times; in cost. These six factors explain almost all of it, and we walk
                            through each one on the scoping call.
                        </p>
                    </div>
                    <div className="overflow-x-auto lg:col-span-8">
                        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-border">
                                    <th scope="col" className="py-3 pr-4 font-semibold text-foreground">Factor</th>
                                    <th scope="col" className="py-3 font-semibold text-foreground">How it affects cost</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PRICE_DRIVERS.map((d) => (
                                    <tr key={d.factor} className="border-b border-border align-top">
                                        <th scope="row" className="py-4 pr-4 font-semibold text-foreground">{d.factor}</th>
                                        <td className="py-4 text-foreground-secondary leading-relaxed">{d.effect}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="How billing works">
                <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-4xl">How billing works</h2>
                <ol className="grid gap-5 md:grid-cols-4">
                    {[
                        { t: 'Free scoping call', d: '30 minutes with the engineer who would build it. We map the workflow, data and risks.' },
                        { t: 'Fixed quote', d: 'A written scope, timeline and price, usually within 48–72 hours.' },
                        { t: 'Milestone billing', d: 'You pay per delivered milestone, typically an advance and then on each demo.' },
                        { t: 'Launch and support', d: '30–90 days of post-launch support included, then an optional retainer.' },
                    ].map((s, i) => (
                        <li key={s.t} className="rounded-2xl border border-border bg-background-card p-6">
                            <span className="text-sm font-bold text-accent">Step {i + 1}</span>
                            <h3 className="mt-2 text-lg font-bold text-foreground">{s.t}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{s.d}</p>
                        </li>
                    ))}
                </ol>
                <p className="mt-6 text-sm text-foreground-muted">
                    Want the detail behind these numbers? Read{' '}
                    <Link href="/blog/how-much-do-ai-agents-cost-2026" className="font-semibold text-foreground hover:text-accent">how much AI agents cost in 2026</Link>{' '}
                    and our <Link href="/how-we-work" className="font-semibold text-foreground hover:text-accent">delivery process</Link>.
                </p>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Pricing FAQs">
                <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-4xl">Pricing FAQs</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {faqs.map((f) => (
                        <div key={f.q} className="rounded-xl border border-border bg-background-secondary p-6">
                            <h3 className="text-lg font-bold text-foreground">{f.q}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{f.a}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Get a quote">
                <div className="rounded-[2rem] border border-border bg-background-card px-6 py-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Get a fixed quote for your project</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground-secondary">
                        Tell us what you are building. A senior engineer replies within one business day with a ballpark, then a fixed quote after a short call.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <StartProjectButton source="Pricing Footer" label="Get my free estimate" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
