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
    alternates: { canonical: '/blog' },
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
        <SectionWrapper animate={false} className="!pt-24 md:!pt-28 pb-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight mb-6 mt-6">
                    AI &amp; Software Engineering <span className="text-accent">Guides</span>
                </h1>
                <p className="text-lg md:text-xl text-foreground-secondary max-w-2xl mx-auto">
                    Practical, sourced guides on AI agents, RAG, SaaS architecture, MVPs and what it all costs, written by the engineers who build it.
                </p>
            </div>

            <BlogIndexClient posts={allPosts} />
        </SectionWrapper>
        </div>
    );
}
