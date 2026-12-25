'use client';

import { useEffect, useState } from 'react';
import type { BlogCategory } from '@/data/blog';
import BlogCard, { type BlogCardData } from './BlogCard';

const CATEGORIES: ('All' | BlogCategory)[] = ['All', 'AI', 'SaaS', 'Cloud', 'DevOps', 'Engineering', 'SEO'];

/**
 * Client-side category filtering so switching topics is instant: no server round-trip, no scroll jump, no full-page re-render. The URL is kept
 * in sync via replaceState so filtered views stay shareable.
 */
export default function BlogIndexClient({ posts }: { posts: BlogCardData[] }) {
    const [category, setCategory] = useState<'All' | BlogCategory>('All');

    // Initialize from the URL on mount so shared /blog?category=… links still
    // work, without the server page having to read searchParams (which would
    // force dynamic rendering and disable edge caching).
    useEffect(() => {
        const param = new URLSearchParams(window.location.search).get('category');
        if (param && CATEGORIES.includes(param as 'All' | BlogCategory)) {
            setCategory(param as 'All' | BlogCategory);
        }
    }, []);

    const select = (cat: 'All' | BlogCategory) => {
        setCategory(cat);
        const url = cat === 'All' ? '/blog' : `/blog?category=${cat}`;
        window.history.replaceState(null, '', url);
    };

    const filtered = category === 'All' ? posts : posts.filter((post) => post.category === category);

    return (
        <>
            <h2 className="sr-only">All articles</h2>
            {/* Category Filter */}
            <div className="mb-14 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                    const isActive = cat === category;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => select(cat)}
                            aria-pressed={isActive}
                            className={`rounded-full border px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                                isActive
                                    ? 'border-foreground bg-foreground text-background'
                                    : 'border-border text-foreground-secondary hover:border-border-hover hover:text-foreground'
                            }`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
                {filtered.length > 0 ? (
                    filtered.map((post) => (
                        <div key={post.slug} className="h-full">
                            <BlogCard post={post} />
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center flex flex-col items-center">
                        <div className="w-16 h-16 mb-4 rounded-full bg-background-secondary flex items-center justify-center text-foreground-muted">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-foreground mb-2">No articles found</h3>
                        <p className="text-foreground-secondary">There are no guides in this category yet.</p>
                        <button type="button" onClick={() => select('All')} className="mt-6 text-accent hover:text-accent-light font-semibold transition-colors">
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
