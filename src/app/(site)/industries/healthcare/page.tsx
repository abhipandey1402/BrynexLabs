import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClinizyLogo from '@/components/ClinizyLogo';
import AIFeatureShowcase from '@/components/AIFeatureShowcase';
import StartProjectButton from '@/components/StartProjectButton';
import { BrowserFrame } from '@/components/DeviceFrame';
import { CLINIZY } from '@/data/products';
import { platformStudy } from '@/data/case-study-platform';
import { absoluteUrl, getBreadcrumbJsonLd, getWebPageJsonLd, DEFAULT_OG } from '@/lib/seo';

/*
 * This page owns "AI in healthcare / healthcare AI development".
 * "Healthcare software development company" belongs to
 * /services/healthcare-software-development, so this page carries no Service
 * node and does not pitch general HMS builds.
 *
 * Integrity: every item is labelled Live or Roadmap. Live = running today in
 * Clinizy Care (SayRx) or in the anonymised healthcare AI platform. Never move
 * an item to Live without checking src/data/products.ts and
 * src/data/case-study-platform.ts. ABDM is not live. No customer counts.
 */

const PATH = '/industries/healthcare';
const CASE_STUDY = '/case-studies/healthcare-ai-platform-agent-roadmap';
const TITLE = 'AI in Healthcare: Healthcare AI Development | Brynex Labs';
const DESCRIPTION =
    'AI in healthcare from a team that has shipped it: SayRx voice prescriptions and a five-product healthcare AI platform, with Live and Roadmap labelled.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
        ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: PATH, type: 'website' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

// Scope facts come from the case study data, so this page cannot drift from it.
const platformProducts = platformStudy.products ?? [];
const platformAgents = platformProducts.flatMap((p) => p.agents).filter((a) => a.kind === 'AI agent');
const liveAgents = platformAgents.filter((a) => a.status === 'Live').length;
const roadmapAgents = platformAgents.filter((a) => a.status === 'Roadmap').length;

type Status = 'Live' | 'Roadmap';

const shipped: { title: string; status: Status; where: string; body: string }[] = [
    {
        title: 'Voice prescriptions (SayRx)',
        status: 'Live',
        where: 'Clinizy Care add-on',
        body: 'A doctor dictates the visit in Hindi, English or Hinglish. SayRx drafts the diagnosis, medicines, tests, advice and follow-up. The doctor reviews and edits the draft before anything is saved.',
    },
    {
        title: 'Clinical note drafting agents',
        status: 'Live',
        where: 'Healthcare AI platform',
        body: `${liveAgents} LLM agents in one documentation product. A guardrail checks that the input is clinical. A drafting agent writes only what the transcript contains. A code-check agent looks up diagnosis, drug and lab codes, and a template builder creates note formats.`,
    },
    {
        title: 'Dictation with speaker labels',
        status: 'Live',
        where: 'Healthcare AI platform',
        body: 'A desktop app records the visit, transcribes it in chunks with speaker labels and pastes clean text into whichever application is open. It runs on speech models and rule-based clean-up, with no LLM agent involved.',
    },
    {
        title: 'Engines where AI was the wrong tool',
        status: 'Live',
        where: 'Healthcare AI platform',
        body: 'Referral triage, patient texting and payer-rate benchmarking run on deterministic engines. The same input always gives the same result, which is what those jobs need. Choosing that was part of the AI work.',
    },
    {
        title: `${roadmapAgents} more agents on the platform`,
        status: 'Roadmap',
        where: 'Healthcare AI platform',
        body: 'Note structuring, referral intake, follow-up chasing and free-text reply handling are among them. They are sequenced over 24 months, starting where the output is easiest to check. None is live yet.',
    },
    {
        title: 'Five more AI features in Clinizy Care',
        status: 'Roadmap',
        where: 'Clinizy Care',
        body: 'A WhatsApp front desk, reminder calls, a morning owner brief, pharmacy forecasting and plain-language reports. They are planned and not yet built, and they stay labelled Roadmap until they ship.',
    },
];

