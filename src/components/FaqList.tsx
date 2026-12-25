/**
 * Fold-out questions in plain HTML. Every answer is in the page source, so
 * people, search engines and AI tools all read the same text without scripts.
 */
export default function FaqList({ faqs, className = '' }: { faqs: { q: string; a: string }[]; className?: string }) {
    return (
        <div className={`border-t border-border ${className}`}>
            {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                        <h3 className="text-lg font-medium leading-snug tracking-[-0.01em] text-foreground md:text-xl">{f.q}</h3>
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mt-1 shrink-0 text-foreground-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true">
                            <path d="M9 3v12M3 9h12" />
                        </svg>
                    </summary>
                    <p className="max-w-[68ch] pb-6 leading-relaxed text-foreground-secondary">{f.a}</p>
                </details>
            ))}
        </div>
    );
}
