import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { caseStudies } from '@/data/case-studies';

/**
 * Proof straight after the hero: two founders in their own words, each with
 * the headline results. Every number and quote comes from the case-study data,
 * so the homepage can never drift from it. Our own product has its own section.
 */
const PICKS: { slug: string; name: string; what: string; metrics: number[] }[] = [
    { slug: 'regortalent-ai-recruitment-platform', name: 'RegorTalent', what: 'AI interviews and applicant tracking', metrics: [0, 2] },
    { slug: 'exampapers-ai-exam-prep-platform', name: 'ExamPapers', what: 'Full mock exams made from source material', metrics: [0, 3] },
];

export default function Work() {
    const work = PICKS.flatMap((pick) => {
        const study = caseStudies.find((c) => c.slug === pick.slug);
        return study ? [{ ...pick, study, results: pick.metrics.map((i) => study.results[i]).filter(Boolean) }] : [];
    });

    return (
        <SectionWrapper id="work" ariaLabel="Our work">
            <SectionHeader
                title="AI products we built, in their founders’ words"
                action={{ label: 'All case studies', href: '/case-studies' }}
            />

            <ul className="grid gap-14 lg:grid-cols-2 lg:gap-0">
                {work.map((w) => (
                    <li key={w.slug} className="flex flex-col lg:border-l lg:border-border lg:px-12 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
                        {w.study.testimonial && (
                            <figure className="m-0">
                                <blockquote className="text-xl leading-[1.5] text-foreground md:text-2xl md:leading-[1.45]">
                                    <p>&ldquo;{w.study.testimonial.quote}&rdquo;</p>
                                </blockquote>
                                <figcaption className="mt-6 text-foreground-secondary">
                                    <span className="font-semibold text-foreground">{w.study.testimonial.author}</span>, {w.study.testimonial.role}
                                </figcaption>
                            </figure>
                        )}
                        <div className="mt-auto pt-10">
                            <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
                                {w.results.map((r) => (
                                    <div key={r.label} className="flex items-baseline gap-2.5">
                                        <dt className="order-2 text-foreground-secondary">{r.label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</dt>
                                        <dd className="order-1 text-2xl font-semibold tracking-tight text-foreground">{r.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <Link
                                href={`/case-studies/${w.slug}`}
                                className="mt-6 inline-block font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                            >
                                How we built {w.name}
                            </Link>
                            <span className="mt-1.5 block text-sm text-foreground-muted">{w.what}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </SectionWrapper>
    );
}
