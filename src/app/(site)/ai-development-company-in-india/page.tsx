import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import StartProjectButton from '@/components/StartProjectButton';
import { getBreadcrumbJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG, twitterCard } from '@/lib/seo';

export const metadata: Metadata = {
    twitter: twitterCard('AI development company in India | Brynex Labs', 'AI development company in India building AI agents, LLM apps, RAG systems and custom software for teams in the USA, UK, Australia and India. Fixed-scope pricing.'),
    title: 'AI development company in India | Brynex Labs',
    description: 'AI development company in India building AI agents, LLM apps, RAG systems and custom software for teams in the USA, UK, Australia and India. Fixed-scope pricing.',
    alternates: { canonical: '/ai-development-company-in-india' },
    openGraph: {
        ...DEFAULT_OG,
        title: 'AI development company in India | Brynex Labs',
        description: 'AI development company in India: AI agents, LLM applications, RAG systems and custom software for clients in the USA, UK, Australia and India.',
        url: '/ai-development-company-in-india',
        type: 'website',
    },
};

const offerings = [
    { title: 'AI agent development', href: '/services/ai-agents-automation', description: 'Tool-using AI agents built on LangChain, LangGraph and CrewAI that automate support, operations and data workflows from start to finish.' },
    { title: 'RAG & LLM applications', href: '/services/rag-development', description: 'Retrieval-augmented generation over your documents, tickets and databases with Pinecone, Qdrant and pgvector, for accurate answers grounded in your own data.' },
    { title: 'Custom software & SaaS development', href: '/services/ai-native-software-engineering', description: 'Multi-tenant SaaS platforms, web and mobile apps, and cloud infrastructure, built AI-first with Next.js, Python and AWS/GCP.' },
    { title: 'Generative AI & AI chatbots', href: '/services/generative-ai-development', description: 'LLM-powered features, copilots and website or WhatsApp chatbots on OpenAI, Claude, Gemini or open-source models, with evaluations and guardrails.' },
    { title: 'MVP development', href: '/services/mvp-development', description: 'A production-ready MVP in 6–10 weeks from ₹99,999, fixed scope, built by senior engineers and ready for real users.' },
    { title: 'Healthcare software development', href: '/services/healthcare-software-development', description: 'HMS, EMR and clinic software from the team that built and runs Clinizy Care: multi-tenant, DPDP-aware and WhatsApp-ready.' },
];

const reasons = [
    { title: 'Clear, fixed prices', description: 'AI agent pilots from ₹49,999 and MVPs from ₹99,999, quoted as a fixed scope and billed by milestone. International teams can hire a dedicated engineer from $3,000 a month.' },
    { title: 'A senior-led engineering team', description: '5+ senior engineers with 4+ years of average experience. No juniors learning on your budget, and no management layers between you and your team.' },
    { title: 'US & global time-zone coverage', description: '3–5 hours of daily overlap with US and UK hours, async-first daily updates, and US-style contracts with NDA and full IP transfer.' },
    { title: 'Production AI, not demos', description: 'Every AI build includes evaluation suites, guardrails, observability and cost optimization, so what we ship keeps working after launch.' },
];

const faqs = [
    { q: 'Why hire an AI development company in India?', a: 'An AI development company in India gives you access to a large, experienced engineering talent pool. At Brynex Labs you work directly with senior engineers experienced in LangChain, RAG and production LLM systems, with fixed-scope pricing and full IP ownership.' },
    { q: 'How much does AI development cost in India?', a: 'At Brynex Labs, a focused AI agent pilot starts at ₹49,999, a production agent system at ₹1,49,999 and a production-ready MVP at ₹99,999. GST is extra, and projects are billed in INR by milestone. International clients who prefer a dedicated engineer can hire one from about $3,000 per month.' },
    { q: 'Do you work with clients in the USA, UK, and Australia?', a: 'Yes. Most of our clients are international. You get 3–5 hours of daily overlap with US or UK working hours and USD invoicing, while Indian clients get GST-compliant INR invoices. Every engagement includes a US-style contract with an NDA and full transfer of intellectual property.' },
    { q: 'Which AI technologies do you specialize in?', a: 'We specialize in production LLM systems: agent orchestration, retrieval and evaluation. We orchestrate with LangChain, LangGraph, CrewAI and LlamaIndex. We build on OpenAI GPT, Anthropic Claude and Gemini, plus self-hosted open-source models. RAG runs on Pinecone, Qdrant or pgvector, and LangSmith handles evaluation and observability.' },
    { q: 'How do we start a project with Brynex Labs?', a: 'Start by booking a free consultation. A senior engineer replies within 2 hours, every day 8 am–11 pm IST. Within 48–72 hours we run a discovery call, map your use case and ROI, and send a fixed-scope proposal. You only commit once the scope and price are clear.' },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        getWebPageJsonLd({
            name: 'AI Development Company in India',
            description: 'AI development company in India building AI agents, LLM apps, RAG systems and custom software for teams in the USA, UK, Australia and India. Fixed-scope pricing.',
            path: '/ai-development-company-in-india',
        }),
        {
            "@type": "Service",
            "@id": "https://brynex.in/ai-development-company-in-india#service",
            "name": "AI Development Company in India",
            "serviceType": "AI agent development, LLM applications, RAG systems, and custom software",
            "description": "AI development company in India building AI agents, LLM applications, RAG systems, and custom software for clients in the USA, UK, Australia, and India.",
            "provider": organizationRef(),
            "areaServed": [
                { "@type": "Country", "name": "United States" },
                { "@type": "Country", "name": "India" },
                { "@type": "Country", "name": "United Kingdom" },
                { "@type": "Country", "name": "Australia" }
            ],
            "url": "https://brynex.in/ai-development-company-in-india"
        },
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'AI Development Company in India', href: '/ai-development-company-in-india' },
        ]),
        {
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": { "@type": "Answer", "text": faq.a }
            }))
        }
    ]
};

