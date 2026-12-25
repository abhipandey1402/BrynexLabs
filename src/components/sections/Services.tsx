import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/**
 * Services grouped by what the visitor is trying to do, so the section reads
 * as an index you can scan. Prices live on /pricing.
 */
const GROUPS: { title: string; blurb: string; items: { name: string; what: string; href: string }[] }[] = [
    {
        title: 'Build with AI',
        blurb: 'Agents and LLM features that work on your own data.',
        items: [
            { name: 'AI agents & automation', what: 'Software that finishes a job, with limits you set', href: '/services/ai-agents-automation' },
            { name: 'Generative AI & LLM apps', what: 'Copilots and drafting tools inside your product', href: '/services/generative-ai-development' },
            { name: 'RAG development', what: 'Answers from your documents, with the source shown', href: '/services/rag-development' },
            { name: 'AI chatbots', what: 'Website and in-app bots that know when to call a person', href: '/services/ai-chatbot-development' },
            { name: 'WhatsApp AI chatbots', what: 'Bookings, orders and support on your own number', href: '/services/whatsapp-chatbot-development' },
            { name: 'AI consulting', what: 'Find out what is worth building before you pay for it', href: '/services/ai-consulting' },
        ],
    },
    {
        title: 'Build your product',
        blurb: 'From a first version to a platform customers pay for.',
        items: [
            { name: 'MVP development', what: 'A first version people can use, in 6–10 weeks', href: '/services/mvp-development' },
            { name: 'SaaS development', what: 'Many customers, one platform, billing included', href: '/services/saas-development' },
            { name: 'Custom software', what: 'Internal tools, portals and apps, or a rebuild of an old one', href: '/services/ai-native-software-engineering' },
            { name: 'AI integration', what: 'AI inside the CRM, ERP or app you already run', href: '/services/ai-integration-services' },
        ],
    },
    {
        title: 'Teams & industries',
        blurb: 'Extra senior hands, and the industry we know from the inside.',
        items: [
            { name: 'Hire AI developers', what: 'A senior engineer who joins your team full-time', href: '/hire-ai-developers' },
            { name: 'Healthcare software', what: 'Apps, HMS and EMR, from a team that runs its own', href: '/services/healthcare-software-development' },
            { name: 'AI development company in India', what: 'How we work with clients in India and abroad', href: '/ai-development-company-in-india' },
        ],
    },
];

export default function Services() {
    return (
        <SectionWrapper id="services" ariaLabel="Our services" className="bg-background-secondary">
            <SectionHeader
                title="AI and software development services"
                intro="The engineer who scopes your project is the one who builds it. You get the price before we start."
                action={{ label: 'See full pricing', href: '/pricing' }}
            />

            <div className="space-y-14 md:space-y-16">
                {GROUPS.map((group) => (
                    <section key={group.title} aria-labelledby={`svc-${group.title}`} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-4">
                            <h3 id={`svc-${group.title}`} className="text-xl font-medium text-foreground">{group.title}</h3>
                            <p className="mt-2 max-w-xs leading-relaxed text-foreground-secondary">{group.blurb}</p>
                        </div>
                        <ul className="border-t border-border lg:col-span-8">
                            {group.items.map((item) => (
                                <li key={item.href} className="border-b border-border">
                                    <Link href={item.href} className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-2 sm:items-baseline">
                                        <span className="text-xl font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent ">{item.name}</span>
                                        <span className="leading-snug text-foreground-secondary">{item.what}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            <p className="mt-10 text-foreground-secondary">
                We also take on a little{' '}
                <Link href="/services/saas-seo" className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-accent">
                    SaaS SEO
                </Link>
                , mostly for products we have built.
            </p>
        </SectionWrapper>
    );
}
