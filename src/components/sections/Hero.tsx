'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '../Button';
import ContactModal from '../ContactModal';
import AgentRun from '../hero/AgentRun';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" aria-label="Hero" className="night dark px-5 pb-14 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-36">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="mx-auto max-w-container">
                {/* The only h1 on the page; carries the primary commercial keywords. */}
                <h1 className="max-w-[13em] text-[2.7rem] font-medium leading-[1] !tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-[5.6rem]">
                    AI agents and software, shipped to production.
                </h1>

                <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
                    <p className="max-w-[38rem] text-lg leading-relaxed text-foreground-secondary md:text-xl md:leading-[1.55] lg:col-span-7">
                        We are a small team of senior engineers in India. We build AI agents, LLM apps and SaaS products for
                        companies here, in the US and in the UK, and you see working software every week.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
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
                            className="inline-flex items-center justify-center rounded-button border border-border-hover px-8 py-4 text-lg font-medium text-foreground transition-colors hover:border-foreground"
                        >
                            See our work
                        </Link>
                    </div>
                </div>

                <AgentRun className="mt-12 md:mt-16" />
            </div>
        </section>
    );
}
