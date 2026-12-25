'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

/** Shared by the self-playing hero pieces (AgentRun, ServiceCircle). Styles: `.run-*` in globals.css. */

export const vars = (v: Record<string, string>) => v as CSSProperties;

/** Text that is written out word by word, starting `at` seconds after it appears. */
export function Written({ text, at, gap }: { text: string; at: number; gap: number }) {
    return (
        <>
            {text.split(' ').map((word, i) => (
                <span key={i} className="run-word" style={vars({ '--w': `${(at + i * gap).toFixed(2)}s` })}>
                    {word}{' '}
                </span>
            ))}
        </>
    );
}

/** True while the element is on screen, so nothing plays (or finishes) unseen. */
export function useOnScreen<T extends Element>(): [RefObject<T>, boolean] {
    const ref = useRef<T>(null);
    const [onScreen, setOnScreen] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) {
            setOnScreen(true);
            return;
        }
        const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return [ref, onScreen];
}
