import type { LeadRecord } from '@/lib/leads/types';

const first = (name: string) => name.trim().split(/\s+/)[0] || 'there';

export const greeting = (lead: Pick<LeadRecord, 'name'>) =>
    `Hi ${first(lead.name)}, this is Brynex Labs. Thanks for writing to us about your project.`;

/** null when there is no usable number: wa.me needs the country code. */
export function whatsappLink(lead: Pick<LeadRecord, 'name' | 'phone'>): string | null {
    const phone = (lead.phone ?? '').trim();
    const digits = phone.replace(/\D/g, '');
    // Ten digits without a "+" is how people write an Indian mobile number.
    const number = !phone.startsWith('+') && digits.length === 10 ? `91${digits}` : digits;
    return number.length >= 10 ? `https://wa.me/${number}?text=${encodeURIComponent(greeting(lead))}` : null;
}

export function emailLink(lead: Pick<LeadRecord, 'name' | 'email'>): string | null {
    return lead.email
        ? `mailto:${lead.email}?subject=${encodeURIComponent('Your project with Brynex Labs')}&body=${encodeURIComponent(`${greeting(lead)}\n\n`)}`
        : null;
}
