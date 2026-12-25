import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import { getDbServices } from '@/lib/servicePageStore';
import { isDbConfigured } from '@/lib/mongodb';
import { services as staticServices } from '@/data/services';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
    const dbConfigured = isDbConfigured();
    let dbServices: Awaited<ReturnType<typeof getDbServices>> = [];
    let dbError: string | null = null;

    if (dbConfigured) {
        try {
            dbServices = await getDbServices();
        } catch {
            dbError = 'Could not reach MongoDB. Check that MONGODB_URI is correct and the database is online.';
        }
    }

    const dbSlugs = new Set(dbServices.map((s) => s.slug));
    const staticSlugs = new Set(staticServices.map((s) => s.slug));
    const overriddenCount = staticServices.filter((s) => dbSlugs.has(s.slug)).length;
    const cmsOnly = dbServices.filter((s) => !staticSlugs.has(s.slug));

    const stats = [
        { label: 'Service pages', value: staticServices.length + cmsOnly.length },
        { label: 'Edited here', value: dbServices.length },
        { label: 'Come with the site', value: staticServices.length, note: overriddenCount > 0 ? `${overriddenCount} edited here` : undefined },
    ];

    return (
        <AdminShell
            title="Service pages"
            actions={
                <Link href="/super-admin/services/new" className="inline-flex min-h-[40px] items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors">
                    New page
                </Link>
            }
        >
            {!dbConfigured && (
                <div className="mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm text-foreground-secondary">
                    <span className="font-bold text-amber-500">MongoDB is not configured.</span>{' '}
                    Add <code className="font-mono text-foreground">MONGODB_URI</code> to your environment to edit service pages from here.
                </div>
            )}
            {dbError && <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-500">{dbError}</div>}

            <div className="grid grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-10 mb-12">
                {stats.map((stat) => (
                    <div key={stat.label} className="border-t border-border pt-4">
                        <p className={`text-[2rem] font-medium leading-tight tracking-tight text-foreground`}>{stat.value}</p>
                        <p className="mt-1 text-sm text-foreground-secondary">
                            {stat.label}
                            {stat.note && <span className="text-foreground-muted">, {stat.note}</span>}
                        </p>
                    </div>
                ))}
            </div>

            <h2 className="text-xl font-medium text-foreground mb-1">All service pages</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-foreground-secondary mb-5">
                Change the words, colours and layout of each page. Saving makes a copy that replaces the original on the live site; <span className="font-bold text-foreground">Reset to code</span> inside the editor restores the original.
            </p>
            <div className="border-b border-border">
                {staticServices.map((service) => {
                    const customised = dbSlugs.has(service.slug);
                    return (
                        <div key={service.slug} className="flex flex-col gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                    <p className="font-medium truncate text-foreground">{service.shortTitle ?? service.title}</p>
                                    {customised && (
                                        <span className="shrink-0 text-sm font-medium text-accent">Edited here</span>
                                    )}
                                    {service.marketIN && (
                                        <span className="shrink-0 text-sm text-foreground-muted">India</span>
                                    )}
                                </div>
                                <p className="text-sm text-foreground-muted mt-0.5">/services/{service.slug}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <Link href={`/services/${service.slug}`} target="_blank" className="inline-flex min-h-[40px] items-center px-3 text-sm font-medium text-foreground-secondary hover:text-accent transition-colors">View</Link>
                                <Link href={`/super-admin/services/${service.slug}/edit`} className="inline-flex min-h-[40px] items-center rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:border-border-hover hover:bg-background-secondary transition-colors">Edit</Link>
                            </div>
                        </div>
                    );
                })}
            </div>

            {cmsOnly.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-xl font-medium text-foreground mb-1">Pages made here</h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-foreground-secondary mb-5">These exist only here, so deleting one removes it for good.</p>
                    <div className="border-b border-border">
                        {cmsOnly.map((service) => (
                            <div key={service.slug} className="flex flex-col gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="min-w-0">
                                    <p className="font-medium truncate text-foreground">{service.shortTitle ?? service.title}</p>
                                    <p className="text-sm text-foreground-muted mt-0.5">/services/{service.slug}</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <Link href={`/services/${service.slug}`} target="_blank" className="inline-flex min-h-[40px] items-center px-3 text-sm font-medium text-foreground-secondary hover:text-accent transition-colors">View</Link>
                                    <Link href={`/super-admin/services/${service.slug}/edit`} className="inline-flex min-h-[40px] items-center rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:border-border-hover hover:bg-background-secondary transition-colors">Edit</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </AdminShell>
    );
}
