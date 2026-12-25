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
        <div className={`mb-10 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between ${className}`}>
            <div className="max-w-3xl">
                <h2 id={id} className="text-[2rem] font-medium leading-[1.08] text-foreground md:text-5xl">
                    {title}
                </h2>
                {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-secondary">{intro}</p>}
            </div>
            {action && (
                <Link
                    href={action.href}
                    className="shrink-0 self-start font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent md:self-auto"
                >
                    {action.label}
                </Link>
            )}
        </div>
    );
}
