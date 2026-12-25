import { EXTRA_SERVICES } from './service-pages';
import { sectionsWithCustom } from './service-pages/section-order';
import type { ServiceDetail } from './service-types';

export * from './service-types';

/*
 * The service page renders `marketIN.seo` and `marketIN.faqs` when present, so
 * each core service shares one SEO object and one FAQ list between the base
 * fields and marketIN. Edit the constant, and both stay identical.
 */

type Faq = { question: string; answer: string };
type Seo = { title: string; metaDescription: string };

// ── AI agent development ────────────────────────────────────────────────────

const AGENT_SEO: Seo = {
    title: 'AI Agent Development Company in India | Pilots from ₹49,999',
    metaDescription:
        'AI agent development company in India: AI agents and workflow automation services with evals and guardrails. Pilots from ₹49,999, live in 2–4 weeks.',
};

const AGENT_FAQS: Faq[] = [
    {
        question: 'How much does AI agent development cost in India?',
        answer:
            'At Brynex Labs, an AI agent pilot that automates one workflow starts at ₹49,999 and a production agent system with integrations starts at ₹1,49,999. Multi-department or self-hosted work is quoted on scope. GST (18%) is extra, and model, hosting and monitoring usage is billed at cost. The price moves mainly with the number of integrations, the state of your data and how much the agent may do without human review.',
    },
    {
        question: 'How long does it take to build an AI agent?',
        answer:
            'A pilot on one workflow goes live in 2–4 weeks. A production system with several integrations, multi-step logic and monitoring takes 6–10 weeks. You see a working demo every week from the first sprint. Slow system access, messy data or a missing process owner usually cause delays. We size those risks on the first call and write a realistic date into your quote.',
    },
    {
        question: 'What does your AI agent development process look like?',
        answer:
            'Our process has six steps. A free call scores your workflow and ends in a fixed quote. A week maps the process and collects 50–200 real cases as a test set. We connect data and tools with narrow permissions, then build the agent with weekly demos. We test it against the eval set, including prompt-injection attempts. Launch is staged, starting in draft or shadow mode, with tracing and cost dashboards from day one.',
    },
    {
        question: 'What is the difference between an AI agent, a chatbot and workflow automation?',
        answer:
            'Workflow automation follows fixed rules, a chatbot answers questions, and an AI agent finishes tasks. Automation in n8n, Zapier or plain code means "when X happens, do Y". An agent reads messy input, decides which steps to take, calls your systems through tools and escalates when unsure. Agents cost more to build and run, so we use them only where cases are too varied for a fixed workflow.',
    },
    {
        question: 'Is Brynex Labs an AI automation agency?',
        answer:
            'Yes, in the sense most buyers mean. We provide workflow automation services: we map a process, automate the fixed-rule steps in n8n or plain code, and add an AI agent only where the inputs are too messy for rules. Where we differ from many AI automation agencies is the output. You get production code with tests, an eval set and monitoring, in your own repository.',
    },
    {
        question: 'Which LLMs and frameworks do you use, and how do you choose?',
        answer:
            'We are model-agnostic. We pick GPT, Claude, Gemini or an open-source model for each step by testing on your eval set for accuracy, speed and cost. We often mix them: a small model to classify, a larger one to reason. Orchestration is usually LangGraph or plain Python with FastAPI. Retrieval uses pgvector, Qdrant or Pinecone. Self-hosted models on vLLM or Ollama suit data that cannot leave your cloud.',
    },
    {
        question: 'What does an AI agent cost to run each month?',
        answer:
            'Run cost has three parts: model calls per task, hosting and monitoring. During the pilot we measure cost per task on your real volumes and give you a monthly estimate in rupees before you commit to production. Routing simple steps to smaller models, caching repeated context and trimming prompts keep it down. If the numbers do not beat the staff time saved, we tell you before you build further.',
    },
    {
        question: 'How do you keep an AI agent accurate and stop it doing something wrong?',
        answer:
            'We use three layers of control. First, every agent is tested against an eval set of real cases before launch and after each change. Second, each action runs through a narrow tool with input checks, so the agent can only do what you approved. Actions that move money, change records or contact customers can require a person to approve them. Third, tracing records every step in production, and low-confidence cases go to your team.',
    },
    {
        question: 'Is our data safe, and do you support DPDP Act obligations?',
        answer:
            'Yes. We sign an NDA before seeing data, deploy in your cloud account where possible and send models only the fields a step needs. Personal data stays out of logs. Major API providers do not train on API inputs by default, and we confirm current terms for your use. Where data must stay in India, we use Indian cloud regions or self-hosted models. Builds support DPDP needs such as purpose limits, access control, audit logs and deletion.',
    },
    {
        question: 'Which systems can your AI agents integrate with?',
        answer:
            'Our agents integrate with anything that has an API or a database we can safely reach. That includes CRMs such as HubSpot, Zoho or Salesforce, helpdesks like Freshdesk and Zendesk, email, Slack, WhatsApp Business, Google Workspace, ERPs and your own backend. Each integration becomes a narrow, typed tool. We usually start read-only, then add write actions once the eval set shows the agent gets them right. MCP is an option where your tools support it.',
    },
    {
        question: 'Who owns the code, prompts and data?',
        answer:
            'You do. The contract assigns all IP to you, and the code, prompts, eval sets, tool definitions and configuration live in your repository and cloud accounts from the first commit. Your data is never reused for other clients or used to train models. If you bring the work in-house or change vendors, you keep everything needed to run and extend the agent.',
    },
    {
        question: 'What support do you provide after an AI agent goes live?',
        answer:
            'Pilots include 30 days of support and production systems include 90 days. In that time we watch traces, review escalated and failed cases, fix tool and prompt issues, and re-run the eval set after every change. Models and APIs change often, so many clients keep monthly support afterwards. A documented handover to your own engineers works just as well.',
    },
    {
        question: 'How do I choose an AI agent development company in India?',
        answer:
            'Ask five questions. Can they show an agent they built running in production? How do they measure accuracy before launch? What can the agent do without a human, and how is that limited? Who owns the code and prompts? Is the price fixed? A good vendor will also tell you when simple automation is the better answer. Our answers to all five are on this page.',
    },
    {
        question: 'Is it cheaper to build AI agents in India than in the US?',
        answer:
            'Usually, yes. Many US and global agencies publish agent proof-of-concept prices in the tens of thousands of dollars; our pilot starts at ₹49,999 plus GST. The difference comes from salary levels in India. You still get an eval set, guardrails, your own repository and full IP. US and UK clients get 3–5 hours of daily overlap, written updates and a live demo every week.',
    },
];

// ── Custom software development ─────────────────────────────────────────────

const SOFTWARE_SEO: Seo = {
    title: 'Custom Software Development Company in India | From ₹99,999',
    metaDescription:
        'Custom software development company in India: internal tools, portals, ERP and CRM, web and mobile apps, modernisation. Fixed quotes from ₹99,999.',
};

