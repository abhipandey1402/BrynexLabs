'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CHANNEL_LABELS, MANUAL_CHANNELS } from '@/lib/leads/channels';
import { LEAD_NEEDS } from '@/data/site';
import Dialog from './Dialog';
import { useBase } from './Pulse';
import { useSave } from './useSave';
import { chooser, field, primary, secondary } from './ui';

const label = 'mb-1.5 block text-sm font-medium text-foreground-secondary';

/** For people who wrote on WhatsApp, called, or were sent by someone. */
export default function AddLead() {
    const [open, setOpen] = useState(false);
    const { save, busy, error, setError } = useSave();
    const router = useRouter();
    const base = useBase();

    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const body = Object.fromEntries(new FormData(e.currentTarget));
        const done = await save('add', '/api/admin/leads', 'POST', body);
        if (!done) return;
        setOpen(false);
        router.push(`${base}/leads/${done.id}`);
    };

    return (
        <>
            <button type="button" onClick={() => { setError(null); setOpen(true); }} className={primary}>Add a lead</button>
            {open && (
                <Dialog title="Add a lead" onClose={() => setOpen(false)}>
                    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label htmlFor="al-name" className={label}>Name</label>
                            <input id="al-name" name="name" required data-autofocus autoComplete="off" className={field} />
                        </div>
                        <div>
                            <label htmlFor="al-phone" className={label}>Phone, with country code</label>
                            <input id="al-phone" name="phone" type="tel" placeholder="+91" autoComplete="off" className={field} />
                        </div>
                        <div>
                            <label htmlFor="al-email" className={label}>Email</label>
                            <input id="al-email" name="email" type="email" autoComplete="off" className={field} />
                        </div>
                        <div>
                            <label htmlFor="al-channel" className={label}>How they reached you</label>
                            <select id="al-channel" name="channel" defaultValue="whatsapp" className={chooser}>
                                {MANUAL_CHANNELS.map((c) => <option key={c} value={c}>{CHANNEL_LABELS[c]}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="al-source" className={label}>Who or where (optional)</label>
                            <input id="al-source" name="source" placeholder="Clutch, a client's name" autoComplete="off" className={field} />
                        </div>
                        <div>
                            <label htmlFor="al-need" className={label}>What they need</label>
                            <select id="al-need" name="need" defaultValue="not-sure" className={chooser}>
                                {LEAD_NEEDS.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="al-company" className={label}>Company (optional)</label>
                            <input id="al-company" name="company" autoComplete="off" className={field} />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="al-details" className={label}>What they said (optional)</label>
                            <textarea id="al-details" name="projectDetails" rows={3} className={`${field} py-2.5`} />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="al-ref" className={label}>Reference code from their WhatsApp message (optional)</label>
                            <input id="al-ref" name="ref" placeholder="7F3A2C" autoComplete="off" aria-describedby="al-ref-help" className={field} />
                            <p id="al-ref-help" className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                                Messages sent from the website end with “Ref:” and six characters. Add them here to see which pages this person read first.
                            </p>
                        </div>
                        {error && <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300 sm:col-span-2">{error}</p>}
                        <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
                            <button type="button" onClick={() => setOpen(false)} className={secondary}>Cancel</button>
                            <button type="submit" disabled={busy} className={primary}>{busy ? 'Adding…' : 'Add lead'}</button>
                        </div>
                    </form>
                </Dialog>
            )}
        </>
    );
}
