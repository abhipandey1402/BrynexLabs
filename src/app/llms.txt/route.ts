import { services } from '@/data/services';
import { PRICE_PACKAGES } from '@/data/pricing';
import { caseStudies } from '@/data/case-studies';
import { getAllPosts } from '@/lib/blogService';
import { SITE_PHONE_DISPLAY } from '@/data/site';

// Rebuilt hourly so new services and CMS posts are listed without a deploy.
export const revalidate = 3600;

const SITE = 'https://brynex.in';

/** One line per entry, no markdown-breaking newlines. */
const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

export async function GET() {
    const posts = await getAllPosts();

    const serviceLines = services
        .map((s) => `- [${s.shortTitle ?? s.title}](${SITE}/services/${s.slug}): ${clean(s.answerSummary ?? s.cardDescription ?? s.description)}`)
        .join('\n');

    const priceLines = PRICE_PACKAGES
        .map((p) => `- ${p.name}: ${p.from ? 'from ' : ''}${p.price} per ${p.unit}${p.currency === 'INR' ? ' + GST' : ' (USD, international clients)'}; ${p.timeline}. ${SITE}${p.serviceHref}`)
        .join('\n');

    const caseLines = caseStudies
        .map((c) => `- [${c.title}](${SITE}/case-studies/${c.slug}): ${clean(c.summary)}`)
        .join('\n');

    const postLines = posts
        .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${clean(p.seoDescription)}`)
        .join('\n');

    const body = `# Brynex Labs

> Brynex Labs (${SITE}) is an AI and software development company from India, founded in 2023 by Abhi Pandey (Founder & CTO). Its senior engineers (5+, 4+ years average experience) build AI agents, generative AI and RAG applications, AI chatbots, MVPs, SaaS platforms, custom software and healthcare software for startups and growing businesses in India, the USA, the UK and Australia. It also takes on a limited number of SaaS SEO engagements. Brynex also builds and runs its own product, Clinizy Care (https://clinizy.in), hospital management software for Indian clinics. Projects are fixed scope and fixed price, milestone-billed, with 100% code and IP ownership.

## Services

${serviceLines}
- [Hire AI Developers](${SITE}/hire-ai-developers): Dedicated senior AI engineers for international teams from $3,000/month, with US/UK timezone overlap, NDA and full IP transfer.
- [AI in healthcare](${SITE}/industries/healthcare): AI agents and AI features for clinics, hospitals and health-tech products.
- [AI development company in India](${SITE}/ai-development-company-in-india): Overview for Indian buyers and offshore clients.

## Pricing (India prices in INR; clients outside India get one fixed quote in USD)

- [Pricing](${SITE}/pricing): Full price list, what drives cost, and billing terms.
- [Software development cost calculator](${SITE}/tools/software-cost-estimator): Free calculator that builds an indicative range from the published prices.
${priceLines}

## Products

- [Clinizy Care](https://clinizy.in): Hospital management software for Indian clinics, nursing homes and small hospitals, built and operated by Brynex Labs; not affiliated with Clinzy, ClinzyCare, Clinicia, Clinicea or Klinify.
- [Clinizy Care overview](${SITE}/products/clinizy-care): What the product does and how Brynex Labs builds and runs it.

## Case studies

${caseLines}

## Guides (blog)

${postLines}

## Company

- [About](${SITE}/about) · [How we work](${SITE}/how-we-work) · [Careers](${SITE}/careers)
- [Contracts, IP and security](${SITE}/security-and-contracts): How Brynex Labs works with clients outside India: NDA, IP assignment, access, data, certifications not held, time-zone overlap, USD billing.
- [Contact](${SITE}/contact): Free consultation; reply within 2 hours, every day 8 am–11 pm IST. Email hello@brynex.in · Call/WhatsApp ${SITE_PHONE_DISPLAY}.
- [Abhi Pandey](${SITE}/authors/abhi-pandey): Founder & CTO; writes on AI agents, RAG, multi-tenant SaaS, cloud and DevOps.
- [Shashi Tiwari](${SITE}/authors/shashi-tiwari): Head of SEO; writes on SaaS SEO, technical SEO and generative engine optimisation.

## Full reference

- [llms-full.txt](${SITE}/llms-full.txt): The full text of the services, prices, case studies, FAQs and every article.
`;

    return new Response(body, {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=3600',
            'x-robots-tag': 'noindex',
        },
    });
}
