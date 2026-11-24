import Link from 'next/link';
import { Mail, Phone, MapPin, ShieldCheck, Linkedin, Twitter, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import BackToTop from './BackToTop';
import { SERVICE_GROUPS, WORK_ITEMS, RESOURCE_ITEMS, COMPANY_ITEMS, POPULAR_GUIDES, LEGAL_ITEMS, TRUST_FACTS } from '@/data/nav';
import { whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';
import { SITE_EMAIL } from '@/lib/seo';

/**
 * Ink footer in both themes. Columns come from src/data/nav.ts (the header's
 * source too), each ends in its hub link, so every important page is one hop
 * from anywhere. Text on #0B0B0F stays at or above 7:1 (WCAG AAA for body).
 */
const ACCENT = 'text-[#FB923C]';
const RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0F]';

interface FooterLinkItem {
    label: string;
    href: string;
    hub?: boolean;
}

const COLUMNS: { title: string; links: FooterLinkItem[] }[] = [
    {
        title: 'AI services',
        links: [...SERVICE_GROUPS[0].items.map(({ label, href }) => ({ label, href })), { label: 'All services', href: '/services', hub: true }],
    },
    {
        title: 'Product engineering',
        links: [
            ...SERVICE_GROUPS[1].items.map(({ label, href }) => ({ label, href })),
            ...SERVICE_GROUPS[2].items.map(({ label, href }) => ({ label, href })),
        ],
    },
    {
        title: 'Work',
        links: [
            ...WORK_ITEMS.map(({ label, href }) => ({ label, href })),
            { label: 'Clinizy Care product', href: '/products/clinizy-care' },
            { label: 'All case studies', href: '/case-studies', hub: true },
        ],
    },
    {
        title: 'Resources',
        links: [...RESOURCE_ITEMS.map(({ label, href }) => ({ label, href })), { label: 'Healthcare industry', href: '/industries/healthcare' }],
    },
    {
        title: 'Company',
        links: [
            ...COMPANY_ITEMS.map(({ label, href }) => ({ label, href })),
            { label: 'Abhi Pandey, Founder', href: '/authors/abhi-pandey' },
        ],
    },
];

const SOCIAL = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/brynexlabs', Icon: Linkedin },
    { label: 'X (Twitter)', href: 'https://x.com/brynexlabs', Icon: Twitter },
];

