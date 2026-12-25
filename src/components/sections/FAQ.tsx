'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';

export interface FAQItem {
    q: string;
    a: string;
}

/** Accessible accordion: real buttons with aria-expanded/aria-controls, one open at a time. */
export default function FAQ({ faqs }: { faqs: FAQItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const baseId = useId();

    return (
        <SectionWrapper id="faq" ariaLabel="Frequently asked questions">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <h2 className="text-[2rem] font-medium text-foreground md:text-[2.75rem]">
                            Questions buyers ask us
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-foreground-secondary md:text-lg">
                            Cost, timelines, who owns the code and how we work. If yours is not here, ask an engineer.
                        </p>
                        <Link href="/contact" className="mt-6 inline-block font-semibold text-foreground underline decoration-border underline-offset-[6px] hover:text-accent hover:decoration-accent">
                            Ask a question
                        </Link>
                    </div>
                </div>

                <ul className="divide-y divide-border border-y border-border lg:col-span-8">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const buttonId = `${baseId}-q-${index}`;
                        const panelId = `${baseId}-a-${index}`;
                        return (
                            <li key={faq.q}>
                                <h3>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                                    >
                                        <span className={`text-lg font-medium transition-colors sm:text-xl ${isOpen ? 'text-foreground' : 'text-foreground-secondary group-hover:text-foreground'}`}>
                                            {faq.q}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${isOpen ? 'border-accent/40 bg-accent/10 text-accent' : 'border-border text-foreground-muted group-hover:text-foreground'}`}
                                        >
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                                                <path d="M12 5v14M5 12h14" />
                                            </svg>
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-[65ch] pb-6 leading-relaxed text-foreground-secondary">{faq.a}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </SectionWrapper>
    );
}
