import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeader from '@/components/SectionHeader';
import StudioFacts from '@/components/StudioFacts';
import StartProjectButton from '@/components/StartProjectButton';
import Breadcrumbs from '@/components/Breadcrumbs';
import FinalCTA from '@/components/sections/FinalCTA';
import { authors } from '@/data/authors';
import { absoluteUrl, getBreadcrumbJsonLd, getPersonJsonLd, getWebPageJsonLd, organizationRef, DEFAULT_OG, twitterCard } from '@/lib/seo';

const TITLE = 'About Brynex Labs | AI & Software Development Company';
const DESCRIPTION =
    'Brynex Labs is a senior AI and software engineering team from India, founded in 2023. We build for clients worldwide and run our own SaaS, Clinizy Care.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/about' },
    openGraph: { ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: '/about' },
    twitter: twitterCard(TITLE, DESCRIPTION),
};

const WHAT_WE_DO = [
    {
        title: 'We build AI that does real work',
        body: 'AI agents, RAG systems and chatbots that run on your data, with evaluations and guardrails so they hold up after launch.',
        link: { label: 'AI services', href: '/services/ai-agents-automation' },
    },
    {
        title: 'We build products people pay for',
        body: 'MVPs, multi-tenant SaaS platforms and custom software, scoped and priced up front and shipped in weekly increments.',
        link: { label: 'Product engineering', href: '/services/mvp-development' },
    },
    {
        title: 'We run our own product',
        body: 'Clinizy Care, hospital software for Indian clinics, is built and operated by us. It keeps our engineering honest.',
        link: { label: 'About Clinizy Care', href: '/products/clinizy-care' },
    },
];

const PRINCIPLES = [
    { title: 'Senior people only', body: 'The engineers who scope your project are the ones who build and support it. No hand-offs to a junior bench.' },
    { title: 'Simple beats clever', body: 'Code is a liability; working features are the asset. We choose the simplest architecture that will still be right in two years.' },
    { title: 'Prices in writing', body: 'Fixed scope and price before work starts, billed by milestone. If scope changes, we re-quote first.' },
    { title: 'Yours to keep', body: 'Code in your repositories from day one, documentation, and a clean handover. You own 100% of the IP.' },
];

const TODAY = [
    'Founded in 2023, based in India, working with teams in India, the US and the UK',
    'Products shipped: Clinizy Care, RegorTalent and ExamPapers',
    'One live SaaS we own and operate every day',
    'Published prices, from a ₹49,999 AI agent pilot',
    'Reply within 2 hours, every day from 8 am to 11 pm IST',
];

const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({ type: 'AboutPage', name: 'About Brynex Labs', description: DESCRIPTION, path: '/about' }),
        {
            ...organizationRef(),
            '@type': ['Organization', 'ProfessionalService'],
            foundingDate: '2023',
            employee: authors.map((a) => ({ '@id': `${absoluteUrl(`/authors/${a.slug}`)}#person` })),
        },
        ...authors.map((a) => getPersonJsonLd(a)),
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
        ]),
    ],
};

