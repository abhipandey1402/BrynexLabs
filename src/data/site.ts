/**
 * Site-wide contact channels and conversion config. One place to change the
 * WhatsApp number, the lead-form options and the hero's service links.
 */

/** Sales line (WhatsApp + calls). E.164 without "+", as wa.me expects. */
export const SITE_WHATSAPP_NUMBER = '917673071402';
export const SITE_PHONE_DISPLAY = '+91 76730 71402';
export const SITE_PHONE_E164 = '+917673071402';

/** Response promise, used everywhere it is stated (keep wording consistent). */
export const REPLY_TIME = 'within 2 hours';
export const SUPPORT_HOURS = 'every day, 8 am–11 pm IST';
/** schema.org hours for ContactPoint.hoursAvailable (times are IST). */
export const SUPPORT_HOURS_SCHEMA = {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '23:00',
};

export function whatsappHref(message?: string): string {
    const base = `https://wa.me/${SITE_WHATSAPP_NUMBER}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Hero quick-links: descriptive anchors into each money page. */
export const HERO_SERVICE_LINKS: { label: string; href: string }[] = [
    { label: 'AI agent development', href: '/services/ai-agents-automation' },
    { label: 'Generative AI & RAG', href: '/services/generative-ai-development' },
    { label: 'SaaS & MVP development', href: '/services/mvp-development' },
    { label: 'Custom software', href: '/services/ai-native-software-engineering' },
    { label: 'Hire AI developers', href: '/hire-ai-developers' },
    { label: 'Healthcare software', href: '/industries/healthcare' },
    { label: 'SaaS SEO', href: '/services/saas-seo' },
];

/** Lead-form step 1: what the visitor needs. Values are stored on the lead. */
export const LEAD_NEEDS: { value: string; label: string }[] = [
    { value: 'ai-agent', label: 'AI agent / automation' },
    { value: 'genai-rag', label: 'Generative AI, chatbot or RAG' },
    { value: 'mvp-saas', label: 'MVP or SaaS product' },
    { value: 'custom-software', label: 'Custom software' },
    { value: 'dedicated-team', label: 'Hire AI developers' },
    { value: 'healthcare', label: 'Healthcare software' },
    { value: 'seo', label: 'SaaS SEO' },
    { value: 'not-sure', label: 'Not sure yet' },
];

/** `label` is stored on the lead and shown in India; `labelUsd` is shown elsewhere (₹90 to the dollar). */
export const LEAD_BUDGETS: { value: string; label: string; labelUsd: string }[] = [
    { value: 'under-1l', label: 'Under ₹1 lakh (~$1.1K)', labelUsd: 'Under $1.1K' },
    { value: '1-5l', label: '₹1–5 lakh (~$1.1K–5.5K)', labelUsd: '$1.1K–5.5K' },
    { value: '5-20l', label: '₹5–20 lakh (~$5.5K–22K)', labelUsd: '$5.5K–22K' },
    { value: '20-50l', label: '₹20–50 lakh (~$22K–55K)', labelUsd: '$22K–55K' },
    { value: '50l-plus', label: '₹50 lakh+ (~$55K+)', labelUsd: '$55K+' },
    { value: 'unsure', label: 'Not sure yet', labelUsd: 'Not sure yet' },
];

export const LEAD_TIMELINES: { value: string; label: string }[] = [
    { value: 'asap', label: 'As soon as possible' },
    { value: '1-3m', label: 'In 1–3 months' },
    { value: '3m-plus', label: 'Later than 3 months' },
    { value: 'exploring', label: 'Just exploring' },
];

/** Map a page path to a sensible pre-selected need on the lead form. */
export function needFromPath(path: string | undefined): string | undefined {
    if (!path) return undefined;
    if (path.includes('generative-ai') || path.includes('rag') || path.includes('chatbot') || path.includes('whatsapp') || path.includes('ai-integration')) return 'genai-rag';
    if (path.includes('ai-agent') || path.includes('automation')) return 'ai-agent';
    if (path.includes('mvp') || path.includes('saas-roadmap') || path.includes('tech-stack')) return 'mvp-saas';
    if (path.includes('hire-ai') || path.includes('dedicated')) return 'dedicated-team';
    if (path.includes('healthcare') || path.includes('clinic') || path.includes('clinizy') || path.includes('hms')) return 'healthcare';
    if (path.includes('seo')) return 'seo';
    if (path.includes('software-engineering') || path.includes('custom-software')) return 'custom-software';
    return undefined;
}
