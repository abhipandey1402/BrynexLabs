import { Suspense } from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import LoginForm from '@/components/admin/LoginForm';

export default function AdminLoginPage() {
    // On admin.<domain> "/" is the dashboard, so the way back must point at the main site.
    const host = headers().get('host') ?? '';
    const backHref = host.startsWith('admin.') ? `https://${host.replace(/^admin\./, '')}` : '/';

    return (
        <div className="flex min-h-screen flex-col px-6 py-6">
            <Link href={backHref} className="inline-flex min-h-[40px] items-center self-start text-sm font-medium text-foreground-secondary underline decoration-border underline-offset-4 hover:text-foreground">
                Back to the website
            </Link>
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center pb-24">
                <p className="mb-10 flex select-none items-baseline gap-2">
                    <span className="text-2xl font-extrabold tracking-tighter text-foreground">BRYNEX</span>
                    <span className="text-foreground-muted">Control</span>
                </p>
                <h1 className="text-3xl font-medium tracking-tight text-foreground">Sign in</h1>
                <p className="mb-8 mt-2 text-foreground-secondary">Leads, visitors and the website, in one place.</p>
                <Suspense>
                    <LoginForm />
                </Suspense>
            </main>
        </div>
    );
}
