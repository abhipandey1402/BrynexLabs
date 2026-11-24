import type { BlogPost } from '@/data/blog';
import type { CaseStudy } from '@/data/case-studies';
import { getAuthorBySlug, getAuthorForCategory, type Author } from '@/data/authors';
import { CLINIZY } from '@/data/products';
import { SITE_PHONE_E164, SUPPORT_HOURS_SCHEMA } from '@/data/site';

export const SITE_URL = 'https://brynex.in';
export const SITE_NAME = 'Brynex Labs';
export const SITE_EMAIL = 'hello@brynex.in';
export const SITE_FOUNDING_YEAR = '2023';
export const SITE_SOCIAL_PROFILES = [
    'https://www.linkedin.com/company/brynexlabs',
    'https://x.com/brynexlabs',
];

export function absoluteUrl(path = '/'): string {
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Open Graph defaults every page spreads first. In the App Router a page's
 * `openGraph` replaces the root one wholesale, so without this most pages
 * shipped no og:image, site name or locale. Page-specific values override.
 */
export const DEFAULT_OG = {
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website' as const,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Brynex Labs: AI and software development company in India' }],
};

/** Twitter card for a page; the root one would otherwise leak the homepage title. */
export function twitterCard(title: string, description: string) {
    return {
        card: 'summary_large_image' as const,
        site: '@brynexlabs',
        title,
        description,
        images: ['/opengraph-image'],
    };
}

/** Dedicated brand logo (distinct from the favicon/apple-icon) for schema + publisher marks. */
export const SITE_LOGO_URL = absoluteUrl('/logo');

/** Reusable ImageObject for the brand logo — square, min 112px per Google guidance. */
function logoImageObject() {
    return {
        '@type': 'ImageObject',
        url: SITE_LOGO_URL,
        width: 512,
        height: 512,
    };
}

/** A reference to the site-wide Organization node so pages don't redefine it. */
export function organizationRef() {
    return { '@id': `${SITE_URL}/#organization` };
}

/** Stable @id of the founder's Person node (defined on /authors/abhi-pandey). */
export const FOUNDER_PERSON_ID = `${SITE_URL}/authors/abhi-pandey#person`;

/**
 * Clinizy Care's Organization node, owned by clinizy.in. We only reference it
 * (with enough properties to be self-describing) — clinizy.in stays canonical,
 * and its schema already declares parentOrganization → our @id.
 */
function clinizyOrganizationNode() {
    return {
        '@type': 'Organization',
        '@id': CLINIZY.organizationId,
        name: CLINIZY.name,
        url: CLINIZY.url,
    };
}

function founderPersonNode() {
    const founder = getAuthorBySlug('abhi-pandey');
    return {
        '@type': 'Person',
        '@id': FOUNDER_PERSON_ID,
        name: founder?.name ?? 'Abhi Pandey',
        url: `${SITE_URL}/authors/abhi-pandey`,
        ...(founder ? { jobTitle: founder.jobTitle } : {}),
        ...(founder?.sameAs && founder.sameAs.length > 0 ? { sameAs: founder.sameAs } : {}),
    };
}

export function getOrganizationJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'Brynex Labs AI and Software Development',
        url: SITE_URL,
        logo: logoImageObject(),
        image: absoluteUrl('/opengraph-image'),
        email: SITE_EMAIL,
        telephone: SITE_PHONE_E164,
        foundingDate: SITE_FOUNDING_YEAR,
        description:
            'Brynex Labs is an AI & SaaS product studio from India. It builds and operates its own software — Clinizy Care, hospital management software for Indian clinics and nursing homes — and builds AI agents, generative AI applications, custom software and SaaS platforms for clients in India, the USA, the UK and Australia.',
        slogan: 'We build our own products. Then we build yours.',
        founder: founderPersonNode(),
        subOrganization: clinizyOrganizationNode(),
        brand: clinizyOrganizationNode(),
        areaServed: [
            { '@type': 'Country', name: 'United States' },
            { '@type': 'Country', name: 'India' },
            { '@type': 'Country', name: 'United Kingdom' },
            { '@type': 'Country', name: 'Australia' },
            { '@type': 'Country', name: 'Canada' },
        ],
        address: {
            '@type': 'PostalAddress',
            addressCountry: 'IN',
        },
        contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: SITE_EMAIL,
            telephone: SITE_PHONE_E164,
            hoursAvailable: SUPPORT_HOURS_SCHEMA,
            areaServed: ['US', 'IN', 'GB', 'AU', 'CA'],
            availableLanguage: ['English', 'Hindi'],
        },
        knowsAbout: [
            'AI agent development',
            'agentic AI',
            'LLM application development',
            'RAG pipelines',
            'custom software development',
            'SaaS product engineering',
            'cloud infrastructure',
            'healthcare software',
            'hospital management software',
            'DPDP Act compliance',
            'multi-tenant SaaS architecture',
            'WhatsApp Business API integration',
            'GST billing software',
            'SaaS SEO',
        ],
        sameAs: SITE_SOCIAL_PROFILES,
    };
}

