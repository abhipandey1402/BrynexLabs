/**
 * Public price list: one source for /pricing, the cost estimator and llms.txt.
 * Figures MUST match the tiers in src/data/services.ts (INR is canonical; only
 * dedicated-engineer staff augmentation is quoted in USD for international
 * clients). GST (18%) is extra on INR invoices.
 */
export interface PricePackage {
    id: string;
    name: string;
    service: string;
    serviceHref: string;
    /** Display price, e.g. "₹49,999". */
    price: string;
    /** Numeric value for schema (INR unless currency says otherwise). */
    amount: number | null;
    currency: 'INR' | 'USD';
    unit: 'project' | 'month';
    from: boolean;
    timeline: string;
    bestFor: string;
    includes: string[];
}

export const PRICE_PACKAGES: PricePackage[] = [
    {
        id: 'agent-pilot',
        name: 'AI Agent Pilot',
        service: 'AI agent development',
        serviceHref: '/services/ai-agents-automation',
        price: '₹49,999',
        amount: 49999,
        currency: 'INR',
        unit: 'project',
        from: true,
        timeline: '2–4 weeks',
        bestFor: 'Proving ROI on one workflow before a bigger build',
        includes: ['One workflow automated end to end', 'RAG over one knowledge source', 'Evaluation suite and guardrails', '30 days of post-launch support'],
    },
    {
        id: 'agent-production',
        name: 'Production AI Agent System',
        service: 'AI agent development',
        serviceHref: '/services/ai-agents-automation',
        price: '₹1,49,999',
        amount: 149999,
        currency: 'INR',
        unit: 'project',
        from: true,
        timeline: '6–10 weeks',
        bestFor: 'Multi-step agents wired into your CRM, database and APIs',
        includes: ['Multi-step, tool-using agent workflows', 'API, database and CRM integrations', 'Multi-agent orchestration where it helps', 'Observability and cost monitoring', '90 days of support'],
    },
    {
        id: 'mvp',
        name: 'Launch MVP',
        service: 'MVP & SaaS development',
        serviceHref: '/services/mvp-development',
        price: '₹99,999',
        amount: 99999,
        currency: 'INR',
        unit: 'project',
        from: true,
        timeline: '6–10 weeks',
        bestFor: 'Founders validating a product with real users',
        includes: ['Core feature set, production-ready', 'Next.js web app with polished UI', 'Auth, database and cloud deployment', '30 days of post-launch support'],
    },
    {
        id: 'saas-platform',
        name: 'SaaS Platform',
        service: 'Custom software & SaaS',
        serviceHref: '/services/ai-native-software-engineering',
        price: '₹2,49,999',
        amount: 249999,
        currency: 'INR',
        unit: 'project',
        from: true,
        timeline: '3–5 months',
        bestFor: 'Products ready to onboard paying customers',
        includes: ['Multi-tenant architecture and data isolation', 'Subscription billing and admin panel', 'CI/CD, automated tests and monitoring', '90 days of support'],
    },
    {
        id: 'saas-seo',
        name: 'SaaS SEO Growth Retainer',
        service: 'SaaS SEO',
        serviceHref: '/services/saas-seo',
        price: '₹50,000',
        amount: 50000,
        currency: 'INR',
        unit: 'month',
        from: true,
        timeline: 'Ongoing monthly retainer',
        bestFor: 'B2B SaaS that wants demos and pipeline from organic search',
        includes: ['BOFU keyword and content strategy', 'Technical SEO and AI-search (GEO) optimisation', 'Programmatic pages where they fit', 'Conversion-rate optimisation'],
    },
    {
        id: 'dedicated-engineer',
        name: 'Dedicated AI Engineer',
        service: 'Hire AI developers',
        serviceHref: '/hire-ai-developers',
        price: '$3,000',
        amount: 3000,
        currency: 'USD',
        unit: 'month',
        from: true,
        timeline: 'Start within 72 hours',
        bestFor: 'International teams that want a senior engineer embedded full-time',
        includes: ['Senior engineer working only on your product', '3–5 hours overlap with US or UK hours', 'Replacement in the first two weeks if not a fit', 'NDA and full IP transfer'],
    },
];

/** What moves a quote up or down: used on /pricing and in the estimator. */
export const PRICE_DRIVERS: { factor: string; effect: string }[] = [
    { factor: 'Number of integrations', effect: 'Each external system (CRM, ERP, payments, WhatsApp, EHR) adds build and test time. This is usually the biggest driver.' },
    { factor: 'Data quality', effect: 'Clean, structured data keeps AI work cheap. Scanned PDFs, spreadsheets and inconsistent records add a data-preparation phase.' },
    { factor: 'Accuracy and risk tolerance', effect: 'An agent that drafts for a human to approve is far cheaper than one that acts on its own in finance or healthcare.' },
    { factor: 'Compliance', effect: 'DPDP Act, HIPAA-style controls, audit logs or on-premise hosting add architecture and review work.' },
    { factor: 'Platforms', effect: 'Web only is the baseline. Adding mobile apps, offline mode or multiple user roles adds scope.' },
    { factor: 'Run costs', effect: 'Model (LLM) calls, hosting and monitoring are billed separately at cost, so you see what production really costs.' },
];
