'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { addDays, istDay } from '@/lib/leads/clock';
import { dayLabel } from '@/lib/leads/format';
import { ACTIVITY_LABELS, CONTACT_TYPES, STAGES, STAGE_LABELS, stageOf, type ActivityType, type Currency, type LeadStatus, type LostReason, type Stage } from '@/lib/leads/types';
import Dialog from './Dialog';
import LostDialog from './LostDialog';
import { useBase } from './Pulse';
import { useSave } from './useSave';
import { chooser, field, primary, secondary } from './ui';

const ErrorLine = ({ text }: { text: string | null }) => (text ? <p role="alert" className="mt-3 text-sm font-medium text-red-700 dark:text-red-300">{text}</p> : null);

export function StagePicker({ id, name, status }: { id: string; name: string; status: LeadStatus }) {
    const { save, sending, busy, error } = useSave();
    const [losing, setLosing] = useState(false);
    const now = stageOf(status);
    const move = async (stage: Stage, lostReason?: LostReason) => {
        if (stage === 'lost' && !lostReason) { setLosing(true); return; }
        if (await save(stage, `/api/admin/leads/${id}`, 'PATCH', { status: stage, lostReason })) setLosing(false);
    };
    return (
        <div>
            <div role="group" aria-label="Stage" className="flex flex-wrap gap-2">
                {STAGES.map((s) => (
                    <button key={s} type="button" aria-pressed={s === now} disabled={busy || s === now} onClick={() => move(s)}
                        className={`min-h-[40px] rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                            s === now ? 'border-foreground bg-foreground text-background' : `border-border text-foreground-secondary hover:border-border-hover hover:text-foreground ${busy ? 'opacity-60' : ''}`
                        }`}>
                        {sending === s ? 'Moving…' : STAGE_LABELS[s]}
                    </button>
                ))}
            </div>
            <ErrorLine text={error} />
            {losing && <LostDialog who={name} busy={busy} onPick={(r) => move('lost', r)} onClose={() => setLosing(false)} />}
        </div>
    );
}

export function LogBox({ id }: { id: string }) {
    const { save, busy, error } = useSave();
    const [type, setType] = useState<ActivityType>('call');
    const [text, setText] = useState('');
    const note = type === 'note';
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (await save('log', `/api/admin/leads/${id}/activity`, 'POST', { type, text })) setText('');
    };
    return (
        <form onSubmit={submit}>
            <div role="group" aria-label="What happened" className="mb-3 flex flex-wrap gap-2">
                {([...CONTACT_TYPES, 'note'] as ActivityType[]).map((t) => (
                    <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)}
                        className={`min-h-[36px] rounded-full border px-3.5 text-sm font-medium transition-colors ${t === type ? 'border-accent text-accent' : 'border-border text-foreground-secondary hover:text-foreground'}`}>
                        {ACTIVITY_LABELS[t]}
                    </button>
                ))}
            </div>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={2000} required={note}
                aria-label={note ? 'Note' : 'What was said'} placeholder={note ? 'A note for later' : 'What was said, and what happens next'} className={`${field} py-2.5`} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-foreground-muted">{note ? 'Notes do not count as a reply.' : 'The first one stops the reply clock.'}</p>
                <button type="submit" disabled={busy} className={primary}>{busy ? 'Saving…' : note ? 'Save note' : `Log ${type === 'whatsapp' ? 'WhatsApp' : type}`}</button>
            </div>
            <ErrorLine text={error} />
        </form>
    );
}

