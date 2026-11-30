import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'generative-ai-development',
    title: 'Generative AI Development Services & LLM Integration',
    shortTitle: 'Generative AI Development',
    badge: 'Generative AI & LLM Development',
    description:
        'Generative AI development services from an India-based product studio: LLM features built into real products, on GPT, Claude, Gemini or open-source models, with evals, guardrails and cost controls.',
    cardDescription:
        'LLM apps, copilots, document extraction and RAG search, built into your product with evals and a per-request cost budget.',
    seo: {
        title: 'Generative AI Development Services India | Brynex Labs',
        metaDescription:
            'Generative AI development services from India for global teams: LLM apps, copilots and RAG on GPT, Claude or Gemini. Pilots from ₹49,999, live in 2–4 weeks.',
    },
    hook:
        'Most generative AI projects stop at a good demo. We build the version that survives real users: structured outputs, evaluation sets, guardrails, fallbacks and a cost per request you agreed before we started.',
    answerSummary:
        'Brynex Labs is a generative AI development company in India that builds LLM features into real products: document extraction, summarisation, drafting, in-product copilots and search over your own data. It is for startups, SaaS teams and SMBs in India, the USA and the UK who want a feature in production, not a prototype. Pilots start at ₹49,999 (GST extra) and go live in 2–4 weeks; production systems start at ₹1,49,999 and take 6–10 weeks.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '5+', label: 'Senior engineers' },
    ],
    problemHeading: 'Why Generative AI Features Stall Between Demo and Production',
    problemSummary:
        'A feature that worked in a notebook gets switched off after launch because nobody can say how often it is wrong or what it costs.',
    challenges: [
        'The prototype answered ten test prompts well, but nobody measured it on a few hundred real inputs, so quality is a guess',
        'Free-text model output breaks the code downstream, because the app expected clean fields and got a paragraph',
        'The token bill grows with every new user, and there is no budget per request or cheaper model for the easy cases',
        'One provider outage or model update quietly changes behaviour, with no fallback, version pinning or regression test',
        'Legal and security teams block the launch because nobody can explain where customer data goes and how long it is kept',
    ],
    solutions: [
        'An evaluation set of real inputs, written with your team, that every prompt or model change must pass before release',
        'Structured outputs validated against a schema, with retries and a safe fallback when the model returns something unusable',
        'Model routing: a small, cheap model for classification and routing, a frontier model only where reasoning quality pays for itself',
        'A per-request cost estimate in rupees before build, then prompt caching, batching and token limits to hold it in production',
        'A model gateway with version pinning, provider fallback and tracing, so a vendor change never reaches users untested',
        'A written data-flow map: what reaches the model, under which provider terms, where it is logged and when it is deleted',
    ],
    subServices: {
        heading: 'Our Generative AI Development Services',
        subheading: 'Six kinds of work we build most often. Each one ships with an eval set and a cost budget.',
        items: [
            {
                title: 'LLM Integration Into Existing Products',
                intro: 'Add AI to the app you already run:',
                points: [
                    'A thin AI service beside your backend, so the core product does not depend on one model vendor',
                    'Streaming responses, timeouts and graceful degradation when the model is slow or down',
                    'Feature flags and per-tenant limits so you can roll out to a few customers first',
                ],
            },
            {
                title: 'Document Extraction & Processing',
                intro: 'Turn PDFs, scans and emails into clean data:',
                points: [
                    'Invoices, contracts, forms, KYC documents and reports parsed into typed fields',
                    'OCR for scanned pages, table handling and a confidence score on every field',
                    'Low-confidence fields routed to a person, so accuracy is controlled rather than hoped for',
                ],
            },
            {
                title: 'Copilots & Drafting Assistants',
                intro: 'Help your users write and decide faster:',
                points: [
                    'Draft replies, reports, summaries and notes in your house style, for a person to approve',
                    'Context pulled from your own records, never invented, with empty gaps left visible',
                    'Edit tracking, so you can see how much of each draft people actually keep',
                ],
            },
            {
                title: 'RAG Search Over Your Data',
                intro: 'Answers grounded in your documents:',
                points: [
                    'Ingestion, chunking and hybrid search across PDFs, wikis, tickets and drives',
                    'Citations on every answer and a clear "I don\'t know" when the sources are silent',
                    'Permission-aware retrieval, so users only see what they are allowed to see',
                ],
            },
            {
                title: 'Content Generation Pipelines',
                intro: 'Volume with a quality gate:',
                points: [
                    'Generation, validation and review as separate stages, not one long prompt',
                    'Rules and checker models that reject duplicates, off-topic or malformed output',
                    'Validation as its own stage, as in the AI exam-question pipeline we built for ExamPapers',
                ],
            },
            {
                title: 'Model Selection, Fine-Tuning & Self-Hosting',
                intro: 'The right model for the job and the budget:',
                points: [
                    'Side-by-side tests of GPT, Claude, Gemini and open-source models on your eval set',
                    'Fine-tuning only when prompting and retrieval have plateaued, for format or tone',
                    'Self-hosted Llama, Qwen or Mistral models with vLLM or Ollama when data cannot leave your cloud',
                ],
            },
        ],
    },
    processHeading: 'How We Take a Generative AI Feature to Production',
    processSummary: 'Every stage ends with something you can see and test, not a status report.',
    process: [
        {
            title: 'Use case and success bar',
            description:
                'We pick one job, agree what "good" means in numbers (accuracy on a test set, time saved, cost per request) and list the failure modes that matter most to your business.',
        },
        {
            title: 'Evaluation set first',
            description:
                'Before any prompt is tuned, we collect 50 to 200 real, anonymised examples with the expected output. This set decides every later choice, including which model to use.',
        },
        {
            title: 'Prototype on two or three models',
            description:
                'We run the same task on a frontier model and a cheaper one, compare quality, latency and cost on the eval set, and show you the trade-off before committing.',
        },
        {
            title: 'Build the production path',
            description:
                'Schema-validated outputs, retries, fallbacks, caching, tracing and a review step where errors are expensive. The feature is wired into your product behind a flag.',
        },
        {
            title: 'Guardrails and security review',
            description:
                'Input and output checks, prompt-injection defences, PII handling and rate limits, plus a data-flow document your security or legal team can sign off.',
        },
        {
            title: 'Launch, monitor, improve',
            description:
                'A staged rollout with cost and quality dashboards. Failures from real use become new eval examples, so the feature gets measurably better after launch.',
        },
    ],
    targetAudience: {
        for: [
            'SaaS teams adding AI features customers are already asking for',
            'Founders who need an LLM-powered MVP that works with real data, not canned demos',
            'Indian SMBs drowning in documents, emails and manual data entry',
            'CTOs who want a senior team to own evals, cost and model choice end to end',
            'Teams in India, the USA and the UK that want fixed-scope pricing',
        ],
        notFor: [
            'You want a generic ChatGPT wrapper with your logo on it',
            'There is no real task, data or user to test against yet',
            'You need a certified medical or legal decision-maker with no human review',
            'You are not willing to have a person from your side review outputs during the pilot',
        ],
    },
    pricing: {
        heading: 'Generative AI Development Pricing',
        subheading:
            'Fixed scope and milestone billing in INR. GST extra. Model, hosting and API usage are billed at cost, so you see what production really costs:',
        tiers: [
            {
                name: 'Generative AI Pilot',
                tagline: 'One feature, proven on real data',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                features: [
                    'One generative AI feature, end to end',
                    'Eval set built from your real examples',
                    'Model comparison with a cost-per-request estimate',
                    'Guardrails and structured outputs',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a Pilot',
            },
            {
                name: 'Production AI System',
                tagline: 'AI features your product depends on',
                priceLabel: 'Starting at',
                price: '₹1,49,999',
                priceIN: '₹1,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'Several AI features or a full LLM workflow',
                    'Integration with your app, database and APIs',
                    'Model gateway with fallback and version pinning',
                    'Tracing, cost and quality dashboards',
                    'Live in 6–10 weeks · 90 days support',
                ],
                buttonText: 'Scope My AI System',
            },
            {
                name: 'Enterprise Generative AI',
                tagline: 'Private models, strict data boundaries',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'Self-hosted or private-cloud models',
                    'Fine-tuning on proprietary data',
                    'Multiple teams, products or regions',
                    'Security review and audit logging',
                    'SLAs and a dedicated senior team',
                ],
                buttonText: 'Talk to an Architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see your data',
            'Milestone billing, GST invoice, INR payments',
            '100% code, prompt & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why Teams Choose Brynex for Generative AI Development',
        items: [
            {
                title: 'We run AI in our own product',
                description:
                    'Clinizy Care, our hospital software, has SayRx live as an add-on: Hindi, English or Hinglish dictation in, a prescription draft out, reviewed and edited by the doctor before it is saved.',
            },
            {
                title: 'Evals before prompts',
                description:
                    'We build the test set first and tune against it. You get a number for quality, not an adjective.',
            },
            {
                title: 'Costs you can forecast',
                description:
                    'A rupee cost per request before build, model routing and caching during build, and a usage dashboard after launch.',
            },
            {
                title: 'Model-agnostic',
                description:
                    'OpenAI, Anthropic, Google or open-source, chosen on your eval results. Your code talks to a gateway, so switching later is a config change.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'A team of 5+ engineers with 4+ years average experience. The people who scope your feature are the people who build it.',
            },
        ],
    },
    comparison: {
        heading: 'Brynex vs a Typical Generative AI Agency',
        rows: [
            { typical: 'Demo tuned on a handful of prompts', ours: 'Eval set of real inputs, scored on every change' },
            { typical: 'Free-text output pasted into the UI', ours: 'Schema-validated fields with retries and fallback' },
            { typical: 'One expensive model for everything', ours: 'Routing between cheap and frontier models' },
            { typical: 'Token costs discovered on the first invoice', ours: 'Cost per request agreed before build' },
            { typical: 'Locked to one vendor\'s SDK', ours: 'Gateway with provider fallback and version pinning' },
            { typical: 'Open-ended hourly billing', ours: 'Fixed-scope pilot from ₹49,999' },
        ],
    },
    techStack: [
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'Llama', icon: 'Lma' },
        { name: 'Mistral', icon: 'Mis' },
        { name: 'Hugging Face', icon: 'HF' },
        { name: 'vLLM', icon: 'vLLM' },
        { name: 'Ollama', icon: 'OL' },
        { name: 'LangChain', icon: 'LC' },
        { name: 'LangGraph', icon: 'LG' },
        { name: 'LlamaIndex', icon: 'LI' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'Qdrant', icon: 'Qd' },
        { name: 'LangSmith', icon: 'LS' },
        { name: 'Python', icon: 'Py' },
        { name: 'FastAPI', icon: 'API' },
        { name: 'Next.js', icon: 'Nxt' },
        { name: 'AWS', icon: 'AWS' },
    ],
    faqs: [
        {
            question: 'How much does generative AI development cost in India?',
            answer:
                'A generative AI pilot that ships one feature on real data starts at ₹49,999 and takes 2–4 weeks. A production system with several features, integrations and monitoring starts at ₹1,49,999 and takes 6–10 weeks. Enterprise work with private models or fine-tuning is quoted after scoping. GST is extra, and model and hosting usage is billed at cost.',
        },
        {
            question: 'How long does it take to build a generative AI application?',
            answer:
                'A focused pilot goes live in 2–4 weeks. A production system wired into your product, with guardrails, dashboards and a staged rollout, takes 6–10 weeks. The biggest variable is data: clean, digital records keep it short, while scanned documents or scattered sources add a data-preparation phase that we size during the free review.',
        },
        {
            question: 'Which model should we use: OpenAI, Claude, Gemini or open-source?',
            answer:
                'We decide with your eval set, not brand preference. Frontier models from OpenAI, Anthropic and Google lead on complex reasoning and long documents. Smaller and open-source models are often good enough, and far cheaper, for classification, extraction and routing. Many production systems use two: a cheap model for most requests and a stronger one for hard cases.',
        },
        {
            question: 'What does it cost to run an LLM feature every month?',
            answer:
                'Run cost is tokens per request multiplied by requests and the model\'s price, plus hosting. Before build we estimate a rupee cost per request from your real inputs. Then we cut it with prompt caching, shorter context, batch processing for non-urgent jobs and routing easy requests to smaller models. You see usage on a dashboard, billed at cost.',
        },
        {
            question: 'Do we need fine-tuning, or is prompting and RAG enough?',
            answer:
                'Most business use cases do not need fine-tuning. If the model lacks your facts, use retrieval (RAG). If it lacks the task, improve the prompt and examples. Fine-tuning helps when you need a fixed output format, a specific tone or a smaller, cheaper model to match a larger one, and you have hundreds of good examples to train on.',
        },
        {
            question: 'How do you stop the model from making things up?',
            answer:
                'We reduce hallucination at several layers. The model is given your source data and told to answer only from it. Outputs are validated against a schema and checked by rules or a second model. Uncertain cases go to a person. Then we measure the error rate on the eval set, so you know how often it still happens.',
        },
        {
            question: 'Is our data safe, and do you support DPDP Act obligations?',
            answer:
                'Yes. We sign an NDA before seeing data, send models only the minimum fields needed, and keep personal data out of logs. Major API providers do not train on API inputs by default, and we confirm current terms. Where data must stay in India or your cloud, we use regional endpoints or self-hosted models. Our builds support DPDP Act obligations such as consent, purpose limits and deletion.',
        },
        {
            question: 'Who owns the code, prompts and models you build?',
            answer:
                'You do. All code, prompts, eval sets, fine-tuned model weights and documentation are assigned to you on payment, and everything lives in your repositories and cloud accounts. We do not reuse your data or prompts for other clients. If you later move the work in-house or to another vendor, you have everything needed to continue.',
        },
        {
            question: 'Can you add generative AI to our existing app?',
            answer:
                'Yes. We add an AI service beside your existing backend, connect it through your APIs and database, and release it behind a feature flag. Your stack does not need to change, and we read your code before we quote. Typical first features are search, summaries, drafting or document extraction inside screens your users already know.',
        },
        {
            question: 'What is the difference between generative AI and AI agent development?',
            answer:
                'Generative AI features produce something, such as a draft, summary, extracted fields or an answer, for a person or system to use. AI agents go further: they plan steps and call tools to complete a workflow. Many projects start with a generative feature and become an agent later. Our AI agent development page covers the second case.',
        },
        {
            question: 'Do you work with companies outside India?',
            answer:
                'Yes. We are based in India and work remote-first with startups and SMBs in the USA, the UK and elsewhere. You get a few hours of daily overlap with your working day, weekly demos, written updates and the same fixed-scope quote. Contracts include an NDA and full IP assignment.',
        },
        {
            question: 'What support do we get after launch?',
            answer:
                'Pilots include 30 days of post-launch support and production systems include 90 days. That covers bug fixes, prompt adjustments when real usage reveals new failure cases, and monitoring of cost and quality. After that, you can move to a monthly support arrangement or take the work fully in-house with our handover documentation.',
        },
    ],
    customCta: {
        title: 'Have a Generative AI Feature in Mind?',
        subtitle:
            'Book a free 30-minute feasibility review. We will tell you which model fits, what it will cost per request, and whether a pilot is worth it.',
        buttonText: 'Get a free estimate',
        bullets: [
            'A model recommendation tested against your use case',
            'A rough cost per request and monthly run cost',
            'A fixed pilot quote from ₹49,999, or an honest "not yet"',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'RAG development services', href: '/services/rag-development', description: 'Chatbots and search grounded in your company documents, with citations.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'When the feature needs to plan steps and act in your systems.' },
        { label: 'AI consulting', href: '/services/ai-consulting', description: 'Not sure which use case to start with? Begin with a feasibility review.' },
        { label: 'ExamPapers case study', href: '/case-studies/exampapers-ai-exam-prep-platform', description: 'An AI question-generation pipeline with validation as its own stage.' },
        { label: 'Guardrails and evals in production', href: '/blog/ai-agent-guardrails-evals-production', description: 'How we test and guard LLM output before users see it.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
