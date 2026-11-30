'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '../Button';
import ContactModal from '../ContactModal';
import AgentRun from '../hero/AgentRun';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

const TRUST = ['Fixed price, agreed up front', 'You own all the code', 'A senior engineer replies within 2 hours'];

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" aria-label="Hero" className="relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-32">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* Backdrop: a faint engineering grid and a slow warm aura. Decorative. */}
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                <div className="hero-grid absolute inset-x-0 top-0 h-[820px]" />
                <div className="hero-aura absolute left-1/2 top-[-140px] h-[760px] w-[1400px] max-w-none -translate-x-1/2" />
            </div>

            <div className="mx-auto max-w-[62rem] text-center">
                <Link
                    href="/ai-development-company-in-india"
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-background-card/80 py-1.5 pl-2 pr-3.5 text-sm font-medium text-foreground-secondary shadow-sm backdrop-blur transition-colors hover:border-accent/40 hover:text-foreground"
                >
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">India</span>
                    AI development company
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-foreground-muted transition-transform group-hover:translate-x-0.5">
                        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Link>

                {/* The only h1 on the page; carries the primary commercial keywords. */}
                <h1 className="mx-auto mt-8 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.2rem]">
                    AI agents and software,{' '}
                    <span className="sm:block sm:bg-gradient-to-b sm:from-foreground sm:to-foreground/55 sm:bg-clip-text sm:text-transparent">shipped to production.</span>
                </h1>

                <p className="mx-auto mt-7 max-w-[40rem] text-lg leading-relaxed text-foreground-secondary md:text-xl md:leading-[1.6]">
                    A senior engineering team in India building AI agents, LLM apps and SaaS products for companies in India,
                    the US and the UK. You see a working demo every week. Pilots start at ₹49,999.
                </p>

                <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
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
                        className="inline-flex items-center justify-center rounded-button border border-border bg-background-card/70 px-8 py-4 text-lg font-medium text-foreground backdrop-blur transition-colors hover:border-border-hover hover:bg-background-tertiary"
                    >
                        See our work
                    </Link>
                </div>

                <ul className="mx-auto mt-7 flex w-fit flex-col items-start gap-2 text-[0.95rem] text-foreground-secondary sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7">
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

            <div className="relative mx-auto mt-14 max-w-[68rem] md:mt-16">
                {/* Warm light under the window. */}
                <div className="pointer-events-none absolute inset-x-[8%] -bottom-6 top-[18%] -z-10 rounded-[40px] bg-accent/25 blur-3xl dark:bg-accent/20" aria-hidden="true" />
                <AgentRun />
            </div>

        </section>
    );
}