export default function AIDevelopmentCompanyIndiaPage() {
    return (
        <div className="relative isolate pt-24 md:pt-28 pb-16">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SectionWrapper animate={false} className="!pt-0">
                {/* Hero: pitch left, facts right */}
                <div className="mb-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
                        AI development company in <span className="text-accent">India</span> that ships to production
                    </h1>
                    <p className="text-xl text-foreground-secondary leading-relaxed mb-8">
                        Brynex Labs builds production AI agents, LLM applications and custom software from India for startups and enterprises in the USA, UK, Australia and India. You get senior engineers, fixed-scope pricing and full IP ownership.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <StartProjectButton source="AI Dev India Hero" label="Get a free estimate" />
                        <Link href="/pricing" className="inline-flex items-center px-8 py-4 rounded-full border border-border text-foreground font-bold hover:border-accent transition-colors">
                            See pricing
                        </Link>
                        <Link href="/case-studies" className="inline-flex items-center px-8 py-4 rounded-full border border-border text-foreground font-bold hover:border-accent transition-colors">
                            See our work
                        </Link>
                    </div>
                
                    </div>
                    <section aria-labelledby="india-glance" className="lg:col-span-5">
                        <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                            <h2 id="india-glance" className="text-sm font-semibold text-accent">At a glance</h2>
                            <dl className="mt-4 divide-y divide-border">
                                {[
                                    ['Based in', 'India, working with teams worldwide'],
                                    ['Team', '5+ senior engineers, 4+ years average experience'],
                                    ['AI agent pilot', 'from ₹49,999 + GST, live in 2–4 weeks'],
                                    ['MVP', 'from ₹99,999 + GST, live in 6–10 weeks'],
                                    ['International teams', 'USD invoicing, 3–5 hours US/UK overlap'],
                                    ['Response', 'Reply within 2 hours, every day 8 am–11 pm IST'],
                                ].map(([k, v]) => (
                                    <div key={k} className="grid grid-cols-5 gap-4 py-3 text-[15px]">
                                        <dt className="col-span-2 text-foreground-secondary">{k}</dt>
                                        <dd className="col-span-3 font-medium text-foreground">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>
                </div>

                {/* What we build */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 tracking-tight">
                        AI &amp; software services we <span className="text-accent">deliver</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {offerings.map((offering) => (
                            <Link key={offering.title} href={offering.href} className="group p-8 bg-background-secondary border border-border rounded-2xl hover:border-accent/40 transition-colors block">
                                <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors">{offering.title}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{offering.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Why India / Why Brynex */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 tracking-tight">
                        Why global companies choose <span className="text-accent">Brynex Labs</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {reasons.map((reason) => (
                            <div key={reason.title} className="p-8 bg-background-card border border-border rounded-2xl">
                                <h3 className="font-bold text-xl text-foreground mb-3">{reason.title}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{reason.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* FAQs */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 tracking-tight">
                        Frequently asked <span className="text-accent">questions</span>
                    </h2>
                    <div className="grid gap-5 lg:grid-cols-2">
                        {faqs.map((faq) => (
                            <div key={faq.q} className="p-6 bg-background-secondary border border-border rounded-xl">
                                <h3 className="font-bold text-lg text-foreground mb-2">{faq.q}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center py-12 px-6 bg-background-card border border-border rounded-[2rem]">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                        Build your AI product with India&apos;s senior engineers
                    </h2>
                    <p className="text-foreground-secondary text-lg max-w-2xl mx-auto mb-8">
                        A free discovery call, a fixed-scope proposal within 72 hours, and a team that ships to production, not just prototypes.
                    </p>
                    <div className="flex justify-center">
                        <StartProjectButton source="AI Dev India Footer" label="Start your project" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
