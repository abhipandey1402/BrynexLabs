'use client';

import { Fragment, useState, useEffect } from 'react';
import Link from 'next/link';
import { ServiceDetail, CustomSection, resolveServiceTheme } from '@/data/service-types';
import { buildThemeStyle, SECTION_BG_CLASS, DENSITY_SECTION_CLASS, BUTTON_STYLE_CLASS } from '@/lib/serviceTheme';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import ContactModal from './ContactModal';
import AgentRun, { type JobId } from './hero/AgentRun';
import FaqList from './FaqList';
import Breadcrumbs from './Breadcrumbs';
import { trackConversion_StartProjectClick, trackConversion_ServiceView, trackEvent } from '@/lib/tracking';
import { whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';

const H2 = 'text-[2rem] font-medium leading-[1.1] text-foreground md:text-[2.75rem]';

/** Section heading with an optional intro line. */
function Head({ title, intro }: { title: string; intro?: string }) {
    return (
        <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className={H2}>{title}</h2>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-secondary">{intro}</p>}
        </div>
    );
}

/** Title-and-text items on an open grid: a rule above each one, no boxes. */
function OpenGrid({ items }: { items: { title: string; description?: string }[] }) {
    return (
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
                <li key={it.title} className="border-t border-border pt-5">
                    <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-foreground">{it.title}</h3>
                    {it.description && <p className="mt-2.5 leading-relaxed text-foreground-secondary">{it.description}</p>}
                </li>
            ))}
        </ul>
    );
}

/** A column of plain statements, one rule between each. */
function Statements({ items }: { items: string[] }) {
    return (
        <ul className="border-t border-border">
            {items.map((it) => (
                <li key={it} className="border-b border-border py-4 leading-relaxed text-foreground-secondary">{it}</li>
            ))}
        </ul>
    );
}

