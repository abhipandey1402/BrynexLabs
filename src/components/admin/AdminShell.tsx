import AdminSidebar from './AdminSidebar';
import { countNewLeads } from '@/lib/contactStore';
import { PulseProvider } from './control/Pulse';

interface AdminShellProps {
    /** Current section name, shown in the header breadcrumb. */
    title: string;
    /** Rendered on the right side of the header — primary page actions. */
    actions?: React.ReactNode;
    children: React.ReactNode;
}

/**
 * Shared chrome for authenticated super-admin pages.
 * App-shell layout: sidebar and the page header stay pinned; only the
 * content pane scrolls (desktop). On mobile the header is sticky under
 * the top bar and the document scrolls naturally.
 */
export default async function AdminShell({ title, actions, children }: AdminShellProps) {
    const adminEmail = process.env.ADMIN_EMAIL;
    const newLeads = await countNewLeads();

    return (
        <PulseProvider>
            <div className="min-h-screen lg:flex lg:h-screen lg:overflow-hidden">
                <AdminSidebar newLeads={newLeads} adminEmail={adminEmail} />
                <div className="flex min-w-0 flex-1 flex-col lg:h-screen">
                    {/* Same height as the sidebar's brand row, so the two lines meet. */}
                    <header className="sticky top-14 z-30 border-b border-border bg-background lg:static">
                        <div className="flex min-h-[56px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-16">
                            <h1 className="min-w-0 truncate text-lg font-medium tracking-tight text-foreground">{title}</h1>
                            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
                        </div>
                    </header>
                    <main className="flex-1 lg:overflow-y-auto">
                        <div className="max-w-[1400px] px-5 py-8 sm:px-8">{children}</div>
                    </main>
                </div>
            </div>
        </PulseProvider>
    );
}
