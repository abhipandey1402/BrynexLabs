import { CHANNEL_LABELS, type Channel } from './channels';
import { seconds } from './clock';
import { dateOf, pageName } from './format';
import { engagedSeconds, landingOf } from './report';
import type { Touch, Visit } from './types';

export interface StoryLead {
    createdAt: string;
    origin?: 'manual';
    /** Hand-added leads: how they got in touch. */
    reachedBy?: string;
    first?: Touch;
    channel: Channel;
    source: string;
    landingPage?: string;
    sourcePath?: string;
    pageCount?: number;
    sessionSeconds?: number;
}

const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);

/** The path to a lead in two or three plain sentences. */
export function story(lead: StoryLead, visits: Visit[]): string {
    const before = visits.filter((v) => v.startedAt <= lead.createdAt);
    const touch = lead.first ?? { channel: lead.channel, source: lead.source, at: lead.createdAt };
    const found = touch.channel === 'direct'
        ? 'Came straight to the site, or through a link we cannot trace,'
        : lead.origin === 'manual' && before.length === 0
            ? `Added by hand: ${CHANNEL_LABELS[touch.channel]}${touch.source && touch.source !== CHANNEL_LABELS[touch.channel] ? `, ${touch.source}` : ''}`
            : `Found us through ${touch.source}`;
    const out: string[] = [];

    if (before.length === 0) {
        out.push(`${found.replace(/,$/, '')}.`);
        if (lead.landingPage) out.push(`Landed on ${pageName(lead.landingPage)}${lead.pageCount && lead.pageCount > 1 ? ` and opened ${lead.pageCount} pages` : ''}${lead.sessionSeconds ? ` in ${seconds(lead.sessionSeconds)}` : ''}.`);
        if (lead.origin !== 'manual') out.push('The page-by-page visit was not recorded for this lead.');
        return out.join(' ');
    }

    const first = before[0];
    // Told by hand rather than seen in a visit: the visit itself had no known source.
    const seen = touch.channel === 'direct' || touch.landing ? found : 'First visited';
    out.push(`${seen} on ${dateOf(first.startedAt)} and landed on ${pageName(landingOf(first))}.`);
    if (before.length > 1) out.push(`Came back ${times(before.length - 1)} before writing.`);
    const time = new Map<string, number>();
    for (const v of before) for (const p of v.pages) time.set(p.p, (time.get(p.p) ?? 0) + p.s);
    const total = before.reduce((n, v) => n + engagedSeconds(v), 0);
    const longest = Array.from(time.entries()).sort((a, b) => b[1] - a[1])[0];
    if (total >= 5) {
        out.push(`Read ${time.size} ${time.size === 1 ? 'page' : 'pages'} for ${seconds(total)}${time.size > 1 && longest[1] > 0 ? `, longest on ${pageName(longest[0])}` : ''}.`);
    }
    if (lead.reachedBy) out.push(`Got in touch through ${lead.reachedBy}.`);
    else if (lead.sourcePath) out.push(`Wrote to us from ${pageName(lead.sourcePath)}.`);
    return out.join(' ');
}
