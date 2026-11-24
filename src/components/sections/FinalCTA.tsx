'use client';

import { useState } from 'react';
import SectionWrapper from '../SectionWrapper';
import Button from '../Button';
import ContactModal from '../ContactModal';
import { trackConversion_StartProjectClick, trackEvent } from '@/lib/tracking';
import { whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';

export default function FinalCTA() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <SectionWrapper id="contact" ariaLabel="Get a free estimate">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background-card px-6 py-14 sm:px-12 md:py-20">
                <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[560px] bg-accent-glow opacity-70" aria-hidden="true" />
                <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-5xl md:leading-[1.05]">
                            Tell us what you&apos;re building.
                        </h2>
                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground-secondary">
                            A senior engineer replies within one business day with next steps and, where we can, a ballpark price. Free, with no obligation.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
                        <Button
                            onClick={() => {
                                trackConversion_StartProjectClick('Final CTA');
                                setIsModalOpen(true);
                            }}
                            variant="primary"
                            size="lg"
                        >
                            Get a free estimate
                        </Button>
                        <a
                            href={whatsappHref('Hi Brynex Labs, I would like to discuss a project.')}
                            target="_blank"
                            rel="noopener"
                            onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
                            className="text-sm font-medium text-foreground-secondary underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-accent"
                        >
                            Or WhatsApp {SITE_PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
