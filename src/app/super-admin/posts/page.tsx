import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import AdminPostList from '@/components/admin/AdminPostList';
import { getDbPosts } from '@/lib/blogStore';
import { isDbConfigured } from '@/lib/mongodb';
import { blogPosts as staticPosts } from '@/data/blog';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    const dbConfigured = isDbConfigured();
    let posts: Awaited<ReturnType<typeof getDbPosts>> = [];
    let dbError: string | null = null;

    if (dbConfigured) {
        try {
            posts = await getDbPosts({ includeDrafts: true });
        } catch {
            dbError = 'Could not reach MongoDB. Check that MONGODB_URI is correct and the database is online.';
        }
    }

    const published = posts.filter((p) => p.status === 'published').length;
    const drafts = posts.length - published;
    const dbSlugs = new Set(posts.map((p) => p.slug));
    const staticSlugs = staticPosts.map((p) => p.slug);
    const overriddenCount = staticSlugs.filter((s) => dbSlugs.has(s)).length;

    const stats = [
        { label: 'Made here', value: posts.length },
        { label: 'Published', value: published },
        { label: 'Drafts', value: drafts },
        { label: 'Come with the site', value: staticPosts.length, note: overriddenCount > 0 ? `${overriddenCount} edited here` : undefined },
    ];

    return (
        <AdminShell
            title="Articles"
            actions={
                <Link
                    href="/super-admin/posts/new"
                    className="inline-flex min-h-[40px] items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors"
                >
                    New article
                </Link>
            }
        >
            {!dbConfigured && (
                <div className="mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm text-foreground-secondary">
                    <span className="font-bold text-amber-500">MongoDB is not configured.</span>{' '}
                    Add <code className="font-mono text-foreground">MONGODB_URI</code> to your environment to create and manage articles from here.
                </div>
            )}
            {dbError && (
                <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-500">
                    {dbError}
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 sm:gap-x-10 mb-12">
                {stats.map((stat) => (
                    <div key={stat.label} className="border-t border-border pt-4">
                        <p className={`text-[2rem] font-medium leading-tight tracking-tight text-foreground`}>{stat.value}</p>
                        <p className="mt-1 text-sm text-foreground-secondary">
                            {stat.label}
                            {stat.note && <span className="text-foreground-muted">, {stat.note}</span>}
                        </p>
                    </div>
                ))}
            </div>

            <AdminPostList posts={posts} staticSlugs={staticSlugs} />

            {/* Code-defined posts — editable via CMS override */}
            <div className="mt-12">
                <h2 className="text-xl font-medium text-foreground mb-1">Articles that come with the site</h2>
                <p className="max-w-2xl text-sm leading-relaxed text-foreground-secondary mb-5">
                    Pressing <span className="font-bold text-foreground">Edit</span> makes a copy that replaces the original on the live site. Delete the copy to bring the original back.
                </p>
                <div className="border-b border-border">
                    {staticPosts.map((post) => {
                        const overridden = dbSlugs.has(post.slug);
                        return (
                            <div key={post.slug} className="flex flex-col gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2.5">
                                        <p className={`font-medium truncate ${overridden ? 'text-foreground-muted line-through decoration-border' : 'text-foreground-secondary'}`}>{post.title}</p>
                                        {overridden && (
                                            <span className="shrink-0 text-sm font-medium text-accent">
                                                Edited here
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-foreground-muted mt-0.5">/blog/{post.slug}, {post.category}, {post.date}</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <Link href={`/blog/${post.slug}`} target="_blank" className="inline-flex min-h-[40px] items-center px-3 text-sm font-medium text-foreground-secondary hover:text-accent transition-colors">
                                        View
                                    </Link>
                                    {!overridden && (
                                        <Link
                                            href={`/super-admin/posts/${post.slug}/edit`}
                                            className="inline-flex min-h-[40px] items-center rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:border-border-hover hover:bg-background-secondary transition-colors"
                                        >
                                            Edit
                                        </Link>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AdminShell>
    );
}
