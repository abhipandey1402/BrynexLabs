import 'server-only';

/**
 * Automated lead enrichment — everything derivable from the request and the
 * fields the visitor already filled, with zero extra questions asked.
 */

const FREE_EMAIL_DOMAINS = new Set([
    'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.in', 'yahoo.co.uk',
    'hotmail.com', 'hotmail.co.uk', 'outlook.com', 'outlook.in', 'live.com',
    'icloud.com', 'me.com', 'mac.com', 'aol.com', 'msn.com', 'ymail.com',
    'protonmail.com', 'proton.me', 'pm.me', 'rediffmail.com', 'zohomail.in',
    'mail.com', 'gmx.com', 'yandex.com',
]);

export function emailMeta(email: string): { emailType: 'business' | 'personal'; companyDomain?: string } {
    const domain = email.split('@')[1]?.toLowerCase() ?? '';
    if (!domain || FREE_EMAIL_DOMAINS.has(domain)) return { emailType: 'personal' };
    return { emailType: 'business', companyDomain: domain };
}

const PHONE_COUNTRY: [string, string][] = [
    ['+91', 'IN'], ['+1', 'US'], ['+44', 'GB'], ['+61', 'AU'], ['+971', 'AE'],
    ['+65', 'SG'], ['+49', 'DE'], ['+33', 'FR'], ['+31', 'NL'], ['+353', 'IE'],
    ['+64', 'NZ'], ['+81', 'JP'], ['+966', 'SA'], ['+974', 'QA'], ['+27', 'ZA'],
];

const TZ_COUNTRY: Record<string, string> = {
    'Asia/Calcutta': 'IN', 'Asia/Kolkata': 'IN',
    'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
    'America/Los_Angeles': 'US', 'America/Phoenix': 'US',
    'Europe/London': 'GB', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU',
    'Asia/Dubai': 'AE', 'Asia/Singapore': 'SG', 'Europe/Berlin': 'DE',
    'Europe/Paris': 'FR', 'America/Toronto': 'CA', 'America/Vancouver': 'CA',
};

/** Country with fallbacks: edge geo header → phone prefix → timezone. */
export function deriveCountry(headerCountry: string, phone?: string, timezone?: string): string | undefined {
    if (headerCountry) return headerCountry;
    if (phone) {
        // Longest prefix first so +971 wins over +9.
        const match = PHONE_COUNTRY
            .slice()
            .sort((a, b) => b[0].length - a[0].length)
            .find(([prefix]) => phone.replace(/[\s-]/g, '').startsWith(prefix));
        if (match) return match[1];
    }
    if (timezone && TZ_COUNTRY[timezone]) return TZ_COUNTRY[timezone];
    return undefined;
}
