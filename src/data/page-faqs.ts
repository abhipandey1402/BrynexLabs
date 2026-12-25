/**
 * FAQs shown on the main buyer pages. One source for the visible text, the
 * FAQPage structured data and llms-full.txt, so the three always agree.
 */
export interface PageFaq {
    q: string;
    a: string;
}

export const HOME_FAQS: PageFaq[] = [
  { q: "What does Brynex Labs do?", a: "Brynex Labs is an AI and software development company in India. Our senior engineers build AI agents, generative AI and RAG applications, AI chatbots, MVPs, SaaS platforms and healthcare software for startups and growing businesses in India, the USA and the UK. We also build and run our own product, Clinizy Care, hospital management software for Indian clinics." },
  { q: "How much does it cost to build an AI agent in India?", a: "At Brynex Labs, a pilot that automates one workflow starts at ₹49,999 and goes live in 2–4 weeks. A production agent system with integrations, orchestration and monitoring starts at ₹1,49,999. Model and hosting costs are billed separately at cost. See the full price list on our pricing page." },
  { q: "How much does MVP or SaaS development cost?", a: "A production-ready MVP starts at ₹99,999 and usually takes 6–10 weeks. A multi-tenant SaaS platform with subscription billing starts at ₹2,49,999 and takes 3–5 months. Every project is fixed scope and fixed price, billed by milestone, with GST extra." },
  { q: "Do you work with clients outside India?", a: "Yes. We work with founders and companies in the USA, UK and Australia, with 3–5 hours of overlap with US or UK working hours, NDAs, USD invoicing and full IP transfer. International teams can also hire a dedicated senior AI engineer from $3,000 per month." },
  { q: "Will I own the code and intellectual property?", a: "Yes, 100%. Code is delivered into your own repositories, and all intellectual property, design assets and source code transfer to you. We sign an NDA before you share anything sensitive." },
  { q: "How quickly can you start, and how do projects run?", a: "We usually start within 48–72 hours of signing. Every project begins with a free scoping call and a written, fixed quote, then runs in short milestones, with a working demo every week." },
  { q: "Which AI models and tools do you use?", a: "We are not tied to one vendor. We use OpenAI, Anthropic Claude, Google Gemini or self-hosted open-source models such as Llama, whichever suits your accuracy, privacy and cost needs. We build with LangChain, LangGraph, LlamaIndex, pgvector, Pinecone or Qdrant, and ship evaluations and guardrails with every agent." },
  { q: "What is Clinizy Care, and how is it related to Brynex Labs?", a: "Clinizy Care is hospital management software for Indian clinics, nursing homes and small hospitals. Brynex Labs designed, built and operates it. It is our own product, so we live with our own engineering decisions every day. Product details and pricing live on clinizy.in." },
];

export const PRICING_FAQS: PageFaq[] = [
    {
        q: 'How much does it cost to build an AI agent in India?',
        a: 'An AI agent pilot at Brynex Labs starts at ₹49,999 and automates one workflow in 2–4 weeks. A production agent system with integrations, orchestration and monitoring starts at ₹1,49,999. Model and hosting costs are billed separately, at cost.',
    },
    {
        q: 'How much does MVP development cost in India?',
        a: 'A production-ready MVP starts at ₹99,999 and usually takes 6–10 weeks. A multi-tenant SaaS platform with subscription billing starts at ₹2,49,999. Your final price depends on features, integrations and platforms, and we quote it up front.',
    },
    {
        q: 'Are your prices fixed or hourly?',
        a: 'Our project prices are fixed, not hourly. Every project has a fixed scope and a fixed price, billed by milestone, so you know the full cost before work starts. After a free scoping call we send a written scope, timeline and price, usually within 48–72 hours. Hiring an engineer works differently: full-time is billed monthly, and part-time or short work by the hour.',
    },
    {
        q: 'Do prices include GST?',
        a: 'No. Our INR prices exclude GST. We add GST at 18% to every INR invoice and issue a proper GST invoice. International clients are invoiced without Indian GST. Third-party running costs, such as LLM API usage and cloud hosting, are also outside the quoted price.',
    },
    {
        q: 'Can international clients pay in USD?',
        a: 'Yes. We quote international projects as one fixed price in USD after a free scoping call, and invoice without Indian GST, billed by milestone. The rupee list on this page is our price list for India. Dedicated AI engineers for international teams start at $3,000 per month.',
    },
    {
        q: 'What is not included in the price?',
        a: 'Third-party running costs are not included: LLM API usage, cloud hosting, paid APIs and app-store fees. We estimate these during scoping. You pay the providers directly, or we pass them on at cost, so there is no hidden markup.',
    },
    {
        q: 'Who owns the code?',
        a: 'You do. Every engagement includes full transfer of the code and intellectual property, so you own 100% of what we build for you. We also sign an NDA on request before you share anything with us. The price you are quoted already includes this transfer.',
    },
];

