import { caseStudies } from '@/data/case-studies';
import { STUDIO_FACTS_TEXT } from '@/data/company';
import { HIRE_FAQS, HOME_FAQS, INDIA_FAQS, PRICING_FAQS, type PageFaq } from '@/data/page-faqs';
import { PRICE_PACKAGES } from '@/data/pricing';
import { CLINIZY } from '@/data/products';
import { services } from '@/data/services';
import { SITE_PHONE_DISPLAY } from '@/data/site';
import { getAllPosts } from '@/lib/blogService';
import { htmlToMarkdown } from '@/lib/htmlToMarkdown';
import { SITE_EMAIL, SITE_URL } from '@/lib/seo';

// Everything below the company facts comes from the data the pages render, so
// this file cannot drift from the site. Rebuilt hourly to pick up CMS posts.
export const revalidate = 3600;

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();
const bullets = (items: string[]) => items.map((i) => `- ${clean(i)}`).join('\n');
const qa = (faqs: PageFaq[]) => faqs.map((f) => `Q: ${clean(f.q)}\nA: ${clean(f.a)}`).join('\n\n');

export async function GET() {
    const posts = await getAllPosts();

    const prices = PRICE_PACKAGES.map(
        (p) =>
            `- ${p.name}: ${p.from ? 'from ' : ''}${p.price} per ${p.unit}${p.currency === 'INR' ? ' + GST (India price)' : ' (for international clients)'}. ${p.timeline}. Best for: ${clean(p.bestFor)}. Includes: ${p.includes.map(clean).join('; ')}.`,
    ).join('\n');

    const serviceText = services
        .map((s) => {
            const faqs = s.marketIN?.faqs ?? s.faqs;
            const tiers = (s.pricing?.tiers ?? []).map((t) => `${t.name}: ${t.priceLabel ? `${t.priceLabel} ` : ''}${t.priceIN ?? t.price}${t.period ?? ''}. ${t.features.join('; ')}`);
            return [
                `### ${s.shortTitle ?? s.title}`,
                `URL: ${SITE_URL}/services/${s.slug}`,
                clean(s.answerSummary ?? s.description),
                s.subServices && `What we build:\n${bullets(s.subServices.items.map((i) => `${i.title}: ${i.points.join('; ')}`))}`,
                s.process && `How it runs:\n${s.process.map((p, i) => `${i + 1}. ${p.title}: ${clean(p.description)}`).join('\n')}`,
                s.targetAudience && `Good fit:\n${bullets(s.targetAudience.for)}\n\nNot a fit:\n${bullets(s.targetAudience.notFor)}`,
                tiers.length > 0 && `Pricing (India prices in INR, GST extra; clients outside India get one fixed quote in USD):\n${bullets(tiers)}`,
                faqs.length > 0 && `Questions:\n\n${qa(faqs.map((f) => ({ q: f.question, a: f.answer })))}`,
            ]
                .filter(Boolean)
                .join('\n\n');
        })
        .join('\n\n');

    const caseText = caseStudies
        .map((c) =>
            [
                `### ${c.title}`,
                `URL: ${SITE_URL}/case-studies/${c.slug}`,
                clean(c.summary),
                `Results: ${c.results.map((r) => `${r.label}: ${r.value}${r.context ? ` (${r.context})` : ''}`).join('; ')}.`,
                ...c.sections.map((s) => `#### ${s.heading}\n\n${s.paragraphs.map(clean).join('\n\n')}${s.bullets ? `\n\n${bullets(s.bullets)}` : ''}`),
                c.testimonial && `Client quote: “${clean(c.testimonial.quote)}” ${c.testimonial.author}, ${c.testimonial.role}`,
                c.faqs && c.faqs.length > 0 && `Questions:\n\n${qa(c.faqs)}`,
            ]
                .filter(Boolean)
                .join('\n\n'),
        )
        .join('\n\n');

    const articles = posts
        .map((p) => `## ${p.title}\n\nURL: ${SITE_URL}/blog/${p.slug}\nBy ${p.author}. ${p.updatedAt ? `Updated ${p.updatedAt.slice(0, 10)}` : `Published ${p.date}`}.\n\n${htmlToMarkdown(p.content, SITE_URL)}`)
        .join('\n\n---\n\n');

    const body = `# Brynex Labs: full text

> Brynex Labs (${SITE_URL}) is an AI and software development company in India, founded in 2023 by Abhi Pandey (Founder & CTO). Senior engineers build AI agents, RAG and LLM applications, AI chatbots, MVPs, SaaS platforms and healthcare software for clients in India, the US and the UK. It also builds and runs its own product, Clinizy Care (${CLINIZY.homeUrl}), hospital management software for Indian clinics.

This file holds the text of the main pages and every article. A short index is at ${SITE_URL}/llms.txt.

## Company facts

- Name: Brynex Labs. Not related to other companies with similar names.
- Founded: 2023, India. Remote-first.
- Founder: Abhi Pandey, Founder & CTO (${SITE_URL}/authors/abhi-pandey)
- Facts: ${STUDIO_FACTS_TEXT}.
- How we charge: fixed scope and fixed price, billed by milestone. Dedicated engineers are billed monthly.
- Clients outside India: one fixed quote in USD, USD invoice without Indian GST, 3–5 hours of daily overlap with US or UK working hours, NDA and full transfer of code and IP. Details: ${SITE_URL}/security-and-contracts
- Certifications: we do not hold SOC 2 or ISO 27001.
- Contact: ${SITE_EMAIL}, call or WhatsApp ${SITE_PHONE_DISPLAY}. Reply within 2 hours, every day 8 am–11 pm IST.

## Prices

${prices}

Full price list: ${SITE_URL}/pricing. Cost calculator: ${SITE_URL}/tools/software-cost-estimator.

## Questions about Brynex Labs

${qa(HOME_FAQS)}

## Questions about pricing

${qa(PRICING_FAQS)}

## Hiring AI developers from India

URL: ${SITE_URL}/hire-ai-developers

${qa(HIRE_FAQS)}

## Choosing an AI development company in India

URL: ${SITE_URL}/ai-development-company-in-india

${qa(INDIA_FAQS)}

## Our product: Clinizy Care

URL: ${SITE_URL}/products/clinizy-care. Product site and prices: ${CLINIZY.homeUrl}

${clean(CLINIZY.summary)} It has 21 modules and 28 built-in automations, in English, Hindi and Hinglish. SayRx (AI voice prescriptions from dictation) is live as a paid add-on. Saathi, Awaz, Nazar, Buddhi and Setu are on the roadmap, not live. Not affiliated with Clinzy, ClinzyCare, Clinicia, Clinicea or Klinify.

## Services

${serviceText}

## Case studies

${caseText}

# Articles

${articles}
`;

    return new Response(body, {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=3600',
            // A copy of our own pages: readable by any tool, kept out of search results.
            'x-robots-tag': 'noindex',
        },
    });
}
