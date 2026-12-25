import { CHANNEL_LABELS } from '@/lib/leads/channels';
import { LEAD_NEEDS } from '@/data/site';
import { STAGE_LABELS, stageOf, type LeadRecord } from '@/lib/leads/types';

/** Quotes a cell and stops a spreadsheet from running it as a formula. */
export function cell(value: unknown): string {
    const raw = String(value ?? '');
    const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

const COLUMNS: [string, (l: LeadRecord) => unknown][] = [
    ['Name', (l) => l.name], ['Email', (l) => l.email], ['Phone', (l) => l.phone], ['Company', (l) => l.companyDomain],
    ['Country', (l) => l.country], ['Stage', (l) => STAGE_LABELS[stageOf(l.status)]], ['Lost because', (l) => l.lostReason],
    ['Score', (l) => l.leadScore], ['Needs', (l) => LEAD_NEEDS.find((n) => n.value === l.need)?.label ?? l.need], ['Deal value', (l) => l.value], ['Currency', (l) => (l.value ? l.currency : '')],
    ['Channel', (l) => CHANNEL_LABELS[l.channel]], ['First found through', (l) => l.first?.source ?? l.source],
    ['Last visit came from', (l) => l.last?.source ?? l.source], ['Campaign', (l) => l.first?.campaign], ['Landing page', (l) => l.first?.landing],
    ['Follow-up', (l) => l.followUpAt], ['First reply', (l) => l.firstContactedAt], ['Received', (l) => l.createdAt],
    ['Wrote before', (l) => (l.repeatOf ? 'yes' : '')], ['Test or spam', (l) => (l.excluded ? 'yes' : '')],
];

export const leadsCsv = (leads: LeadRecord[]) =>
    [COLUMNS.map(([name]) => name), ...leads.map((l) => COLUMNS.map(([, get]) => get(l)))].map((row) => row.map(cell).join(',')).join('\r\n');
