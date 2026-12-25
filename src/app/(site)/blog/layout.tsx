import { Metadata } from 'next';
import { DEFAULT_OG, twitterCard } from '@/lib/seo';

export const metadata: Metadata = {
    title: 'AI, SaaS & Software Engineering Blog | Brynex Labs',
    description: 'Practical guides on AI agents, RAG, LLM apps, SaaS architecture, MVP development and costs in India, from the engineers at Brynex Labs.',
    twitter: twitterCard('AI, SaaS & Software Engineering Blog | Brynex Labs', 'Practical guides on AI agents, RAG, LLM apps, SaaS architecture, MVP development and costs in India, from the engineers at Brynex Labs.'),
    alternates: { canonical: '/blog', types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: {
        ...DEFAULT_OG,
        title: 'AI, SaaS & Software Engineering Blog | Brynex Labs',
        description: 'Practical guides on AI agents, RAG, LLM apps, SaaS architecture, MVP development and costs in India, from the engineers at Brynex Labs.',
        url: '/blog'
    }
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