export function getWebSiteJsonLd() {
    return {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: organizationRef(),
    };
}

export function getBreadcrumbJsonLd(items: { name: string; href: string }[]) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.href),
        })),
    };
}

/**
 * A page-level WebPage node (or a subtype like AboutPage/ContactPage/
 * CollectionPage) tied back to the site and organization. Gives hub and
 * utility pages a first-class entity instead of only the site-wide Org block.
 */
export function getWebPageJsonLd(params: {
    type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
    name: string;
    description: string;
    path: string;
}) {
    return {
        '@type': params.type ?? 'WebPage',
        '@id': `${absoluteUrl(params.path)}#webpage`,
        url: absoluteUrl(params.path),
        name: params.name,
        description: params.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: organizationRef(),
    };
}

/** ItemList of links — used to give hub pages (e.g. /services) real structure. */
export function getItemListJsonLd(items: { name: string; href: string }[]) {
    return {
        '@type': 'ItemList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            url: absoluteUrl(item.href),
        })),
    };
}

/** A named person (blog author) with a stable @id and link back to the Org. */
export function getPersonJsonLd(author: Author) {
    return {
        '@type': 'Person',
        '@id': `${SITE_URL}/authors/${author.slug}#person`,
        name: author.name,
        url: `${SITE_URL}/authors/${author.slug}`,
        jobTitle: author.jobTitle,
        description: author.bio,
        worksFor:
            author.alsoWorksFor && author.alsoWorksFor.length > 0
                ? [organizationRef(), ...author.alsoWorksFor.map((org) => ({ '@type': 'Organization', ...org }))]
                : organizationRef(),
        ...(author.sameAs && author.sameAs.length > 0 ? { sameAs: author.sameAs } : {}),
    };
}

export function getBlogImageUrl(post: BlogPost): string {
    return absoluteUrl(`/blog/${post.slug}/og-image`);
}

export function getCaseStudyImageUrl(slug: string): string {
    return absoluteUrl(`/case-studies/${slug}/og-image`);
}

function normalizeDate(value: string): string {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
}

export function getPostDate(post: BlogPost): string {
    return normalizeDate(post.publishedAt ?? post.date);
}

export function getPostModifiedDate(post: BlogPost): string {
    return normalizeDate(post.updatedAt ?? post.publishedAt ?? post.date);
}

export function getBlogPostingJsonLd(post: BlogPost) {
    const author = getAuthorForCategory(post.category);
    return {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.seoDescription,
        image: getBlogImageUrl(post),
        author: {
            '@type': 'Person',
            '@id': `${SITE_URL}/authors/${author.slug}#person`,
            name: author.name,
            url: `${SITE_URL}/authors/${author.slug}`,
        },
        publisher: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            logo: logoImageObject(),
        },
        datePublished: getPostDate(post),
        dateModified: getPostModifiedDate(post),
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': absoluteUrl(`/blog/${post.slug}`),
        },
        ...(post.techTags && post.techTags.length > 0 ? { keywords: post.techTags.join(', ') } : {}),
    };
}

// ── Blog post graph helpers ────────────────────────────────────────────────

const decodeEntities = (s: string) =>
    s
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

const stripTags = (html: string) => decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** Visible word count of article HTML (CTA markers excluded). */
export function countWords(html: string): number {
    return stripTags(html.replace(/\[CTA\]/g, ' ')).split(' ').filter(Boolean).length;
}

/**
 * Q&A pairs from the visible "Frequently asked questions" section: an <h2>
 * with that text, then alternating <h3> question / <p> answer(s). Schema only
 * ever mirrors what readers can see on the page.
 */
export function extractFaqs(html: string): { question: string; answer: string }[] {
    const start = html.search(/<h2[^>]*>\s*(?:Frequently asked questions|FAQs?)\s*<\/h2>/i);
    if (start === -1) return [];
    const rest = html.slice(start).replace(/^<h2[^>]*>[\s\S]*?<\/h2>/i, '');
    const nextH2 = rest.search(/<h2[\s>]/i);
    const section = nextH2 === -1 ? rest : rest.slice(0, nextH2);
    const faqs: { question: string; answer: string }[] = [];
    const re = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3[\s>]|$)/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(section))) {
        const question = stripTags(m[1]);
        const answer = (m[2].match(/<p[^>]*>[\s\S]*?<\/p>/gi) ?? []).map(stripTags).join(' ').trim();
        if (question && answer) faqs.push({ question, answer });
    }
    return faqs;
}

