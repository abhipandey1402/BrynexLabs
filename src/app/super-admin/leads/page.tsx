import AdminShell from '@/components/admin/AdminShell';
import AddLead from '@/components/admin/control/AddLead';
import LeadsDesk from '@/components/admin/control/LeadsDesk';
import { Problem } from '@/components/admin/control/ui';
import { LEAD_LIMIT } from '@/lib/contactStore';
import { loadLeads } from '@/lib/leadReport';
import { isDbConfigured } from '@/lib/mongodb';
import type { LeadRecord } from '@/lib/leads/types';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
    let leads: LeadRecord[] = [];
    let problem = isDbConfigured() ? null : 'No database is connected. Add MONGODB_URI to see leads.';
    if (!problem) {
        try {
            leads = await loadLeads();
        } catch (err) {
            console.error('[admin] Could not load leads:', err);
            problem = 'The database did not answer. Reload in a minute; if it keeps happening, check MONGODB_URI.';
        }
    }
    return (
        <AdminShell title="Leads" actions={<AddLead />}>
            {problem && <Problem>{problem}</Problem>}
            {leads.length === LEAD_LIMIT && <Problem>Only the newest {LEAD_LIMIT} leads are shown.</Problem>}
            <LeadsDesk leads={leads} now={new Date().toISOString()} />
        </AdminShell>
    );
}
