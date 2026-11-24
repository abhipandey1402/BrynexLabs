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
            <section className="relative overflow-hidden px-6 pt-32 pb-10 md:px-8 md:pt-40">
                <PageHeroBackdrop />
                <div className="relative mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' }, { label: 'Cost estimator' }]} className="mb-8" />
                    <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                        How much will your software or AI project cost?
                    </h1>
                    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Answer six questions and get an indicative price range and timeline in rupees. It starts from our{' '}
                        <Link href="/pricing" className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4">published prices</Link>{' '}
                        and shows every adjustment, so you can see exactly why the number moves.
                    </p>
                </div>
            </section>

            <SectionWrapper ariaLabel="Cost estimator">
                <CostEstimator />
            </SectionWrapper>

            <SectionWrapper ariaLabel="What drives software cost">
                <div className="max-w-3xl">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">What drives software development cost in India?</h2>
                    <p className="mt-4 leading-relaxed text-foreground-secondary">
                        In India, a focused AI agent pilot can start around ₹50,000 and a production-ready MVP around ₹1 lakh with a senior team,
                        while multi-tenant SaaS platforms and multi-agent systems run into several lakhs. The project type sets the starting point;
                        these six factors decide where in the range you land:
                    </p>
                    <dl className="mt-8 space-y-6">
                        {PRICE_DRIVERS.map((d) => (
                            <div key={d.factor}>
                                <dt className="text-lg font-bold text-foreground">{d.factor}</dt>
                                <dd className="mt-1 leading-relaxed text-foreground-secondary">{d.effect}</dd>
                            </div>
                        ))}
                    </dl>
                    <h2 className="mt-14 text-2xl font-bold tracking-tight text-foreground md:text-3xl">How accurate is this estimate?</h2>
                    <p className="mt-4 leading-relaxed text-foreground-secondary">
                        It is a ballpark, not a quote. Most of the uncertainty in a software budget comes from integrations and data quality,
                        which only become clear once an engineer looks at your systems. That is why the range is wide and why we follow it with
                        a free 30-minute scoping call and a fixed, written quote, usually within 48–72 hours.
                    </p>
                    <p className="mt-4 leading-relaxed text-foreground-secondary">
                        For the detail behind AI costs specifically, including monthly running costs and a worked ROI example, read{' '}
                        <Link href="/blog/how-much-do-ai-agents-cost-2026" className="font-semibold text-foreground hover:text-accent">how much AI agents cost in 2026</Link>.
                        Planning a product? See our <Link href="/services/mvp-development" className="font-semibold text-foreground hover:text-accent">MVP development</Link> and{' '}
                        <Link href="/services/ai-agents-automation" className="font-semibold text-foreground hover:text-accent">AI agent development</Link> services.
                    </p>
                </div>
            </SectionWrapper>
        </div>
    );
}
