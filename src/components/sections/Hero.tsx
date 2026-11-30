'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '../Button';
import ContactModal from '../ContactModal';
import AgentRun from '../hero/AgentRun';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

/** Real shipped work, shown as the proof row under the hero. */
const SHIPPED = [
    { name: 'Clinizy Care', what: 'Hospital software we build and run', href: '/case-studies/clinizy-care' },
    { name: 'RegorTalent', what: 'AI interviewing and hiring platform', href: '/case-studies/regortalent-ai-recruitment-platform' },
    { name: 'ExamPapers', what: 'AI exam-prep and mock-test platform', href: '/case-studies/exampapers-ai-exam-prep-platform' },
];

const TRUST = ['Fixed price, agreed up front', 'You own all the code', 'A senior engineer replies within 2 hours'];

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" aria-label="Hero" className="relative overflow-hidden px-6 pb-10 pt-24 md:px-8 md:pb-14 md:pt-28">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* One soft glow behind the headline. */}
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                <div className="absolute -top-32 left-[-15%] h-[680px] w-[900px] bg-hero-glow opacity-90" />
            </div>

            <div className="relative mx-auto grid max-w-container items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
                <div className="lg:col-span-6 xl:col-span-6">
                    <Link
                        href="/ai-development-company-in-india"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background-card/70 px-3.5 py-1.5 text-sm font-medium text-foreground-secondary backdrop-blur transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        AI development company in India
                    </Link>

                    {/* The only h1 on the page; carries the primary commercial keywords. */}
                    <h1 className="mt-7 max-w-[13ch] text-[2.55rem] font-bold leading-[0.98] tracking-[-0.035em] text-foreground sm:text-[4rem] lg:text-[4.4rem] xl:text-[5.1rem]">
                        AI agents and software, shipped to production.
                    </h1>

                    <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-foreground-secondary md:text-[1.3rem] md:leading-[1.6]">
                        A senior engineering team in India. We build AI agents, LLM apps, SaaS products and MVPs for companies in India,
                        the US and the UK, with a working demo every week. Pilots start at ₹49,999.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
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
                            className="inline-flex items-center justify-center rounded-button border border-border bg-background-card/60 px-8 py-4 text-lg font-medium text-foreground backdrop-blur transition-colors hover:border-border-hover hover:bg-background-tertiary"
                        >
                            See our work
                        </Link>
                    </div>

                    <ul className="mt-8 flex flex-col gap-2.5 text-[0.95rem] text-foreground-secondary sm:flex-row sm:flex-wrap sm:gap-x-6">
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

                <div className="mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none xl:pl-6">
                    <AgentRun />
                </div>
            </div>

            {/* Proof row: products we have shipped. */}
            <section aria-labelledby="shipped-heading" className="relative mx-auto mt-14 max-w-container border-t border-border pt-7 md:mt-16">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-12">
                    <h2 id="shipped-heading" className="shrink-0 font-sans text-sm font-semibold text-foreground-secondary">
                        In production today
                    </h2>
                    <ul className="grid flex-1 gap-3 sm:grid-cols-3 sm:gap-6">
                        {SHIPPED.map((item) => (
                            <li key={item.name}>
                                <Link href={item.href} className="group flex items-center justify-between gap-3 rounded-xl py-1">
                                    <span>
                                        <span className="block font-semibold text-foreground transition-colors group-hover:text-accent">{item.name}</span>
                                        <span className="block text-sm text-foreground-secondary">{item.what}</span>
                                    </span>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                                        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </section>
    );
}
