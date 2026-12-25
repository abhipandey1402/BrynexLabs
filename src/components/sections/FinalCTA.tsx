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
        <SectionWrapper id="contact" ariaLabel="Get a free estimate" className="night dark">
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                    <h2 className="text-[2.4rem] font-medium leading-[1.03] !tracking-[-0.045em] text-foreground md:text-7xl">
                        Tell us what you&apos;re building.
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-secondary md:text-xl md:leading-relaxed">
                        A senior engineer will reply within 2 hours, any day from 8 am to 11 pm IST, with next steps and a
                        rough price where we can give one. It costs nothing to ask.
                    </p>
                </div>
                <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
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
                        className="font-medium text-foreground-secondary underline decoration-border underline-offset-[6px] hover:text-foreground hover:decoration-foreground"
                    >
                        Or WhatsApp {SITE_PHONE_DISPLAY}
                    </a>
                </div>
            </div>
        </SectionWrapper>
    );
}
