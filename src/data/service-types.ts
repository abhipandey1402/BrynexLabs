/**
 * Service-page types and theme helpers. Kept separate from the service data
 * (services.ts) so client components can import them without bundling every
 * service page's copy into the browser.
 */

export interface ServiceDetail {
    slug: string;
    title: string;
    description: string;
    shortTitle?: string;
    cardDescription?: string;
    seo: {
        title: string;
        metaDescription: string;
    };
    challenges: string[];
    solutions: string[];
    techStack: { name: string; icon: string }[];
    faqs: { question: string; answer: string }[];
    metrics?: { value: string; label: string }[];
    hook?: string;
    badge?: string;
    /**
     * 2–4 sentence answer-first summary shown under the hero ("Quick answer").
     * Written to be quotable verbatim by search snippets and AI assistants:
     * what the service is, who it is for, price from, timeline.
     */
    answerSummary?: string;
    /** Internal links rendered as a "Related" block (services, case studies, guides). */
    relatedLinks?: { label: string; href: string; description?: string }[];
    problemHeading?: string;
    problemSummary?: string;
    processHeading?: string;
    processSummary?: string;
    subServices?: {
        heading: string;
        subheading?: string;
        items: { title: string; intro?: string; points: string[] }[];
    };
    whyUs?: {
        heading: string;
        items: { title: string; description: string }[];
    };
    comparison?: {
        heading: string;
        rows: { typical: string; ours: string }[];
    };
    pricing?: {
        heading: string;
        subheading?: string;
        tiers: {
            name: string;
            tagline?: string;
            priceLabel?: string;
            price: string;
            priceIN?: string;
            period?: string;
            features: string[];
            highlighted?: boolean;
            buttonText: string;
        }[];
        assurances?: string[];
    };
    /**
     * India-market copy and pricing overrides. These are now rendered on the
     * canonical /services/[slug] page; legacy /in/services/[slug] URLs redirect.
     */
    marketIN?: {
        seo?: { title: string; metaDescription: string };
        hook?: string;
        pricingSubheading?: string;
        assurances?: string[];
        ctaSubtitle?: string;
        pricingNote?: string;
        faqs?: { question: string; answer: string }[];
    };
    process?: { title: string; description: string }[];
    targetAudience?: { for: string[]; notFor: string[] };
    testimonial?: { quote: string; author: string; role: string; avatar?: string };
    customCta?: { title: string; subtitle: string; buttonText: string; bullets?: string[] };
    /**
     * Presentation config edited from the super-admin Design panel. Optional:
     * code-defined services omit it and fall back to DEFAULT_SERVICE_THEME, so
     * the look is unchanged until an admin customises it.
     */
    theme?: ServiceTheme;
    /**
     * Admin-authored blocks beyond the built-in sections. Each is placed in the
     * section order (theme.sections) by its id, so it can be reordered, hidden,
     * and re-backgrounded exactly like a built-in section.
     */
    customSections?: CustomSection[];
}

/** On-brand layouts a custom section can use. */
export type CustomSectionLayout = 'text' | 'cards' | 'list' | 'cta';

export interface CustomSection {
    /** Stable id, referenced from theme.sections. Format: "custom-<token>". */
    id: string;
    layout: CustomSectionLayout;
    /** Small uppercase label above the heading (optional). */
    eyebrow?: string;
    heading?: string;
    subheading?: string;
    /** Body copy for 'text' and 'cta' layouts (blank lines separate paragraphs). */
    body?: string;
    /** Cards ('cards') or checklist lines ('list'). */
    items?: { title: string; description?: string }[];
    /** CTA button label for the 'cta' layout. */
    buttonText?: string;
}

export const CUSTOM_SECTION_LAYOUTS: { value: CustomSectionLayout; label: string; hint: string }[] = [
    { value: 'text', label: 'Text block', hint: 'Heading + paragraphs, centered.' },
    { value: 'cards', label: 'Card grid', hint: 'Heading + a grid of titled cards.' },
    { value: 'list', label: 'Checklist', hint: 'Heading + a two-column ticked list.' },
    { value: 'cta', label: 'CTA banner', hint: 'Accent banner with a button.' },
];

/** True when a section-order key refers to a custom section rather than a built-in. */
export function isCustomSectionKey(key: string): boolean {
    return key.startsWith('custom-');
}

