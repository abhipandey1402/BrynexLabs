import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'saas-development',
    title: 'SaaS development company in India that runs its own SaaS',
    shortTitle: 'SaaS Development',
    badge: 'SaaS Application Development Services',
    description:
        'SaaS development from Brynex Labs, an India-based studio that builds multi-tenant B2B products: architecture, subscription billing, GST invoicing and AI features. We run our own SaaS, Clinizy Care, so we build what we operate. SaaS MVPs start at ₹99,999 (6–10 weeks) and full platforms at ₹2,49,999 (3–5 months), plus GST.',
    cardDescription:
        'Multi-tenant B2B SaaS with Razorpay or Stripe billing and GST invoices, from the team that runs Clinizy Care. From ₹2,49,999.',
    seo: {
        title: 'SaaS Development Company in India | Makers of Clinizy Care',
        metaDescription:
            'SaaS development company in India building multi-tenant B2B SaaS. MVPs from ₹99,999, platforms from ₹2,49,999, fixed scope. We run our own SaaS, Clinizy Care.',
    },
    hook:
        'Plenty of agencies have built a SaaS; few have to keep one running. We run Clinizy Care, a multi-tenant SaaS for Indian clinics, and bring that playbook to your B2B product.',
    answerSummary:
        'Brynex Labs is a SaaS development company in India that builds multi-tenant B2B SaaS products for startups and businesses in India, the US and the UK. A SaaS MVP starts at ₹99,999 (6–10 weeks) and a full multi-tenant platform with subscription billing starts at ₹2,49,999 (3–5 months), plus GST. We also run our own SaaS, Clinizy Care, so we build the same architecture we operate.',
    metrics: [
        { value: '₹2,49,999', label: 'Multi-tenant SaaS from' },
        { value: '3–5 mo', label: 'Full platform build' },
        { value: '100%', label: 'Code & IP ownership' },
    ],
    problemHeading: 'Where SaaS builds go wrong',
    problemSummary:
        'Result: a product that sells in the demo, then costs more to run, support and fix with every customer you add.',
    challenges: [
        "Tenant isolation left to developer discipline, until one query shows a customer another customer's data",
        'Billing bolted on late: no GST invoices, no proration, failed renewals nobody notices',
        "One big customer's import or report slows the app down for everyone else",
        'No audit trail or role model, so the first enterprise security questionnaire stalls the deal',
        'Every new customer needs manual setup from an engineer',
    ],
    solutions: [
        'Tenancy that fits your pricing: shared tables with a fail-closed guard, per-tenant schemas or dedicated enterprise databases',
        'Razorpay billing for Indian customers, Stripe for international: GST-correct invoices, trials, upgrades, failed-payment retries',
        "Background queues for heavy work (imports, PDFs, WhatsApp, email), so one tenant's job never blocks another tenant's screen",
        'Audit logs, role-based access and SSO-ready auth, so you can answer enterprise security reviews',
        'Self-serve onboarding: sign-up, workspace creation, invites and roles without an engineer in the loop',
        'AI features designed in from the start, with per-tenant usage limits and cost tracking',
    ],
    subServices: {
        heading: 'Our SaaS development services',
        subheading: 'From the first version to the platform your customers depend on every day.',
        items: [
            {
                title: 'SaaS MVP development',
                intro: 'Prove the product with real accounts:',
                points: [
                    'One core workflow, sign-up and workspace creation',
                    "Simple plans and payments if you're charging from day one",
                    'Live in 6–10 weeks from ₹99,999',
                    'A data model that grows into multi-tenancy without a rewrite',
                ],
            },
            {
                title: 'Multi-tenant SaaS development',
                intro: 'The architecture that decides your margins:',
                points: [
                    'Pool, bridge or silo tenancy, chosen and written down',
                    'A tenant guard on every read and write that fails closed',
                    'Isolation tested against a real database, not mocks',
                    'Per-tenant settings, branding and feature flags',
                ],
            },
            {
                title: 'Subscription billing and GST invoicing',
                intro: 'Get paid without spreadsheets:',
                points: [
                    'Razorpay subscriptions with UPI AutoPay and card mandates for India',
                    'Stripe Billing for international customers',
                    'GST invoices with CGST/SGST or IGST by place of supply',
                    'Trials, proration, upgrades and failed-payment retries',
                ],
            },
            {
                title: 'B2B SaaS features',
                intro: 'What business buyers ask for:',
                points: [
                    'Roles, permissions and team management',
                    'An audit trail of every change',
                    'SSO with Google Workspace, Microsoft or SAML when deals need it',
                    'An internal admin console for your support team',
                ],
            },
            {
                title: 'AI features inside your SaaS',
                intro: 'AI with a budget and a guardrail:',
                points: [
                    'Copilots, summaries and search over tenant-scoped data',
                    'Usage limits per plan and model cost logged per tenant',
                    'An evaluation set before each release',
                    'Human review wherever a mistake costs money',
                ],
            },
            {
                title: 'SaaS modernisation and scaling',
                intro: 'For products that already have customers:',
                points: [
                    'Move single-tenant installs onto one multi-tenant platform',
                    'Queue heavy jobs and fix slow queries',
                    'Observability: logs, traces and alerts',
                    'Phased migration with no big-bang cutover',
                ],
            },
        ],
    },
    processHeading: 'How we build a SaaS platform in 3–5 months',
    processSummary:
        'This is the shape of a SaaS Platform build. A SaaS MVP compresses the same steps into 6–10 weeks.',
    process: [
        {
            title: 'Weeks 1–2: Discovery and architecture',
            description:
                'Who buys, who uses, how you charge. We decide the tenancy model, draft the data model and roles, and write a short architecture document you keep. The fixed quote is confirmed here.',
        },
        {
            title: 'Weeks 3–4: Design system and core flows',
            description:
                'Figma screens for sign-up, workspace setup, the core workflow and billing, plus a small design system so later screens stay consistent and cheap to build.',
        },
        {
            title: 'Months 2–3: Build the core in sprints',
            description:
                'Auth, tenant context and the tenant guard come first, with isolation tests in CI from the first sprint. Core modules follow, demoed every week on staging.',
        },
        {
            title: 'Months 3–4: Billing, admin and integrations',
            description:
                'Subscriptions, GST invoices, the admin console, email and WhatsApp notifications, and data imports. Slow work moves onto queues with retries and dead-letter handling.',
        },
        {
            title: 'Final 2–3 weeks: Harden and launch',
            description:
                'We load test the busiest screens, run a security review and rehearse a backup restore. Then we set up monitoring and alerts, launch, and onboard your first customers together.',
        },
        {
            title: '90 days after launch: Support and iterate',
            description:
                'Bug fixes, performance tuning and the first round of customer feedback turned into a prioritised roadmap for the next phase.',
        },
    ],
    targetAudience: {
        for: [
            'Founders building a B2B SaaS product for Indian or global customers',
            'Companies turning an internal tool or a service into a subscription product',
            'SaaS teams moving single-tenant client installs onto one platform',
            'Products that need GST invoicing and Indian payment methods built in',
            'US and UK SaaS companies that want a senior team in India',
        ],
        notFor: [
            'You need a marketing website, not a product',
            'You want a white-label clone of an existing SaaS',
            'There is no target customer or pricing idea yet (start with an MVP)',
            'You expect one fixed price for an open-ended roadmap',
        ],
    },
    pricing: {
        heading: 'SaaS development cost in India',
        subheading:
            'Fixed-scope, milestone-billed pricing. You know the full investment before we write code. These are our India prices, plus 18% GST. Outside India you get one fixed quote in USD. Hosting and third-party fees are billed at cost.',
        tiers: [
            {
                name: 'Launch MVP',
                tagline: 'Prove the product with real accounts',
                priceLabel: 'Starting at',
                price: '₹99,999',
                priceIN: '₹99,999',
                period: '/project',
                features: [
                    'One core workflow with sign-up & workspaces',
                    'Next.js web app with polished UI',
                    'Auth, database & cloud deployment',
                    'Live in 6–10 weeks',
                    '30 days of post-launch support',
                ],
                buttonText: 'Scope my SaaS MVP',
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
                    'Razorpay or Stripe subscriptions + GST invoices',
                    'Roles, audit trail & admin console',
                    'CI/CD, automated tests & monitoring',
                    'Live in 3–5 months · 90 days support',
                ],
                buttonText: 'Plan my platform',
            },
            {
                name: 'Enterprise',
                tagline: 'Large accounts, migrations and compliance',
                priceLabel: 'Custom scope',
                price: 'Custom',
                features: [
                    'Dedicated-database tenants for large accounts',
                    'SSO, data residency & security reviews',
                    'Migration from single-tenant installs',
                    'Dedicated senior engineering team',
                    'SLAs & compliance support',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'Free discovery call & architecture review',
            'Fixed quote within 72 hours',
            'Milestone billing · GST extra',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why choose Brynex as your SaaS development company',
        items: [
            {
                title: 'We run a multi-tenant SaaS in production',
                description:
                    "In Clinizy Care, 138 of 171 data models were tenant-scoped by default in November 2026. A 20-case integration suite on a real database proves one clinic can't read another clinic's data.",
            },
            {
                title: 'Indian billing, done properly',
                description:
                    "GST by place of supply, money stored in paise, invoice numbers by financial year, dates computed in IST. We've written up every lesson from building it.",
            },
            {
                title: 'Priced in the open',
                description:
                    'SaaS MVPs from ₹99,999 and full platforms from ₹2,49,999, on the page. A fixed quote within 72 hours of your first call.',
            },
            {
                title: 'Senior engineers only',
                description:
                    '5+ senior engineers with 4+ years of average experience. The people who design your architecture are the people who build it.',
            },
            {
                title: 'Everything is yours',
                description:
                    'Code in your repositories, infrastructure in your cloud account, and 100% of the IP assigned to you from day one.',
            },
        ],
    },
    comparison: {
        heading: 'How we differ from typical SaaS development agencies',
        rows: [
            { typical: 'Tenant isolation as a coding convention', ours: 'A fail-closed tenant guard plus isolation tests in CI' },
            { typical: 'Stripe-only billing that ignores GST and UPI', ours: 'Razorpay and Stripe, with GST-correct invoices' },
            { typical: 'Case studies of apps they no longer touch', ours: 'A live SaaS we operate and are on call for' },
            { typical: 'Everything runs on the request path', ours: 'Queues with dead-letter handling for slow work' },
            { typical: "Infrastructure in the agency's cloud account", ours: 'Your AWS account and your repos from day one' },
            { typical: 'AI features with no cost ceiling', ours: 'Per-tenant AI usage limits and cost tracking' },
        ],
    },
    techStack: [
        { name: 'Next.js', icon: 'Next' },
        { name: 'React', icon: 'Re' },
        { name: 'TypeScript', icon: 'TS' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'NestJS', icon: 'Nest' },
        { name: 'PostgreSQL', icon: 'PG' },
        { name: 'MongoDB', icon: 'MDB' },
        { name: 'Redis', icon: 'Rd' },
        { name: 'Prisma', icon: 'Pr' },
        { name: 'Zod', icon: 'Zod' },
        { name: 'React Native', icon: 'RN' },
        { name: 'Tailwind CSS', icon: 'TW' },
        { name: 'AWS', icon: 'AWS' },
        { name: 'Amazon SQS', icon: 'SQS' },
        { name: 'Docker', icon: 'Dk' },
        { name: 'Terraform', icon: 'Tf' },
        { name: 'GitHub Actions', icon: 'CI' },
        { name: 'Razorpay', icon: 'Rzp' },
        { name: 'Stripe', icon: 'St' },
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Sentry', icon: 'Sen' },
    ],
    faqs: [
        {
            question: 'How much does SaaS development cost in India?',
            answer:
                'A SaaS MVP starts at ₹99,999 and a full multi-tenant SaaS platform at ₹2,49,999, plus 18% GST. Enterprise builds are quoted on scope. What moves the price: user roles, integrations, billing complexity, mobile apps and compliance requirements. After a free discovery call you get a fixed quote within 72 hours, billed by milestone.',
        },
        {
            question: 'How long does it take to build a SaaS product?',
            answer:
                'A SaaS MVP with one core workflow takes 6–10 weeks. A full multi-tenant platform with subscription billing, roles, an admin console and integrations takes 3–5 months. A staging URL is live from the first month, with a demo every week. You can bring in design partners well before the official launch.',
        },
        {
            question: 'What is multi-tenant SaaS, and do I need it?',
            answer:
                "Multi-tenant means all your customers share one application and infrastructure, while each sees only its own data. It keeps hosting and maintenance costs flat as you grow, so most B2B SaaS should be multi-tenant from the start. The real decision is how: shared tables with a tenant guard, a schema per tenant, or a separate database for large enterprise accounts.",
        },
        {
            question: "How do you keep one customer's data away from another's?",
            answer:
                "By making isolation the default in code and proving it with tests. In Clinizy Care, a data-layer plugin adds the tenant filter to every read, write, count and aggregation, and fails closed when no tenant is set. A 20-case integration suite runs against a real database to prove one tenant can't touch another's data. Client builds get the same pattern.",
        },
        {
            question: 'Which tech stack do you use for SaaS development?',
            answer:
                'Our default is Next.js and TypeScript with PostgreSQL on AWS, plus Redis and queues for background work. It is well understood, easy to hire for, and scales a long way as a single codebase. We use MongoDB where the data is document-shaped, as in Clinizy Care, and NestJS when the API needs to grow on its own. Each choice is written down with its trade-off.',
        },
        {
            question: 'Can you handle subscription billing and GST invoicing?',
            answer:
                'Yes. For Indian customers we use Razorpay subscriptions, including UPI AutoPay and card mandates; for international customers, Stripe Billing. Invoices apply CGST and SGST or IGST by place of supply, use financial-year numbering, and store amounts in paise to avoid rounding errors. Trials, upgrades, proration and failed-payment retries are part of the build.',
        },
        {
            question: 'Who owns the code, data and IP?',
            answer:
                "You do, 100%. We sign an NDA up front and the contract assigns all IP to you. The code lives in your repositories and runs in your cloud account from day one. On final payment you hold everything: source, infrastructure, designs and documentation. Your customers' data never sits in our accounts.",
        },
        {
            question: 'Where is the data hosted, and what about the DPDP Act?',
            answer:
                "For Indian customers we default to AWS ap-south-1 (Mumbai), the region Clinizy Care runs in, so personal data stays in India. We build the controls India's DPDP Act points to: encryption in transit, role-based access, audit logs, and consent, export and deletion flows where you need them. Legal compliance stays with your company as the data fiduciary; we give you the controls and the documentation.",
        },
        {
            question: 'What support do you provide after launch?',
            answer:
                'SaaS Platform builds include 90 days of post-launch support and MVPs include 30. That covers bugs, performance issues and small changes as your first customers arrive. After that, most teams either keep us for the next phase, quoted the same fixed-scope way, or take the product in-house with a full handover.',
        },
        {
            question: 'What are your payment terms?',
            answer:
                'Milestone billing, never open-ended hourly. A first payment books the team, and the rest is tied to delivered milestones such as architecture sign-off, the beta on staging and the production launch. GST at 18% is added on Indian invoices, payable by bank transfer or UPI. The milestone split is fixed in your proposal before work begins.',
        },
        {
            question: 'Can you add AI features to our SaaS?',
            answer:
                "Yes, and we design them per tenant. Copilots, summaries, smart search or document extraction see only the current customer's data. Each has usage limits per plan and logs model cost per tenant, so your margins hold. Each feature ships with an evaluation set. For deeper automation, our AI agents team builds tool-using agents inside your product.",
        },
        {
            question: 'Can you migrate our single-tenant product to multi-tenant SaaS?',
            answer:
                'Yes. We map your current installs, design the target tenancy model and migrate in phases. New customers go onto the platform first; existing customers then move one at a time, with their data verified. No big-bang cutover. Migrations are quoted as Enterprise projects after an architecture review, because the effort depends on how far the installs have drifted apart.',
        },
        {
            question: 'Do you work with SaaS companies outside India?',
            answer:
                "Yes. We build for SaaS founders in India, the US and the UK. You get 3–5 hours of overlap with US or UK working hours, written async updates and a live demo every week. Contracts include an NDA and full IP assignment, and we host in US or European AWS regions when your customers' data needs to stay there.",
        },
    ],
    customCta: {
        title: 'Planning a SaaS product?',
        subtitle:
            "Tell us who it's for and how you plan to charge. A senior engineer will reply with an architecture view and a fixed-scope quote within 72 hours.",
        buttonText: 'Get a free SaaS estimate',
        bullets: [
            'Multi-tenant architecture from the team that runs Clinizy Care',
            'Razorpay or Stripe billing with GST-correct invoices',
            'Fixed price, milestone billing, 100% IP ownership',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'How we build and run our own multi-tenant hospital SaaS.' },
        { label: 'How we built a multi-tenant HMS', href: '/blog/how-we-built-multi-tenant-hms-indian-clinics', description: 'Shared collections, a fail-closed tenant guard, and what broke.' },
        { label: 'GST billing engine lessons', href: '/blog/gst-billing-engine-lessons-clinics', description: 'Paise, place of supply and immutable invoices.' },
        { label: 'MVP development', href: '/services/mvp-development', description: 'Start smaller: a Launch MVP from ₹99,999 in 6–10 weeks.' },
        { label: 'Choosing a SaaS tech stack', href: '/blog/choose-right-tech-stack-saas', description: 'The boring stack we default to, and when we change it.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'Tool-using AI agents inside your product.' },
        { label: 'Pricing', href: '/pricing', description: 'Every published price and what moves a quote.' },
    ],
};

export default service;
