import LoadingGyan from '@/components/admin/LoadingGyan';

/**
 * Instant skeleton shown while admin pages (force-dynamic, DB-backed)
 * render on the server — keeps navigation between sections feeling
 * immediate instead of frozen.
 */
export default function AdminLoading() {
    return (
        <div className="min-h-screen lg:flex lg:h-screen lg:overflow-hidden" aria-busy="true" aria-label="Loading">
            {/* Sidebar placeholder (desktop) */}
            <div className="hidden lg:flex flex-col w-64 shrink-0 h-screen border-r border-border bg-background">
                <div className="h-16 flex items-center px-6 border-b border-border">
                    <div className="h-5 w-28 rounded-md bg-background-secondary animate-pulse" />
                </div>
                <div className="px-3 py-5 space-y-6">
                    {[5, 2].map((count, section) => (
                        <div key={section} className="space-y-2">
                            <div className="h-2.5 w-16 mx-3 rounded bg-background-secondary animate-pulse" />
                            {Array.from({ length: count }).map((_, i) => (
                                <div key={i} className="h-10 rounded-lg bg-background-secondary/60 animate-pulse" />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile top bar placeholder */}
            <div className="lg:hidden sticky top-0 z-40 h-14 flex items-center px-4 border-b border-border bg-background">
                <div className="h-5 w-28 rounded-md bg-background-secondary animate-pulse" />
            </div>

            {/* Content placeholder */}
            <div className="flex-1 min-w-0 flex flex-col lg:h-screen">
                <div className="h-14 lg:h-16 flex items-center justify-between border-b border-border px-5 sm:px-8">
                    <div className="h-3.5 w-44 rounded bg-background-secondary animate-pulse" />
                    <div className="h-9 w-32 rounded-lg bg-background-secondary animate-pulse" />
                </div>
                <div className="space-y-10 px-5 py-8 sm:px-8">
                    <LoadingGyan />
                    <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 xl:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="space-y-3 border-t border-border pt-4">
                                <div className="h-3.5 w-24 animate-pulse rounded bg-background-secondary" />
                                <div className="h-8 w-20 animate-pulse rounded bg-background-secondary" />
                            </div>
                        ))}
                    </div>
                    <div className="border-b border-border">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="flex justify-between gap-8 border-t border-border py-5">
                                <div className="h-4 w-52 animate-pulse rounded bg-background-secondary" />
                                <div className="h-4 w-20 animate-pulse rounded bg-background-secondary" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
