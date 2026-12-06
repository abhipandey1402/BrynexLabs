import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/**
 * Services grouped by what the visitor is trying to do, so the section reads
 * as a menu rather than ten identical cards. Prices live on /pricing.
 */
const GROUPS: { title: string; blurb: string; items: { name: string; what: string; href: string }[] }[] = [
    {
        title: 'Build with AI',
        blurb: 'Agents and LLM features that do real work on your data.',
        items: [
            { name: 'AI agents & automation', what: 'Workflows that run end to end, with guardrails', href: '/services/ai-agents-automation' },
            { name: 'Generative AI & LLM apps', what: 'Copilots and AI features inside your product', href: '/services/generative-ai-development' },
            { name: 'RAG development', what: 'Answers from your documents, with citations', href: '/services/rag-development' },
            { name: 'AI chatbots', what: 'Website and WhatsApp bots that hand off to people', href: '/services/ai-chatbot-development' },
            { name: 'AI consulting', what: 'Feasibility review and a roadmap you can act on', href: '/services/ai-consulting' },
        ],
    },
    {
        title: 'Build your product',
        blurb: 'From a first version to a platform customers pay for.',
        items: [
            { name: 'MVP development', what: 'A launchable first version in 6–10 weeks', href: '/services/mvp-development' },
            { name: 'SaaS development', what: 'Multi-tenant platforms with billing built in', href: '/services/saas-development' },
            { name: 'Custom software', what: 'Web apps, integrations and modernisation', href: '/services/ai-native-software-engineering' },
        ],
    },
    {
        title: 'Teams & industries',
        blurb: 'Senior capacity for your team, and depth where we run our own product.',
        items: [
            { name: 'Hire AI developers', what: 'A senior engineer embedded in your team', href: '/hire-ai-developers' },
            { name: 'Healthcare software', what: 'HMS, EMR and clinic software, DPDP-aware', href: '/services/healthcare-software-development' },
            { name: 'AI development in India', what: 'How we work with Indian and offshore teams', href: '/ai-development-company-in-india' },
        ],
    },
];

export default function Services() {
    return (
        <SectionWrapper id="services" ariaLabel="Our services">
            <SectionHeader
                title="AI and software development services"
                intro="Every engagement is scoped by the engineers who build it, priced up front and shipped to production."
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
                                    <Link href={item.href} className="group flex items-center justify-between gap-4 rounded-lg py-4 focus-visible:outline-offset-4">
                                        <span>
                                            <span className="block font-medium text-foreground transition-colors group-hover:text-accent">{item.name}</span>
                                            <span className="mt-0.5 block text-sm leading-snug text-foreground-secondary">{item.what}</span>
                                        </span>
                                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                                            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            <p className="mt-6 text-sm text-foreground-muted">
                We also take on a small number of{' '}
                <Link href="/services/saas-seo" className="font-medium text-foreground-secondary underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-accent">
                    SaaS SEO
                </Link>{' '}
                engagements, usually for products we have built.
            </p>
        </SectionWrapper>
    );
}
