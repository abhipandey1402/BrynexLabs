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
            name: 'AI & Custom Software Development Services',
            description:
                'Brynex Labs services: AI agents, generative AI and RAG, AI chatbots, AI consulting, MVP and SaaS development, custom software and healthcare software.',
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
    title: 'Software & AI Development Services | Brynex Labs',
    description: 'Compare our software and AI development services: AI agents, chatbots, AI integration, RAG, MVPs, SaaS and custom software. Fixed scope, quoted in 72 hours.',
    alternates: { canonical: '/services' },
    openGraph: {
        ...DEFAULT_OG,
        title: 'Software & AI Development Services | Brynex Labs',
        description: 'Compare our software and AI development services: AI agents, chatbots, AI integration, RAG, MVPs, SaaS and custom software. Fixed scope, quoted in 72 hours.',
        url: '/services'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Software & AI Development Services | Brynex Labs',
        description: 'Compare our software and AI development services: AI agents, chatbots, AI integration, RAG, MVPs, SaaS and custom software. Fixed scope, quoted in 72 hours.',
    },
};

export default function ServicesIndex() {
    return (
        <div className="relative isolate pt-24 md:pt-28 pb-16">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
            />
            <SectionWrapper className="!pt-0">
                <div className="mb-14 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6">
                        Software &amp; AI development services
                    </h1>
                    <p className="text-xl text-foreground-secondary max-w-3xl leading-relaxed">
                        Senior engineers in India who build AI agents, generative AI and RAG apps, chatbots, MVPs, SaaS platforms and
                        healthcare software. Every project is fixed scope, priced up front, and yours to own.
                    </p>
                </div>

                {/* Grouped by what the visitor wants to do; same groups as the header menu. */}
                <div className="space-y-16 md:space-y-20">
                    {SERVICE_GROUPS.map((group) => (
                        <section key={group.title} aria-labelledby={`grp-${group.title}`} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                            <h2 id={`grp-${group.title}`} className="text-2xl font-medium text-foreground lg:col-span-4">{group.title}</h2>
                            <ul className="border-t border-border lg:col-span-8">
                                {group.items.map((item) => (
                                    <li key={item.href} className="border-b border-border">
                                        <Link href={item.href} className="group grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-12">
                                            <span className="text-xl font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent sm:col-span-5">{item.label}</span>
                                            <span className="leading-relaxed text-foreground-secondary sm:col-span-7">{DESCRIPTIONS[item.href] ?? item.desc}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>

                <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="text-2xl md:text-[2rem] leading-[1.1] font-medium text-foreground">Not sure which service you need?</h2>
                        <p className="mt-4 leading-relaxed text-foreground-secondary">
                            Start from the problem, not the technology. If people spend hours on a repetitive, rules-plus-judgement task,
                            that is an <Link href="/services/ai-agents-automation" className="font-semibold text-foreground hover:text-accent">AI agent</Link>.
                            If customers or staff keep asking questions your documents already answer, that is{' '}
                            <Link href="/services/rag-development" className="font-semibold text-foreground hover:text-accent">RAG</Link> or an{' '}
                            <Link href="/services/ai-chatbot-development" className="font-semibold text-foreground hover:text-accent">AI chatbot</Link>, on your site or on{' '}
                            <Link href="/services/whatsapp-chatbot-development" className="font-semibold text-foreground hover:text-accent">WhatsApp</Link>.
                            If you want AI inside software you already run, that is{' '}
                            <Link href="/services/ai-integration-services" className="font-semibold text-foreground hover:text-accent">AI integration</Link>.
                            If you have a product idea to test with real users, that is an{' '}
                            <Link href="/services/mvp-development" className="font-semibold text-foreground hover:text-accent">MVP</Link>; if it already
                            has users and needs to scale, it is a <Link href="/services/saas-development" className="font-semibold text-foreground hover:text-accent">SaaS platform</Link>.
                        </p>
                        <p className="mt-4 leading-relaxed text-foreground-secondary">
                            Still unsure? Book a free <Link href="/services/ai-consulting" className="font-semibold text-foreground hover:text-accent">AI feasibility review</Link>,
                            or get a rough price in two minutes with the <Link href="/tools/software-cost-estimator" className="font-semibold text-foreground hover:text-accent">cost estimator</Link>.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-medium text-foreground">How every engagement works</h2>
                        <ol className="mt-5 space-y-4 text-foreground-secondary">
                            <li><strong className="text-foreground">Free scoping call.</strong> 30 minutes with the engineer who would build it.</li>
                            <li><strong className="text-foreground">Fixed quote within 72 hours.</strong> Scope, timeline and price in writing. See <Link href="/pricing" className="font-semibold text-foreground hover:text-accent">pricing</Link>.</li>
                            <li><strong className="text-foreground">Weekly demos.</strong> Milestone billing, so you pay as working software lands.</li>
                            <li><strong className="text-foreground">Launch and support.</strong> 30–90 days included; code and IP are 100% yours.</li>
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
