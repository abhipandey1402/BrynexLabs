import { REPLY_TIME, SUPPORT_HOURS } from '@/data/site';

/**
 * Small client-side helpers that adapt the lead form to where the visitor is.
 * They only read the browser's time zone: page HTML, prices and links stay the
 * same for everyone, including search engines.
 */

const isIndia = (timeZone: string) => timeZone === 'Asia/Kolkata' || timeZone === 'Asia/Calcutta';

/** True in India, and also before the time zone is known (the server default). */
export function isIndianVisitor(timeZone: string): boolean {
    return !timeZone || isIndia(timeZone);
}

const CANADIAN_ZONES = ['Toronto', 'Vancouver', 'Edmonton', 'Winnipeg', 'Halifax', 'St_Johns', 'Regina', 'Montreal', 'Calgary'];

/** Default dialling country for the phone field. */
export function countryFromTimezone(timeZone: string): string {
    if (isIndia(timeZone)) return 'in';
    if (timeZone === 'Europe/London') return 'gb';
    if (timeZone === 'Europe/Dublin') return 'ie';
    if (timeZone.startsWith('Australia/')) return 'au';
    if (timeZone === 'Pacific/Auckland') return 'nz';
    if (timeZone === 'Asia/Dubai') return 'ae';
    if (timeZone === 'Asia/Singapore') return 'sg';
    if (CANADIAN_ZONES.some((z) => timeZone === `America/${z}`)) return 'ca';
    return 'us';
}

/** The reply promise, with our support hours converted to the visitor's clock. */
export function replyNoteFor(timeZone: string): string {
    if (isIndianVisitor(timeZone)) return `Reply ${REPLY_TIME}, ${SUPPORT_HOURS}.`;
    const today = new Date().toISOString().slice(0, 10);
    const local = (istTime: string) =>
        new Date(`${today}T${istTime}:00+05:30`)
            .toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit' })
            .replace(':00', '')
            .toLowerCase();
    try {
        return `Reply ${REPLY_TIME} from ${local('08:00')} to ${local('23:00')} your time, every day. At other hours, when our day in India starts.`;
    } catch {
        // Some browsers report a zone Intl cannot format, such as "Etc/Unknown".
        return `Reply ${REPLY_TIME}, ${SUPPORT_HOURS}.`;
    }
}
