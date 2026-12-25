import FaqList from '@/components/FaqList';
import { HIRE_FAQS } from '@/data/page-faqs';
import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import { DEFAULT_OG, twitterCard } from '@/lib/seo';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import StartProjectButton from '@/components/StartProjectButton';

const TITLE = 'Hire AI Developers in India | Senior, from $3,000/month';
const DESCRIPTION =
    'Hire senior AI developers in India for US, UK and global teams: LangChain, RAG and LLM engineers from $3,000/month. Start in 72 hours, 2-week replacement.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/hire-ai-developers' },
    openGraph: {
        ...DEFAULT_OG,
        title: TITLE,
        description: DESCRIPTION,
        url: '/hire-ai-developers',
        type: 'website',
    },
    twitter: twitterCard(TITLE, DESCRIPTION),
};

const trustBadges = [
    { title: '2-week replacement guarantee', detail: 'Not a fit in the first two weeks? We replace the engineer at no cost, or you exit.' },
    { title: 'Start within 72 hours', detail: 'Matched profiles in 48 hours, a start date within 72 hours of signing.' },
    { title: 'NDA & 100% IP', detail: 'Signed before the brief; every line of code is assigned to you.' },
    { title: '3–5 hours of overlap', detail: 'Daily live overlap with US Eastern or UK working hours.' },
];

const skills = [
    { title: 'AI agent development', description: 'Tool-using agents built with LangChain, LangGraph and CrewAI that plan, reason and run multi-step workflows in production.' },
    { title: 'RAG & LLM integration', description: 'Retrieval-augmented generation over your business data with Pinecone, Qdrant and pgvector, giving grounded answers with source citations.' },
    { title: 'Custom LLM applications', description: 'Chat assistants, copilots, document intelligence and AI features built into your existing SaaS or enterprise product.' },
    { title: 'Model fine-tuning & self-hosting', description: 'Fine-tuned, self-hosted open-source models (Llama, Mistral) on vLLM and Ollama for privacy- and cost-sensitive workloads.' },
    { title: 'AI evaluation & guardrails', description: 'Eval suites, output validation, LangSmith observability and guardrails that keep agents accurate, safe and on-brand.' },
    { title: 'Full-stack product engineering', description: 'Our AI developers are product engineers first: Python, FastAPI, Next.js and cloud, so AI features ship inside real software.' },
];

const hiringSteps = [
    { when: 'Day 1', title: 'Brief call', description: 'A 30-minute call with a senior engineer. We cover your product, stack, the AI problem, your time zone and how you work. NDA first if you want one.' },
    { when: 'Days 2–3', title: 'Matched profiles', description: 'Within 48 hours you get one or two matched engineers, with the projects, stacks and AI systems they have actually worked on. No CV padding, no bench of strangers.' },
    { when: 'Days 3–5', title: 'You interview', description: 'A technical conversation, a walk through your codebase, or a short pairing session. You pick the engineer. The person you interview is the person who writes your code.' },
    { when: 'Week 1', title: 'Contract, access and first commit', description: 'We sign the NDA and IP assignment. Access comes through your own GitHub, Slack and ticketing tools, and the local environment gets set up. Most engineers push a first small fix this week.' },
    { when: 'Week 2', title: 'First feature and the fit check', description: 'A first meaningful piece of work ships to review. At the end of week two we check the fit. If it is wrong, the replacement guarantee applies at no cost to you.' },
    { when: 'Week 3 onward', title: 'Steady cadence', description: 'Daily written updates, your standups during the overlap window, a demo every week, and a monthly review with our senior point of contact.' },
];

const toolkit = [
    { area: 'Models', items: 'OpenAI GPT, Anthropic Claude, Google Gemini, and open-source Llama and Mistral models served with vLLM or Ollama. Chosen per task for accuracy, latency, privacy and cost.' },
    { area: 'Orchestration', items: 'LangChain, LangGraph and CrewAI for agent workflows, the Model Context Protocol (MCP) for tool access, and plain code when a framework adds nothing.' },
    { area: 'Retrieval', items: 'pgvector, Pinecone and Qdrant, hybrid keyword-plus-vector search, rerankers, and chunking strategies tuned to your documents rather than a default.' },
    { area: 'Evaluation & observability', items: 'Eval sets built from real examples, LangSmith tracing, regression checks before each release, and cost-per-request dashboards.' },
    { area: 'Product engineering', items: 'Python and FastAPI for AI services; TypeScript, Next.js and Node.js for product code; PostgreSQL and Redis for data. AI features ship inside the product, not beside it.' },
    { area: 'Cloud & delivery', items: 'AWS, Docker, GitHub Actions and Terraform, with tests and code review on every change. AI coding assistants speed up routine work; a senior engineer reviews everything that merges.' },
];

