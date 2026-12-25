import { NextRequest, NextResponse } from 'next/server';
import { adminBody, fail } from '@/lib/adminApi';
import { CHANNEL_LABELS, type Channel } from '@/lib/leads/channels';
import { setSpend } from '@/lib/spendStore';

export const runtime = 'nodejs';

export async function PUT(request: NextRequest) {
    const body = await adminBody(request);
    if (body instanceof NextResponse) return body;
    const { month, channel, inr } = body;
    if (typeof month !== 'string' || !/^20\d\d-(0[1-9]|1[0-2])$/.test(month)) return fail('Choose a month.');
    if (typeof channel !== 'string' || !(channel in CHANNEL_LABELS)) return fail('Choose a channel.');
    if (typeof inr !== 'number' || !Number.isFinite(inr) || inr < 0 || inr > 1e9) return fail('Enter the amount in rupees.');
    await setSpend({ month, channel: channel as Channel, inr: Math.round(inr) });
    return NextResponse.json({ ok: true });
}
