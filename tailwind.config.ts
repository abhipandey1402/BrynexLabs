import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // The CSS variables hold comma-separated RGB triplets (e.g. "255, 255, 255"),
        // so the legacy rgba(..., alpha) form is required — the modern slash syntax
        // (rgb(var(--x) / a)) produces invalid CSS and renders transparent.
        background: {
          DEFAULT: 'rgba(var(--background), <alpha-value>)',
          secondary: 'rgba(var(--background-secondary), <alpha-value>)',
          tertiary: 'rgba(var(--background-tertiary), <alpha-value>)',
          card: 'rgba(var(--background-card), <alpha-value>)',
          'card-hover': 'rgba(var(--background-card-hover), <alpha-value>)',
        },
        foreground: {
          DEFAULT: 'rgba(var(--foreground), <alpha-value>)',
          secondary: 'rgba(var(--foreground-secondary), <alpha-value>)',
          muted: 'rgba(var(--foreground-muted), <alpha-value>)',
        },
        accent: {
          // Via the RGB triplet so opacity modifiers (bg-accent/10, border-accent/30, …)
          // actually compile — with a bare var(--accent) Tailwind silently drops them.
          // --accent-rgb is always set alongside --accent (see lib/serviceTheme.ts).
          DEFAULT: 'rgba(var(--accent-rgb), <alpha-value>)',
          light: 'var(--accent-light)',
          lighter: 'var(--accent-lighter)',
          dark: 'var(--accent-dark)',
        },
        chart: {
          DEFAULT: 'rgba(var(--chart), <alpha-value>)',
          accent: 'rgba(var(--chart-accent), <alpha-value>)',
        },
        run: {
          DEFAULT: 'rgba(var(--run), <alpha-value>)',
          guard: 'rgba(var(--run-guard), <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgba(var(--border))',
          hover: 'rgba(var(--border-hover))',
          accent: 'rgba(var(--border-accent))',
          'accent-hover': 'rgba(var(--border-accent-hover))',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        container: '1320px',
      },
      borderRadius: {
        'card': '16px',
        'button': '10px',
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        'stage': 'var(--shadow-stage)',
        'glow': 'none',
        'glow-strong': 'none',
        'button': 'none',
      },
      backgroundImage: {
        // The arrow on dropdowns, in a grey that reads on both themes.
        chevron: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23808898' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E")`,
        // One solid brand colour. The names stay so existing call sites keep working.
        'accent-gradient': 'linear-gradient(var(--accent), var(--accent))',
        'accent-gradient-subtle': 'linear-gradient(135deg, rgba(194, 65, 12, 0.15) 0%, rgba(245, 158, 11, 0.08) 100%)',
        'accent-glow': 'none',
        'accent-glow-strong': 'none',
        'hero-glow': 'none',
        'nav-gradient': 'linear-gradient(180deg, rgba(194, 65, 12, 0.08) 0%, transparent 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.5s ease-out forwards',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'marquee': 'marquee var(--marquee-duration, 40s) linear infinite',
        // AI product visuals (always paired with motion-safe: at the call site)
        'wave': 'wave 1.2s ease-in-out infinite',
        'flow': 'flow 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        'fill-line': 'fillLine 3.6s ease-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pop-in': 'popIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        'flow-y': 'flowY 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        'orbit': 'orbit 60s linear infinite',
        'orbit-reverse': 'orbit 60s linear infinite reverse',
        'sheen': 'sheen 5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        flow: {
          '0%': { left: '0%', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { left: '100%', opacity: '0' },
        },
        fillLine: {
          '0%': { transform: 'scaleX(0)' },
          '35%, 85%': { transform: 'scaleX(1)' },
          '100%': { transform: 'scaleX(1)', opacity: '0.35' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        flowY: {
          '0%': { top: '0%', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        sheen: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
};
export default config;
