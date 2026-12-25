import { NextRequest, NextResponse } from 'next/server';
import { adminBody, fail, guard } from '@/lib/adminApi';
import { deleteSubmission, updateSubmission } from '@/lib/contactStore';
import { cleanUpdate } from '@/lib/leads/validate';

export const runtime = 'nodejs';

interface Params { params: { id: string } }

export async function PATCH(request: NextRequest, { params }: Params) {
    const body = await adminBody(request);
    if (body instanceof NextResponse) return body;
    const update = cleanUpdate(body);
    if (typeof update === 'string') return fail(update);
    return (await updateSubmission(params.id, update)) ? NextResponse.json({ ok: true }) : fail('That lead no longer exists.', 404);
}

/** Also deletes the visits that belong to the lead. */
export async function DELETE(request: NextRequest, { params }: Params) {
    const denied = await guard(request);
    if (denied) return denied;
    return (await deleteSubmission(params.id)) ? NextResponse.json({ ok: true }) : fail('That lead no longer exists.', 404);
}
