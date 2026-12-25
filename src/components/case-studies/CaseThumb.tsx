import Image from 'next/image';
import type { CaseStudy } from '@/data/case-studies';

const CAPTION: Record<CaseStudy['art'], string> = {
    hiring: 'From job post to shortlist. A recruiter decides.',
    exam: 'From source material to a full mock exam.',
    clinic: '21 modules and 28 automations, live.',
    suite: 'Five products on one platform.',
};

/**
 * Card artwork for a case study. A study with a real product screen shows it;
 * the others show their own stages as a run, in the same shape as the hero.
 */
export default function CaseThumb({ study, className = '' }: { study: CaseStudy; className?: string }) {
    if (study.heroShot) {
        return (
            <div className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background-secondary ${className}`}>
                <Image src={study.heroShot.src} alt={study.heroShot.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-left-top" />
            </div>
        );
    }
    const steps = (study.products ?? study.agents ?? []).slice(0, 5).map((x) => x.name);
    const width = 46;
    const shift = steps.length > 1 ? (100 - width) / (steps.length - 1) : 0;

    return (
        <div className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-xl border border-border bg-background-secondary p-5 sm:p-7 ${className}`} role="img" aria-label={`${study.clientName}: ${steps.join(', ')}. ${CAPTION[study.art]}`}>
            <ul className="flex flex-1 flex-col justify-center gap-3 sm:gap-4" aria-hidden="true">
                {steps.map((name, i) => (
                    <li key={name} style={{ marginLeft: `${i * shift}%`, width: `${width}%` }}>
                        <span className={`block truncate text-[13px] font-medium text-foreground sm:text-[15px] ${i > steps.length / 2 ? 'text-right' : ''}`}>{name}</span>
                        <span className={`mt-1.5 block h-2 rounded-[4px] sm:h-2.5 ${/guardrail|quality|valid/i.test(name) ? 'bg-run-guard' : 'bg-run'}`} />
                    </li>
                ))}
            </ul>
            <p className="pt-3 text-[13px] text-foreground-secondary sm:text-sm" aria-hidden="true">{CAPTION[study.art]}</p>
        </div>
    );
}
