import FaqList from '@/components/FaqList';
import { INDIA_FAQS } from '@/data/page-faqs';
import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import StartProjectButton from '@/components/StartProjectButton';
import { getBreadcrumbJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG, twitterCard } from '@/lib/seo';

export const metadata: Metadata = {
    twitter: twitterCard('AI Development Company in India | Local & Offshore Projects', 'AI development company in India for local and offshore projects: AI agents, LLM apps, RAG and custom software for teams in India, the US, UK and Australia.'),
    title: 'AI Development Company in India | Local & Offshore Projects',
    description: 'AI development company in India for local and offshore projects: AI agents, LLM apps, RAG and custom software for teams in India, the US, UK and Australia.',
    alternates: { canonical: '/ai-development-company-in-india' },
    openGraph: {
        ...DEFAULT_OG,
        title: 'AI Development Company in India | Local & Offshore Projects',
        description: 'AI development company in India: AI agents, LLM applications, RAG systems and custom software for clients in the USA, UK, Australia and India.',
        url: '/ai-development-company-in-india',
        type: 'website',
    },
};

const offerings = [
    { title: 'AI agent development', href: '/services/ai-agents-automation', description: 'Tool-using AI agents built on LangChain, LangGraph and CrewAI that automate support, operations and data workflows from start to finish.' },
    { title: 'RAG development', href: '/services/rag-development', description: 'Retrieval-augmented generation over your documents, tickets and databases with Pinecone, Qdrant and pgvector, for accurate answers grounded in your own data.' },
    { title: 'Custom software development', href: '/services/ai-native-software-engineering', description: 'Internal tools, customer portals, web and mobile apps, and modernisation of older systems, built with Next.js, Python and AWS or GCP.' },
    { title: 'Generative AI development', href: '/services/generative-ai-development', description: 'Copilots and LLM features inside your product, on OpenAI, Claude, Gemini or open-source models, with evaluations and guardrails.' },
    { title: 'AI chatbot development', href: '/services/ai-chatbot-development', description: 'Website and in-app chatbots that answer from your own data and hand over to a person when they should.' },
    { title: 'WhatsApp AI chatbots', href: '/services/whatsapp-chatbot-development', description: 'Bots and WhatsApp Business API integration for the channel your customers already use every day.' },
    { title: 'AI integration', href: '/services/ai-integration-services', description: 'AI features added to the CRM, ERP or product you already run, without a rebuild.' },
    { title: 'SaaS development', href: '/services/saas-development', description: 'Multi-tenant platforms with billing, roles and admin, from a team that runs its own SaaS.' },
    { title: 'MVP development', href: '/services/mvp-development', description: 'A production-ready MVP in 6–10 weeks from ₹99,999, fixed scope, built by senior engineers and ready for real users.' },
    { title: 'Healthcare software development', href: '/services/healthcare-software-development', description: 'HMS, EMR and clinic software from the team that built and runs Clinizy Care: multi-tenant, DPDP-aware and WhatsApp-ready.' },
];

const reasons = [
    { title: 'Clear, fixed prices', description: 'AI agent pilots from ₹49,999 and MVPs from ₹99,999, quoted as a fixed scope and billed by milestone. International teams can hire a dedicated engineer from $3,000 a month.' },
    { title: 'A senior-led engineering team', description: '5+ senior engineers with 4+ years of average experience. No juniors learning on your budget, and no management layers between you and your team.' },
    { title: 'US & global time-zone coverage', description: '3–5 hours of daily overlap with US and UK hours, async-first daily updates, and US-style contracts with NDA and full IP transfer.' },
    { title: 'Production AI, not demos', description: 'Every AI build includes evaluation suites, guardrails, observability and cost optimization, so what we ship keeps working after launch.' },
];

