import { istDay } from './clock';

const REGION = new Intl.DisplayNames(['en'], { type: 'region' });

export function countryName(code?: string): string | undefined {
    if (!code) return undefined;
    try { return REGION.of(code.toUpperCase()) ?? code; } catch { return code; }
}

export const place = (city?: string, country?: string) => [city, countryName(country)].filter(Boolean).join(', ');

export function ago(iso: string, now: string): string {
    const m = Math.floor((Date.parse(now) - Date.parse(iso)) / 60_000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    if (m < 1440) return `${Math.floor(m / 60)}h ago`;
    const d = Math.floor(m / 1440);
    return d < 14 ? `${d}d ago` : dayLabel(istDay(iso));
}

const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...options });
const DAY = fmt({ day: 'numeric', month: 'short' });
const DAY_YEAR = fmt({ day: 'numeric', month: 'short', year: 'numeric' });
const TIME = fmt({ hour: 'numeric', minute: '2-digit', hour12: true });

/** "14 Dec" for an Indian calendar day. */
export const dayLabel = (day: string) => DAY.format(new Date(`${day}T06:00:00Z`));
export const dateOf = (iso: string) => DAY_YEAR.format(new Date(iso));
export const timeOf = (iso: string) => TIME.format(new Date(iso)).replace(/\s/g, ' ').toLowerCase();
export const number = (n: number) => new Intl.NumberFormat('en-IN').format(n);

/** A readable name for a page, from its address. */
export function pageName(path: string): string {
    if (path === '/') return 'Home';
    const parts = path.split('/').filter(Boolean);
    const last = parts[parts.length - 1].replace(/-/g, ' ');
    const name = last.charAt(0).toUpperCase() + last.slice(1);
    const fixed = name.replace(/\b(ai|saas|mvp|seo|rag|llm|hms|rpa|api|gst|crm|erp|b2b|india|usa|uk|uae|ui|ux)\b/gi, (w) =>
        ({ saas: 'SaaS', india: 'India' } as Record<string, string>)[w.toLowerCase()] ?? w.toUpperCase());
    return parts[0] === 'blog' && parts.length > 1 ? `Article: ${fixed}` : parts[0] === 'case-studies' && parts.length > 1 ? `Case study: ${fixed}` : fixed;
}
