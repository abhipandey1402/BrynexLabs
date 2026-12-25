import { getAllPosts } from '@/lib/blogService';
import { SITE_URL, getPostDate } from '@/lib/seo';

export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS feed of the blog: titles and summaries, newest first. */
export async function GET() {
    const posts = (await getAllPosts())
        .map((post) => ({ post, date: new Date(getPostDate(post)) }))
        .sort((a, b) => b.date.getTime() - a.date.getTime());

    const items = posts
        .map(({ post, date }) => `<item><title>${esc(post.title)}</title><link>${SITE_URL}/blog/${post.slug}</link><guid>${SITE_URL}/blog/${post.slug}</guid><pubDate>${date.toUTCString()}</pubDate><category>${esc(post.category)}</category><description>${esc(post.excerpt)}</description></item>`)
        .join('');

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Brynex Labs: AI and software engineering guides</title><link>${SITE_URL}/blog</link><atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/><description>Practical guides on AI agents, software costs and building products in India.</description><language>en-IN</language>${items}</channel></rss>`,
        { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
    );
}
