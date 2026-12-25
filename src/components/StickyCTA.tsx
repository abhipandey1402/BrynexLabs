'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import ContactModal from './ContactModal';
import { trackConversion_StartProjectClick } from '@/lib/tracking';

export default function StickyCTA() {
    const [isVisible, setIsVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    // The contact page already shows the form this button opens.
    const onContactPage = usePathname() === '/contact';

    useEffect(() => {
        const toggleVisibility = () => {
            // Phones and tablets only: on desktop the sticky header carries the same button.
            // Show after the hero; step aside near the end of the page, where the
            // page's own closing CTA and the footer take over.
            const doc = document.documentElement;
            const nearEnd = window.scrollY + window.innerHeight > doc.scrollHeight - 1100;
            setIsVisible(window.scrollY > 400 && !nearEnd);
        };
        toggleVisibility();

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    if (onContactPage) return null;

    return (
        <>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <div 
                className={`[body[data-menu-open]_&]:hidden lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'
                }`}
            >
                {/*
                  Solid themed surface with a subtle border so it pops over any content.
                  Padding is asymmetrical to account for the button on the right.
                */}
                <div className="bg-background border border-border p-2 pr-2.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.15)] flex items-center justify-between gap-3 md:gap-5 ring-1 ring-white/5 mx-auto w-[90vw] md:w-auto max-w-[400px] md:max-w-none">
                    <span className="hidden md:inline-block pl-4 text-sm font-semibold text-foreground-secondary whitespace-nowrap">
                        Building with AI? Get a free, fixed-scope estimate.
                    </span>
                    <button 
                        onClick={() => {
                            trackConversion_StartProjectClick('Sticky Scroll CTA');
                            setIsModalOpen(true);
                        }}
                        className="w-full md:w-auto bg-accent hover:bg-accent-dark transition-all text-white text-sm font-bold px-6 py-2.5 rounded-full flex items-center justify-center gap-2 shadow-button whitespace-nowrap"
                    >
                        Get a free estimate
                    </button>
                </div>
            </div>
        </>
    );
}
