import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'mvp-development',
    title: 'MVP development company in India: a real product in 6–10 weeks',
    shortTitle: 'MVP Development',
    badge: 'MVP Development Services',
    description:
        'MVP development means building the smallest product that can prove your idea with real users. Brynex Labs is an India-based studio whose senior engineers build production-ready MVPs that people can actually sign up for. A Launch MVP starts at ₹99,999 and goes live in 6–10 weeks, with a fixed quote and 100% code and IP ownership.',
    cardDescription:
        'Production-ready MVPs for startups, live in 6–10 weeks from ₹99,999. Fixed quote, weekly demos, 100% code and IP ownership.',
    seo: {
        title: 'MVP Development Company in India | MVPs from ₹99,999',
        metaDescription:
            'MVP development company in India for startups and product teams. Launch MVPs from ₹99,999, live in 6–10 weeks, with 100% code and IP ownership.',
    },
    hook:
        'For founders who want real users on a real product in about eight weeks. We cut scope to the one journey that proves demand, build on a stack that scales, and hand you every line of code.',
    answerSummary:
        "Brynex Labs is an MVP development company in India that builds production-ready MVPs for founders in India, the US and the UK. A Launch MVP starts at ₹99,999 (GST extra) and goes live in 6–10 weeks. A focused product usually lands around week 8. You get a fixed quote within 72 hours, a demo every week, and 100% of the code and IP.",
    metrics: [
        { value: '₹99,999', label: 'Launch MVP from' },
        { value: '6–10 wks', label: 'Idea to live product' },
        { value: '100%', label: 'Code & IP ownership' },
    ],
    problemHeading: 'Why so many MVPs miss',
    problemSummary:
        'Result: months and lakhs spent, and still no answer to the one question an MVP exists for. Will people use this?',
    challenges: [
        'Scope grows from five features to twenty-five before a single user has tried version one',
        'Cheap builds that pass the demo and break with the first hundred real users',
        'Low quotes that turn into hourly billing for every change request',
        "Code you can't hand to your next engineer: no tests, no docs, credentials committed to the repo",
        "No product analytics, so after launch you still can't tell what users actually did",
    ],
    solutions: [
        "A one-week discovery that finds the journey proving demand and parks the rest on a written 'later' list",
        'Production basics in every build: tests on critical paths, error tracking, backups, secrets kept out of code',
        'A fixed price and signed scope up front, so changes are trade-off conversations, not surprise invoices',
        'A boring, proven stack (Next.js, TypeScript, PostgreSQL) that any good engineer can pick up and scale',
        'Product analytics wired in before launch, so week one of real usage shows what to build next',
        'Weekly demos on a live staging URL from week 3: working software, not status reports',
    ],
    subServices: {
        heading: 'MVP development services: what we build',
        subheading:
            'Every engagement starts from the smallest product that can prove your idea. Here is what that usually includes, and what moves the price.',
        items: [
            {
                title: 'Launch MVP (web app)',
                intro: 'A typical ₹99,999 build covers:',
                points: [
                    'One core user journey built end to end, plus a simple admin view',
                    'Sign-up and login (email, OTP or Google), with roles where needed',
                    'PostgreSQL database, file storage and transactional email',
                    'Product analytics, error tracking and deployment to AWS or Vercel',
                ],
            },
            {
                title: 'What sits outside the starting price',
                intro: 'Common and fine. These just move the quote:',
                points: [
                    'Native iOS and Android apps alongside the web app',
                    'Multi-tenant accounts, team billing or complex permissions',
                    'More than one or two integrations (payment gateway, CRM, ERP, WhatsApp)',
                    'Data migration from an old system, offline mode or a formal compliance review',
                ],
            },
            {
                title: 'AI MVP development',
                intro: 'For products where AI is the point:',
                points: [
                    'LLM features on GPT, Claude or Gemini, chosen per task',
                    'RAG over your documents, with source citations',
                    'A small evaluation set, so you know answer quality before users do',
                    'Model cost tracked per user from week one',
                ],
            },
            {
                title: 'Mobile MVP',
                intro: 'When your users live on their phones:',
                points: [
                    'React Native app for iOS and Android from one codebase',
                    'Push notifications, OTP login and deep links',
                    'App Store and Play Store submission handled',
                    'One backend shared with your web app',
                ],
            },
            {
                title: 'MVP rescue and rebuild',
                intro: "Have a prototype that's stuck?",
                points: [
                    'Code audit with a written fix-or-rebuild recommendation',
                    'Take over from a freelancer or a no-code tool',
                    'Tests and CI added before new features',
                    "Keep what works, replace what doesn't",
                ],
            },
            {
                title: 'From MVP to production',
                intro: 'Once you find traction:',
                points: [
                    'Hardening for reliability, security and observability',
                    'Subscription billing and multi-tenancy when you need them',
                    'Performance work as usage grows',
                    'A clean path into our SaaS development service',
                ],
            },
        ],
    },
    processHeading: 'How we build an MVP in 8 weeks',
    processSummary:
        'This is the common case. A simple MVP can ship in 6 weeks. One with payments, AI features or a mobile app takes closer to 10. Your quote states the realistic date up front.',
    process: [
        {
            title: 'Week 0: Free call and fixed quote',
            description:
                'A 30-minute call with a senior engineer. Within 72 hours you get a written scope, a fixed price, a milestone plan and a list of what is deliberately left out.',
        },
        {
            title: 'Week 1: Discovery and scope lock',
            description:
                'We map the core user journey and pick the one metric that proves demand. We split features into "now" and "later" and draft the data model. You sign off the scope before any code.',
        },
        {
            title: 'Week 2: Design and clickable prototype',
            description:
                'Figma screens for the core flow, clickable end to end. Put it in front of five target users if you can; changes are cheapest this week.',
        },
        {
            title: 'Weeks 3–7: Build sprints with weekly demos',
            description:
                'A staging URL goes live in week 3 and grows every week. You get a live demo each week and can reorder priorities inside the agreed scope.',
        },
        {
            title: 'Week 8: Harden and launch',
            description:
                'Tests on the critical paths, a security pass, analytics checks, backups and the production deploy. You also get handover docs your next engineer can follow.',
        },
        {
            title: 'Weeks 9–12: 30 days of support',
            description:
                'We fix bugs, make small changes and read the first usage data with you. Version two is then based on what users did, not what anyone guessed.',
        },
    ],
    targetAudience: {
        for: [
            'Non-technical founders who need a senior team to own the build',
            'Funded startups that need traction before the next round',
            'Founders in the US and UK who want senior engineers at India rates',
            'Businesses testing a new product line before hiring a full team',
            'Teams with a stuck prototype that needs a production-grade rebuild',
        ],
        notFor: [
            'You want every feature on your roadmap in version one',
            "You need a fixed price but can't commit to a fixed scope",
            'No one on your side can review a demo each week',
            'You are looking for the cheapest possible freelancer',
        ],
    },
    pricing: {
        heading: 'MVP development cost in India',
        subheading:
            'Fixed-scope, milestone-billed pricing. You see the full number before we start. These are our India prices, plus 18% GST. Outside India you get one fixed quote in USD. Hosting and AI model usage are billed at cost.',
        tiers: [
            {
                name: 'Launch MVP',
                tagline: 'Validate your idea with real users',
                priceLabel: 'Starting at',
                price: '₹99,999',
                priceIN: '₹99,999',
                period: '/project',
                features: [
                    'One core user journey, production-ready',
                    'Next.js web app with polished UI',
                    'Auth, database, analytics & cloud deployment',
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
                    'Subscription billing (Razorpay or Stripe) & admin panel',
                    'Web + React Native mobile options',
                    'CI/CD, automated tests & monitoring',
                    'Live in 3–5 months · 90 days support',
                ],
                buttonText: 'Plan my platform',
            },
            {
                name: 'Enterprise',
                tagline: 'Complex products and regulated data',
                priceLabel: 'Custom scope',
                price: 'Custom',
                features: [
                    'Multiple products, roles or business units',
                    'Integrations with ERP, CRM or legacy systems',
                    'Compliance-driven architecture (DPDP Act, audit logs)',
                    'Dedicated senior engineering team',
                    'SLAs and security review',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'Free 30-minute discovery call',
            'Fixed quote within 72 hours',
            'Milestone billing · GST extra',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why founders pick Brynex as their MVP development company',
        items: [
            {
                title: 'We run our own SaaS',
                description:
                    "We build and operate Clinizy Care, a multi-tenant hospital management SaaS. We know what breaks after launch because we're the ones on call for it.",
            },
            {
                title: 'Prices on the page',
                description:
                    'Launch MVPs start at ₹99,999 and SaaS platforms at ₹2,49,999. Many agencies make you sit through three calls for a number. We publish ours.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'A team of 5+ senior engineers with 4+ years of average experience. The person who scopes your MVP is the person who writes its code.',
            },
            {
                title: 'Built to keep, not to throw away',
                description:
                    'Tests, CI and a mainstream stack mean your MVP becomes version two. You should not have to pay for a rewrite the month you find traction.',
            },
            {
                title: 'AI-native from day one',
                description:
                    'AI-assisted engineering helps a small senior team move fast. We can also tell you where an LLM feature helps your product and where it only adds cost.',
            },
        ],
    },
    comparison: {
        heading: 'Brynex vs other ways to build an MVP',
        rows: [
            { typical: 'Freelancer: cheap, but one person and no backup', ours: 'A senior team with shared knowledge of your codebase' },
            { typical: 'No-code: fast to start, hard to scale or hand over', ours: 'Real code in your repo that any engineer can extend' },
            { typical: 'Large agency: juniors build, seniors sell', ours: 'The engineers on the first call build your product' },
            { typical: 'Hourly billing that grows with every change', ours: "Fixed scope and price; changes priced before they're built" },
            { typical: 'Launch day, then silence', ours: '30–90 days of support and a plan for version two' },
            { typical: 'Prices revealed after three calls', ours: 'Starting prices published: ₹99,999 and ₹2,49,999' },
        ],
    },
    techStack: [
        { name: 'Next.js', icon: 'Next' },
        { name: 'React', icon: 'Re' },
        { name: 'TypeScript', icon: 'TS' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'PostgreSQL', icon: 'PG' },
        { name: 'Prisma', icon: 'Pr' },
        { name: 'Tailwind CSS', icon: 'TW' },
        { name: 'React Native', icon: 'RN' },
        { name: 'Supabase', icon: 'Sb' },
        { name: 'AWS', icon: 'AWS' },
        { name: 'Vercel', icon: 'V' },
        { name: 'Docker', icon: 'Dk' },
        { name: 'GitHub Actions', icon: 'CI' },
        { name: 'Razorpay', icon: 'Rzp' },
        { name: 'Stripe', icon: 'St' },
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'PostHog', icon: 'PH' },
        { name: 'Sentry', icon: 'Sen' },
        { name: 'Figma', icon: 'Fig' },
    ],
    faqs: [
        {
            question: 'How much does MVP development cost in India?',
            answer:
                'A Launch MVP from Brynex Labs starts at ₹99,999 and a full SaaS platform at ₹2,49,999, both plus 18% GST. Complex or enterprise products are quoted on scope. The final number depends on user roles, integrations, platforms (web only, or web plus mobile) and any compliance work. After a free 30-minute call, you get a fixed written quote within 72 hours.',
        },
        {
            question: 'Can you build an MVP in 8 weeks?',
            answer:
                'Yes, for most web MVPs. Our Launch MVPs run 6–10 weeks, and a focused product with one core journey usually lands around week 8. That is one week of discovery, one of design, five of build sprints and one of hardening and launch. Payments, AI features or a mobile app push it toward 10 weeks. You get the realistic date in your quote.',
        },
        {
            question: 'What is included in the ₹99,999 Launch MVP?',
            answer:
                'The ₹99,999 Launch MVP covers one core user journey built end to end, a simple admin view, and sign-up and login. It also includes a PostgreSQL database, transactional email, product analytics, error tracking, deployment to AWS or Vercel, and 30 days of support. Native mobile apps, multi-tenant accounts, several integrations and data migration sit outside the starting price. Your quote lists every feature in and out.',
        },
        {
            question: 'What makes an MVP cost more than the starting price?',
            answer:
                'Integrations are usually the biggest driver: each external system, such as a payment gateway, CRM, ERP or WhatsApp, adds build and test time. Next come extra user roles and permissions, a mobile app alongside the web app, AI features that need evaluation, and compliance work such as audit logs. Hosting and AI model usage are billed at cost, separately.',
        },
        {
            question: 'Which tech stack do you use for MVPs, and why?',
            answer:
                "Our default is Next.js and TypeScript on PostgreSQL, deployed on AWS or Vercel, with React Native when you need mobile. It's a boring choice on purpose. It ships fast, it's easy to hire for in India and abroad, and it scales well past an MVP without a rewrite. If your product needs something else, we change it and explain the trade-off in writing.",
        },
        {
            question: 'Who owns the code and IP of my MVP?',
            answer:
                'You do, 100%. We sign an NDA before you share details, and the contract assigns all IP to you. The code lives in your own GitHub or GitLab repository from the first commit. On final payment you hold everything: source code, designs, cloud access and documentation. There is no licence fee and no lock-in.',
        },
        {
            question: 'What support do I get after the MVP launches?',
            answer:
                'Every Launch MVP includes 30 days of post-launch support for bugs, small fixes and help reading your first usage data. SaaS Platform builds include 90 days. After that, you can keep us for the next phase, quoted the same fixed-scope way. Or you can move the product to your own team with a proper handover.',
        },
        {
            question: 'What are your payment terms?',
            answer:
                'We bill by milestone. A first milestone payment books the team. The rest is tied to delivered work, such as the approved prototype, the beta on staging and the production launch. Indian companies get a GST invoice (18% extra) and can pay by bank transfer or UPI. The exact milestone split is written into your proposal.',
        },
        {
            question: 'Do you build MVPs for startups in the US and UK?',
            answer:
                'Yes. We work remotely with founders in India, the US and the UK. International clients get 3–5 hours of daily overlap with US or UK working hours, written async updates and a live demo every week. Contracts include an NDA and full IP assignment, and we can host in a US or European cloud region close to your users.',
        },
        {
            question: 'Where is my MVP hosted, and is it ready for the DPDP Act?',
            answer:
                'For Indian products we default to AWS ap-south-1 (Mumbai), the region we run Clinizy Care in, so personal data stays in India. Every build gets encryption in transit, role-based access and backups. If you handle sensitive personal data, we add audit logs and consent and deletion flows in line with the DPDP Act. We build the controls; your lawyer confirms the legal position.',
        },
        {
            question: 'Can you build an AI MVP?',
            answer:
                "Yes. If AI is your product's core, we build it in from the start. That means LLM features on GPT, Claude or Gemini, RAG over your documents, and an evaluation set so you know answer quality before users do. We track model cost per user from week one. If AI is only a nice-to-have, we usually suggest leaving it for version two.",
        },
        {
            question: 'We already have a prototype or no-code app. Can you take it over?',
            answer:
                "Yes. We start with a short code audit and give you a written recommendation: fix and extend, or rebuild the parts that won't scale. We keep what works, add tests and CI before adding features, and move you off no-code tools once they start limiting you. Rescues are quoted on the same fixed-scope, milestone-billed basis.",
        },
        {
            question: 'Do I need a technical co-founder to work with you?',
            answer:
                "No. Many founders we work with are non-technical. We turn your idea into a scope you can read, explain technical decisions in plain language, and give you a weekly demo you can click through. You do need one decision-maker who answers questions within a day and reviews each demo, because that's what keeps an MVP on schedule.",
        },
    ],
    customCta: {
        title: 'Ready to build your MVP?',
        subtitle:
            'Tell us your idea in a few lines. A senior engineer will reply with their view and a fixed-scope quote within 72 hours.',
        buttonText: 'Get a free MVP estimate',
        bullets: [
            'A production-ready MVP live in 6–10 weeks',
            'Fixed price from ₹99,999, milestone billed',
            '100% code and IP ownership from the first commit',
        ],
    },
    relatedLinks: [
        { label: 'SaaS development', href: '/services/saas-development', description: 'Multi-tenant SaaS platforms with subscription billing, from ₹2,49,999.' },
        { label: 'Software cost estimator', href: '/tools/software-cost-estimator', description: 'Get a rough range for your MVP in two minutes.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published Brynex price, and what moves a quote.' },
        { label: 'From MVP to production: a SaaS roadmap', href: '/blog/mvp-to-production-saas-roadmap', description: 'The five readiness gates between a launch and a product that runs unattended.' },
        { label: 'Choosing a SaaS tech stack', href: '/blog/choose-right-tech-stack-saas', description: 'Why we default to a Next.js and PostgreSQL monolith.' },
        { label: 'ExamPapers case study', href: '/case-studies/exampapers-ai-exam-prep-platform', description: 'An AI exam-prep platform we built end to end.' },
        { label: 'Custom software development', href: '/services/ai-native-software-engineering', description: 'Internal tools, portals, ERP and CRM, and web and mobile apps.' },
    ],
};

export default service;
