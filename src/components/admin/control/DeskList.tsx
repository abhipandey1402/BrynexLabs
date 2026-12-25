'use client';

import Link from 'next/link';
import { useState } from 'react';
import { duration, lateBy } from '@/lib/leads/clock';
import { ago, dayLabel, place } from '@/lib/leads/format';
import type { DeskItem } from '@/lib/leads/report';
import { STAGE_LABELS, stageOf } from '@/lib/leads/types';
import { emailLink, whatsappLink } from './contact';
import { useBase } from './Pulse';
import { useSave } from './useSave';
import { Heat, secondary } from './ui';

const SHOWN = 6;

function why(item: DeskItem, now: string): string {
    const { lead } = item;
    if (item.kind === 'reply') {
        return item.late
            ? `Reply is ${lateBy(item.due, now)} late`
            : `Reply within ${duration(Math.max(1, (Date.parse(item.due) - Date.parse(now)) / 60_000))}`;
    }
    if (item.kind === 'followup') return item.late ? `Follow-up was due ${dayLabel(item.due)}` : 'Follow up today';
    return `${STAGE_LABELS[stageOf(lead.status)]}, and nothing since ${ago(item.due, now)}`;
}

export default function DeskList({ items, now }: { items: DeskItem[]; now: string }) {
    const base = useBase();
    const [all, setAll] = useState(false);
    const { save, sending, busy, error } = useSave();
    if (items.length === 0) return <p className="border-y border-border py-6 text-foreground-secondary">Everyone has had a reply and no follow-up is due today.</p>;
    const shown = all ? items : items.slice(0, SHOWN);

    return (
        <>
            {error && <p role="alert" className="mb-3 text-sm font-medium text-red-700 dark:text-red-300">{error}</p>}
            <ul className="border-b border-border">
                {shown.map((item) => {
                    const { lead } = item;
                    const whatsapp = whatsappLink(lead);
                    const email = emailLink(lead);
                    const key = `${item.kind}-${lead.id}`;
                    return (
                        <li key={key} className="flex flex-col gap-3 border-t border-border py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                            <div className="min-w-0">
                                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                    <Link href={`${base}/leads/${lead.id}`} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent">{lead.name}</Link>
                                    <span className={`text-sm font-medium ${item.late ? 'text-red-700 dark:text-red-300' : 'text-foreground-secondary'}`}>{why(item, now)}</span>
                                </p>
                                <p className="mt-1 text-sm text-foreground-muted">
                                    {[lead.companyDomain, lead.source, place(undefined, lead.country)].filter(Boolean).join(', ')}
                                    {lead.leadScore !== undefined && <span className="ml-3"><Heat score={lead.leadScore} /></span>}
                                    {item.kind === 'reply' && lead.emailStatus === 'failed' && <span className="ml-3 text-foreground-secondary">The email about this lead did not reach you</span>}
                                </p>
                            </div>
                            <div className="flex shrink-0 flex-wrap gap-2">
                                {whatsapp && <a href={whatsapp} target="_blank" rel="noopener" className={secondary}>WhatsApp</a>}
                                {email && <a href={email} className={secondary}>Email</a>}
                                {item.kind === 'reply' && (
                                    <button type="button" disabled={busy} onClick={() => save(key, `/api/admin/leads/${lead.id}`, 'PATCH', { status: 'contacted' })} className={secondary}>
                                        {sending === key ? 'Saving…' : 'Mark as replied'}
                                    </button>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
            {items.length > SHOWN && (
                <button type="button" onClick={() => setAll(!all)} className="mt-3 min-h-[40px] text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent">
                    {all ? 'Show fewer' : `Show all ${items.length}`}
                </button>
            )}
        </>
    );
}
