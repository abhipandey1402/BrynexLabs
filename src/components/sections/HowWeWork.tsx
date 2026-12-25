import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

const steps = [
    { title: 'Free scoping call', when: 'Day 1', description: '30 minutes with the engineer who would build it. We go through the workflow, the data and what could go wrong.' },
    { title: 'Fixed quote', when: 'Within 72 hours', description: 'Scope, timeline and price in writing, so you know the full cost before any work starts.' },
    { title: 'Weekly demos', when: 'From week 1', description: 'Working software in your own repositories, every week. You pay as each milestone is delivered.' },
    { title: 'Launch and support', when: 'Go-live', description: '30 to 90 days of support is included. After that, keep us on or take it in-house.' },
];

/** Same shape as the agent run in the hero: steps that follow each other in time. */
const OFFSET = ['', 'lg:mt-12', 'lg:mt-24', 'lg:mt-36'];

export default function HowWeWork() {
    return (
        <SectionWrapper id="how-we-work" ariaLabel="How we work">
            <SectionHeader title="How a project runs" action={{ label: 'Our full process', href: '/how-we-work' }} />

            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                {steps.map((step, index) => (
                    <li key={step.title} className={OFFSET[index]}>
                        <span className={`block h-2 rounded-[5px] lg:h-7 ${index === steps.length - 1 ? 'bg-accent' : 'bg-foreground'}`} aria-hidden="true" />
                        <div className="lg:pr-8">
                            <p className="mt-5 text-foreground-secondary">{step.when}</p>
                            <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] text-foreground md:text-2xl">{step.title}</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">{step.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </SectionWrapper>
    );
}
