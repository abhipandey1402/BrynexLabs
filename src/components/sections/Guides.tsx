import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/**
 * Buyer guides: the questions people research before hiring a team. Links the
 * homepage into the blog's pillar articles (internal links, topical depth).
 */
const GUIDES = [
    { title: 'How much do AI agents cost in 2026?', blurb: 'What drives the price of an agent, from a pilot to a production system.', href: '/blog/how-much-do-ai-agents-cost-2026' },
    { title: 'AI development cost in India', blurb: 'Typical budgets for AI features, agents and products built in India.', href: '/blog/ai-development-cost-india' },
    { title: 'How to choose an AI development company', blurb: 'The questions to ask and the red flags to watch for before you sign.', href: '/blog/how-to-choose-ai-development-company' },
    { title: 'AI chatbot vs AI agent', blurb: 'What each can do, and how to tell which one your workflow needs.', href: '/blog/ai-chatbot-vs-ai-agent' },
];

export default function Guides() {
    return (
        <SectionWrapper id="guides" ariaLabel="Guides for buyers" className="bg-background-secondary">
            <SectionHeader
                title="Guides before you hire"
                intro="What it costs, how to choose a team and what AI can really do. Useful even if you never hire us."
                action={{ label: 'All guides', href: '/blog' }}
            />

            <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-12">
                {GUIDES.map((g) => (
                    <li key={g.href} className="border-b border-border">
                        <Link href={g.href} className="group block py-6">
                            <span className="block text-xl font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">{g.title}</span>
                            <span className="mt-1.5 block leading-relaxed text-foreground-secondary">{g.blurb}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </SectionWrapper>
    );
}
