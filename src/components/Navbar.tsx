'use client';

import * as React from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import {
    Bot, Sparkles, FileSearch, MessageSquare, Lightbulb, Rocket, Layers, Code2, Users, HeartPulse, TrendingUp,
    Plug, Stethoscope, UserSearch, GraduationCap, Network, Building2, IndianRupee, Calculator, BookOpen, Workflow,
    Info, Globe2, Briefcase, Mail, ShieldCheck, ChevronDown, Menu, X, MessageCircle, type LucideIcon,
} from 'lucide-react';
import ContactModal from './ContactModal';
import {
    SERVICE_GROUPS, WORK_ITEMS, PRODUCT_ITEMS, RESOURCE_ITEMS, POPULAR_GUIDES, COMPANY_ITEMS, type NavItem,
} from '@/data/nav';
import { whatsappHref, SITE_PHONE_DISPLAY } from '@/data/site';
import { hasNightHero } from '@/lib/nightHero';
import { trackConversion_StartProjectClick, trackEvent } from '@/lib/tracking';

const ICONS: Record<string, LucideIcon> = {
    Bot, Sparkles, FileSearch, MessageSquare, Lightbulb, Rocket, Layers, Code2, Users, HeartPulse, TrendingUp,
    Plug, Stethoscope, UserSearch, GraduationCap, Network, Building2, IndianRupee, Calculator, BookOpen, Workflow,
    Info, Globe2, Briefcase, Mail, MessageCircle, ShieldCheck,
};

/** Legacy prop kept so existing callers compile; the menu now reads src/data/nav.ts. */
export interface NavServiceLink {
    slug: string;
    title: string;
    description: string;
}

const isActivePath = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

const SECTION_MATCH: Record<string, string[]> = {
    services: ['/services', '/hire-ai-developers'],
    work: ['/case-studies', '/products', '/industries'],
    pricing: ['/pricing'],
    resources: ['/blog', '/tools', '/how-we-work'],
    company: ['/about', '/careers', '/contact', '/ai-development-company-in-india', '/authors'],
};
const sectionActive = (pathname: string, key: string) => !!SECTION_MATCH[key]?.some((p) => isActivePath(pathname, p));

const WA_MESSAGE = 'Hi Brynex Labs, I would like to discuss a project.';

