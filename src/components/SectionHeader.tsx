import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * One header pattern for every homepage section: left-aligned on the shared
 * container edge, a plain heading, an optional one-paragraph intro, and an
 * optional link on the right. Keeps sections lined up and quiet.
 */
export default function SectionHeader({
    id,
    title,
    intro,
    action,
    className = '',
}: {
    id?: string;
    title: ReactNode;
    intro?: ReactNode;
    action?: { label: string; href: string };
    className?: string;
}) {
    return (
        <div className={`mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between ${className}`}>
            <div className="max-w-2xl">
                <h2 id={id} className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-[2.6rem] md:leading-[1.1]">
                    {title}
                </h2>
                {intro && <p className="mt-4 text-base leading-relaxed text-foreground-secondary md:text-lg">{intro}</p>}
            </div>
            {action && (
                <Link
                    href={action.href}
                    className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent md:self-auto"
                >
                    {action.label}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Link>
            )}
        </div>
    );
}
