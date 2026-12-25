'use client';

import { useCallback, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

/** Sends a change, then waits for the page to show it before saying it is done. */
export function useSave() {
    const router = useRouter();
    const [sending, setSending] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [refreshing, start] = useTransition();
    const lock = useRef(false);

    const save = useCallback(async (key: string, url: string, method: string, body?: unknown): Promise<Record<string, unknown> | null> => {
        if (lock.current) return null;
        lock.current = true;
        setSending(key);
        setError(null);
        try {
            const res = await fetch(url, {
                method,
                ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
            });
            const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
            if (!res.ok) {
                setError(typeof data.error === 'string' ? data.error : 'That did not save. Try again.');
                return null;
            }
            start(() => router.refresh());
            return data;
        } catch {
            setError('You seem to be offline. Nothing was saved.');
            return null;
        } finally {
            lock.current = false;
            setSending(null);
        }
    }, [router]);

    return { save, sending, busy: sending !== null || refreshing, error, setError };
}
