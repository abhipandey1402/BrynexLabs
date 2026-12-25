import TopGlow from '@/components/TopGlow';
import { getPostBySlug, getAllPosts } from '@/lib/blogService';
import { services } from '@/data/services';
import { getAuthorForCategory } from '@/data/authors';
import { notFound } from 'next/navigation';
import SectionWrapper from '@/components/SectionWrapper';
import { withHeadingIds } from '@/lib/toc';
import StartProjectButton from '@/components/StartProjectButton';
import ArticleProse from '@/components/blog/ArticleProse';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import { Metadata } from 'next';
import {
    getBlogImageUrl,
    getBlogPostJsonLdGraph,
    getPostDate,
    getPostModifiedDate, DEFAULT_OG } from '@/lib/seo';

// Statically generate known posts; CMS posts created later render on-demand
// (dynamicParams) and stay fresh via ISR + on-save revalidation from the admin.
export const revalidate = 300;
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = await getPostBySlug(params.slug);
    if (!post) return {};
    const author = getAuthorForCategory(post.category);
    return {
        title: post.seoTitle ?? `${post.title} | Brynex Labs`,
        description: post.seoDescription,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
        ...DEFAULT_OG,
            title: post.title,
            description: post.seoDescription,
            url: `/blog/${post.slug}`,
            type: 'article',
            publishedTime: getPostDate(post),
            modifiedTime: getPostModifiedDate(post),
            authors: [author.name],
            images: [{ url: getBlogImageUrl(post), width: 1200, height: 630, alt: post.title }],
            ...(post.techTags && post.techTags.length > 0 ? { tags: post.techTags } : {}),
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.seoDescription,
            images: [getBlogImageUrl(post)],
        },
    };
}

