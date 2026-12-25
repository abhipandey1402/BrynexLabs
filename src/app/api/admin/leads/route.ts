import { NextRequest, NextResponse } from 'next/server';
import { adminBody, fail, str } from '@/lib/adminApi';
import { saveSubmission, updateSubmission } from '@/lib/contactStore';
import { deriveCountry, emailMeta } from '@/lib/leadEnrichment';
import { CHANNEL_LABELS, MANUAL_CHANNELS, type Channel } from '@/lib/leads/channels';
import { cleanUpdate } from '@/lib/leads/validate';
import { visitByRef } from '@/lib/visitStore';
import { LEAD_NEEDS } from '@/data/site';

export const runtime = 'nodejs';

/** Adds a lead that did not come through the form: WhatsApp, a call, a referral. */
export async function POST(request: NextRequest) {
    const body = await adminBody(request);
    if (body instanceof NextResponse) return body;

    const name = str(body.name, 120);
    const email = str(body.email, 200);
    const phone = str(body.phone, 30);
    const ref = str(body.ref, 20);
    if (!name) return fail('Add a name.');
    if (!email && !phone) return fail('Add an email or a phone number.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('That email address does not look right.');
    if (!MANUAL_CHANNELS.includes(body.channel as Channel)) return fail('Choose how they reached you.');
    const channel = body.channel as Channel;

    const visit = ref ? await visitByRef(ref) : null;
    if (ref && !visit) return fail('No visit matches that reference code. Check it, or leave it empty.');

    const lead = await saveSubmission({
        name,
        email: email ?? '',
        phone,
        company: str(body.company, 120),
        timezone: 'Unknown',
        need: LEAD_NEEDS.find((n) => n.value === body.need)?.value,
        projectDetails: str(body.projectDetails, 5000),
        country: str(body.country, 2)?.toUpperCase() ?? visit?.country ?? deriveCountry('', phone),
        ...(email ? emailMeta(email) : {}),
        origin: 'manual',
        channel,
        source: str(body.source, 80) ?? CHANNEL_LABELS[channel],
        ...(visit ? {
            visitId: visit.id,
            visitorId: visit.vid,
            landingPage: visit.pages[0]?.p,
            pagesVisited: visit.pages.map((p) => p.p),
            pageCount: visit.pages.length,
            sessionSeconds: visit.pages.reduce((n, p) => n + p.s, 0),
        } : {}),
    });
    return NextResponse.json({ ok: true, id: lead.id });
}

/** The same change on several leads at once. */
export async function PATCH(request: NextRequest) {
    const body = await adminBody(request);
    if (body instanceof NextResponse) return body;
    const ids = Array.isArray(body.ids) ? body.ids.filter((id): id is string => typeof id === 'string').slice(0, 200) : [];
    if (ids.length === 0) return fail('Select at least one lead.');
    const update = cleanUpdate(body);
    if (typeof update === 'string') return fail(update);
    const results = await Promise.all(ids.map((id) => updateSubmission(id, update)));
    return NextResponse.json({ ok: true, changed: results.filter(Boolean).length });
}
