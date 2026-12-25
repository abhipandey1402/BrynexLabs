import { NextResponse } from 'next/server';
import { emailService } from '@/lib/email';
import { contactEmailTemplate } from '@/lib/templates/contact-email';
import { addQualification, rescore } from '@/lib/contactStore';
import { isDbConfigured } from '@/lib/mongodb';
import { LEAD_NEEDS, LEAD_BUDGETS, LEAD_TIMELINES } from '@/data/site';

export const runtime = 'nodejs';

const NOTIFY_EMAIL =
    process.env.CONTACT_NOTIFY_EMAIL ||
    'pandeyabhi142002@gmail.com,hello@brynex.in,tiwari.rnf@gmail.com';

const cap = (value: unknown, max: number): string =>
    typeof value === 'string' ? value.trim().slice(0, max) : '';

const valueIn = (list: { value: string }[], raw: unknown): string | undefined =>
    typeof raw === 'string' && list.some((o) => o.value === raw) ? raw : undefined;

const labelOf = (list: { value: string; label: string }[], value?: string) =>
    value ? list.find((o) => o.value === value)?.label : undefined;

/**
 * Step 2 of the lead form: optional budget, timeline, details and call slot,
 * attached to the lead created in step 1. Writes are restricted to these
 * fields, once, within 6 hours (see addQualification).
 */
export async function POST(request: Request) {
    if (!isDbConfigured()) {
        return NextResponse.json({ error: 'Not available' }, { status: 503 });
    }

    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const id = cap(body.id, 40);
    const budget = valueIn(LEAD_BUDGETS, body.budget);
    const timeline = valueIn(LEAD_TIMELINES, body.timeline);
    const projectDetails = cap(body.projectDetails, 5000);
    const preferredDate = cap(body.date, 20);
    const preferredTime = cap(body.time, 20);

    if (!id) return NextResponse.json({ error: 'Missing lead id' }, { status: 400 });

    const updated = await addQualification(id, {
        budget,
        timeline,
        projectDetails: projectDetails || undefined,
        preferredDate: preferredDate || undefined,
        preferredTime: preferredTime || undefined,
    });
    if (!updated) {
        return NextResponse.json({ error: 'Lead not found or already updated' }, { status: 404 });
    }

    // Score again now that budget and timeline are known.
    let leadScore = updated.leadScore;
    try {
        leadScore = await rescore(updated);
    } catch (err) {
        console.error('[contact/qualify] Failed to store lead score:', err);
    }

    await emailService.sendMailWithRetry({
        to: NOTIFY_EMAIL,
        subject: `Lead qualified (${leadScore}/100): ${updated.name}`,
        html: contactEmailTemplate({
            name: updated.name,
            email: updated.email,
            phone: updated.phone,
            date: updated.preferredDate,
            time: updated.preferredTime,
            details: updated.projectDetails,
            timezone: updated.timezone,
            need: labelOf(LEAD_NEEDS, updated.need),
            budget: labelOf(LEAD_BUDGETS, updated.budget),
            timeline: labelOf(LEAD_TIMELINES, updated.timeline),
            sourcePath: updated.sourcePath,
            landingPage: updated.landingPage,
            ctaSource: updated.ctaSource,
            country: updated.country,
            leadScore,
            foundUs: updated.source,
            kind: 'qualified',
        }),
        replyTo: updated.email,
    });

    return NextResponse.json({ success: true });
}
