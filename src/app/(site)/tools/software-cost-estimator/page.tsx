import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import Breadcrumbs from '@/components/Breadcrumbs';
import CostEstimator from '@/components/tools/CostEstimator';
import { PRICE_DRIVERS, PRICE_PACKAGES } from '@/data/pricing';
import { absoluteUrl, getBreadcrumbJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG } from '@/lib/seo';

const TITLE = 'Software Development Cost Calculator India | Brynex Labs';
const DESCRIPTION =
    'Free software development cost calculator for India. Get a price range in rupees for an MVP, SaaS platform, AI agent or chatbot, with every assumption shown.';
const PATH = '/tools/software-cost-estimator';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
        ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: PATH, type: 'website' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
        {
            '@type': 'WebApplication',
            '@id': `${absoluteUrl(PATH)}#app`,
            name: 'Software Development Cost Calculator',
            url: absoluteUrl(PATH),
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Any (web browser)',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
            provider: organizationRef(),
        },
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Pricing', href: '/pricing' },
            { name: 'Cost estimator', href: PATH },
        ]),
    ],
};

export default function CostEstimatorPage() {
    return (
        <div className="pb-16">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <section className="relative overflow-hidden px-6 pt-24 pb-4 md:px-8 md:pt-28">
                <PageHeroBackdrop />
                <div className="relative mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' }, { label: 'Cost estimator' }]} className="mb-6 md:mb-8" />
                    <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                    <h1 className="text-4xl font-medium leading-[1.05] text-foreground md:text-5xl lg:text-[3.6rem]">
                        Software development cost calculator for India
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Answer seven questions and get an indicative price range and timeline in rupees. It starts from our{' '}
                        <Link href="/pricing" className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4">published prices</Link>{' '}
                        and shows every adjustment, so you can see exactly why the number moves.
                    </p>
                        </div>
                        <section aria-labelledby="how-estimator" className="lg:col-span-5">
                            <div className="border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-1">
                                <h2 id="how-estimator" className="text-sm font-medium text-accent">How it works</h2>
                                <ol className="mt-4 space-y-4">
                                    {[
                                        { t: 'Answer seven questions', d: 'Project type, integrations, platforms, users, AI autonomy, data and compliance.' },
                                        { t: 'See your range instantly', d: 'Built from our published starting prices, with every adjustment shown.' },
                                        { t: 'Turn it into a fixed quote', d: 'Send it to us and a senior engineer replies within 2 hours, 8 am–11 pm IST.' },
                                    ].map((step, i) => (
                                        <li key={step.t} className="flex gap-4">
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold text-foreground">{i + 1}</span>
                                            <span>
                                                <span className="block font-medium text-foreground">{step.t}</span>
                                                <span className="mt-0.5 block text-sm text-foreground-secondary">{step.d}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </section>
                    </div>
                </div>
            </section>

            <SectionWrapper ariaLabel="Cost estimator">
                <CostEstimator />
            </SectionWrapper>

            <SectionWrapper ariaLabel="Custom software development cost by project type">
                <h2 className="max-w-3xl text-[2rem] font-medium text-foreground md:text-[2.75rem]">
                    Custom software development cost in India, by project type
                </h2>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground-secondary">
                    These are our own starting prices, before 18% GST. The calculator above begins from the same numbers. Other companies
                    quote differently, so compare scope before you compare totals.
                </p>
                <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[720px] text-left text-[15px]">
                        <thead className="bg-background-secondary text-foreground">
                            <tr>
                                {['Project', 'Starts at', 'Usual timeline', 'Best for'].map((h) => <th key={h} scope="col" className="p-4 font-semibold">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-foreground-secondary">
                            {PRICE_PACKAGES.filter((p) => p.currency === 'INR' && p.unit === 'project').map((p) => (
                                <tr key={p.id}>
                                    <th scope="row" className="p-4 font-medium text-foreground"><Link href={p.serviceHref} className="underline decoration-accent/40 underline-offset-4 hover:text-accent">{p.name}</Link></th>
                                    <td className="whitespace-nowrap p-4 font-semibold text-foreground">{p.price}</td>
                                    <td className="whitespace-nowrap p-4">{p.timeline}</td>
                                    <td className="p-4">{p.bestFor}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="What drives software cost">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <h2 className="text-[2rem] font-medium text-foreground md:text-[2.75rem]">
                                What drives software development cost in India?
                            </h2>
                            <p className="mt-5 text-lg leading-relaxed text-foreground-secondary">
                                In India, a focused AI agent pilot can start around ₹50,000 and a production-ready MVP around ₹1 lakh with a
                                senior team, while multi-tenant SaaS platforms and multi-agent systems run into several lakhs. The project
                                type sets the starting point; these six factors decide where in the range you land.
                            </p>
                            <h3 className="mt-10 text-xl font-medium text-foreground">How accurate is this estimate?</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">
                                It is a guide, not a quote. Most of the uncertainty comes from integrations and data quality, which only
                                become clear once an engineer looks at your systems. So we follow it with a free 30-minute scoping call and a
                                fixed, written quote, usually within 48–72 hours.
                            </p>
                            <p className="mt-4 leading-relaxed text-foreground-secondary">
                                More detail: <Link href="/blog/how-much-do-ai-agents-cost-2026" className="font-semibold text-foreground hover:text-accent">how much AI agents cost in 2026</Link>,{' '}
                                <Link href="/blog/mvp-development-cost-india" className="font-semibold text-foreground hover:text-accent">MVP development cost</Link>,{' '}
                                <Link href="/blog/ai-development-cost-india" className="font-semibold text-foreground hover:text-accent">AI development cost in India</Link> and{' '}
                                <Link href="/pricing" className="font-semibold text-foreground hover:text-accent">our full price list</Link>.
                            </p>
                        </div>
                    </div>
                    <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
                        {PRICE_DRIVERS.map((d) => (
                            <div key={d.factor} className="border-t border-border pt-5">
                                <dt className="text-lg font-semibold text-foreground">{d.factor}</dt>
                                <dd className="mt-3 leading-relaxed text-foreground-secondary">{d.effect}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </SectionWrapper>
        </div>
    );
}
