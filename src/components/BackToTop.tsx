'use client';

import { ArrowUp } from 'lucide-react';

/** Footer "Back to top": smooth unless the visitor prefers reduced motion. */
export default function BackToTop() {
    return (
        <button
            type="button"
            onClick={() => {
                const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            }}
            className="group inline-flex min-h-8 items-center gap-1.5 rounded-full bg-white/[0.06] py-1 pl-3 pr-1.5 text-[13px] font-semibold text-white/85 ring-1 ring-white/15 transition-colors hover:bg-[#FB923C] hover:text-[#0B0B0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C]"
        >
            Back to top
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:-translate-y-0.5" aria-hidden="true">
                <ArrowUp size={12} strokeWidth={2.5} />
            </span>
        </button>
    );
}