const engagementModels = [
    { title: 'Dedicated AI developer', description: 'A senior AI engineer working only on your product, inside your team, tools and standups. Best for an ongoing roadmap. Delivered under our AI engineering services.', detail: 'From $3,000/month (international teams)' },
    { title: 'Dedicated AI team', description: 'A small pod (AI engineer, full-stack developer and tech lead) that owns delivery from start to finish, through our agentic AI and software engineering services.', detail: 'Custom quote' },
    { title: 'Fixed-scope AI project', description: 'A clearly scoped agent, RAG pipeline or AI feature, delivered at a fixed price by milestone through our Agentic AI & Intelligent Automation service.', detail: 'From ₹49,999 + GST' },
];

const comparisonRows = [
    { label: 'Best for', dedicated: 'An ongoing AI roadmap you want to steer week to week', fixed: 'A defined deliverable: one agent, RAG system or feature', freelancer: 'Small, well-defined tasks with low risk', inhouse: 'Long-term core IP and a team you plan to grow for years' },
    { label: 'How you pay', dedicated: 'Monthly, from $3,000 (international teams)', fixed: 'Fixed price by milestone, from ₹49,999 + GST', freelancer: 'Hourly or per task; rates vary widely', inhouse: 'Salary, benefits, recruiting fees and equipment' },
    { label: 'Time to start', dedicated: 'Within 72 hours of signing', fixed: 'Fixed quote in 72 hours, then a start date', freelancer: 'Days, if you find the right person', inhouse: 'Often months: sourcing, interviews, notice periods' },
    { label: 'Who manages the work', dedicated: 'You set priorities; we handle quality and continuity', fixed: 'We own delivery against the agreed scope', freelancer: 'You do, fully', inhouse: 'You do, fully' },
    { label: 'If it is not working', dedicated: 'Free replacement in the first two weeks', fixed: 'Milestones you approve before paying', freelancer: 'Start the search again', inhouse: 'A slow, costly exit' },
    { label: 'Backup and continuity', dedicated: 'A senior team behind the engineer', fixed: 'A senior team behind the project', freelancer: 'None if they leave', inhouse: 'Depends on your team size' },
    { label: 'IP and NDA', dedicated: 'NDA and full IP assignment in the contract', fixed: 'NDA and full IP assignment in the contract', freelancer: 'Varies; check the contract carefully', inhouse: 'Covered by employment terms' },
];

const faqs = HIRE_FAQS;

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            "@id": "https://brynex.in/hire-ai-developers#service",
            "name": "Hire AI Developers",
            "serviceType": "Dedicated AI developer hiring",
            "description": "Hire the senior AI engineers behind Brynex Labs' AI agent and custom software projects, skilled in LangChain, LangGraph, RAG and LLM integration. Serving the USA, UK, Australia and India.",
            "provider": {
                "@type": "Organization",
                "@id": "https://brynex.in/#organization",
                "name": "Brynex Labs",
                "url": "https://brynex.in"
            },
            "areaServed": [
                { "@type": "Country", "name": "United States" },
                { "@type": "Country", "name": "India" },
                { "@type": "Country", "name": "United Kingdom" },
                { "@type": "Country", "name": "Australia" }
            ],
            "offers": {
                "@type": "Offer",
                "name": "Dedicated AI Engineer (international teams)",
                "price": "3000",
                "priceCurrency": "USD",
                "description": "Starting price per month for a dedicated senior AI engineer."
            },
            "url": "https://brynex.in/hire-ai-developers"
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://brynex.in" },
                { "@type": "ListItem", "position": 2, "name": "Hire AI Developers", "item": "https://brynex.in/hire-ai-developers" }
            ]
        },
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

