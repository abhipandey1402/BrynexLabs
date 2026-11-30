import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'ai-consulting',
    title: 'AI Consulting Services in India, from Strategy to Pilot',
    shortTitle: 'AI Consulting',
    badge: 'AI Strategy & Readiness',
    description:
        'AI consulting services from an India-based studio that also builds: a free 30-minute AI feasibility review, an AI readiness assessment and an implementation roadmap, then a fixed-price pilot to prove it.',
    cardDescription:
        'A free 30-minute AI feasibility review, a readiness assessment and a roadmap written by engineers who build what they recommend.',
    seo: {
        title: 'AI Consulting Services India & AI Strategy | Brynex Labs',
        metaDescription:
            'AI consulting services in India for teams worldwide: a free 30-minute AI feasibility review, readiness assessment and roadmap, then a pilot from ₹49,999.',
    },
    hook:
        'Most AI strategy decks end in a slide called "next steps". Ours end in a pilot. We start with a free 30-minute feasibility review, tell you plainly which ideas are worth building and which are not, and back the plan with engineering, not opinions.',
    answerSummary:
        'Brynex Labs offers AI consulting services in India for companies in India, the USA and the UK: AI strategy, readiness assessments, AI agent feasibility checks and implementation roadmaps, written by engineers who build AI systems in production. It starts with a free 30-minute AI feasibility review. Paid work begins with a fixed-scope pilot from ₹49,999 (GST extra), live in 2–4 weeks; full roadmaps and builds are quoted after scoping.',
    metrics: [
        { value: 'Free', label: '30-min feasibility review' },
        { value: '₹49,999', label: 'Pilots from' },
        { value: '100%', label: 'Roadmap & IP ownership' },
        { value: '5+', label: 'Senior engineers' },
    ],
    problemHeading: 'Why AI Strategy So Often Goes Nowhere',
    problemSummary:
        'Months pass, money is spent on tools and workshops, and nothing reaches production that anyone could measure.',
    challenges: [
        'Leadership wants "an AI strategy", but nobody has listed the specific tasks where AI would save time or money',
        'A long list of use cases, with no way to compare value, feasibility and risk, so the loudest idea wins',
        'Advice from consultants who have never shipped an AI system, so the roadmap ignores data, cost and evaluation',
        'Pilots that start without a definition of done, so they never finish and never get switched off',
        'Uncertainty about data privacy, the DPDP Act and vendor terms stops legal from approving anything',
        'Fear of lock-in: the vendor who writes the strategy also wants to sell you their platform',
    ],
    solutions: [
        'A free 30-minute review that tests one or two ideas against data, risk and cost, and gives you a straight answer',
        'A use-case scorecard that ranks every idea on value, feasibility, risk and how easy the output is to check',
        'A readiness assessment of your data, systems, team and compliance position, with the gaps that block each use case',
        'An AI agent feasibility check: is the task bounded, are the tools available, what does an error cost?',
        'A sequenced implementation roadmap, starting where outputs are easiest to verify, with a definition of done per stage',
        'A vendor-neutral plan that you own outright and can build with us, in-house or with anyone else',
    ],
    subServices: {
        heading: 'Our AI Consulting Services',
        subheading: 'Pick the piece you need, or run them in order from review to pilot.',
        items: [
            {
                title: 'Free AI Feasibility Review (30 min)',
                intro: 'A quick, honest first answer:',
                points: [
                    'One or two ideas tested for data, risk, cost and build-vs-buy',
                    'A plain verdict: build now, fix something first, or do not use AI here',
                    'A rough cost range and the next step, with no obligation',
                ],
            },
            {
                title: 'AI Readiness Assessment',
                intro: 'Where you stand, area by area:',
                points: [
                    'Data: where it lives, how clean it is, who owns it, what you may legally use',
                    'Systems: APIs and integrations an AI feature would need',
                    'People and process: who reviews outputs, who owns the result',
                ],
            },
            {
                title: 'AI Strategy & Use-Case Prioritisation',
                intro: 'From a long list to the right first project:',
                points: [
                    'Workshops with the teams who do the work, not only leadership',
                    'Each idea scored on value, feasibility, risk and verifiability',
                    'A shortlist with the reasoning written down, so the choice survives scrutiny',
                ],
            },
            {
                title: 'AI Agent Feasibility',
                intro: 'Should this be an agent, or ordinary code?',
                points: [
                    'Task mapping: steps, tools, inputs and where judgement is needed',
                    'An autonomy ceiling agreed up front: draft, propose or act',
                    'The cheaper non-agent alternative, priced side by side',
                ],
            },
            {
                title: 'AI Implementation Roadmap',
                intro: 'A plan engineers can actually build:',
                points: [
                    'Sequencing by value and how easy each output is to check',
                    'A shared layer of guardrails, audit logging and evaluation reused by every feature',
                    'Stages from shadow mode to pilot to rollout, with a shutdown rule for each',
                ],
            },
            {
                title: 'Data, Privacy & Vendor Guidance',
                intro: 'So legal and security can say yes:',
                points: [
                    'A data boundary: what may reach a model, under which provider terms',
                    'DPDP Act considerations for consent, purpose limits and deletion',
                    'Model and vendor comparison: OpenAI, Anthropic, Google or open-source',
                ],
            },
        ],
    },
    processHeading: 'How an AI Consulting Engagement Works',
    processSummary: 'Short, concrete steps. You can stop after any of them and keep everything we have produced.',
    process: [
        {
            title: 'Free 30-minute feasibility review',
            description:
                'You describe one or two ideas and the data behind them. We ask hard questions about volume, error cost and who checks the output, then give you a straight verdict and a rough cost range.',
        },
        {
            title: 'Discovery with the people who do the work',
            description:
                'If you go further, we map where the minutes actually go: the front desk, operations, support or finance, task by task, with real examples and real data samples under NDA.',
        },
        {
            title: 'Readiness and scorecard',
            description:
                'Every candidate use case is scored on value, feasibility, risk and verifiability. Data, system and compliance gaps are listed against each one, so the blockers are clear.',
        },
        {
            title: 'Roadmap and definition of done',
            description:
                'A sequenced plan: which use case first, the evaluation bar it must clear to leave pilot, the autonomy limit, the shutdown rule, and what the next stages depend on.',
        },
        {
            title: 'Pilot to prove it',
            description:
                'The top use case is built as a fixed-scope pilot from ₹49,999, live in 2–4 weeks, measured against the bar agreed in the roadmap. Results decide the next step, not enthusiasm.',
        },
    ],
    targetAudience: {
        for: [
            'Founders and leadership teams asked "what is our AI strategy?" with no clear answer yet',
            'Indian SMBs who want to know if AI can save real money in their operations',
            'CTOs choosing between several AI ideas and needing a defensible first pick',
            'Product companies planning AI agents across several products or teams',
            'Teams in regulated areas such as healthcare or finance who need a careful rollout',
        ],
        notFor: [
            'You want a slide deck for a board meeting with no intent to build',
            'You have already chosen a use case and just need it built (see our development pages)',
            'You want someone to rubber-stamp a decision that has already been made',
            'You expect AI to replace a team in a month without process changes',
        ],
    },
    pricing: {
        heading: 'AI Consulting Pricing',
        subheading:
            'Start free, then pay for what proves itself. INR pricing, GST extra, milestone billing:',
        tiers: [
            {
                name: 'Feasibility Review',
                tagline: 'A straight answer in 30 minutes',
                priceLabel: 'No cost',
                price: 'Free',
                priceIN: 'Free',
                features: [
                    '30-minute call with a senior engineer',
                    'One or two AI ideas assessed',
                    'Build now, fix first, or skip it',
                    'Rough cost range and next step',
                    'No obligation, NDA on request',
                ],
                buttonText: 'Book the Free Review',
            },
            {
                name: 'AI Pilot',
                tagline: 'Prove the top use case',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'One use case built on your real data',
                    'Success bar agreed before build',
                    'Evaluation set and guardrails',
                    'Results report with a go or no-go',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a Pilot',
            },
            {
                name: 'Roadmap & Build',
                tagline: 'Strategy, roadmap and delivery',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'AI readiness assessment',
                    'Use-case scorecard and roadmap',
                    'Shared guardrail and evaluation layer',
                    'Staged builds, from ₹1,49,999 per system',
                    'Quarterly roadmap reviews',
                ],
                buttonText: 'Scope a Roadmap',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see your data',
            'Vendor-neutral, model-agnostic advice',
            'You own the roadmap and all deliverables',
        ],
    },
    whyUs: {
        heading: 'Why Teams Choose Brynex for AI Consulting',
        items: [
            {
                title: 'Consultants who build',
                description:
                    'For a healthcare AI platform company, we engineered five products and the AI inside them, then mapped a 24-month roadmap that adds seven agents in the order that is easiest to verify.',
            },
            {
                title: 'We run AI in our own product',
                description:
                    'Clinizy Care, our hospital software, runs 24 automations today and has SayRx, AI voice prescriptions, live as an add-on. Five more AI features are labelled Roadmap until they ship.',
            },
            {
                title: 'We will tell you not to',
                description:
                    'Three of the five products on that healthcare platform run on deterministic engines, because that was the right answer. We recommend AI only where it saves real time at acceptable risk.',
            },
            {
                title: 'Review time counts as cost',
                description:
                    'An AI step that saves ten minutes but needs eight to check has saved little. Our scorecards measure the whole loop, not just the model.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'A team of 5+ engineers with 4+ years average experience. The person on your review call is someone who builds AI systems.',
            },
        ],
    },
    comparison: {
        heading: 'Brynex vs a Typical AI Consulting Firm',
        rows: [
            { typical: 'Paid discovery before any honest answer', ours: 'Free 30-minute feasibility review' },
            { typical: 'A strategy deck with generic use cases', ours: 'A scored shortlist tied to your data and tasks' },
            { typical: 'Advisers who hand off to someone else to build', ours: 'The engineers who advise are the ones who build' },
            { typical: 'Roadmap tied to a platform they resell', ours: 'Vendor-neutral, and you own the roadmap' },
            { typical: 'Pilots with no definition of done', ours: 'Evaluation bar and shutdown rule agreed first' },
            { typical: 'AI recommended everywhere', ours: 'Ordinary code wherever it is the better answer' },
        ],
    },
    techStack: [
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'Llama', icon: 'Lma' },
        { name: 'Hugging Face', icon: 'HF' },
        { name: 'LangGraph', icon: 'LG' },
        { name: 'LangChain', icon: 'LC' },
        { name: 'LlamaIndex', icon: 'LI' },
        { name: 'MCP', icon: 'MCP' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'LangSmith', icon: 'LS' },
        { name: 'n8n', icon: 'n8n' },
        { name: 'Python', icon: 'Py' },
        { name: 'AWS', icon: 'AWS' },
    ],
    faqs: [
        {
            question: 'How much do AI consulting services cost in India?',
            answer:
                'The first step is free: a 30-minute AI feasibility review with a senior engineer. Paid work starts with a fixed-scope AI pilot from ₹49,999, live in 2–4 weeks, which proves the top use case on your real data. Readiness assessments, full roadmaps and multi-system builds are quoted after scoping, with production systems from ₹1,49,999. GST is extra.',
        },
        {
            question: 'What happens in the free 30-minute AI feasibility review?',
            answer:
                'You describe one or two ideas, the data behind them and who would use the result. We ask about volume, the cost of an error and who checks the output. You leave with a plain verdict (build now, fix something first, or do not use AI here), a rough cost range and a suggested next step. There is no obligation.',
        },
        {
            question: 'What is an AI readiness assessment?',
            answer:
                'It is a structured look at whether your organisation can make a specific AI use case work. We review data (location, quality, ownership and legal basis), systems and APIs, the people who would review outputs, and compliance needs such as the DPDP Act. The output is a list of gaps per use case and what it takes to close them.',
        },
        {
            question: 'How do you decide whether an AI agent is feasible?',
            answer:
                'We check five things: the task is bounded and repeatable, the inputs are available digitally, the tools the agent needs have APIs, the output can be checked quickly by a person or rule, and an error costs less than the time saved. If any fail, we price the simpler alternative, often ordinary automation, side by side.',
        },
        {
            question: 'What does an AI implementation roadmap include?',
            answer:
                'A ranked list of use cases with the reasoning, the order to build them in, the shared guardrail, audit and evaluation layer they will reuse, and for each stage: the success bar to leave pilot, the autonomy limit, the shutdown rule and its dependencies. Our healthcare AI platform case study shows a 24-month roadmap built this way.',
        },
        {
            question: 'Do we need clean data before starting with AI?',
            answer:
                'Not perfectly clean, but you need to know where it is and be allowed to use it. Many useful AI features work on messy documents and emails. What blocks projects is data nobody owns, data you lack consent to process, or numbers that live only in spreadsheets on one laptop. The readiness assessment finds these early.',
        },
        {
            question: 'Will you tell us if AI is the wrong answer?',
            answer:
                'Yes. If rules, a better form, a report or simple automation would solve the problem more cheaply and reliably, we say so and price that option. In the healthcare platform we engineered, three of five products run on deterministic engines because that was the right call.',
        },
        {
            question: 'Do we have to hire Brynex to build what you recommend?',
            answer:
                'No. The roadmap, scorecard and assessment are yours to keep and use with any team, in-house or another vendor. We would like to build it, and our pilot pricing makes that easy to test, but the advice is written to stand on its own.',
        },
        {
            question: 'Which AI models and vendors do you recommend?',
            answer:
                'We are vendor-neutral. OpenAI, Anthropic and Google lead on hard reasoning tasks; smaller and open-source models are often enough for extraction, classification and routing, at a fraction of the cost. We compare options on your own examples and factor in price, latency, data terms and whether data must stay in India or your cloud.',
        },
        {
            question: 'How do you handle our data and the DPDP Act during consulting?',
            answer:
                'We sign an NDA before seeing anything, ask for the minimum sample needed, and prefer anonymised examples. The roadmap includes a data boundary for every use case: what personal data may reach a model, under which provider terms, how consent and deletion work, and what stays inside your systems, so your obligations under India\'s DPDP Act are planned in.',
        },
        {
            question: 'How long does an AI strategy and roadmap take?',
            answer:
                'The feasibility review is 30 minutes. A roadmap for one team or product is a matter of weeks, not months; one spanning several products or departments takes longer because we interview the people who do the work. We give you a fixed timeline and quote after the free review, and a pilot then goes live in 2–4 weeks.',
        },
        {
            question: 'Do you offer AI consulting to companies outside India?',
            answer:
                'Yes. We work remote-first with startups and SMBs in the USA, the UK and elsewhere, with a few hours of daily overlap, video workshops and written deliverables. The same free review, NDA, fixed-scope pilot and full ownership of the roadmap apply wherever you are based.',
        },
    ],
    customCta: {
        title: 'Not Sure Where AI Fits in Your Business?',
        subtitle:
            'Book a free 30-minute AI feasibility review with a senior engineer. Bring one or two ideas; leave with a straight answer and a next step.',
        buttonText: 'Book a free feasibility review',
        bullets: [
            'A plain verdict: build now, fix first, or skip it',
            'A rough cost range and build-vs-buy view',
            'A path to a fixed-price pilot from ₹49,999',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'Healthcare AI platform case study', href: '/case-studies/healthcare-ai-platform-agent-roadmap', description: 'Five products engineered, and the 24-month AI agent roadmap that comes next.' },
        { label: 'AI agent readiness checklist', href: '/blog/ai-agent-readiness-checklist', description: 'Check whether a workflow is ready for an AI agent before you spend.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'Where roadmap use cases get built as production agents.' },
        { label: 'Generative AI development', href: '/services/generative-ai-development', description: 'LLM features such as extraction, drafting and copilots.' },
        { label: 'How much do AI agents cost?', href: '/blog/how-much-do-ai-agents-cost-2026', description: 'Build and running costs, explained with real numbers.' },
        { label: 'When to use multi-agent systems', href: '/blog/multi-agent-systems-when-to-use', description: 'Why one well-scoped agent usually beats several.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