const builds = [
    { title: 'Clinical documentation assistants', body: 'Notes and prescriptions drafted from dictation or a transcript, in your own templates. Missing details stay visibly blank, and the clinician signs.' },
    { title: 'Voice dictation for Indian clinics', body: 'Hindi, English and Hinglish speech turned into structured drafts. We test on recordings from your own doctors before we promise an accuracy figure.' },
    { title: 'WhatsApp front-desk agents', body: 'Booking, rescheduling, queue position and report delivery on the clinic’s own number. Anything clinical is handed to a person.' },
    { title: 'Document and referral intake', body: 'Referral letters, lab reports and insurance forms read into structured fields. Each field is shown beside the exact text it came from, for staff to confirm.' },
    { title: 'Owner and operations analytics', body: 'Plain-language questions answered from approved, clinic-scoped reports. Every figure comes from a database query; the AI only chooses and explains.' },
    { title: 'AI inside your existing HMS or EMR', body: 'One AI feature added to the system you already run, through its API, keeping your current roles and audit trail.' },
];

const safeguards = [
    { title: 'A clinician decides', body: 'AI drafts and proposes. A doctor, pharmacist or coordinator confirms before anything is signed, filed or sent to a patient.' },
    { title: 'Facts come from lookups', body: 'Codes, prices, stock and results come from reference services and your database. The model words them; it does not recall them.' },
    { title: 'The source is quoted', body: 'Where an agent extracts or summarises, it shows the exact line it used, so checking takes seconds.' },
    { title: 'Minimum data to the model', body: 'An agent receives only the fields its task needs. Patient details stay out of logs, and every query is scoped to one customer.' },
    { title: 'No agent where code is better', body: 'If a rule or a query does the job, we use that. It costs less and gives the same answer every time.' },
    { title: 'Autonomy is agreed first', body: 'How much each agent may do on its own is written down before it is built, and a kill switch stays in place.' },
];

const pricing = [
    { label: 'AI pilot on one workflow', value: 'from ₹49,999', href: '/services/ai-agents-automation' },
    { label: 'Production AI agent system', value: 'from ₹1,49,999', href: '/pricing' },
    { label: 'Healthcare app or MVP', value: 'from ₹99,999', href: '/services/healthcare-software-development' },
];

const faqs = [
    {
        q: 'Which of this healthcare AI is live today?',
        a: `SayRx voice prescriptions are live as an add-on to Clinizy Care. On the healthcare AI platform we engineered, ${liveAgents} LLM agents run in the documentation product and dictation runs on speech models. Everything marked Roadmap on this page is planned and not yet built.`,
    },
    {
        q: 'Does the AI diagnose or make clinical decisions?',
        a: 'No. Anything clinical is a draft or a suggestion, and a clinician reviews it before it is saved, signed or sent. We do not build regulated medical devices or diagnostic algorithms.',
    },
    {
        q: 'Do you work with US healthcare companies under HIPAA?',
        a: 'Yes. We build HIPAA-style controls: encryption in transit and at rest, least-privilege access, audit logs and hosting in a US region. No official HIPAA certification exists, so we do not claim one, and we do not hold SOC 2 or ISO certifications. If you need a Business Associate Agreement, we discuss it during scoping.',
    },
    {
        q: 'How do you handle patient data in AI features?',
        a: 'Agents receive only the minimum data a task needs. Patient details are kept out of logs, and each customer’s data is scoped on every query. Provider agreements are put in place before health information reaches a model. For Indian clients we host in India. Compliance stays with the hospital or platform owner; we build the controls that support it.',
    },
    {
        q: 'Can you add AI to our existing HMS or EMR?',
        a: 'Yes, if it has an API, a database we can safely read or a reliable export. We add one feature at a time, such as dictation or a discharge-summary draft, and keep your existing roles and audit trail. If the system has no way in, we tell you before quoting.',
    },
    {
        q: 'What does a healthcare AI pilot cost?',
        a: 'A pilot on one workflow starts at ₹49,999 and goes live in 2–4 weeks. Production AI systems start at ₹1,49,999, and custom healthcare software starts at ₹99,999. Those are our India prices, with GST extra. Outside India you get one fixed quote in USD. Billing is by milestone. You get a fixed-scope proposal after a free discovery call.',
    },
    {
        q: 'Is ABDM integration part of this?',
        a: 'Not as a live capability. Clinizy Care’s ABDM integration is in sandbox with certification in progress, so we describe ABDM as integration readiness. We will not call any product ABDM-certified until the National Health Authority’s process is complete.',
    },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            ...getWebPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
            mentions: [{ '@id': CLINIZY.softwareId }],
        },
        {
            '@type': 'FAQPage',
            '@id': `${absoluteUrl(PATH)}#faq`,
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'AI in healthcare', href: PATH },
        ]),
    ],
};

