import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'ai-chatbot-development',
    title: 'Custom AI Chatbot Development Company in India',
    shortTitle: 'AI Chatbot Development',
    badge: 'AI Chatbot Development',
    description:
        'Custom AI chatbot development from an India-based product studio: GPT-class chatbots for websites and WhatsApp that answer from your own data, take real actions and hand over to a person when they should.',
    cardDescription:
        'Website and WhatsApp chatbots grounded in your data, with human handover, Hindi and English, and fixed INR pricing.',
    seo: {
        title: 'AI Chatbot Development Company India | Brynex Labs',
        metaDescription:
            'AI chatbot development company in India: custom GPT and WhatsApp chatbots for support and sales, for Indian and global teams. Pilots from ₹49,999 in 2–4 weeks.',
    },
    hook:
        'A chatbot that only says "please contact support" is worse than none. We build custom AI chatbots for your website and WhatsApp that answer from your real data, check orders and bookings in your systems, and pass the conversation to a person with full context when they cannot help.',
    answerSummary:
        'Brynex Labs is an AI chatbot development company in India that builds custom GPT-class chatbots for websites, apps and WhatsApp. The bots answer from your own documents and data, look up orders or bookings through your APIs, reply in English, Hindi or Hinglish, and hand over to a human when needed. Pilots start at ₹49,999 (GST extra) and go live in 2–4 weeks; production chatbots with integrations start at ₹1,49,999 and take 6–10 weeks.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '5+', label: 'Senior engineers' },
    ],
    problemHeading: 'Why Most Business Chatbots Frustrate Customers',
    problemSummary:
        'Customers learn to type "agent" straight away, and your support team handles the same volume plus the bot\'s mistakes.',
    challenges: [
        'Old button-and-keyword bots break the moment a customer phrases a question their own way',
        'GPT bots launched without grounding invent prices, policies and delivery dates with total confidence',
        'The bot can talk but cannot do anything: no order status, no booking, no refund check, so every real request escalates',
        'Handover to a human loses the conversation, and the customer repeats everything from the start',
        'Your customers write on WhatsApp in Hindi, Hinglish or regional English, and the bot only understands formal English',
        'Monthly per-seat or per-conversation fees on chatbot platforms keep rising as volume grows',
    ],
    solutions: [
        'An LLM that understands free-form questions in English, Hindi and Hinglish, scoped tightly to your business',
        'Answers grounded in your help docs, catalogue and policies through RAG, with a refusal when the answer is not there',
        'Tool calls into your systems: order lookup, booking, lead capture, ticket creation and payment links, each with clear limits',
        'Human handover into your helpdesk or inbox with the full transcript and a short summary, so nobody starts again',
        'WhatsApp Business API integration with approved templates, opt-in and opt-out handling, and quiet hours',
        'Code you own and run on your own accounts, so cost grows with model usage, not seats',
    ],
    subServices: {
        heading: 'Our AI Chatbot Development Services',
        subheading: 'Custom chatbots built around the conversations your team handles every day.',
        items: [
            {
                title: 'Customer Support Chatbots',
                intro: 'Resolve the repetitive questions properly:',
                points: [
                    'Answers from your help centre, policies and past resolved tickets',
                    'Order, delivery, refund and account lookups through your APIs',
                    'Ticket creation in Freshdesk, Zendesk or your own system when a person is needed',
                ],
            },
            {
                title: 'WhatsApp AI Chatbot Development',
                intro: 'Meet Indian customers where they already are:',
                points: [
                    'Built on the official WhatsApp Business Platform (Meta Cloud API)',
                    'Template approval, the 24-hour service window and opt-outs handled correctly',
                    'Media handling: photos, PDFs and voice notes where the use case needs them',
                ],
            },
            {
                title: 'Sales & Lead Qualification Bots',
                intro: 'Answer buyers at 11 pm, not next morning:',
                points: [
                    'Product and pricing answers from your live catalogue, not a stale prompt',
                    'Qualifying questions, then leads pushed into HubSpot, Zoho or Salesforce',
                    'Meeting booking and payment links inside the chat',
                ],
            },
            {
                title: 'Booking & Appointment Bots',
                intro: 'For clinics, services and local businesses:',
                points: [
                    'Book, reschedule and cancel against your real calendar or system',
                    'Reminders and confirmations as approved WhatsApp templates',
                    'Anything sensitive or unusual handed to staff, never guessed',
                ],
            },
            {
                title: 'Internal Helpdesk & HR Bots',
                intro: 'Stop answering the same staff questions:',
                points: [
                    'Policy, leave, IT and process questions answered with citations',
                    'Slack or Microsoft Teams deployment with single sign-on',
                    'Access rules respected, so salary or HR files stay private',
                ],
            },
            {
                title: 'Chatbot Rescue & Migration',
                intro: 'Already have a bot nobody likes?',
                points: [
                    'Transcript review to find where conversations fail',
                    'Migration from rule-based or platform bots to an LLM bot you own',
                    'An eval set built from real conversations, so improvement is measured',
                ],
            },
        ],
    },
    processHeading: 'How We Build a Custom AI Chatbot',
    processSummary: 'We design from your real conversations, not from a template.',
    process: [
        {
            title: 'Conversation audit',
            description:
                'We read a sample of your real chats, emails or call notes and group them by intent: what the bot should answer, what it should do, and what must always go to a person.',
        },
        {
            title: 'Scope and guardrails',
            description:
                'We agree the topics the bot covers, the actions it may take, words it must never use, and the exact rules for handover. This becomes the bot\'s written policy.',
        },
        {
            title: 'Knowledge and integrations',
            description:
                'Help docs and policies are indexed for retrieval. Your APIs for orders, bookings or CRM are wrapped as narrow tools with input checks and rate limits.',
        },
        {
            title: 'Test on real conversations',
            description:
                'We replay 100 or more real, anonymised conversations through the bot and score answers, actions and handovers. You review the results before any customer sees it.',
        },
        {
            title: 'Channel launch',
            description:
                'Website widget, WhatsApp, Slack or in-app, released to a share of traffic first. WhatsApp templates are submitted to Meta for approval in parallel.',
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
            'D2C, e-commerce and service businesses selling on WhatsApp',
            'Clinics and local businesses that take bookings over chat',
            'SaaS companies that want an in-app assistant trained on their docs',
            'Teams leaving a chatbot platform to own their bot and their data',
        ],
        notFor: [
            'You want a bot live this week with no testing',
            'There are no help docs, policies or data for the bot to answer from',
            'You plan to send bulk promotional messages on WhatsApp without opt-in',
            'Every conversation needs a judgement only a qualified person can make',
        ],
    },
    pricing: {
        heading: 'AI Chatbot Development Pricing in India',
        subheading:
            'Fixed scope and milestone billing in INR. GST extra. Model, hosting and WhatsApp message charges are billed at cost or paid directly to Meta:',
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
                buttonText: 'Start with a Pilot',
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
                buttonText: 'Scope My Chatbot',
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
                buttonText: 'Talk to an Architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see your chat data',
            'Milestone billing, GST invoice, INR payments',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why Businesses Choose Brynex for AI Chatbot Development',
        items: [
            {
                title: 'WhatsApp API in our own product',
                description:
                    'Clinizy Care, the hospital software we run, uses the Meta Cloud API with approved English and Hindi templates, queued delivery with retries, signed webhooks, quiet hours and opt-outs.',
            },
            {
                title: 'Built for how India types',
                description:
                    'Clinizy ships in English, Hindi and Hinglish, and its Bol notes feature (early access) drafts from Hinglish dictation. We test bots on the language your customers actually use.',
            },
            {
                title: 'Honest about build vs buy',
                description:
                    'If a platform like Yellow.ai, Haptik or BotPenguin fits your volume and needs, we will tell you. We build custom when ownership, integrations or cost make it worth it.',
            },
            {
                title: 'Guardrails, not hope',
                description:
                    'Scoped topics, narrow tools, refusal rules and handover triggers, tested on real conversations before launch.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'A team of 5+ engineers with 4+ years average experience. The people on your scoping call build your bot.',
            },
        ],
    },
    comparison: {
        heading: 'Custom AI Chatbot vs a Chatbot Platform or Basic Bot',
        rows: [
            { typical: 'Keyword menus that break on real questions', ours: 'LLM that understands free-form English, Hindi and Hinglish' },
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
                'A custom AI chatbot pilot on one channel, answering from one knowledge source with human handover, starts at ₹49,999 and takes 2–4 weeks. A production chatbot on website and WhatsApp with order, booking or CRM integrations starts at ₹1,49,999 and takes 6–10 weeks. GST is extra. Model usage and hosting are billed at cost, and WhatsApp message charges are paid to Meta.',
        },
        {
            question: 'How long does it take to build a custom AI chatbot?',
            answer:
                'A pilot goes live in 2–4 weeks. A production chatbot with integrations, multiple channels and a staged rollout takes 6–10 weeks. For WhatsApp, Meta business verification and template approval run alongside the build; if your Meta Business account is not verified yet, start that early, because it can take a few days or longer.',
        },
        {
            question: 'How does a WhatsApp AI chatbot work?',
            answer:
                'Your bot runs on your own WhatsApp Business number through the official WhatsApp Business Platform. When a customer messages you, a 24-hour service window opens and the bot can reply freely. Messages you start, such as reminders, must use templates Meta has approved. We handle the webhook, templates, opt-outs and handover to your team.',
        },
        {
            question: 'What does the WhatsApp Business API cost?',
            answer:
                'Meta bills WhatsApp messaging directly to your WhatsApp Business account, with rates that depend on message category and the customer\'s country. That is separate from our build fee and from model costs. During scoping we estimate your monthly message mix, so you can see the full running cost before launch.',
        },
        {
            question: 'Can the chatbot reply in Hindi and Hinglish?',
            answer:
                'Yes. Current frontier models handle Hindi, Hinglish and Indian English well, and we test the bot on your real customer messages in each language before launch. Our own product, Clinizy Care, runs in English, Hindi and Hinglish, so we design for mixed-language conversations from the start. Other Indian languages are possible; we test them case by case.',
        },
        {
            question: 'What is the difference between an AI chatbot and an AI agent?',
            answer:
                'A chatbot mainly answers questions. An AI agent also takes actions: it checks an order, books a slot or raises a ticket by calling your systems. Most useful business bots sit in between, answering from your knowledge and performing a few well-defined actions with strict limits. Larger multi-step automations belong on our AI agent development page.',
        },
        {
            question: 'Should we use Yellow.ai, Haptik or BotPenguin, or build a custom chatbot?',
            answer:
                'Use a platform if your needs are standard, volume is modest and you are happy with their pricing and data terms. Build custom when you need deep integrations with your own systems, full control of data and prompts, or when platform fees at your volume exceed model costs. We will give you an honest comparison in the free review.',
        },
        {
            question: 'How do you stop the chatbot giving wrong answers?',
            answer:
                'The bot answers only from your approved sources and refuses when they do not cover the question. Prices, stock and order details come from your systems through tool calls, never from the model\'s memory. Topics and actions are scoped in a written policy, and we test the bot on real conversations before launch and review failures every week after.',
        },
        {
            question: 'How does handover to a human agent work?',
            answer:
                'The bot hands over when a customer asks, when it is unsure, or when a topic is on the always-escalate list, such as complaints or medical questions. Your team receives the full transcript and a short summary in your helpdesk, inbox or WhatsApp team inbox, so the customer never has to repeat themselves.',
        },
        {
            question: 'Can the chatbot connect to our CRM, store or booking system?',
            answer:
                'Yes, if the system has an API or a database we can safely read from. Common integrations include HubSpot, Zoho CRM, Salesforce, Shopify, WooCommerce, Freshdesk, Zendesk and custom backends. Each integration is wrapped as a narrow tool with input checks, so the bot can only perform the specific actions you approve.',
        },
        {
            question: 'Is customer data safe, and do you support DPDP Act obligations?',
            answer:
                'Yes. Chat logs and data stay in your cloud accounts, personal details are masked before reaching the model where possible, and major API providers do not train on API inputs by default. We build in consent and opt-out handling, retention limits and deletion on request, which support your obligations under India\'s DPDP Act.',
        },
        {
            question: 'Who owns the chatbot, and what support do we get?',
            answer:
                'You own all code, prompts, test sets and conversation data, deployed in your own accounts. Pilots include 30 days of post-launch support and production chatbots include 90 days, covering fixes, prompt updates and weekly review of failed conversations. After that, choose monthly support or a documented handover to your team.',
        },
    ],
    customCta: {
        title: 'Planning a Website or WhatsApp Chatbot?',
        subtitle:
            'Book a free 30-minute feasibility review. Share a few real customer conversations and we will show you what an AI chatbot could handle, and what it should not.',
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
        { label: 'WhatsApp Business API at clinic scale', href: '/blog/whatsapp-business-api-clinic-scale', description: 'What we learned running WhatsApp messaging in our own product.' },
        { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'The hospital SaaS we build and run, with WhatsApp and 24 automations live.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