export async function generateStaticParams() {
    const posts = await getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    const author = getAuthorForCategory(post.category);

    const relatedServices = (post.relatedServices ?? [])
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is NonNullable<typeof s> => Boolean(s));

    const allPosts = await getAllPosts();
    const relatedPosts = allPosts
        .filter((candidate) => candidate.slug !== post.slug)
        .map((candidate) => {
            const sharedTags = (candidate.techTags ?? []).filter((tag) => post.techTags?.includes(tag)).length;
            const sharedServices = (candidate.relatedServices ?? []).filter((s) => post.relatedServices?.includes(s)).length;
            const score = sharedServices * 3 + sharedTags * 2 + (candidate.category === post.category ? 1 : 0);
            return { candidate, score };
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ candidate }) => candidate);

    const breadcrumbItems = [
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: post.title },
    ];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': getBlogPostJsonLdGraph(post),
    };

    const { html: articleHtml, toc } = withHeadingIds(post.content);
    const updatedLabel = post.updatedAt && post.updatedAt !== post.publishedAt
        ? new Intl.DateTimeFormat('en', { month: 'short', day: '2-digit', year: 'numeric' }).format(new Date(post.updatedAt))
        : null;

    return (
        <article className="relative isolate pt-24 pb-24 md:pt-28">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Header: left-aligned on the shared container edge. */}
            <SectionWrapper className="!pt-0 !pb-10 border-b border-border">
                <Breadcrumbs items={breadcrumbItems} className="" />
                <div className="mt-6 max-w-4xl md:mt-8">
                    <p className="flex flex-wrap items-center gap-3 text-sm font-medium text-foreground-secondary">
                        <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-semibold text-accent">{post.category}</span>
                        <span>{post.readTime}</span>
                    </p>
                    <h1 className="mt-6 text-3xl font-medium leading-[1.1] text-foreground sm:text-4xl md:text-5xl lg:text-[3.4rem]">
                        {post.title}
                    </h1>
                    <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground-secondary">
                        <span>
                            By{' '}
                            <Link href={`/authors/${author.slug}`} className="font-semibold text-foreground hover:text-accent transition-colors">
                                {author.name}
                            </Link>
                            , {author.jobTitle}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Published {post.date}</span>
                        {updatedLabel && (
                            <>
                                <span aria-hidden="true">·</span>
                                <span>Updated {updatedLabel}</span>
                            </>
                        )}
                    </p>
                </div>
            </SectionWrapper>

            <SectionWrapper className="!pt-12">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Article column: a comfortable reading measure. */}
                    <div className="min-w-0 lg:col-span-8">
                        <div className="mb-12 rounded-2xl border border-accent/25 bg-accent/5 p-6 md:p-8">
                            <p className="mb-2 text-sm font-semibold text-accent">The short answer</p>
                            <p className="text-lg leading-relaxed text-foreground md:text-xl">{post.excerpt}</p>
                        </div>

                        {toc.length > 2 && (
                            <details className="mb-10 rounded-2xl border border-border bg-background-card p-5 lg:hidden">
                                <summary className="cursor-pointer font-semibold text-foreground">On this page</summary>
                                <ol className="mt-4 space-y-3">
                                    {toc.map((item) => (
                                        <li key={item.id}>
                                            <a href={`#${item.id}`} className="block leading-snug text-foreground-secondary hover:text-accent">{item.text}</a>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        )}

                        <ArticleProse
                            content={articleHtml}
                            cta={{
                                slug: post.slug,
                                service: relatedServices[0]
                                    ? { label: relatedServices[0].shortTitle ?? relatedServices[0].title, href: `/services/${relatedServices[0].slug}` }
                                    : undefined,
                            }}
                        />

                        {post.techTags && post.techTags.length > 0 && (
                            <div className="mt-16 border-t border-border pt-8">
                                <h2 className="mb-4 text-sm font-medium text-foreground">Technologies covered</h2>
                                <div className="flex flex-wrap gap-2">
                                    {post.techTags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-border bg-background-card px-3.5 py-1.5 text-sm font-medium text-foreground-secondary">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Author bio: a named human for E-E-A-T and AI citation. */}
                        <div className="mt-12 flex flex-col items-start gap-5 rounded-2xl border border-border bg-background-card p-6 sm:flex-row md:p-8">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-lg font-bold text-white" aria-hidden="true">
                                {author.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                                <p className="mb-1 text-sm font-semibold text-accent">Written by</p>
                                <Link href={`/authors/${author.slug}`} className="text-lg font-bold text-foreground hover:text-accent transition-colors">
                                    {author.name}
                                </Link>
                                <p className="text-sm font-medium text-foreground-secondary">{author.jobTitle}</p>
                                <p className="mt-3 leading-relaxed text-foreground-secondary">{author.bio}</p>
                            </div>
                        </div>

                        <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                            <span className="font-semibold text-foreground-secondary">Editorial standards.</span> Written by a named
                            engineer at Brynex Labs from hands-on work, with every statistic linked to its original source and the
                            update date shown above. Spotted an error? <Link href="/contact" className="underline underline-offset-2 hover:text-accent">Contact Brynex Labs</Link> and
                            we will correct it. <Link href="/about" className="underline underline-offset-2 hover:text-accent">About Brynex Labs</Link>.
                        </p>
                    </div>

                    {/* Sticky rail: contents, the quote CTA and related services. */}
                    <div className="lg:col-span-4">
                        <div className="space-y-6 lg:sticky lg:top-28">
                            {toc.length > 2 && (
                                <nav aria-label="On this page" className="hidden rounded-2xl border border-border bg-background-card p-6 lg:block">
                                    <p className="text-sm font-semibold text-foreground">On this page</p>
                                    <ol className="mt-4 max-h-[46vh] space-y-2.5 overflow-y-auto pr-1 text-sm">
                                        {toc.map((item) => (
                                            <li key={item.id}>
                                                <a href={`#${item.id}`} className="block leading-snug text-foreground-secondary transition-colors hover:text-accent">
                                                    {item.text}
                                                </a>
                                            </li>
                                        ))}
                                    </ol>
                                </nav>
                            )}

                            <div className="rounded-2xl border border-border bg-background-card p-6">
                                <p className="text-lg font-semibold text-foreground">Planning something like this?</p>
                                <p className="mt-2 leading-relaxed text-foreground-secondary">
                                    Tell us what you&apos;re building. A senior engineer replies within 2 hours (8 am–11 pm IST) with next steps and a rough price.
                                </p>
                                <div className="mt-5">
                                    <StartProjectButton source={`Blog rail: ${post.slug}`} label="Get a free estimate" size="md" className="w-full justify-center" />
                                </div>
                            </div>

                            {relatedServices.length > 0 && (
                                <div className="rounded-2xl border border-border bg-background-card p-6">
                                    <p className="text-sm font-semibold text-foreground">Related services</p>
                                    <ul className="mt-3 divide-y divide-border">
                                        {relatedServices.map((service) => (
                                            <li key={service.slug}>
                                                <Link href={`/services/${service.slug}`} className="group flex items-center justify-between gap-3 py-3 text-sm">
                                                    <span className="font-medium text-foreground transition-colors group-hover:text-accent">{service.shortTitle ?? service.title}</span>
                                                    <span aria-hidden="true" className="text-foreground-muted group-hover:text-accent">&rsaquo;</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {relatedPosts.length > 0 && (
                    <div className="mt-20 border-t border-border pt-12">
                        <h2 className="mb-8 text-2xl font-medium text-foreground md:text-[2rem] leading-[1.1]">Read next</h2>
                        <div className="grid gap-5 md:grid-cols-3">
                            {relatedPosts.map((related) => (
                                <Link
                                    key={related.slug}
                                    href={`/blog/${related.slug}`}
                                    className="group flex flex-col rounded-2xl border border-border bg-background-card p-6 transition-colors hover:border-accent/50"
                                >
                                    <span className="text-sm font-semibold text-accent">{related.category}</span>
                                    <h3 className="mt-2 text-xl tracking-[-0.02em] font-medium leading-snug text-foreground transition-colors group-hover:text-accent">{related.title}</h3>
                                    <p className="mt-2 line-clamp-3 leading-relaxed text-foreground-secondary">{related.excerpt}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </SectionWrapper>
        </article>
    );
}
