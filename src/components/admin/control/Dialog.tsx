'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Native dialog: focus is kept inside, Escape closes, the page behind is inert. */
export default function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (el && !el.open) {
            el.showModal();
            // The browser would focus the scroll area; React drops the autofocus attribute.
            el.querySelector<HTMLElement>('[data-autofocus]')?.focus();
        }
        return () => el?.close();
    }, []);
    return (
        <dialog
            ref={ref}
            aria-label={title}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            onMouseDown={(e) => { if (e.target === ref.current) onClose(); }}
            className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-border bg-background p-0 text-foreground backdrop:bg-black/60"
        >
            <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
                <h2 className="mb-6 text-2xl font-medium">{title}</h2>
                {children}
            </div>
        </dialog>
    );
}
