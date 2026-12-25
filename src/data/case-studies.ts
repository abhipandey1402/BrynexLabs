import type { Screenshot } from './products';
import { AI_FEATURES, CLINIZY } from './products';
import type { CaseIconKey } from '@/components/case-studies/CaseIcon';
import { platformStudy } from './case-study-platform';
import type { BlueprintDeepDive } from './blueprint-types';

/** One headline metric shown in the results grid. */
export interface CaseStudyMetric {
    label: string;
    value: string;
    /** Optional one-line context under the number (e.g. "vs. prior manual triage"). */
    context?: string;
}

/** A narrative section of the case-study body (Context, Challenge, Approach, …). */
export interface CaseStudySection {
    /** Section heading, e.g. "The Challenge". */
    heading: string;
    /** Body paragraphs, rendered in order. */
    paragraphs: string[];
    /** Optional bullet points rendered after the paragraphs. */
    bullets?: string[];
}

/** An AI agent (or AI pipeline stage) that the case study built or runs. */
export interface CaseStudyAgent {
    name: string;
    /** Devanagari name, when the agent has one (Clinizy's agents do). */
    nameHi?: string;
    /** Short role label, e.g. "Screening agent". */
    role: string;
    /** What it does, in one or two plain sentences. */
    does: string;
    /** The control that keeps it safe: human review, guardrails, deterministic checks. */
    safeguard: string;
    /** Honest availability. Omit for work that is simply delivered and live. */
    status?: 'Live' | 'Early access' | 'Roadmap';
    /** 'AI agent' is model-driven; 'Pipeline stage' is deterministic engineering around the agents. */
    kind?: 'AI agent' | 'Pipeline stage';
    icon: CaseIconKey;
}

/** One labelled fact in the answer-first "key takeaways" block. */
export interface CaseStudyTakeaway {
    label: string;
    text: string;
}

/** One layer of the architecture diagram, top (what users touch) to bottom (where it runs). */
export interface ArchitectureLayer {
    layer: string;
    caption: string;
    icon: CaseIconKey;
    items: string[];
    /** Draws the layer in the accent colour: use it for the AI layer. */
    highlight?: boolean;
    /** A layer that is planned, not built yet: drawn dashed and tagged "Next". */
    planned?: boolean;
}

/** A transferable lesson from the build, for teams planning something similar. */
export interface CaseStudyLesson {
    title: string;
    body: string;
}

export interface CaseStudyFaq {
    q: string;
    a: string;
}

/** Hero artwork scenes drawn in code (see components/case-studies/CaseArt). */
export type CaseArtId = 'hiring' | 'exam' | 'clinic' | 'suite';

/** One step of how the engagement ran. */
export interface CaseStudyStep {
    title: string;
    body: string;
}

/**
 * One product inside a multi-product case study. Anonymised on purpose:
 * `name` is a neutral working name, never the real product name.
 */
export interface CaseStudyProduct {
    id: string;
    name: string;
    slogan: string;
    icon: CaseIconKey;
    /** Who uses it day to day. */
    persona: string;
    problem: string;
    solution: string;
    agents: CaseStudyAgent[];
    capabilities: string[];
    stack: string[];
    /** Data for the product's animated scene: what goes in, which agents act, what comes out. */
    scene: ProductScene;
}

/** What a product scene's output panel looks like. */
export type ProductOutputKind = 'note' | 'records' | 'chart' | 'chat' | 'brief';

export interface ProductScene {
    inputLabel: string;
    /** Up to three input chips: a short badge and a title. */
    inputs: { badge: string; title: string }[];
    outputLabel: string;
    output: {
        kind: ProductOutputKind;
        title: string;
        /** `label` is a short tag (e.g. "S"), `value` a right-aligned figure or status. */
        rows: { label?: string; text: string; value?: string }[];
        /** A closing line shown under the rows, e.g. "Clinician reviews before anything is filed". */
        footnote?: string;
    };
}

export interface CaseStudy {
    slug: string;
    title: string;
    clientName: string;
    /** Short descriptor shown in the snapshot, e.g. "AI recruitment platform · early-stage startup". */
    industry: string;
    summary: string;
    /** Small label above the title, e.g. "Case study · AI hiring platform". */
    kicker: string;
    /** Short topical tags shown on cards and filters. */
    tags: string[];
    /** Whether we built it for a client, run it ourselves, or built a multi-product platform. */
    kind: 'client' | 'in-house' | 'platform';
    /** Hero artwork scene. */
    art: CaseArtId;
    /** Optional raster hero (e.g. a generated or photographic image). Overrides the scene when set. */
    heroImage?: string;
    /** A real product screen (demo data) rendered in a browser frame under the hero scene. */
    heroShot?: Screenshot & { address: string };
    seo: {
        title: string;
        metaDescription: string;
    };
    /** At-a-glance rows shown in the snapshot panel (label → value). */
    snapshot: { label: string; value: string }[];
    /** Long-horizon deep dive (roadmap, flow, autonomy, evals, risks) for platform blueprints. */
    blueprint?: BlueprintDeepDive;
    /** Answer-first summary: three or four labelled facts shown right under the hero. */
    takeaways?: CaseStudyTakeaway[];
    /** Layered diagram of how the system fits together. */
    architectureHeading?: string;
    architectureIntro?: string;
    architecture?: ArchitectureLayer[];
    /** Transferable lessons, shown after the story. */
    lessons?: CaseStudyLesson[];
    /** Questions a buyer would ask. Also emitted as FAQPage structured data. */
    faqs?: CaseStudyFaq[];
    /** Heading and intro for the AI agents section. */
    agentsHeading?: string;
    agentsIntro?: string;
    /** The AI agents (or AI pipeline stages) at the heart of the build. */
    agents?: CaseStudyAgent[];
    /** Products inside a multi-product platform study, each with its own use case. */
    productsHeading?: string;
    productsIntro?: string;
    products?: CaseStudyProduct[];
    /** Ordered narrative sections (Context → Challenge → Approach → Build → Technical → Impact). */
    sections: CaseStudySection[];
    /** Heading for the engagement steps. Defaults to "How we worked". */
    engagementHeading?: string;
    /** How the engagement ran, as ordered steps. */
    engagement: CaseStudyStep[];
    /** Heading for the technology list. Defaults to "Technology". */
    stackHeading?: string;
    techStack: { name: string; icon: string }[];
    results: CaseStudyMetric[];
    /** Service pages this work backs up (slugs from data/services). */
    relatedServices: string[];
    testimonial?: {
        quote: string;
        author: string;
        role: string;
    };
    /** ISO date the case study was published — powers Article datePublished. */
    publishedAt?: string;
    /** ISO date of the last meaningful revision — powers Article dateModified. */
    updatedAt?: string;
}