/** Unique external sources linked from the article body (Article.citation). */
export function extractCitations(html: string): { url: string; name: string }[] {
    const seen = new Set<string>();
    const out: { url: string; name: string }[] = [];
    const re = /<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html))) {
        const url = decodeEntities(m[1]);
        if (/^https?:\/\/(www\.)?brynex\.in/i.test(url)) continue;
        const key = url.replace(/#.*$/, '').replace(/\/$/, '').toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ url, name: stripTags(m[2]) || url });
        if (out.length >= 25) break;
    }
    return out;
}

/** "12 min read" → "PT12M" (Article.timeRequired). */
function readTimeToDuration(readTime?: string): string | undefined {
    const m = readTime?.match(/(\d+)/);
    return m ? `PT${m[1]}M` : undefined;
}

/**
 * The full JSON-LD graph for a blog post: BlogPosting (linked to its author,
 * publisher, blog, the services it is about and the sources it cites), the
 * author's Person node, the WebPage, BreadcrumbList and, when the article has
 * a visible FAQ section, FAQPage.
 */
export function getBlogPostJsonLdGraph(post: BlogPost) {
    const author = getAuthorForCategory(post.category);
    const url = absoluteUrl(`/blog/${post.slug}`);
    const image = {
        '@type': 'ImageObject',
        url: getBlogImageUrl(post),
        width: 1200,
        height: 630,
    };
    const faqs = extractFaqs(post.content);
    const citations = extractCitations(post.content);
    const keywordList = Array.from(
        new Set([post.primaryKeyword, ...(post.keywords ?? []), ...(post.techTags ?? [])].filter((k): k is string => Boolean(k))),
    );
    const timeRequired = readTimeToDuration(post.readTime);

    const posting = {
        ...getBlogPostingJsonLd(post),
        '@id': `${url}#article`,
        url,
        image,
        inLanguage: 'en',
        articleSection: post.category,
        wordCount: countWords(post.content),
        ...(timeRequired ? { timeRequired } : {}),
        ...(keywordList.length > 0 ? { keywords: keywordList.join(', ') } : {}),
        isPartOf: { '@type': 'Blog', '@id': `${SITE_URL}/blog#blog`, name: `${SITE_NAME} Blog`, url: absoluteUrl('/blog') },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        ...(post.relatedServices && post.relatedServices.length > 0
            ? { about: post.relatedServices.map((slug) => ({ '@type': 'Service', '@id': `${SITE_URL}/services/${slug}#service`, url: absoluteUrl(`/services/${slug}`) })) }
            : {}),
        ...(post.techTags && post.techTags.length > 0 ? { mentions: post.techTags.map((name) => ({ '@type': 'Thing', name })) } : {}),
        ...(citations.length > 0 ? { citation: citations.map((c) => ({ '@type': 'CreativeWork', url: c.url, name: c.name })) } : {}),
    };

    const webPage = {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: post.seoTitle ?? post.title,
        description: post.seoDescription,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: image,
        breadcrumb: { '@id': `${url}#breadcrumb` },
        datePublished: getPostDate(post),
        dateModified: getPostModifiedDate(post),
        author: { '@id': `${SITE_URL}/authors/${author.slug}#person` },
    };

    const breadcrumb = {
        ...getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Blog', href: '/blog' },
            { name: post.title, href: `/blog/${post.slug}` },
        ]),
        '@id': `${url}#breadcrumb`,
    };

    const graph: Record<string, unknown>[] = [posting, webPage, getPersonJsonLd(author), breadcrumb];
    if (faqs.length >= 2) {
        graph.push({
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            isPartOf: { '@id': `${url}#webpage` },
            mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
        });
    }
    return graph;
}

/** Article schema for a case study — with image, dates, author, and publisher. */
export function getCaseStudyArticleJsonLd(project: CaseStudy) {
    const published = normalizeDate(project.publishedAt ?? '2026-01-01');
    return {
        '@type': 'Article',
        headline: project.title,
        description: project.summary,
        image: getCaseStudyImageUrl(project.slug),
        author: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
        },
        publisher: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            logo: logoImageObject(),
        },
        datePublished: published,
        dateModified: normalizeDate(project.updatedAt ?? project.publishedAt ?? '2026-01-01'),
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': absoluteUrl(`/case-studies/${project.slug}`),
        },
    };
}