/** One menu entry: icon tile, label (+ badge) and a one-line description. */
function MenuItem({ item, pathname }: { item: NavItem; pathname: string }) {
    const Icon = item.icon ? ICONS[item.icon] : undefined;
    const active = isActivePath(pathname, item.href);
    return (
        <NavigationMenu.Link asChild active={active}>
            <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => trackEvent('nav_click', { label: item.label, href: item.href })}
                className={`group/item flex items-start gap-3 rounded-xl p-2.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 ${
                    active ? 'bg-accent/[0.07]' : 'hover:bg-background-secondary focus-visible:bg-background-secondary'
                }`}
            >
                {Icon && (
                    <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            active ? 'bg-accent text-white' : 'bg-accent/10 text-accent group-hover/item:bg-accent group-hover/item:text-white'
                        }`}
                        aria-hidden="true"
                    >
                        <Icon size={18} />
                    </span>
                )}
                <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-[14.5px] font-semibold leading-snug text-foreground">
                        {item.label}
                        {item.badge && <span className="rounded-full bg-accent/10 px-2 py-px text-[11px] font-semibold text-accent">{item.badge}</span>}
                    </span>
                    {item.desc && <span className="mt-0.5 block text-[13px] leading-snug text-foreground-secondary">{item.desc}</span>}
                </span>
            </Link>
        </NavigationMenu.Link>
    );
}

const GroupLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="px-2.5 pb-1.5 text-xs font-semibold text-foreground-muted">{children}</p>
);

/** The strip at the bottom of every panel: one consistent next step per menu. */
function PanelFooter({ children }: { children: React.ReactNode }) {
    return (
        <div className="-mx-6 -mb-6 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background-secondary/60 px-6 py-4 text-sm">
            {children}
        </div>
    );
}

const footerLink = 'inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-accent';

const triggerClass = (active: boolean) =>
    `group flex items-center gap-1 rounded-lg px-3.5 py-2 text-[15px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 data-[state=open]:bg-background-secondary data-[state=open]:text-foreground ${
        active ? 'font-semibold text-foreground' : 'text-foreground-secondary hover:text-foreground'
    }`;

const Chevron = () => (
    <ChevronDown size={14} className="transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Navbar(_props: { serviceLinks?: NavServiceLink[] } = {}) {
    const pathname = usePathname() ?? '/';
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mobileSection, setMobileSection] = useState<string | null>(null);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close the drawer on navigation; lock scroll and support Escape while it is open.
    useEffect(() => {
        setIsMobileOpen(false);
    }, [pathname]);
    useEffect(() => {
        if (!isMobileOpen) return;
        document.body.style.overflow = 'hidden';
        // Floating buttons step aside: the drawer has its own estimate and WhatsApp buttons.
        document.body.dataset.menuOpen = 'true';
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMobileOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            delete document.body.dataset.menuOpen;
            document.removeEventListener('keydown', onKey);
        };
    }, [isMobileOpen]);

    const openEstimate = (source: string) => {
        trackConversion_StartProjectClick(source);
        setIsMobileOpen(false);
        setIsModalOpen(true);
    };

    const glass = isScrolled || isMobileOpen;
    // Over a dark hero the bar borrows the dark palette until the page scrolls.
    const onNight = !glass && hasNightHero(pathname);

    const mobileSections = [
        { key: 'services', label: 'Services', groups: SERVICE_GROUPS, footer: { label: 'All services', href: '/services' } },
        { key: 'work', label: 'Work', groups: [{ title: 'Case studies', items: WORK_ITEMS }, { title: 'Our product', items: PRODUCT_ITEMS }], footer: { label: 'All case studies', href: '/case-studies' } },
        { key: 'resources', label: 'Resources', groups: [{ title: 'Plan your project', items: RESOURCE_ITEMS }, { title: 'Popular guides', items: POPULAR_GUIDES }], footer: { label: 'All guides', href: '/blog' } },
        { key: 'company', label: 'Company', groups: [{ title: 'Company', items: COMPANY_ITEMS }], footer: null },
    ];

    return (
        <>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <header className="fixed inset-x-0 top-0 z-50">
                <div
                    className={`${onNight ? 'dark ' : ''}transition-[background-color,border-color] duration-300 ${
                        glass
                            ? 'border-b border-border bg-background'
                            : 'border-b border-transparent bg-transparent'
                    }`}
                >
                    <div className="mx-auto flex h-16 max-w-[1384px] items-center justify-between gap-6 px-5 sm:px-6 md:h-[72px] md:px-8">
                        <Link href="/" className="flex select-none flex-col items-start leading-none" aria-label="Brynex Labs, home">
                            <span className="text-2xl font-extrabold tracking-tighter text-foreground">BRYNEX</span>
                            <span className="ml-0.5 -translate-y-[2px] text-[10px] font-bold uppercase tracking-[0.35em] text-foreground-muted">LABS</span>
                        </Link>

                        {/* ===== Desktop menu (Radix: hover intent, keyboard, Escape, ARIA) =====
                            Radix mounts these panels in the browser only; crawlers get the same
                            links from the mobile drawer below, which is always rendered. */}
                        <NavigationMenu.Root className="relative hidden flex-1 justify-center lg:flex" aria-label="Main">
                            <NavigationMenu.List className="m-0 flex list-none items-center gap-0.5 p-0">
                                <NavigationMenu.Item>
                                    <NavigationMenu.Trigger className={triggerClass(sectionActive(pathname, 'services'))}>
                                        Services <Chevron />
                                    </NavigationMenu.Trigger>
                                    <NavigationMenu.Content className="w-[min(980px,calc(100vw-4rem))] p-6">
                                        <div className="grid grid-cols-3 gap-x-4 gap-y-1">
                                            {SERVICE_GROUPS.map((group) => (
                                                <div key={group.title}>
                                                    <GroupLabel>{group.title}</GroupLabel>
                                                    <ul className="space-y-0.5">
                                                        {group.items.map((item) => (
                                                            <li key={item.href}><MenuItem item={item} pathname={pathname} /></li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                        <PanelFooter>
                                            <span className="text-foreground-secondary">
                                                Not sure where to start?{' '}
                                                <NavigationMenu.Link asChild>
                                                    <Link href="/services/ai-consulting" className={footerLink}>Book a free AI feasibility review</Link>
                                                </NavigationMenu.Link>
                                            </span>
                                            <span className="flex items-center gap-5">
                                                <NavigationMenu.Link asChild>
                                                    <Link href="/tools/software-cost-estimator" className={footerLink}>Estimate cost</Link>
                                                </NavigationMenu.Link>
                                                <NavigationMenu.Link asChild>
                                                    <Link href="/services" className={footerLink}>All services</Link>
                                                </NavigationMenu.Link>
                                            </span>
                                        </PanelFooter>
                                    </NavigationMenu.Content>
                                </NavigationMenu.Item>

                                <NavigationMenu.Item>
                                    <NavigationMenu.Trigger className={triggerClass(sectionActive(pathname, 'work'))}>
                                        Work <Chevron />
                                    </NavigationMenu.Trigger>
                                    <NavigationMenu.Content className="w-[min(760px,calc(100vw-4rem))] p-6">
                                        <div className="grid grid-cols-5 gap-6">
                                            <div className="col-span-3">
                                                <GroupLabel>Case studies</GroupLabel>
                                                <ul className="space-y-0.5">
                                                    {WORK_ITEMS.map((item) => <li key={item.href}><MenuItem item={item} pathname={pathname} /></li>)}
                                                </ul>
                                            </div>
                                            <div className="col-span-2">
                                                <GroupLabel>Our product</GroupLabel>
                                                <ul className="space-y-0.5">
                                                    {PRODUCT_ITEMS.map((item) => <li key={item.href}><MenuItem item={item} pathname={pathname} /></li>)}
                                                </ul>
                                            </div>
                                        </div>
                                        <PanelFooter>
                                            <span className="text-foreground-secondary">Four projects, written up in detail.</span>
                                            <NavigationMenu.Link asChild>
                                                <Link href="/case-studies" className={footerLink}>All case studies</Link>
                                            </NavigationMenu.Link>
                                        </PanelFooter>
                                    </NavigationMenu.Content>
                                </NavigationMenu.Item>

                                <NavigationMenu.Item>
                                    <NavigationMenu.Link asChild active={sectionActive(pathname, 'pricing')}>
                                        <Link href="/pricing" className={triggerClass(sectionActive(pathname, 'pricing'))}>Pricing</Link>
                                    </NavigationMenu.Link>
                                </NavigationMenu.Item>

                                <NavigationMenu.Item>
                                    <NavigationMenu.Trigger className={triggerClass(sectionActive(pathname, 'resources'))}>
                                        Resources <Chevron />
                                    </NavigationMenu.Trigger>
                                    <NavigationMenu.Content className="w-[min(760px,calc(100vw-4rem))] p-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <GroupLabel>Plan your project</GroupLabel>
                                                <ul className="space-y-0.5">
                                                    {RESOURCE_ITEMS.map((item) => <li key={item.href}><MenuItem item={item} pathname={pathname} /></li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <GroupLabel>Popular guides</GroupLabel>
                                                <ul className="space-y-1">
                                                    {POPULAR_GUIDES.map((g) => (
                                                        <li key={g.href}>
                                                            <NavigationMenu.Link asChild>
                                                                <Link href={g.href} className="block rounded-lg px-2.5 py-2 text-[14px] font-medium leading-snug text-foreground-secondary transition-colors hover:bg-background-secondary hover:text-foreground">
                                                                    {g.label}
                                                                </Link>
                                                            </NavigationMenu.Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                        <PanelFooter>
                                            <span className="text-foreground-secondary">Guides from the people who do the work.</span>
                                            <NavigationMenu.Link asChild>
                                                <Link href="/blog" className={footerLink}>All guides</Link>
                                            </NavigationMenu.Link>
                                        </PanelFooter>
                                    </NavigationMenu.Content>
                                </NavigationMenu.Item>

                                <NavigationMenu.Item>
                                    <NavigationMenu.Trigger className={triggerClass(sectionActive(pathname, 'company'))}>
                                        Company <Chevron />
                                    </NavigationMenu.Trigger>
                                    <NavigationMenu.Content className="w-[min(640px,calc(100vw-4rem))] p-6">
                                        <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                                            {COMPANY_ITEMS.map((item) => <li key={item.href}><MenuItem item={item} pathname={pathname} /></li>)}
                                        </ul>
                                        <PanelFooter>
                                            <span className="text-foreground-secondary">Talk to an engineer: hello@brynex.in</span>
                                            <a
                                                href={whatsappHref(WA_MESSAGE)}
                                                target="_blank"
                                                rel="noopener"
                                                onClick={() => trackEvent('whatsapp_click', { location: 'nav_company' })}
                                                className={footerLink}
                                            >
                                                WhatsApp {SITE_PHONE_DISPLAY}
                                            </a>
                                        </PanelFooter>
                                    </NavigationMenu.Content>
                                </NavigationMenu.Item>
                            </NavigationMenu.List>

                            <div className="absolute left-1/2 top-full flex -translate-x-1/2 justify-center pt-3">
                                <NavigationMenu.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-2xl border border-border bg-background-card shadow-[0_24px_60px_-12px_rgba(0,0,0,0.25)] transition-[width,height] duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 motion-reduce:transition-none" />
                            </div>
                        </NavigationMenu.Root>

                        {/* ===== Right side ===== */}
                        <div className="flex items-center gap-2">
                            <a
                                href={whatsappHref(WA_MESSAGE)}
                                target="_blank"
                                rel="noopener"
                                onClick={() => trackEvent('whatsapp_click', { location: 'header' })}
                                aria-label="Chat with Brynex Labs on WhatsApp"
                                className="hidden h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-secondary transition-colors hover:border-accent/40 hover:text-foreground xl:flex"
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                            </a>
                            <button
                                type="button"
                                onClick={() => openEstimate('Header CTA')}
                                className="hidden items-center gap-2 whitespace-nowrap rounded-button bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:inline-flex"
                            >
                                Get a free estimate
                            </button>
                            <button
                                type="button"
                                className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground lg:hidden"
                                onClick={() => setIsMobileOpen((v) => !v)}
                                aria-expanded={isMobileOpen}
                                aria-controls="mobile-menu"
                                aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
                            >
                                {isMobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ===== Mobile drawer ===== (always rendered, so its links are in the HTML) */}
                    <nav
                        id="mobile-menu"
                        aria-label="Mobile"
                        className={`fixed inset-x-0 bottom-0 top-16 flex-col overflow-hidden border-t border-border bg-background md:top-[72px] lg:hidden ${isMobileOpen ? 'flex' : 'hidden'}`}
                    >
                        <div className="flex-1 overflow-y-auto px-6 py-2">
                            {mobileSections.map((section) => {
                                const open = mobileSection === section.key;
                                return (
                                    <div key={section.key} className="border-b border-border">
                                        <button
                                            type="button"
                                            onClick={() => setMobileSection(open ? null : section.key)}
                                            aria-expanded={open}
                                            className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-foreground"
                                        >
                                            {section.label}
                                            <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                                        </button>
                                            <div className={open ? 'pb-4' : 'hidden'}>
                                                {section.groups.map((group) => (
                                                    <div key={group.title} className="mb-3">
                                                        <p className="mb-1 text-xs font-semibold text-foreground-muted">{group.title}</p>
                                                        <ul>
                                                            {group.items.map((item) => (
                                                                <li key={item.href}>
                                                                    <Link
                                                                        href={item.href}
                                                                        aria-current={isActivePath(pathname, item.href) ? 'page' : undefined}
                                                                        className="block rounded-lg py-2.5 text-[15px] text-foreground-secondary hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-accent"
                                                                    >
                                                                        {item.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                                {section.footer && (
                                                    <Link href={section.footer.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                                                        {section.footer.label}
                                                    </Link>
                                                )}
                                            </div>
                                    </div>
                                );
                            })}
                            <Link href="/pricing" className="block border-b border-border py-4 text-lg font-semibold text-foreground">Pricing</Link>
                        </div>
                        <div className="grid gap-3 border-t border-border bg-background px-6 py-4">
                            <button
                                type="button"
                                onClick={() => openEstimate('Mobile menu CTA')}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-button bg-accent px-5 py-3.5 font-semibold text-white"
                            >
                                Get a free estimate
                            </button>
                            <a
                                href={whatsappHref(WA_MESSAGE)}
                                target="_blank"
                                rel="noopener"
                                onClick={() => trackEvent('whatsapp_click', { location: 'mobile_menu' })}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-button border border-border px-5 py-3 font-semibold text-foreground"
                            >
                                <MessageCircle size={16} aria-hidden="true" /> WhatsApp {SITE_PHONE_DISPLAY}
                            </a>
                        </div>
                    </nav>
            </header>
        </>
    );
}
