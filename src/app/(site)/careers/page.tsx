import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeader from '@/components/SectionHeader';
import Breadcrumbs from '@/components/Breadcrumbs';
import { DEFAULT_OG, twitterCard, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';

const TITLE = 'Careers at Brynex Labs | Senior AI & Product Engineers';
const DESCRIPTION =
    'Join a small senior team in India building AI agents, SaaS products and our own live product, Clinizy Care. Remote-first, real production work.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/careers' },
    openGraph: { ...DEFAULT_OG, title: TITLE, description: DESCRIPTION, url: '/careers' },
    twitter: twitterCard(TITLE, DESCRIPTION),
};

const CAREERS_EMAIL = 'hello@brynex.in';
const mailto = (role: string) => `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${role}`)}`;

const ROLES = [
    { title: 'Senior Product Engineer', meta: 'Full-stack · Hybrid or remote · India', status: 'open' as const },
    { title: 'AI Infrastructure Lead', meta: 'LLM systems and MLOps · Remote · India', status: 'soon' as const },
];

const LIFE = [
    'Remote-first team based in India',
    'Client projects and our own live SaaS, Clinizy Care',
    'Modern stack: TypeScript, Next.js, Node, Python, LLM tooling',
    'Small team: your work ships and you own it',
];

const LOOK_FOR = [
    { title: 'You ship', body: 'You have taken real work to production and supported it afterwards, not just built demos.' },
    { title: 'You keep it simple', body: 'You pick the boring, reliable option unless there is a clear reason not to.' },
    { title: 'You write clearly', body: 'Clients talk to engineers directly here, so clear writing matters as much as clean code.' },
    { title: 'You are curious about AI', body: 'You want to build LLM features that hold up in production, with evaluations and guardrails.' },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        getWebPageJsonLd({ name: TITLE, description: DESCRIPTION, path: '/careers' }),
        getBreadcrumbJsonLd([
            { name: 'Home', href: '/' },
            { name: 'Careers', href: '/careers' },
        ]),
    ],
};

export default function CareersPage() {
    return (
        <div className="relative isolate pb-16">
            <TopGlow />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <section className="px-6 pb-4 pt-24 md:px-8 md:pb-6 md:pt-28">
                <div className="mx-auto max-w-container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Careers' }]} className="" />
                    <div className="mt-6 grid items-start md:mt-8 gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl lg:text-[3.6rem]">
                                Build real products with a small senior team.
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl">
                                We build AI agents, SaaS platforms and MVPs for clients, and we run our own product, Clinizy Care. If you
                                like owning work from first commit to production, we would like to hear from you.
                            </p>
                            <a
                                href={mailto('General')}
                                className="mt-9 inline-flex items-center gap-2 rounded-button bg-accent-gradient px-8 py-4 text-lg font-semibold text-white shadow-button transition-[filter] hover:brightness-110"
                            >
                                Email us your work
                            </a>
                        </div>
                        <section aria-labelledby="life" className="lg:col-span-5">
                            <div className="rounded-3xl border border-border bg-background-card/85 p-7 backdrop-blur sm:p-8">
                                <h2 id="life" className="text-sm font-semibold text-accent">What it is like here</h2>
                                <ul className="mt-4 space-y-3">
                                    {LIFE.map((line) => (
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
                </div>
            </section>

            <SectionWrapper ariaLabel="Open roles">
                <SectionHeader title="Open roles" intro="Send a short note, your GitHub or portfolio, and one thing you built that you are proud of." />
                <ul className="grid gap-5 md:grid-cols-2">
                    {ROLES.map((role) => (
                        <li key={role.title}>
                            {role.status === 'open' ? (
                                <a
                                    href={mailto(role.title)}
                                    className="group flex h-full items-center justify-between gap-6 rounded-3xl border border-border bg-background-card p-7 transition-colors hover:border-accent/40"
                                >
                                    <span>
                                        <span className="block text-xl font-semibold text-foreground transition-colors group-hover:text-accent">{role.title}</span>
                                        <span className="mt-1 block text-sm text-foreground-secondary">{role.meta}</span>
                                    </span>
                                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent">
                                        Apply <ArrowUpRight size={16} aria-hidden="true" />
                                    </span>
                                </a>
                            ) : (
                                <div className="flex h-full items-center justify-between gap-6 rounded-3xl border border-dashed border-border bg-background-card/60 p-7">
                                    <span>
                                        <span className="block text-xl font-semibold text-foreground">{role.title}</span>
                                        <span className="mt-1 block text-sm text-foreground-secondary">{role.meta}</span>
                                    </span>
                                    <span className="shrink-0 rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground-secondary">Opening soon</span>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </SectionWrapper>

            <SectionWrapper ariaLabel="What we look for">
                <SectionHeader title="What we look for" />
                <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {LOOK_FOR.map((item) => (
                        <li key={item.title} className="border-t-2 border-border pt-6 first:border-accent">
                            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                            <p className="mt-2 leading-relaxed text-foreground-secondary">{item.body}</p>
                        </li>
                    ))}
                </ul>
            </SectionWrapper>

            <SectionWrapper ariaLabel="Don't see a fit">
                <div className="flex flex-col gap-6 rounded-[2rem] border border-border bg-background-card p-8 md:flex-row md:items-center md:justify-between md:p-12">
                    <div className="max-w-2xl">
                        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Don&apos;t see a role that fits?</h2>
                        <p className="mt-3 leading-relaxed text-foreground-secondary">
                            We are always glad to meet strong engineers. Tell us what you are good at, and read{' '}
                            <Link href="/about" className="font-semibold text-foreground hover:text-accent">how we work</Link> first.
                        </p>
                    </div>
                    <a href={mailto('Open application')} className="inline-flex shrink-0 items-center gap-2 text-lg font-semibold text-accent underline-offset-8 hover:underline">
                        {CAREERS_EMAIL}
                    </a>
                </div>
            </SectionWrapper>
        </div>
    );
}
