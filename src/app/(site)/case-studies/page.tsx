import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import StartProjectButton from '@/components/StartProjectButton';
import CaseThumb from '@/components/case-studies/CaseThumb';
import { caseStudies, type CaseStudy } from '@/data/case-studies';
import { getBreadcrumbJsonLd, getItemListJsonLd, getWebPageJsonLd, DEFAULT_OG } from '@/lib/seo';

const TITLE = 'Case Studies: AI Agents & SaaS Platforms | Brynex Labs';
const DESCRIPTION =
    'How Brynex Labs builds AI agents and SaaS platforms: a five-product healthcare AI platform, an AI hiring ATS, an exam-prep engine, and our own Clinizy Care.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/case-studies' },
    openGraph: {
        ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: '/case-studies' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const KIND_LABEL: Record<CaseStudy['kind'], string> = {
    client: 'Client build',
    'in-house': 'Our own product',
    platform: 'Platform roadmap',
};

const PRINCIPLES = [
    { title: 'A deterministic core, AI on top', body: 'Records, rules and figures stay in ordinary code. Agents read, draft and propose on top of them.' },
    { title: 'Guardrails and a person who decides', body: 'Every agent has a scope check, bounded tools and a review step before anything is signed, filed or sent.' },
    { title: 'Run in production, not demos', body: 'We operate Clinizy Care ourselves, so every pattern here has met real use.' },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({ type: 'CollectionPage', name: TITLE, description: DESCRIPTION, path: '/case-studies' }),
        getItemListJsonLd(caseStudies.map((c) => ({ name: c.title, href: `/case-studies/${c.slug}` }))),
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Case studies', href: '/case-studies' },
        ]),
    ],
};

/** One study per row: what it was, two results, and its artwork. */
function StudyRow({ study, flip }: { study: CaseStudy; flip: boolean }) {
    return (
        <li className="border-t border-border py-12 md:py-16">
            <Link href={`/case-studies/${study.slug}`} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <CaseThumb study={study} className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`} />
                <div className="lg:col-span-5">
                    <p className="text-foreground-secondary">{study.clientName}{study.clientName.includes('in-house') ? '' : `, ${KIND_LABEL[study.kind].toLowerCase()}`}</p>
                    <h2 className="mt-3 text-2xl font-medium leading-[1.15] text-foreground transition-colors group-hover:text-accent md:text-[2rem]">{study.title}</h2>
                    <p className="mt-4 line-clamp-4 leading-relaxed text-foreground-secondary">{study.summary}</p>
                    <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-3">
                        {study.results.slice(0, 2).map((r) => (
                            <div key={r.label} className="flex items-baseline gap-2">
                                <dt className="order-2 text-foreground-secondary">{r.label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</dt>
                                <dd className="order-1 text-2xl font-medium tracking-[-0.03em] text-foreground">{r.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <span className="mt-7 inline-block font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors group-hover:text-accent group-hover:decoration-accent">Read the case study</span>
                </div>
            </Link>
        </li>
    );
}

export default function CaseStudiesIndex() {
    return (
        <div className="pb-8">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <SectionWrapper className="relative overflow-hidden !pt-24 md:!pt-28 !pb-6 md:!pb-8">
                <PageHeroBackdrop />
                <div className="relative z-10 max-w-4xl">
                    <Breadcrumbs className="mb-6 md:mb-8" items={[{ label: 'Home', href: '/' }, { label: 'Case studies' }]} />
                    <h1 className="mt-6 text-4xl font-medium leading-[1.04] text-foreground sm:text-5xl md:text-7xl">AI products we&apos;ve built and run</h1>
                    <p className="mt-7 max-w-3xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Four products: Clinizy Care, the product we run ourselves; a five-product healthcare AI platform and its two-year AI roadmap; an AI hiring platform; and an exam-prep engine. Each one says what we built, what it runs on and what came of it.
                    </p>
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <StartProjectButton source="Case studies hero" />
                        <Link href="/services/ai-agents-automation" className="py-3 text-lg font-semibold text-foreground underline sm:px-2 decoration-border underline-offset-4 transition-colors hover:decoration-accent">
                            Our AI agent services
                        </Link>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Case studies" className="!pt-4">
                <ul>
                    {caseStudies.map((study, i) => <StudyRow key={study.slug} study={study} flip={i % 2 === 1} />)}
                </ul>
            </SectionWrapper>

            <SectionWrapper ariaLabel="How we build AI agents" className="bg-background-secondary">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <h2 className="text-balance text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">How we build AI agents</h2>
                        <p className="mt-4 text-lg leading-relaxed text-foreground-secondary">Three rules show up in every study on this page.</p>
                    </div>
                    <ul className="grid gap-10 md:grid-cols-3 lg:col-span-8">
                        {PRINCIPLES.map((p) => (
                            <li key={p.title}>
                                <h3 className="text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">{p.title}</h3>
                                <p className="mt-2 leading-relaxed text-foreground-secondary">{p.body}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Start a project">
                <div className="night dark rounded-2xl px-6 py-14 sm:px-12 md:py-20">
                    <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-5xl">Looking for an AI technology partner?</h2>
                    <p className="mt-5 max-w-2xl text-lg text-foreground-secondary">
                        Whether it&apos;s one agent or a whole platform, you&apos;ll work directly with the senior engineers who build and run these products.
                    </p>
                    <div className="mt-9 flex ">
                        <StartProjectButton source="Case studies footer" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
