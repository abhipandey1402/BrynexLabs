/** @type {import('next').NextConfig} */

// Defense-in-depth response headers applied to every route. The CSP is
// intentionally permissive on inline/eval (Next.js hydration + next-themes +
// JSON-LD need inline), but still locks down object/base/form/frame vectors —
// a meaningful upgrade over having no policy at all. A nonce-based strict CSP
// is the next hardening step.
const securityHeaders = [
    {
        key: 'Content-Security-Policy',
        value: [
            "default-src 'self'",
            // Analytics vendors must be allow-listed here or the browser silently
            // drops their scripts and beacons (GA4 recorded nothing on brynex.in
            // until these were added).
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.clarity.ms https://connect.facebook.net https://va.vercel-scripts.com",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: https:",
            "font-src 'self' data:",
            "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://c.bing.com https://www.facebook.com https://connect.facebook.net",
            "frame-ancestors 'self'",
            "base-uri 'self'",
            "form-action 'self'",
            "object-src 'none'",
            'upgrade-insecure-requests',
        ].join('; '),
    },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
    poweredByHeader: false,

    async headers() {
        return [
            {
                source: '/:path*',
                headers: securityHeaders,
            },
        ];
    },

    async redirects() {
        // Retired service pages merged into AI-Native Software Engineering
        const retiredServiceSlugs = [
            'custom-software-development',
            'saas-product-engineering',
            'cloud-infrastructure',
            'web-mobile-development',
            'application-modernization',
        ];

        const retiredServiceRedirects = retiredServiceSlugs.map((slug) => ({
            source: `/services/${slug}`,
            destination: '/services/ai-native-software-engineering',
            permanent: true,
        }));

        // Retired placeholder case studies replaced by real client work.
        const retiredCaseStudyRedirects = [
            { source: '/case-studies/echopad-medical-data-management', destination: '/case-studies/regortalent-ai-recruitment-platform' },
            { source: '/case-studies/enterprise-saas-scalability-overhaul', destination: '/case-studies/exampapers-ai-exam-prep-platform' },
        ].map(({ source, destination }) => ({ source, destination, permanent: true }));

        return [
            {
                source: '/in/services/:slug',
                destination: '/services/:slug',
                permanent: true,
            },
            // Defensive redirects for commonly-guessed legal URLs that would 404.
            { source: '/privacy-policy', destination: '/privacy', permanent: true },
            { source: '/terms-of-service', destination: '/terms', permanent: true },
            // Section parents that have child pages but no index of their own.
            { source: '/tools', destination: '/tools/software-cost-estimator', permanent: false },
            { source: '/industries', destination: '/industries/healthcare', permanent: false },
            { source: '/authors', destination: '/about', permanent: false },
            ...retiredServiceRedirects,
            ...retiredCaseStudyRedirects,
        ];
    },
};

export default nextConfig;
