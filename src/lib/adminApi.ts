import 'server-only';
import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifySessionToken } from './adminSession';
import { isDbConfigured } from './mongodb';

export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/**
 * Shared guard for the lead endpoints. The middleware already turns strangers
 * away; checking again here means a routing mistake cannot expose client data.
 */
export async function adminBody(request: NextRequest): Promise<Record<string, unknown> | NextResponse> {
    const denied = await guard(request);
    if (denied) return denied;
    try {
        const body = await request.json();
        return body && typeof body === 'object' ? (body as Record<string, unknown>) : fail('Invalid request.');
    } catch {
        return fail('Invalid request.');
    }
}

export async function guard(request: NextRequest): Promise<NextResponse | null> {
    if (!(await verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value))) return fail('Please sign in again.', 401);
    if (!isDbConfigured()) return fail('MongoDB is not configured.', 503);
    return null;
}

export const str = (value: unknown, max: number) =>
    (typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : undefined);
