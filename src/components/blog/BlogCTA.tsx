'use client';

import Link from 'next/link';
import StartProjectButton from '../StartProjectButton';

export interface BlogCtaContext {
    slug: string;
    /** The service this article belongs to, used to make the offer specific. */
    service?: { label: string; href: string };
}

/** "Custom Software Development" reads as "custom software development" mid-sentence; AI, SaaS and names keep their case. */
const inSentence = (label: string) => label.replace(/\b[A-Z][a-z]+\b/g, (w) => (w === 'India' ? w : w.toLowerCase()));

/**
 * In-article offer. Two per article: the first names the related service, the
 * second offers the cost estimator, so a reader never sees the same block twice.
 * Titles are paragraphs, not headings, to keep the article outline clean.
 */
export default function BlogCTA({ position = 0, context }: { position?: number; context?: BlogCtaContext }) {
    const service = context?.service;
    const first = position === 0;

    const title = first
        ? service
            ? `Need help with ${inSentence(service.label)}?`
            : 'Planning something like this?'
        : 'Want a price for your project?';
    const body = first
        ? 'Tell us what you are building. A senior engineer replies within 2 hours (8 am–11 pm IST) with next steps and a rough price, and says so if you do not need us.'
        : 'Send a short brief for a free estimate, or work out a range yourself in two minutes. No sign-up needed.';
    const secondary = first && service
        ? { label: 'See how we do it', href: service.href }
        : { label: 'Try the cost estimator', href: '/tools/software-cost-estimator' };

    return (
        <aside aria-label="Work with Brynex Labs" className="not-prose my-14 rounded-xl bg-[#0A0F19] p-7 md:p-10">
            <div className="relative">
                <p className="text-2xl font-medium leading-tight tracking-[-0.03em] text-white md:text-3xl">{title}</p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-300 md:text-lg">{body}</p>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <StartProjectButton source={`In-blog CTA ${position + 1}: ${context?.slug ?? 'preview'}`} label="Get a free estimate" size="md" className="justify-center" />
                    <Link href={secondary.href} className="text-center font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white sm:text-left">
                        {secondary.label}
                    </Link>
                </div>
            </div>
        </aside>
    );
}
