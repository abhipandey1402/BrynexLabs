import type { ServiceDetail } from '../services';
import { sectionsWithCustom } from './section-order';

/*
 * Meta rules on this page (24-hour window, template review, opt-in, per-message
 * pricing, INR billing, messaging limits, Payments API India) were read on
 * Meta's developer documentation on 25 Dec 2026. Re-check them before editing:
 * developers.facebook.com/docs/whatsapp/pricing, /messaging-limits,
 * /overview/getting-opt-in, /updates-to-pricing/new-template-guidelines.
 * Clinizy Care facts come from src/data/products.ts and the clinic-scale post.
 * Clinizy sends notifications on WhatsApp; it does NOT run an AI chatbot there
 * yet (the WhatsApp front desk is Roadmap), so never claim that it does.
 */
const service: ServiceDetail = {
    slug: 'whatsapp-chatbot-development',
    title: 'WhatsApp AI chatbot development and Business API integration',
    shortTitle: 'WhatsApp Chatbot Development',
    badge: 'WhatsApp AI Chatbot & API Integration',
    description:
        'WhatsApp AI chatbot development and WhatsApp Business API integration from Brynex Labs. We connect your own number to Meta\'s Cloud API, get your templates approved, and build an AI chatbot that answers from your data, takes bookings, tracks orders and sends payment links. Pilots start at ₹49,999.',
    cardDescription:
        'An AI chatbot on your own WhatsApp number: Cloud API setup, approved templates, opt-in, and CRM, order and payment integrations.',
    seo: {
        title: 'WhatsApp AI Chatbot & API Integration | From ₹49,999',
        metaDescription:
            'WhatsApp AI chatbot development and WhatsApp Business API integration in India: Cloud API setup, templates, opt-in, CRM and payments. Pilots from ₹49,999.',
    },
    hook:
        'For businesses whose customers already message them on WhatsApp. We put an AI chatbot on your own number that answers from your data, takes bookings, tracks orders and sends payment links, inside Meta\'s rules.',
    answerSummary:
        'A WhatsApp AI chatbot is an assistant on your own WhatsApp Business number. It understands free-form messages, answers from your data and completes tasks such as bookings, order status and payment links. Brynex Labs builds it on the official WhatsApp Business Platform, directly on Meta\'s Cloud API or through the provider you already use. Pilots start at ₹49,999 (GST extra) and go live in 2–4 weeks. Production builds with CRM, order and payment integrations start at ₹1,49,999 and take 6–10 weeks. Meta\'s per-message charges are separate and paid to Meta.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '4+ yrs', label: 'Average engineer experience' },
    ],
    problemHeading: 'Why WhatsApp chatbot projects get stuck',
    problemSummary:
        'The AI model is rarely the hard part. Meta\'s rules, your number and your back-office systems are.',
    challenges: [
        'The bot replies in free text after the 24-hour window has closed, and Meta rejects the message',
        'A reminder template picks up one promotional line, gets filed as marketing, and the monthly bill jumps',
        'The WhatsApp account sits under a vendor\'s Meta login, so changing vendor later becomes a migration project',
        'A menu bot understands "1" and "2" but fails on "kal 5 baje ka slot hai kya?"',
        'Opt-in was assumed and never recorded, so customers block the number and template quality drops',
        'The bot can chat but cannot see orders, stock or bookings, so staff still answer everything by hand',
    ],
    solutions: [
        'A window tracker per customer: free-form AI replies while the 24-hour window is open, an approved template once it has closed',
        'Templates worded to stay in the utility category, with promotions kept in separate, opted-in marketing templates',
        'Your number on the official WhatsApp Business Platform, under your own Meta Business portfolio',
        'An LLM that reads English, Hindi and Hinglish, answers from your own data and refuses when the data is silent',
        'A send queue with retries, signature-checked webhooks, opt-in records and quiet hours',
        'Narrow tools for order lookup, booking, lead capture and payment links, so the bot finishes the task inside the chat',
    ],
    subServices: {
        heading: 'WhatsApp chatbot and API integration services',
        subheading: 'Take one piece or the whole build. Each one works on a number you own.',
        items: [
            {
                title: 'WhatsApp AI chatbot development',
                intro: 'An assistant customers can message like a person:',
                points: [
                    'Understands free-form text in English, Hindi and Hinglish',
                    'Answers from your catalogue, policies and help docs, and refuses when they do not cover the question',
                    'Hands over to your team inbox with the transcript and a short summary',
                ],
            },
            {
                title: 'WhatsApp Business API integration',
                intro: 'The plumbing, done properly:',
                points: [
                    'Meta business verification, display name, number registration and webhook setup',
                    'Direct Meta Cloud API, or integration through your existing provider (BSP)',
                    'Delivered, read and failed status stored against every message',
                ],
            },
            {
                title: 'WhatsApp AI agents that take actions',
                intro: 'When replying is not enough:',
                points: [
                    'Book, reschedule and cancel against your real calendar or system',
                    'Order status, returns and ticket creation through your APIs',
                    'A person approves anything that moves money or changes a record',
                ],
            },
            {
                title: 'Templates, opt-in and policy',
                intro: 'The rules that decide your bill and your reach:',
                points: [
                    'Templates drafted and submitted in English and Hindi, worded to stay utility',
                    'Opt-in stored with its source and date, and opt-outs checked on every send',
                    'Quiet hours and a daily cap per customer, enforced in code',
                ],
            },
            {
                title: 'CRM, order and payment integrations',
                intro: 'So the chat is connected to the business:',
                points: [
                    'Leads and conversations synced to Zoho CRM, HubSpot or Salesforce',
                    'Shopify, WooCommerce or a custom order system for status and returns',
                    'Razorpay payment links in the chat, with a webhook that confirms the payment',
                ],
            },
            {
                title: 'Moving on from a platform or a menu bot',
                intro: 'Already on WhatsApp with a tool that has hit its limit?',
                points: [
                    'A review of your transcripts to find where conversations fail',
                    'A move from keyword menus to an LLM bot on the same number',
                    'A billing-currency and account-ownership check before anything else',
                ],
            },
        ],
    },
    customSections: [
        {
            id: 'custom-cloud-api-or-bsp',
            layout: 'cards',
            heading: 'Direct Meta Cloud API or a BSP: which route fits?',
            subheading:
                'Both use the same official WhatsApp Business Platform. The difference is who sits between you and Meta.',
            items: [
                {
                    title: 'Direct Cloud API',
                    description:
                        'Your server talks to Meta. You pay Meta\'s per-message rates with nothing added, and you control templates, webhooks and data. You also need engineers to run the queue, the monitoring and the access tokens. Our own product, Clinizy Care, works this way.',
                },
                {
                    title: 'Through a BSP',
                    description:
                        'A business solution provider gives you a dashboard, a shared inbox, template tools and support. Most charge a subscription, and some add to Meta\'s message rates, so read the plan. It is a good fit when a non-technical team runs WhatsApp day to day.',
                },
                {
                    title: 'How we decide with you',
                    description:
                        'If you already pay a BSP and your team likes its inbox, we connect the AI through its API and webhooks. If you are starting fresh and have engineers, direct gives you more control. We compare both against your message volumes before you choose.',
                },
            ],
        },
        {
            id: 'custom-meta-rules',
            layout: 'cards',
            heading: 'The Meta rules a WhatsApp chatbot has to follow',
            subheading:
                'Taken from Meta\'s developer documentation, checked on 25 December 2026. Meta changes these, so we re-check them at the start of every project.',
            items: [
                {
                    title: 'The 24-hour service window',
                    description:
                        'When a customer messages or calls you, a 24-hour window opens, and it resets each time they write again. Inside it the bot can reply in free text. Once it closes, only an approved template can reach them.',
                },
                {
                    title: 'Templates and approval',
                    description:
                        'Every template is filed as utility, marketing or authentication and reviewed by Meta. Its documentation says review can take up to 24 hours. A template that mixes an update with a promotion counts as marketing, and Meta can re-file an approved utility template as marketing later.',
                },
                {
                    title: 'Opt-in',
                    description:
                        'Meta requires opt-in before a business messages someone. The opt-in must say the person is agreeing to receive messages and must name your business. We store when and where each opt-in was given.',
                },
                {
                    title: 'Per-message pricing',
                    description:
                        'Meta\'s pricing page says it has charged per delivered message since 1 July 2025. From 1 October 2026, utility templates are charged even inside an open window, and free-form service messages are free only for the first 1,000 per number each month.',
                },
                {
                    title: 'INR billing',
                    description:
                        'Meta required India accounts to move to INR billing by 31 December 2026. From 1 January 2027 it does not deliver messages from accounts still billed in another currency. On an existing number, this is the first thing we check.',
                },
                {
                    title: 'Messaging limits',
                    description:
                        'Meta\'s messaging-limits page gives a new business portfolio 250 unique people in a moving 24 hours for conversations the business starts. Business verification and good-quality sending raise that to 2,000 and beyond. Replies inside a customer\'s open window are not counted.',
                },
            ],
        },
        {
            id: 'custom-platform-or-build',
            layout: 'cards',
            heading: 'WhatsApp chatbot platform or custom build?',
            subheading:
                'Tools such as AiSensy, Interakt, Wati and Gupshup are good at what they are built for. This is how we would choose.',
            items: [
                {
                    title: 'Pick a platform when',
                    description:
                        'You mainly need broadcasts, a shared team inbox and simple menu flows. Setup takes days, a non-technical team can run it, and the fee is predictable at modest volume. We will tell you this on the first call if it applies.',
                },
                {
                    title: 'Pick a custom build when',
                    description:
                        'The bot must read your orders, stock, bookings or patient records, follow your own rules, or live inside your own product. You own the code and the data, and running cost follows usage, not seats or plan tiers.',
                },
                {
                    title: 'The middle path',
                    description:
                        'Keep the platform for its inbox and campaigns, and put a custom AI service behind it through the platform\'s API and webhooks. This works only when the platform passes on the conversation events the AI needs. We check that before recommending it.',
                },
                {
                    title: 'Questions to ask any platform',
                    description:
                        'Who owns the WhatsApp Business Account? Does the plan add a charge on top of Meta\'s message rates? Can you export conversations and opt-in records? What happens to your number and templates if you leave?',
                },
                {
                    title: 'What a custom build costs to run',
                    description:
                        'Three lines: Meta\'s per-message charges, model usage per conversation, and hosting. We estimate all three from your message mix during scoping. Our guide to WhatsApp Business API pricing in India, linked below, explains the message charges.',
                },
            ],
        },
    ],
    theme: {
        sections: sectionsWithCustom([
            { id: 'custom-cloud-api-or-bsp', after: 'subServices', background: 'default' },
            { id: 'custom-meta-rules', after: 'subServices', background: 'muted' },
            { id: 'custom-platform-or-build', after: 'pricing', background: 'muted' },
        ]),
    },
    processHeading: 'How a WhatsApp chatbot build runs',
    processSummary:
        'Meta\'s approvals run on Meta\'s clock, so we start them on day one and build while they are pending.',
    process: [
        {
            title: 'Number and account check',
            description:
                'We check who owns the WhatsApp Business Account, whether the business is verified, which currency it is billed in and whether the number is still in use on the WhatsApp Business app. Problems here cause most launch delays, so we find them first.',
        },
        {
            title: 'Conversation map',
            description:
                'We read a sample of your real chats and sort them into three piles: answer from data, do through a system, always hand to a person. We also mark the messages you start, because those need templates.',
        },
        {
            title: 'Templates and opt-in',
            description:
                'We draft the templates, submit them to Meta and rework any that are rejected or filed as marketing. In parallel we add opt-in capture to your forms, checkout or front desk.',
        },
        {
            title: 'Bot and integrations',
            description:
                'We build the AI layer, connect your CRM, order or booking system through narrow tools, and set up the webhook with signature checks. Sends go through a queue, never straight from a web request.',
        },
        {
            title: 'Test on real conversations',
            description:
                'We replay anonymised real chats through the bot, including Hinglish and typos, and score its answers, actions and handovers. You see the results before any customer does.',
        },
        {
            title: 'Staged launch',
            description:
                'The bot starts with one use case or a share of conversations. We watch delivery failures, handover rate, template quality and cost per conversation, then widen.',
        },
    ],
    targetAudience: {
        for: [
            'D2C and e-commerce brands whose customers ask about orders, returns and COD on WhatsApp',
            'Clinics, salons, coaching centres and service businesses that take bookings over chat',
            'Sales teams that receive leads on WhatsApp at night and reply the next morning',
            'Software companies that want WhatsApp as a channel inside their own product',
            'Businesses that have outgrown a broadcast tool and need the bot to read their own systems',
        ],
        notFor: [
            'You want to message purchased lists or people who never opted in',
            'Broadcasts and a shared inbox are all you need (a platform will be quicker and cheaper)',
            'You expect the bot to give medical, legal or financial advice with no person reviewing it',
            'There is no API, database or export for the bot to read orders, stock or bookings from',
        ],
    },
    pricing: {
        heading: 'WhatsApp chatbot development cost in India',
        subheading:
            'Our build fee is fixed and billed by milestone. These are our India prices, GST extra. Outside India you get one fixed quote in USD. Meta\'s per-message charges and model usage are separate, and we estimate both before you commit:',
        tiers: [
            {
                name: 'WhatsApp Bot Pilot',
                tagline: 'One number, one use case',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                features: [
                    'AI chatbot on your WhatsApp number',
                    'Answers from one knowledge source',
                    'Templates drafted and submitted to Meta',
                    'Handover to your team inbox or email',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a pilot',
            },
            {
                name: 'Production WhatsApp Chatbot',
                tagline: 'A bot that answers and acts',
                priceLabel: 'Starting at',
                price: '₹1,49,999',
                priceIN: '₹1,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'CRM, order or booking integrations',
                    'Payment links and delivery-status webhooks',
                    'Send queue, retries and monitoring',
                    'English, Hindi and Hinglish',
                    'Live in 6–10 weeks · 90 days support',
                ],
                buttonText: 'Scope my WhatsApp bot',
            },
            {
                name: 'Multi-number & Platform',
                tagline: 'Many brands, branches or tenants',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'Several brands, branches or numbers',
                    'WhatsApp built into your own SaaS product',
                    'Per-tenant quotas and credentials',
                    'Voice-note and document handling',
                    'SLAs and a dedicated senior team',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'Your number, your Meta account, your code',
            'Milestone billing: GST invoice in India, USD invoice elsewhere',
            'WhatsApp message charges paid directly to Meta',
        ],
    },
    whyUs: {
        heading: 'Why build your WhatsApp chatbot with Brynex',
        items: [
            {
                title: 'We run WhatsApp in our own product',
                description:
                    'Clinizy Care, the hospital software we build and operate, integrates the Meta Cloud API directly, with no provider in between. It sends approved English and Hindi utility templates for reminders, receipts and reports.',
            },
            {
                title: 'We have met the failure modes',
                description:
                    'In Clinizy Care, messages go through a queue with retries and a dead-letter queue, and webhooks are signature-checked. Routine reminders pass quiet hours, the clinic\'s opt-out list and a daily cap for each message type. Urgent alerts and one-time codes are exempt.',
            },
            {
                title: 'Straight about what is live',
                description:
                    'Clinizy Care sends reminders and reports today, and staff answer patient replies from one shared inbox. It does not run an AI chatbot on WhatsApp yet; a WhatsApp front-desk agent is on its roadmap. The AI layer of your bot uses the methods from our agent work: grounded answers, narrow tools and a test set of real conversations.',
            },
            {
                title: 'Meta\'s reviewers have corrected us',
                description:
                    'Meta filed the first Hindi wording of three Clinizy Care templates as marketing. We reworded them as plain status notices and all three were approved as utility. Your templates are written with that lesson applied.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'Senior engineers with 4+ years of average experience. The people on your scoping call build your bot.',
            },
        ],
    },
    comparison: {
        heading: 'A typical WhatsApp bot build vs how we build it',
        rows: [
            { typical: 'Free-text replies sent after the window has closed', ours: 'Window tracked per customer, with a template fallback' },
            { typical: 'Meta called from inside the web request', ours: 'A queue with retries and a dead-letter queue' },
            { typical: 'Webhooks accepted without checking who sent them', ours: 'Signature checked on the raw body, rejected if it fails' },
            { typical: 'Offers mixed into reminder templates', ours: 'Utility and marketing templates kept apart' },
            { typical: 'Opt-in assumed from a phone number on file', ours: 'Opt-in recorded with source and date, opt-out on every send' },
            { typical: 'Number and account held by the vendor', ours: 'Your Meta Business portfolio, your number, your code' },
        ],
    },
    techStack: [
        { name: 'WhatsApp Cloud API', icon: 'WA' },
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'LangGraph', icon: 'LG' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'Python', icon: 'Py' },
        { name: 'Amazon SQS', icon: 'SQS' },
        { name: 'Redis', icon: 'Rd' },
        { name: 'PostgreSQL', icon: 'PG' },
        { name: 'MongoDB', icon: 'MDB' },
        { name: 'Razorpay', icon: 'Rzp' },
        { name: 'Shopify', icon: 'Shp' },
        { name: 'WooCommerce', icon: 'Woo' },
        { name: 'Zoho CRM', icon: 'Zoho' },
        { name: 'HubSpot', icon: 'HS' },
        { name: 'Salesforce', icon: 'SF' },
        { name: 'Freshdesk', icon: 'FD' },
        { name: 'LangSmith', icon: 'LS' },
    ],
    faqs: [
        {
            question: 'Do you build WhatsApp chatbots for businesses outside India?',
            answer:
                'Yes. We work with companies in the US, the UK, Australia and the Gulf as well as India. You are invoiced in USD without Indian GST, and you get 3–5 hours of overlap with US or UK working hours. Meta charges by the country of the person you message, so we estimate your running cost from Meta\'s rates for your own customers.',
        },
        {
            question: 'How much does a WhatsApp AI chatbot cost in India?',
            answer:
                'There are two costs. Our build fee starts at ₹49,999 for a pilot on one use case, and ₹1,49,999 for a production chatbot with CRM, order or payment integrations, GST extra. The running cost is Meta\'s per-message charges, which you pay Meta directly, plus model usage and hosting at cost. We estimate the monthly figure from your message mix before you sign.',
        },
        {
            question: 'Do we need a BSP such as AiSensy, Interakt, Wati or Gupshup to use the WhatsApp Business API?',
            answer:
                'No. Meta\'s Cloud API can be integrated directly, which is how our own product, Clinizy Care, sends messages. A BSP adds a dashboard, an inbox and support for a fee. If you already use one and it works for your team, we build the AI on top of it instead of replacing it.',
        },
        {
            question: 'What is the difference between the WhatsApp Business app and the WhatsApp Business API?',
            answer:
                'The app is for a person replying by hand from a phone. The API, which Meta calls the WhatsApp Business Platform, lets software send and receive messages on your number. That is what allows a chatbot, your CRM and your order system to work on the same conversations. A chatbot that reads your systems needs the API.',
        },
        {
            question: 'How long do WhatsApp API setup and template approval take?',
            answer:
                'The technical setup takes a few days. Meta\'s steps set the pace: business verification, display-name review and template review, which Meta\'s documentation says can take up to 24 hours per template. Business verification can take a few days or longer, so we start it on day one. A pilot is live in 2–4 weeks and a production build in 6–10 weeks.',
        },
        {
            question: 'What can the bot send after the 24-hour window closes?',
            answer:
                'Only templates that Meta has approved. The window opens when the customer messages you and resets each time they write. So the bot answers freely while the customer is active, and a follow-up the next day, such as a payment reminder, goes out as a template. We design every flow around this rule so that no message fails without anyone noticing.',
        },
        {
            question: 'Why can a new WhatsApp account only start conversations with 250 people a day?',
            answer:
                'Meta gives every new business portfolio a starting limit of 250 unique people in a moving 24 hours, according to its messaging-limits documentation. The limit covers conversations the business starts. It rises to 2,000 after business verification, or after a record of good-quality sending, and can grow from there. Replies to customers who message you first are not counted, so an inbound chatbot is rarely held back by it.',
        },
        {
            question: 'How do you handle opt-in and opt-out on WhatsApp?',
            answer:
                'We capture opt-in where the customer already gives you their number: a checkout tick box, a website form, a QR code at the counter or their first message to you. We store the wording, time and source. Opt-outs are checked on every send, and we can make a STOP reply update the list automatically. Indian numbers are matched in every format, with or without +91.',
        },
        {
            question: 'Can the chatbot take payments on WhatsApp?',
            answer:
                'Yes. The simplest route is a Razorpay payment link sent in the chat, with a webhook that confirms the payment and updates the order. Meta also documents a Payments API for India that supports UPI and gateways such as Razorpay and PayU inside the chat, subject to eligibility. We start with the link and add in-chat payments when the volume justifies the extra setup.',
        },
        {
            question: 'Can the bot understand Hindi, Hinglish and voice notes?',
            answer:
                'Yes for text. Current models handle Hindi, Hinglish and Indian English well, and we test on your real customer messages before launch. A voice note is downloaded from Meta, transcribed and then handled like text, with a handover to staff when the audio is unclear. Our own product ships in English, Hindi and Hinglish, so mixed-language input is the normal case for us.',
        },
        {
            question: 'What is the difference between a WhatsApp AI chatbot and a WhatsApp AI agent?',
            answer:
                'A chatbot answers questions. An agent also completes tasks: it books the slot, raises the return or sends the payment link by calling your systems. Most useful WhatsApp builds do a little of both. We start with answers and one or two safe actions, then add more once the test results support it.',
        },
        {
            question: 'Can our WhatsApp number get restricted?',
            answer:
                'Yes, if it messages people who did not opt in or sends templates that customers block or report. Meta\'s documentation says templates are paused after recurring negative feedback or low read rates. We lower the risk with recorded opt-in, utility-only wording, a daily cap per customer and a regular check on template quality. No vendor can promise that Meta will never act.',
        },
        {
            question: 'Can you add WhatsApp messaging to our own SaaS product?',
            answer:
                'Yes. We did this in Clinizy Care, where clinics send from a shared platform number by default or connect their own WhatsApp Business Account. That needs per-tenant quotas, encrypted credentials and a fallback sender. It also needs limits that stop one busy tenant using up the reach Meta allows the whole portfolio. We can build the same layer into your product.',
        },
        {
            question: 'Who owns the number, the WhatsApp Business Account and the code?',
            answer:
                'You do. The WhatsApp Business Account sits in your own Meta Business portfolio and the number stays yours. The code, prompts and conversation data live in your repository and cloud accounts. If you stop working with us, nothing has to be moved.',
        },
    ],
    customCta: {
        title: 'Planning a WhatsApp AI chatbot?',
        subtitle:
            'Book a free 30-minute review. Tell us what customers ask on WhatsApp today and which systems hold the answers. We will say whether a platform or a custom build fits, and what it would cost to run each month.',
        buttonText: 'Get a free estimate',
        bullets: [
            'Direct Cloud API vs your current provider, compared',
            'A monthly running-cost estimate from your message mix',
            'A fixed pilot quote from ₹49,999',
        ],
    },
    relatedLinks: [
        { label: 'WhatsApp Business API pricing in India', href: '/blog/whatsapp-business-api-pricing-india', description: 'What Meta charges per message, and how to estimate a monthly bill.' },
        { label: 'AI chatbot development', href: '/services/ai-chatbot-development', description: 'Website, in-app and support chatbots built on the same foundations.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'For multi-step workflows that go beyond a conversation.' },
        { label: 'AI integration services', href: '/services/ai-integration-services', description: 'Add AI to the CRM, ERP or helpdesk you already run.' },
        { label: 'WhatsApp Business API for clinics', href: '/blog/whatsapp-business-api-clinic-scale', description: 'Templates, queues, quotas and webhooks from running WhatsApp in Clinizy Care.' },
        { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'The hospital SaaS we build and run, with WhatsApp built in.' },
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price in one place, and what changes a quote.' },
    ],
};

export default service;
