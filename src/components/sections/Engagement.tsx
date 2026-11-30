import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/** Three ways to work with us, each with a real starting price and where to read more. */
const models = [
    {
        title: 'AI pilot',
        price: 'from ₹49,999',
        bestFor: 'Proving AI on one workflow first',
        description: 'One workflow automated end to end, with evaluations and guardrails, live in 2–4 weeks.',
        link: { label: 'AI agent development', href: '/services/ai-agents-automation' },
    },
    {
        title: 'Fixed-scope build',
        price: 'from ₹99,999',
        bestFor: 'An MVP, SaaS platform or production AI system',
        description: 'Agreed scope, timeline and price before work starts, billed by milestone and shipped weekly.',
        link: { label: 'See project prices', href: '/pricing' },
    },
    {
        title: 'Dedicated engineer',
        price: 'from $3,000/month',
        bestFor: 'Teams that need ongoing engineering capacity',
        description: 'A senior AI or full-stack engineer working only on your product, with US or UK overlap.',
        link: { label: 'Hire AI developers', href: '/hire-ai-developers' },
    },
];

export default function Engagement() {
    return (
        <SectionWrapper id="engagement" ariaLabel="Ways to work with us">
            <SectionHeader
                title="Pricing and ways to work with us"
                intro="Pick the model that fits your stage. Not sure? The free scoping call will tell you."
                action={{ label: 'Estimate your project', href: '/tools/software-cost-estimator' }}
            />

            <div className="grid gap-5 md:grid-cols-3">
                {models.map((model) => (
                    <article key={model.title} className="flex flex-col rounded-3xl border border-border bg-background-card p-7">
                        <h3 className="text-lg font-semibold text-foreground">{model.title}</h3>
                        <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">{model.price}</p>
                        <p className="mt-1 text-sm text-foreground-muted">Best for: {model.bestFor}</p>
                        <p className="mt-5 flex-1 leading-relaxed text-foreground-secondary">{model.description}</p>
                        <Link href={model.link.href} className="mt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline">
                            {model.link.label}
                        </Link>
                    </article>
                ))}
            </div>
        </SectionWrapper>
    );
}