/** Services whose hero plays the job their agents do. */
const HERO_JOBS: Record<string, JobId[]> = {
    'ai-agents-automation': ['invoice', 'refund', 'policy'],
    'rag-development': ['policy'],
    'whatsapp-chatbot-development': ['refund'],
    'ai-chatbot-development': ['refund', 'policy'],
};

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

    const isVisible = (key: string) => theme.sections.some((s) => s.key === key && s.visible);

    /** Render an admin-authored custom section in one of the on-brand layouts. */
    const renderCustomSection = (cs: CustomSection): React.ReactNode => {
        const heading = cs.heading?.trim();
        const paragraphs = (cs.body ?? '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
        const items = cs.items ?? [];

        if (cs.layout === 'cta') {
            return (
                <SectionWrapper className={`${densityClass} bg-background-secondary`}>
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-8">
                            {heading && <h2 className={H2}>{heading}</h2>}
                            {paragraphs.map((p, i) => <p key={i} className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-secondary">{p}</p>)}
                        </div>
                        <div className="lg:col-span-4 lg:text-right">
                            <Button onClick={() => openModal(`Custom CTA - ${heading ?? cs.id}`)} variant="primary" size="lg" className={primaryBtnClass}>
                                {cs.buttonText?.trim() || 'Get a free estimate'}
                            </Button>
                        </div>
                    </div>
                </SectionWrapper>
            );
        }

        return (
            <SectionWrapper className={sec(cs.id)}>
                <div>
                    {(heading || cs.subheading) && <Head title={heading ?? ''} intro={cs.subheading} />}

                    {cs.layout === 'text' && (
                        <div className="max-w-3xl space-y-4">
                            {paragraphs.map((p, i) => <p key={i} className="text-foreground-secondary text-lg leading-relaxed">{p}</p>)}
                        </div>
                    )}

                    {(cs.layout === 'cards' || cs.layout === 'list') && items.length > 0 && <OpenGrid items={items} />}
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

            case 'problem': {
                if (service.challenges.length === 0) return null;
                const withSolutions = service.solutions.length > 0 && isVisible('solutions');
                return (
                    <SectionWrapper className={sec('problem')}>
                        <Head
                            title={service.problemHeading ?? 'What usually goes wrong'}
                            intro={service.problemSummary?.replace(/^Result:\s*/i, '').replace(/^./, (c) => c.toUpperCase())}
                        />
                        {withSolutions ? (
                            <table className="block w-full border-collapse text-left md:table md:table-fixed">
                                <thead className="sr-only md:not-sr-only md:table-header-group">
                                    <tr className="border-b border-border">
                                        <th scope="col" className="w-1/2 pb-4 pr-8 text-xl font-medium tracking-[-0.02em] text-foreground">What goes wrong</th>
                                        <th scope="col" className="w-1/2 pb-4 pl-8 text-xl font-medium tracking-[-0.02em] text-accent">What we do about it</th>
                                    </tr>
                                </thead>
                                <tbody className="block md:table-row-group">
                                    {service.solutions.map((solution, i) => (
                                        <tr key={solution} className="block border-b border-border py-5 align-top md:table-row md:py-0">
                                            <td className="block leading-relaxed text-foreground-secondary md:table-cell md:py-5 md:pr-8">{service.challenges[i] ?? 'And on every project like this'}</td>
                                            <td className="mt-2 block font-medium leading-relaxed text-foreground md:mt-0 md:table-cell md:py-5 md:pl-8">{solution}</td>
                                        </tr>
                                    ))}
                                    {service.challenges.slice(service.solutions.length).map((challenge) => (
                                        <tr key={challenge} className="block border-b border-border py-5 align-top md:table-row md:py-0">
                                            <td colSpan={2} className="block leading-relaxed text-foreground-secondary md:table-cell md:py-5">{challenge}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <Statements items={service.challenges} />
                        )}
                    </SectionWrapper>
                );
            }

            case 'solutions':
                // Shown beside the problems; on its own only when that section is off.
                return service.solutions.length > 0 && !(service.challenges.length > 0 && isVisible('problem')) ? (
                    <SectionWrapper className={sec('solutions')}>
                        <Head title="What we do about it" />
                        <Statements items={service.solutions} />
                    </SectionWrapper>
                ) : null;

            case 'subServices':
                return service.subServices ? (
                    <SectionWrapper className={sec('subServices')}>
                        <Head title={service.subServices.heading} intro={service.subServices.subheading} />
                        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                            {service.subServices.items.map((item) => (
                                <li key={item.title} className="border-t border-border pt-5">
                                    <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-foreground">{item.title}</h3>
                                    {item.intro && <p className="mt-2.5 leading-relaxed text-foreground-secondary">{item.intro}</p>}
                                    <ul className="mt-4 space-y-2.5 marker:text-foreground-muted">
                                        {item.points.map((point) => (
                                            <li key={point} className="ml-4 list-disc pl-1 leading-relaxed text-foreground-secondary">{point}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                    </SectionWrapper>
                ) : null;

            case 'process':
                return service.process ? (
                    <SectionWrapper className={sec('process')}>
                        <Head title={service.processHeading ?? 'How a project runs'} intro={service.processSummary} />
                        <ol className="grid gap-x-0 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {service.process.map((step, i, all) => (
                                <li key={step.title}>
                                    <span className={`block h-2 rounded-[5px] ${i === all.length - 1 ? 'bg-accent' : 'bg-foreground'}`} aria-hidden="true" />
                                    <div className="pr-8 pt-5">
                                        <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">{step.title}</h3>
                                        <p className="mt-2 leading-relaxed text-foreground-secondary">{step.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </SectionWrapper>
                ) : null;

            case 'targetAudience':
                return service.targetAudience ? (
                    <SectionWrapper className={sec('targetAudience')}>
                        <Head title="Is this right for you?" intro="We would rather tell you now than after you have paid us." />
                        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                            <div>
                                <h3 className="mb-5 text-xl font-medium tracking-[-0.02em] text-foreground">A good fit if you are</h3>
                                <Statements items={service.targetAudience.for} />
                            </div>
                            <div>
                                <h3 className="mb-5 text-xl font-medium tracking-[-0.02em] text-foreground">Look elsewhere if you are</h3>
                                <Statements items={service.targetAudience.notFor} />
                            </div>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'pricing':
                return service.pricing ? (
                    <SectionWrapper id="pricing" className={`${sec('pricing')} scroll-mt-20`}>
                        <Head title={service.pricing.heading} intro={inV?.pricingSubheading ?? service.pricing.subheading} />
                        <div className="grid border-t border-border lg:grid-cols-3">
                            {service.pricing.tiers.map((tier) => (
                                <div
                                    key={tier.name}
                                    className={`flex flex-col border-b border-border py-10 lg:border-b-0 lg:border-l lg:px-10 lg:pb-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 ${tier.highlighted ? 'shadow-[inset_0_3px_0_0_var(--accent)]' : ''}`}
                                >
                                    <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">{tier.name}</h3>
                                    {tier.tagline && <p className="mt-1.5 text-foreground-secondary">{tier.tagline}</p>}
                                    <p className="mt-8 flex flex-wrap items-baseline gap-x-2 text-foreground-secondary">
                                        {tier.priceLabel && <span>{tier.priceLabel}</span>}
                                        <span className="text-4xl font-medium tracking-[-0.04em] text-foreground md:text-5xl">
                                            {market === 'IN' && tier.priceIN ? tier.priceIN : tier.price}
                                        </span>
                                        {tier.period && <span>{tier.period}</span>}
                                    </p>
                                    <ul className="mb-9 mt-8 space-y-3">
                                        {tier.features.map((item) => (
                                            <li key={item} className="ml-4 list-disc pl-1 leading-relaxed text-foreground-secondary marker:text-foreground-muted">{item}</li>
                                        ))}
                                    </ul>
                                    <Button
                                        onClick={() => openModal(`Pricing - ${tier.name}`)}
                                        variant={tier.highlighted ? 'primary' : 'secondary'}
                                        size="md"
                                        className={`mt-auto w-full justify-center ${tier.highlighted ? primaryBtnClass : ''}`}
                                    >
                                        {tier.buttonText}
                                    </Button>
                                </div>
                            ))}
                        </div>
                        {(inV?.assurances ?? service.pricing.assurances) && (
                            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-foreground-secondary">
                                {(inV?.assurances ?? service.pricing.assurances)!.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        )}
                        {inV?.pricingNote && <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground-muted">{inV.pricingNote}</p>}
                    </SectionWrapper>
                ) : null;

            case 'whyUs':
                return service.whyUs ? (
                    <SectionWrapper className={sec('whyUs')}>
                        <Head title={service.whyUs.heading} />
                        <OpenGrid items={service.whyUs.items} />
                    </SectionWrapper>
                ) : null;

            case 'testimonial':
                return service.testimonial ? (
                    <SectionWrapper className={sec('testimonial')}>
                        <figure className="m-0 max-w-4xl">
                            <blockquote className="text-2xl leading-[1.45] text-foreground md:text-3xl md:leading-[1.4]">
                                <p>&ldquo;{service.testimonial.quote}&rdquo;</p>
                            </blockquote>
                            <figcaption className="mt-6 text-foreground-secondary">
                                <span className="font-semibold text-foreground">{service.testimonial.author}</span>, {service.testimonial.role}
                            </figcaption>
                        </figure>
                    </SectionWrapper>
                ) : null;

            case 'techStack':
                return service.techStack.length > 0 ? (
                    <SectionWrapper className={sec('techStack')}>
                        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
                            <h2 className={`${H2} lg:col-span-4`}>What we build with</h2>
                            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg text-foreground-secondary md:text-xl lg:col-span-8">
                                {service.techStack.map((tech) => <li key={tech.name}>{tech.name}</li>)}
                            </ul>
                        </div>
                    </SectionWrapper>
                ) : null;

            case 'comparison':
                return service.comparison ? (
                    <SectionWrapper className={sec('comparison')}>
                        <Head title={service.comparison.heading} />
                        <table className="w-full table-fixed border-collapse text-left">
                            <thead>
                                <tr className="border-b border-border">
                                    <th scope="col" className="w-1/2 pb-4 pr-5 font-medium text-foreground-secondary">Often</th>
                                    <th scope="col" className="w-1/2 pb-4 pl-5 font-semibold text-accent">With Brynex Labs</th>
                                </tr>
                            </thead>
                            <tbody>
                                {service.comparison.rows.map((row) => (
                                    <tr key={row.ours} className="border-b border-border align-top">
                                        <td className="py-4 pr-5 leading-relaxed text-foreground-secondary md:py-5">{row.typical}</td>
                                        <td className="py-4 pl-5 font-medium leading-relaxed text-foreground md:py-5">{row.ours}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </SectionWrapper>
                ) : null;

            case 'faqs':
                return faqs.length > 0 ? (
                    <SectionWrapper className={sec('faqs')}>
                        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
                            <h2 className={`${H2} lg:col-span-4`}>Questions buyers ask</h2>
                            <FaqList className="lg:col-span-8" faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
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
        <div style={themeStyle}>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* ===== Hero ===== dark stage; the header matches it (lib/nightHero). */}
            <section className="night dark px-5 pb-14 pt-24 sm:px-6 md:px-8 md:pb-20 md:pt-28">
                <div className="mx-auto max-w-container">
                    <Breadcrumbs
                        className=""
                        items={[
                            { label: 'Home', href: '/' },
                            { label: 'Services', href: '/services' },
                            { label: service.shortTitle ?? service.title },
                        ]}
                    />

                    <h1 className="mt-10 max-w-[18em] text-[2.4rem] font-medium leading-[1.04] !tracking-[-0.045em] text-foreground md:mt-14 md:text-6xl lg:text-[4.2rem]">
                        {service.title}
                    </h1>
                    <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
                        <p className="max-w-[40rem] text-lg leading-relaxed text-foreground-secondary md:text-xl md:leading-relaxed lg:col-span-7">{heroHook}</p>
                        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                            <Button onClick={() => openModal('Hero')} variant="primary" size="lg" className={primaryBtnClass}>
                                {service.customCta?.buttonText ?? 'Get a free estimate'}
                            </Button>
                            <Link
                                href={service.pricing ? '#pricing' : '/pricing'}
                                className="inline-flex items-center justify-center rounded-button border border-border-hover px-8 py-4 text-lg font-medium text-foreground transition-colors hover:border-foreground"
                            >
                                See pricing
                            </Link>
                        </div>
                    </div>

                    {HERO_JOBS[service.slug] && <AgentRun jobs={HERO_JOBS[service.slug]} className="mt-14 md:mt-16" />}
                </div>
            </section>

            {/* ===== The direct answer ===== what this is, for whom and from how much. */}
            <SectionWrapper ariaLabel="In short" className="!pb-0">
                <p className="max-w-[46rem] text-xl leading-[1.55] text-foreground md:text-2xl md:leading-[1.5]">{answerSummary}</p>
                {service.metrics && service.metrics.length > 0 && (
                    <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-border pt-6">
                        {service.metrics.slice(0, 4).map((metric) => (
                            <div key={metric.label} className="flex items-baseline gap-2.5">
                                <dt className="order-2 text-foreground-secondary">{metric.label}</dt>
                                <dd className="order-1 text-2xl font-medium tracking-[-0.03em] text-foreground">{metric.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
            </SectionWrapper>

            {/* ===== Body sections (admin-ordered) ===== */}
            {theme.sections.filter((s) => s.visible).map((s) => (
                <Fragment key={s.key}>{renderSection(s.key)}</Fragment>
            ))}

            {/* ===== Related links (internal linking) ===== */}
            {service.relatedLinks && service.relatedLinks.length > 0 && (
                <SectionWrapper ariaLabel="Related" className={densityClass}>
                    <h2 className="mb-8 text-2xl font-medium text-foreground md:text-3xl">Related services and reading</h2>
                    <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-12">
                        {service.relatedLinks.map((link) => (
                            <li key={link.href} className="border-b border-border">
                                <Link href={link.href} className="group block py-5">
                                    <span className="text-lg font-medium text-foreground transition-colors group-hover:text-accent">{link.label}</span>
                                    {link.description && <span className="mt-1 block leading-relaxed text-foreground-secondary">{link.description}</span>}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </SectionWrapper>
            )}

            {/* ===== Final CTA (always last) ===== what you get, then what happens next. */}
            <SectionWrapper className="night dark" ariaLabel="Get a free estimate">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <h2 className="text-[2.2rem] font-medium leading-[1.05] !tracking-[-0.045em] text-foreground md:text-6xl">
                            {service.customCta?.title ?? `Let\u2019s scope your ${service.shortTitle ?? service.title}`}
                        </h2>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-secondary">
                            {inV?.ctaSubtitle ?? service.customCta?.subtitle ?? 'Tell us what you are building. A senior engineer replies within 2 hours (8 am–11 pm IST) with next steps and a rough price.'}
                        </p>
                        {service.customCta?.bullets && service.customCta.bullets.length > 0 && (
                            <ul className="mt-6 space-y-2.5">
                                {service.customCta.bullets.map((bullet) => (
                                    <li key={bullet} className="ml-4 list-disc pl-1 leading-relaxed text-foreground-secondary marker:text-foreground-muted">{bullet}</li>
                                ))}
                            </ul>
                        )}
                        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
                            <Button onClick={() => openModal('Final')} variant="primary" size="lg" className={primaryBtnClass}>
                                {service.customCta?.buttonText ?? 'Get a free estimate'}
                            </Button>
                            <a
                                href={whatsappHref(`Hi Brynex Labs, I'd like to discuss ${service.shortTitle ?? service.title}.`)}
                                target="_blank"
                                rel="noopener"
                                onClick={() => trackEvent('whatsapp_click', { location: 'service_final_cta', service: service.slug })}
                                className="font-medium text-foreground-secondary underline decoration-border underline-offset-[6px] hover:text-foreground hover:decoration-foreground"
                            >
                                Or WhatsApp {SITE_PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <h3 className="text-xl font-medium text-foreground">What happens next</h3>
                        <ol className="mt-5 border-t border-border">
                            {[
                                { t: 'We reply within 2 hours', d: 'A senior engineer reads your note, any day from 8 am to 11 pm IST. Messages sent overnight get an answer in the morning.' },
                                { t: 'Free 30-minute scoping call', d: 'We go through the workflow, the data and the risks with you.' },
                                { t: 'Fixed quote within 72 hours', d: 'Scope, timeline and price in writing. No obligation.' },
                            ].map((step) => (
                                <li key={step.t} className="border-b border-border py-5">
                                    <span className="block font-medium text-foreground">{step.t}</span>
                                    <span className="mt-1 block leading-relaxed text-foreground-secondary">{step.d}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
