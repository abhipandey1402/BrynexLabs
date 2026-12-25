/**
 * Where a visit came from. One rule set, used when a visit is recorded and
 * when older leads (saved before visits were tracked) are read back.
 */

export type Channel =
    | 'paid-search' | 'paid-social' | 'ai-search' | 'organic-search' | 'social'
    | 'directory' | 'email' | 'whatsapp' | 'own-product' | 'campaign' | 'referral' | 'direct'
    // Only set by hand, for leads that did not come through the site.
    | 'phone' | 'word-of-mouth' | 'outbound' | 'event';

export const CHANNEL_LABELS: Record<Channel, string> = {
    'paid-search': 'Paid search',
    'paid-social': 'Paid social',
    'ai-search': 'AI search',
    'organic-search': 'Organic search',
    social: 'Social',
    directory: 'Directories',
    email: 'Email',
    whatsapp: 'WhatsApp',
    'own-product': 'Our own products',
    campaign: 'Tagged link',
    referral: 'Other websites',
    direct: 'Direct or unknown',
    phone: 'Phone call',
    'word-of-mouth': 'Word of mouth',
    outbound: 'Outreach',
    event: 'Event',
};

/** Choices when a lead is added by hand. */
export const MANUAL_CHANNELS: Channel[] = [
    'whatsapp', 'phone', 'word-of-mouth', 'social', 'directory', 'email', 'outbound', 'event', 'referral',
];

export interface TouchInput {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    /** Google Ads click id (gclid, gbraid or wbraid). */
    gclid?: string;
    /** Microsoft Ads click id. */
    msclkid?: string;
    referrer?: string;
    /** Only used to spot in-app browsers, which send no referrer. */
    userAgent?: string;
}

export interface Classified {
    channel: Channel;
    /** Readable origin, e.g. "Google", "ChatGPT", "clutch.co". */
    source: string;
}

type Rule = [test: RegExp, name: string];

