import { NextRequest, NextResponse } from 'next/server';
import { guard } from '@/lib/adminApi';
import { latestLead } from '@/lib/contactStore';
import { liveVisits } from '@/lib/visitStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Polled by the admin while it is open: who is on the site, and is there a new lead? */
export async function GET(request: NextRequest) {
    const denied = await guard(request);
    if (denied) return denied;
    const [live, lead] = await Promise.all([liveVisits(), latestLead()]);
    return NextResponse.json({
        live: live.map((v) => ({
            id: v.id, page: v.pages[v.pages.length - 1]?.p ?? '/', pages: v.pages.length, source: v.source,
            city: v.city, country: v.country, leadId: v.leadId,
        })),
        lead,
    });
}
