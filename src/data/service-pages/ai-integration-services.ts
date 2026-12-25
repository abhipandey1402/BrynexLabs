import type { ServiceDetail } from '../services';
import { sectionsWithCustom } from './section-order';

/*
 * Scope of this page: adding an AI/LLM feature to software a company already
 * runs (CRM, ERP, Tally, helpdesk, internal tools, its own SaaS). New LLM
 * products belong on generative-ai-development; autonomous multi-step work
 * belongs on ai-agents-automation. Keep the three apart when editing.
 * Integrations named here are offered capability, not a client list.
 */
const service: ServiceDetail = {
    slug: 'ai-integration-services',
    title: 'AI integration services for the software you already run',
    shortTitle: 'AI Integration Services',
    badge: 'AI & LLM Integration',
    description:
        'AI integration services from Brynex Labs, an AI integration company in India. We add LLM features such as summaries, drafting, search and data extraction to the CRM, ERP, Tally, helpdesk, internal tools or SaaS product you already use, without replacing it. Pilots start at ₹49,999 and go live in 2–4 weeks.',
    cardDescription:
        'Add AI to the CRM, ERP, helpdesk or SaaS product you already run, with user-level permissions, an eval set and a staged rollout.',
    seo: {
        title: 'AI Integration Services for CRM, ERP & SaaS | Brynex Labs',
        metaDescription:
            'AI integration services: add LLM features to the CRM, ERP, helpdesk or SaaS product you already run, without a rebuild. Senior team in India, fixed quotes.',
    },
    hook:
        'For teams that like their current software and want it to do more. We add one AI feature at a time to the systems you already run, behind your existing logins and permissions.',
    answerSummary:
        'AI integration means adding an AI or LLM feature to software a company already uses, such as a CRM, ERP, Tally, a helpdesk or its own SaaS product, without rebuilding that software. Brynex Labs is an AI integration company in India that does this for teams in India, the USA and the UK. A pilot that adds one feature to one system starts at ₹49,999 (GST extra) and goes live in 2–4 weeks. Production integrations across several systems start at ₹1,49,999 and take 6–10 weeks.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '4+ yrs', label: 'Average engineer experience' },
    ],
    problemHeading: 'Why adding AI to existing software goes wrong',
    problemSummary:
        'The feature demos well in a chat window. Then it meets real records, real permissions and a system nobody wants to break.',
    challenges: [
        'Staff paste customer data into a public chatbot because the CRM has no AI of its own',
        'An AI add-on is given one admin API key, so anyone using it can read records their own login would hide',
        'The pilot calls the model inside a page load, and the screen freezes whenever the provider is slow',
        'Output lands as free text in a notes field, so nothing downstream can use it',
        'The model version behind the feature is retired, and nobody has a test set to check its replacement',
        'The old system has no API, so the project stalls on "we cannot get the data out"',
    ],
    solutions: [
        'One feature, one system and one measurable job to start, such as "draft the first reply" or "fill these six fields"',
        'On a screen, the AI acts with the signed-in user\'s permissions. Background jobs use a service account limited to the fields the task needs',
        'A separate AI service beside your system, reached through a queue or webhook, so a slow model never blocks a screen',
        'Typed outputs checked against a schema and written to proper fields, with the source record linked',
        'An eval set built from your own records, re-run before every prompt or model change',
        'For systems with no API: a read replica, scheduled exports or a small connector on the machine where the software runs',
    ],
    subServices: {
        heading: 'Our AI integration services',
        subheading: 'Grouped by the system you want to improve. Most projects start with one of these.',
        items: [
            {
                title: 'CRM AI integration',
                intro: 'Zoho CRM, HubSpot, Salesforce or your own:',
                points: [
                    'Call and email summaries written to the right record',
                    'Lead scoring and next-step suggestions a salesperson can accept or ignore',
                    'Duplicate detection and field clean-up as a scheduled job',
                ],
            },
            {
                title: 'ERP, accounting and Tally integration',
                intro: 'Where the numbers live:',
                points: [
                    'Invoices, purchase orders and bank statements extracted into typed fields for review',
                    'A connector beside Tally that exchanges XML with it on your own network',
                    'Plain-language questions answered from approved reports, never free-form queries on the ledger',
                ],
            },
            {
                title: 'Helpdesk and support integration',
                intro: 'Freshdesk, Zendesk or a shared inbox:',
                points: [
                    'Ticket triage: category, priority and language detected on arrival',
                    'Draft replies grounded in your help docs and past resolved tickets',
                    'A summary for the next agent when a ticket changes hands',
                ],
            },
            {
                title: 'AI features inside your SaaS product',
                intro: 'For product teams with a roadmap item called "AI":',
                points: [
                    'An AI service beside your backend, with per-tenant limits and usage metering',
                    'Feature flags, so a few customers get the feature first',
                    'Cost per tenant tracked, so pricing the feature is a decision and not a guess',
                ],
            },
            {
                title: 'Internal tools and company knowledge',
                intro: 'The intranet, the admin panel, the shared drive:',
                points: [
                    'Search across documents and records, with the source shown',
                    'Form filling and report drafts from data you already hold',
                    'Slack or Microsoft Teams as the front end when nobody wants another login',
                ],
            },
            {
                title: 'LLM and ChatGPT integration',
                intro: 'When the request is "connect it to ChatGPT":',
                points: [
                    'OpenAI, Claude or Gemini APIs behind your own gateway, with keys kept on the server',
                    'Pinned model versions and a fallback provider, because models are retired on the provider\'s schedule',
                    'Self-hosted open-source models where data must stay in your cloud',
                ],
            },
        ],
    },
    customSections: [
        {
            id: 'custom-integration-patterns',
            layout: 'cards',
            heading: 'Six AI integration patterns, and when we use each',
            subheading:
                'The pattern matters more than the model. It decides speed, risk and what breaks when the provider has a bad day.',
            items: [
                {
                    title: 'Sidecar service',
                    description:
                        'A small AI service runs beside your system and talks to it through its API. Your core software stays untouched. This is our default, because it can be switched off without a release.',
                },
                {
                    title: 'Event-driven',
                    description:
                        'A new ticket, invoice or lead fires a webhook. A queue picks it up, the model does its work and the result is written back as a draft. Nobody waits on a spinner, and retries are safe.',
                },
                {
                    title: 'Embedded in the screen',
                    description:
                        'A button or side panel inside the CRM or helpdesk your team already has open. It suits drafting and summarising, where a person reads the output straight away.',
                },
                {
                    title: 'Batch jobs',
                    description:
                        'Overnight runs that classify, enrich or clean thousands of records. Nobody is waiting, so slower and cheaper model options are fine. This is often the cheapest AI you can run.',
                },
                {
                    title: 'Read-only data layer',
                    description:
                        'For questions about numbers, the model picks from approved, parameterised queries on a replica or reporting view. It never holds database credentials and never writes its own SQL against live tables.',
                },
                {
                    title: 'Connector for desktop and legacy software',
                    description:
                        'Tally and older on-premise systems have no cloud API. A small connector runs on the same machine or network, reads what a task needs and sends only those fields out.',
                },
            ],
        },
        {
            id: 'custom-integration-decisions',
            layout: 'cards',
            heading: 'Model choice, data, evaluation and rollout',
            subheading: 'Four decisions we write down before any code.',
            items: [
                {
                    title: 'Model choice',
                    description:
                        'We test two or three models on your own records and pick one per task. Small models handle classification and extraction. Larger ones are kept for reasoning and long documents. Your code calls a gateway, so changing model is a configuration change.',
                },
                {
                    title: 'Data and permissions',
                    description:
                        'We list which fields reach the model, under which provider terms, and what is logged. On a screen, the AI works through the signed-in user\'s access; background jobs use a service account limited to the task. Personal data is masked where the task allows, and India cloud regions or self-hosted models are options when data must stay in the country.',
                },
                {
                    title: 'Evaluation',
                    description:
                        'Before launch we collect 50 to 200 real records with the correct output for each. Every prompt or model change is scored against that set. You see accuracy, cost per request and response time as numbers.',
                },
                {
                    title: 'Rollout',
                    description:
                        'Shadow mode first: the AI runs and its output is logged, but nobody sees it. Then draft mode for a few users, who accept, edit or reject. We widen when the accept rate holds, and a kill switch stays in place.',
                },
            ],
        },
        {
            id: 'custom-integration-or-build',
            layout: 'cards',
            heading: 'AI integration, generative AI development or AI agents?',
            subheading: 'Three services that sound alike. The difference is what you are starting from.',
            items: [
                {
                    title: 'AI integration (this page)',
                    description:
                        'You have software you want to keep. We add one AI capability to it: a summary, a draft, a search box, an extraction step. The system of record does not change.',
                },
                {
                    title: 'Generative AI development',
                    description:
                        'You are building a new LLM product or a major AI feature of your own, such as a copilot or a content pipeline. The AI is the product, so prompt design, user experience and unit cost take more of the work.',
                },
                {
                    title: 'AI agent development',
                    description:
                        'You want a multi-step job done with little supervision: read the email, check three systems, decide, act, escalate. Agents need tools, approval steps and tracing that a single AI call does not.',
                },
                {
                    title: 'Not sure which one',
                    description:
                        'Start with the free 30-minute review. A first project is often an integration, because the data and the users are already in one system and the result is easy to check.',
                },
            ],
        },
    ],
    theme: {
        sections: sectionsWithCustom([
            { id: 'custom-integration-patterns', after: 'subServices', background: 'default' },
            { id: 'custom-integration-decisions', after: 'process', background: 'default' },
            { id: 'custom-integration-or-build', after: 'targetAudience', background: 'muted' },
        ]),
    },
    processHeading: 'How an AI integration project runs',
    processSummary:
        'A pilot covers these steps for one feature in 2–4 weeks. Production work repeats them for each system.',
    process: [
        {
            title: 'Access and system check',
            description:
                'We read your system\'s API documentation, rate limits and plan tier, and confirm what a normal user token can and cannot do. If the vendor already sells this AI feature, we tell you before quoting.',
        },
        {
            title: 'Pick one job',
            description:
                'With the people who use the system every day, we choose one task with clear inputs, a checkable output and enough volume to matter. We write down what a good result looks like.',
        },
        {
            title: 'Build the eval set',
            description:
                'We pull 50 to 200 real records, remove what the model should not see, and agree the correct output for each with your team.',
        },
        {
            title: 'Build the integration',
            description:
                'The AI service, the connection to your system, typed outputs and error handling. You see it working on a staging copy or sandbox account every week.',
        },
        {
            title: 'Shadow mode, then draft mode',
            description:
                'The feature runs silently on live records first. Then a few users see drafts they can accept or edit, and we track how often they accept.',
        },
        {
            title: 'Launch and hand over',
            description:
                'A wider release behind a feature flag, a cost and accuracy dashboard, a runbook for model changes, and 30 or 90 days of support.',
        },
    ],
    targetAudience: {
        for: [
            'Companies on Zoho, HubSpot, Salesforce, Freshdesk or Tally that want AI inside the tool their team already uses',
            'SaaS product teams adding a first AI feature without rewriting the backend',
            'Operations teams re-typing data from PDFs and emails into an ERP',
            'IT heads who need staff to stop pasting company data into public chatbots',
            'Businesses with a custom internal tool, built years ago, that still runs the company',
        ],
        notFor: [
            'Your vendor already includes the AI feature you need in a plan you can afford (turn that on first)',
            'The task follows the same fixed rules every time (ordinary automation is cheaper and more predictable)',
            'There is no API, database access or export, and the vendor will not provide one',
            'A wrong output would cause harm and nobody can review it before it takes effect',
            'You want a whole new AI product or an autonomous workflow (see generative AI or AI agent development)',
        ],
    },
    pricing: {
        heading: 'AI integration pricing in India',
        subheading:
            'Fixed scope and milestone billing. These are our India prices, GST extra; outside India you get one fixed quote in USD. Model and hosting usage is billed at cost.',
        tiers: [
            {
                name: 'Integration Pilot',
                tagline: 'One AI feature in one system',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                features: [
                    'One feature, such as summaries or extraction',
                    'Connected to one system through its API',
                    'Eval set from your real records',
                    'Shadow and draft-mode rollout',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a pilot',
            },
            {
                name: 'Production Integration',
                tagline: 'Several features or systems',
                priceLabel: 'Starting at',
                price: '₹1,49,999',
                priceIN: '₹1,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'Features across CRM, ERP or helpdesk',
                    'Queue, retries and monitoring',
                    'Per-user permissions and audit log',
                    'Cost and accuracy dashboard',
                    'Live in 6–10 weeks · 90 days support',
                ],
                buttonText: 'Scope my integration',
            },
            {
                name: 'Enterprise Integration',
                tagline: 'Legacy systems and private models',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'Legacy or on-premise systems',
                    'Self-hosted or private-cloud models',
                    'Single sign-on and security review',
                    'Many departments or tenants',
                    'SLAs and a dedicated senior team',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see your data',
            'Milestone billing: GST invoice in India, USD invoice elsewhere',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why choose Brynex as your AI integration company',
        items: [
            {
                title: 'We run AI inside our own product',
                description:
                    'Clinizy Care is hospital software we build and operate. Its SayRx add-on turns a doctor\'s Hindi, English or Hinglish dictation into a prescription draft, and the doctor reviews and edits it before anything is saved.',
            },
            {
                title: 'We leave working code alone',
                description:
                    'For a healthcare AI platform company we engineered five products. Only one runs LLM agents today. The others use deterministic engines or speech models, because those suited the job better.',
            },
            {
                title: 'Facts come from your system',
                description:
                    'In that platform\'s documentation product, diagnosis and medication codes come from reference lookups, never from the model\'s memory. We apply the same rule to every integration: your system supplies the facts, the model only words them.',
            },
            {
                title: 'Prices on the page',
                description:
                    'Pilots from ₹49,999 and production integrations from ₹1,49,999, with fixed scope and milestone billing. Model usage is billed at cost and estimated before you commit.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'Senior engineers with 4+ years of average experience. The engineer who reads your API documentation is the one who builds the integration.',
            },
        ],
    },
    comparison: {
        heading: 'A typical AI add-on vs a Brynex integration',
        rows: [
            { typical: 'A chatbot bolted onto the side of the app', ours: 'A feature inside the screen where the work already happens' },
            { typical: 'One admin API key for everything', ours: 'The user\'s own permissions on screen, a least-privilege account for background jobs' },
            { typical: 'The model called inside the page request', ours: 'A queue or webhook, so a slow model never freezes a screen' },
            { typical: 'Free text pasted into a notes field', ours: 'Typed fields checked against a schema and linked to the source' },
            { typical: 'Provider SDK calls scattered through the code', ours: 'One gateway with pinned versions and a fallback' },
            { typical: 'Switched on for everyone on day one', ours: 'Shadow mode, then drafts for a few users, then wider' },
        ],
    },
    techStack: [
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'Llama', icon: 'Lma' },
        { name: 'MCP', icon: 'MCP' },
        { name: 'n8n', icon: 'n8n' },
        { name: 'FastAPI', icon: 'API' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'Python', icon: 'Py' },
        { name: 'PostgreSQL', icon: 'PG' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'Redis', icon: 'Rd' },
        { name: 'Amazon SQS', icon: 'SQS' },
        { name: 'Zoho CRM', icon: 'Zoho' },
        { name: 'HubSpot', icon: 'HS' },
        { name: 'Salesforce', icon: 'SF' },
        { name: 'Freshdesk', icon: 'FD' },
        { name: 'Zendesk', icon: 'ZD' },
        { name: 'Tally', icon: 'Tly' },
        { name: 'Slack', icon: 'Slk' },
        { name: 'Microsoft Teams', icon: 'MST' },
        { name: 'LangSmith', icon: 'LS' },
    ],
    faqs: [
        {
            question: 'Do you work with companies in the US, UK and Australia?',
            answer:
                'Yes. You get 3–5 hours of daily overlap with US or UK working hours, written updates in between, and a contract with an NDA and full transfer of intellectual property. Clients outside India are invoiced in USD without Indian GST. We work inside your own cloud accounts and repositories, so access stays under your control.',
        },
        {
            question: 'How much do AI integration services cost in India?',
            answer:
                'An AI integration pilot that adds one feature to one system starts at ₹49,999 and takes 2–4 weeks. A production integration across several features or systems starts at ₹1,49,999 and takes 6–10 weeks. Legacy systems and self-hosted models are quoted on scope. GST is extra, and model and hosting usage is billed at cost. The state of your system\'s API moves the price most.',
        },
        {
            question: 'Which systems can you integrate AI with?',
            answer:
                'Anything with an API, a database we can safely read, or a reliable export. Common ones are Zoho CRM, HubSpot, Salesforce, Freshdesk, Zendesk, Google Workspace, Slack, Microsoft Teams, Shopify, Tally and custom backends. For each we check the API limits and your plan tier first, because some vendors restrict API access on lower plans.',
        },
        {
            question: 'Can you integrate AI with Tally?',
            answer:
                'Yes, with one caveat. Tally runs on your own computer or server, so there is no hosted API to call. We install a small connector on the same network that exchanges XML with Tally. It pulls the vouchers or ledgers a task needs and can prepare entries for a person to approve. Tally has to be running for the connector to work.',
        },
        {
            question: 'Is AI integration the same as ChatGPT integration?',
            answer:
                'ChatGPT integration usually means calling OpenAI\'s models from your software through its API. That is one option. We also use Claude, Gemini and open-source models, and choose by testing each on your records. In every case the API keys stay on a server you control, and your code calls a gateway so the model can be changed later.',
        },
        {
            question: 'Will our data be used to train AI models?',
            answer:
                'Major API providers state that they do not train on API data by default, and we confirm the current terms for the provider and plan you choose. We also limit what is sent: only the fields a task needs, with personal details masked where possible. If data cannot leave your cloud, we use a self-hosted model.',
        },
        {
            question: 'Do we need to change or upgrade our existing software?',
            answer:
                'Usually not. The AI runs as a separate service and connects through the system\'s API or webhooks. There are two exceptions. You may need a plan upgrade if your current tier blocks API access. And a button or panel inside your own product needs a small code change on your side or ours.',
        },
        {
            question: 'What if our system has no API?',
            answer:
                'There are four fallbacks, in order of preference: a read replica of the database, scheduled exports to a folder, parsing the emails or reports the system already sends, and screen automation as a last resort. Each is slower or more fragile than an API. We tell you which one applies before quoting.',
        },
        {
            question: 'How do you measure whether the AI feature is working?',
            answer:
                'With three numbers. Accuracy on the eval set before launch. Accept rate after launch, meaning how often users keep the AI\'s draft without heavy edits. And cost per request against the time saved. If the accept rate stays low after tuning, we recommend switching the feature off, and the kill switch makes that a setting.',
        },
        {
            question: 'How long does an AI integration take?',
            answer:
                'A pilot with one feature in one system takes 2–4 weeks. A production integration across several systems takes 6–10 weeks. The usual cause of delay is access: API credentials, a sandbox account or security approval from your IT team. We ask for these in the first week.',
        },
        {
            question: 'Our CRM vendor already sells an AI add-on. Should we use that instead?',
            answer:
                'Often, yes. If the vendor\'s feature does the job at a price that works, it will cost less than a custom build and the vendor maintains it. Custom integration makes sense when the vendor feature cannot see your other systems, cannot follow your rules, costs too much per seat, or sends data somewhere your policy does not allow.',
        },
        {
            question: 'How is AI integration different from building an AI agent?',
            answer:
                'An integration adds one AI step to a workflow a person still runs: the summary, the draft, the extracted fields. An agent runs several steps on its own and decides what to do next. Integrations are cheaper and easier to test, which makes them a sensible first project. A feature that has earned trust as an integration is the safest starting point for an agent later.',
        },
        {
            question: 'Does an AI integration support DPDP Act obligations?',
            answer:
                'It helps. We keep a written map of which personal data reaches a model and why, limit it to what the task needs, keep it out of logs and support deletion requests. Access follows your existing roles. Your organisation remains responsible for compliance, and your lawyer confirms the legal position.',
        },
        {
            question: 'Who owns the integration, and what happens after launch?',
            answer:
                'You own the code, prompts and eval sets, in your repository and cloud accounts. Pilots include 30 days of support and production integrations include 90 days. After that you can keep us on monthly support or take a documented handover, including a runbook for re-testing when a model version is retired.',
        },
    ],
    customCta: {
        title: 'Want AI inside the software you already use?',
        subtitle:
            'Book a free 30-minute review. Name the system and the task. We will tell you whether it can be integrated, which pattern fits, and what it would cost to build and run.',
        buttonText: 'Get a free estimate',
        bullets: [
            'One feature, one system, a fixed pilot quote from ₹49,999',
            'A check on whether your vendor already offers it',
            'A running-cost estimate per request',
        ],
    },
    relatedLinks: [
        { label: 'Generative AI development', href: '/services/generative-ai-development', description: 'For a new LLM product, copilot or content pipeline of your own.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'When a multi-step workflow should run with little supervision.' },
        { label: 'RAG development services', href: '/services/rag-development', description: 'Search and answers over your documents, with citations.' },
        { label: 'AI consulting', href: '/services/ai-consulting', description: 'Not sure where to start? Begin with a free 30-minute feasibility review.' },
        { label: 'Custom software development', href: '/services/ai-native-software-engineering', description: 'When the system itself needs rebuilding before AI can help.' },
        { label: 'Healthcare AI platform case study', href: '/case-studies/healthcare-ai-platform-agent-roadmap', description: 'Five products, and why only one of them runs LLM agents.' },
        { label: 'Guardrails and evals in production', href: '/blog/ai-agent-guardrails-evals-production', description: 'How we test AI output before and after launch.' },
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
