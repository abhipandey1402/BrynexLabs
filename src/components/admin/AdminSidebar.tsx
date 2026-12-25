'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import LogoutButton from './LogoutButton';
import { LiveCount, useBase } from './control/Pulse';

interface AdminSidebarProps {
    newLeads?: number;
    adminEmail?: string;
}

const SITE_URL = process.env.NODE_ENV === 'production' ? 'https://brynex.in' : '/';

/** Lucide outlines, one stroke width. */
const icon = (paths: React.ReactNode) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
);
const ICONS = {
    overview: icon(<><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>),
    leads: icon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
    visitors: icon(<><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></>),
    sources: icon(<><path d="M6 3v12" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M18 9a9 9 0 0 1-9 9" /></>),
    pages: icon(<path d="M3 4h18l-7 9v6l-4 2v-8Z" />),
    articles: icon(<><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M15 2v5h5" /><path d="M16 13H8" /><path d="M16 17H8" /></>),
    services: icon(<><path d="M12 2 2 7l10 5 10-5-10-5Z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></>),
};

const SECTIONS: { label: string; items: { sub: string; label: string; icon: keyof typeof ICONS; badge?: 'leads' }[] }[] = [
    {
        label: 'Leads',
        items: [
            { sub: '', label: 'Overview', icon: 'overview' },
            { sub: '/leads', label: 'Leads', icon: 'leads', badge: 'leads' },
            { sub: '/visitors', label: 'Visitors', icon: 'visitors' },
            { sub: '/sources', label: 'Sources', icon: 'sources' },
            { sub: '/pages', label: 'Funnel and pages', icon: 'pages' },
        ],
    },
    {
        label: 'Website',
        items: [
            { sub: '/posts', label: 'Articles', icon: 'articles' },
            { sub: '/services', label: 'Service pages', icon: 'services' },
        ],
    },
];

export default function AdminSidebar({ newLeads = 0, adminEmail }: AdminSidebarProps) {
    const pathname = usePathname();
    const base = useBase();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const hrefFor = (sub: string) => `${base}${sub}` || '/';
    const isActive = (sub: string) =>
        sub === '' ? pathname === (base || '/') : pathname === `${base}${sub}` || pathname.startsWith(`${base}${sub}/`);

    useEffect(() => {
        if (!drawerOpen) return;
        const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false); };
        window.addEventListener('keydown', close);
        return () => window.removeEventListener('keydown', close);
    }, [drawerOpen]);

    const nav = (
        <nav aria-label="Admin" className="flex-1 space-y-7 overflow-y-auto px-3 py-5">
            {SECTIONS.map((section) => (
                <div key={section.label}>
                    <p className="mb-1.5 px-3 text-sm text-foreground-muted">{section.label}</p>
                    <ul className="space-y-0.5">
                        {section.items.map((item) => {
                            const active = isActive(item.sub);
                            return (
                                <li key={item.sub || 'overview'}>
                                    <Link
                                        href={hrefFor(item.sub)}
                                        onClick={() => setDrawerOpen(false)}
                                        aria-current={active ? 'page' : undefined}
                                        className={`flex min-h-[40px] items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                                            active ? 'bg-foreground text-background' : 'text-foreground-secondary hover:bg-background-secondary hover:text-foreground'
                                        }`}
                                    >
                                        {ICONS[item.icon]}
                                        {item.label}
                                        {item.badge === 'leads' && newLeads > 0 && (
                                            <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-xs font-semibold tabular-nums text-white">
                                                {newLeads > 99 ? '99+' : newLeads}<span className="sr-only"> new</span>
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    );

    const footer = (
        <div className="space-y-3 border-t border-border px-3 py-4">
            <LiveCount onNavigate={() => setDrawerOpen(false)} />
            <div className="flex items-center justify-between gap-2 px-3">
                <span className="min-w-0 truncate text-sm text-foreground-muted" title={adminEmail}>{adminEmail}</span>
                <ThemeToggle />
            </div>
            <div className="flex items-center justify-between gap-2 px-3">
                <a href={SITE_URL} target="_blank" rel="noopener" className="text-sm font-medium text-foreground-secondary underline decoration-border underline-offset-4 hover:text-foreground">Open the website</a>
                <LogoutButton />
            </div>
        </div>
    );

    const brand = (
        <Link href={hrefFor('')} className="flex select-none items-baseline gap-2" onClick={() => setDrawerOpen(false)}>
            <span className="text-lg font-extrabold tracking-tighter text-foreground">BRYNEX</span>
            <span className="text-sm text-foreground-muted">Control</span>
        </Link>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden lg:flex flex-col w-64 shrink-0 sticky top-0 h-screen border-r border-border bg-background">
                <div className="h-16 flex items-center px-6 border-b border-border">{brand}</div>
                {nav}
                {footer}
            </aside>

            {/* Mobile top bar */}
            <header className="lg:hidden sticky top-0 z-40 h-14 flex items-center justify-between px-4 border-b border-border bg-background">
                {brand}
                <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    aria-label="Open admin menu"
                    className="relative p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-secondary transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" />
                    </svg>
                    {newLeads > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" aria-hidden />}
                </button>
            </header>

            {/* Mobile drawer */}
            <div className={`lg:hidden fixed inset-0 z-50 ${drawerOpen ? '' : 'pointer-events-none'}`} aria-hidden={!drawerOpen} inert={drawerOpen ? undefined : ('' as unknown as boolean)}>
                <div
                    className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setDrawerOpen(false)}
                    aria-hidden
                />
                <div className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col bg-background border-r border-border shadow-2xl transition-transform duration-300 ease-out ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                        <div className="h-14 flex items-center justify-between px-4 border-b border-border">
                            {brand}
                            <button
                                type="button"
                                onClick={() => setDrawerOpen(false)}
                                aria-label="Close admin menu"
                                className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-secondary transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        {nav}
                        {footer}
                    </div>
                </div>
        </>
    );
}