const SOFTWARE_FAQS: Faq[] = [
    {
        question: 'How much does custom software development cost in India?',
        answer:
            'At Brynex Labs, a production-ready MVP starts at ₹99,999 and a multi-tenant SaaS platform with subscription billing starts at ₹2,49,999. Enterprise systems and modernisation are quoted on scope. GST (18%) is extra, and hosting and third-party services are billed at cost. Integrations, user roles, mobile apps and compliance work move the price most. After a free call you get a fixed written quote within 72 hours.',
    },
    {
        question: 'How long does a custom software project take?',
        answer:
            'An MVP with one core user journey takes 6–10 weeks. A SaaS platform with multi-tenancy, billing and an admin panel takes 3–5 months. Enterprise builds and modernisation run longer and ship in phases, so something useful goes live every few weeks. You see a demo on a live staging URL every week, and the realistic launch date is written into the quote.',
    },
    {
        question: 'What is your software development process?',
        answer:
            'Our process starts with a free 30-minute call and a fixed quote within 72 hours. Week one is discovery: user journeys, data model, architecture and a signed scope. Week two is design, with a clickable prototype. Build sprints follow, with a weekly demo on staging. A hardening phase adds tests, a security pass and the production deploy. Then come 30 or 90 days of support, depending on the package.',
    },
    {
        question: 'Which tech stack do you use, and why?',
        answer:
            'Our default is TypeScript with Next.js and Node.js on PostgreSQL, deployed to AWS, Google Cloud, Azure or Vercel. Mobile apps use React Native or Flutter, and Python handles AI work where needed. It is a mainstream choice on purpose: easy to hire for in India and abroad, well supported, and able to scale well past launch. If your product needs something else, we explain the trade-off in writing.',
    },
    {
        question: 'What does "AI-native" software engineering mean?',
        answer:
            '"AI-native" means two things. First, our engineers use AI coding tools for boilerplate, tests and reviews, with a senior engineer accountable for every line, which keeps delivery fast. Second, we design your data model and APIs so AI features such as search, summaries or agents can be added cleanly later. We do not add AI where ordinary code does the job better.',
    },
    {
        question: 'Who owns the source code and IP?',
        answer:
            'You do, 100%. We sign an NDA before you share details, the contract assigns all IP to you, and the code lives in your own GitHub or GitLab repository from the first commit. On final payment you hold everything: source code, designs, cloud accounts and documentation. There are no licence fees and no lock-in, so you can move the product to your own team at any time.',
    },
    {
        question: 'Is our data secure, and can you build for the DPDP Act?',
        answer:
            'Yes. Every build gets encryption in transit, role-based access, backups, error tracking and secrets kept out of the code. For Indian products we can host in AWS Mumbai (ap-south-1), the region Clinizy Care runs in, so personal data stays in India. Where you handle sensitive data, we add audit logs and consent, export and deletion flows in line with the DPDP Act. Your lawyer confirms the legal position.',
    },
    {
        question: 'Do you provide support and maintenance after launch?',
        answer:
            'Yes. Launch MVPs include 30 days of support and SaaS platforms include 90 days, covering bugs, small fixes and monitoring. After that you can keep us for ongoing development and maintenance, quoted the same fixed-scope way. Or take the product in-house with a proper handover: documentation, architecture notes and a walkthrough for your engineers.',
    },
    {
        question: 'Can you modernise or take over an existing application?',
        answer:
            'Yes. We start with a code and infrastructure audit and give you a written recommendation: fix and extend, or replace in phases. For replacement we use the strangler pattern, building new modules beside the old system and moving users over one piece at a time, so there is no risky big-bang cutover. We add tests and CI before we add features.',
    },
    {
        question: 'Do you build mobile apps as well as web apps?',
        answer:
            'Yes. We build cross-platform mobile apps in React Native, or Flutter where it suits the project, sharing one backend with your web app. That covers OTP login, push notifications, deep links, payments and app store submission. If your users mainly work at a desk, we may suggest a responsive web app first, which is cheaper to build and quicker to update.',
    },
    {
        question: 'How do I choose a custom software development company in India?',
        answer:
            'Check five things. Will the engineers on the sales call build your product? Do they publish prices or give a fixed quote? Will the code sit in your repository from day one? Can they show software they still run in production? What happens after launch? Ask for a sample scope document too: a vague scope is the most common reason projects go over budget.',
    },
    {
        question: 'How much cheaper is software development in India than in the US?',
        answer:
            'Often a lot cheaper, because engineering salaries in India are lower. Our MVPs start at ₹99,999 and SaaS platforms at ₹2,49,999, plus GST. The saving should not come from cutting corners, so insist on senior engineers, tests, CI, documentation and full IP assignment, which we include as standard. US and UK clients get 3–5 hours of daily overlap, weekly demos and written updates.',
    },
    {
        question: 'What are your payment terms?',
        answer:
            'We bill by milestone. A first payment books the team, and the rest is tied to delivered work such as the approved prototype, the beta on staging and the production launch. Indian companies get a GST invoice and can pay by bank transfer or UPI. The exact milestone split is written into your proposal before any work starts.',
    },
];

// ── SaaS SEO ────────────────────────────────────────────────────────────────

const SAAS_SEO_SEO: Seo = {
    title: 'SaaS SEO Agency in India | B2B SaaS SEO from ₹50K/month',
    metaDescription:
        'SaaS SEO agency in India for B2B software teams: buyer-intent pages, technical SEO and AI-search optimisation tied to demos. Retainers from ₹50,000 a month.',
};

const SAAS_SEO_FAQS: Faq[] = [
    {
        question: 'How much does SaaS SEO cost in India?',
        answer:
            'Brynex Labs SaaS SEO retainers start at ₹50,000 per month, GST extra. Scope depends on your stage: how many pages ship each month, how much technical work your site needs, and whether programmatic templates or conversion work are included. Some Indian SaaS SEO agencies publish retainers starting at ₹1.5 lakh a month. Whatever the scope, we tie deliverables to sign-ups and demo requests, not traffic alone.',
    },
    {
        question: 'How long does SaaS SEO take to show results?',
        answer:
            'Technical fixes and improvements to pages that already rank can move within weeks. New bottom-of-funnel pages typically gain traction in about three months, and pipeline growth compounds over six to twelve months. Timing depends on your domain\'s authority and how crowded your category is. Anyone promising page-one rankings in 30 days is guessing.',
    },
    {
        question: 'What happens in the first 90 days?',
        answer:
            'Weeks one and two: an audit of Search Console, analytics, crawling and indexing, plus a look at which pages already bring sign-ups. Weeks two and three: a keyword map built from your ICP and a written 90-day plan. Month one: technical fixes and conversion tracking. Months two and three: the first comparison, alternative and use-case pages go live, each with a clear call to action.',
    },
    {
        question: 'How is SaaS SEO different from regular SEO?',
        answer:
            'SaaS buyers research for weeks, compare tools and often start a trial before talking to sales. So SaaS SEO targets searches like "X alternative", "X vs Y", "best tool for a job" and integration queries, and builds pages that explain your product plainly. Success is measured in trials, demos and pipeline. It also deals with app subdomains, JavaScript rendering and docs sites.',
    },
    {
        question: 'Do you optimise for AI search like ChatGPT, Perplexity and Google AI Overviews?',
        answer:
            'Yes. AI assistants tend to quote pages that answer a question directly, state facts plainly and match what the rest of the web says. We write answer-first sections, add structured data, keep product facts and pricing in crawlable text, and publish llms.txt where it helps. Google Search does not use llms.txt, so we treat it as a small extra. We run the same setup on clinizy.in.',
    },
    {
        question: 'Do you use AI to write content?',
        answer:
            'We use AI for research, outlines and first drafts of structured pages. Then a person who understands your product rewrites, fact-checks and adds what only you know: screenshots, real workflows, pricing and opinions. Google cares whether content is helpful, not how it was typed. Thin, mass-produced articles are a risk we avoid, and we will not publish a hundred generic posts a month.',
    },
    {
        question: 'Is programmatic SEO safe for a SaaS site?',
        answer:
            'It is safe when every page has real, distinct value, such as an integration page with actual setup steps or a template page with a usable template. It is risky when pages only swap a keyword. We build templates from data you genuinely have, launch a small batch first, check that Google indexes and ranks them, and only then scale. Sometimes the right answer is not to do it at all.',
    },
    {
        question: 'What access do you need, and how do you handle our data?',
        answer:
            'Usually view access to Google Search Console and GA4, your CMS or code repository for fixes, and summary reports from your CRM for pipeline tracking. We work under an NDA, prefer read-only roles, and do not export customer personal data; reporting uses aggregated numbers. Tracking respects user consent, which supports your DPDP Act obligations. You can revoke our access at any time.',
    },
    {
        question: 'Who owns the content and pages you create?',
        answer:
            'You do. Every article, landing page, template, keyword map and report is yours, published on your domain and stored in your accounts. Code changes go into your repository. If you end the retainer, you keep everything, including the research and dashboards, and nothing is taken down. There is no licence fee and nothing that depends on us to keep working.',
    },
    {
        question: 'How do you report results?',
        answer:
            'A monthly report and call covering what shipped, what moved and what comes next. The headline numbers are sign-ups, demo requests and pipeline from organic search, tracked through GA4 events and your CRM, followed by rankings and traffic for the pages that matter. We also show what is not working, such as pages that rank but do not convert, and what we will change.',
    },
    {
        question: 'How do I choose a SaaS SEO agency in India?',
        answer:
            'Ask to see SaaS pages they have built and what those pages were for. Check whether the plan starts from your ICP or from a keyword tool, who fixes technical issues, how they measure pipeline, and whether price and scope are written down. Be wary of ranking guarantees and of plans that are mostly blog posts. We run SEO for our own SaaS, Clinizy Care, and can walk you through it.',
    },
    {
        question: 'Is a SaaS SEO agency in India cheaper than one in the US or UK?',
        answer:
            'Usually, because salaries in India are lower, and our retainer starts at ₹50,000 a month. Compare the scope as well as the price: how many pages ship each month, who writes them, whether technical fixes are included and how results are reported. We work with SaaS teams in India and abroad, write in clear international English, and can target buyers searching in the US, the UK or India.',
    },
    {
        question: 'Do you guarantee rankings?',
        answer:
            'No, and be careful of anyone who does. Rankings depend on competitors, algorithm updates and your domain\'s history, which no agency controls. What we commit to is the work: an agreed scope each month, technical fixes shipped, pages published and honest reporting on sign-ups and demos. If something is not working after a fair test, we change the plan and explain why.',
    },
];

