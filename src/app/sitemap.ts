import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { caseStudies } from '@/data/case-studies';
import { getAllAuthorSlugs } from '@/data/authors';
import { getAllPosts } from '@/lib/blogService';
import lastmod from '@/data/lastmod.json';

// Cached for an hour (it reads MongoDB, which took ~5s per request when it was
// force-dynamic). CMS saves call revalidatePath('/sitemap.xml'), so new posts
// still appear immediately.
export const revalidate = 3600;

const BASE_URL = 'https://brynex.in';
const LASTMOD: Record<string, string> = lastmod;

const STATIC_ROUTES = [
    '/', '/about', '/services', '/how-we-work', '/careers', '/contact', '/privacy', '/terms', '/case-studies',
    '/pricing', '/tools/software-cost-estimator', '/hire-ai-developers', '/ai-development-company-in-india',
    '/products', '/products/clinizy-care', '/industries/healthcare', '/security-and-contracts',
];

// Dates come from scripts/gen-lastmod.mjs (git history). A page without a known
// date gets none: Google ignores lastmod on sites where it proves unreliable.
// changeFrequency and priority are left out because Google does not use them.
const entry = (route: string, date: string | undefined = LASTMOD[route]) => ({
    url: `${BASE_URL}${route === '/' ? '' : route}`,
    ...(date ? { lastModified: new Date(date) } : {}),
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = (await getAllPosts()).map((post) => ({
        slug: post.slug,
        date: new Date(post.updatedAt ?? post.publishedAt ?? post.date).toISOString(),
    }));
    const newestPost = posts.map((p) => p.date).sort().at(-1);

    return [
        ...STATIC_ROUTES.map((route) => entry(route)),
        ...services.map((service) => entry(`/services/${service.slug}`)),
        ...caseStudies.map((study) => entry(`/case-studies/${study.slug}`, study.updatedAt ?? study.publishedAt)),
        entry('/blog', newestPost),
        ...posts.map((post) => entry(`/blog/${post.slug}`, post.date)),
        ...getAllAuthorSlugs().map((slug) => entry(`/authors/${slug}`)),
    ];
}
