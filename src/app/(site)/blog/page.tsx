import TopGlow from '@/components/TopGlow';
import { getAllPosts } from '@/lib/blogService';
import { DEFAULT_OG, getBreadcrumbJsonLd, getItemListJsonLd, getPostDate, getPostModifiedDate, getWebPageJsonLd } from '@/lib/seo';
import BlogIndexClient from '@/components/blog/BlogIndexClient';
import SectionWrapper from '@/components/SectionWrapper';
import { Metadata } from 'next';

// Revalidate periodically; the admin CMS also revalidates on-demand after every
// save. Category filtering is handled entirely client-side (BlogIndexClient) so
// this page stays statically cacheable at the edge instead of being forced
// dynamic by reading searchParams — the fix for /blog's slow, uncached response.
export const revalidate = 300;

export const metadata: Metadata = {
    title: 'AI, SaaS & Software Engineering Blog | Brynex Labs',
    description: 'Practical guides on AI agent development, SaaS architecture, cloud engineering and software costs, written by the senior engineers at Brynex Labs.',
    alternates: { canonical: '/blog', types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: {
        ...DEFAULT_OG,
        title: 'AI, SaaS & Software Engineering Blog | Brynex Labs',
        description: 'Practical guides on AI agent development, SaaS architecture, cloud engineering and software costs, written by the senior engineers at Brynex Labs.',
        url: '/blog',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AI, SaaS & Software Engineering Blog | Brynex Labs',
        description: 'Practical guides on AI agent development, SaaS architecture, cloud engineering and software costs from Brynex Labs.',
    },
};

export default async function BlogIndex() {
    const allPosts = await getAllPosts();

    // Only the card fields cross to the browser: passing whole posts shipped every
    // article body (~900 KB) with this page.
    const cards = allPosts.map(({ slug, title, excerpt, category, readTime, date }) => ({ slug, title, excerpt, category, readTime, date }));

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                ...getWebPageJsonLd({
                    type: 'CollectionPage',
                    name: 'Brynex Labs blog: AI, SaaS and software engineering guides',
                    description: 'Practical guides on AI agents, RAG, LLM apps, SaaS architecture, MVP development and costs in India.',
                    path: '/blog',
                }),
                mainEntity: getItemListJsonLd(allPosts.map((p) => ({ name: p.title, href: `/blog/${p.slug}` }))),
            },
            {
                '@type': 'Blog',
                '@id': 'https://brynex.in/blog#blog',
                name: 'Brynex Labs Blog',
                url: 'https://brynex.in/blog',
                inLanguage: 'en',
                publisher: { '@id': 'https://brynex.in/#organization' },
                blogPost: allPosts.slice(0, 30).map((p) => ({
                    '@type': 'BlogPosting',
                    '@id': `https://brynex.in/blog/${p.slug}#article`,
                    headline: p.title,
                    url: `https://brynex.in/blog/${p.slug}`,
                    datePublished: getPostDate(p),
                    dateModified: getPostModifiedDate(p),
                })),
            },
            getBreadcrumbJsonLd([
                { name: 'Home', href: '/' },
                { name: 'Blog', href: '/blog' },
            ]),
        ],
    };

    return (
        <div className="relative isolate">
        <TopGlow />
        <SectionWrapper className="!pt-24 md:!pt-28 pb-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="mb-10 max-w-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6 mt-6">
                    AI &amp; software engineering guides
                </h1>
                <p className="text-lg md:text-xl text-foreground-secondary max-w-2xl">
                    What AI agents, RAG, SaaS and MVPs involve and what they cost, written by the people who build them, with sources.
                </p>
            </div>

            <BlogIndexClient posts={cards} />
        </SectionWrapper>
        </div>
    );
}
