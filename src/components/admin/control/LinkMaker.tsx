'use client';

import { useState } from 'react';
import { CHANNEL_LABELS, classify } from '@/lib/leads/channels';
import { chooser, field, primary } from './ui';

const PLACES: { name: string; source: string; medium: string }[] = [
    { name: 'LinkedIn post', source: 'linkedin', medium: 'social' },
    { name: 'LinkedIn ad', source: 'linkedin', medium: 'paid_social' },
    { name: 'Google ad', source: 'google', medium: 'cpc' },
    { name: 'Instagram', source: 'instagram', medium: 'social' },
    { name: 'WhatsApp message', source: 'whatsapp', medium: 'chat' },
    { name: 'Email', source: 'email', medium: 'email' },
    { name: 'Clutch profile', source: 'clutch', medium: 'directory' },
    { name: 'GoodFirms profile', source: 'goodfirms', medium: 'directory' },
    { name: 'Proposal or PDF', source: 'proposal', medium: 'document' },
];
const slug = (text: string) => text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Makes a link that says where it was posted, using the same rules that read it back. */
export default function LinkMaker() {
    const [place, setPlace] = useState(PLACES[0]);
    const [path, setPath] = useState('/');
    const [campaign, setCampaign] = useState('');
    const [copied, setCopied] = useState(false);
    const clean = `/${path.trim().replace(/^https?:\/\/(www\.)?brynex\.in/i, '').replace(/^\/+/, '').split(/[?#]/)[0]}`;
    const query = new URLSearchParams({ utm_source: place.source, utm_medium: place.medium, ...(slug(campaign) ? { utm_campaign: slug(campaign) } : {}) });
    const url = `https://brynex.in${clean}?${query}`;
    const { channel, source } = classify({ utmSource: place.source, utmMedium: place.medium });
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };
    return (
        <div>
            <div className="grid gap-3 sm:grid-cols-3">
                <label className="text-sm text-foreground-secondary">Where you will post it
                    <select value={place.name} onChange={(e) => setPlace(PLACES.find((p) => p.name === e.target.value)!)} className={`${chooser} mt-1.5`}>{PLACES.map((p) => <option key={p.name}>{p.name}</option>)}</select>
                </label>
                <label className="text-sm text-foreground-secondary">Page<input value={path} onChange={(e) => setPath(e.target.value)} className={`${field} mt-1.5`} /></label>
                <label className="text-sm text-foreground-secondary">Name it (optional)<input value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="January launch" className={`${field} mt-1.5`} /></label>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <code className="min-w-0 flex-1 select-all break-all rounded-lg bg-background-secondary px-4 py-3 text-sm text-foreground">{url}</code>
                <button type="button" onClick={copy} className={primary}>{copied ? 'Copied' : 'Copy link'}</button>
            </div>
            <p className="mt-2 text-sm text-foreground-muted">Visits will show up under {CHANNEL_LABELS[channel]}, as {source}.</p>
        </div>
    );
}
