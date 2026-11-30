import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import { DEFAULT_OG, twitterCard } from '@/lib/seo';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import StartProjectButton from '@/components/StartProjectButton';

const TITLE = 'Hire AI Developers in India | Senior Engineers from $25/hr';
const DESCRIPTION =
    'Hire senior AI developers from India for US, UK and global teams: LangChain, RAG and LLM engineers from $25/hr, start in 72 hours, 2-week replacement guarantee.';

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
    { title: '3–5 hours overlap', detail: 'Daily live overlap with US Eastern or UK working hours.' },
];

const skills = [
    { title: 'AI Agent Development', description: 'Autonomous, tool-using agents built with LangChain, LangGraph and CrewAI that plan, reason and execute multi-step workflows in production.' },
    { title: 'RAG & LLM Integration', description: 'Retrieval-Augmented Generation pipelines over your business data using Pinecone, Qdrant and pgvector, with grounded answers and source citations.' },
    { title: 'Custom LLM Applications', description: 'Chat assistants, copilots, document intelligence and AI features built directly into your existing SaaS or enterprise product.' },
    { title: 'Model Fine-Tuning & Self-Hosting', description: 'Fine-tuned and self-hosted open-source models (Llama, Mistral) with vLLM and Ollama for privacy-sensitive and cost-sensitive workloads.' },
    { title: 'AI Evaluation & Guardrails', description: 'Eval suites, output validation, observability with LangSmith, and guardrails that keep agents accurate, safe and on-brand.' },
    { title: 'Full-Stack Product Engineering', description: 'Our AI developers are product engineers first: Python, FastAPI, Next.js and cloud infrastructure, so AI features ship as part of real software.' },
];

