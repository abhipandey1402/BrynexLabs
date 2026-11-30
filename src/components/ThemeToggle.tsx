'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle({ variant = 'default' }: { variant?: 'default' | 'onDark' } = {}) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // Avoid hydration mismatch

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="p-3 w-10 h-10" />;
    }

    return (
        <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={variant === 'onDark'
                ? 'flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15 transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C] [&_svg]:!text-[#FB923C]'
                : 'p-3 rounded-xl border border-border bg-background-card hover:bg-background-secondary transition-all'}
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-accent" />
            ) : (
                <Moon className="w-4 h-4 text-accent" />
            )}
        </button>
    );
}
