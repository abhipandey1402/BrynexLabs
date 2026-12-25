import Link from 'next/link';
import type { BlogPost } from '@/data/blog';
import { getAuthorForCategory } from '@/data/authors';

/** The only fields a card needs. Never pass a whole post to client components. */
export type BlogCardData = Pick<BlogPost, 'slug' | 'title' | 'excerpt' | 'category' | 'readTime' | 'date'>;

export default function BlogCard({ post }: { post: BlogCardData }) {
    const author = getAuthorForCategory(post.category);
    return (
        <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col border-t border-border pt-5">
            <h3 className="text-xl font-medium leading-[1.25] tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">{post.title}</h3>
            <p className="mt-3 line-clamp-3 leading-relaxed text-foreground-secondary">{post.excerpt}</p>
            <p className="mt-auto pt-5 text-sm text-foreground-muted">
                {author.name}, {post.date}. {post.readTime}.
            </p>
        </Link>
    );
}
