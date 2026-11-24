/**
 * One navigation config for the header (mega menu + mobile drawer) and the
 * footer, so the two can never drift apart. Labels and links only: small enough
 * to ship to the browser. Icons are lucide-react names resolved in the header.
 */
export interface NavItem {
    label: string;
    href: string;
    desc?: string;
    icon?: string;
    badge?: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export const SERVICE_GROUPS: NavGroup[] = [
    {
        title: 'Build with AI',
        items: [
            { label: 'AI agents & automation', href: '/services/ai-agents-automation', desc: 'Agents that run workflows end to end', icon: 'Bot' },
            { label: 'Generative AI & LLM apps', href: '/services/generative-ai-development', desc: 'Copilots and AI features in your product', icon: 'Sparkles' },
            { label: 'RAG development', href: '/services/rag-development', desc: 'Answers from your documents, cited', icon: 'FileSearch' },
            { label: 'AI chatbots', href: '/services/ai-chatbot-development', desc: 'Website and WhatsApp bots with handover', icon: 'MessageSquare' },
            { label: 'AI consulting', href: '/services/ai-consulting', desc: 'Feasibility review and roadmap', icon: 'Lightbulb', badge: 'Free review' },
        ],
    },
    {
        title: 'Build your product',
        items: [
            { label: 'MVP development', href: '/services/mvp-development', desc: 'A launchable first version in 6–10 weeks', icon: 'Rocket' },
            { label: 'SaaS development', href: '/services/saas-development', desc: 'Multi-tenant platforms with billing', icon: 'Layers' },
            { label: 'Custom software', href: '/services/ai-native-software-engineering', desc: 'Web apps, integrations, modernisation', icon: 'Code2' },
            { label: 'Hire AI developers', href: '/hire-ai-developers', desc: 'A senior engineer in your team', icon: 'Users' },
        ],
    },
    {
        title: 'Specialist work',
        items: [
            { label: 'Healthcare software', href: '/services/healthcare-software-development', desc: 'HMS, EMR and clinic software', icon: 'HeartPulse' },
            { label: 'SaaS SEO', href: '/services/saas-seo', desc: 'Search that brings demos, not just traffic', icon: 'TrendingUp' },
        ],
    },
];

export const WORK_ITEMS: NavItem[] = [
    { label: 'Clinizy Care', href: '/case-studies/clinizy-care', desc: 'Our own hospital SaaS, six AI agents', icon: 'Stethoscope' },
    { label: 'RegorTalent', href: '/case-studies/regortalent-ai-recruitment-platform', desc: 'AI interviewing and ATS platform', icon: 'UserSearch' },
    { label: 'ExamPapers', href: '/case-studies/exampapers-ai-exam-prep-platform', desc: 'AI exam-prep and mock tests', icon: 'GraduationCap' },
    { label: 'Healthcare AI platform', href: '/case-studies/healthcare-ai-platform-agent-roadmap', desc: 'Five products and an AI roadmap', icon: 'Network' },
];

export const PRODUCT_ITEMS: NavItem[] = [
    { label: 'Clinizy Care', href: '/products/clinizy-care', desc: 'Hospital software for Indian clinics', icon: 'Building2' },
    { label: 'Healthcare industry', href: '/industries/healthcare', desc: 'What we build for healthcare', icon: 'HeartPulse' },
];

export const RESOURCE_ITEMS: NavItem[] = [
    { label: 'Pricing', href: '/pricing', desc: 'Every published price', icon: 'IndianRupee' },
    { label: 'Cost estimator', href: '/tools/software-cost-estimator', desc: 'A ballpark in two minutes', icon: 'Calculator', badge: 'Free' },
    { label: 'Blog & guides', href: '/blog', desc: 'AI, SaaS and cost guides', icon: 'BookOpen' },
    { label: 'How we work', href: '/how-we-work', desc: 'From first call to launch', icon: 'Workflow' },
];

/** Most useful guides for buyers: linked from the Resources menu and the footer. */
export const POPULAR_GUIDES: NavItem[] = [
    { label: 'How much do AI agents cost?', href: '/blog/how-much-do-ai-agents-cost-2026' },
    { label: 'AI development cost in India', href: '/blog/ai-development-cost-india' },
    { label: 'How to choose an AI development company', href: '/blog/how-to-choose-ai-development-company' },
    { label: 'Outsourcing AI development to India', href: '/blog/outsourcing-ai-development-to-india' },
    { label: 'AI chatbot vs AI agent', href: '/blog/ai-chatbot-vs-ai-agent' },
];

export const COMPANY_ITEMS: NavItem[] = [
    { label: 'About us', href: '/about', desc: 'Who we are and how we build', icon: 'Info' },
    { label: 'AI development in India', href: '/ai-development-company-in-india', desc: 'For Indian and offshore buyers', icon: 'Globe2' },
    { label: 'Careers', href: '/careers', desc: 'Join a small senior team', icon: 'Briefcase' },
    { label: 'Contact', href: '/contact', desc: 'Talk to an engineer', icon: 'Mail' },
];

export const LEGAL_ITEMS: NavItem[] = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
];

/** Trust facts shown in the footer: every one is true on every engagement. */
export const TRUST_FACTS = ['Fixed price, agreed up front', '100% code & IP ownership', 'NDA on request', 'GST invoices for Indian clients'];
