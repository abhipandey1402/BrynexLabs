import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/** Three ways to work with us, each with a real starting price and where to read more. */
const models = [
    {
        title: 'AI pilot',
        price: 'from ₹49,999',
        bestFor: 'Trying AI on one workflow before you commit',
        description: 'We automate one workflow, test it on your real cases and put it live in 2–4 weeks.',
        link: { label: 'AI agent development', href: '/services/ai-agents-automation' },
    },
    {
        title: 'Fixed-scope build',
        price: 'from ₹99,999',
        bestFor: 'An MVP, a SaaS platform or a production AI system',
        description: 'Scope, timeline and price are agreed first. You pay by milestone and see progress every week.',
        link: { label: 'See project prices', href: '/pricing' },
    },
    {
        title: 'Dedicated engineer',
        price: 'from $3,000/month',
        bestFor: 'Teams that need an extra senior engineer',
        description: 'An AI or full-stack engineer who works only on your product, with 3–5 hours of US or UK overlap.',
        link: { label: 'Hire AI developers', href: '/hire-ai-developers' },
    },
];

export default function Engagement() {
    return (
        <SectionWrapper id="engagement" ariaLabel="Ways to work with us" className="bg-background-secondary">
            <SectionHeader
                title="Pricing and ways to work with us"
                intro="Rupee prices are for clients in India. Outside India, you get one fixed quote in USD."
                action={{ label: 'Estimate your project', href: '/tools/software-cost-estimator' }}
            />

            <ul className="border-t border-border">
                {models.map((model) => (
                    <li key={model.title} className="grid gap-x-10 gap-y-4 border-b border-border py-8 md:grid-cols-12 md:py-10">
                        <div className="md:col-span-4">
                            <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground md:text-2xl">{model.title}</h3>
                            <p className="mt-1.5 text-foreground-secondary">{model.bestFor}</p>
                        </div>
                        <div className="md:col-span-5">
                            <p className="max-w-md leading-relaxed text-foreground-secondary">{model.description}</p>
                            <Link href={model.link.href} className="mt-3 inline-block font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent">
                                {model.link.label}
                            </Link>
                        </div>
                        <p className="text-2xl font-medium tracking-[-0.03em] text-foreground md:col-span-3 md:text-right md:text-3xl">{model.price}</p>
                    </li>
                ))}
            </ul>
        </SectionWrapper>
    );
}