/** Clinizy Care's six AI agents, from the shared product data (one source of truth for statuses). */
const CLINIZY_AGENT_META: Record<string, { icon: CaseIconKey; safeguard: string }> = {
    sayrx: { icon: 'mic', safeguard: 'Nothing is saved until the doctor reviews, edits and finalizes the draft.' },
    saathi: { icon: 'message', safeguard: 'A small, bounded toolset with nothing clinical. Anything that sounds like a symptom goes to a person with the chat attached.' },
    awaz: { icon: 'phone', safeguard: 'One short script and one spoken answer. It records the reply and never tries to hold a conversation.' },
    nazar: { icon: 'radar', safeguard: 'Every figure comes from a database query. The model only ranks and explains, so it cannot invent a number.' },
    buddhi: { icon: 'pill', safeguard: 'It drafts the purchase order and the rescue plan. The pharmacist edits and approves.' },
    setu: { icon: 'search', safeguard: 'It picks from pre-approved, clinic-scoped reports and fills in the parameters. It never writes its own queries.' },
};

const clinizyAgents: CaseStudyAgent[] = AI_FEATURES.map((f) => ({
    name: f.name,
    nameHi: f.nameHi,
    role: f.title,
    does: f.detail,
    safeguard: CLINIZY_AGENT_META[f.id].safeguard,
    status: f.status,
    kind: 'AI agent' as const,
    icon: CLINIZY_AGENT_META[f.id].icon,
}));