const inlineLink = 'font-semibold text-foreground underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent';

function StatusChip({ status }: { status: Status }) {
    return status === 'Live' ? (
        <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">Live</span>
    ) : (
        <span className="rounded-full border border-border bg-background-secondary px-2.5 py-0.5 text-xs font-semibold text-foreground-secondary">Roadmap</span>
    );
}

export default function HealthcarePage() {
    const dashboard = CLINIZY.screenshots.dashboard;
    const green = CLINIZY.brandGreen;

    return (
        <div className="pb-8">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Hero */}
            <SectionWrapper className="relative overflow-hidden !pt-24 md:!pt-28 !pb-6 md:!pb-8">
                <PageHeroBackdrop />
                <div className="relative z-10 max-w-5xl">
                    <Breadcrumbs className="mb-6 md:mb-8" items={[{ label: 'Home', href: '/' }, { label: 'AI in healthcare' }]} />
                    <h1 className="text-4xl font-medium leading-[1.03] text-foreground sm:text-5xl md:text-7xl">
                        AI in healthcare, with a clinician reviewing every draft
                    </h1>
                    <p className="mt-7 max-w-3xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                        Brynex Labs does healthcare AI development for hospitals, clinics and health-tech companies:
                        documentation assistants, voice dictation, front-desk agents and the guardrails around them. We run
                        one of these in our own product and engineered others for a healthcare AI platform. Each item below
                        is marked Live or Roadmap.
                    </p>
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <StartProjectButton source="Healthcare page hero" />
                        <Link href={CASE_STUDY} className="py-3 text-lg font-semibold text-foreground underline sm:px-2 decoration-border underline-offset-4 transition-colors hover:decoration-accent">
                            Read the healthcare AI platform case study
                        </Link>
                    </div>
                </div>
            </SectionWrapper>

            {/* What is live, what is roadmap */}
            <SectionWrapper ariaLabel="Healthcare AI we have shipped">
                <div className="mb-10 max-w-3xl">
                    <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">Healthcare AI we have shipped, and what is still roadmap</h2>
                    <p className="mt-4 text-lg text-foreground-secondary">
                        Live means it runs today. Roadmap means it is planned and not yet built. We keep the two apart on
                        purpose.
                    </p>
                </div>
                <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {shipped.map((item) => (
                        <div key={item.title} className="border-t border-border pt-5">
                            <div className="flex flex-wrap items-center gap-2">
                                <StatusChip status={item.status} />
                                <span className="text-sm text-foreground-muted">{item.where}</span>
                            </div>
                            <h3 className="mt-4 text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">{item.title}</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">{item.body}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Proof 1: Clinizy Care and SayRx */}
            <SectionWrapper ariaLabel="Proof: SayRx in Clinizy Care" className="bg-background-secondary">
                <article className="overflow-hidden rounded-2xl border border-border bg-background-card">
                    <div className="grid lg:grid-cols-12">
                        <div className="p-7 sm:p-10 lg:col-span-5 lg:p-12">
                            <p className="text-sm font-semibold text-foreground-muted">Proof 1: AI in our own product</p>
                            <h2 className="mt-3">
                                <ClinizyLogo className="w-[190px]" />
                            </h2>
                            <p className="mt-6 text-lg leading-relaxed text-foreground-secondary">
                                Clinizy Care is our own{' '}
                                <a href={CLINIZY.homeUrl} className={inlineLink}>hospital management software for Indian clinics</a>
                                , built and run by Brynex Labs. Its AI add-on, SayRx, is live: voice prescriptions that the
                                doctor reviews before saving. SayRx is sold per doctor, with the price on request. Beside it,
                                28 built-in automations handle recalls, reminders and alerts with no AI at all.
                            </p>
                            <ul className="mt-6 space-y-2 text-foreground-secondary">
                                <li>
                                    <Link href="/products/clinizy-care" className={inlineLink}>Clinizy Care product overview</Link>
                                </li>
                                <li>
                                    <Link href="/case-studies/clinizy-care" className={inlineLink}>Read the Clinizy Care case study</Link>
                                </li>
                                <li>
                                    <Link href="/blog/dpdp-act-health-tech-builders" className={inlineLink}>The DPDP Act for health-tech builders</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="flex items-center p-5 sm:p-8 lg:col-span-7 lg:p-10" style={{ backgroundColor: `${green}12` }}>
                            {dashboard ? (
                                <BrowserFrame shot={dashboard} address="clinizy.in/dashboard" sizes="(min-width: 1024px) 52vw, 100vw" className="w-full" />
                            ) : (
                                <ol className="grid w-full grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                                    {CLINIZY.modules.map((m) => (
                                        <li key={m} className="border-b border-border pb-3 font-medium text-foreground">{m}</li>
                                    ))}
                                </ol>
                            )}
                        </div>
                    </div>
                    <div className="border-t border-border p-6 sm:p-8 lg:p-10">
                        <h3 className="mb-6 text-xl font-medium tracking-tight text-foreground md:text-2xl">AI in Clinizy Care: SayRx is live, five more are on the roadmap</h3>
                        <AIFeatureShowcase />
                    </div>
                </article>
            </SectionWrapper>

            {/* Proof 2: the healthcare AI platform */}
            <SectionWrapper ariaLabel="Proof: healthcare AI platform">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <p className="text-sm font-semibold text-foreground-muted">Proof 2: a client platform</p>
                        <h2 className="mt-3 text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">A five-product healthcare AI platform</h2>
                        <p className="mt-4 text-lg leading-relaxed text-foreground-secondary">
                            For a healthcare software company, which we do not name, we engineered five products on one
                            platform: clinical documentation, dictation, referral tracking, patient texting and payer-rate
                            benchmarking. Only the documentation product runs LLM agents today. We then mapped a 24-month
                            roadmap that adds more agents in the order that is easiest to verify.
                        </p>
                        <p className="mt-5">
                            <Link href={CASE_STUDY} className={inlineLink}>See the agents, safeguards and roadmap</Link>
                        </p>
                    </div>
                    <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-3 lg:col-span-6">
                        <div className="flex flex-col border-t border-border pt-5">
                            <dt className="order-2 mt-1.5 text-foreground-secondary">Products on one platform</dt>
                            <dd className="order-1 text-4xl font-medium tracking-[-0.04em] text-foreground">{platformProducts.length}</dd>
                        </div>
                        <div className="flex flex-col border-t border-border pt-5">
                            <dt className="order-2 mt-1.5 text-foreground-secondary">LLM agents live</dt>
                            <dd className="order-1 text-4xl font-medium tracking-[-0.04em] text-foreground">{liveAgents}</dd>
                        </div>
                        <div className="flex flex-col border-t border-border pt-5">
                            <dt className="order-2 mt-1.5 text-foreground-secondary">Agents on the roadmap</dt>
                            <dd className="order-1 text-4xl font-medium tracking-[-0.04em] text-foreground">{roadmapAgents}</dd>
                        </div>
                    </dl>
                </div>
            </SectionWrapper>

            {/* What we can build */}
            <SectionWrapper ariaLabel="Healthcare AI we can build" className="bg-background-secondary">
                <h2 className="max-w-3xl text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">Healthcare AI we can build for you</h2>
                <p className="mt-4 max-w-3xl text-lg text-foreground-secondary">
                    These are services we offer. Where one of them already runs in our own work, the grid above says so.
                </p>
                <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {builds.map((b) => (
                        <div key={b.title} className="border-t border-border pt-5">
                            <h3 className="text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">{b.title}</h3>
                            <p className="mt-2 leading-relaxed text-foreground-secondary">{b.body}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-10 max-w-3xl text-lg leading-relaxed text-foreground-secondary">
                    Need the system underneath as well? Our{' '}
                    <Link href="/services/healthcare-software-development" className={inlineLink}>healthcare software development company</Link>{' '}
                    page covers apps, EMR, telemedicine and custom HMS. For the methods behind the AI, see{' '}
                    <Link href="/services/ai-agents-automation" className={inlineLink}>AI agent development</Link>,{' '}
                    <Link href="/services/ai-integration-services" className={inlineLink}>AI integration services</Link> and{' '}
                    <Link href="/services/whatsapp-chatbot-development" className={inlineLink}>WhatsApp chatbot development</Link>.
                </p>
            </SectionWrapper>

            {/* Safeguards */}
            <SectionWrapper ariaLabel="How we keep healthcare AI safe">
                <div className="mb-10 max-w-3xl">
                    <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">How we keep AI in healthcare safe to use</h2>
                    <p className="mt-4 text-lg text-foreground-secondary">
                        Six rules we set before a build starts. They come from the work above.
                    </p>
                </div>
                <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {safeguards.map((s) => (
                        <div key={s.title} className="border-t border-border pt-5">
                            <h3 className="text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">{s.title}</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">{s.body}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Engagement */}
            <SectionWrapper ariaLabel="How engagements start" className="bg-background-secondary">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-5">
                        <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">Fixed scope, milestone billing</h2>
                        <p className="mt-4 text-lg text-foreground-secondary">
                            Senior engineers only, weekly demos, and 100% code and IP ownership. Prices exclude GST.
                        </p>
                    </div>
                    <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-3 lg:col-span-7">
                        {pricing.map((p) => (
                            <div key={p.label} className="flex flex-col border-t border-border pt-5">
                                <dt className="order-2 mt-1.5 text-foreground-secondary">
                                    <Link href={p.href} className="hover:text-accent transition-colors">{p.label}</Link>
                                </dt>
                                <dd className="order-1 text-3xl font-medium tracking-[-0.03em] text-foreground">{p.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </SectionWrapper>

            {/* FAQ */}
            <SectionWrapper ariaLabel="AI in healthcare FAQ">
                <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-[2.75rem]">Questions healthcare teams ask about AI</h2>
                <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
                    {faqs.map((f) => (
                        <div key={f.q}>
                            <h3 className="text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">{f.q}</h3>
                            <p className="mt-3 leading-relaxed text-foreground-secondary">{f.a}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* CTA */}
            <SectionWrapper ariaLabel="Start a project">
                <div className="night dark rounded-2xl px-6 py-14 sm:px-12 md:py-20">
                    <h2 className="text-[2rem] leading-[1.1] font-medium text-foreground md:text-5xl">Planning AI for a hospital, clinic or health-tech product?</h2>
                    <p className="mt-5 max-w-2xl text-lg text-foreground-secondary">
                        Tell us the workflow. You&apos;ll talk to engineers who run healthcare AI in production and get a
                        fixed-scope proposal before you commit.
                    </p>
                    <div className="mt-9 flex ">
                        <StartProjectButton source="Healthcare page footer" />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
