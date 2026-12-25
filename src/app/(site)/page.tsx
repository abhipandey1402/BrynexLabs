import { HOME_FAQS } from '@/data/page-faqs';
import Hero from '@/components/sections/Hero';
import ProductsBand from '@/components/sections/ProductsBand';
import Services from '@/components/sections/Services';
import Comparison from '@/components/sections/Comparison';
import HowWeWork from '@/components/sections/HowWeWork';
import Engagement from '@/components/sections/Engagement';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';
import Work from '@/components/sections/Work';
import Guides from '@/components/sections/Guides';
import { Metadata } from 'next';
import { getWebSiteJsonLd, DEFAULT_OG } from '@/lib/seo';

const HOME_TITLE = 'AI & Software Development Company | Brynex Labs, India';
const HOME_DESCRIPTION =
  'Brynex Labs builds AI agents, RAG and LLM apps, SaaS products and MVPs for teams in India, the US and UK. Senior engineers, fixed quotes, full IP ownership.';

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
        ...DEFAULT_OG,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

const homeFaqs = HOME_FAQS;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    getWebSiteJsonLd(),
    {
      "@type": "FAQPage",
      "@id": "https://brynex.in/#faq",
      "mainEntity": homeFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": { "@type": "Answer", "text": faq.a }
      }))
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The story a buyer follows: what we do, proof it works, what we build,
          how a project runs, what it costs, the product we run ourselves,
          how we compare, their remaining questions, deeper reading, then the ask. */}
      <Hero />
      <Work />
      <Services />
      <HowWeWork />
      <Engagement />
      <ProductsBand />
      <Comparison />
      <FAQ faqs={homeFaqs} />
      <Guides />
      <FinalCTA />
    </>
  );
}