const faqs = INDIA_FAQS;

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        getWebPageJsonLd({
            name: 'AI Development Company in India',
            description: 'AI development company in India for local and offshore projects: AI agents, LLM apps, RAG and custom software for teams in India, the US, UK and Australia.',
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
            <SectionWrapper className="!pt-0">
                {/* Hero: pitch left, facts right */}
                <div className="mb-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6">
                        AI development company in India
                    </h1>
                    <p className="text-xl text-foreground-secondary leading-relaxed mb-8">
                        Brynex Labs builds production AI agents, LLM applications and custom software from India for startups and enterprises in the USA, UK, Australia and India. You get senior engineers, fixed-scope pricing and full IP ownership.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <StartProjectButton source="AI Dev India Hero" label="Get a free estimate" />
                        <Link href="/pricing" className="inline-flex items-center px-8 py-4 rounded-button border border-border text-foreground font-bold hover:border-accent transition-colors">
                            See pricing
                        </Link>
                        <Link href="/case-studies" className="inline-flex items-center px-8 py-4 rounded-button border border-border text-foreground font-bold hover:border-accent transition-colors">
                            See our work
                        </Link>
                    </div>
                
                    </div>
                    <section aria-labelledby="india-glance" className="lg:col-span-5">
                        <div className="border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-1">
                            <h2 id="india-glance" className="text-sm font-medium text-accent">At a glance</h2>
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
                    <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground mb-10">
                        AI &amp; software services we deliver
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                        {offerings.map((offering) => (
                            <Link key={offering.title} href={offering.href} className="group block border-t border-border pt-5">
                                <h3 className="font-medium text-xl text-foreground mb-3 group-hover:text-accent transition-colors">{offering.title}</h3>
                                <p className="text-foreground-secondary leading-relaxed">{offering.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Why India / Why Brynex */}
                <div className="mb-20">
                    <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground mb-10">
                        Why global companies choose Brynex Labs
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                        {reasons.map((reason) => (
                            <div key={reason.title} className="border-t border-border pt-5">
                                <h3 className="font-medium text-xl text-foreground mb-3">{reason.title}</h3>
                                <p className="text-foreground-secondary leading-relaxed">{reason.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Offshore buyers */}
                <div className="mb-20 grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground">
                            Using us as your offshore software development company in India
                        </h2>
                        <p className="mt-5 text-foreground-secondary leading-relaxed">
                            Teams in the US, UK and Australia usually choose between two ways of working. Pick by how clear the scope is.
                            Read our guide to <Link href="/blog/outsourcing-ai-development-to-india" className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4 hover:text-accent">outsourcing AI development to India</Link> before you talk to any vendor, including us. Our <Link href="/security-and-contracts" className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4 hover:text-accent">contracts, IP and security</Link> page answers what your legal team will ask.
                        </p>
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-border lg:col-span-7">
                        <table className="w-full min-w-[560px] text-left text-[15px]">
                            <thead className="bg-background-secondary text-foreground">
                                <tr><th scope="col" className="p-4 font-semibold"><span className="sr-only">Question</span></th><th scope="col" className="p-4 font-semibold">Fixed-scope project</th><th scope="col" className="p-4 font-semibold">Dedicated engineer</th></tr>
                            </thead>
                            <tbody className="divide-y divide-border text-foreground-secondary">
                                <tr><th scope="row" className="p-4 font-medium text-foreground">Best when</th><td className="p-4">You know what you want built</td><td className="p-4">You have an ongoing roadmap</td></tr>
                                <tr><th scope="row" className="p-4 font-medium text-foreground">Price</th><td className="p-4">One fixed price, quoted in USD after a scoping call</td><td className="p-4">From $3,000 a month</td></tr>
                                <tr><th scope="row" className="p-4 font-medium text-foreground">Who sets priorities</th><td className="p-4">Agreed up front, by milestone</td><td className="p-4">You do, every week</td></tr>
                                <tr><th scope="row" className="p-4 font-medium text-foreground">Next step</th><td className="p-4"><Link href="/pricing" className="font-semibold text-accent hover:underline">See the price list</Link></td><td className="p-4"><Link href="/hire-ai-developers" className="font-semibold text-accent hover:underline">Hire AI developers in India</Link></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Before you choose */}
                <div className="mb-20">
                    <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground mb-6">Before you choose a company</h2>
                    <ul className="grid gap-4 md:grid-cols-3">
                        {[
                            { href: '/blog/how-to-choose-ai-development-company', label: 'How to choose an AI development company', d: 'A 12-point checklist, a scorecard and the red flags.' },
                            { href: '/blog/ai-development-cost-india', label: 'AI development cost in India', d: 'What features, MVPs and products cost in India.' },
                            { href: '/case-studies', label: 'What we have built', d: 'Four case studies, including the product we run ourselves.' },
                        ].map((g) => (
                            <li key={g.href}>
                                <Link href={g.href} className="group block h-full border-t border-border pt-5">
                                    <span className="font-semibold text-foreground group-hover:text-accent">{g.label}</span>
                                    <span className="mt-2 block leading-relaxed text-foreground-secondary">{g.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* FAQs */}
                <div className="mb-20">
                    <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground mb-10">
                        Frequently asked questions
                    </h2>
                    <FaqList faqs={faqs} />
                </div>

                {/* Final CTA */}
                <div className="night dark rounded-2xl px-6 py-14 sm:px-12 md:py-20">
                    <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem] font-medium text-foreground mb-4">
                        Build your AI product with India&apos;s senior engineers
                    </h2>
                    <p className="text-foreground-secondary text-lg max-w-2xl mb-8">
                        A free discovery call, a fixed-scope proposal within 72 hours, and a team that stays with you through launch.
                    </p>
                    <div className="flex ">
                        <StartProjectButton source="AI Dev India Footer" label="Start your project" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
