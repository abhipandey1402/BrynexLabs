import 'server-only';
import { getDb, isDbConfigured } from './mongodb';
import type { Channel } from './leads/channels';

/** What was paid for a channel in a month, typed in by hand on the Sources page. */
export interface Spend { month: string; channel: Channel; inr: number }
type SpendDoc = Spend & { _id: string };

const collection = async () => (await getDb()).collection<SpendDoc>('channel_spend');

export async function getSpend(fromMonth: string, toMonth: string): Promise<Spend[]> {
    if (!isDbConfigured()) return [];
    const docs = await (await collection()).find({ month: { $gte: fromMonth, $lte: toMonth } }).toArray();
    return docs.map(({ month, channel, inr }) => ({ month, channel, inr }));
}

/** Zero removes the entry. */
export async function setSpend({ month, channel, inr }: Spend): Promise<void> {
    const col = await collection();
    const _id = `${month}|${channel}`;
    if (inr === 0) await col.deleteOne({ _id });
    else await col.updateOne({ _id }, { $set: { month, channel, inr } }, { upsert: true });
}
