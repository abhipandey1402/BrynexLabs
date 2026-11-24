import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/**
 * Services grouped by what the visitor is trying to do, with starting prices,
 * so the section reads as a menu rather than ten identical cards.
 * Prices must match src/data/pricing.ts.
 */
const GROUPS: { title: string; blurb: string; items: { name: string; what: string; price: string; href: string }[] }[] = [
    {
        title: 'Build with AI',
        blurb: 'Agents and LLM features that do real work on your data.',
        items: [
            { name: 'AI agents & automation', what: 'Workflows that run end to end, with guardrails', price: 'from ₹49,999', href: '/services/ai-agents-automation' },
            { name: 'Generative AI & LLM apps', what: 'Copilots and AI features inside your product', price: 'from ₹49,999', href: '/services/generative-ai-development' },
            { name: 'RAG development', what: 'Answers from your documents, with citations', price: 'from ₹49,999', href: '/services/rag-development' },
            { name: 'AI chatbots', what: 'Website and WhatsApp bots that hand off to people', price: 'from ₹49,999', href: '/services/ai-chatbot-development' },
            { name: 'AI consulting', what: 'Feasibility review and a roadmap you can act on', price: 'Free review', href: '/services/ai-consulting' },
        ],
    },
    {
        title: 'Build your product',
        blurb: 'From a first version to a platform customers pay for.',
        items: [
            { name: 'MVP development', what: 'A launchable first version in 6–10 weeks', price: 'from ₹99,999', href: '/services/mvp-development' },
            { name: 'SaaS development', what: 'Multi-tenant platforms with billing built in', price: 'from ₹2,49,999', href: '/services/saas-development' },
            { name: 'Custom software', what: 'Web apps, integrations and modernisation', price: 'from ₹99,999', href: '/services/ai-native-software-engineering' },
            { name: 'Hire AI developers', what: 'A senior engineer embedded in your team', price: 'from $3,000/mo', href: '/hire-ai-developers' },
        ],
    },
    {
        title: 'Specialist work',
        blurb: 'Where we bring experience from running our own product.',
        items: [
            { name: 'Healthcare software', what: 'HMS, EMR and clinic software, DPDP-aware', price: 'from ₹99,999', href: '/services/healthcare-software-development' },
            { name: 'SaaS SEO', what: 'Organic search that brings demos, not just traffic', price: 'from ₹50,000/mo', href: '/services/saas-seo' },
        ],
    },
];

export default function Services() {
    return (
        <SectionWrapper id="services" ariaLabel="Our services">
            <SectionHeader
                title="What we build"
                intro="Every engagement is scoped by the engineers who build it and priced up front. GST is extra on INR prices."
                action={{ label: 'See full pricing', href: '/pricing' }}
            />

            <div className="grid gap-5 lg:grid-cols-3">
                {GROUPS.map((group) => (
                    <section key={group.title} aria-labelledby={`svc-${group.title}`} className="flex flex-col rounded-3xl border border-border bg-background-card p-6 sm:p-7">
                        <h3 id={`svc-${group.title}`} className="text-lg font-semibold text-foreground">{group.title}</h3>
                        <p className="mt-1 text-sm text-foreground-muted">{group.blurb}</p>
                        <ul className="mt-5 divide-y divide-border">
                            {group.items.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="group flex items-start justify-between gap-4 rounded-lg py-4 focus-visible:outline-offset-4">
                                        <span>
                                            <span className="block font-medium text-foreground transition-colors group-hover:text-accent">{item.name}</span>
                                            <span className="mt-0.5 block text-sm leading-snug text-foreground-secondary">{item.what}</span>
                                        </span>
                                        <span className="shrink-0 pt-0.5 text-sm font-semibold text-foreground-secondary">{item.price}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </SectionWrapper>
    );
}