function FooterLink({ link }: { link: FooterLinkItem }) {
    return (
        <Link
            href={link.href}
            className={`group inline-flex min-h-7 items-center gap-1 rounded-sm text-[14px] transition-colors ${
                link.hub ? 'font-semibold text-white hover:text-[#FDBA74]' : 'text-white/75 hover:text-white'
            } ${RING}`}
        >
            {link.label}
            {link.hub && <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
        </Link>
    );
}

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative isolate overflow-hidden bg-[#0B0B0F] text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Site footer</h2>

            {/* Soft brand glow, top-left. */}
            <div className="pointer-events-none absolute -left-40 -top-56 -z-10 h-[520px] w-[720px] bg-[radial-gradient(ellipse_at_center,rgba(194,65,12,0.28)_0%,transparent_65%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#FB923C]/50 to-transparent" aria-hidden="true" />

            <div className="mx-auto max-w-container px-6 pt-16 md:px-8 md:pt-20">
                <div className="grid grid-cols-1 gap-x-10 gap-y-12 xl:grid-cols-12">
                    {/* Brand + contact */}
                    <div className="xl:col-span-4">
                        <Link href="/" aria-label="Brynex Labs, home" className={`inline-flex select-none flex-col items-start leading-none ${RING}`}>
                            <span className="text-2xl font-extrabold tracking-tighter text-white">BRYNEX</span>
                            <span className="ml-0.5 -translate-y-[2px] text-[10px] font-bold uppercase tracking-[0.35em] text-white/60">LABS</span>
                        </Link>
                        <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/80">
                            An AI and software development company in India. Senior engineers who build AI agents, LLM apps, SaaS
                            products and MVPs for clients worldwide, and run our own product, Clinizy Care.
                        </p>

                        <ul className="mt-6 space-y-1 text-[14px] font-medium text-white/90">
                            <li className="flex items-center gap-2.5">
                                <Mail size={15} className={`${ACCENT} shrink-0`} aria-hidden="true" />
                                <a href={`mailto:${SITE_EMAIL}`} className={`inline-flex min-h-7 items-center rounded-sm hover:text-white ${RING}`}>{SITE_EMAIL}</a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone size={15} className={`${ACCENT} shrink-0`} aria-hidden="true" />
                                <a href={whatsappHref('Hi Brynex Labs, I would like to discuss a project.')} target="_blank" rel="noopener" className={`inline-flex min-h-7 items-center rounded-sm hover:text-white ${RING}`}>
                                    {SITE_PHONE_DISPLAY} <span className="ml-1.5 text-white/60">(call or WhatsApp)</span>
                                </a>
                            </li>
                            <li className="flex min-h-7 items-center gap-2.5 text-white/80">
                                <MapPin size={15} className={`${ACCENT} shrink-0`} aria-hidden="true" />
                                India · working with teams worldwide
                            </li>
                        </ul>

                        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[13px] font-medium text-white/85 ring-1 ring-white/10">
                            <Clock size={13} className={ACCENT} aria-hidden="true" />
                            Reply within one business day · Mon–Sat, 10:00–19:00 IST
                        </p>

                        <div className="mt-6 flex items-center gap-2">
                            {SOCIAL.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition-colors hover:bg-[#FB923C] hover:text-[#0B0B0F] ${RING}`}
                                >
                                    <Icon size={16} aria-hidden="true" />
                                    <span className="sr-only">Brynex Labs on {label}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 xl:col-span-8">
                        {COLUMNS.map((col) => (
                            <div key={col.title}>
                                <h3 className={`mb-3 text-[13px] font-semibold ${ACCENT}`}>{col.title}</h3>
                                <ul>
                                    {col.links.map((link) => (
                                        <li key={link.href}><FooterLink link={link} /></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Popular guides: internal links into the most useful buyer guides. */}
                <nav aria-label="Popular guides" className="mt-12 flex flex-col gap-3 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:gap-4">
                    <span className="shrink-0 text-[13px] font-semibold text-white">Popular guides</span>
                    <ul className="flex flex-wrap gap-2">
                        {POPULAR_GUIDES.map((g) => (
                            <li key={g.href}>
                                <Link href={g.href} className={`inline-flex rounded-full px-3 py-1 text-[13px] font-medium text-white/75 ring-1 ring-white/15 transition-colors hover:bg-[#FB923C]/10 hover:text-white ${RING}`}>
                                    {g.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Trust facts */}
            <div className="border-t border-white/10">
                <ul className="mx-auto flex max-w-container flex-wrap gap-x-5 gap-y-2 px-6 py-4 md:px-8">
                    {TRUST_FACTS.map((fact) => (
                        <li key={fact} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/80">
                            <ShieldCheck size={14} className={`${ACCENT} shrink-0`} aria-hidden="true" />
                            {fact}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-container flex-col gap-4 px-6 pb-24 pt-5 text-[13px] text-white/75 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:pb-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span>© {year} <span className="font-semibold text-white">Brynex Labs</span></span>
                        <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
                        <a href="https://clinizy.in" target="_blank" rel="noopener" className={`inline-flex items-center gap-1 rounded-sm hover:text-white ${RING}`}>
                            Makers of <span className="font-semibold text-white">Clinizy Care</span> <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                        <nav aria-label="Legal" className="flex items-center gap-x-4">
                            {LEGAL_ITEMS.map((l) => (
                                <Link key={l.href} href={l.href} className={`rounded-sm hover:text-white ${RING}`}>{l.label}</Link>
                            ))}
                        </nav>
                    </div>
                    <div className="flex items-center gap-3 lg:pr-20">
                        <ThemeToggle variant="onDark" />
                        <BackToTop />
                    </div>
                </div>
            </div>
        </footer>
    );
}
