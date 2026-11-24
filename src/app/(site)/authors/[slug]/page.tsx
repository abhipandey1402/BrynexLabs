import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogCard from '@/components/blog/BlogCard';
import { getAuthorBySlug, getAllAuthorSlugs, getAuthorForCategory } from '@/data/authors';
import { getAllPosts } from '@/lib/blogService';
import { absoluteUrl, getBreadcrumbJsonLd, getPersonJsonLd, SITE_NAME, DEFAULT_OG, twitterCard } from '@/lib/seo';

interface PageProps {
    params: { slug: string };
}

export async function generateStaticParams() {
    return getAllAuthorSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const author = getAuthorBySlug(params.slug);
    if (!author) return { title: 'Author Not Found | Brynex Labs' };

    const title = `${author.name} — ${author.jobTitle} | ${SITE_NAME}`;
    // Bios run long; keep the SERP description within ~155 chars on a word boundary.
    const description = author.bio.length > 155 ? `${author.bio.slice(0, 152).replace(/\s+\S*$/, '')}…` : author.bio;
    return {
        title,
        description,
        twitter: twitterCard(title, description),
        alternates: { canonical: `/authors/${author.slug}` },
        openGraph: {
        ...DEFAULT_OG,
            title,
            description,
            url: `/authors/${author.slug}`,
            type: 'profile',
        },
    };
}

export default async function AuthorPage({ params }: PageProps) {
    const author = getAuthorBySlug(params.slug);
    if (!author) notFound();

    const posts = (await getAllPosts()).filter(
        (post) => getAuthorForCategory(post.category).slug === author.slug,
    );

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'ProfilePage',
                '@id': `${absoluteUrl(`/authors/${author.slug}`)}#profilepage`,
                url: absoluteUrl(`/authors/${author.slug}`),
                name: `${author.name} — ${author.jobTitle}`,
                mainEntity: getPersonJsonLd(author),
                isPartOf: { '@id': 'https://brynex.in/#website' },
            },
            getBreadcrumbJsonLd([
                { name: 'Home', href: '/' },
                { name: 'Blog', href: '/blog' },
                { name: author.name, href: `/authors/${author.slug}` },
            ]),
        ],
    };

    return (
        <div className="relative isolate pt-24 md:pt-28 pb-24">
            <TopGlow />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SectionWrapper animate={false} className="!pt-0">
                <Breadcrumbs
                    className="mb-6 md:mb-8"
                    items={[
                        { label: 'Home', href: '/' },
                        { label: 'Blog', href: '/blog' },
                        { label: author.name },
                    ]}
                />

                <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col items-start lg:col-span-7">
                        <div className="flex items-center gap-5">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-xl font-black text-white md:h-20 md:w-20 md:text-2xl" aria-hidden="true">
                                {author.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                                    {author.name}
                                </h1>
                                <p className="mt-1 text-lg font-semibold text-accent">{author.jobTitle}</p>
                            </div>
                        </div>
                        <p className="mt-6 text-lg leading-relaxed text-foreground-secondary">{author.bio}</p>
                        {author.profileLinks && author.profileLinks.length > 0 && (
                            <ul className="mt-8 flex flex-wrap items-center gap-3" aria-label={`${author.name} elsewhere`}>
                                {author.profileLinks.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener me"
                                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground-secondary transition-colors hover:border-accent/50 hover:text-foreground"
                                        >
                                            {link.label}
                                            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                                <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <section aria-label={`About ${author.name}`} className="lg:col-span-5">
                        <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                            <dl className="divide-y divide-border">
                                <div className="flex items-baseline justify-between gap-4 py-3">
                                    <dt className="text-foreground-secondary">Role</dt>
                                    <dd className="text-right font-medium text-foreground">{author.jobTitle}, Brynex Labs</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 py-3">
                                    <dt className="text-foreground-secondary">Articles</dt>
                                    <dd className="font-medium text-foreground">{posts.length}</dd>
                                </div>
                                {posts.length > 0 && (
                                    <div className="flex items-baseline justify-between gap-4 py-3">
                                        <dt className="text-foreground-secondary">Writes about</dt>
                                        <dd className="text-right font-medium text-foreground">
                                            {Array.from(new Set(posts.map((p) => p.category))).join(', ')}
                                        </dd>
                                    </div>
                                )}
                            </dl>
                            <Link href="/contact" className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline underline-offset-4">
                                Work with {author.name.split(' ')[0]} and the team
                            </Link>
                        </div>
                    </section>
                </div>

                {posts.length > 0 && (
                    <div className="mt-20">
                        <h2 className="mb-10 text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                            Articles by {author.name}
                        </h2>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <BlogCard key={post.slug} post={post} />
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-20">
                    <Link href="/blog" className="font-semibold text-accent hover:text-accent-light transition-colors">
                        &larr; Back to all articles
                    </Link>
                </div>
            </SectionWrapper>
        </div>
    );
}
