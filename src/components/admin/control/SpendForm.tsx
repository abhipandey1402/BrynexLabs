'use client';

import { useState, type FormEvent } from 'react';
import { CHANNEL_LABELS, type Channel } from '@/lib/leads/channels';
import { useSave } from './useSave';
import { chooser, field, primary } from './ui';

const PAID: Channel[] = ['paid-search', 'paid-social', 'directory', 'email', 'event', 'outbound', 'organic-search', 'social'];

export default function SpendForm({ month }: { month: string }) {
    const { save, busy, error, setError } = useSave();
    const [saved, setSaved] = useState(false);
    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        setSaved(false);
        const inr = Number(String(data.get('inr')).replace(/[,\s₹]/g, ''));
        if (!Number.isFinite(inr) || String(data.get('inr')).trim() === '') { setError('Enter the amount in rupees.'); return; }
        if (await save('spend', '/api/admin/spend', 'PUT', { month: data.get('month'), channel: data.get('channel'), inr })) {
            setSaved(true);
            (form.elements.namedItem('inr') as HTMLInputElement).value = '';
        }
    };
    return (
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[10rem_12rem_10rem_auto] sm:items-end">
            <label className="text-sm text-foreground-secondary">Month<input name="month" type="month" defaultValue={month} max={month} required className={`${field} mt-1.5`} /></label>
            <label className="text-sm text-foreground-secondary">Channel<select name="channel" className={`${chooser} mt-1.5`}>{PAID.map((c) => <option key={c} value={c}>{CHANNEL_LABELS[c]}</option>)}</select></label>
            <label className="text-sm text-foreground-secondary">Amount in ₹<input name="inr" inputMode="numeric" className={`${field} mt-1.5`} /></label>
            <button type="submit" disabled={busy} className={`${primary} sm:justify-self-start`}>{busy ? 'Saving…' : 'Save'}</button>
            <p role="status" className={`text-sm sm:col-span-4 ${error ? 'font-medium text-red-700 dark:text-red-300' : 'text-foreground-muted'}`}>{error ?? (saved ? 'Saved.' : 'Saving a month again replaces it. Enter 0 to remove it.')}</p>
        </form>
    );
}
