import { LOST_REASONS, STAGES, type LostReason, type Stage } from './types';

export interface CleanUpdate {
    status?: Stage;
    lostReason?: LostReason;
    priority?: boolean;
    excluded?: boolean;
    value?: number | null;
    valueCurrency?: 'INR' | 'USD';
    followUpAt?: string | null;
}

const realDay = (day: string) => {
    const t = Date.parse(`${day}T00:00:00Z`);
    return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === day;
};

/** Checks a change to a lead. Returns what to save, or a sentence to show. */
export function cleanUpdate(body: Record<string, unknown>): CleanUpdate | string {
    const out: CleanUpdate = {};
    if (body.status !== undefined) {
        if (!STAGES.includes(body.status as Stage)) return 'That stage does not exist.';
        out.status = body.status as Stage;
        if (out.status === 'lost') {
            if (typeof body.lostReason !== 'string' || !Object.hasOwn(LOST_REASONS, body.lostReason)) return 'Choose why the lead was lost.';
            out.lostReason = body.lostReason as LostReason;
        }
    }
    for (const key of ['priority', 'excluded'] as const) {
        if (body[key] === undefined) continue;
        if (typeof body[key] !== 'boolean') return 'Invalid request.';
        out[key] = body[key] as boolean;
    }
    if (body.value !== undefined) {
        const v = body.value;
        if (v !== null && !(typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1e10)) return 'Enter the deal value as a number.';
        out.value = v === null ? null : Math.round(v as number);
    }
    if (body.valueCurrency !== undefined) {
        if (body.valueCurrency !== 'INR' && body.valueCurrency !== 'USD') return 'Choose rupees or dollars.';
        out.valueCurrency = body.valueCurrency;
    }
    if (body.followUpAt !== undefined) {
        const f = body.followUpAt;
        if (f !== null && !(typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f) && realDay(f))) return 'Choose a real date.';
        out.followUpAt = f as string | null;
    }
    return Object.keys(out).length > 0 ? out : 'Nothing to save.';
}
