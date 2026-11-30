/**
 * Code-defined blog posts (the resilient fallback + long-lived pillar articles).
 *
 * The public blog is DB-first: '@/lib/blogService' merges CMS-managed posts from
 * MongoDB over these, and a published DB post with the same slug wins. Most
 * articles live in MongoDB (seeded from scripts/seed-content/*.mjs); the posts
 * below are kept in code so they still render if the database is ever
 * unreachable.
 */

// Engineering write-ups from building Clinizy Care — code-defined so they ship
// with the product pages they link to and stay up if the CMS is unreachable.
import multiTenantHms from './blog-posts/how-we-built-multi-tenant-hms-indian-clinics';
import whatsappAtClinicScale from './blog-posts/whatsapp-business-api-clinic-scale';
import dpdpForHealthTech from './blog-posts/dpdp-act-health-tech-builders';
import gstBillingEngine from './blog-posts/gst-billing-engine-lessons-clinics';
import aiAgentsPracticalGuide from './blog-posts/ai-agents-in-business-practical-guide';
import cloudVsOnPremise from './blog-posts/cloud-vs-on-premise-decision';
import saasTechStack from './blog-posts/choose-right-tech-stack-saas';

export type BlogCategory = 'AI' | 'SaaS' | 'Cloud' | 'DevOps' | 'Engineering' | 'SEO';

export const BLOG_CATEGORIES: BlogCategory[] = ['AI', 'SaaS', 'Cloud', 'DevOps', 'Engineering', 'SEO'];

export type BlogPostStatus = 'draft' | 'published';

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    readTime: string;
    category: BlogCategory;
    content: string; // The raw html output from the Rich Text Editor
    seoDescription: string;
    /** Short <title> (≤60 chars incl. brand) when the on-page headline is longer. */
    seoTitle?: string;
    /** Service slugs this article maps to (rendered as related-service cards). */
    relatedServices?: string[];
    /** Tech stack tags this article touches (rendered as chips, used for discovery). */
    techTags?: string[];
    /** The search query this article is built to rank for (title, H1, intro, one H2). */
    primaryKeyword?: string;
    /** Secondary keywords and close variants covered in H2/H3s (feeds Article.keywords). */
    keywords?: string[];
    /** ISO timestamp for precise sorting & SEO; static posts fall back to parsing `date`. */
    publishedAt?: string;
    /** ISO timestamp for visible freshness and Article dateModified schema. */
    updatedAt?: string;
    status?: BlogPostStatus;
    /** 'static' = defined in code (read-only), 'db' = managed from the super-admin CMS. */
    source?: 'static' | 'db';
}

const clinizyEngineeringPosts: BlogPost[] = [multiTenantHms, whatsappAtClinicScale, dpdpForHealthTech, gstBillingEngine];

export const blogPosts: BlogPost[] = [
    ...clinizyEngineeringPosts,
    aiAgentsPracticalGuide,
    cloudVsOnPremise,
    saasTechStack,
];

// Data fetching lives in '@/lib/blogService', which merges these static posts
// with CMS-managed posts from MongoDB.
