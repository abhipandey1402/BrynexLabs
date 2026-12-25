'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '../Button';
import ContactModal from '../ContactModal';
import ServiceCircle from '../hero/ServiceCircle';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" aria-label="Hero" className="dawn px-5 pb-16 pt-28 text-center sm:px-6 md:px-8 md:pb-24 md:pt-32">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="mx-auto max-w-container">
                {/* The only h1 on the page; carries the primary commercial keywords. */}
                <h1 className="mx-auto max-w-[12em] text-[2.7rem] font-medium leading-[1] !tracking-[-0.05em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.6rem]">
                    AI agents and software, shipped to production.
                </h1>
                <p className="mx-auto mt-6 max-w-[46rem] text-lg leading-relaxed text-foreground-secondary md:mt-7 md:text-xl md:leading-[1.55]">
                    Our senior engineers build AI agents, LLM apps and SaaS products for companies in India, the US and the
                    UK. You see working software every week.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:mt-9">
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
                        className="inline-flex items-center justify-center rounded-button border border-border-hover bg-background-card px-8 py-4 text-lg font-medium text-foreground transition-colors hover:border-foreground"
                    >
                        See our work
                    </Link>
                </div>

                <ServiceCircle className="mt-14 md:mt-16" />
            </div>
        </section>
    );
}