const AI: Rule[] = [
    [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, 'ChatGPT'],
    [/(^|\.)perplexity\.ai$/, 'Perplexity'],
    [/^(gemini|bard)\.google\.com$/, 'Gemini'],
    [/^copilot\.(microsoft\.com|cloud\.microsoft)$/, 'Copilot'],
    [/(^|\.)claude\.ai$/, 'Claude'],
    [/(^|\.)(grok\.com|x\.ai)$/, 'Grok'],
    [/(^|\.)meta\.ai$/, 'Meta AI'],
    [/(^|\.)deepseek\.com$/, 'DeepSeek'],
    [/(^|\.)you\.com$/, 'You.com'],
];
const MAIL: Rule[] = [
    [/^mail\.google\.com$|^com\.google\.android\.gm$/, 'Gmail'],
    [/^(outlook|mail)\.(live|office|office365)\.com$/, 'Outlook'],
    [/^mail\.yahoo\.com$/, 'Yahoo Mail'],
    [/^mail\.zoho\.(com|in)$/, 'Zoho Mail'],
];
const SEARCH: Rule[] = [
    [/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$|^com\.google\.android\.googlequicksearchbox$/, 'Google'],
    [/(^|\.)bing\.com$/, 'Bing'],
    [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo'],
    [/(^|\.)search\.yahoo\.com$|^yahoo\.com$/, 'Yahoo'],
    [/^search\.brave\.com$/, 'Brave'],
    [/(^|\.)ecosia\.org$/, 'Ecosia'],
    [/(^|\.)(yandex\.(com|ru)|baidu\.com)$/, 'Other search'],
];
const SOCIAL: Rule[] = [
    [/(^|\.)linkedin\.com$|^lnkd\.in$|^com\.linkedin\.android$/, 'LinkedIn'],
    [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'Facebook'],
    [/(^|\.)instagram\.com$/, 'Instagram'],
    [/^(t\.co|(www\.|mobile\.)?(x|twitter)\.com)$/, 'X'],
    [/(^|\.)(youtube\.com|youtu\.be)$/, 'YouTube'],
    [/(^|\.)reddit\.com$|^com\.reddit\.frontpage$/, 'Reddit'],
    [/(^|\.)quora\.com$/, 'Quora'],
    [/(^|\.)(medium\.com|dev\.to|hashnode\.(com|dev))$/, 'Blog platforms'],
    [/^news\.ycombinator\.com$/, 'Hacker News'],
    [/(^|\.)github\.com$/, 'GitHub'],
];
const DIRECTORY: Rule[] = [
    [/(^|\.)clutch\.co$/, 'Clutch'],
    [/(^|\.)goodfirms\.co$/, 'GoodFirms'],
    [/(^|\.)designrush\.com$/, 'DesignRush'],
    [/(^|\.)(g2\.com|capterra\.(com|in)|trustpilot\.com|sortlist\.[a-z.]+|themanifest\.com|techbehemoths\.com)$/, 'Other directories'],
];
const CHAT: Rule[] = [[/^(wa\.me|(web\.|api\.)?whatsapp\.com|com\.whatsapp)$/, 'WhatsApp']];
const OWN: Rule[] = [[/(^|\.)clinizy\.in$/, 'Clinizy Care']];

/** Names people put in utm_source, mapped to the site they mean. */
const ALIASES: Record<string, string> = {
    google: 'google.com', googleads: 'google.com', adwords: 'google.com', bing: 'bing.com',
    chatgpt: 'chatgpt.com', openai: 'chatgpt.com', perplexity: 'perplexity.ai', gemini: 'gemini.google.com',
    copilot: 'copilot.microsoft.com', claude: 'claude.ai',
    linkedin: 'linkedin.com', facebook: 'facebook.com', fb: 'facebook.com', meta: 'facebook.com',
    instagram: 'instagram.com', ig: 'instagram.com', twitter: 'twitter.com', x: 'x.com',
    youtube: 'youtube.com', reddit: 'reddit.com', quora: 'quora.com', github: 'github.com',
    clutch: 'clutch.co', goodfirms: 'goodfirms.co', designrush: 'designrush.com',
    whatsapp: 'whatsapp.com', wa: 'whatsapp.com', clinizy: 'clinizy.in',
};

const GROUPS: [Channel, Rule[]][] = [
    // Order matters: Gemini, Gmail and google.com all end in google.com.
    ['ai-search', AI], ['email', MAIL], ['whatsapp', CHAT], ['own-product', OWN],
    ['directory', DIRECTORY], ['social', SOCIAL], ['organic-search', SEARCH],
];

function lookup(host: string): Classified | null {
    for (const [channel, rules] of GROUPS) {
        const rule = rules.find(([test]) => test.test(host));
        if (rule) return { channel, source: rule[1] };
    }
    return null;
}

/** Host of a referrer, including Android app referrers; '' when unusable. */
export function hostOf(referrer?: string): string {
    if (!referrer) return '';
    try {
        const url = new URL(referrer.includes('://') ? referrer : `https://${referrer}`);
        return url.hostname.toLowerCase().replace(/^www\./, '');
    } catch {
        return '';
    }
}

/** Our own hosts never count as a source, so a reload mid-visit is not a "referral". */
export function isOwnHost(host: string): boolean {
    return host === 'brynex.in' || host.endsWith('.brynex.in') || host === 'localhost' || host === '127.0.0.1' ||
        /^brynex[a-z0-9-]*\.vercel\.app$/.test(host);
}

/** Social apps open links in their own browser and drop the referrer. */
const IN_APP: Rule[] = [
    [/LinkedInApp/i, 'LinkedIn'],
    [/Instagram/i, 'Instagram'],
    [/FBAN|FBAV|FB_IAB/i, 'Facebook'],
    [/Twitter/i, 'X'],
];

const PAID = /^(cpc|ppc|paid|paidsearch|paid[-_ ]?search|paid[-_ ]?social|display|cpm|ads?|sponsored)$/;

export function classify(t: TouchInput): Classified {
    const medium = (t.utmMedium ?? '').trim().toLowerCase();
    const rawSource = (t.utmSource ?? '').trim().toLowerCase().replace(/^www\./, '');
    const refHost = hostOf(t.referrer);
    const outside = refHost && !isOwnHost(refHost) ? refHost : '';
    const tagged = rawSource ? lookup(ALIASES[rawSource] ?? rawSource) : null;
    const referred = outside ? lookup(outside) : null;
    const known = tagged ?? referred;

    // 1. Paid: an ad click id, or a paid medium on the link.
    if (t.gclid) return { channel: 'paid-search', source: 'Google Ads' };
    if (t.msclkid) return { channel: 'paid-search', source: 'Microsoft Ads' };
    if (PAID.test(medium)) {
        const social = known?.channel === 'social' || /social/.test(medium);
        const name = known?.source ?? t.utmSource?.trim() ?? 'Paid campaign';
        return { channel: social ? 'paid-social' : 'paid-search', source: name === 'Google' ? 'Google Ads' : name };
    }
    // 2. The tag on the link beats the referrer, which apps often strip.
    if (medium === 'email' || medium === 'newsletter') {
        return { channel: 'email', source: tagged?.source ?? t.utmSource?.trim() ?? 'Email' };
    }
    if (tagged) return tagged;
    if (rawSource) {
        // ?utm_source=somewhere.com is a website; anything else is a tagged link of ours.
        return { channel: rawSource.includes('.') ? 'referral' : 'campaign', source: t.utmSource!.trim() };
    }
    // 3. The referring site.
    if (referred) return referred;
    if (outside) return { channel: 'referral', source: outside };
    // 4. No tag and no referrer: the browser itself may say which app it is in.
    const app = t.userAgent ? IN_APP.find(([test]) => test.test(t.userAgent!)) : undefined;
    if (app) return { channel: 'social', source: app[1] };
    return { channel: 'direct', source: 'Direct or unknown' };
}
