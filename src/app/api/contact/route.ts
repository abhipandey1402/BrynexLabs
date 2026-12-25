import { NextResponse } from 'next/server';
import { emailService } from '@/lib/email';
import { contactEmailTemplate } from '@/lib/templates/contact-email';
import { saveSubmission, recordEmailResult } from '@/lib/contactStore';
import { deadline } from '@/lib/deadline';
import { deriveCountry, emailMeta } from '@/lib/leadEnrichment';
import { scoreLead } from '@/lib/leads/score';
import { isDbConfigured } from '@/lib/mongodb';
import { LEAD_NEEDS, LEAD_BUDGETS, LEAD_TIMELINES } from '@/data/site';

/** Accept only known option values; return the human label for emails. */
function option(list: { value: string; label: string }[], raw: unknown): { value?: string; label?: string } {
    const found = typeof raw === 'string' ? list.find((o) => o.value === raw) : undefined;
    return found ? { value: found.value, label: found.label } : {};
}

export const runtime = 'nodejs';

/** Vercel geo headers arrive URI-encoded (e.g. "S%C3%A3o%20Paulo"). */
const safeDecode = (value: string): string => {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
};

const NOTIFY_EMAIL =
    process.env.CONTACT_NOTIFY_EMAIL ||
    'pandeyabhi142002@gmail.com,hello@brynex.in,tiwari.rnf@gmail.com';

