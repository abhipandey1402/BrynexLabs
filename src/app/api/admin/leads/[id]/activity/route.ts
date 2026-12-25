import { NextRequest, NextResponse } from 'next/server';
import { adminBody, fail, str } from '@/lib/adminApi';
import { addActivity, addNote } from '@/lib/contactStore';
import { CONTACT_TYPES, type ActivityType } from '@/lib/leads/types';

export const runtime = 'nodejs';

/** Logs a call, message or meeting, or saves a note. */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
    const body = await adminBody(request);
    if (body instanceof NextResponse) return body;
    const text = str(body.text, 2000);
    if (body.type === 'note') {
        if (!text) return fail('Write something first.');
        return (await addNote(params.id, text)) ? NextResponse.json({ ok: true }) : fail('That lead no longer exists.', 404);
    }
    if (!CONTACT_TYPES.includes(body.type as ActivityType)) return fail('Choose what you did.');
    return (await addActivity(params.id, body.type as ActivityType, text ?? ''))
        ? NextResponse.json({ ok: true })
        : fail('That lead no longer exists.', 404);
}
