import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import Breadcrumbs from '@/components/Breadcrumbs';
import CostEstimator from '@/components/tools/CostEstimator';
import { PRICE_DRIVERS } from '@/data/pricing';
import { absoluteUrl, getBreadcrumbJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG } from '@/lib/seo';

const TITLE = 'Software & AI Cost Estimator for India | Brynex Labs';
const DESCRIPTION =
    'Estimate what your AI agent, chatbot, MVP or SaaS platform will cost in India. Free calculator with every assumption shown, from published prices.';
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
            name: 'Software & AI Development Cost Estimator',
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
                    <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl lg:text-[3.6rem]">
                        How much will your software or AI project cost?
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Answer six questions and get an indicative price range and timeline in rupees. It starts from our{' '}
                        <Link href="/pricing" className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4">published prices</Link>{' '}
                        and shows every adjustment, so you can see exactly why the number moves.
                    </p>
                        </div>
                        <section aria-labelledby="how-estimator" className="lg:col-span-5">
                            <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                                <h2 id="how-estimator" className="text-sm font-semibold text-accent">How it works</h2>
                                <ol className="mt-4 space-y-4">
                                    {[
                                        { t: 'Answer six questions', d: 'Project type, integrations, platforms, users, AI autonomy, data and compliance.' },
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

            <SectionWrapper ariaLabel="What drives software cost">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-[2.6rem] md:leading-[1.1]">
                                What drives software development cost in India?
                            </h2>
                            <p className="mt-5 text-lg leading-relaxed text-foreground-secondary">
                                In India, a focused AI agent pilot can start around ₹50,000 and a production-ready MVP around ₹1 lakh with a
                                senior team, while multi-tenant SaaS platforms and multi-agent systems run into several lakhs. The project
                                type sets the starting point; these six factors decide where in the range you land.
                            </p>
                            <h3 className="mt-10 text-xl font-semibold text-foreground">How accurate is this estimate?</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">
                                It is a ballpark, not a quote. Most of the uncertainty comes from integrations and data quality, which only
                                become clear once an engineer looks at your systems. So we follow it with a free 30-minute scoping call and a
                                fixed, written quote, usually within 48–72 hours.
                            </p>
                            <p className="mt-4 leading-relaxed text-foreground-secondary">
                                More detail: <Link href="/blog/how-much-do-ai-agents-cost-2026" className="font-semibold text-foreground hover:text-accent">how much AI agents cost in 2026</Link>,{' '}
                                <Link href="/services/mvp-development" className="font-semibold text-foreground hover:text-accent">MVP development</Link> and{' '}
                                <Link href="/pricing" className="font-semibold text-foreground hover:text-accent">our full price list</Link>.
                            </p>
                        </div>
                    </div>
                    <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                        {PRICE_DRIVERS.map((d) => (
                            <div key={d.factor} className="rounded-2xl border border-border bg-background-card p-6">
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
