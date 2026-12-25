import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'ai-chatbot-development',
    title: 'AI chatbot development company in India: bots that resolve queries',
    shortTitle: 'AI Chatbot Development',
    badge: 'AI Chatbot Development',
    description:
        'Custom AI chatbot development from an India-based product studio. We build GPT-class chatbots for websites, apps and support desks that answer from your own data, take real actions and hand over to a person when they should. Pilots start at ₹49,999.',
    cardDescription:
        'Website, in-app and support chatbots grounded in your data, with human handover, Hindi and English, and fixed INR pricing.',
    seo: {
        title: 'AI Chatbot Development Company in India | From ₹49,999',
        metaDescription:
            'AI chatbot development company in India: custom chatbots for websites, apps and support desks, grounded in your data. Pilots from ₹49,999 in 2–4 weeks.',
    },
    hook:
        'For support and sales teams tired of bots that say "please contact support". Our chatbots answer from your data, check orders and bookings, and hand over to a person with full context.',
    answerSummary:
        'Brynex Labs is an AI chatbot development company in India building custom GPT-class chatbots for websites, apps, support desks and internal teams. The bots answer from your data, look up orders or bookings through your APIs, reply in English, Hindi or Hinglish, and hand over to a human when needed. Pilots start at ₹49,999 (GST extra) and go live in 2–4 weeks. Production chatbots with integrations start at ₹1,49,999 and take 6–10 weeks. WhatsApp bots have their own page.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '4+ yrs', label: 'Average engineer experience' },
    ],
    problemHeading: 'Why most business chatbots frustrate customers',
    problemSummary:
        'Customers learn to type "agent" straight away. Your support team handles the same volume, plus the bot\'s mistakes.',
    challenges: [
        'Button-and-keyword bots break as soon as a customer words a question their own way',
        'Ungrounded GPT bots invent prices, policies and delivery dates with total confidence',
        'Bots that talk but cannot act: no order status, booking or refund check, so every request escalates',
        'Handover to a human loses the conversation, so the customer repeats everything',
        'Customers write in Hindi, Hinglish or regional English, but the bot only understands formal English',
        'Per-seat or per-conversation platform fees that keep rising as volume grows',
    ],
    solutions: [
        'An LLM that understands free-form English, Hindi and Hinglish, scoped tightly to your business',
        'Answers grounded in your help docs, catalogue and policies via RAG, and a refusal when the answer is missing',
        'Tool calls for order lookup, booking, lead capture, tickets and payment links, each with clear limits',
        'Handover into your helpdesk or inbox with the full transcript and a short summary',
        'One bot behind every channel: website widget, in-app, Slack or Teams, and WhatsApp through our dedicated WhatsApp service',
        'Code you own on your own accounts, so cost grows with model usage, not seats',
    ],
    subServices: {
        heading: 'Our AI chatbot development services',
        subheading: 'Custom chatbots built around the conversations your team handles every day.',
        items: [
            {
                title: 'Customer support chatbots',
                intro: 'Resolve the repetitive questions properly:',
                points: [
                    'Answers from your help centre, policies and past resolved tickets',
                    'Order, delivery, refund and account lookups through your APIs',
                    'Ticket creation in Freshdesk, Zendesk or your own system when a person is needed',
                ],
            },
            {
                title: 'In-app assistants for SaaS products',
                intro: 'Help inside the product, where users get stuck:',
                points: [
                    'Answers from your docs and changelog, aware of the screen the user is on',
                    'Account-specific answers through your API, scoped to the signed-in user',
                    'Per-tenant limits and usage tracking, so the assistant has a known cost',
                ],
            },
            {
                title: 'Sales & lead qualification bots',
                intro: 'Answer buyers at 11 pm, not next morning:',
                points: [
                    'Product and pricing answers from your live catalogue, not a stale prompt',
                    'Qualifying questions, then leads pushed into HubSpot, Zoho or Salesforce',
                    'Meeting booking and payment links inside the chat',
                ],
            },
            {
                title: 'Booking & appointment bots',
                intro: 'For clinics, services and local businesses:',
                points: [
                    'Book, reschedule and cancel against your real calendar or system',
                    'Confirmations and reminders by email, SMS or WhatsApp',
                    'Anything sensitive or unusual handed to staff, never guessed',
                ],
            },
            {
                title: 'Internal helpdesk & HR bots',
                intro: 'Stop answering the same staff questions:',
                points: [
                    'Policy, leave, IT and process questions answered with citations',
                    'Slack or Microsoft Teams deployment with single sign-on',
                    'Access rules respected, so salary and HR files stay private',
                ],
            },
            {
                title: 'Chatbot rescue & migration',
                intro: 'Already have a bot nobody likes?',
                points: [
                    'Transcript review to find where conversations fail',
                    'Migration from rule-based or platform bots to an LLM bot you own',
                    'An eval set built from real conversations, so improvement is measured',
                ],
            },
        ],
    },
    processHeading: 'How we build a custom AI chatbot',
    processSummary: 'We design from the conversations your customers already have.',
    process: [
        {
            title: 'Conversation audit',
            description:
                'We read a sample of your real chats, emails or call notes and group them by intent. That shows what the bot should answer, what it should do and what must always go to a person.',
        },
        {
            title: 'Scope and guardrails',
            description:
                'We agree the topics the bot covers, the actions it may take, the words it must never use and the exact handover rules. This becomes the bot\'s written policy.',
        },
        {
            title: 'Knowledge and integrations',
            description:
                'We index your help docs and policies for retrieval. Your order, booking or CRM APIs are wrapped as narrow tools with input checks and rate limits.',
        },
        {
            title: 'Test on real conversations',
            description:
                'We replay 100 or more real, anonymised conversations through the bot and score its answers, actions and handovers. You review the results before any customer sees it.',
        },
        {
            title: 'Channel launch',
            description:
                'We launch on your website, in your app or in Slack, to a share of traffic first. If WhatsApp is one of the channels, its setup and template approval run in parallel.',
        },
        {
            title: 'Monitor and improve',
            description:
                'A dashboard tracks resolution, handover rate, cost and down-voted answers. Each week, failures become new test cases and fixes.',
        },
    ],
    targetAudience: {
        for: [
            'Support teams answering the same questions hundreds of times a week',
            'D2C, e-commerce and service businesses whose website visitors leave with questions unanswered',
            'Clinics and local businesses that take bookings over chat',
            'SaaS companies that want an in-app assistant trained on their docs',
            'Teams leaving a chatbot platform to own their bot and their data',
        ],
        notFor: [
            'You want a bot live this week with no testing',
            'There are no help docs, policies or data for the bot to answer from',
            'WhatsApp is the only channel you need (our WhatsApp chatbot service covers that in full)',
            'Every conversation needs a judgement only a qualified person can make',
        ],
    },
    pricing: {
        heading: 'AI chatbot development pricing in India',
        subheading:
            'Fixed scope and milestone billing. These are our India prices, GST extra; outside India you get one fixed quote in USD. Model and hosting usage is billed at cost; WhatsApp message charges are paid directly to Meta:',
        tiers: [
            {
                name: 'Chatbot Pilot',
                tagline: 'One channel, one job, done well',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                features: [
                    'Website or WhatsApp chatbot',
                    'Answers from one knowledge source with citations',
                    'Human handover by email or inbox',
                    'Tested on your real conversations',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a pilot',
            },
            {
                name: 'Production Chatbot',
                tagline: 'A bot that answers and acts',
                priceLabel: 'Starting at',
                price: '₹1,49,999',
                priceIN: '₹1,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'Website and WhatsApp channels',
                    'Order, booking or CRM integrations',
                    'Helpdesk handover with full context',
                    'English, Hindi and Hinglish',
                    'Live in 6–10 weeks · 90 days support',
                ],
                buttonText: 'Scope my chatbot',
            },
            {
                name: 'Enterprise Conversational AI',
                tagline: 'Many teams, many channels',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'Multiple brands, regions or departments',
                    'Self-hosted or private-cloud models',
                    'Voice and call-centre integrations',
                    'Audit logs and security review',
                    'SLAs and a dedicated senior team',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see your chat data',
            'Milestone billing: GST invoice in India, USD invoice elsewhere',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why businesses choose Brynex for AI chatbot development',
        items: [
            {
                title: 'We run messaging in our own product',
                description:
                    'Clinizy Care, the hospital software we build and operate, sends its patient messages through queues with retries, quiet hours and opt-outs. Running it taught us how messaging systems fail and how to stop one failure reaching a customer.',
            },
            {
                title: 'Built for how India types',
                description:
                    'Clinizy ships in English, Hindi and Hinglish, and its SayRx add-on drafts prescriptions from Hinglish dictation. We test every bot on the language your customers actually use.',
            },
            {
                title: 'Honest about build vs buy',
                description:
                    'If a platform like Yellow.ai, Haptik or BotPenguin fits your volume and needs, we will say so. We build custom when ownership, integrations or cost make it worth it.',
            },
            {
                title: 'Guardrails, not hope',
                description:
                    'Scoped topics, narrow tools, refusal rules and handover triggers, all tested on real conversations before launch.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'Senior engineers with 4+ years of average experience. The people on your scoping call build your bot.',
            },
        ],
    },
    comparison: {
        heading: 'Custom AI chatbot vs a chatbot platform or basic bot',
        rows: [
            { typical: 'Keyword menus that break on real questions', ours: 'An LLM that understands free-form English, Hindi and Hinglish' },
            { typical: 'Generic GPT answers with no grounding', ours: 'Answers from your docs and data, with citations' },
            { typical: 'Talks but cannot act', ours: 'Order, booking and CRM actions through your APIs' },
            { typical: 'Handover that loses the conversation', ours: 'Full transcript and summary passed to your team' },
            { typical: 'Per-seat or per-conversation platform fees', ours: 'Your code, your accounts, usage at cost' },
            { typical: 'Your chat data on someone else\'s platform', ours: 'Data stays in your cloud, under your policies' },
        ],
    },
    techStack: [
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'Llama', icon: 'Lma' },
        { name: 'WhatsApp Cloud API', icon: 'WA' },
        { name: 'LangGraph', icon: 'LG' },
        { name: 'LlamaIndex', icon: 'LI' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'Qdrant', icon: 'Qd' },
        { name: 'Redis', icon: 'Rd' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'Python', icon: 'Py' },
        { name: 'Next.js', icon: 'Nxt' },
        { name: 'HubSpot', icon: 'HS' },
        { name: 'Zoho CRM', icon: 'Zoho' },
        { name: 'Freshdesk', icon: 'FD' },
        { name: 'Slack', icon: 'Slk' },
        { name: 'LangSmith', icon: 'LS' },
    ],
    faqs: [
        {
            question: 'How much does AI chatbot development cost in India?',
            answer:
                'A custom AI chatbot pilot starts at ₹49,999 and takes 2–4 weeks. It covers one channel, one knowledge source and human handover. A production chatbot on website and WhatsApp, with order, booking or CRM integrations, starts at ₹1,49,999 and takes 6–10 weeks. GST is extra. Model usage and hosting are billed at cost, and WhatsApp message charges are paid to Meta.',
        },
        {
            question: 'How long does it take to build a custom AI chatbot?',
            answer:
                'A pilot goes live in 2–4 weeks. A production chatbot with integrations, multiple channels and a staged rollout takes 6–10 weeks. The usual causes of delay are missing help content and slow API access, so we ask for both in the first week.',
        },
        {
            question: 'Do you build WhatsApp chatbots too?',
            answer:
                'Yes, as a separate service, because WhatsApp has its own rules. Meta controls templates, opt-in, the 24-hour reply window and per-message charges. Our WhatsApp chatbot development page covers Cloud API setup, template approval and running costs. The same bot logic can serve your website and WhatsApp once both channels are set up.',
        },
        {
            question: 'Which channels can one chatbot cover?',
            answer:
                'A website widget, your web or mobile app, Slack, Microsoft Teams, email and WhatsApp. We keep one brain behind all of them: the same knowledge, tools and rules, with a thin adapter per channel. That way an answer fixed once is fixed everywhere, and you are not maintaining a separate bot for each channel.',
        },
        {
            question: 'Can the chatbot reply in Hindi and Hinglish?',
            answer:
                'Yes. Current frontier models handle Hindi, Hinglish and Indian English well, and we test the bot on your real customer messages in each language before launch. Our own product, Clinizy Care, runs in English, Hindi and Hinglish, so we design for mixed-language conversations from the start. Other Indian languages are possible, and we test them case by case.',
        },
        {
            question: 'What is the difference between an AI chatbot and an AI agent?',
            answer:
                'A chatbot mainly answers questions. An AI agent also takes actions: it checks an order, books a slot or raises a ticket by calling your systems. Most useful business bots sit in between, answering from your knowledge and performing a few well-defined actions with strict limits. Larger multi-step automations belong on our AI agent development page.',
        },
        {
            question: 'Should we use Yellow.ai, Haptik or BotPenguin, or build a custom chatbot?',
            answer:
                'Use a platform if your needs are standard, volume is modest and you are happy with its pricing and data terms. Build custom when you need deep integrations with your own systems or full control of data and prompts. Custom also wins when platform fees at your volume exceed model costs. We give you an honest comparison in the free review.',
        },
        {
            question: 'How do you stop the chatbot giving wrong answers?',
            answer:
                'The bot answers only from your approved sources and refuses when they do not cover the question. Prices, stock and order details come from your systems through tool calls, never from the model\'s memory. Topics and actions are scoped in a written policy. We test the bot on real conversations before launch and review failures every week after.',
        },
        {
            question: 'How does handover to a human agent work?',
            answer:
                'The bot hands over when a customer asks, when it is unsure, or when a topic is on the always-escalate list, such as complaints or medical questions. Your team receives the full transcript and a short summary in your helpdesk or shared inbox. The customer never has to repeat themselves.',
        },
        {
            question: 'Can the chatbot connect to our CRM, store or booking system?',
            answer:
                'Yes, if the system has an API or a database we can safely read from. Common integrations include HubSpot, Zoho CRM, Salesforce, Shopify, WooCommerce, Freshdesk, Zendesk and custom backends. Each integration is wrapped as a narrow tool with input checks, so the bot can only perform the specific actions you approve.',
        },
        {
            question: 'Is customer data safe, and do you support DPDP Act obligations?',
            answer:
                'Yes. Chat logs and data stay in your cloud accounts, and personal details are masked before reaching the model where possible. Major API providers do not train on API inputs by default. We build in consent and opt-out handling, retention limits and deletion on request, which support your obligations under India\'s DPDP Act.',
        },
        {
            question: 'Who owns the chatbot, and what support do we get?',
            answer:
                'You own all code, prompts, test sets and conversation data, deployed in your own accounts. Pilots include 30 days of post-launch support and production chatbots include 90 days. That covers fixes, prompt updates and a weekly review of failed conversations. After that, choose monthly support or a documented handover to your team.',
        },
    ],
    customCta: {
        title: 'Planning an AI chatbot for support or sales?',
        subtitle:
            'Book a free 30-minute feasibility review. Share a few real customer conversations, and we will show you what an AI chatbot could handle and what it should not.',
        buttonText: 'Get a free estimate',
        bullets: [
            'Which conversations a bot can resolve end to end',
            'Custom build vs chatbot platform, compared honestly',
            'A fixed pilot quote from ₹49,999',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'RAG development services', href: '/services/rag-development', description: 'The retrieval layer that keeps chatbot answers grounded in your documents.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'For multi-step workflows that go beyond answering questions.' },
        { label: 'Customer support AI playbook', href: '/blog/automating-customer-support-ai-agents-playbook', description: 'How to automate support without frustrating customers.' },
        { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development', description: 'AI chatbots on WhatsApp: Cloud API setup, templates, opt-in and running costs.' },
        { label: 'AI integration services', href: '/services/ai-integration-services', description: 'Add AI to the CRM, helpdesk or product you already run.' },
        { label: 'Hire AI developers', href: '/hire-ai-developers', description: 'A dedicated senior engineer on your team instead of a fixed-scope project.' },
        { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'The hospital SaaS we build and run, with 28 automations live.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