export function DealBox({ id, value, currency, followUpAt, now }: { id: string; value?: number; currency: Currency; followUpAt?: string; now: string }) {
    const { save, sending, busy, error } = useSave();
    const [amount, setAmount] = useState(value === undefined ? '' : String(value));
    const [unit, setUnit] = useState<Currency>(currency);
    const today = istDay(now);
    const changed = amount.trim() !== (value === undefined ? '' : String(value)) || unit !== currency;
    const saveValue = (e: FormEvent) => {
        e.preventDefault();
        const raw = amount.replace(/[,\s]/g, '');
        // Not a number goes to the server as text, which answers with what to fix.
        save('value', `/api/admin/leads/${id}`, 'PATCH', { value: raw === '' ? null : Number.isFinite(Number(raw)) ? Number(raw) : raw, valueCurrency: unit });
    };
    const follow = (day: string | null) => save('follow', `/api/admin/leads/${id}`, 'PATCH', { followUpAt: day });
    const quick: [string, string][] = [['Tomorrow', addDays(today, 1)], ['In 3 days', addDays(today, 3)], ['Next week', addDays(today, 7)]];
    return (
        <div className="space-y-6">
            <form onSubmit={saveValue}>
                <label htmlFor="deal-value" className="mb-1.5 block text-sm font-medium text-foreground-secondary">Deal value</label>
                <div className="flex gap-2">
                    <select aria-label="Currency" value={unit} onChange={(e) => setUnit(e.target.value as Currency)} className={`${chooser} !w-20`}><option value="INR">₹</option><option value="USD">$</option></select>
                    <input id="deal-value" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Not set" className={field} />
                    {changed && <button type="submit" disabled={busy} className={primary}>{sending === 'value' ? 'Saving…' : 'Save'}</button>}
                </div>
            </form>
            <div>
                <label htmlFor="follow-up" className="mb-1.5 block text-sm font-medium text-foreground-secondary">Next follow-up</label>
                <input id="follow-up" type="date" min={today} value={followUpAt ?? ''} disabled={busy} onChange={(e) => follow(e.target.value || null)} className={field} />
                {followUpAt && followUpAt < today && <p className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-300">This was due {dayLabel(followUpAt)}.</p>}
                <div className="mt-2 flex flex-wrap gap-2">
                    {quick.map(([name, day]) => <button key={name} type="button" disabled={busy} onClick={() => follow(day)} className="min-h-[36px] rounded-full border border-border px-3 text-sm font-medium text-foreground-secondary hover:text-foreground disabled:opacity-60">{name}</button>)}
                    {followUpAt && <button type="button" disabled={busy} onClick={() => follow(null)} className="min-h-[36px] px-2 text-sm text-foreground-secondary hover:text-foreground">Clear</button>}
                </div>
            </div>
            <ErrorLine text={error} />
        </div>
    );
}

export function ResendEmail({ id }: { id: string }) {
    const { save, busy, error } = useSave();
    return (
        <div className="mb-6 rounded-lg border border-red-500/40 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-red-700 dark:text-red-300">The email telling you about this lead was not delivered.</p>
                <button type="button" disabled={busy} onClick={() => save('email', `/api/admin/leads/${id}/retry-email`, 'POST')} className={secondary}>{busy ? 'Sending…' : 'Send it again'}</button>
            </div>
            <ErrorLine text={error} />
        </div>
    );
}

export function DeleteNote({ id, note }: { id: string; note: string }) {
    const { save, busy, error } = useSave();
    const [asking, setAsking] = useState(false);
    const remove = () => save('note', `/api/admin/leads/${id}/activity?note=${encodeURIComponent(note)}`, 'DELETE');
    return (
        <div className="mt-1 text-sm">
            {asking ? (
                <span className="flex flex-wrap items-center gap-x-4">
                    <button type="button" disabled={busy} onClick={remove} className="min-h-[32px] font-medium text-red-700 dark:text-red-300">{busy ? 'Deleting…' : 'Delete this note'}</button>
                    <button type="button" disabled={busy} onClick={() => setAsking(false)} className="min-h-[32px] text-foreground-secondary hover:text-foreground">Keep it</button>
                </span>
            ) : (
                <button type="button" onClick={() => setAsking(true)} className="min-h-[32px] text-foreground-muted hover:text-foreground">Delete</button>
            )}
            <ErrorLine text={error} />
        </div>
    );
}

export function LeadMenu({ id, name, priority, excluded }: { id: string; name: string; priority: boolean; excluded: boolean }) {
    const { save, busy, error } = useSave();
    const [asking, setAsking] = useState(false);
    const router = useRouter();
    const base = useBase();
    const patch = (body: object) => save('menu', `/api/admin/leads/${id}`, 'PATCH', body);
    const remove = async () => {
        if (await save('delete', `/api/admin/leads/${id}`, 'DELETE')) router.replace(`${base}/leads`);
    };
    return (
        <div>
            <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={priority} disabled={busy} onClick={() => patch({ priority: !priority })} className={secondary}>{priority ? '★ Starred' : '☆ Star'}</button>
                <button type="button" disabled={busy} onClick={() => patch({ excluded: !excluded })} className={secondary}>{excluded ? 'Count this lead again' : 'Mark as test or spam'}</button>
                <button type="button" disabled={busy} onClick={() => setAsking(true)} className={`${secondary} !text-red-700 dark:!text-red-300`}>Delete</button>
            </div>
            <ErrorLine text={error} />
            {asking && (
                <Dialog title={`Delete ${name}?`} onClose={() => setAsking(false)}>
                    <p className="leading-relaxed text-foreground-secondary">This removes the lead, its history and the visits linked to it. It cannot be undone. Use it when someone asks for their data to be erased.</p>
                    <ErrorLine text={error} />
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" data-autofocus onClick={() => setAsking(false)} className={secondary}>Keep it</button>
                        <button type="button" disabled={busy} onClick={remove} className={`${primary} !bg-red-700 hover:!bg-red-800`}>{busy ? 'Deleting…' : 'Delete for good'}</button>
                    </div>
                </Dialog>
            )}
        </div>
    );
}
