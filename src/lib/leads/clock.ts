/**
 * The desk clock. The site promises a reply "within 2 hours, every day,
 * 8 am to 11 pm IST" (src/data/site.ts), so waiting time only counts while the
 * desk is open: a lead at 1 am is due at 10 am, not 3 am.
 * India has no daylight saving, so a fixed offset is exact.
 */

export const REPLY_PROMISE_MINUTES = 120;
const OPEN = 8 * 60;
const CLOSE = 23 * 60;
const IST = 330;
const MIN = 60_000;
const DAY = 1440;

/** Minutes since the epoch on an Indian wall clock. */
const istMinutes = (ms: number) => ms / MIN + IST;

/** Calendar day in India, yyyy-mm-dd. */
export function istDay(when: string | number | Date): string {
    return new Date(new Date(when).getTime() + IST * MIN).toISOString().slice(0, 10);
}

/** The instant an Indian calendar day starts. */
export function istDayStart(day: string): Date {
    return new Date(Date.parse(`${day}T00:00:00Z`) - IST * MIN);
}

export function addDays(day: string, n: number): string {
    return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY * MIN).toISOString().slice(0, 10);
}

/** When the reply to an enquiry is due. */
export function replyDueAt(createdAt: string): Date {
    const t = istMinutes(Date.parse(createdAt));
    let day = Math.floor(t / DAY);
    let minute = t - day * DAY;
    if (minute < OPEN) minute = OPEN;
    if (minute >= CLOSE) { day += 1; minute = OPEN; }
    let left = REPLY_PROMISE_MINUTES;
    if (minute + left > CLOSE) {
        left -= CLOSE - minute;
        day += 1;
        minute = OPEN;
    }
    return new Date((day * DAY + minute + left - IST) * MIN);
}

/** Minutes the desk was open between two instants. */
export function deskMinutes(from: string, to: string): number {
    const a = istMinutes(Date.parse(from));
    const b = istMinutes(Date.parse(to));
    if (!(b > a)) return 0;
    let total = 0;
    for (let day = Math.floor(a / DAY); day <= Math.floor(b / DAY); day += 1) {
        const start = Math.max(a, day * DAY + OPEN);
        const end = Math.min(b, day * DAY + CLOSE);
        if (end > start) total += end - start;
    }
    return Math.round(total);
}

/** "2h 05m", "3d 4h", "12m". */
export function duration(minutes: number): string {
    const m = Math.max(0, Math.round(minutes));
    if (m < 60) return `${m}m`;
    if (m < DAY) return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
    return `${Math.floor(m / DAY)}d ${Math.floor((m % DAY) / 60)}h`;
}

/** Seconds as "45s" or "3m 20s". */
export function seconds(s: number): string {
    if (s < 60) return `${Math.round(s)}s`;
    const rest = Math.round(s % 60);
    return `${Math.floor(s / 60)}m${rest ? ` ${String(rest).padStart(2, '0')}s` : ''}`;
}

/** Working minutes as "45m" or "31h 20m". Never days: a working day here is 15 hours, not 24. */
export function deskTime(minutes: number): string {
    const m = Math.max(1, Math.round(minutes));
    return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

/** How late a reply is: working hours within the first day, plain days after that. */
export function lateBy(due: string, now: string): string {
    const days = Math.floor((Date.parse(now) - Date.parse(due)) / 86_400_000);
    return days >= 1 ? `${days} ${days === 1 ? 'day' : 'days'}` : deskTime(deskMinutes(due, now));
}