const coreServices: ServiceDetail[] = [
    {
        slug: 'ai-agents-automation',
        title: 'AI agent development company in India: agents that finish real work',
        shortTitle: 'AI Agent Development',
        description: 'AI agent development and AI workflow automation services from Brynex Labs. We build agents that reason, use tools and finish multi-step tasks on your own business data, with LangChain, LangGraph and RAG. Pilots start at ₹49,999 and go live in 2–4 weeks; production systems start at ₹1,49,999.',
        cardDescription: 'AI agents that reason, use tools and run whole workflows on your own data, with evals and guardrails built in.',
        badge: 'AI Agent Development',
        answerSummary: 'Brynex Labs is an AI agent development company in India building production AI agents for businesses in India, the USA and the UK. Our tool-using agents resolve tickets, process documents and run back-office workflows on your own data, with evaluations and guardrails built in. We also do the work an AI automation agency is hired for: workflow automation services in n8n or plain code, with AI only on the steps that need judgement. A single-workflow pilot starts at ₹49,999 (GST extra) and goes live in 2–4 weeks. Production agent systems start at ₹1,49,999 and take 6–10 weeks.',
        relatedLinks: [
            { label: 'Hire AI developers', href: '/hire-ai-developers', description: 'A dedicated senior AI engineer on your team, instead of a fixed-scope project.' },
            { label: 'AI integration services', href: '/services/ai-integration-services', description: 'Add one AI feature to the CRM, ERP or helpdesk you already run.' },
            { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development', description: 'AI agents and chatbots on your own WhatsApp number.' },
            { label: 'RAG development', href: '/services/rag-development', description: 'Grounded answers over your documents and databases.' },
            { label: 'AI chatbot development', href: '/services/ai-chatbot-development', description: 'Website and in-app chatbots that hand off to people.' },
            { label: 'AI consulting', href: '/services/ai-consulting', description: 'Not sure which workflow to automate first? Start with a scored shortlist.' },
            { label: 'How much do AI agents cost?', href: '/blog/how-much-do-ai-agents-cost-2026', description: 'Build tiers, monthly run costs and a worked ROI example.' },
            { label: 'AI agent guardrails & evals', href: '/blog/ai-agent-guardrails-evals-production', description: 'How we keep agents accurate and safe in production.' },
            { label: 'Healthcare AI platform case study', href: '/case-studies/healthcare-ai-platform-agent-roadmap', description: 'Five products engineered, and the agent roadmap that comes next.' },
        ],
        hook: 'Automate the work that eats your team\'s week. Our AI agents use your tools and data to finish whole workflows in production, with every step tested and traced.',
        metrics: [
            { value: '₹49,999', label: 'Pilots from' },
            { value: '2–4 wks', label: 'To a live pilot' },
            { value: '100%', label: 'Code & IP ownership' },
            { value: '4+ yrs', label: 'Average engineer experience' },
        ],
        problemHeading: 'Why most AI agent projects stall',
        problemSummary: 'Result: AI stays a demo on someone\'s laptop, and you keep adding headcount instead of throughput.',
        processHeading: 'How we take an AI agent from idea to production',
        processSummary: 'This is the production path. A pilot runs the same steps on one workflow in 2–4 weeks. A production system with integrations takes 6–10 weeks.',
        subServices: {
            heading: 'Our AI agent development services',
            subheading: 'From one automated workflow to agents across departments. Every engagement starts with the smallest agent that can prove its value.',
            items: [
                {
                    title: 'Custom AI agent development',
                    intro: 'Agents built around one real workflow:',
                    points: [
                        'Tool-using agents that read, decide and act in your CRM, helpdesk or database',
                        'Human approval steps for refunds, record changes and anything sent to customers',
                        'Retries, fallbacks and escalation to a person when the agent is unsure',
                    ],
                },
                {
                    title: 'AI workflow automation services',
                    intro: 'The work an AI automation agency is hired for:',
                    points: [
                        'Document intake: invoices, forms and emails turned into structured records',
                        'n8n or plain-code workflows where fixed rules are enough, with AI only for the messy steps',
                        'Scheduled jobs, reminders and follow-ups that run without anyone pressing a button',
                    ],
                },
                {
                    title: 'RAG & knowledge agents',
                    intro: 'Answers from your own documents:',
                    points: [
                        'PDFs, wikis, tickets and shared drives parsed, chunked and indexed with metadata',
                        'Hybrid search with citations, and a refusal when the sources are silent',
                        'Permission filters, so people only get answers from files they can open',
                    ],
                },
                {
                    title: 'Support & WhatsApp agents',
                    intro: 'Agents that resolve, not deflect:',
                    points: [
                        'Order, booking and account lookups through your APIs',
                        'Website, WhatsApp Business, Slack or in-app, in English, Hindi or Hinglish',
                        'Handover to your team with the full conversation and a short summary',
                    ],
                },
                {
                    title: 'Multi-agent orchestration',
                    intro: 'Only when one agent is not enough:',
                    points: [
                        'Planner, worker and reviewer patterns in LangGraph or CrewAI',
                        'Shared state, memory and long-running tasks that survive restarts',
                        'A clear reason for every extra agent, because each one adds cost and failure points',
                    ],
                },
                {
                    title: 'Evaluation, guardrails & AgentOps',
                    intro: 'The part most agencies skip:',
                    points: [
                        'An eval set of real cases, run automatically before every release',
                        'Prompt-injection, personal-data and output checks on inputs and actions',
                        'Tracing, cost per task and feedback dashboards in LangSmith or your own stack',
                    ],
                },
            ],
        },
        whyUs: {
            heading: 'Why teams choose Brynex for AI agent development',
            items: [
                { title: 'We run AI in our own product', description: 'Clinizy Care, the hospital software we build and operate, runs 28 automations today. Its SayRx add-on, live now, turns a doctor’s Hindi, English or Hinglish dictation into a prescription draft. The doctor reviews it before anything is saved.' },
                { title: 'We say no to AI when it is wrong', description: 'For a healthcare AI platform company we engineered five products. Only one runs LLM agents today, because deterministic engines suited the rest better. Its roadmap adds agents in the order easiest to verify.' },
                { title: 'People stay in the loop', description: 'For RegorTalent we built three agents that screen resumes, match candidates on meaning and run first-round interviews. Every output shows its evidence, and recruiters make every decision.' },
                { title: 'Prices on the page', description: 'Pilots start at ₹49,999 and production systems at ₹1,49,999, with fixed scope and milestone billing. You should not need three sales calls to learn what an agent costs.' },
                { title: 'Senior engineers only', description: 'Senior engineers with 4+ years of average experience. The engineer who scores your use case builds, tests and supports your agent.' },
            ],
        },
        comparison: {
            heading: 'Brynex vs a typical AI agent agency',
            rows: [
                { typical: 'A demo on clean, hand-picked examples', ours: 'An eval set of your real cases, scored before launch' },
                { typical: 'An agent with admin access to everything', ours: 'Narrow tools, read-only first, approvals for risky actions' },
                { typical: 'The largest model for every step', ours: 'A model chosen per step, with cost per task tracked' },
                { typical: 'Locked into one vendor\'s platform', ours: 'Model-agnostic code in your own repository' },
                { typical: 'Open-ended hourly billing', ours: 'Fixed scope, milestone billing, published starting prices' },
                { typical: 'Handover, then silence', ours: '30–90 days of support with tracing and weekly reviews' },
            ],
        },
        pricing: {
            heading: 'AI agent development pricing',
            subheading: 'Fixed-scope, milestone-billed projects. You know the full cost before we write a line of code:',
            tiers: [
                {
                    name: 'Agent Pilot',
                    tagline: 'Prove the ROI on one workflow',
                    priceLabel: 'Starting at',
                    price: '₹49,999',
                    priceIN: '₹49,999',
                    period: '/project',
                    features: [
                        'One workflow automated end-to-end',
                        'RAG over one knowledge source',
                        'Evaluation suite & guardrails included',
                        'Live in 2–4 weeks',
                        '30 days of post-launch support',
                    ],
                    buttonText: 'Start with a pilot',
                },
                {
                    name: 'Production Agent System',
                    tagline: 'The full automation engine',
                    priceLabel: 'Starting at',
                    price: '₹1,49,999',
                    priceIN: '₹1,49,999',
                    period: '/project',
                    highlighted: true,
                    features: [
                        'Multi-step, tool-using agent workflows',
                        'API, database & CRM integrations',
                        'Multi-agent orchestration with LangGraph',
                        'Observability + cost monitoring dashboard',
                        'Live in 6–10 weeks · 90 days support',
                    ],
                    buttonText: 'Scope my agent system',
                },
                {
                    name: 'Enterprise AI Automation',
                    tagline: 'AI across departments, on your infrastructure',
                    priceLabel: 'Custom scope',
                    price: 'Custom',
                    features: [
                        'Multiple workflows & departments',
                        'Private VPC or self-hosted models',
                        'Fine-tuning on proprietary data',
                        'SLAs & dedicated senior team',
                        'Security review & compliance support',
                    ],
                    buttonText: 'Talk to an architect',
                },
            ],
            assurances: [
                'Free discovery call & ROI mapping',
                'NDA before we see your data',
                'Milestone billing: pay as we deliver',
                '100% code & IP ownership',
            ],
        },
        customSections: [
            {
                id: 'custom-india-integrations',
                layout: 'cards',
                heading: 'India integrations we can connect your AI agents to',
                subheading: 'What we can integrate, and what to know about each. These are things we can build. It is not a list of clients.',
                items: [
                    {
                        title: 'WhatsApp Business Platform',
                        description: 'Agents that answer and act on your own WhatsApp number through Meta\'s Cloud API, with approved templates for the messages you start. Our own product, Clinizy Care, uses the Cloud API directly.',
                    },
                    {
                        title: 'Razorpay and UPI',
                        description: 'Payment links, UPI QR codes and subscription status. A webhook confirms each payment before the agent marks anything as paid, and refunds stay behind a human approval step.',
                    },
                    {
                        title: 'Tally',
                        description: 'Tally runs on your own machine, so we place a small connector beside it and exchange XML over your network. Agents can read ledgers and vouchers, and prepare entries for an accountant to approve.',
                    },
                    {
                        title: 'Zoho',
                        description: 'Zoho CRM, Books and Desk through their REST APIs and OAuth. Accounts created in India sit on Zoho\'s India data centre, which has its own API domain, so we set the integration up for that from the start.',
                    },
                    {
                        title: 'Hindi, Hinglish and regional languages',
                        description: 'Agents tested on the language your customers and staff actually type. Hindi and Hinglish are our everyday case. Other Indian languages are tested one by one before we promise them.',
                    },
                    {
                        title: 'DPDP Act and India hosting',
                        description: 'Indian cloud regions or self-hosted models where data must stay in the country. Purpose limits, access control, audit logs and deletion are built into the agent\'s tools.',
                    },
                ],
            },
        ],
        theme: {
            sections: sectionsWithCustom([{ id: 'custom-india-integrations', after: 'subServices', background: 'default' }]),
        },
        marketIN: {
            seo: AGENT_SEO,
            hook: 'Automate the work that eats your team\'s week. We build production AI agents for startups, D2C brands and enterprises, on your own data, with a fixed scope and price.',
            pricingSubheading: 'Fixed scope and milestone billing. These are our India prices; outside India you get one fixed quote in USD. Model and hosting usage is billed at cost.',
            assurances: [
                'Free discovery call & ROI mapping',
                'GST invoice in India, USD invoice elsewhere',
                'Milestone billing: pay as we deliver',
                '100% code & IP ownership',
            ],
            ctaSubtitle: 'Book a free use-case mapping call. We will tell you which workflows are ready for an agent and which are not worth your money yet.',
            pricingNote: 'Prices for India · GST extra · projects outside India are quoted in USD',
            faqs: AGENT_FAQS,
        },
        targetAudience: {
            for: [
                'Operations teams handling hundreds of similar tickets, documents or requests a week',
                'Support teams answering the same questions daily who want an agent that resolves tickets as well as replying',
                'Businesses with knowledge spread across PDFs, tickets, wikis and shared drives',
                'SaaS companies adding agent features their customers will pay for',
                'Companies in India, the US and the UK that want senior AI engineers at India rates',
            ],
            notFor: [
                'The task happens a few times a month (a checklist or a small script is cheaper)',
                'You want an agent acting with no human review in a high-risk area from day one',
                'There is no data, system access or process owner for the agent to work with',
                'You want a generic chatbot live by Friday',
            ],
        },
        customCta: {
            title: 'Ready to put AI agents to work?',
            subtitle: 'Book a free use-case mapping call. We will tell you which workflows are ready for an agent and which are not.',
            buttonText: 'Map your AI use case for free',
            bullets: [
                'One workflow automated from start to finish',
                'Grounded answers on your own business data',
                'Evals, guardrails & cost monitoring included',
            ],
        },
        seo: AGENT_SEO,
        challenges: [
            'Pilots that impress in a demo, then fail on the messy 20% of real cases nobody tested',
            'Agents with broad access to email, CRM or databases, and no limit on what they can change',
            'No test set, so nobody knows if a prompt change made the agent better or worse',
            'Model bills that outgrow usage because every step calls the largest model',
            'Company knowledge locked in PDFs, tickets and wikis, so the agent answers from guesswork',
            'Chatbots that only reply, while people still update records and raise refunds by hand',
        ],
        solutions: [
            'A scored review of volume, rules, data and risk before any build, and a straight answer if n8n or plain code fits better',
            'Narrow, typed tools per action, read-only first, with human approval for anything that moves money or data',
            'An eval set of 50–200 real cases, run on every change, so you can see accuracy as a number',
            'Model routing: small models to classify and extract, larger ones only to reason, with cost per task tracked',
            'Retrieval with citations and permission filters, so answers come from your sources and show where',
            'Tracing on every run, so you see what the agent did, why and at what cost',
        ],
        techStack: [
            { name: 'LangChain', icon: 'LC' },
            { name: 'LangGraph', icon: 'LG' },
            { name: 'CrewAI', icon: 'Crew' },
            { name: 'AutoGen', icon: 'AG' },
            { name: 'LlamaIndex', icon: 'LI' },
            { name: 'OpenAI', icon: 'GPT' },
            { name: 'Anthropic Claude', icon: 'Cld' },
            { name: 'Google Gemini', icon: 'Gem' },
            { name: 'Hugging Face', icon: 'HF' },
            { name: 'Ollama', icon: 'OL' },
            { name: 'vLLM', icon: 'vLLM' },
            { name: 'Pinecone', icon: 'PC' },
            { name: 'Qdrant', icon: 'Qd' },
            { name: 'Weaviate', icon: 'Wv' },
            { name: 'ChromaDB', icon: 'Chr' },
            { name: 'pgvector', icon: 'pgv' },
            { name: 'MCP', icon: 'MCP' },
            { name: 'LangSmith', icon: 'LS' },
            { name: 'n8n', icon: 'n8n' },
            { name: 'Python', icon: 'Py' },
            { name: 'FastAPI', icon: 'API' },
            { name: 'Redis', icon: 'Rd' },
        ],
        process: [
            { title: 'Week 0: Free call and use-case scoring', description: 'A 30-minute call with a senior engineer. We score your workflow on volume, rules, data and risk and tell you whether an agent or simple automation fits. Then we send a fixed written quote.' },
            { title: 'Week 1: Workflow mapping and eval set', description: 'We sit with the process owner and map every step and exception. We collect 50–200 real cases with the correct outcome, and that set becomes the test every version must pass.' },
            { title: 'Weeks 1–2: Data and tool layer', description: 'We index your documents for retrieval and wrap each system the agent touches as a narrow, typed tool. Access starts read-only, and write actions are added once proven.' },
            { title: 'Weeks 2–6: Agent build with weekly demos', description: 'We build the agent loop in LangGraph or plain Python, choose a model for each step and add approval checkpoints. You watch it work on real cases every week.' },
            { title: 'Before launch: Evaluate and harden', description: 'The agent runs the full eval set, plus prompt-injection and edge-case tests. We set confidence thresholds for escalation and measure cost per task at realistic volume.' },
            { title: 'Launch: Shadow mode, then live', description: 'First the agent drafts while your team decides. Then it takes a growing share of real work. Tracing, cost dashboards and weekly reviews continue through 30 or 90 days of support.' },
        ],
        faqs: AGENT_FAQS,
    },
    {
        slug: 'ai-native-software-engineering',
        title: 'Custom software development company in India that ships weekly',
        shortTitle: 'Custom Software Development',
        description: 'Custom software development for startups and SMEs: internal tools, customer portals, custom ERP and CRM systems, web and mobile apps, and legacy modernisation. Senior engineers build it with a demo every week, a fixed quote and full IP ownership. A focused first release starts at ₹99,999.',
        cardDescription: 'Internal tools, portals, custom ERP and CRM, web and mobile apps and modernisation, built by senior engineers on a fixed quote.',
        badge: 'Custom Software Development',
        answerSummary: 'Brynex Labs is a custom software development company in India. Senior engineers build internal tools, customer and vendor portals, custom ERP and CRM systems, web and mobile apps, and modernisation projects for startups and SMEs in India, the US and the UK. A focused first release starts at ₹99,999 (GST extra) and goes live in 6–10 weeks. Larger systems are quoted on scope. You get a fixed quote within 72 hours, a demo every week and full IP ownership.',
        relatedLinks: [
            { label: 'Software cost estimator', href: '/tools/software-cost-estimator', description: 'An indicative range for your project in two minutes.' },
            { label: 'Pricing', href: '/pricing', description: 'Every published price and what moves it.' },
            { label: 'MVP development', href: '/services/mvp-development', description: 'Launching a new startup product? From idea to live in 6–10 weeks.' },
            { label: 'SaaS development', href: '/services/saas-development', description: 'Building a subscription product? Multi-tenant platforms from ₹2,49,999.' },
            { label: 'AI integration services', href: '/services/ai-integration-services', description: 'Add AI to the software you already run, without a rebuild.' },
            { label: 'Healthcare software development', href: '/services/healthcare-software-development', description: 'HMS, clinic and EMR software from the team behind Clinizy Care.' },
            { label: 'How we built a multi-tenant HMS', href: '/blog/how-we-built-multi-tenant-hms-indian-clinics', description: 'Architecture lessons from running our own SaaS.' },
            { label: 'MVP to production roadmap', href: '/blog/mvp-to-production-saas-roadmap', description: 'What changes between a demo and a product people pay for.' },
            { label: 'RegorTalent case study', href: '/case-studies/regortalent-ai-recruitment-platform', description: 'An AI interviewing and ATS platform we built end to end.' },
        ],
        hook: 'Software shaped around how your business works. Senior engineers build your internal tools, portals, ERP or CRM, and web and mobile apps, with a working demo every week.',
        metrics: [
            { value: '₹99,999', label: 'MVPs from' },
            { value: '6–10 wks', label: 'Idea to launched MVP' },
            { value: '100%', label: 'Code & IP ownership' },
            { value: '4+ yrs', label: 'Average engineer experience' },
        ],
        problemHeading: 'Why custom software projects go sideways',
        problemSummary: 'Result: slow roadmaps, rising maintenance bills and a product that falls behind faster competitors.',
        processHeading: 'How we deliver custom software',
        processSummary: 'The usual path for a new product. Modernisation adds an audit first and ships in phases, so the old system keeps running until each new piece is proven.',
        subServices: {
            heading: 'Our custom software development services',
            subheading: 'One senior team for the whole product lifecycle, so you never juggle separate vendors for web, mobile, cloud and AI.',
            items: [
                {
                    title: 'Internal tools and customer portals',
                    intro: 'Replace the spreadsheet that runs the company:',
                    points: [
                        'Approvals, job tracking, stock and operations dashboards built around your process',
                        'Customer, vendor and partner portals where each account sees only its own data',
                        'Role-based access, audit trails and reports your managers actually use',
                    ],
                },
                {
                    title: 'Custom ERP and CRM development',
                    intro: 'When off-the-shelf no longer fits:',
                    points: [
                        'Modules for sales, purchase, stock, production or service, built in the order you need them',
                        'Integrations with Tally, payment gateways, WhatsApp and the tools you are keeping',
                        'A phased rollout, one department at a time, with data migrated from the old system',
                    ],
                },
                {
                    title: 'Web & mobile app development',
                    intro: 'One backend, every screen:',
                    points: [
                        'Next.js web apps built for speed and good Core Web Vitals',
                        'React Native or Flutter apps for iOS and Android from one codebase',
                        'OTP login, push notifications, payments and app store submission',
                    ],
                },
                {
                    title: 'AI features in your product',
                    intro: 'Where AI earns its cost:',
                    points: [
                        'Search, summaries and assistants grounded in your own data',
                        'Document extraction and drafting, with a person reviewing the output',
                        'An evaluation set and cost per user tracked from the first release',
                    ],
                },
                {
                    title: 'Legacy modernisation & rescue',
                    intro: 'Old system to modern stack, without a risky cutover:',
                    points: [
                        'Code and infrastructure audit with a written fix-or-replace plan',
                        'Strangler-pattern migration, one module at a time, old and new in parallel',
                        'Takeovers from freelancers, other agencies or no-code tools',
                    ],
                },
                {
                    title: 'Cloud, DevOps & maintenance',
                    intro: 'Infrastructure that stays boring:',
                    points: [
                        'AWS, Google Cloud or Azure, set up as code with Terraform',
                        'CI/CD pipelines, zero-downtime deploys, monitoring and alerts',
                        'Ongoing maintenance, security updates and cloud cost reviews',
                    ],
                },
            ],
        },
        whyUs: {
            heading: 'Why companies choose Brynex for custom software development',
            items: [
                { title: 'We build and run our own SaaS', description: 'Clinizy Care is a multi-tenant hospital SaaS we operate. It has 21 modules on one patient record, GST billing, three interface languages and a fail-closed tenant guard on every database query. We are on call for it.' },
                { title: 'Whole products', description: 'For RegorTalent we built the web apps, APIs, AI agents, cloud and support system as one team. For ExamPapers we built an AI exam-prep platform designed for exam-eve traffic spikes.' },
                { title: 'Prices on the page', description: 'MVPs start at ₹99,999 and SaaS platforms at ₹2,49,999. You get a fixed quote within 72 hours of the first call, and any change is priced before it is built.' },
                { title: 'Senior engineers only', description: 'Senior engineers with 4+ years of average experience. No juniors learning on your budget: the person who scopes your project writes its code.' },
                { title: 'Code you can hand over', description: 'Your repository from the first commit, tests on critical paths, CI/CD, documentation and a mainstream stack. Any good engineer can pick it up, including your own future hires.' },
            ],
        },
        comparison: {
            heading: 'Brynex vs a typical software development company',
            rows: [
                { typical: 'Junior-heavy teams behind a senior salesperson', ours: 'Senior engineers from the first call to the last commit' },
                { typical: 'A low quote, then hourly billing for every change', ours: 'Fixed scope and price; changes priced before they are built' },
                { typical: 'Layers of project managers between you and the code', ours: 'Direct access to engineers and a weekly demo' },
                { typical: 'Works on demo day, breaks with real users', ours: 'Tests, CI/CD, monitoring and backups in every build' },
                { typical: 'Code on the agency\'s servers until the final invoice', ours: 'Your repository and cloud accounts from day one' },
                { typical: 'AI bolted on to look modern', ours: 'AI only where it earns its cost, with evals and cost tracking' },
            ],
        },
        pricing: {
            heading: 'Custom software development pricing',
            subheading: 'Transparent, fixed-scope pricing. Know your full cost before development starts:',
            tiers: [
                {
                    name: 'Launch MVP',
                    tagline: 'Validate fast with a real product',
                    priceLabel: 'Starting at',
                    price: '₹99,999',
                    priceIN: '₹99,999',
                    period: '/project',
                    features: [
                        'Core feature set, production-ready',
                        'Next.js web app with polished UI',
                        'Auth, database & cloud deployment',
                        'Live in 6–10 weeks',
                        '30 days of post-launch support',
                    ],
                    buttonText: 'Scope my MVP',
                },
                {
                    name: 'SaaS Platform',
                    tagline: 'Built to onboard paying customers',
                    priceLabel: 'Starting at',
                    price: '₹2,49,999',
                    priceIN: '₹2,49,999',
                    period: '/project',
                    highlighted: true,
                    features: [
                        'Multi-tenant architecture & data isolation',
                        'Stripe subscription billing & admin panel',
                        'Web + mobile (React Native) options',
                        'CI/CD, automated tests & monitoring',
                        'Live in 3–5 months · 90 days support',
                    ],
                    buttonText: 'Plan my platform',
                },
                {
                    name: 'Enterprise & Modernization',
                    tagline: 'Legacy to modern, without downtime',
                    priceLabel: 'Custom scope',
                    price: 'Custom',
                    features: [
                        'Phased strangler-pattern migration',
                        'Dedicated senior engineering team',
                        'Cloud architecture & DevOps overhaul',
                        'SLAs, security review & compliance',
                        'Zero-downtime cutovers',
                    ],
                    buttonText: 'Talk to an architect',
                },
            ],
            assurances: [
                'Free discovery call & architecture review',
                'Fixed quote within 72 hours',
                'Weekly demos: see progress every sprint',
                '100% code & IP ownership',
            ],
        },
        marketIN: {
            seo: SOFTWARE_SEO,
            hook: 'Software shaped around how your business works. Senior engineers build internal tools, portals, custom ERP and CRM, and web and mobile apps for startups and growing businesses, with a fixed quote and a working demo every week.',
            pricingSubheading: 'Fixed scope, weekly demos and milestone billing. These are our India prices; outside India you get one fixed quote in USD:',
            assurances: [
                'Free discovery call & architecture review',
                'Fixed quote within 72 hours',
                'GST invoice in India, USD invoice elsewhere',
                '100% code & IP ownership',
            ],
            ctaSubtitle: 'Tell us what you are building. You will get a senior engineer\'s view and a fixed-scope quote within 72 hours.',
            pricingNote: 'Prices for India · GST extra · projects outside India are quoted in USD',
            faqs: SOFTWARE_FAQS,
        },
        targetAudience: {
            for: [
                'Founders who need a senior team to own a new product or MVP',
                'Businesses running core work on spreadsheets, WhatsApp groups and off-the-shelf tools that no longer fit',
                'Companies with a legacy system that is slow, risky to change and too important to switch off',
                'SaaS companies that want one team for web, mobile, cloud and AI features',
                'US and UK companies that want senior engineers at India rates, with real working-hours overlap',
            ],
            notFor: [
                'You are shopping for the cheapest possible freelancer',
                'You need a fixed price but cannot commit to a fixed scope',
                'No decision-maker can join discovery and weekly demos',
                'You expect a big-bang rewrite with no phased delivery',
            ],
        },
        customCta: {
            title: 'Ready to build production-grade software?',
            subtitle: 'Tell us what you are building. You will get a senior engineer\'s view and a fixed-scope proposal within 72 hours.',
            buttonText: 'Get your free proposal',
            bullets: [
                'A senior team shipping weekly from day one',
                'Fixed-scope pricing with full IP transfer',
                'Architecture you can still build on in five years',
            ],
        },
        seo: SOFTWARE_SEO,
        challenges: [
            'Off-the-shelf tools that force workarounds: spreadsheets, copy-paste and WhatsApp groups as a workflow engine',
            'Quotes that look low until every change request is billed by the hour',
            'Junior teams behind a senior salesperson, discovered only after the contract is signed',
            'Code with no tests or docs, so every release breaks something and nobody else can take over',
            'Legacy systems that are slow and risky to change, but too important to switch off',
            'AI added as a demo feature, with no plan for accuracy, running cost or privacy',
        ],
        solutions: [
            'A mainstream stack (TypeScript, Next.js, Node.js, PostgreSQL) that is easy to hire for, with exceptions explained in writing',
            'A fixed quote within 72 hours, then a one-week discovery that writes down scope, data model and milestones',
            'Weekly demos on a live staging URL: click through working software, not status reports',
            'Production basics in every build: tests on critical paths, CI/CD, error tracking, backups, role-based access and secrets kept out of code',
            'Strangler-pattern modernisation: new modules run beside the old system until proven, then the old part is switched off',
            'AI features with an evaluation set and cost tracking from day one, or none if ordinary code works better',
        ],
        techStack: [
            { name: 'Next.js', icon: 'Next' },
            { name: 'React', icon: 'Re' },
            { name: 'TypeScript', icon: 'TS' },
            { name: 'Node.js', icon: 'Node' },
            { name: 'NestJS', icon: 'Nest' },
            { name: 'Python', icon: 'Py' },
            { name: 'Go', icon: 'Go' },
            { name: 'React Native', icon: 'RN' },
            { name: 'Flutter', icon: 'Fl' },
            { name: 'Tailwind CSS', icon: 'TW' },
            { name: 'GraphQL', icon: 'GQL' },
            { name: 'PostgreSQL', icon: 'PG' },
            { name: 'MongoDB', icon: 'MDB' },
            { name: 'Redis', icon: 'Rd' },
            { name: 'Prisma', icon: 'Pr' },
            { name: 'Supabase', icon: 'Sb' },
            { name: 'AWS', icon: 'AWS' },
            { name: 'Google Cloud', icon: 'GCP' },
            { name: 'Azure', icon: 'Az' },
            { name: 'Docker', icon: 'Dk' },
            { name: 'Kubernetes', icon: 'K8s' },
            { name: 'Terraform', icon: 'Tf' },
            { name: 'Vercel', icon: 'V' },
            { name: 'GitHub Actions', icon: 'CI' },
            { name: 'Stripe', icon: 'St' },
        ],
        process: [
            { title: 'Week 0: Free call and fixed quote', description: 'A 30-minute call with a senior engineer. Within 72 hours you get a written scope, a fixed price, a milestone plan and a list of what is deliberately left out.' },
            { title: 'Week 1: Discovery and architecture', description: 'We map user journeys, roles and integrations, draft the data model and choose the architecture. Existing systems get a code and infrastructure audit first. You sign off the scope before any build.' },
            { title: 'Week 2: Design and clickable prototype', description: 'Clickable Figma screens for the main flows. Changes are cheapest this week, so we test the prototype with real users where we can.' },
            { title: 'Build sprints with weekly demos', description: 'A staging URL goes live early and grows every week. You review working software in a weekly demo and can reorder priorities inside the agreed scope.' },
            { title: 'Harden and launch', description: 'Tests on critical paths, a security pass, load checks where traffic matters, backups and monitoring. Then a zero-downtime deploy to your cloud, with handover documents.' },
            { title: 'Support and the next phase', description: '30 or 90 days of support for bugs and small changes, then ongoing development on the same fixed-scope basis, or a clean handover to your own team.' },
        ],
        faqs: SOFTWARE_FAQS,
    },
    {
        slug: 'saas-seo',
        title: 'SaaS SEO services for B2B companies',
        shortTitle: 'SaaS SEO',
        cardDescription: 'Grow MRR from organic search with buyer-intent pages, technical SEO and reporting tied to sign-ups.',
        description: 'Turn organic traffic into pipeline, demo requests and revenue. We help B2B SaaS companies turn search into a steady source of sign-ups and demos.',
        hook: 'Turn organic traffic into pipeline, demo requests and revenue. We help B2B SaaS companies turn search into a steady source of sign-ups and demos.',
        badge: 'Revenue-Focused SEO',
        answerSummary: 'Brynex Labs is a SaaS SEO agency in India for B2B software companies that want sign-ups and demo requests from search. We build comparison, alternative and use-case pages, fix technical SEO in your codebase, optimise for AI search (GEO) and tie reporting to pipeline. Retainers start at ₹50,000 per month (GST extra), scoped to your stage and goals.',
        relatedLinks: [
            { label: 'Pricing', href: '/pricing', description: 'SaaS SEO from ₹50,000/month, and what each retainer includes.' },
            { label: 'Software cost estimator', href: '/tools/software-cost-estimator', description: 'Planning new landing pages or product features? Get a range in two minutes.' },
            { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'The SaaS we run, including its own SEO and content engine.' },
            { label: 'SaaS development', href: '/services/saas-development', description: 'We build SaaS too, so we understand your funnel and product.' },
            { label: 'AI chatbot development', href: '/services/ai-chatbot-development', description: 'Turn organic visitors into qualified leads on your site or WhatsApp.' },
            { label: 'Blog', href: '/blog', description: 'Guides on AI, SaaS engineering and search.' },
        ],
        metrics: [
            { value: '₹50K', label: 'Monthly retainer from' },
            { value: '90 days', label: 'Written plan from week 3' },
            { value: '100%', label: 'Content & pages you own' },
        ],
        problemHeading: 'The problem with most SaaS SEO agencies',
        problemSummary: 'Result: more visitors, but no meaningful increase in sign-ups, demo requests or pipeline.',
        processHeading: 'Our approach: revenue-led SaaS SEO',
        processSummary: 'This is how SEO becomes a pipeline engine rather than a content activity. The order matters: pages closest to revenue come first.',
        seo: SAAS_SEO_SEO,
        challenges: [
            'Traffic grows while demo requests stay flat, because the content targets readers who will never buy',
            'Broad blog posts, while competitors own the "alternative to", "vs" and pricing searches your buyers make',
            'Keyword lists pulled from a tool, not from your ICP, sales calls or product use cases',
            'Technical problems (JavaScript rendering, duplicate app pages, slow templates) that get reported but never fixed',
            'Reports full of rankings and sessions, with no link to sign-ups, demos or pipeline',
            'AI search tools answering your buyers\' questions without mentioning your product',
        ],
        solutions: [
            'Product-led content: guides that show your product solving the problem, with real screenshots and workflows',
            'Bottom-of-funnel pages first: comparison, alternative, use-case, integration and pricing pages your sales team can send to prospects',
            'A keyword map built from your ICP, sales-call notes and product use cases, ordered by buying intent rather than search volume',
            'Technical SEO done by engineers: we fix rendering, indexing, internal linking and Core Web Vitals in your codebase when you give us access',
            'Reporting tied to GA4 events and your CRM: sign-ups, demo requests and the pages that produced them',
            'AI-search (GEO) work: answer-first copy, structured data, consistent product facts and llms.txt, so assistants can describe you accurately',
        ],
        techStack: [
            { name: 'Ahrefs', icon: 'Ahf' },
            { name: 'Semrush', icon: 'Sem' },
            { name: 'Search Console', icon: 'GSC' },
            { name: 'GA4', icon: 'GA4' },
            { name: 'Screaming Frog', icon: 'Frog' },
            { name: 'Surfer SEO', icon: 'Surf' },
            { name: 'Clearscope', icon: 'CS' },
            { name: 'Tag Manager', icon: 'GTM' },
            { name: 'Looker Studio', icon: 'LkS' },
            { name: 'Microsoft Clarity', icon: 'Clr' },
            { name: 'Hotjar', icon: 'HJ' },
            { name: 'HubSpot', icon: 'Hub' },
            { name: 'Next.js', icon: 'Next' },
            { name: 'PageSpeed Insights', icon: 'PSI' },
        ],
        faqs: SAAS_SEO_FAQS,
        marketIN: {
            seo: SAAS_SEO_SEO,
            pricingNote: 'Prices for India · GST extra · projects outside India are quoted in USD',
            faqs: SAAS_SEO_FAQS,
        },
        process: [
            { title: 'Weeks 1–2: Audit', description: 'We review Search Console, GA4, a full crawl, indexing and Core Web Vitals, and find out which pages already bring sign-ups or demos. You get a written list of issues ranked by impact.' },
            { title: 'Weeks 2–3: ICP and keyword map', description: 'We talk to your founder or sales lead, read call notes if you have them, and map keywords to funnel stages. The output is a 90-day plan ordered by buying intent.' },
            { title: 'Month 1: Fix the foundation', description: 'Technical fixes, internal linking and conversion tracking. Sign-ups and demo requests are set up as GA4 events, so every later page can be judged on pipeline.' },
            { title: 'Months 1–3: Ship bottom-of-funnel pages', description: 'Comparison, alternative, use-case and integration pages go live first, each with a clear call to action, because they sit closest to revenue.' },
            { title: 'Month 3 onward: Clusters and scale', description: 'Supporting content, link earning and, where your data allows, programmatic templates tested in a small batch before they are scaled.' },
            { title: 'Every month: Review and CRO loop', description: 'A report and call on what shipped and what moved. Pages that rank but do not convert get rewritten; pages that slip get refreshed.' },
        ],
        targetAudience: {
            for: [
                'B2B SaaS companies selling in India or global markets',
                'Growth-stage startups (Series A–B or similar traction) with a clear ICP',
                'Teams with a live product and a sign-up or demo flow to send traffic to',
                'Founders and marketing leads who measure SEO in pipeline, not sessions',
                'Teams willing to give an SEO partner access to fix things in the codebase',
            ],
            notFor: [
                'You are pre-product or still validating the idea',
                'You expect results in less than 30 days, or want guaranteed rankings',
                'There is no clear ICP or positioning yet',
                'You want a hundred AI-written blog posts a month',
            ],
        },
        subServices: {
            heading: 'Our SaaS SEO services',
            subheading: 'Everything a B2B SaaS needs to turn search into sign-ups, run by one team that understands both the product and the code.',
            items: [
                {
                    title: 'SaaS keyword research & strategy',
                    intro: 'Mapped to buyer intent, not search volume alone:',
                    points: [
                        'ICP and sales-call input turned into a keyword map by funnel stage',
                        'Competitor gap analysis on the searches that bring them trials',
                        'A written 90-day plan ordered by intent and difficulty',
                    ],
                },
                {
                    title: 'Comparison & bottom-of-funnel pages',
                    intro: 'The pages buyers read just before they decide:',
                    points: [
                        '"X alternative" and "X vs Y" pages that compare honestly',
                        'Use-case, industry and integration landing pages',
                        'Pricing and feature pages written to rank and to convert',
                    ],
                },
                {
                    title: 'Technical SEO for SaaS',
                    intro: 'Fixed in code, not just reported:',
                    points: [
                        'Crawling, indexing, canonicals and JavaScript rendering checks',
                        'Core Web Vitals and page-template performance',
                        'Site structure across marketing site, docs, blog and app subdomains',
                    ],
                },
                {
                    title: 'Product-led content & authority',
                    intro: 'Content that shows your product doing the job:',
                    points: [
                        'Topic clusters that support your money pages with internal links',
                        'Guides with real screenshots, workflows and your team\'s expertise',
                        'Digital PR and link earning from SaaS-relevant sites',
                    ],
                },
                {
                    title: 'Programmatic SEO',
                    intro: 'Scale, only where your data supports it:',
                    points: [
                        'Template pages for integrations, templates, locations or use cases',
                        'A small test batch checked for indexing before scaling',
                        'Useful, distinct content on every page, never keyword swaps',
                    ],
                },
                {
                    title: 'AI search (GEO) & conversion',
                    intro: 'Get quoted, then get the sign-up:',
                    points: [
                        'Answer-first sections, structured data and llms.txt',
                        'Consistent product facts, so AI assistants describe you correctly',
                        'CTA, form and page tests to lift trial and demo conversion',
                    ],
                },
            ],
        },
        pricing: {
            heading: 'SaaS SEO pricing (monthly retainer)',
            subheading: 'One monthly retainer, scoped to your stage and goals. GST extra. Scope is agreed in writing before work starts:',
            tiers: [
                {
                    name: 'Growth Retainer',
                    tagline: 'Designed for growth-stage SaaS',
                    priceLabel: 'Plans start from',
                    price: '₹50K',
                    priceIN: '₹50K',
                    period: '/month',
                    highlighted: true,
                    features: ['Custom scope based on your stage & goals', 'Focus on ROI, not deliverables', 'Long-term growth partnership'],
                    buttonText: 'Discuss your plan',
                },
            ],
            assurances: [
                'Free discovery call',
                'Scope agreed in writing',
                'GST invoice in India, USD invoice elsewhere',
                'All content and pages are yours',
            ],
        },
        whyUs: {
            heading: 'Why choose us over a typical SaaS SEO agency',
            items: [
                { title: 'We run SEO for our own SaaS', description: 'We build the content and SEO engine for Clinizy Care. That includes module pages such as OPD queue and GST billing software, comparison and automation pages, a plain-language blog for clinic owners, and llms.txt for AI search.' },
                { title: 'Engineers who can fix it', description: 'We build SaaS products, so technical SEO means fixing rendering, indexing and Core Web Vitals in your codebase ourselves.' },
                { title: 'Price on the page', description: 'Retainers start at ₹50,000 a month, while some Indian SaaS SEO agencies publish retainers starting at ₹1.5 lakh. Your scope is written down before work starts.' },
                { title: 'Built around your buyer', description: 'We start from your ICP, sales calls and product use cases, so the first pages we build are the ones your sales team would happily send to a prospect.' },
                { title: 'Honest about fit and timing', description: 'No ranking guarantees and no 30-day promises. If you are pre-product or have no clear ICP yet, we will tell you to wait and spend the money elsewhere.' },
            ],
        },
        comparison: {
            heading: 'How we differ from other SaaS SEO agencies',
            rows: [
                { typical: 'Traffic and rankings as the headline number', ours: 'Sign-ups, demos and pipeline as the headline number' },
                { typical: 'Blog-heavy plans aimed at top-of-funnel readers', ours: 'Bottom-of-funnel pages first: comparisons, alternatives, use cases' },
                { typical: 'Keywords pulled straight from a tool', ours: 'A keyword map built from your ICP and sales calls' },
                { typical: 'Technical issues listed in a spreadsheet', ours: 'Technical fixes shipped in your codebase' },
                { typical: 'Mass-produced AI articles', ours: 'Product-led pages with real screenshots and workflows' },
                { typical: 'Pricing revealed after a proposal call', ours: 'Retainers from ₹50,000 a month, published' },
            ],
        },
        customCta: {
            title: 'Ready to turn SEO into a revenue channel?',
            subtitle: 'Tell us about your product and ICP. We will review your site and send a custom growth plan: what to fix, which pages to build first and what it would cost.',
            buttonText: 'Get your custom growth plan',
            bullets: [
                'More demo requests',
                'Technical fixes shipped by engineers',
                'Retainers from ₹50,000 a month',
            ],
        },
    },
];

/** Core service lines first, then focused landing services (src/data/service-pages). */
/** Development and AI first; SaaS SEO is a lower-priority, limited-capacity service and always lists last. */
const allServices = [...coreServices, ...EXTRA_SERVICES];
export const services: ServiceDetail[] = [
    ...allServices.filter((s) => s.slug !== 'saas-seo'),
    ...allServices.filter((s) => s.slug === 'saas-seo'),
];