const baseStudies: CaseStudy[] = [
    {
        slug: 'clinizy-care',
        kicker: 'Case study · In-house AI product',
        tags: ['AI agents', 'Healthcare SaaS', 'Multi-tenant', 'WhatsApp automation'],
        kind: 'in-house',
        art: 'clinic',
        takeaways: [
            { label: 'What it is', text: 'AI-powered hospital management software for India\'s clinics, nursing homes and small hospitals, built and run by Brynex Labs.' },
            { label: 'The AI', text: 'One agent is live: SayRx, which drafts prescriptions from speech, sold as an add-on. Five more are on the roadmap, for the front desk, outreach, the owner\'s brief, the pharmacy and reports.' },
            { label: 'The core', text: 'Twenty-one modules on one patient record, 28 live automations and a fail-closed multi-tenant guard.' },
            { label: 'For you', text: 'The same stack and playbook we use for clients, proven first on our own product.' },
        ],
        architectureIntro: 'One patient record sits at the centre. The agents read and propose on top of it, and everything that leaves the building goes through queues.',
        architecture: [
            { layer: 'Experience', caption: 'What clinics touch', icon: 'users', items: ['Clinic web app in the browser', 'Owner dashboard on a phone', 'English, Hindi and Hinglish', 'Public booking', 'Waiting-room display'] },
            { layer: 'AI agents', caption: 'One live, five planned', icon: 'bot', highlight: true, items: ['SayRx (live)', 'Saathi (planned)', 'Awaz (planned)', 'Nazar (planned)', 'Buddhi (planned)', 'Setu (planned)'] },
            { layer: 'Core services', caption: 'The deterministic heart', icon: 'layers', items: ['21 modules, one patient record', '28 automations', 'GST billing engine', 'Role-based access', 'Audit trail', 'Fail-closed tenant guard'] },
            { layer: 'Delivery', caption: 'Everything that leaves the building', icon: 'workflow', items: ['Queues with dead-letter handling', 'WhatsApp Business API', 'Payments', 'PDF and report workers'] },
            { layer: 'Data and cloud', caption: 'Where it runs', icon: 'database', items: ['MongoDB', 'AWS, Mumbai region', 'Encrypted in transit', 'Automated tests in CI'] },
        ],
        lessons: [
            { title: 'Let the database decide', body: 'Agents choose, draft and explain. Figures and records come from queries, so a model can never invent a number.' },
            { title: 'Fail closed, then prove it', body: 'Our first tenant guard covered reads but not every write path. We extended it, then proved isolation with tests against a real database.' },
            { title: 'Keep a person in the loop', body: 'Every agent drafts or proposes. A doctor, pharmacist or owner confirms before anything is signed, ordered or sent.' },
            { title: 'Say what is live', body: 'We label every agent Live, Early access or Roadmap on our own site. Buyers can see what they get today.' },
        ],
        faqs: [
            { q: 'Is the AI in Clinizy Care live?', a: 'SayRx, the voice-prescription agent, is live as a per-doctor add-on. Saathi, Awaz, Nazar, Buddhi and Setu are on our roadmap and not yet available. The 28 workflow automations are live today.' },
            { q: 'Who builds and runs Clinizy Care?', a: 'Brynex Labs designed it, builds it and operates it. clinizy.in is the home for the product, its features and its pricing.' },
            { q: 'Where is patient data hosted?', a: 'Clinizy Care is hosted on AWS in Mumbai, encrypted in transit, and built to be DPDP Act 2023 aligned. Compliance remains the clinic\'s responsibility as data fiduciary.' },
            { q: 'Can Brynex Labs build something like this for us?', a: 'Yes. The same team builds multi-tenant SaaS, AI agents and WhatsApp automation for clients, and healthcare is our proven vertical.' },
        ],
        agentsHeading: 'One AI agent live, five on the roadmap',
        agentsIntro:
            'SayRx drafts prescriptions from a doctor\'s speech and is live today as a paid add-on. Saathi, Awaz, Nazar, Buddhi and Setu are planned for the front desk, patient outreach, the owner\'s morning brief, the pharmacy and reports. They are not built yet, and we label them that way. Under all of this sits a rule-based core with 28 automations that already run in production.',
        agents: clinizyAgents,
        engagement: [
            { title: 'Start from the front desk', body: 'We started with the people who live in the software: owners, doctors and receptionists, and where their minutes actually go.' },
            { title: 'Build the deterministic core first', body: 'One patient record, 21 modules, correct GST and a fail-closed tenant guard. AI gets nothing to stand on until the data underneath is right.' },
            { title: 'Add AI where the minutes are', body: 'Documentation first. Each agent gets a bounded toolset, a guardrail and a human review step before it touches a patient or a rupee.' },
            { title: 'Run it ourselves', body: 'We operate Clinizy Care in production, so every agent is judged against real clinic days rather than a demo.' },
            { title: 'Ship, measure, extend', body: 'Weekly releases, thousands of automated tests as a safety net, and a roadmap that says plainly what is live and what is next.' },
        ],
        relatedServices: ['healthcare-software-development', 'whatsapp-chatbot-development', 'saas-development'],
        title: 'Building and Running Clinizy Care: An AI-Powered, Multi-Tenant Hospital SaaS for Indian Clinics',
        clientName: 'Clinizy Care (in-house product)',
        industry: 'Healthcare SaaS · Our own product',
        summary:
            'Clinizy Care is the hospital management software Brynex Labs builds and runs for India\'s clinics, nursing homes and small hospitals. We own it end to end: 21 modules on one patient record, 28 built-in automations, WhatsApp built in, SayRx AI voice prescriptions live as an add-on, and a full interface in English, Hindi and Hinglish.',
        seo: {
            title: 'Clinizy Care Case Study: Building a Hospital SaaS',
            metaDescription:
                'How Brynex Labs built and runs Clinizy Care, an AI-powered, multi-tenant hospital SaaS for Indian clinics: 21 modules, 28 automations, 3 languages.',
        },
        snapshot: [
            { label: 'Industry', value: 'Healthcare · clinics, nursing homes & small hospitals in India' },
            { label: 'Relationship', value: 'In-house product: we own, build and operate it' },
            { label: 'Scope', value: 'Product, engineering, AI, cloud, growth & SEO' },
            { label: 'Platform', value: 'Web app in the browser; owner dashboard works on a phone' },
        ],
        sections: [
            {
                heading: 'About Clinizy Care',
                paragraphs: [
                    'Clinizy Care is hospital management software for clinics, nursing homes and small hospitals across India. It covers the whole patient journey, from registration and the OPD token queue to prescriptions, pharmacy, lab, IPD, GST billing and WhatsApp follow-ups, on one shared patient record.',
                    'Unlike our other case studies, there is no client here. Clinizy Care is Brynex Labs\' own product. We designed it, built it, and run it in production, and it is where every service we sell to clients gets tested first.',
                ],
            },
            {
                heading: 'The challenge',
                paragraphs: [
                    'Most small clinics in India still run on paper registers, handwritten prescriptions and a pharmacy counter that bills separately. The software on the market was largely built for big hospitals or for other countries: priced out of reach, English-only, and unaware of GST or the way an Indian front desk actually works.',
                    'Building for this market meant hard constraints at once: a price a single-doctor clinic can start at (plans begin at ₹1,499 a month, excluding GST), an interface the front desk can use in Hindi or Hinglish, correct GST on every bill, and the reliability of one shared system that every clinic on it depends on at the same moment.',
                ],
            },
            {
                heading: 'Our approach',
                paragraphs: [
                    'We treated Clinizy Care as a business that has to pay its own way. That shaped every architectural choice: one multi-tenant platform instead of an install per clinic, lean infrastructure in the AWS Mumbai region, and automation doing the repetitive work so a small clinic team never has to.',
                    'We also built it AI-native. Coding agents draft and senior engineers design, review and own every change, behind thousands of automated tests. It is the same way we build for clients, proven first on our own product.',
                ],
            },
            {
                heading: 'What we built',
                paragraphs: ['A complete, production hospital management platform across 21 modules, plus the automation, messaging and AI around it.'],
                bullets: [
                    'Front desk & OPD: patient registration, appointments and walk-ins in one live token queue, streamed to reception, the consulting room and a waiting-room display that shows initials only.',
                    'Clinical: digital prescriptions, patient records, lab orders and reports, and IPD with wards, beds, admissions, vitals and nursing medication charts.',
                    'Pharmacy & inventory: batch- and expiry-aware stock with purchase orders, supplier management and near-expiry alerts.',
                    'GST billing: CGST/SGST or IGST by place of supply, exempt consultations, MRP-inclusive pharmacy pricing, day-close reconciliation, UPI QR on invoices and a Tally export.',
                    'Autopilot: 28 built-in automations, from follow-up recalls and refill reminders to critical-result escalation and discharge workflows, with per-clinic controls.',
                    'WhatsApp: direct Meta Cloud API integration with approved English and Hindi templates, queued delivery, signed webhooks, quiet hours, opt-outs and quotas.',
                    'AI agents: six in total. SayRx (voice prescriptions from dictation) is live as an add-on. Saathi (a WhatsApp front desk), Awaz (reminder calls), Nazar (the 8 am owner brief), Buddhi (pharmacy forecasting) and Setu (ask your clinic in Hindi) are on the roadmap.',
                    'Growth engine: clinizy.in itself, with module, comparison and automation pages, a plain-language blog for clinic owners, and llms.txt for AI search.',
                ],
            },
            {
                heading: 'The engineering decisions behind it',
                paragraphs: [
                    'Shared-collection multi-tenancy with a fail-closed guard: every clinic lives in the same database, and a tenant filter is injected into every query, count, aggregate and write. With no tenant in context, queries return nothing. An integration suite against a real database proves one clinic can never read another\'s data.',
                    'Queues between the product and the outside world: WhatsApp, email, PDF and report jobs run through AWS queues with dead-letter queues and an idempotent worker, so a slow third party never slows down the front desk.',
                    'Money as integers, time in IST: amounts are stored in paise end to end, and financial years, day-close and bill numbering are computed explicitly in Indian Standard Time, which removes a whole class of rounding and midnight bugs.',
                    'Three languages with a hard gate: English, Hindi and a separately written Hinglish locale, with a translation-parity test that fails the build if any screen is missing a string.',
                    'Access control built in: seven staff roles with one permission matrix shared by API and interface, two-factor sign-in and an audit trail of every change, built to be DPDP Act 2023 aligned.',
                ],
            },
            {
                heading: 'The result',
                paragraphs: [
                    'Clinizy Care is live at clinizy.in: 21 modules, 28 automations and a three-language interface, sold on public pricing with a 30-day free trial. For Brynex Labs it is also a working proof of everything we sell: multi-tenant SaaS engineering, AI agents with guardrails, workflow automation and SEO, all running in our own production.',
                    'That is the practical difference for clients. When we recommend an architecture, an AI pattern or an SEO plan, we are not guessing. We have already shipped it for ourselves, and we live with the results every day.',
                ],
            },
        ],
        techStack: [
            { name: 'React', icon: 'React' },
            { name: 'Vite', icon: 'Vite' },
            { name: 'Tailwind CSS', icon: 'TW' },
            { name: 'Node.js', icon: 'Node' },
            { name: 'Express', icon: 'Ex' },
            { name: 'MongoDB', icon: 'Mongo' },
            { name: 'Mongoose', icon: 'Mgs' },
            { name: 'Zod', icon: 'Zod' },
            { name: 'i18next', icon: 'i18n' },
            { name: 'AWS (EC2, S3, SQS, SES)', icon: 'AWS' },
            { name: 'Meta WhatsApp Cloud API', icon: 'WA' },
            { name: 'Cashfree', icon: 'Pay' },
            { name: 'Jest & Vitest', icon: 'Test' },
            { name: 'GitHub Actions', icon: 'CI' },
            { name: 'Sentry', icon: 'Obs' },
        ],
        results: [
            { label: 'Modules', value: '21', context: 'on one shared patient record' },
            { label: 'Built-in automations', value: '28', context: 'running on their own, 24/7' },
            { label: 'AI agent live', value: '1', context: 'SayRx, a paid add-on; five more are on the roadmap' },
            { label: 'Interface languages', value: '3', context: 'English, Hindi & Hinglish' },
        ],
        ...(CLINIZY.screenshots.dashboard
            ? { heroShot: { ...CLINIZY.screenshots.dashboard, address: 'clinizy.in/dashboard' } }
            : {}),
        publishedAt: '2026-09-30',
        updatedAt: '2026-10-04',
    },
    {
        slug: 'regortalent-ai-recruitment-platform',
        kicker: 'Case study · AI hiring platform',
        tags: ['AI agents', 'HR tech', 'SaaS', 'Cloud'],
        kind: 'client',
        art: 'hiring',
        takeaways: [
            { label: 'What it is', text: 'An AI interviewing and applicant-tracking platform, built end to end by Brynex Labs for an early-stage startup.' },
            { label: 'The AI', text: 'Three agents screen resumes, match candidates to roles on meaning and run structured first-round interviews. Recruiters review the evidence and make every decision.' },
            { label: 'The result', text: '5× faster candidate screening, 70% lower support costs and about 20% fewer post-deployment issues.' },
            { label: 'For you', text: 'One team owned the front end, backend, AI and cloud, so the product moved as one.' },
        ],
        architectureIntro: 'Recruiter and candidate apps on top, three AI agents in the middle, and a cloud built so hiring never stops.',
        architecture: [
            { layer: 'Experience', caption: 'What recruiters and candidates touch', icon: 'users', items: ['Recruiter web app', 'Candidate web app', 'Pipeline and kanban views', 'React, Redux, Tailwind'] },
            { layer: 'AI agents', caption: 'Screen, match, interview', icon: 'bot', highlight: true, items: ['Screening agent', 'Matching agent', 'Interview agent', 'Guardrails and evals'] },
            { layer: 'Services', caption: 'The product behind the screens', icon: 'layers', items: ['Backend services and APIs', 'One API layer for auth and errors', 'Interview scheduling', 'Recruiter workflows'] },
            { layer: 'Data', caption: 'Records and meaning', icon: 'database', items: ['PostgreSQL', 'pgvector embeddings'] },
            { layer: 'Cloud and support', caption: 'Always-on hiring', icon: 'workflow', items: ['Containers, autoscaled on AWS', 'CI/CD and observability', 'Atlassian-integrated support'] },
        ],
        lessons: [
            { title: 'Keep a human in the loop', body: 'Every agent output shows its evidence and a recruiter decides. In hiring, that is not optional.' },
            { title: 'Match on meaning', body: 'Embeddings in a vector store reason about genuine fit and keep every ranking explainable.' },
            { title: 'Centralise the plumbing', body: 'One API layer with shared interceptors for auth and errors is a big part of why post-deployment issues dropped about 20%.' },
            { title: 'Reuse components to cut debt', body: 'A shared component system cut the front-end codebase roughly 25% and made weekly releases safer.' },
        ],
        faqs: [
            { q: 'Does the AI make hiring decisions?', a: 'No. The agents screen, match and interview, and surface the evidence behind every call. Recruiters review that evidence and make every decision.' },
            { q: 'What AI technology does it use?', a: 'Large language models from OpenAI and Anthropic, LangChain-based agents, and embeddings in PostgreSQL with pgvector for semantic matching.' },
            { q: 'What did Brynex Labs own?', a: 'We were the end-to-end engineering partner: the recruiter and candidate apps, the backend and APIs, the AI agents, the cloud and the support tooling.' },
            { q: 'Can you build an AI product like this for us?', a: 'Yes. We build AI agents, SaaS platforms and the cloud they run on, as a single senior team.' },
        ],
        agentsHeading: 'Three AI agents that run the first mile of hiring',
        agentsIntro:
            'RegorTalent puts AI where recruiters lose the most time: reading applications, judging fit and running first-round interviews. Each agent returns the evidence behind its call, and a recruiter makes every decision.',
        agents: [
            { name: 'Screening agent', role: 'Resume screening', does: 'Parses each resume and reads it against the role, so a recruiter starts from a clean, structured view of every applicant.', safeguard: 'It surfaces the evidence behind every call and never decides on its own.', kind: 'AI agent', icon: 'file-search' },
            { name: 'Matching agent', role: 'Semantic matching', does: 'Matches candidates to roles on meaning, using embeddings in a vector store, so shortlists reflect what a person has done, whichever words they used.', safeguard: 'Every ranking can be explained and shows its evidence.', kind: 'AI agent', icon: 'network' },
            { name: 'Interview agent', role: 'First-round interviews', does: 'Runs structured first-round interviews, adapts follow-up questions to the role and returns scored, evidence-backed evaluations.', safeguard: 'Evaluation and guardrails wrap the agent, and recruiters review every scorecard.', kind: 'AI agent', icon: 'message' },
            { name: 'Guardrails & evals', role: 'Reliability layer', does: 'Evaluation and guardrails around the agents keep their behaviour consistent and defensible, which hiring demands.', safeguard: 'Human-in-the-loop by design from day one.', kind: 'Pipeline stage', icon: 'shield' },
        ],
        engagement: [
            { title: 'Embed with the founder', body: 'We joined the RegorTalent team as its engineering partner and worked in short cycles with feedback from recruiters.' },
            { title: 'Ship the ATS core', body: 'Job management, candidate tracking, the pipeline view and scheduling came first, so there was a real product for the AI to work inside.' },
            { title: 'Add the agents, human in the loop', body: 'Screening, matching and interviewing arrived with evaluation and guardrails, and every output stayed recruiter-reviewed.' },
            { title: 'Build the cloud for always-on hiring', body: 'A containerised, autoscaled deployment with CI/CD and observability kept weekly releases routine.' },
            { title: 'Wire support into engineering', body: 'An Atlassian-integrated support system turned ad-hoc requests into a tracked pipeline that feeds the roadmap.' },
        ],
        relatedServices: ['ai-agents-automation', 'saas-development', 'ai-integration-services'],
        title: 'Building an AI Interviewing & ATS Platform End to End for RegorTalent',
        clientName: 'RegorTalent',
        industry: 'AI interviewing & applicant tracking (HR tech) · Startup',
        summary:
            'RegorTalent is an AI-powered interviewing and ATS platform. Brynex Labs built it end to end: the recruiter and candidate apps, the backend and APIs, the AI agents that screen, match and interview candidates, and the cloud it runs on. We also built a support system that cut resolution time by 30% and support costs by 70%.',
        seo: {
            title: 'RegorTalent Case Study: AI Interviewing & ATS',
            metaDescription:
                'How Brynex Labs built RegorTalent end to end: an AI interviewing and ATS platform spanning frontend, backend, AI agents and cloud.',
        },
        snapshot: [
            { label: 'Industry', value: 'AI interviewing & ATS (HR tech)' },
            { label: 'Stage', value: 'Early-stage startup' },
            { label: 'Scope', value: 'The whole product: web apps, APIs, AI agents, cloud and support' },
            { label: 'Working model', value: 'Embedded full-stack team, weekly releases' },
        ],
        sections: [
            {
                heading: 'About RegorTalent',
                paragraphs: [
                    'RegorTalent is an AI interviewing and applicant-tracking platform. Hiring teams use it to source and track candidates, match them to roles and run first-round interviews, all in one place. Before that, the same work was spread over job boards, spreadsheets and separate tools.',
                    'Brynex Labs was the only engineering partner. We built the recruiter and candidate apps, the backend and APIs, the AI agents, the cloud setup and the support tooling around it.',
                ],
            },
            {
                heading: 'The challenge',
                paragraphs: [
                    'A single role can draw hundreds of applications, and many are written to pass keyword filters. Recruiters cannot read and interview them all, so the process slows down. Good candidates lose interest while they wait, and weak ones get through on the right keywords.',
                    'RegorTalent needed to track candidates, rank them on real fit and run consistent first-round interviews, and still be fast and fair enough for hiring teams to trust. The front end, backend, AI and infrastructure all affect that, so one team had to own them together.',
                ],
            },
            {
                heading: 'Our approach',
                paragraphs: [
                    'We worked as part of the RegorTalent team, from the recruiter\'s screen down to the cloud. We shipped every week and used recruiter feedback to decide what came next.',
                    'AI in hiring raises real questions of fairness and compliance. So from day one, the AI does the reading, matching and first interview and shows its evidence, and a recruiter makes the decision.',
                ],
            },
            {
                heading: 'What we built',
                paragraphs: ['The whole platform, in seven parts.'],
                bullets: [
                    'Applicant tracking: jobs, candidate sourcing, a pipeline board, interview scheduling and recruiter workflows, so every applicant can be followed from application to offer.',
                    'AI screening and matching: the system reads each resume and compares it with the role by meaning. Every match is ranked and shows the evidence behind it.',
                    'AI first interviews: an agent asks structured questions, adapts its follow-ups to the role and returns a scored evaluation for a recruiter to review.',
                    'Web apps: recruiter and candidate apps in React, Redux and Tailwind that stay quick with thousands of records on screen.',
                    'Backend and APIs: the services, data model and integrations, with one shared API layer that handles sign-in and errors the same way everywhere.',
                    'Cloud and releases: containers that scale with load, automated releases and monitoring, so the team could ship often without fear.',
                    'Support tooling: an Atlassian-based system that turned scattered requests into a tracked queue and fed the roadmap.',
                ],
            },
            {
                heading: 'The engineering decisions behind it',
                paragraphs: [
                    'A person decides. Screening, matching and interview scoring use AI, and every output comes with evidence for a recruiter to check. We built evaluation and guardrails around the agents so they behave the same way for every candidate.',
                    'Matching by meaning. Candidates and roles are compared with embeddings in a vector store. Keyword rules are easy to game; this looks at what a person has done, and every ranking can be explained.',
                    'Shared state and one API layer. Recruiters work in long candidate lists all day, so we put shared state in Redux and tuned how the screens render. A single layer handles sign-in and errors, which is a big part of why issues after release fell by about 20%.',
                    'Reusable components. A shared component system cut the front-end code by about 25%. Less code meant fewer regressions for a team shipping every week.',
                    'Cloud that scales with hiring. Containers scale up when hiring gets busy, and automated releases and monitoring made weekly updates routine.',
                    'Support connected to engineering. The Atlassian system cut resolution time by 30% and support costs by 70%, and gave the team a clear view of what to fix next.',
                ],
            },
            {
                heading: 'The result',
                paragraphs: [
                    'RegorTalent went from an idea to a full hiring platform in production. AI does the first screening and interviews, and recruiters decide with the evidence in front of them.',
                    'Because one team owned every layer, screening got faster, first interviews became consistent and fewer bugs reached production.',
                ],
            },
        ],
        techStack: [
            { name: 'React', icon: 'React' },
            { name: 'Redux', icon: 'Redux' },
            { name: 'Tailwind CSS', icon: 'TW' },
            { name: 'TypeScript', icon: 'TS' },
            { name: 'Node.js', icon: 'Node' },
            { name: 'Python', icon: 'Py' },
            { name: 'FastAPI', icon: 'API' },
            { name: 'PostgreSQL', icon: 'PG' },
            { name: 'pgvector', icon: 'pgv' },
            { name: 'LangChain', icon: 'LC' },
            { name: 'OpenAI / Claude', icon: 'LLM' },
            { name: 'AWS', icon: 'AWS' },
            { name: 'Docker', icon: 'Docker' },
            { name: 'Atlassian API', icon: 'Atl' },
        ],
        results: [
            { label: 'Faster candidate screening', value: '5×', context: 'AI screening & matching vs. manual' },
            { label: 'First-round interviews', value: 'AI-led', context: 'auto-scored, human-in-the-loop' },
            { label: 'Lower support costs', value: '70%', context: 'Atlassian-integrated support' },
            { label: 'Less front-end code', value: '25%', context: 'reusable component system' },
            { label: 'Faster support resolution', value: '30%', context: 'Atlassian-integrated support' },
            { label: 'Fewer post-deployment issues', value: '~20%', context: 'centralised API & error handling' },
        ],
        testimonial: {
            quote:
                'Brynex built RegorTalent end to end — the recruiter product, the APIs behind it, the AI that screens and interviews candidates, and the cloud it all runs on. They shipped like an in-house team, and the platform only got faster and more reliable. For an early-stage company, having one partner own the full stack was the difference.',
            author: 'Chirag Saini',
            role: 'Founder, RegorTalent',
        },
        publishedAt: '2026-02-18',
        updatedAt: '2026-10-04',
    },
    {
        slug: 'exampapers-ai-exam-prep-platform',
        kicker: 'Case study · AI exam-prep platform',
        tags: ['AI agents', 'EdTech', 'Generative AI', 'Scale'],
        kind: 'client',
        art: 'exam',
        takeaways: [
            { label: 'What it is', text: 'An end-to-end AI exam-prep platform that generates full mock exams from source material and gives learners instant, topic-level feedback.' },
            { label: 'The AI', text: 'A question-generation agent produces exam-style items, a validation stage keeps them trustworthy, and learners get instant scoring with topic feedback.' },
            { label: 'The result', text: '10× faster mock creation, thousands of questions per source document and 99.9% uptime at exam-season peak.' },
            { label: 'For you', text: 'Built for demand spikes: traffic concentrates in the days before an exam, so the system was designed for its busiest day.' },
        ],
        architectureIntro: 'Source material goes in, a validated mock exam comes out, and the whole thing is built to hold up the night before an exam.',
        architecture: [
            { layer: 'Experience', caption: 'What learners touch', icon: 'graduation', items: ['Full mock exams', 'Instant scoring', 'Topic-level feedback', 'React'] },
            { layer: 'AI pipeline', caption: 'Generate, validate, assemble', icon: 'bot', highlight: true, items: ['Question-generation agent', 'Quality validation', 'Mock assembly', 'Feedback engine'] },
            { layer: 'Services', caption: 'The product behind the screens', icon: 'layers', items: ['FastAPI services', 'Scoring and feedback'] },
            { layer: 'Data', caption: 'Records and speed', icon: 'database', items: ['PostgreSQL', 'Redis'] },
            { layer: 'Cloud', caption: 'Built for peaks', icon: 'workflow', items: ['AWS', 'Designed for exam-season load', 'Graceful degradation'] },
        ],
        lessons: [
            { title: 'Quality over volume', body: 'Generating many questions is easy. Generating questions worth practising on is the hard part, so validation is a stage of its own.' },
            { title: 'Design for the spike', body: 'Exam-prep traffic is defined by its peaks. Build for them, and degrade gracefully instead of failing.' },
            { title: 'Feedback beats a score', body: 'A bare number tells a learner nothing. Topic-level feedback tells them what to fix next.' },
            { title: 'Treat trust as a requirement', body: 'In assessment, a wrong or ambiguous question is worse than none. Plan for quality checks from the first day.' },
        ],
        faqs: [
            { q: 'How are AI-generated questions kept trustworthy?', a: 'A validation stage checks generated items so they stay consistent. In assessment a wrong or ambiguous question is worse than none, so quality was a requirement from the start.' },
            { q: 'What happens at exam-season peaks?', a: 'The system was designed for its busiest day. It stays responsive when everyone arrives at once, and slows down gracefully if it has to. It ran at 99.9% uptime at exam-season peak.' },
            { q: 'What technology does it use?', a: 'Large language models from OpenAI behind a Python and FastAPI backend, with PostgreSQL and Redis, running on AWS.' },
            { q: 'Can you build an AI product like this for us?', a: 'Yes. We build end-to-end AI platforms, from the model pipeline to the learner experience and the cloud underneath.' },
        ],
        agentsHeading: 'An AI pipeline that turns source material into a mock exam',
        agentsIntro:
            'ExamPapers replaces hand-authored practice papers with a pipeline: AI generates exam-style questions from source material, validation keeps them trustworthy, and learners get instant, topic-level feedback.',
        agents: [
            { name: 'Question-generation agent', role: 'Generation', does: 'Turns source material into exam-style questions, so a full mock can be assembled without hand-authoring every item.', safeguard: 'Output is validated before it reaches a learner. A wrong or ambiguous question is worse than none.', kind: 'AI agent', icon: 'sparkles' },
            { name: 'Quality validation', role: 'Consistency', does: 'Checks generated items so they stay consistent and trustworthy across a whole paper.', safeguard: 'Built as its own stage, so nothing skips it.', kind: 'Pipeline stage', icon: 'shield' },
            { name: 'Mock assembly', role: 'Paper builder', does: 'Assembles complete, exam-ready mocks, so a paper that took days now takes minutes.', safeguard: 'Learners get fresh, varied practice instead of one shared static set.', kind: 'Pipeline stage', icon: 'layers' },
            { name: 'Feedback engine', role: 'Scoring', does: 'Scores every attempt instantly and shows topic-level feedback, so learners see what to fix next.', safeguard: 'Designed to stay responsive and degrade gracefully at exam-season peaks.', kind: 'Pipeline stage', icon: 'chart' },
        ],
        engagement: [
            { title: 'Treat it as one system', body: 'AI generation, mock assembly, the learner experience and the operational backbone were designed together from the start.' },
            { title: 'Make quality a requirement', body: 'Because AI-generated assessment content has to be trustworthy, validation and consistency were requirements from the start.' },
            { title: 'Build the generation pipeline', body: 'Source material in, exam-style questions out, with a full mock assembled from them.' },
            { title: 'Design for the exam-eve spike', body: 'Demand concentrates in the days before an exam, so the system was designed for peaks and slows down gracefully if it has to.' },
            { title: 'Ship the learner experience', body: 'Complete mock exams with instant scoring and topic-level feedback, so learners always know what to work on next.' },
        ],
        relatedServices: ['generative-ai-development', 'mvp-development', 'saas-development'],
        title: 'Building an End-to-End AI Exam-Prep Platform for ExamPapers',
        clientName: 'ExamPapers',
        industry: 'EdTech · AI exam prep & mock tests',
        summary:
            'ExamPapers set out to replace slow, manual test creation with AI. Brynex Labs helped build an end-to-end platform that generates full mock exams from source material and gives learners instant feedback by topic. It is designed to hold up when demand spikes at exam time.',
        seo: {
            title: 'ExamPapers Case Study: AI Exam-Prep Platform',
            metaDescription:
                'How Brynex Labs built ExamPapers, an end-to-end AI platform that generates full mock exams with instant, topic-level feedback.',
        },
        snapshot: [
            { label: 'Industry', value: 'EdTech · exam preparation' },
            { label: 'Scope', value: 'End-to-end product engineering' },
            { label: 'Core system', value: 'AI question generation + learner experience' },
            { label: 'Design priority', value: 'Reliability under exam-season load' },
        ],
        sections: [
            {
                heading: 'About ExamPapers',
                paragraphs: [
                    'ExamPapers is an AI exam-preparation platform. It takes source material, turns it into realistic mock tests and practice papers, then scores each attempt and explains it. The aim was to produce good practice papers in volumes no team could write by hand.',
                ],
            },
            {
                heading: 'The challenge',
                paragraphs: [
                    'Writing good mock papers by hand is slow, and it is hard to keep them varied, so learners often practise on the same set. A bare score does not help much either. What a learner needs is to know what to work on next.',
                    'Then there is traffic. Most people practise in the last few days before an exam, which is exactly when the platform cannot be slow or go down. We had to design for that from the start.',
                ],
            },
            {
                heading: 'Our approach',
                paragraphs: [
                    'We treated question generation, mock assembly, the learner\'s screens and the operations behind them as one product. Each part had to work well alone and hold up with the others.',
                    'Learners have to be able to trust the questions, so quality checks were part of the design from the beginning.',
                ],
            },
            {
                heading: 'What we built',
                paragraphs: ['Source material goes in, and a complete mock exam with scoring and feedback comes out.'],
                bullets: [
                    'A question-generation pipeline that writes exam-style questions from source material, so nobody has to write every item by hand.',
                    'Mock exams with instant scoring and feedback by topic, so learners can see where to focus.',
                    'A system built for exam-season traffic, when usage jumps and downtime in the middle of a test is unacceptable.',
                ],
            },
            {
                heading: 'The engineering decisions behind it',
                paragraphs: [
                    'Good questions over many questions. Producing a lot of questions is easy. Producing ones worth practising on is hard. A wrong or ambiguous question is worse than none, so every generated item can be checked before a learner sees it.',
                    'Designed for the busiest day. Exam traffic comes in spikes, so the system stays responsive when everyone arrives at once. If something does give, it slows down gracefully and keeps running.',
                ],
            },
            {
                heading: 'The result',
                paragraphs: [
                    'A full mock that took days to write by hand now takes minutes. Learners get fresh, varied papers, with feedback on each topic as soon as they finish.',
                    'The content grows with demand, and the platform holds up when it matters most: the night before the exam.',
                ],
            },
        ],
        techStack: [
            { name: 'React', icon: 'React' },
            { name: 'Python', icon: 'Py' },
            { name: 'FastAPI', icon: 'API' },
            { name: 'LLMs / OpenAI', icon: 'GPT' },
            { name: 'PostgreSQL', icon: 'PG' },
            { name: 'Redis', icon: 'Rd' },
            { name: 'AWS', icon: 'AWS' },
        ],
        results: [
            { label: 'Faster mock creation', value: '10×', context: 'AI pipeline vs. manual authoring' },
            { label: 'Questions per source doc', value: '1,000s', context: 'auto-generated from material' },
            { label: 'Scoring & topic feedback', value: 'Instant', context: 'after every attempt' },
            { label: 'Uptime at exam-season peak', value: '99.9%', context: 'built for demand spikes' },
        ],
        testimonial: {
            quote:
                'They built us a platform that generates full, exam-ready mocks end to end — what used to take our team days now takes minutes, and it holds up when traffic spikes right before exams. Brynex understood both the AI and the product we were building.',
            author: 'Ghanshyam Agarwal',
            role: 'Founder, ExamPapers',
        },
        publishedAt: '2026-03-25',
        updatedAt: '2026-10-04',
    },
];

/** Display order: our own product first, then the healthcare platform study, then client builds. */
export const caseStudies: CaseStudy[] = [baseStudies[0], platformStudy, ...baseStudies.slice(1)];
