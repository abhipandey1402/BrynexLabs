import type { ReactNode } from 'react';

interface SectionWrapperProps {
    id?: string;
    children: ReactNode;
    className?: string;
    ariaLabel?: string;
}

/** Shared section rhythm: generous vertical space on one container edge. */
export default function SectionWrapper({ id, children, className = '', ariaLabel }: SectionWrapperProps) {
    return (
        <section id={id} aria-label={ariaLabel} className={`px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:py-24 ${className}`}>
            <div className="mx-auto max-w-container">{children}</div>
        </section>
    );
}
