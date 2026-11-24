import TopGlow from '@/components/TopGlow';
import Link from 'next/link';
import { Metadata } from 'next';
import SectionWrapper from '@/components/SectionWrapper';
import { services } from '@/data/services';
import StartProjectButton from '@/components/StartProjectButton';
import { SERVICE_GROUPS } from '@/data/nav';

/** Fuller one-line descriptions from each service page, keyed by URL. */
const DESCRIPTIONS: Record<string, string> = Object.fromEntries(
    services.map((s) => [`/services/${s.slug}`, s.cardDescription ?? s.description]),
);
import { getItemListJsonLd, getWebPageJsonLd, DEFAULT_OG } from '@/lib/seo';

const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({
            type: 'CollectionPage',
            name: 'AI Development, Custom Software & SaaS SEO Services',
            description:
                'Brynex Labs services: AI agents, generative AI and RAG, AI chatbots, AI consulting, MVP and SaaS development, healthcare software and SaaS SEO.',
            path: '/services',
        }),
        getItemListJsonLd(
            services.map((service) => ({
                name: service.shortTitle ?? service.title,
                href: `/services/${service.slug}`,
            })),
        ),
    ],
};

export const metadata: Metadata = {
    title: 'AI & Software Development Services in India | Brynex Labs',
    description: 'AI agents, generative AI, RAG, chatbots, MVP and SaaS development, healthcare software and SaaS SEO from senior engineers in India. Pilots from ₹49,999.',
    alternates: { canonical: '/services' },
    openGraph: {
        ...DEFAULT_OG,
        title: 'AI & Software Development Services in India | Brynex Labs',
        description: 'AI agents, generative AI, RAG, chatbots, MVP and SaaS development, healthcare software and SaaS SEO from senior engineers in India. Pilots from ₹49,999.',
        url: '/services'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AI & Software Development Services in India | Brynex Labs',
        description: 'AI agents, generative AI, RAG, chatbots, MVP and SaaS development, healthcare software and SaaS SEO from senior engineers in India. Pilots from ₹49,999.',
    },
};

export default function ServicesIndex() {
    return (
        <div className="relative isolate pt-24 pb-16">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
            />
            <SectionWrapper animate={false}>
                <div className="mb-14 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
                        AI &amp; software development <span className="text-accent">services</span>
                    </h1>
                    <p className="text-xl text-foreground-secondary max-w-3xl leading-relaxed">
                        Senior engineers in India who build AI agents, generative AI and RAG apps, chatbots, MVPs, SaaS platforms and
                        healthcare software, and grow them with SaaS SEO. Every project is fixed scope, priced up front, and yours to own.
                    </p>
                </div>

                {/* Grouped by what the visitor wants to do; same groups as the header menu. */}
                <div className="grid gap-5 lg:grid-cols-3">
                    {SERVICE_GROUPS.map((group) => (
                        <section key={group.title} aria-labelledby={`grp-${group.title}`} className="flex flex-col rounded-3xl border border-border bg-background-card p-6 sm:p-7">
                            <h2 id={`grp-${group.title}`} className="text-lg font-semibold text-foreground">{group.title}</h2>
                            <ul className="mt-4 divide-y divide-border">
                                {group.items.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href} className="group block py-4">
                                            <span className="flex items-center justify-between gap-3 font-semibold text-foreground transition-colors group-hover:text-accent">
                                                {item.label}
                                                <span aria-hidden="true" className="text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">&rsaquo;</span>
                                            </span>
                                            <span className="mt-1 block text-sm leading-relaxed text-foreground-secondary">
                                                {DESCRIPTIONS[item.href] ?? item.desc}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>

                <div className="mt-20 grid gap-10 lg:grid-cols-2">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Not sure which service you need?</h2>
                        <p className="mt-4 leading-relaxed text-foreground-secondary">
                            Start from the problem, not the technology. If people spend hours on a repetitive, rules-plus-judgement task,
                            that is an <Link href="/services/ai-agents-automation" className="font-semibold text-foreground hover:text-accent">AI agent</Link>.
                            If customers or staff keep asking questions your documents already answer, that is{' '}
                            <Link href="/services/rag-development" className="font-semibold text-foreground hover:text-accent">RAG</Link> or an{' '}
                            <Link href="/services/ai-chatbot-development" className="font-semibold text-foreground hover:text-accent">AI chatbot</Link>.
                            If you have a product idea to test with real users, that is an{' '}
                            <Link href="/services/mvp-development" className="font-semibold text-foreground hover:text-accent">MVP</Link>; if it already
                            has users and needs to scale, it is a <Link href="/services/saas-development" className="font-semibold text-foreground hover:text-accent">SaaS platform</Link>.
                        </p>
                        <p className="mt-4 leading-relaxed text-foreground-secondary">
                            Still unsure? Book a free <Link href="/services/ai-consulting" className="font-semibold text-foreground hover:text-accent">AI feasibility review</Link>,
                            or get a ballpark in two minutes with the <Link href="/tools/software-cost-estimator" className="font-semibold text-foreground hover:text-accent">cost estimator</Link>.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-background-card p-7">
                        <h2 className="text-2xl font-bold tracking-tight text-foreground">How every engagement works</h2>
                        <ol className="mt-5 space-y-4 text-foreground-secondary">
                            <li><strong className="text-foreground">1. Free scoping call.</strong> 30 minutes with the engineer who would build it.</li>
                            <li><strong className="text-foreground">2. Fixed quote in 48–72 hours.</strong> Scope, timeline and price in writing. See <Link href="/pricing" className="font-semibold text-foreground hover:text-accent">pricing</Link>.</li>
                            <li><strong className="text-foreground">3. Weekly demos.</strong> Milestone billing, so you pay as working software lands.</li>
                            <li><strong className="text-foreground">4. Launch and support.</strong> 30–90 days included; code and IP are 100% yours.</li>
                        </ol>
                        <div className="mt-7">
                            <StartProjectButton source="Services Hub" label="Get a free estimate" />
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
