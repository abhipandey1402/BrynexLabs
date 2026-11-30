import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import CustomAnalytics from '@/components/Analytics';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://brynex.in'),
  title: {
    default: 'AI & Software Development Company in India | Brynex Labs',
    template: '%s',
  },
  description:
    'Brynex Labs builds AI agents, RAG & LLM apps, SaaS products and MVPs for startups in India, the USA & UK. Senior engineers, pilots from ₹49,999, full IP.',
  applicationName: 'Brynex Labs',
  openGraph: {
    title: 'AI & Software Development Company in India | Brynex Labs',
    description:
      'Senior engineers who build AI agents, LLM apps, SaaS products and MVPs, and run their own live SaaS. Fixed-scope pilots from ₹49,999.',
    type: 'website',
    url: 'https://brynex.in',
    locale: 'en_US',
    siteName: 'Brynex Labs',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@brynexlabs',
    title: 'AI & Software Development Company in India | Brynex Labs',
    description:
      'Senior engineers who build AI agents, LLM apps, SaaS products and MVPs, and run their own live SaaS. Fixed-scope pilots from ₹49,999.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  } : undefined,
};

import { ThemeProvider } from '@/components/ThemeProvider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
      className={`${inter.className} bg-background text-foreground antialiased selection:bg-accent selection:text-white transition-colors duration-300`}
      suppressHydrationWarning
    >
        {/* Flag JS availability before paint so scroll-reveal only hides content
            when it can guarantee a reveal. No-JS agents/crawlers keep it visible. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <VercelAnalytics />
        <SpeedInsights />
        <CustomAnalytics />
      </body>
    </html>
  );
}
