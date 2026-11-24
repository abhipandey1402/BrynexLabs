'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '../Button';
import ContactModal from '../ContactModal';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

/** Real shipped work: the proof panel beside the headline. */
const SHIPPED = [
    { name: 'Clinizy Care', what: 'Hospital software we build and run ourselves', href: '/case-studies/clinizy-care' },
    { name: 'RegorTalent', what: 'AI interviewing and hiring platform', href: '/case-studies/regortalent-ai-recruitment-platform' },
    { name: 'ExamPapers', what: 'AI exam-prep and mock-test platform', href: '/case-studies/exampapers-ai-exam-prep-platform' },
];

const TRUST = ['Fixed price, agreed up front', 'You own 100% of the code', 'Reply within one business day'];

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" aria-label="Hero" className="relative overflow-hidden px-6 pt-32 pb-20 md:px-8 md:pt-40 md:pb-28">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* One soft glow, offset towards the headline. */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -top-24 left-[-10%] h-[620px] w-[820px] bg-hero-glow opacity-80" />
            </div>

            <div className="relative mx-auto grid max-w-container items-center gap-14 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7 animate-fade-in-up">
                    <Link
                        href="/ai-development-company-in-india"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background-card/70 px-3.5 py-1.5 text-sm font-medium text-foreground-secondary backdrop-blur transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        AI development company in India
                    </Link>

                    {/* The only h1 on the page; carries the primary commercial keywords. */}
                    <h1 className="mt-8 max-w-[15ch] text-[2.5rem] font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.6rem]">
                        AI agents and custom software, built for production.
                    </h1>

                    <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Senior engineers who build AI agents, LLM apps, SaaS products and MVPs for teams in India, the US and the UK.
                        Fixed-scope pilots start at ₹49,999.
                    </p>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Button
                            onClick={() => {
                                trackConversion_StartProjectClick('Hero Primary Button');
                                setIsModalOpen(true);
                            }}
                            variant="primary"
                            size="lg"
                        >
                            Get a free estimate
                        </Button>
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center justify-center rounded-button border border-border px-8 py-4 text-lg font-medium text-foreground transition-colors hover:border-border-hover hover:bg-background-tertiary"
                        >
                            See our work
                        </Link>
                    </div>

                    <ul className="mt-10 flex flex-col gap-2.5 text-sm text-foreground-secondary sm:flex-row sm:flex-wrap sm:gap-x-7">
                        {TRUST.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-accent" aria-hidden="true">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <section aria-labelledby="shipped-heading" className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
                    <div className="rounded-3xl border border-border bg-background-card/80 p-7 backdrop-blur sm:p-8">
                        <h2 id="shipped-heading" className="text-base font-semibold text-foreground">Shipped to production</h2>
                        <p className="mt-1 text-sm text-foreground-muted">Products our team has designed, built and launched.</p>
                        <ul className="mt-6 divide-y divide-border">
                            {SHIPPED.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="group flex items-center justify-between gap-4 py-4">
                                        <span>
                                            <span className="block font-semibold text-foreground transition-colors group-hover:text-accent">{item.name}</span>
                                            <span className="mt-0.5 block text-sm text-foreground-secondary">{item.what}</span>
                                        </span>
                                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                                            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href="/case-studies" className="mt-2 inline-block text-sm font-semibold text-accent hover:underline">
                            Read the case studies
                        </Link>
                    </div>
                </section>
            </div>
        </section>
    );
}
