import Hero from '@/components/sections/Hero';
import ProductsBand from '@/components/sections/ProductsBand';
import Positioning from '@/components/sections/Positioning';
import Services from '@/components/sections/Services';
import Comparison from '@/components/sections/Comparison';
import HowWeWork from '@/components/sections/HowWeWork';
import Engagement from '@/components/sections/Engagement';
import FAQ, { type FAQItem } from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';
import Work from '@/components/sections/Work';
import Guides from '@/components/sections/Guides';
import { Metadata } from 'next';
import { getWebSiteJsonLd, DEFAULT_OG } from '@/lib/seo';

const HOME_TITLE = 'AI & Software Development Company in India | Brynex Labs';
const HOME_DESCRIPTION =
  'Brynex Labs builds AI agents, RAG & LLM apps, SaaS products and MVPs for startups in India, the USA & UK. Senior engineers, pilots from ₹49,999, full IP.';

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

const homeFaqs: FAQItem[] = [
  { q: "What does Brynex Labs do?", a: "Brynex Labs is an AI and software development company in India. Our senior engineers build AI agents, generative AI and RAG applications, AI chatbots, MVPs, SaaS platforms and healthcare software for startups and growing businesses in India, the USA and the UK. We also build and run our own product, Clinizy Care, hospital management software for Indian clinics." },
  { q: "How much does it cost to build an AI agent in India?", a: "At Brynex Labs, a pilot that automates one workflow starts at ₹49,999 and goes live in 2–4 weeks. A production agent system with integrations, orchestration and monitoring starts at ₹1,49,999. Model and hosting costs are billed separately at cost. See the full price list on our pricing page." },
  { q: "How much does MVP or SaaS development cost?", a: "A production-ready MVP starts at ₹99,999 and usually takes 6–10 weeks. A multi-tenant SaaS platform with subscription billing starts at ₹2,49,999 and takes 3–5 months. Every project is fixed scope and fixed price, billed by milestone, with GST extra." },
  { q: "Do you work with clients outside India?", a: "Yes. We work with founders and companies in the USA, UK and Australia, with 3–5 hours of overlap with US or UK working hours, NDAs, USD invoicing and full IP transfer. International teams can also hire a dedicated senior AI engineer from $3,000 per month." },
  { q: "Will I own the code and intellectual property?", a: "Yes, 100%. Code is delivered into your own repositories, and all intellectual property, design assets and source code transfer to you. We sign an NDA before you share anything sensitive." },
  { q: "How quickly can you start, and how do projects run?", a: "We usually start within 48–72 hours of signing. Every project begins with a free scoping call and a written, fixed quote, then runs in short milestones with a working demo each time, so you see progress weekly rather than at the end." },
  { q: "Which AI models and tools do you use?", a: "We are model-agnostic: OpenAI, Anthropic Claude, Google Gemini or self-hosted open-source models such as Llama, chosen for accuracy, privacy and cost. We build with LangChain, LangGraph, LlamaIndex, pgvector, Pinecone or Qdrant, and ship evaluations and guardrails with every agent." },
  { q: "What is Clinizy Care, and how is it related to Brynex Labs?", a: "Clinizy Care is hospital management software for Indian clinics, nursing homes and small hospitals. Brynex Labs designed, built and operates it. It is our own product, and it is why we can say we build client software to the standard we run our own business on. Product details and pricing live on clinizy.in." },
];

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
          why us, their remaining questions, deeper reading, then the ask. */}
      <Hero />
      <Work />
      <Services />
      <HowWeWork />
      <Engagement />
      <ProductsBand />
      <Comparison />
      <Positioning />
      <FAQ faqs={homeFaqs} />
      <Guides />
      <FinalCTA />
    </>
  );
}
