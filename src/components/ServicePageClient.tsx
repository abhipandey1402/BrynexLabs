'use client';

import { Fragment, useState, useEffect } from 'react';
import Link from 'next/link';
import { ServiceDetail, CustomSection, resolveServiceTheme } from '@/data/service-types';
import { buildThemeStyle, SECTION_BG_CLASS, DENSITY_SECTION_CLASS, BUTTON_STYLE_CLASS } from '@/lib/serviceTheme';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import ContactModal from './ContactModal';
import TechMarquee from './TechMarquee';
import Breadcrumbs from './Breadcrumbs';
import PageHeroBackdrop from './PageHeroBackdrop';
import { trackConversion_StartProjectClick, trackConversion_ServiceView, trackEvent } from '@/lib/tracking';
import { whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';

interface ServicePageClientProps {
    service: ServiceDetail;
    /** Which market copy this canonical page renders. */
    market?: 'GLOBAL' | 'IN';
}

export default function ServicePageClient({ service, market = 'GLOBAL' }: ServicePageClientProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Presentation config — falls back to the shipped look when unset.
    const customSections = service.customSections ?? [];
    const theme = resolveServiceTheme(service.theme, customSections.map((c) => c.id));
    const themeStyle = buildThemeStyle(service.theme);
    const densityClass = DENSITY_SECTION_CLASS[theme.density];
    const primaryBtnClass = BUTTON_STYLE_CLASS[theme.buttonStyle];

    // India-market overrides are rendered on the canonical /services/[slug] URL.
    const inV = market === 'IN' ? service.marketIN : undefined;
    const faqs = (market === 'IN' && service.marketIN?.faqs) ? service.marketIN.faqs : service.faqs;

    useEffect(() => {
        if (service?.title) {
            trackConversion_ServiceView(service.title);
        }
    }, [service?.title]);

    const openModal = (source: string) => {
        trackConversion_StartProjectClick(`Service CTA - ${service.title} - ${source} [${market}]`);
        setIsModalOpen(true);
    };

    const heroHook = inV?.hook ?? service.hook ?? service.description;
    const answerSummary = service.answerSummary
        ?? (market === 'IN' && service.marketIN?.hook ? service.marketIN.hook : service.description);

    /** Surface tint + density padding for a body section. */
    const sec = (key: string) => {
        const cfg = theme.sections.find((s) => s.key === key);
        return `${cfg ? SECTION_BG_CLASS[cfg.background ?? 'default'] : ''} ${densityClass}`.trim();
    };

    /** Render an admin-authored custom section in one of the on-brand layouts. */
    const renderCustomSection = (cs: CustomSection): React.ReactNode => {
        const heading = cs.heading?.trim();
        const paragraphs = (cs.body ?? '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
        const items = cs.items ?? [];

        if (cs.layout === 'cta') {
            return (
                <SectionWrapper className={densityClass}>
                    <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background-card p-6 sm:p-10 lg:p-12">
                        <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[560px] bg-accent-glow opacity-70" aria-hidden="true" />
                        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-8">
                                {heading && <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-4xl">{heading}</h2>}
                                {paragraphs.map((p, i) => <p key={i} className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-secondary">{p}</p>)}
                            </div>
                            <div className="lg:col-span-4 lg:text-right">
                                <Button onClick={() => openModal(`Custom CTA - ${heading ?? cs.id}`)} variant="primary" size="lg" className={primaryBtnClass}>
                                    {cs.buttonText?.trim() || 'Get a free estimate'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            );
        }

        return (
            <SectionWrapper className={sec(cs.id)}>
                <div>
                    {(cs.eyebrow || heading || cs.subheading) && (
                        <div className="mb-12 max-w-4xl">
                            {heading && <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{heading}</h2>}
                            {cs.subheading && <p className="text-foreground-secondary text-lg max-w-2xl">{cs.subheading}</p>}
                        </div>
                    )}

                    {cs.layout === 'text' && (
                        <div className="max-w-3xl space-y-4">
                            {paragraphs.map((p, i) => <p key={i} className="text-foreground-secondary text-lg leading-relaxed">{p}</p>)}
                        </div>
                    )}

                    {cs.layout === 'cards' && items.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.map((it, i) => (
                                <div key={i} className="rounded-2xl border border-border bg-background-card p-6 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">{it.title}</h3>
                                    {it.description && <p className="text-foreground-secondary text-sm leading-relaxed">{it.description}</p>}
                                </div>
                            ))}
                        </div>
                    )}

                    {cs.layout === 'list' && items.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {items.map((it, i) => (
                                <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-background-card hover:border-accent/40 hover:shadow-card transition-all duration-300 group">
                                    <span className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-accent"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </span>
                                    <span>
                                        <span className="block text-foreground font-semibold leading-snug">{it.title}</span>
                                        {it.description && <span className="block text-foreground-secondary text-sm mt-1 leading-relaxed">{it.description}</span>}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </SectionWrapper>
        );
    };

    // ----- body sections (rendered in admin-configured order) -------------
    const renderSection = (key: string): React.ReactNode => {
        switch (key) {
            case 'metrics':
                // Metrics are shown in the hero's "In short" card.
                return null;

            case 'problem':
                return service.challenges.length > 0 ? (
                    <SectionWrapper className={sec('problem')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.problemHeading ?? 'Challenges You Face'}</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
                                {service.challenges.map((challenge, i) => (
                                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-background-card hover:border-red-500/30 hover:shadow-card transition-all duration-300 group">
                                        <span className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-red-500/70"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
                                        </span>
                                        <span className="text-foreground-secondary leading-relaxed">{challenge}</span>
                                    </div>
                                ))}
                            </div>
                            {service.problemSummary && (
                                <div className="p-6 rounded-2xl border border-border bg-background-card">
                                    <p className="text-foreground-secondary text-lg">
                                        <span className="font-semibold text-foreground">Result:</span> {service.problemSummary.replace(/^Result:\s*/i, '')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'solutions':
                return service.solutions.length > 0 ? (
                    <SectionWrapper className={sec('solutions')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How do we solve it?</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                                {service.solutions.map((solution, i) => (
                                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-background-card hover:border-accent/40 hover:shadow-card transition-all duration-300 group">
                                        <span className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-accent"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </span>
                                        <span className="text-foreground-secondary leading-relaxed">{solution}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'subServices':
                return service.subServices ? (
                    <SectionWrapper className={sec('subServices')}>
                        <div className="mb-12 max-w-4xl">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.subServices.heading}</h2>
                            {service.subServices.subheading && (
                                <p className="text-foreground-secondary text-lg max-w-2xl">{service.subServices.subheading}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {service.subServices.items.map((item, i) => (
                                <div key={i} className="rounded-2xl border border-border bg-background-card p-6 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-accent transition-colors">{item.title}</h3>
                                    {item.intro && <p className="text-foreground-secondary text-sm mb-4">{item.intro}</p>}
                                    <ul className="space-y-2.5">
                                        {item.points.map((point, j) => (
                                            <li key={j} className="flex items-start gap-2 text-sm text-foreground-secondary">
                                                <span className="text-accent mt-0.5 flex-shrink-0 font-bold">›</span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'process':
                return service.process ? (
                    <SectionWrapper className={sec('process')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.processHeading ?? 'Our Methodology'}</h2>
                                <p className="text-foreground-secondary text-lg">What happens, in order, from first call to launch.</p>
                            </div>
                            <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
                                {service.process.map((step, i) => (
                                    <li key={i} className="border-t-2 border-border pt-6 first:border-accent">
                                        <p className="text-sm font-semibold text-accent">Step {i + 1}</p>
                                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                                        <p className="mt-2 leading-relaxed text-foreground-secondary">{step.description}</p>
                                    </li>
                                ))}
                            </ol>
                            {service.processSummary && (
                                <div className="mt-14 p-8 rounded-2xl bg-accent/5 border border-accent/20 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-accent-glow opacity-30 pointer-events-none" />
                                    <p className="text-foreground font-semibold text-lg relative z-10">{service.processSummary}</p>
                                </div>
                            )}
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'targetAudience':
                return service.targetAudience ? (
                    <SectionWrapper className={sec('targetAudience')}>
                        <div className="mb-12 max-w-4xl">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Who is this service for?</h2>
                            <p className="text-foreground-secondary text-lg">An honest fit check: who we help best, and when to look elsewhere.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-green-500/5 border border-green-500/20 rounded-3xl p-8 hover:shadow-[0_8px_30px_rgba(34,197,94,0.08)] transition-shadow duration-300">
                                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-green-500/20 text-green-500">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </span>
                                    Ideal Fit
                                </h3>
                                <ul className="space-y-4">
                                    {service.targetAudience.for.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-foreground-secondary">
                                            <span className="text-green-500 mt-1 flex-shrink-0">•</span>
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-8 hover:shadow-[0_8px_30px_rgba(239,68,68,0.08)] transition-shadow duration-300">
                                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-red-500/20 text-red-500">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                                    </span>
                                    Not a Fit
                                </h3>
                                <ul className="space-y-4">
                                    {service.targetAudience.notFor.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-foreground-secondary">
                                            <span className="text-red-500 mt-1 flex-shrink-0">•</span>
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'pricing':
                return service.pricing ? (
                    <SectionWrapper id="pricing" className={`${sec('pricing')} scroll-mt-20`}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.pricing.heading}</h2>
                                {(inV?.pricingSubheading ?? service.pricing.subheading) && (
                                    <p className="text-foreground-secondary text-lg max-w-2xl">{inV?.pricingSubheading ?? service.pricing.subheading}</p>
                                )}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                                {service.pricing.tiers.map((tier, i) => (
                                    <div key={i} className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 overflow-hidden ${tier.highlighted ? 'border-2 border-accent bg-background-card shadow-[0_12px_50px_rgba(var(--accent-rgb),0.15)] md:scale-[1.03] z-10' : 'border border-border bg-background-card shadow-card hover:border-accent/30 hover:shadow-card-hover'}`}>
                                        {tier.highlighted && (
                                            <>
                                                <div className="absolute top-0 left-0 right-0 h-1 bg-accent-gradient" />
                                                <span className="self-start mb-4 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-black uppercase tracking-[0.15em]">Most Popular</span>
                                            </>
                                        )}
                                        <h3 className="text-xl font-bold text-foreground mb-1">{tier.name}</h3>
                                        {tier.tagline && <p className="text-foreground-secondary text-sm mb-6">{tier.tagline}</p>}
                                        <div className="mb-7">
                                            {tier.priceLabel && <p className="text-foreground-muted text-[10px] uppercase tracking-[0.2em] mb-2">{tier.priceLabel}</p>}
                                            <p className="text-4xl md:text-[2.6rem] font-extrabold text-foreground leading-none transition-opacity duration-300">
                                                {market === 'IN' && tier.priceIN ? tier.priceIN : tier.price}
                                                {tier.period && <span className="text-sm font-medium text-foreground-secondary">{tier.period}</span>}
                                            </p>
                                        </div>
                                        <ul className="space-y-3.5 text-left mb-8 flex-1">
                                            {tier.features.map((item, j) => (
                                                <li key={j} className="flex items-start gap-3 text-foreground-secondary text-sm">
                                                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="text-accent"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                    </span>
                                                    <span className="leading-relaxed">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Button onClick={() => openModal(`Pricing - ${tier.name}`)} variant={tier.highlighted ? 'primary' : 'secondary'} size="md" className={`w-full justify-center ${tier.highlighted ? primaryBtnClass : ''}`}>
                                            {tier.buttonText}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            {(inV?.assurances ?? service.pricing.assurances) && (
                                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 rounded-2xl border border-border bg-background-secondary/40">
                                    {(inV?.assurances ?? service.pricing.assurances)!.map((item, i) => (
                                        <span key={i} className="flex items-center gap-2 text-foreground-secondary text-sm">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-accent flex-shrink-0"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {inV?.pricingNote && (
                                <p className="mt-4 text-center text-foreground-muted text-xs tracking-wide">{inV.pricingNote}</p>
                            )}
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'whyUs':
                return service.whyUs ? (
                    <SectionWrapper className={sec('whyUs')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.whyUs.heading}</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {service.whyUs.items.map((item, i) => (
                                    <div key={i} className="rounded-2xl border border-border bg-background-card p-6 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 group">
                                        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                                        <p className="text-foreground-secondary text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'testimonial':
                return service.testimonial ? (
                    <div className="max-w-container mx-auto px-6 md:px-8 mt-16 mb-16 md:mb-24">
                        <div className="bg-background-secondary/30 rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                            <div className="flex-1">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-accent/30 mb-6"><path d="M10 11h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2zm10 0h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2zM10 15v-2a4 4 0 0 0-4-4H4a6 6 0 0 1 6 6zm10 0v-2a4 4 0 0 0-4-4h-2a6 6 0 0 1 6 6z" fill="currentColor" /></svg>
                                <p className="text-xl md:text-2xl font-serif text-foreground leading-relaxed italic mb-6">&quot;{service.testimonial.quote}&quot;</p>
                                <div>
                                    <div className="font-bold text-foreground text-lg">{service.testimonial.author}</div>
                                    <div className="text-accent font-medium tracking-wide uppercase mt-1 text-xs">{service.testimonial.role}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : null;

            case 'techStack':
                return service.techStack.length > 0 ? (
                    <SectionWrapper className={sec('techStack')}>
                        <div className="mb-12 max-w-4xl">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Which stack do we use?</h2>
                            <p className="text-foreground-secondary max-w-2xl">Modern tools for robust, scalable results.</p>
                        </div>
                        <TechMarquee items={service.techStack} />
                    </SectionWrapper>
                ) : null;

            case 'comparison':
                return service.comparison ? (
                    <SectionWrapper className={sec('comparison')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.comparison.heading}</h2>
                            </div>
                            <div className="rounded-2xl border border-border overflow-hidden shadow-card">
                                <div className="grid grid-cols-2">
                                    <div className="p-5 md:p-6 border-r border-border bg-red-500/5"><span className="font-bold text-foreground-secondary text-xs uppercase tracking-[0.15em]">Typical Agency</span></div>
                                    <div className="p-5 md:p-6 bg-accent/5"><span className="font-bold text-accent text-xs uppercase tracking-[0.15em]">Our Approach</span></div>
                                </div>
                                {service.comparison.rows.map((row, i, arr) => (
                                    <div key={i} className={`grid grid-cols-2 group hover:bg-background-secondary/20 transition-colors ${i !== arr.length - 1 ? 'border-b border-border' : ''}`}>
                                        <div className="p-4 md:p-5 border-r border-border text-foreground-secondary text-sm md:text-base flex items-center gap-2">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-red-500/50 flex-shrink-0 hidden md:block"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                                            {row.typical}
                                        </div>
                                        <div className="p-4 md:p-5 text-foreground text-sm md:text-base font-medium flex items-center gap-2">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-accent flex-shrink-0 hidden md:block"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            {row.ours}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'faqs':
                return faqs.length > 0 ? (
                    <SectionWrapper className={sec('faqs')}>
                        <div>
                            <div className="mb-12 max-w-4xl">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What do buyers ask before starting?</h2>
                            </div>
                            <div className="grid gap-5 lg:grid-cols-2">
                                {faqs.map((faq, i) => (
                                    <div key={i} className="bg-background rounded-2xl p-6 md:p-8 border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300 group">
                                        <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">{faq.question}</h3>
                                        <p className="text-foreground-secondary text-sm leading-relaxed">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            default: {
                const custom = customSections.find((c) => c.id === key);
                return custom ? renderCustomSection(custom) : null;
            }
        }
    };

    return (
        <div className="pb-16" style={themeStyle}>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* ===== Hero =====
                Starts at the very top of the page so the gradient runs behind the
                transparent navbar (no white band), then fades into the page. */}
            <section className="relative overflow-hidden px-6 pb-8 pt-28 md:px-8 md:pb-10 md:pt-32">
                <PageHeroBackdrop />
                <div className="relative mx-auto max-w-container">
                    <Breadcrumbs
                        className=""
                        items={[
                            { label: 'Home', href: '/' },
                            { label: 'Services', href: '/services' },
                            { label: service.shortTitle ?? service.title },
                        ]}
                    />

                    <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7 animate-fade-in-up">
                            {service.badge && (
                                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background-card/70 px-3.5 py-1.5 text-sm font-medium text-foreground-secondary backdrop-blur">
                                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                                    {service.badge}
                                </p>
                            )}
                            <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl lg:text-[3.6rem]">
                                {service.title}
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">{heroHook}</p>

                            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <Button onClick={() => openModal('Hero')} variant="primary" size="lg" className={primaryBtnClass}>
                                    {service.customCta?.buttonText ?? 'Get a free estimate'}
                                </Button>
                                <Link
                                    href={service.pricing ? '#pricing' : '/pricing'}
                                    className="inline-flex items-center justify-center rounded-button border border-border bg-background-card/60 px-8 py-4 text-lg font-medium text-foreground backdrop-blur transition-colors hover:border-border-hover hover:bg-background-tertiary"
                                >
                                    See pricing
                                </Link>
                            </div>

                            <ul className="mt-8 flex flex-col gap-2.5 text-sm text-foreground-secondary sm:flex-row sm:flex-wrap sm:gap-x-7">
                                {['Fixed price, agreed up front', 'You own 100% of the code', 'Reply within one business day'].map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-accent" aria-hidden="true">
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <section className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }} aria-label="In short">
                            <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                                <p className="text-sm font-semibold text-accent">In short</p>
                                <p className="mt-3 leading-relaxed text-foreground">{answerSummary}</p>
                                {service.metrics && service.metrics.length > 0 && (
                                    <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6">
                                        {service.metrics.slice(0, 4).map((metric) => (
                                            <div key={metric.label} className="flex flex-col">
                                                <dt className="order-2 mt-1 text-sm text-foreground-secondary">{metric.label}</dt>
                                                <dd className="order-1 text-2xl font-bold tracking-tight text-foreground">{metric.value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </section>

            {/* ===== Body sections (admin-ordered) ===== */}
            {theme.sections.filter((s) => s.visible).map((s) => (
                <Fragment key={s.key}>{renderSection(s.key)}</Fragment>
            ))}

            {/* ===== Related links (internal linking) ===== */}
            {service.relatedLinks && service.relatedLinks.length > 0 && (
                <SectionWrapper ariaLabel="Related" className={densityClass}>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-8">Related services and reading</h2>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {service.relatedLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="group block h-full rounded-2xl border border-border bg-background-card p-6 transition-colors hover:border-accent/40"
                                >
                                    <span className="font-semibold text-foreground group-hover:text-accent transition-colors">{link.label} &rarr;</span>
                                    {link.description && <span className="mt-2 block text-sm leading-relaxed text-foreground-secondary">{link.description}</span>}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </SectionWrapper>
            )}

            {/* ===== Final CTA (always last) =====
                Two columns on the shared edge: what you get (service-specific) on
                the left, what happens next and how to reach us on the right. */}
            <SectionWrapper className={densityClass} ariaLabel="Get a free estimate">
                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background-card p-6 sm:p-10 lg:p-14">
                    <div className="pointer-events-none absolute -right-32 -top-40 h-[480px] w-[640px] bg-accent-glow opacity-80" aria-hidden="true" />
                    <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                        <div className="min-w-0 lg:col-span-7">
                            <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-[2.6rem] md:leading-[1.1]">
                                {service.customCta?.title ?? `Let\u2019s scope your ${service.shortTitle ?? service.title}`}
                            </h2>
                            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-secondary">
                                {inV?.ctaSubtitle ?? service.customCta?.subtitle ?? 'Tell us what you are building. A senior engineer replies within one business day with next steps and a ballpark price.'}
                            </p>
                            {service.customCta?.bullets && service.customCta.bullets.length > 0 && (
                                <ul className="mt-8 grid gap-3 sm:grid-cols-1">
                                    {service.customCta.bullets.map((bullet) => (
                                        <li key={bullet} className="flex items-start gap-3 text-foreground">
                                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent" aria-hidden="true">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            </span>
                                            <span className="leading-relaxed">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="min-w-0 lg:col-span-5">
                            <div className="rounded-2xl border border-border bg-background/70 p-6 backdrop-blur sm:p-7">
                                <h3 className="text-base font-semibold text-foreground">What happens next</h3>
                                <ol className="mt-5 space-y-4">
                                    {[
                                        { t: 'We reply within one business day', d: 'A senior engineer reads your note, not a salesperson.' },
                                        { t: 'Free 30-minute scoping call', d: 'We map the workflow, data and risks with you.' },
                                        { t: 'Fixed quote within 72 hours', d: 'Scope, timeline and price in writing. No obligation.' },
                                    ].map((step, i) => (
                                        <li key={step.t} className="flex gap-4">
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold text-foreground">{i + 1}</span>
                                            <span>
                                                <span className="block font-medium text-foreground">{step.t}</span>
                                                <span className="mt-0.5 block text-sm text-foreground-secondary">{step.d}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                                <Button onClick={() => openModal('Final')} variant="primary" size="lg" className={`mt-7 w-full justify-center ${primaryBtnClass}`}>
                                    {service.customCta?.buttonText ?? 'Get a free estimate'}
                                </Button>
                                <p className="mt-4 text-center text-sm text-foreground-secondary">
                                    Prefer to talk?{' '}
                                    <a
                                        href={whatsappHref(`Hi Brynex Labs, I'd like to discuss ${service.shortTitle ?? service.title}.`)}
                                        target="_blank"
                                        rel="noopener"
                                        onClick={() => trackEvent('whatsapp_click', { location: 'service_final_cta', service: service.slug })}
                                        className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-accent"
                                    >
                                        WhatsApp {SITE_PHONE_DISPLAY}
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
