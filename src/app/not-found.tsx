import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { services } from '@/data/services';

export const metadata: Metadata = {
    title: 'Page not found | Brynex Labs',
    robots: { index: false, follow: true },
};

const serviceLinks = services.map((s) => ({
    slug: s.slug,
    title: s.shortTitle ?? s.title,
    description: s.cardDescription ?? s.description,
}));

const POPULAR = [
    { label: 'AI agent development', href: '/services/ai-agents-automation' },
    { label: 'MVP development', href: '/services/mvp-development' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Cost estimator', href: '/tools/software-cost-estimator' },
    { label: 'Case studies', href: '/case-studies' },
    { label: 'Blog', href: '/blog' },
];

/** Site-wide 404 with navigation, so a broken link still leads somewhere useful. */
export default function NotFound() {
    return (
        <>
            <Navbar serviceLinks={serviceLinks} />
            <main id="main-content" className="flex min-h-[70vh] items-center justify-center px-6 pt-32 pb-20">
                <div className="max-w-2xl text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-accent">404</p>
                    <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">This page doesn&apos;t exist</h1>
                    <p className="mt-5 text-lg text-foreground-secondary">
                        The link may be old or mistyped. Here are the pages people look for most:
                    </p>
                    <ul className="mt-8 flex flex-wrap justify-center gap-2">
                        {POPULAR.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="inline-block rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground-secondary transition-colors hover:border-accent/50 hover:text-foreground">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link href="/" className="mt-10 inline-block font-semibold text-accent hover:underline">
                        &larr; Back to the homepage
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