const hiringSteps = [
    { when: 'Day 1', title: 'Brief call', description: 'A 30-minute call with a senior engineer, not a recruiter. We cover your product, stack, the AI problem you want solved, your time zone and how you like to work. NDA first if you want one.' },
    { when: 'Days 2–3', title: 'Matched profiles', description: 'Within 48 hours you get one or two matched engineers with the projects, stacks and AI systems they have actually worked on. No CV padding, no bench of strangers.' },
    { when: 'Days 3–5', title: 'You interview', description: 'A technical conversation, a walk through your codebase, or a short pairing session. You pick the engineer. The person you interview is the person who writes your code.' },
    { when: 'Week 1', title: 'Contract, access and first commit', description: 'NDA and IP assignment signed, access granted through your own GitHub, Slack and ticketing tools, local environment running. Most engineers push a first small fix this week.' },
    { when: 'Week 2', title: 'First feature and the fit check', description: 'A first meaningful piece of work ships to review. At the end of week two we check in: if the fit is wrong, the replacement guarantee applies at no cost to you.' },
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
    { title: 'Dedicated AI Developer', description: 'A senior AI engineer working only on your product, inside your team, tools and standups. Best for an ongoing roadmap. Delivered under our AI engineering services.', detail: 'From $3,000/month (international teams)' },
    { title: 'Dedicated AI Team', description: 'A small pod (AI engineer, full-stack developer and tech lead) for end-to-end delivery of our agentic AI and software engineering services.', detail: 'Custom quote' },
    { title: 'Fixed-Scope AI Project', description: 'A clearly scoped agent, RAG pipeline or AI feature delivered at a fixed price with milestones through our Agentic AI & Intelligent Automation service.', detail: 'From ₹49,999 + GST' },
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

const faqs = [
    { q: 'How quickly can we onboard an AI developer?', a: 'Typically within 48–72 hours of signing. We share matched profiles first, you interview them, and the engineer you choose starts straight away. Most push a first small commit in week one and ship a first feature in week two.' },
    { q: 'How much does it cost to hire AI developers from India?', a: 'For international teams, senior AI developers through Brynex Labs cost $25–$45 per hour, or from $3,000 per month for a dedicated engineer: 40–60% below comparable US agency rates, with the same tooling and code-quality standards. Indian companies usually hire us on INR fixed-scope projects instead, starting at ₹49,999 plus GST.' },
    { q: 'Do your AI developers overlap with US and UK working hours?', a: 'Yes. Every engagement includes 3–5 hours of daily overlap with US Eastern or UK working hours, plus written async updates and a single senior point of contact. For US Pacific teams, the live window is shorter and agreed up front, usually early morning Pacific time.' },
    { q: 'Who owns the code and IP?', a: 'You do, 100%. Every engagement includes an NDA and full intellectual property assignment in the contract, and code goes into your own repositories from day one. There is no licence fee and nothing for you to buy back at the end.' },
    { q: 'What if the developer is not a good fit?', a: 'Our 2-week replacement guarantee covers it. If an engineer is not working out in the first two weeks, we replace them at no cost, or you can exit the engagement.' },
    { q: 'Can we interview the developer before hiring?', a: 'Yes, always. You get matched profiles within 48 hours and interview the engineer yourself: a technical conversation, a walk through your codebase or a short pairing session. Nobody joins your team without your approval, and the engineer you approve is the one who does the work.' },
    { q: 'Should we hire a dedicated developer or start a fixed-scope project?', a: 'Hire a dedicated developer when you have an ongoing roadmap and want to set priorities every week. Choose a fixed-scope project when the deliverable is clear, such as one agent, a RAG system or a specific feature, and you want a fixed price. Many clients start with a fixed-scope pilot and move to a dedicated engineer afterwards.' },
    { q: 'How do you keep our code and data secure?', a: 'We sign your NDA and data processing terms before access. Engineers work through accounts you control, with least-privilege permissions, and access is revoked the day an engagement ends. Code and data stay in your repositories and cloud. Your data is never used to train public models, and we can work with self-hosted models where privacy demands it.' },
    { q: 'Will the developer work inside our existing team and tools?', a: 'Yes. A dedicated engineer joins your Slack or Teams, your GitHub or GitLab, your Jira or Linear, and your standups during the overlap window. They follow your code review and release process. Behind them, a senior Brynex point of contact handles quality, continuity and anything that needs escalating.' },
    { q: 'How many AI developers can we hire?', a: 'Usually one to three engineers per client. Brynex Labs is a studio of 5+ senior engineers, and we would rather say that plainly than promise a team of twenty we cannot staff. If you need a large team quickly, a bigger vendor is a better fit; if you want a few senior people who ship, we are.' },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            "name": "Hire AI Developers",
            "serviceType": "Dedicated-engineer engagement for Agentic AI & Intelligent Automation and AI-Native Software Engineering",
            "description": "Hire the senior AI engineers behind Brynex Labs' agentic AI and AI-native software engineering services, skilled in LangChain, LangGraph, RAG and LLM integration. Serving the USA, UK, Australia and India.",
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

const h2 = 'text-3xl md:text-4xl font-bold text-foreground tracking-tight';

export default function HireAIDevelopersPage() {
    return (
        <div className="relative isolate pt-24 md:pt-28 pb-16">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SectionWrapper animate={false} className="!pt-0">
                {/* Hero: pitch on the left, the quotable quick answer on the right */}
                <div className="mb-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-accent/40 bg-accent/10 text-accent text-sm font-bold">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        2-week replacement guarantee
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
                        Hire AI Developers Who Ship to <span className="text-accent">Production</span>
                    </h1>
                    <p className="text-xl text-foreground-secondary leading-relaxed mb-8">
                        Hire the same senior engineers behind our <Link href="/services/ai-agents-automation" className="text-accent hover:underline">Agentic AI &amp; Intelligent Automation</Link> and <Link href="/services/ai-native-software-engineering" className="text-accent hover:underline">AI-Native Software Engineering</Link> services, as a dedicated developer or a small team. Start within 72 hours at 40–60% below US agency rates, with full IP ownership and US and UK time-zone overlap.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <StartProjectButton source="Hire AI developers hero" label="Get Matched with AI Developers" />
                        <Link href="/services/ai-agents-automation" className="inline-flex items-center px-8 py-4 rounded-full border border-border text-foreground font-bold hover:border-accent transition-colors">
                            Explore AI Agent Development
                        </Link>
                    </div>
                
                    </div>
                    <section aria-labelledby="hire-quick-answer" className="lg:col-span-5">
                        <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                            <h2 id="hire-quick-answer" className="text-sm font-semibold text-accent">Quick answer</h2>
                            <p className="mt-3 leading-relaxed text-foreground">
                                Brynex Labs is an India-based AI and SaaS product studio where you can hire senior AI developers for LangChain, LangGraph, RAG and LLM work. For international teams, a dedicated engineer costs from $3,000 a month ($25–$45 an hour) and can start within 72 hours, with 3–5 hours of daily overlap with US Eastern or UK hours. Indian companies can hire us on fixed-scope projects from ₹49,999 plus GST. Every engagement includes an NDA, full IP assignment and a 2-week replacement guarantee.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                    {trustBadges.map((badge) => (
                        <div key={badge.title} className="p-5 bg-background-card border border-border rounded-xl">
                            <div className="font-bold text-foreground mb-1">{badge.title}</div>
                            <p className="text-foreground-secondary text-sm leading-relaxed">{badge.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Skills */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        What Our AI Developers <span className="text-accent">Do Best</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skill) => (
                            <div key={skill.title} className="p-6 bg-background-secondary border border-border rounded-xl hover:border-accent/40 transition-colors">
                                <h3 className="font-bold text-lg text-foreground mb-3">{skill.title}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{skill.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How hiring works */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        How Hiring Works: From Brief to <span className="text-accent">First Commit</span>
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-10">
                        Most teams go from first call to an engineer committing code in about a week. Here is what happens, step by step.
                    </p>
                    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {hiringSteps.map((step, i) => (
                            <li key={step.title} className="p-6 bg-background-card border border-border rounded-xl">
                                <div className="text-accent text-sm font-bold uppercase tracking-[0.15em] mb-2">
                                    {i + 1}. {step.when}
                                </div>
                                <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Toolkit */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        A Senior Brynex AI Engineer&apos;s <span className="text-accent">Toolkit</span>
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-10">
                        Senior means knowing when not to use a tool. Our engineers pick from a standard kit, explain each choice in writing, and default to the simplest thing that meets your accuracy, privacy and cost targets.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {toolkit.map((group) => (
                            <div key={group.area} className="p-6 bg-background-secondary border border-border rounded-xl">
                                <h3 className="font-bold text-lg text-foreground mb-2">{group.area}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed">{group.items}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Engagement models */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        Flexible Ways to <span className="text-accent">Engage</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {engagementModels.map((model) => (
                            <div key={model.title} className="p-8 bg-background-card border border-border rounded-2xl flex flex-col">
                                <h3 className="font-bold text-xl text-foreground mb-3">{model.title}</h3>
                                <p className="text-foreground-secondary text-sm leading-relaxed mb-6 flex-1">{model.description}</p>
                                <span className="text-accent font-bold">{model.detail}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparison */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-4`}>
                        Dedicated Engineer vs Fixed Project vs Freelancer vs <span className="text-accent">In-House</span>
                    </h2>
                    <p className="text-foreground-secondary text-lg leading-relaxed max-w-3xl mb-8">
                        An honest comparison. Each option is the right answer for someone, and we will tell you if a freelancer or an in-house hire suits you better.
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
                        How Much Does It Cost to Hire an AI Developer from <span className="text-accent">India</span>?
                    </h2>
                    <p className="text-foreground-secondary leading-relaxed mb-6">
                        For international teams, a senior Brynex AI developer costs <strong className="text-foreground">$25–$45 per hour</strong>, or <strong className="text-foreground">from $3,000 per month</strong> for a dedicated engineer working only on your product. That is 40–60% below comparable US agency rates for the same tooling, code-review standards and production experience. We quote these in USD because this engagement is built for US, UK and other international teams.
                    </p>
                    </div>
                    <div className="lg:col-span-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="p-6 bg-background-card border border-accent/40 rounded-xl">
                            <div className="text-xs font-bold uppercase tracking-[0.15em] text-accent mb-2">For international teams</div>
                            <div className="text-2xl font-bold text-foreground mb-1">$25–$45/hr</div>
                            <p className="text-foreground-secondary text-sm">Dedicated engineer from $3,000/month. The rate depends on seniority, hours and the AI depth your work needs.</p>
                        </div>
                        <div className="p-6 bg-background-card border border-border rounded-xl">
                            <div className="text-xs font-bold uppercase tracking-[0.15em] text-foreground-secondary mb-2">For Indian companies</div>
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
                        Time-Zone Overlap with the <span className="text-accent">US and UK</span>
                    </h2>
                    <p className="text-foreground-secondary leading-relaxed mb-6">
                        India Standard Time is 5 hours 30 minutes ahead of GMT and 10 hours 30 minutes ahead of US Eastern Standard Time. That gap works in your favour if you plan for it: your engineer builds while you sleep, and you overlap for standups, reviews and decisions.
                    </p>
                    <ul className="space-y-4 text-foreground-secondary leading-relaxed list-disc pl-5">
                        <li><strong className="text-foreground">UK and Europe:</strong> UK mornings fall in the Indian afternoon, so a 9 am to 1 pm GMT window overlaps with a normal Indian working day.</li>
                        <li><strong className="text-foreground">US East Coast:</strong> 3–5 hours of live overlap in your morning. For example, 8–11 am Eastern is 6:30–9:30 pm in India during US standard time; our engineers shift their day to cover it.</li>
                        <li><strong className="text-foreground">US West Coast:</strong> a shorter live window, agreed before the engagement starts and usually early morning Pacific time, backed by strong async habits.</li>
                        <li><strong className="text-foreground">Every engagement:</strong> a written end-of-day update, decisions recorded in your tickets rather than lost in calls, and a weekly demo.</li>
                    </ul>
                </div>

                {/* Security */}
                <div>
                    <h2 className={`${h2} mb-6`}>
                        Security, IP and <span className="text-accent">NDA</span>
                    </h2>
                    <ul className="space-y-4 text-foreground-secondary leading-relaxed list-disc pl-5">
                        <li><strong className="text-foreground">NDA before the brief.</strong> We sign your NDA, or ours, before you share product details.</li>
                        <li><strong className="text-foreground">Full IP assignment.</strong> The contract assigns all code, designs and documentation to you. Code goes into your repositories from the first commit.</li>
                        <li><strong className="text-foreground">Your accounts, your controls.</strong> Engineers work through accounts you own, with least-privilege access and secrets kept in your vault. Access is revoked the day an engagement ends.</li>
                        <li><strong className="text-foreground">Data stays where you put it.</strong> Your data stays in your cloud, is never used to train public models, and can be processed by self-hosted models when privacy requires it. We sign data processing terms where you need them.</li>
                    </ul>
                </div>
                </div>

                {/* Why Brynex */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-6`}>
                        Why Companies in the USA &amp; Europe Hire Through <span className="text-accent">Brynex Labs</span>
                    </h2>
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 text-foreground-secondary leading-relaxed [&>li]:rounded-2xl [&>li]:border [&>li]:border-border [&>li]:bg-background-card [&>li]:p-6">
                        <li><strong className="text-foreground">Senior engineers only:</strong> 4+ years of average experience; the people you interview are the people who write your code.</li>
                        <li><strong className="text-foreground">Production AI experience:</strong> our developers have shipped real agents, RAG systems and LLM features, not just demos. See our <Link href="/case-studies" className="text-accent hover:underline">case studies</Link>.</li>
                        <li><strong className="text-foreground">We run our own product:</strong> we build and operate <Link href="/products/clinizy-care" className="text-accent hover:underline">Clinizy Care</Link>, a multi-tenant SaaS, so our engineers know what production means after launch day.</li>
                        <li><strong className="text-foreground">40–60% cost advantage:</strong> India-based delivery with US-grade engineering standards, contracts and communication.</li>
                        <li><strong className="text-foreground">Zero middlemen:</strong> direct access to your engineers with a senior point of contact, following our <Link href="/how-we-work" className="text-accent hover:underline">transparent delivery process</Link>.</li>
                    </ul>
                </div>

                {/* FAQs */}
                <div className="mb-20">
                    <h2 className={`${h2} mb-10`}>
                        Hiring AI Developers: <span className="text-accent">FAQs</span>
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
                    <h2 className={`${h2} mb-4`}>
                        Ready to hire your AI developer?
                    </h2>
                    <p className="text-foreground-secondary text-lg max-w-2xl mx-auto mb-8">
                        Tell us what you&apos;re building and we&apos;ll share matched senior profiles within 48 hours, with no commitment. Every hire is covered by our 2-week replacement guarantee.
                    </p>
                    <div className="flex justify-center">
                        <StartProjectButton source="Hire AI developers footer" label="Book a Free Consultation" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