const cap = (value: unknown, max: number): string =>
    typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const name = cap(body.name, 120);
    const email = cap(body.email, 200);
    const phone = cap(body.phone, 30);
    const date = cap(body.date, 20);
    const time = cap(body.time, 20);
    const projectDetails = cap(body.projectDetails, 5000);
    const timezone = cap(body.timezone, 60) || 'Unknown';
    const sourcePath = cap(body.source, 200);
    const ctaSource = cap(body.ctaSource, 80);
    const need = option(LEAD_NEEDS, body.need);
    const budget = option(LEAD_BUDGETS, body.budget);
    const timeline = option(LEAD_TIMELINES, body.timeline);

    // Honeypot: real visitors never see or fill this field. Pretend success.
    if (cap(body.website, 200)) {
        return NextResponse.json({ success: true });
    }

    // First-touch marketing attribution (client-captured) + geo (edge headers).
    const attribution = (body.attribution ?? {}) as Record<string, unknown>;
    const utmSource = cap(attribution.utmSource, 120);
    const utmMedium = cap(attribution.utmMedium, 120);
    const utmCampaign = cap(attribution.utmCampaign, 160);
    const utmTerm = cap(attribution.utmTerm, 160);
    const utmContent = cap(attribution.utmContent, 160);
    const referrer = cap(attribution.referrer, 300);
    const landingPage = cap(attribution.landingPage, 200);
    const gclid = cap(attribution.gclid, 200);
    const msclkid = cap(attribution.msclkid, 200);

    // Which visit this came from (src/lib/journey.ts). Bad ids are dropped, never an error.
    const journey = (body.journey ?? {}) as Record<string, unknown>;
    const visitRef = (value: unknown) => (typeof value === 'string' && /^[0-9a-f]{32}$/.test(value) ? value : undefined);
    const visitId = visitRef(journey.visitId);
    const visitorId = visitRef(journey.visitorId);

    // Geo: Vercel edge headers, with phone/timezone fallbacks for country.
    const headerCountry = cap(request.headers.get('x-vercel-ip-country'), 8);
    const country = deriveCountry(headerCountry, phone, timezone);
    const city = safeDecode(cap(request.headers.get('x-vercel-ip-city'), 80));
    const region = safeDecode(cap(request.headers.get('x-vercel-ip-country-region'), 80));
    const ip = cap(request.headers.get('x-forwarded-for'), 100).split(',')[0].trim();
    const language = cap(request.headers.get('accept-language'), 120).split(',')[0].trim();

    // Session engagement (client-tracked) — capped defensively.
    const engagement = (body.engagement ?? {}) as Record<string, unknown>;
    const pagesVisited = Array.isArray(engagement.pagesVisited)
        ? engagement.pagesVisited.filter((p): p is string => typeof p === 'string').map((p) => p.slice(0, 200)).slice(0, 25)
        : [];
    const pageCount = typeof engagement.pageCount === 'number' && Number.isFinite(engagement.pageCount)
        ? Math.min(Math.max(0, Math.round(engagement.pageCount)), 1000)
        : pagesVisited.length;
    const sessionSeconds = typeof engagement.sessionSeconds === 'number' && Number.isFinite(engagement.sessionSeconds)
        ? Math.min(Math.max(0, Math.round(engagement.sessionSeconds)), 86_400)
        : 0;

    // Automated enrichment + scoring.
    const { emailType, companyDomain } = emailMeta(email);
    let foundUs: string | undefined;
    let { score: leadScore } = scoreLead({
        emailType,
        hasPhone: Boolean(phone),
        projectDetailsLength: body.prefilled === true ? 0 : projectDetails.length,
        pageCount,
        sessionSeconds,
        sourcePath: sourcePath || undefined,
        landingPage: landingPage || undefined,
        pagesVisited,
        country,
        budget: budget.value,
        timeline: timeline.value,
    });

    // The call slot is optional now: name + email is enough to be a lead.
    if (!name || !email) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // 1) Persist the lead FIRST — a flaky SMTP relay must never lose a submission.
    let submissionId: string | null = null;
    if (isDbConfigured()) {
        try {
            // A database that hangs must not hold back the email below.
            const submission = await deadline(8_000, saveSubmission({
                name,
                email,
                phone: phone || undefined,
                preferredDate: date || undefined,
                preferredTime: time || undefined,
                timezone,
                need: need.value,
                budget: budget.value,
                timeline: timeline.value,
                ctaSource: ctaSource || undefined,
                gclid: gclid || undefined,
                msclkid: msclkid || undefined,
                projectDetails: projectDetails || undefined,
                sourcePath: sourcePath || undefined,
                userAgent: request.headers.get('user-agent')?.slice(0, 300) ?? undefined,
                utmSource: utmSource || undefined,
                utmMedium: utmMedium || undefined,
                utmCampaign: utmCampaign || undefined,
                utmTerm: utmTerm || undefined,
                utmContent: utmContent || undefined,
                referrer: referrer || undefined,
                landingPage: landingPage || undefined,
                country: country || undefined,
                city: city || undefined,
                region: region || undefined,
                ip: ip || undefined,
                language: language || undefined,
                pagesVisited: pagesVisited.length > 0 ? pagesVisited : undefined,
                pageCount: pageCount || undefined,
                sessionSeconds: sessionSeconds || undefined,
                emailType,
                companyDomain,
                prefilled: body.prefilled === true || undefined,
                visitId,
                visitorId,
                // Sent from a browser the team marked as its own.
                excluded: journey.internal === true || undefined,
            }));
            submissionId = submission.id;
            leadScore = submission.leadScore ?? leadScore;
            foundUs = submission.source;
        } catch (err) {
            console.error('[contact] Failed to persist submission:', err);
        }
    }

    // 2) Notify with retry + exponential backoff (never throws).
    const emailHtml = contactEmailTemplate({
        name,
        email,
        phone,
        date,
        time,
        details: projectDetails,
        timezone,
        need: need.label,
        budget: budget.label,
        timeline: timeline.label,
        sourcePath,
        landingPage,
        ctaSource,
        country,
        leadScore,
        foundUs,
        kind: 'new',
    });

    const result = await emailService.sendMailWithRetry({
        to: NOTIFY_EMAIL,
        subject: `New lead (${leadScore}/100): ${name}${need.label ? ` · ${need.label}` : ''}`,
        html: emailHtml,
        replyTo: email,
    });

    if (submissionId) {
        try {
            await recordEmailResult(submissionId, result);
        } catch (err) {
            console.error('[contact] Failed to record email result:', err);
        }
    }

    // The submission is stored — succeed even if the notification email failed
    // after all retries; the admin panel shows it as failed with a retry action.
    if (submissionId || result.ok) {
        return NextResponse.json({ success: true, id: submissionId });
    }

    console.error('[contact] No DB and email failed after retries:', result.error);
    return NextResponse.json(
        { error: 'Failed to send your request. Please try again.' },
        { status: 500 },
    );
}
