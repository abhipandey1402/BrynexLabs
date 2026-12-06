import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { caseStudies } from '@/data/case-studies';

/**
 * Proof straight after the hero: three shipped products with their headline
 * results, then the two founders in their own words. Every number and quote
 * comes from the case-study data, so the homepage can never drift from it.
 */
const PICKS: { slug: string; name: string; what: string; metrics: number[] }[] = [
    { slug: 'regortalent-ai-recruitment-platform', name: 'RegorTalent', what: 'AI interviewing and applicant tracking, built end to end', metrics: [0, 2] },
    { slug: 'exampapers-ai-exam-prep-platform', name: 'ExamPapers', what: 'AI that turns source material into full mock exams', metrics: [0, 3] },
    { slug: 'clinizy-care', name: 'Clinizy Care', what: 'Hospital software for Indian clinics, which we build and run', metrics: [0, 1] },
];

export default function Work() {
    const cards = PICKS.flatMap((pick) => {
        const study = caseStudies.find((c) => c.slug === pick.slug);
        if (!study) return [];
        return [{ ...pick, study, results: pick.metrics.map((i) => study.results[i]).filter(Boolean) }];
    });
    const quotes = cards.flatMap((c) => (c.study.testimonial ? [{ name: c.name, href: `/case-studies/${c.slug}`, ...c.study.testimonial }] : []));

    return (
        <SectionWrapper id="work" ariaLabel="Our work" className="border-y border-border bg-background-secondary/60">
            <SectionHeader
                title="AI products we have shipped"
                intro="Real products with real users. Two built for founders, one we run ourselves."
                action={{ label: 'All case studies', href: '/case-studies' }}
            />

            <ul className="grid gap-5 lg:grid-cols-3">
                {cards.map((c) => (
                    <li key={c.slug}>
                        <Link
                            href={`/case-studies/${c.slug}`}
                            className="group flex h-full flex-col rounded-3xl border border-border bg-background-card p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card-hover sm:p-7"
                        >
                            <span className="flex items-center justify-between gap-3">
                                <span className="text-xl font-semibold tracking-tight text-foreground">{c.name}</span>
                                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-foreground-secondary">
                                    {c.study.kind === 'in-house' ? 'Our product' : 'Client'}
                                </span>
                            </span>
                            <span className="mt-2 block text-[0.95rem] leading-snug text-foreground-secondary">{c.what}</span>

                            <span className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6">
                                {c.results.map((r) => (
                                    <span key={r.label} className="block">
                                        <span className="block text-4xl font-semibold tracking-[-0.03em] text-foreground">{r.value}</span>
                                        <span className="mt-1 block text-sm leading-snug text-foreground-secondary">{r.label}</span>
                                    </span>
                                ))}
                            </span>

                            <span className="mt-auto flex items-center gap-1.5 pt-7 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                                Read the case study
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                                    <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>

            {quotes.length > 0 && (
                <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-12">
                    {quotes.map((q) => (
                        <figure key={q.author} className="relative m-0 pl-6 before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-accent-gradient">
                            <blockquote className="text-lg leading-relaxed text-foreground md:text-[1.15rem]">
                                <p>&ldquo;{q.quote}&rdquo;</p>
                            </blockquote>
                            <figcaption className="mt-4 text-sm">
                                <span className="font-semibold text-foreground">{q.author}</span>
                                <span className="text-foreground-muted">, {q.role}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            )}
        </SectionWrapper>
    );
}
