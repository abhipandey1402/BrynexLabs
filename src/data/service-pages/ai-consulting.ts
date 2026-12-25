import type { ServiceDetail } from '../services';
import { sectionsWithCustom } from './section-order';

const service: ServiceDetail = {
    slug: 'ai-consulting',
    title: 'AI consulting services that end in a working pilot',
    shortTitle: 'AI Consulting',
    badge: 'AI Strategy & Readiness',
    description:
        'AI consulting from an India-based studio that also builds what it recommends. We start with a free 30-minute AI feasibility review, then offer an AI readiness assessment and an implementation roadmap. The top use case is then proved with a fixed-price AI proof of concept from ₹49,999.',
    cardDescription:
        'A free 30-minute AI feasibility review, a readiness assessment and a roadmap from engineers who build what they recommend.',
    seo: {
        title: 'AI Consulting Services in India | AI PoC from ₹49,999',
        metaDescription:
            'AI consulting services in India: a free 30-minute feasibility review, AI readiness assessment and roadmap, then an AI proof of concept from ₹49,999.',
    },
    hook:
        'For founders and leadership teams who need a straight answer on AI. A free 30-minute review shows which ideas are worth building, and a fixed-price pilot proves the best one.',
    answerSummary:
        'Brynex Labs offers AI consulting services in India for companies in India, the USA and the UK. Engineers who build production AI systems deliver AI strategy, readiness assessments, AI agent feasibility checks and implementation roadmaps. It starts with a free 30-minute feasibility review. Paid work begins with a fixed-scope pilot, our AI proof of concept, from ₹49,999 (GST extra), live in 2–4 weeks. Full roadmaps and builds are quoted after scoping.',
    metrics: [
        { value: 'Free', label: '30-min feasibility review' },
        { value: '₹49,999', label: 'Pilots from' },
        { value: '100%', label: 'Roadmap & IP ownership' },
        { value: '4+ yrs', label: 'Average engineer experience' },
    ],
    problemHeading: 'Why AI strategy so often goes nowhere',
    problemSummary:
        'Months pass. Money goes on tools and workshops, and nothing measurable reaches production.',
    challenges: [
        'Leadership asks for "an AI strategy", but nobody has listed where AI would save time or money',
        'A long list of use cases and no way to compare them, so the loudest idea wins',
        'Advisers who have never shipped AI, so the roadmap ignores data, cost and evaluation',
        'Pilots with no definition of done, so they never finish and never get switched off',
        'Open questions on data privacy, the DPDP Act and vendor terms stop legal from approving anything',
        'Fear of lock-in, because the vendor writing the strategy also wants to sell you a platform',
    ],
    solutions: [
        'A free 30-minute review that tests one or two ideas on data, risk and cost, with a straight answer',
        'A scorecard that ranks every idea on value, feasibility, risk and how easy outputs are to check',
        'An AI agent feasibility check: is the task bounded, are the tools there, what does an error cost?',
        'A sequenced roadmap that starts where outputs are easiest to verify, with a definition of done per stage',
        'A readiness assessment of data, systems, team and compliance, listing the gaps per use case',
        'A vendor-neutral plan you own outright and can build with us, in-house or with anyone else',
    ],
    subServices: {
        heading: 'Our AI consulting services',
        subheading: 'Pick the piece you need, or run them in order from review to pilot.',
        items: [
            {
                title: 'Free AI feasibility review (30 min)',
                intro: 'A quick, honest first answer:',
                points: [
                    'One or two ideas tested for data, risk, cost and build-vs-buy',
                    'A plain verdict: build now, fix something first, or do not use AI here',
                    'A rough cost range and the next step, with no obligation',
                ],
            },
            {
                title: 'AI readiness assessment',
                intro: 'Where you stand, area by area:',
                points: [
                    'Data: where it lives, how clean it is, who owns it, what you may legally use',
                    'Systems: the APIs and integrations an AI feature would need',
                    'People and process: who reviews outputs and who owns the result',
                ],
            },
            {
                title: 'AI strategy & use-case prioritisation',
                intro: 'From a long list to the right first project:',
                points: [
                    'Workshops with the teams who do the work, as well as leadership',
                    'Each idea scored on value, feasibility, risk and verifiability',
                    'A shortlist with the reasoning written down, so the choice survives scrutiny',
                ],
            },
            {
                title: 'AI agent feasibility',
                intro: 'Should this be an agent, or ordinary code?',
                points: [
                    'Task mapping: steps, tools, inputs and where judgement is needed',
                    'An autonomy ceiling agreed up front: draft, propose or act',
                    'The cheaper non-agent alternative, priced side by side',
                ],
            },
            {
                title: 'AI implementation roadmap',
                intro: 'A plan engineers can actually build:',
                points: [
                    'Use cases ordered by value and by how easy each output is to check',
                    'One shared layer of guardrails, audit logs and evaluation for every feature',
                    'Stages from shadow mode to pilot to rollout, each with a shutdown rule',
                ],
            },
            {
                title: 'Data, privacy & vendor guidance',
                intro: 'So legal and security can say yes:',
                points: [
                    'A data boundary: what may reach a model, under which provider terms',
                    'DPDP Act considerations for consent, purpose limits and deletion',
                    'Model and vendor comparison: OpenAI, Anthropic, Google or open-source',
                ],
            },
        ],
    },
    customSections: [
        {
            id: 'custom-ai-proof-of-concept',
            layout: 'cards',
            heading: 'AI proof of concept: one use case, proved in 2–4 weeks',
            subheading:
                'Our AI PoC is the fixed-scope pilot priced on this page, from ₹49,999 plus GST. It runs on your real data and ends in a go or no-go.',
            items: [
                {
                    title: 'What goes in',
                    description:
                        'One use case from the scorecard, a sample of your real data under NDA, and a named person on your side who can say what a correct output looks like.',
                },
                {
                    title: 'The pass mark comes first',
                    description:
                        'Before any build we agree the bar in writing: accuracy on an evaluation set, cost per task and response time. A proof of concept with no pass mark cannot fail, so it proves nothing.',
                },
                {
                    title: 'What we build',
                    description:
                        'A working version of that one use case, with guardrails and an evaluation set, running on your data. It is written as production code, so a PoC that passes becomes the first release.',
                },
                {
                    title: 'What you get at the end',
                    description:
                        'A results report: scores against the bar, measured running cost, the failure cases we found, and a plain recommendation to build, fix something first, or stop.',
                },
                {
                    title: 'What it leaves out',
                    description:
                        'Several use cases at once, deep integrations and a company-wide rollout. Those follow a pass, as a production build from ₹1,49,999.',
                },
                {
                    title: 'If the answer is no',
                    description:
                        'You keep the code, the evaluation set and the report. A no-go after a few weeks costs far less than learning the same thing at the end of a full build.',
                },
            ],
        },
    ],
    theme: {
        sections: sectionsWithCustom([{ id: 'custom-ai-proof-of-concept', after: 'process', background: 'default' }]),
    },
    processHeading: 'How an AI consulting engagement works',
    processSummary: 'Short, concrete steps. Stop after any of them and keep everything we have produced.',
    process: [
        {
            title: 'Free 30-minute feasibility review',
            description:
                'You describe one or two ideas and the data behind them. We ask hard questions about volume, error cost and who checks the output. You get a straight verdict and a rough cost range.',
        },
        {
            title: 'Discovery with the people who do the work',
            description:
                'If you go further, we map where the minutes actually go in the front desk, operations, support or finance. We work task by task, with real examples and data samples under NDA.',
        },
        {
            title: 'Readiness and scorecard',
            description:
                'We score every candidate use case on value, feasibility, risk and verifiability. Data, system and compliance gaps are listed against each one, so the blockers are clear.',
        },
        {
            title: 'Roadmap and definition of done',
            description:
                'A sequenced plan: which use case goes first, the evaluation bar it must clear to leave pilot, its autonomy limit, its shutdown rule and what later stages depend on.',
        },
        {
            title: 'Pilot to prove it',
            description:
                'We build the top use case as a fixed-scope pilot from ₹49,999, live in 2–4 weeks. It is measured against the bar agreed in the roadmap. Results decide the next step, not enthusiasm.',
        },
    ],
    targetAudience: {
        for: [
            'Founders and leadership teams asked "what is our AI strategy?" with no clear answer yet',
            'Indian SMBs who want to know if AI can save real money in their operations',
            'CTOs choosing between several AI ideas who need a defensible first pick',
            'Product companies planning AI agents across several products or teams',
            'Teams in regulated areas such as healthcare or finance that need a careful rollout',
        ],
        notFor: [
            'You want a slide deck for a board meeting with no intent to build',
            'You have already chosen a use case and just need it built (see our development pages)',
            'You want someone to rubber-stamp a decision that has already been made',
            'You expect AI to replace a team in a month without process changes',
        ],
    },
    pricing: {
        heading: 'AI consulting pricing',
        subheading:
            'Start free, then pay for what proves itself. These are our India prices, GST extra; outside India you get one fixed quote in USD:',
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
                buttonText: 'Book the free review',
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
                buttonText: 'Start with a pilot',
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
                buttonText: 'Scope a roadmap',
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
        heading: 'Why teams choose Brynex for AI consulting',
        items: [
            {
                title: 'Consultants who build',
                description:
                    'For a healthcare AI platform company, we engineered five products and the AI inside them. Then we mapped a 24-month roadmap that adds seven agents, easiest to verify first.',
            },
            {
                title: 'We run AI in our own product',
                description:
                    'Clinizy Care, our hospital software, runs 28 automations today. Its SayRx AI voice prescriptions are live as an add-on. Five more AI features stay labelled Roadmap until they ship.',
            },
            {
                title: 'We will tell you not to',
                description:
                    'Three of the five products on that healthcare platform run on deterministic engines, because that was the right answer. We recommend AI only where it saves real time at acceptable risk.',
            },
            {
                title: 'Review time counts as cost',
                description:
                    'An AI step that saves ten minutes but needs eight to check has saved little. Our scorecards measure the whole loop, checking included.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'Senior engineers with 4+ years of average experience. The person on your review call builds AI systems.',
            },
        ],
    },
    comparison: {
        heading: 'Brynex vs a typical AI consulting firm',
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
                'AI consulting with Brynex starts free, with a 30-minute feasibility review by a senior engineer. Paid work begins with a fixed-scope AI pilot from ₹49,999, live in 2–4 weeks, which proves the top use case on your real data. Readiness assessments, full roadmaps and multi-system builds are quoted after scoping. Production systems start at ₹1,49,999. GST is extra.',
        },
        {
            question: 'What happens in the free 30-minute AI feasibility review?',
            answer:
                'You describe one or two ideas, the data behind them and who would use the result. We ask about volume, the cost of an error and who checks the output. You leave with a plain verdict: build now, fix something first, or do not use AI here. You also get a rough cost range and a suggested next step, with no obligation.',
        },
        {
            question: 'What is an AI proof of concept, and what does yours cost?',
            answer:
                'An AI proof of concept (PoC) is a small build that tests whether one AI use case works on your real data before you fund the full system. Ours is a fixed-scope pilot from ₹49,999 plus GST, live in 2–4 weeks. The pass mark is agreed before the build, and you get a results report with a go or no-go. Production systems start at ₹1,49,999.',
        },
        {
            question: 'What is an AI readiness assessment?',
            answer:
                'An AI readiness assessment is a structured check of whether your organisation can make a specific AI use case work. We review your data (location, quality, ownership and legal basis), systems and APIs, the people who would review outputs, and compliance needs such as the DPDP Act. You get a list of gaps per use case and what it takes to close them.',
        },
        {
            question: 'How do you decide whether an AI agent is feasible?',
            answer:
                'An AI agent is feasible when five things hold. The task is bounded and repeatable. The inputs are available digitally. The tools the agent needs have APIs. A person or a rule can check the output quickly. And an error costs less than the time saved. If any of these fail, we price the simpler alternative, often ordinary automation, side by side.',
        },
        {
            question: 'What does an AI implementation roadmap include?',
            answer:
                'An AI implementation roadmap ranks your use cases, explains the reasoning and sets the order to build them. It defines one shared guardrail, audit and evaluation layer that every use case reuses. For each stage it sets the success bar to leave pilot, the autonomy limit, the shutdown rule and the dependencies. Our healthcare AI platform case study shows a 24-month roadmap built this way.',
        },
        {
            question: 'Do we need clean data before starting with AI?',
            answer:
                'Not perfectly clean, but you need to know where your data is and be allowed to use it. Many useful AI features work on messy documents and emails. What blocks projects is data nobody owns, data you lack consent to process, or numbers that live only in spreadsheets on one laptop. The readiness assessment finds these problems early.',
        },
        {
            question: 'Will you tell us if AI is the wrong answer?',
            answer:
                'Yes. If rules, a better form, a report or simple automation would solve the problem more cheaply and reliably, we say so and price that option. In the healthcare platform we engineered, three of five products run on deterministic engines, because that was the right call.',
        },
        {
            question: 'Do we have to hire Brynex to build what you recommend?',
            answer:
                'No. The roadmap, scorecard and assessment are yours to keep and use with any team, in-house or another vendor. We would like to build it, and our pilot pricing makes that easy to test. But the advice is written to stand on its own.',
        },
        {
            question: 'Which AI models and vendors do you recommend?',
            answer:
                'We are vendor-neutral. OpenAI, Anthropic and Google lead on hard reasoning tasks. Smaller and open-source models are often enough for extraction, classification and routing, at a fraction of the cost. We compare options on your own examples and weigh price, latency, data terms and whether data must stay in India or in your cloud.',
        },
        {
            question: 'How do you handle our data and the DPDP Act during consulting?',
            answer:
                'We sign an NDA before seeing anything, ask for the minimum sample needed and prefer anonymised examples. Every use case in the roadmap gets a data boundary: what personal data may reach a model, under which provider terms, how consent and deletion work, and what stays in your systems. That way your obligations under India\'s DPDP Act are planned in from the start.',
        },
        {
            question: 'How long does an AI strategy and roadmap take?',
            answer:
                'The feasibility review takes 30 minutes. A roadmap for one team or product takes weeks, not months. One that spans several products or departments takes longer, because we interview the people who do the work. We give you a fixed timeline and quote after the free review, and a pilot then goes live in 2–4 weeks.',
        },
        {
            question: 'Do you offer AI consulting to companies outside India?',
            answer:
                'Yes. We work remote-first with startups and SMBs in the USA, the UK and elsewhere, with a few hours of daily overlap, video workshops and written deliverables. The same free review, NDA, fixed-scope pilot and full ownership of the roadmap apply wherever you are based.',
        },
    ],
    customCta: {
        title: 'Not sure where AI fits in your business?',
        subtitle:
            'Book a free 30-minute AI feasibility review with a senior engineer. Bring one or two ideas, and leave with a straight answer and a next step.',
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
        { label: 'AI integration services', href: '/services/ai-integration-services', description: 'Often the first project: one AI feature in software you already run.' },
        { label: 'How much do AI agents cost?', href: '/blog/how-much-do-ai-agents-cost-2026', description: 'Build and running costs, explained with real numbers.' },
        { label: 'When to use multi-agent systems', href: '/blog/multi-agent-systems-when-to-use', description: 'Why one well-scoped agent usually beats several.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
