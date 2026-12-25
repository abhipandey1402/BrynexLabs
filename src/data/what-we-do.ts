/**
 * What Brynex Labs does, in words anyone understands: the circle in the
 * homepage hero. Order matters: it runs clockwise from the top, AI work down
 * the right side, products and people up the left.
 *
 * `examples` show how the same service looks in three different industries.
 * They describe possible uses, never past clients. Prices come from the public
 * price list so the two cannot drift.
 */
import { PRICE_PACKAGES } from './pricing';

export interface WhatWeDo {
    id: string;
    icon: string;
    /** What the visitor wants done. */
    title: string;
    text: string;
    /** Price and time, in one line. */
    terms: string;
    link: { label: string; href: string };
    examples: { industry: string; use: string }[];
}

function terms(id: string): string {
    const p = PRICE_PACKAGES.find((x) => x.id === id);
    if (!p) throw new Error(`Unknown price package: ${id}`);
    return p.unit === 'month' ? `From ${p.price} a month` : `From ${p.price} in India, ${p.timeline}`;
}

export const WHAT_WE_DO: WhatWeDo[] = [
    {
        id: 'automate',
        icon: 'Bot',
        title: 'Automate repeat work',
        text: 'An AI agent does the routine steps, and asks a person when it is not sure.',
        terms: terms('agent-pilot'),
        link: { label: 'AI agents', href: '/services/ai-agents-automation' },
        examples: [
            { industry: 'Retail', use: 'Handles returns and refunds' },
            { industry: 'Accounting', use: 'Matches invoices to orders' },
            { industry: 'Logistics', use: 'Tells customers about delays' },
        ],
    },
    {
        id: 'answer',
        icon: 'MessageSquare',
        title: 'Answer customers',
        text: 'A chat assistant answers common questions and passes the rest to your team.',
        terms: terms('agent-pilot'),
        link: { label: 'AI chatbots', href: '/services/ai-chatbot-development' },
        examples: [
            { industry: 'Hotels', use: 'Rooms, rates and check-in times' },
            { industry: 'Education', use: 'Courses, fees and admissions' },
            { industry: 'Insurance', use: 'How to make a claim' },
        ],
    },
    {
        id: 'whatsapp',
        icon: 'MessageCircle',
        title: 'Work on WhatsApp',
        text: 'Customers book, order and get updates in an app they use every day.',
        terms: terms('agent-pilot'),
        link: { label: 'WhatsApp chatbots', href: '/services/whatsapp-chatbot-development' },
        examples: [
            { industry: 'Clinics', use: 'Books and reminds patients' },
            { industry: 'Restaurants', use: 'Takes orders and reservations' },
            { industry: 'Real estate', use: 'Arranges property visits' },
        ],
    },
    {
        id: 'documents',
        icon: 'FileSearch',
        title: 'Search your documents',
        text: 'Ask a question in plain words. Get the answer, with the page it came from.',
        terms: terms('agent-pilot'),
        link: { label: 'RAG development', href: '/services/rag-development' },
        examples: [
            { industry: 'Legal', use: 'Finds a clause in old contracts' },
            { industry: 'Manufacturing', use: 'Finds the step in a manual' },
            { industry: 'HR teams', use: 'Answers policy questions' },
        ],
    },
    {
        id: 'integrate',
        icon: 'Plug',
        title: 'Add AI to your software',
        text: 'We build AI into the tools you already have, so nobody has to switch.',
        terms: terms('agent-pilot'),
        link: { label: 'AI integration', href: '/services/ai-integration-services' },
        examples: [
            { industry: 'Sales', use: 'Writes call notes into the CRM' },
            { industry: 'Finance', use: 'Reads bills into the ERP' },
            { industry: 'Recruitment', use: 'Sums up each application' },
        ],
    },
    {
        id: 'mvp',
        icon: 'Rocket',
        title: 'Launch a first version',
        text: 'Your idea becomes a working product that real people can use.',
        terms: terms('mvp'),
        link: { label: 'MVP development', href: '/services/mvp-development' },
        examples: [
            { industry: 'Startups', use: 'A marketplace for first users' },
            { industry: 'Fitness', use: 'Class bookings and memberships' },
            { industry: 'Education', use: 'A practice-test app' },
        ],
    },
    {
        id: 'saas',
        icon: 'Layers',
        title: 'Build a SaaS platform',
        text: 'One product for many customers, with accounts, roles and payments built in.',
        terms: terms('saas-platform'),
        link: { label: 'SaaS development', href: '/services/saas-development' },
        examples: [
            { industry: 'Healthcare', use: 'Software for many clinics' },
            { industry: 'Property', use: 'Rent and repairs in one place' },
            { industry: 'HR', use: 'Attendance and payroll' },
        ],
    },
    {
        id: 'custom',
        icon: 'Code2',
        title: 'Get custom software',
        text: 'Apps made around the way you work, or an old system rebuilt.',
        terms: terms('mvp'),
        link: { label: 'Custom software', href: '/services/ai-native-software-engineering' },
        examples: [
            { industry: 'Wholesale', use: 'A portal for stock and orders' },
            { industry: 'Construction', use: 'Site reports from a phone' },
            { industry: 'Nonprofits', use: 'Donations and volunteers' },
        ],
    },
    {
        id: 'engineers',
        icon: 'Users',
        title: 'Add an engineer',
        text: 'A senior AI engineer joins your team and works in your tools.',
        terms: terms('dedicated-engineer'),
        link: { label: 'Hire AI developers', href: '/hire-ai-developers' },
        examples: [
            { industry: 'Software', use: 'Ships features from your backlog' },
            { industry: 'Agencies', use: 'Builds AI work for your clients' },
            { industry: 'Fintech', use: 'Adds AI skills to the team' },
        ],
    },
    {
        id: 'start',
        icon: 'Lightbulb',
        title: 'Find where to start',
        text: 'Tell us the problem. We say if it is worth building, and roughly what it costs.',
        terms: 'Free 30-minute review',
        link: { label: 'AI consulting', href: '/services/ai-consulting' },
        examples: [
            { industry: 'Shops', use: 'Which task to automate first' },
            { industry: 'Large firms', use: 'What to do with years of data' },
            { industry: 'Founders', use: 'What to leave out of version one' },
        ],
    },
];

/** Promises a visitor can check on the linked page. */
export const TRUST_POINTS: { title: string; text: string; href: string }[] = [
    { title: 'Price agreed first', text: 'You get a fixed quote before any work starts.', href: '/pricing' },
    { title: 'You own everything', text: 'The code and the rights to it are yours, by contract.', href: '/security-and-contracts' },
    { title: 'Senior engineers only', text: 'The person who plans your project also builds it.', href: '/how-we-work' },
    { title: 'Real products, shipped', text: 'See Clinizy Care, RegorTalent and ExamPapers.', href: '/case-studies' },
];