const h2 = 'text-[2rem] font-medium leading-[1.1] text-foreground md:text-[2.75rem]';

export default function HireAIDevelopersPage() {
    return (
        <div className="relative isolate pt-24 md:pt-28 pb-16">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SectionWrapper className="!pt-0">
                {/* Hero: pitch on the left, the quotable quick answer on the right */}
                <div className="mb-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6">
                        Hire AI developers in India who ship to production
                    </h1>
                    <p className="text-xl text-foreground-secondary leading-relaxed mb-8">
                        Hire the senior engineers behind our <Link href="/services/ai-agents-automation" className="text-accent hover:underline">AI agent development</Link> and <Link href="/services/ai-native-software-engineering" className="text-accent hover:underline">custom software development</Link> services, as a dedicated developer or a small team. Start within 72 hours, from $3,000 a month, with full IP ownership and US and UK time-zone overlap.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <StartProjectButton source="Hire AI developers hero" label="Get matched with AI developers" />
                        <Link href="/services/ai-agents-automation" className="inline-flex items-center px-8 py-4 rounded-button border border-border text-foreground font-bold hover:border-accent transition-colors">
                            Explore AI agent development
                        </Link>
                    </div>
                
                    </div>
                    <section aria-labelledby="hire-quick-answer" className="lg:col-span-5">
                        <div className="border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-1">
                            <h2 id="hire-quick-answer" className="text-sm font-medium text-accent">Quick answer</h2>
                            <p className="mt-3 leading-relaxed text-foreground">
                                Brynex Labs is an AI and software development company in India where you can hire senior AI developers for LangChain, LangGraph, RAG and LLM work. For international teams, a full-time dedicated engineer costs from $3,000 a month and can start within 72 hours, with 3–5 hours of daily overlap with US Eastern or UK hours. Indian companies can hire us on fixed-scope projects from ₹49,999 plus GST. Every engagement includes an NDA, full IP assignment and a 2-week replacement guarantee.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 mb-16">
                    {trustBadges.map((badge) => (
                        <div key={badge.title} className="border-t border-border pt-5">
                            <div className="font-bold text-foreground mb-1">{badge.title}</div>
                            <p className="text-foreground-secondary leading-relaxed">{badge.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Skills */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        What our AI developers do best
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                        {skills.map((skill) => (
                            <div key={skill.title} className="border-t border-border pt-5">
                                <h3 className="font-medium text-xl tracking-[-0.02em] text-foreground mb-3">{skill.title}</h3>
                                <p className="text-foreground-secondary leading-relaxed">{skill.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How hiring works */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        How hiring works: from brief to first commit
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-10">
                        Most teams go from first call to an engineer committing code in about a week. Here is what happens, step by step.
                    </p>
                    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                        {hiringSteps.map((step, i) => (
                            <li key={step.title} className="border-t border-border pt-5">
                                <div className="text-accent text-sm font-bold mb-2">
                                    {i + 1}. {step.when}
                                </div>
                                <h3 className="font-medium text-xl tracking-[-0.02em] text-foreground mb-2">{step.title}</h3>
                                <p className="text-foreground-secondary leading-relaxed">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Toolkit */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        A senior Brynex AI engineer&apos;s toolkit
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-10">
                        Senior means knowing when not to use a tool. Our engineers pick from a standard kit and explain each choice in writing. They default to the simplest option that meets your accuracy, privacy and cost targets.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                        {toolkit.map((group) => (
                            <div key={group.area} className="border-t border-border pt-5">
                                <h3 className="font-medium text-xl tracking-[-0.02em] text-foreground mb-2">{group.area}</h3>
                                <p className="text-foreground-secondary leading-relaxed">{group.items}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Engagement models */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        Three ways to work with us
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
                        {engagementModels.map((model) => (
                            <div key={model.title} className="flex flex-col border-t border-border pt-5">
                                <h3 className="font-medium text-xl text-foreground mb-3">{model.title}</h3>
                                <p className="text-foreground-secondary leading-relaxed mb-6 flex-1">{model.description}</p>
                                <span className="text-accent font-bold">{model.detail}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparison */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        Dedicated engineer vs fixed project vs freelancer vs in-house
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-8">
                        An honest comparison. Each option is right for someone, and we will tell you if a freelancer or an in-house hire suits you better.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-border">
                        <table className="w-full min-w-[760px] text-sm text-left">
                            <thead className="bg-background-secondary">
                                <tr>
                                    <th scope="col" className="p-4 font-bold text-foreground"><span className="sr-only">Factor</span></th>
                                    <th scope="col" className="p-4 font-bold text-accent">Dedicated Brynex engineer</th>
                                    <th scope="col" className="p-4 font-bold text-foreground">Fixed-scope project</th>
                                    <th scope="col" className="p-4 font-bold text-foreground">Freelancer</th>
                                    <th scope="col" className="p-4 font-bold text-foreground">In-house hire</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonRows.map((row) => (
                                    <tr key={row.label} className="border-t border-border align-top">
                                        <th scope="row" className="p-4 font-bold text-foreground">{row.label}</th>
                                        <td className="p-4 text-foreground">{row.dedicated}</td>
                                        <td className="p-4 text-foreground-secondary">{row.fixed}</td>
                                        <td className="p-4 text-foreground-secondary">{row.freelancer}</td>
                                        <td className="p-4 text-foreground-secondary">{row.inhouse}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Cost */}
                <div className="mb-20 grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-6">
                    <h2 className={`${h2} mb-6`}>
                        How much does it cost to hire an AI developer from India?
                    </h2>
                    <p className="text-foreground-secondary leading-relaxed mb-6">
                        For international teams, a senior Brynex AI developer costs <strong className="text-foreground">from $3,000 per month</strong> full-time, working only on your product. Part-time or short work is <strong className="text-foreground">$25–$45 per hour</strong>, so the monthly plan costs less per hour. We quote in USD because this engagement is built for US, UK and other international teams.
                    </p>
                    <p className="text-foreground-secondary leading-relaxed mb-6">
                        Comparing options? See the full{' '}
                        <Link href="/blog/hire-ai-developers-india-cost" className="text-accent underline underline-offset-4">cost to hire AI developers in India</Link>, with salaries by city, and our guide to{' '}
                        <Link href="/blog/outsourcing-ai-development-to-india" className="text-accent underline underline-offset-4">outsourcing AI development to India</Link>.
                    </p>
                    </div>
                    <div className="lg:col-span-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="p-6 bg-background-card border border-accent/40 rounded-xl">
                            <div className="text-xs font-bold text-accent mb-2">For international teams</div>
                            <div className="text-2xl font-bold text-foreground mb-1">From $3,000/month</div>
                            <p className="text-foreground-secondary text-sm">One full-time engineer. Part-time or short work is $25–$45 an hour. The rate depends on seniority and the AI depth your work needs.</p>
                        </div>
                        <div className="border-t border-border pt-5">
                            <div className="text-xs font-bold text-foreground-secondary mb-2">For Indian companies</div>
                            <div className="text-2xl font-bold text-foreground mb-1">From ₹49,999</div>
                            <p className="text-foreground-secondary text-sm">INR fixed-scope projects, milestone billed, GST extra. See every price on our <Link href="/pricing" className="text-accent hover:underline">pricing page</Link>.</p>
                        </div>
                    </div>
                    <p className="text-foreground-secondary leading-relaxed mb-4">
                        <strong className="text-foreground">What the rate includes:</strong> the engineer&apos;s time, a senior point of contact, code review, and a replacement if the fit is wrong in the first two weeks. You pay no recruiting fee, wait out no notice period and carry no hiring risk.
                    </p>
                    <p className="text-foreground-secondary leading-relaxed">
                        <strong className="text-foreground">What it does not include:</strong> third-party costs such as LLM API usage, vector database hosting and cloud bills. Those run on your accounts, or we pass them through at cost, so you always see what production AI really costs.
                    </p>
                    </div>
                </div>

                <div className="mb-20 grid gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Time zones */}
                <div>
                    <h2 className={`${h2} mb-6`}>
                        Time-zone overlap with the US and UK
                    </h2>
                    <p className="text-foreground-secondary leading-relaxed mb-6">
                        India Standard Time is 5 hours 30 minutes ahead of GMT and 10 hours 30 minutes ahead of US Eastern Standard Time. Planned well, that gap works in your favour. Your engineer builds while you sleep, and you overlap for standups, reviews and decisions.
                    </p>
                    <ul className="space-y-4 text-foreground-secondary leading-relaxed list-disc pl-5">
                        <li><strong className="text-foreground">UK and Europe:</strong> UK mornings fall in the Indian afternoon, so a 9 am to 1 pm GMT window overlaps with a normal Indian working day.</li>
                        <li><strong className="text-foreground">US East Coast:</strong> 3–5 hours of live overlap in your morning. For example, 8–11 am Eastern is 6:30–9:30 pm in India during US standard time. Our engineers shift their day to cover it.</li>
                        <li><strong className="text-foreground">US West Coast:</strong> a shorter live window, agreed before the engagement starts and usually early morning Pacific time, backed by strong async habits.</li>
                        <li><strong className="text-foreground">Every engagement:</strong> a written end-of-day update, decisions recorded in your tickets rather than lost in calls, and a weekly demo.</li>
                    </ul>
                </div>

                {/* Security */}
                <div>
                    <h2 className={`${h2} mb-6`}>
                        Security, IP and NDA
                    </h2>
                    <ul className="space-y-4 text-foreground-secondary leading-relaxed list-disc pl-5">
                        <li><strong className="text-foreground">NDA before the brief.</strong> We sign your NDA, or ours, before you share product details.</li>
                        <li><strong className="text-foreground">Full IP assignment.</strong> The contract assigns all code, designs and documentation to you. Code goes into your repositories from the first commit.</li>
                        <li><strong className="text-foreground">Your accounts, your controls.</strong> Engineers work through accounts you own, with least-privilege access and secrets kept in your vault. Access is revoked the day an engagement ends.</li>
                        <li><strong className="text-foreground">Data stays where you put it.</strong> Your data stays in your cloud, is never used to train public models, and can be processed by self-hosted models when privacy requires it. We sign data processing terms where you need them.</li>
                    </ul>
                    <p className="mt-6"><Link href="/security-and-contracts" className="font-semibold text-accent hover:underline">Read our full contracts and security page</Link></p>
                </div>
                </div>

                {/* Why Brynex */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-6`}>
                        Why companies in the USA &amp; Europe hire through Brynex Labs
                    </h2>
                    <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 text-foreground-secondary leading-relaxed [&>li]:border-t [&>li]:border-border [&>li]:pt-5">
                        <li><strong className="text-foreground">Senior engineers only:</strong> 4+ years of average experience; the people you interview are the people who write your code.</li>
                        <li><strong className="text-foreground">Production AI experience:</strong> our developers have shipped real agents, RAG systems and LLM features. See our <Link href="/case-studies" className="text-accent hover:underline">case studies</Link>.</li>
                        <li><strong className="text-foreground">We run our own product:</strong> we build and operate <Link href="/products/clinizy-care" className="text-accent hover:underline">Clinizy Care</Link>, a multi-tenant SaaS, so our engineers know what production means after launch day.</li>
                        <li><strong className="text-foreground">Clear, published rates:</strong> from $3,000 a month full-time, or $25–$45 an hour for part-time work, with India-based delivery and the contracts and communication international teams expect.</li>
                        <li><strong className="text-foreground">No middlemen:</strong> direct access to your engineers with a senior point of contact, following our <Link href="/how-we-work" className="text-accent hover:underline">transparent delivery process</Link>.</li>
                    </ul>
                </div>

                {/* FAQs */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        Hiring AI developers: FAQs
                    </h2>
                    <FaqList faqs={faqs} />
                </div>

                {/* Final CTA */}
                <div className="night dark rounded-2xl px-6 py-14 sm:px-12 md:py-20">
                    <h2 className={`${h2} mb-4`}>
                        Ready to hire your AI developer?
                    </h2>
                    <p className="text-foreground-secondary text-lg max-w-2xl mb-8">
                        Tell us what you&apos;re building. We&apos;ll share matched senior profiles within 48 hours, with no commitment. Every hire is covered by our 2-week replacement guarantee.
                    </p>
                    <div className="flex ">
                        <StartProjectButton source="Hire AI developers footer" label="Book a free consultation" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