export default function AboutPage() {
    return (
        <div className="relative isolate pb-8">
            <TopGlow />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

            {/* Hero */}
            <section className="px-6 pb-4 pt-24 md:px-8 md:pb-6 md:pt-28">
                <div className="mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} className="" />
                    <div className="mt-6 grid items-start md:mt-8 gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl lg:text-[3.6rem]">
                                We build software for clients, and run our own.
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                                Brynex Labs is a small, senior AI and software engineering team from India, founded in 2023. We build AI
                                agents, SaaS products and MVPs for startups and growing businesses in India, the US and the UK, and we
                                build and operate our own SaaS, Clinizy Care.
                            </p>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <StartProjectButton source="About Hero" label="Get a free estimate" />
                                <Link
                                    href="/case-studies"
                                    className="inline-flex items-center justify-center rounded-button border border-border bg-background-card/60 px-8 py-4 text-lg font-medium text-foreground backdrop-blur transition-colors hover:border-border-hover hover:bg-background-tertiary"
                                >
                                    See our work
                                </Link>
                            </div>
                        </div>
                        <section aria-label="Studio facts" className="lg:col-span-5">
                            <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                                <StudioFacts className="!grid-cols-2" />
                            </div>
                        </section>
                    </div>
                </div>
            </section>

            {/* What we do */}
            <SectionWrapper ariaLabel="What we do">
                <SectionHeader title="What we do" intro="Two kinds of work, one team. The product we run makes us better at the projects we build." />
                <div className="grid gap-5 md:grid-cols-3">
                    {WHAT_WE_DO.map((item) => (
                        <article key={item.title} className="flex flex-col rounded-3xl border border-border bg-background-card p-7">
                            <h3 className="text-xl font-semibold tracking-tight text-foreground">{item.title}</h3>
                            <p className="mt-3 flex-1 leading-relaxed text-foreground-secondary">{item.body}</p>
                            <Link href={item.link.href} className="mt-6 text-sm font-semibold text-accent hover:underline underline-offset-4">
                                {item.link.label}
                            </Link>
                        </article>
                    ))}
                </div>
            </SectionWrapper>

            {/* How we work */}
            <SectionWrapper ariaLabel="How we work">
                <SectionHeader title="How we work" action={{ label: 'Our delivery process', href: '/how-we-work' }} />
                <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {PRINCIPLES.map((p) => (
                        <li key={p.title} className="border-t-2 border-border pt-6 first:border-accent">
                            <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                            <p className="mt-2 leading-relaxed text-foreground-secondary">{p.body}</p>
                        </li>
                    ))}
                </ul>
            </SectionWrapper>

            {/* Story + today */}
            <SectionWrapper ariaLabel="Our story">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-[2.6rem] md:leading-[1.1]">Why we started</h2>
                        <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground-secondary">
                            <p>
                                Too many software projects are sold by senior people and built by junior ones. We started Brynex Labs to
                                do the opposite: a small team of senior engineers who scope, build and support the work themselves.
                            </p>
                            <p>
                                Then we built a product of our own. Running <Link href="/products/clinizy-care" className="font-semibold text-foreground hover:text-accent">Clinizy Care</Link>{' '}
                                every day, with real clinics, real data and real support tickets, taught us what production actually asks
                                of a system: multi-tenancy, billing, WhatsApp at scale, and AI that has to be right.
                            </p>
                            <p>
                                We bring those lessons to every client project, and we publish what we learn on our{' '}
                                <Link href="/blog" className="font-semibold text-foreground hover:text-accent">engineering blog</Link>.
                            </p>
                        </div>
                    </div>
                    <section aria-labelledby="today" className="lg:col-span-5">
                        <div className="rounded-3xl border border-border bg-background-card p-7 sm:p-8">
                            <h3 id="today" className="text-sm font-semibold text-accent">Where we are today</h3>
                            <ul className="mt-4 space-y-3">
                                {TODAY.map((line) => (
                                    <li key={line} className="flex gap-3 leading-relaxed text-foreground">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-accent" aria-hidden="true">
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                        {line}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </div>
            </SectionWrapper>

            {/* People */}
            <SectionWrapper ariaLabel="Our people">
                <SectionHeader title="The people you will work with" intro="Named people who write, build and answer for the work." />
                <div className="grid gap-5 md:grid-cols-2">
                    {authors.map((person) => (
                        <Link
                            key={person.slug}
                            href={`/authors/${person.slug}`}
                            className="group flex items-start gap-5 rounded-3xl border border-border bg-background-card p-7 transition-colors hover:border-accent/40"
                        >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-lg font-bold text-white" aria-hidden="true">
                                {person.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-accent">{person.name}</h3>
                                <p className="text-sm font-medium text-accent">{person.jobTitle}</p>
                                <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">{person.bio}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </SectionWrapper>

            <FinalCTA />
        </div>
    );
}
