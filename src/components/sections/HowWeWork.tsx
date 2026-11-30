import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

const steps = [
    { title: 'Free scoping call', when: 'Day 1', description: '30 minutes with the engineer who would build it. We map the workflow, the data and the risks.' },
    { title: 'Fixed quote', when: 'Within 72 hours', description: 'A written scope, timeline and price. You know the full cost before any work starts.' },
    { title: 'Build with weekly demos', when: 'From week 1', description: 'Working software every week in your repositories. You pay per delivered milestone.' },
    { title: 'Launch and support', when: 'Go-live', description: '30 to 90 days of support included, then an optional retainer. The code is yours.' },
];

export default function HowWeWork() {
    return (
        <SectionWrapper id="how-we-work" ariaLabel="How we work">
            <SectionHeader
                title="How a project runs"
                intro="No long sales cycle and no surprise invoices. Four steps from first call to launch."
                action={{ label: 'Our full process', href: '/how-we-work' }}
            />

            <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <li key={step.title} className="border-t-2 border-border pt-6 first:border-accent">
                        <p className="text-sm font-semibold text-accent">
                            Step {index + 1} <span className="font-normal text-foreground-muted">· {step.when}</span>
                        </p>
                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                        <p className="mt-2 leading-relaxed text-foreground-secondary">{step.description}</p>
                    </li>
                ))}
            </ol>
        </SectionWrapper>
    );
}
