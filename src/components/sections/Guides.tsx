import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/**
 * Buyer guides: the questions people research before hiring a team. Links the
 * homepage into the blog's pillar articles (internal links, topical depth).
 */
const GUIDES = [
    { topic: 'Cost', title: 'How much do AI agents cost in 2026?', blurb: 'What drives the price of an agent, from a pilot to a production system.', href: '/blog/how-much-do-ai-agents-cost-2026' },
    { topic: 'Cost', title: 'AI development cost in India', blurb: 'Typical budgets for AI features, agents and products built in India.', href: '/blog/ai-development-cost-india' },
    { topic: 'Hiring', title: 'How to choose an AI development company', blurb: 'The questions to ask and the red flags to watch for before you sign.', href: '/blog/how-to-choose-ai-development-company' },
    { topic: 'Basics', title: 'AI chatbot vs AI agent', blurb: 'What each can do, and how to tell which one your workflow needs.', href: '/blog/ai-chatbot-vs-ai-agent' },
];

export default function Guides() {
    return (
        <SectionWrapper id="guides" ariaLabel="Guides for buyers">
            <SectionHeader
                title="Guides before you hire"
                intro="Plain answers to what buyers ask us most: cost, choosing a team and what AI can actually do."
                action={{ label: 'All guides', href: '/blog' }}
            />

            <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {GUIDES.map((g) => (
                    <li key={g.href} className="bg-background-card">
                        <Link href={g.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-background-card-hover sm:p-7">
                            <span className="text-xs font-semibold text-accent">{g.topic}</span>
                            <span className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">{g.title}</span>
                            <span className="mt-2 text-sm leading-relaxed text-foreground-secondary">{g.blurb}</span>
                            <span className="mt-auto pt-6 text-sm font-medium text-foreground-muted transition-colors group-hover:text-foreground">Read the guide</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </SectionWrapper>
    );
}
