import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { caseStudies } from '@/data/case-studies';
import { getAllAuthorSlugs } from '@/data/authors';
import { getAllPosts } from '@/lib/blogService';

// Cached for an hour (it reads MongoDB, which took ~5s per request when it was
// force-dynamic). CMS saves call revalidatePath('/sitemap.xml'), so new posts
// still appear immediately.
export const revalidate = 3600;

/** Bump when a page's content materially changes. */
const OVERHAUL = '2026-11-24';

const STATIC_ROUTE_LASTMOD: Record<string, string> = {
  '': OVERHAUL,
  '/about': '2026-09-30',
  '/services': OVERHAUL,
  '/pricing': OVERHAUL,
  '/tools/software-cost-estimator': OVERHAUL,
  '/how-we-work': '2026-06-16',
  '/careers': '2026-06-16',
  '/contact': OVERHAUL,
  '/privacy': '2026-06-16',
  '/terms': '2026-06-16',
  '/blog': '2026-09-30',
  '/case-studies': '2026-10-04',
  '/hire-ai-developers': OVERHAUL,
  '/ai-development-company-in-india': '2026-06-16',
  '/products': '2026-09-30',
  '/products/clinizy-care': '2026-09-30',
  '/industries/healthcare': '2026-09-30',
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://brynex.in';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/how-we-work',
    '/careers',
    '/contact',
    '/privacy',
    '/terms',
    '/blog',
    '/case-studies',
  ];

  const staticMappings = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(STATIC_ROUTE_LASTMOD[route] ?? '2026-06-16'),
    changeFrequency: route === '' ? 'weekly' as const : 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const landingRoutes = [
    '/pricing',
    '/tools/software-cost-estimator',
    '/hire-ai-developers',
    '/ai-development-company-in-india',
    '/products',
    '/products/clinizy-care',
    '/industries/healthcare',
  ];
  const landingMappings = landingRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(STATIC_ROUTE_LASTMOD[route] ?? '2026-06-16'),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const serviceMappings = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(OVERHAUL),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const caseStudyMappings = caseStudies.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: new Date(study.updatedAt ?? study.publishedAt ?? '2026-06-16'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const authorMappings = getAllAuthorSlugs().map((slug) => ({
    url: `${baseUrl}/authors/${slug}`,
    lastModified: new Date('2026-09-30'),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const posts = await getAllPosts();
  const blogMappings = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticMappings, ...landingMappings, ...serviceMappings, ...caseStudyMappings, ...authorMappings, ...blogMappings];
}