export const HIRE_FAQS: PageFaq[] = [
    { q: 'How quickly can we onboard an AI developer?', a: 'Typically within 48–72 hours of signing. We share matched profiles first, you interview them, and the engineer you choose starts straight away. Most push a first small commit in week one and ship a first feature in week two.' },
    { q: 'How much does it cost to hire AI developers from India?', a: 'For international teams, a senior AI developer through Brynex Labs costs from $3,000 per month full-time. Part-time or short work is $25–$45 per hour, so the monthly plan costs less per hour. The rate depends on seniority and the AI depth your work needs. Indian companies usually hire us on INR fixed-scope projects instead, starting at ₹49,999 plus GST.' },
    { q: 'Do your AI developers overlap with US and UK working hours?', a: 'Yes. Every engagement includes 3–5 hours of daily overlap with US Eastern or UK working hours, plus written async updates and a single senior point of contact. For US Pacific teams, the live window is shorter and agreed up front, usually early morning Pacific time.' },
    { q: 'Who owns the code and IP?', a: 'You do, 100%. Every engagement includes an NDA and full intellectual property assignment in the contract, and code goes into your own repositories from day one. There is no licence fee and nothing for you to buy back at the end.' },
    { q: 'What if the developer is not a good fit?', a: 'Our 2-week replacement guarantee covers it. If an engineer is not working out in the first two weeks, we replace them at no cost, or you can exit the engagement. We check the fit with you at the end of week two, so any problem surfaces early.' },
    { q: 'Can we interview the developer before hiring?', a: 'Yes, always. You get matched profiles within 48 hours and interview the engineer yourself: a technical conversation, a walk through your codebase or a short pairing session. Nobody joins your team without your approval, and the engineer you approve is the one who does the work.' },
    { q: 'Should we hire a dedicated developer or start a fixed-scope project?', a: 'Hire a dedicated developer when you have an ongoing roadmap and want to set priorities every week. Choose a fixed-scope project when the deliverable is clear, such as one agent, a RAG system or a specific feature, and you want a fixed price. Many clients start with a fixed-scope pilot and move to a dedicated engineer afterwards.' },
    { q: 'How do you keep our code and data secure?', a: 'We sign your NDA and data processing terms before access. Engineers work through accounts you control, with least-privilege permissions, and access is revoked the day an engagement ends. Code and data stay in your repositories and cloud. Your data is never used to train public models, and we can work with self-hosted models where privacy demands it.' },
    { q: 'Will the developer work inside our existing team and tools?', a: 'Yes. A dedicated engineer joins your Slack or Teams, your GitHub or GitLab, your Jira or Linear, and your standups during the overlap window. They follow your code review and release process. Behind them, a senior Brynex point of contact handles quality, continuity and anything that needs escalating.' },
    { q: 'How many AI developers can we hire?', a: 'Usually one to three engineers per client. Brynex Labs is a studio of 5+ senior engineers, and we would rather say that plainly than promise a team of twenty we cannot staff. If you need a large team quickly, a bigger vendor is a better fit. If you want a few senior people who ship, we are.' },
];

export const INDIA_FAQS: PageFaq[] = [
    { q: 'Why hire an AI development company in India?', a: 'An AI development company in India gives you access to a large, experienced engineering talent pool. At Brynex Labs you work directly with senior engineers experienced in LangChain, RAG and production LLM systems, with fixed-scope pricing and full IP ownership.' },
    { q: 'How much does AI development cost in India?', a: 'At Brynex Labs, a focused AI agent pilot starts at ₹49,999, a production agent system at ₹1,49,999 and a production-ready MVP at ₹99,999. Those are our India prices, with GST extra. Projects outside India are quoted in USD after a scoping call. International clients who prefer a dedicated engineer can hire one from about $3,000 per month.' },
    { q: 'Do you work with clients in the USA, UK, and Australia?', a: 'Yes. You get 3–5 hours of daily overlap with US or UK working hours and USD invoicing, while Indian clients get GST-compliant INR invoices. Every engagement includes a contract with an NDA and full transfer of intellectual property.' },
    { q: 'Which AI technologies do you specialize in?', a: 'We specialize in production LLM systems: agent orchestration, retrieval and evaluation. We orchestrate with LangChain, LangGraph, CrewAI and LlamaIndex. We build on OpenAI GPT, Anthropic Claude and Gemini, plus self-hosted open-source models. RAG runs on Pinecone, Qdrant or pgvector, and LangSmith handles evaluation and observability.' },
    { q: 'How do we start a project with Brynex Labs?', a: 'Start by booking a free consultation. A senior engineer replies within 2 hours, every day 8 am–11 pm IST. Within 48–72 hours we run a discovery call, map your use case and ROI, and send a fixed-scope proposal. You only commit once the scope and price are clear.' },
];
