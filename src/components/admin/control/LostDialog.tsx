'use client';

import { LOST_REASONS, type LostReason } from '@/lib/leads/types';
import Dialog from './Dialog';

/** Losing a lead always asks why; the answers show up in the overview once there are a few. */
export default function LostDialog({ who, busy, onPick, onClose }: { who: string; busy: boolean; onPick: (reason: LostReason) => void; onClose: () => void }) {
    return (
        <Dialog title={`Why was ${who} lost?`} onClose={onClose}>
            <ul className="border-b border-border">
                {(Object.keys(LOST_REASONS) as LostReason[]).map((key) => (
                    <li key={key}>
                        <button type="button" disabled={busy} onClick={() => onPick(key)} className="min-h-[48px] w-full border-t border-border text-left font-medium text-foreground transition-colors hover:text-accent disabled:opacity-60">
                            {LOST_REASONS[key]}
                        </button>
                    </li>
                ))}
            </ul>
            <button type="button" data-autofocus onClick={onClose} className="mt-5 min-h-[40px] text-sm font-medium text-foreground-secondary hover:text-foreground">Keep the lead open</button>
        </Dialog>
    );
}