/** Body sections that can be reordered, hidden, or re-backgrounded per service. */
export type ServiceSectionKey =
    | 'metrics'
    | 'problem'
    | 'solutions'
    | 'subServices'
    | 'process'
    | 'targetAudience'
    | 'pricing'
    | 'whyUs'
    | 'testimonial'
    | 'techStack'
    | 'comparison'
    | 'faqs';

export type HeroLayout = 'centered' | 'split' | 'minimal';
export type ServiceButtonStyle = 'gradient' | 'solid' | 'outline';
export type ServiceDensity = 'compact' | 'comfortable' | 'spacious';
export type SectionBackground = 'default' | 'secondary' | 'muted' | 'accent';

export interface ServiceSectionConfig {
    /** A built-in ServiceSectionKey, or a custom section id ("custom-…"). */
    key: string;
    visible: boolean;
    /** Surface tint behind the section; 'default' is the page background. */
    background?: SectionBackground;
}

export interface ServiceTheme {
    /** Hex (e.g. "#C2410C"). Overrides --accent for this page only. */
    accentColor?: string;
    /** Optional lighter gradient stop; derived from accentColor when omitted. */
    accentLight?: string;
    heroLayout?: HeroLayout;
    buttonStyle?: ServiceButtonStyle;
    density?: ServiceDensity;
    /** Section order + visibility + per-section background. */
    sections?: ServiceSectionConfig[];
}

/**
 * Canonical section order with human labels and the default surface tint each
 * section ships with today — so an un-customised page looks exactly as it does
 * now, and the admin's per-section choice overrides only when changed.
 */
export const SERVICE_SECTIONS: { key: ServiceSectionKey; label: string; defaultBackground: SectionBackground }[] = [
    { key: 'metrics', label: 'Metrics', defaultBackground: 'default' },
    { key: 'problem', label: 'The Problem', defaultBackground: 'muted' },
    { key: 'solutions', label: 'How We Solve It', defaultBackground: 'default' },
    { key: 'subServices', label: 'Sub-Services', defaultBackground: 'muted' },
    { key: 'process', label: 'Process / Methodology', defaultBackground: 'secondary' },
    { key: 'targetAudience', label: 'Who This Is For', defaultBackground: 'default' },
    { key: 'pricing', label: 'Pricing', defaultBackground: 'default' },
    { key: 'whyUs', label: 'Why Us', defaultBackground: 'secondary' },
    { key: 'testimonial', label: 'Testimonial', defaultBackground: 'default' },
    { key: 'techStack', label: 'Tech Stack', defaultBackground: 'default' },
    { key: 'comparison', label: 'Comparison Table', defaultBackground: 'default' },
    { key: 'faqs', label: 'FAQs', defaultBackground: 'secondary' },
];

export const DEFAULT_SERVICE_THEME: Required<Omit<ServiceTheme, 'accentColor' | 'accentLight'>> = {
    heroLayout: 'centered',
    buttonStyle: 'gradient',
    density: 'comfortable',
    sections: SERVICE_SECTIONS.map((s) => ({ key: s.key, visible: true, background: s.defaultBackground })),
};

/**
 * Merge a (possibly partial) theme onto the defaults and reconcile the section
 * list: saved built-in/custom keys keep their order, visibility, and background;
 * any built-in or custom section missing from the saved list is appended visible
 * so the page never silently drops a section. `customIds` are the ids of the
 * service's custom sections — passed in because they live outside the theme.
 */
export function resolveServiceTheme(theme?: ServiceTheme, customIds: string[] = []): Required<ServiceTheme> {
    const saved = theme?.sections ?? DEFAULT_SERVICE_THEME.sections;
    const validKeys = new Set<string>([...SERVICE_SECTIONS.map((d) => d.key), ...customIds]);
    const seen = new Set(saved.map((s) => s.key));
    const sections: ServiceSectionConfig[] = [
        ...saved.filter((s) => validKeys.has(s.key)),
        ...SERVICE_SECTIONS.filter((d) => !seen.has(d.key)).map((d) => ({ key: d.key, visible: true, background: d.defaultBackground })),
        ...customIds.filter((id) => !seen.has(id)).map((id) => ({ key: id, visible: true, background: 'default' as SectionBackground })),
    ];
    return {
        accentColor: theme?.accentColor ?? '',
        accentLight: theme?.accentLight ?? '',
        heroLayout: theme?.heroLayout ?? DEFAULT_SERVICE_THEME.heroLayout,
        buttonStyle: theme?.buttonStyle ?? DEFAULT_SERVICE_THEME.buttonStyle,
        density: theme?.density ?? DEFAULT_SERVICE_THEME.density,
        sections,
    };
}
