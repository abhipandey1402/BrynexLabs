'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CHANNEL_LABELS, type Channel } from '@/lib/leads/channels';
import { addDays, istDay } from '@/lib/leads/clock';
import { ago, dayLabel, place } from '@/lib/leads/format';
import { STAGES, STAGE_LABELS, inrShort, isOpen, money, stageOf, toInr, type LeadRecord, type LostReason, type Stage } from '@/lib/leads/types';
import { HOT } from '@/lib/leads/score';
import { inMarket } from '@/lib/leads/report';
import { LEAD_NEEDS } from '@/data/site';
import { leadsCsv } from './csv';
import LostDialog from './LostDialog';
import { useBase } from './Pulse';
import { useSave } from './useSave';
import { Empty, Heat, StageTag, chooser, field, secondary } from './ui';

type View = 'open' | 'reply' | 'followup' | 'hot' | 'won' | 'lost' | 'all' | 'excluded';
type Sort = 'newest' | 'score' | 'value' | 'followup';

const need = (value?: string) => LEAD_NEEDS.find((n) => n.value === value)?.label;
/** Two filters to a row on a phone, all in one row on a desk. */
const filter = `${chooser} font-medium sm:!w-auto max-sm:!w-[calc(50%-4px)]`;

export default function LeadsDesk({ leads, now }: { leads: LeadRecord[]; now: string }) {
    const base = useBase();
    const params = useSearchParams();
    const search = useRef<HTMLInputElement>(null);
    const { save, busy, error, setError } = useSave();
    const [picked, setPicked] = useState<Set<string>>(new Set());
    const [losing, setLosing] = useState<string[] | null>(null);
    const [over, setOver] = useState<Stage | null>(null);
    const today = istDay(now);

    const stage = STAGES.find((x) => x === params.get('stage')) ?? '';
    const view = (params.get('view') ?? (stage ? 'all' : 'open')) as View;
    const channel = params.get('channel') ?? '';
    const market = params.get('market') ?? 'all';
    const days = Number(params.get('days')) || 0;
    const sort = (params.get('sort') ?? 'newest') as Sort;
    const board = params.get('layout') === 'board';
    const query = params.get('q') ?? '';

    /** Filters live in the address, so Back and bookmarks work, without asking the server again. */
    const set = (changes: Record<string, string>) => {
        const next = new URLSearchParams(window.location.search);
        for (const [key, value] of Object.entries(changes)) {
            if (value) next.set(key, value);
            else next.delete(key);
        }
        window.history.replaceState(null, '', `?${next}`);
        setPicked(new Set());
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const el = e.target as HTMLElement;
            if (e.key !== '/' || e.metaKey || e.ctrlKey || el.closest('input, textarea, select, dialog, [contenteditable]')) return;
            e.preventDefault();
            search.current?.focus();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const inView: Record<View, (l: LeadRecord) => boolean> = useMemo(() => ({
        open: (l) => !l.excluded && isOpen(l.status),
        reply: (l) => !l.excluded && l.status === 'new' && !l.firstContactedAt,
        followup: (l) => !l.excluded && isOpen(l.status) && Boolean(l.followUpAt),
        hot: (l) => !l.excluded && isOpen(l.status) && (l.leadScore ?? 0) >= HOT,
        won: (l) => !l.excluded && l.status === 'won',
        lost: (l) => !l.excluded && stageOf(l.status) === 'lost',
        all: (l) => !l.excluded,
        excluded: (l) => Boolean(l.excluded),
    }), []);

    const narrowed = useMemo(() => {
        const since = days ? addDays(today, 1 - days) : '';
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return leads.filter((l) => {
            if (channel && l.channel !== channel) return false;
            if (!inMarket(market, l.country)) return false;
            if (since && istDay(l.createdAt) < since) return false;
            if (words.length === 0) return true;
            const text = [l.name, l.email, l.phone, l.companyDomain, l.source, CHANNEL_LABELS[l.channel], need(l.need), place(undefined, l.country)].join(' ').toLowerCase();
            return words.every((w) => text.includes(w));
        });
    }, [leads, query, channel, market, days, today]);

    const shown = useMemo(() => {
        const list = board ? narrowed.filter(inView.all) : narrowed.filter(inView[view] ?? inView.open).filter((l) => !stage || stageOf(l.status) === stage);
        const by: Record<Sort, (a: LeadRecord, b: LeadRecord) => number> = {
            newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
            score: (a, b) => (b.leadScore ?? -1) - (a.leadScore ?? -1),
            value: (a, b) => toInr(b.value ?? 0, b.currency) - toInr(a.value ?? 0, a.currency),
            followup: (a, b) => (a.followUpAt ?? '9999').localeCompare(b.followUpAt ?? '9999'),
        };
        return [...list].sort((a, b) => (by[sort] ?? by.newest)(a, b) || b.createdAt.localeCompare(a.createdAt));
    }, [narrowed, inView, view, stage, sort, board]);

    const move = async (ids: string[], to: Stage, lostReason?: LostReason) => {
        if (to === 'lost' && !lostReason) { setLosing(ids); return; }
        const done = await save('move', '/api/admin/leads', 'PATCH', { ids, status: to, lostReason });
        if (done) { setPicked(new Set()); setLosing(null); }
    };
    const change = async (body: Record<string, unknown>) => {
        if (await save('bulk', '/api/admin/leads', 'PATCH', { ids: Array.from(picked), ...body })) setPicked(new Set());
    };
    const download = (list: LeadRecord[]) => {
        const url = URL.createObjectURL(new Blob(['\ufeff', leadsCsv(list)], { type: 'text/csv;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `brynex-leads-${today}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const tabs: [View, string][] = [
        ['open', 'Open'], ['reply', 'Needs a reply'], ['followup', 'Follow-ups'], ['hot', 'Hot'],
        ['won', 'Won'], ['lost', 'Lost'], ['all', 'Everything'], ['excluded', 'Tests and spam'],
    ];
    const channels = Array.from(new Set(leads.map((l) => l.channel))).sort((a, b) => CHANNEL_LABELS[a].localeCompare(CHANNEL_LABELS[b]));
    const filtered = Boolean(query || channel || stage || days || market !== 'all');
    const moveSelect = (ids: string[], label: string, value = '', width = '!w-auto') => (
        <select
            aria-label={label}
            value={value}
            disabled={busy}
            onChange={(e) => e.target.value && move(ids, e.target.value as Stage)}
            className={`${chooser} font-medium ${width}`}
        >
            {!value && <option value="">Move to…</option>}
            {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABELS[s]}</option>)}
        </select>
    );

    return (
        <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
                <input
                    ref={search}
                    type="search"
                    value={query}
                    onChange={(e) => set({ q: e.target.value })}
                    placeholder="Search leads (press /)"
                    aria-label="Search leads"
                    className={`${field} sm:!w-48`}
                />
                <select aria-label="Source" value={channel} onChange={(e) => set({ channel: e.target.value })} className={filter}>
                    <option value="">Every source</option>
                    {channels.map((c: Channel) => <option key={c} value={c}>{CHANNEL_LABELS[c]}</option>)}
                </select>
                <select aria-label="Market" value={market} onChange={(e) => set({ market: e.target.value === 'all' ? '' : e.target.value })} className={filter}>
                    <option value="all">Everywhere</option>
                    <option value="in">India</option>
                    <option value="abroad">Abroad</option>
                </select>
                <select aria-label="Received" value={days || ''} onChange={(e) => set({ days: e.target.value })} className={filter}>
                    <option value="">Any time</option>
                    <option value="7">Last 7 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                </select>
                <select aria-label="Sort by" value={sort} onChange={(e) => set({ sort: e.target.value })} className={filter}>
                    <option value="newest">Newest first</option>
                    <option value="score">Highest score</option>
                    <option value="value">Highest value</option>
                    <option value="followup">Next follow-up</option>
                </select>
                <div className="flex items-center gap-2 max-sm:w-full max-sm:justify-between sm:ml-auto">
                <div role="group" aria-label="Layout" className="flex rounded-lg border border-border p-0.5">
                    {[['', 'List'], ['board', 'Board']].map(([value, name]) => (
                        <button key={name} type="button" aria-pressed={board === (value === 'board')} onClick={() => set({ layout: value })}
                            className={`min-h-[36px] rounded-md px-3 text-sm font-medium transition-colors ${board === (value === 'board') ? 'bg-foreground text-background' : 'text-foreground-secondary hover:text-foreground'}`}>
                            {name}
                        </button>
                    ))}
                </div>
                <button type="button" disabled={shown.length === 0} onClick={() => download(shown)} className={`${secondary} whitespace-nowrap`}>Export {shown.length}</button>
                </div>
            </div>

            {!board && (
                <div role="group" aria-label="Views" className="-mx-5 mb-2 flex gap-6 overflow-x-auto border-b border-border px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
                    {tabs.map(([key, name]) => {
                        const active = view === key;
                        return (
                            <button key={key} type="button" aria-pressed={active} onClick={() => set({ view: key, stage: '' })}
                                className={`-mb-px min-h-[44px] shrink-0 whitespace-nowrap border-b-2 text-sm font-medium transition-colors ${active ? 'border-accent text-foreground' : 'border-transparent text-foreground-secondary hover:text-foreground'}`}>
                                {name} <span className="tabular-nums text-foreground-muted">{narrowed.filter(inView[key]).length}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {stage && !board && (
                <p className="py-3 text-sm text-foreground-secondary">
                    Only {STAGE_LABELS[stage as Stage] ?? stage}. <button type="button" onClick={() => set({ stage: '' })} className="font-medium text-foreground underline underline-offset-4">Show every stage</button>
                </p>
            )}
            {error && <p role="alert" className="my-3 flex justify-between gap-4 rounded-lg border border-red-500/40 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">{error}<button type="button" onClick={() => setError(null)}>Dismiss</button></p>}

            {picked.size > 0 && (
                <div className="sticky top-[113px] z-20 -mx-2 my-2 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-background px-4 py-2.5 lg:top-0" role="group" aria-label="Selected leads">
                    <span className="text-sm font-medium text-foreground">{picked.size} selected</span>
                    {moveSelect(Array.from(picked), 'Move selected leads')}
                    <button type="button" disabled={busy} onClick={() => change({ priority: true })} className={secondary}>Star</button>
                    <button type="button" disabled={busy} onClick={() => change({ excluded: view !== 'excluded' })} className={secondary}>{view === 'excluded' ? 'Count again' : 'Mark as test or spam'}</button>
                    <button type="button" onClick={() => download(shown.filter((l) => picked.has(l.id)))} className={secondary}>Export</button>
                    <button type="button" onClick={() => setPicked(new Set())} className="min-h-[36px] text-sm text-foreground-secondary hover:text-foreground">Clear</button>
                </div>
            )}

            {board ? (
                <div className={`-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 ${busy ? 'opacity-70' : ''}`}>
                    <div className="grid min-w-[1040px] grid-cols-6 gap-3">
                        {STAGES.map((s) => {
                            const column = shown.filter((l) => stageOf(l.status) === s);
                            const worth = column.reduce((n, l) => n + toInr(l.value ?? 0, l.currency), 0);
                            return (
                                <section
                                    key={s}
                                    aria-label={STAGE_LABELS[s]}
                                    onDragOver={(e) => { e.preventDefault(); setOver(s); }}
                                    onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null); }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setOver(null);
                                        const id = e.dataTransfer.getData('text/plain');
                                        const lead = leads.find((l) => l.id === id);
                                        if (lead && stageOf(lead.status) !== s) move([id], s);
                                    }}
                                    className={`min-h-[320px] rounded-lg border-t-2 px-1 pt-3 transition-colors ${over === s ? 'border-accent bg-accent/5' : 'border-border'}`}
                                >
                                    <h2 className="flex items-baseline justify-between text-sm font-medium text-foreground">{STAGE_LABELS[s]}<span className="tabular-nums text-foreground-muted">{column.length}</span></h2>
                                    <p className="mb-3 text-sm text-foreground-muted">{worth > 0 ? inrShort(worth) : 'No value set'}</p>
                                    <ul className="space-y-2.5">
                                        {column.slice(0, 50).map((l) => (
                                            <li key={l.id} draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', l.id); e.dataTransfer.effectAllowed = 'move'; }}
                                                className="cursor-grab rounded-lg border border-border bg-background-card p-3 active:cursor-grabbing">
                                                <Link href={`${base}/leads/${l.id}`} draggable={false} className="block truncate font-medium text-foreground hover:text-accent">{l.name}</Link>
                                                <p className="mt-0.5 truncate text-sm text-foreground-secondary">{need(l.need) ?? l.companyDomain ?? l.source}</p>
                                                <p className="mt-2 flex items-center justify-between gap-2 text-sm text-foreground-muted">
                                                    {l.value ? <span className="font-medium text-foreground">{money(l.value, l.currency)}</span> : <Heat score={l.leadScore} />}
                                                    <span>{ago(l.createdAt, now)}</span>
                                                </p>
                                                <div className="mt-2.5">{moveSelect([l.id], `Move ${l.name}`, s, '!w-full !pl-2.5 !pr-7 !text-[13px]')}</div>
                                            </li>
                                        ))}
                                    </ul>
                                    {column.length > 50 && <p className="mt-3 text-sm text-foreground-muted">{column.length - 50} more in the list view</p>}
                                </section>
                            );
                        })}
                    </div>
                </div>
            ) : shown.length === 0 ? (
                <Empty title={leads.length === 0 ? 'No leads yet' : filtered ? 'No lead matches these filters' : 'Nothing here right now'}>
                    {leads.length === 0 ? 'They appear here the moment someone sends the form. You can also add people who called or wrote on WhatsApp.'
                        : filtered ? <button type="button" onClick={() => set({ q: '', channel: '', stage: '', market: '', days: '' })} className="font-medium text-foreground underline underline-offset-4">Clear the filters</button> : null}
                </Empty>
            ) : (
                <table className={`w-full table-fixed text-left text-sm ${busy ? 'opacity-70' : ''}`}>
                    <thead className="text-foreground-muted">
                        <tr className="[&>th]:py-3 [&>th]:font-normal">
                            <th className="w-10">
                                <input type="checkbox" aria-label="Select all shown" className="h-4 w-4 accent-accent"
                                    checked={shown.length > 0 && picked.size === Math.min(200, shown.length)}
                                    onChange={(e) => setPicked(new Set(e.target.checked ? shown.slice(0, 200).map((l) => l.id) : []))} />
                            </th>
                            <th>Lead</th>
                            <th className="hidden w-[17%] md:table-cell">Source</th>
                            <th className="w-28 sm:w-32">Stage</th>
                            <th className="hidden w-24 lg:table-cell">Score</th>
                            <th className="hidden w-28 xl:table-cell">Value</th>
                            <th className="hidden w-28 lg:table-cell">Follow-up</th>
                            <th className="hidden w-24 text-right sm:table-cell">Received</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shown.map((l) => {
                            const overdue = l.followUpAt && l.followUpAt < today && isOpen(l.status);
                            return (
                                <tr key={l.id} className="border-t border-border align-top hover:bg-background-secondary/60 [&>td]:py-3.5">
                                    <td>
                                        <input type="checkbox" aria-label={`Select ${l.name}`} className="mt-0.5 h-4 w-4 accent-accent" checked={picked.has(l.id)}
                                            onChange={() => setPicked((old) => { const next = new Set(old); if (!next.delete(l.id)) next.add(l.id); return next; })} />
                                    </td>
                                    <td className="pr-4">
                                        <Link href={`${base}/leads/${l.id}`} className="block truncate text-base font-medium text-foreground hover:text-accent">
                                            {l.priority && <span aria-label="Starred" className="mr-1.5 text-accent">★</span>}{l.name}
                                        </Link>
                                        <span className="block truncate text-foreground-secondary">{[l.companyDomain, need(l.need), place(undefined, l.country)].filter(Boolean).join(', ') || l.email || l.phone}</span>
                                        {l.repeatOf && <span className="block text-foreground-muted">Wrote before</span>}
                                    </td>
                                    <td className="hidden truncate pr-4 md:table-cell"><span className="block truncate text-foreground">{l.source}</span><span className="block truncate text-foreground-muted">{CHANNEL_LABELS[l.channel] !== l.source ? CHANNEL_LABELS[l.channel] : ''}</span></td>
                                    <td><StageTag status={l.status} />{l.lostReason && <span className="block truncate text-foreground-muted">{l.lostReason}</span>}</td>
                                    <td className="hidden lg:table-cell"><Heat score={l.leadScore} /></td>
                                    <td className="hidden tabular-nums text-foreground xl:table-cell">{l.value ? money(l.value, l.currency) : <span className="text-foreground-muted">Not set</span>}</td>
                                    <td className={`hidden lg:table-cell ${overdue ? 'font-medium text-red-700 dark:text-red-300' : 'text-foreground-secondary'}`}>{l.followUpAt ? `${dayLabel(l.followUpAt)}${overdue ? ', late' : ''}` : 'None'}</td>
                                    <td className="hidden text-right text-foreground-muted sm:table-cell">{ago(l.createdAt, now)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}

            {losing && (
                <LostDialog
                    who={losing.length === 1 ? leads.find((l) => l.id === losing[0])?.name ?? 'this lead' : `these ${losing.length} leads`}
                    busy={busy}
                    onPick={(reason) => move(losing, 'lost', reason)}
                    onClose={() => setLosing(null)}
                />
            )}
        </div>
    );
}
