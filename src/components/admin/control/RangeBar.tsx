'use client';

import { useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const DAYS = [
    { value: '7', label: '7 days' },
    { value: '30', label: '30 days' },
    { value: '90', label: '90 days' },
    { value: '365', label: '12 months' },
];
const MARKETS = [
    { value: 'all', label: 'Everywhere' },
    { value: 'in', label: 'India' },
    { value: 'abroad', label: 'Abroad' },
];

/** The period and market every number on the page uses. Kept in the address, so a view can be bookmarked. */
export default function RangeBar({ days, market }: { days: number; market: string }) {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();
    const [pending, start] = useTransition();

    const set = (key: string, value: string) => {
        const next = new URLSearchParams(params.toString());
        next.set(key, value);
        next.delete('n');
        start(() => router.replace(`${pathname}?${next}`, { scroll: false }));
    };
    const group = (label: string, options: typeof DAYS, value: string, key: string) => (
        <div role="group" aria-label={label} className="flex rounded-lg border border-border p-0.5">
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    aria-pressed={o.value === value}
                    onClick={() => set(key, o.value)}
                    className={`min-h-[36px] whitespace-nowrap rounded-md px-2.5 text-sm sm:px-3 font-medium transition-colors ${
                        o.value === value ? 'bg-foreground text-background' : 'text-foreground-secondary hover:text-foreground'
                    }`}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
    return (
        <div className={`mb-10 flex flex-wrap gap-3 transition-opacity ${pending ? 'opacity-50' : ''}`} aria-busy={pending}>
            {group('Period', DAYS, String(days), 'days')}
            {group('Market', MARKETS, market, 'market')}
        </div>
    );
}
