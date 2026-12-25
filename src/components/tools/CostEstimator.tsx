'use client';

import { useMemo, useState } from 'react';
import ContactForm from '@/components/ContactForm';
import { trackEvent } from '@/lib/tracking';

/**
 * Indicative project estimator. Every number is anchored to a published
 * starting price (src/data/pricing.ts) and every adjustment is shown, so the
 * visitor can see exactly how the range was built. It is a ballpark, not a
 * quote: the fixed price comes after a scoping call.
 */

type ProjectType = 'agent' | 'chatbot' | 'mvp' | 'saas' | 'healthcare-app' | 'healthcare';

const PROJECT_TYPES: { id: ProjectType; label: string; base: number; baseLabel: string; weeks: [number, number]; need: string }[] = [
    { id: 'agent', label: 'AI agent / workflow automation', base: 49999, baseLabel: 'AI Agent Pilot from ₹49,999', weeks: [2, 4], need: 'ai-agent' },
    { id: 'chatbot', label: 'AI chatbot or RAG knowledge assistant', base: 49999, baseLabel: 'AI pilot from ₹49,999', weeks: [2, 4], need: 'genai-rag' },
    { id: 'mvp', label: 'MVP (web app)', base: 99999, baseLabel: 'Launch MVP from ₹99,999', weeks: [6, 10], need: 'mvp-saas' },
    { id: 'saas', label: 'Multi-tenant SaaS platform', base: 249999, baseLabel: 'SaaS Platform from ₹2,49,999', weeks: [12, 20], need: 'mvp-saas' },
    { id: 'healthcare-app', label: 'Focused healthcare app (booking, follow-up)', base: 99999, baseLabel: 'Launch MVP from ₹99,999', weeks: [6, 10], need: 'healthcare' },
    { id: 'healthcare', label: 'Hospital or multi-clinic platform', base: 249999, baseLabel: 'SaaS Platform from ₹2,49,999', weeks: [12, 20], need: 'healthcare' },
];

/**
 * A pilot covers one system. An agent or chatbot wired into several is priced as
 * the production build, whose published price already includes integrations.
 */
const PRODUCTION_AI = { base: 149999, baseLabel: 'Production AI Agent System from ₹1,49,999', weeks: [6, 10] as [number, number] };
const PRODUCTION_INTEGRATION_FACTOR: Record<string, number> = { '2-3': 1, '4+': 1.3 };

interface Option {
    id: string;
    label: string;
    /** Multiplier applied to the base price. */
    factor: number;
    /** Extra weeks added to the timeline. */
    weeks: number;
}

const QUESTIONS: { id: string; label: string; help: string; options: Option[] }[] = [
    {
        id: 'integrations',
        label: 'How many systems must it connect to?',
        help: 'CRM, ERP, payment gateway, WhatsApp, email, EHR, internal APIs…',
        options: [
            { id: '0-1', label: 'None or one', factor: 1, weeks: 0 },
            { id: '2-3', label: 'Two or three', factor: 1.3, weeks: 2 },
            { id: '4+', label: 'Four or more', factor: 1.7, weeks: 4 },
        ],
    },
    {
        id: 'platforms',
        label: 'Which platforms?',
        help: 'Web apps work on phones too. Native apps add a second codebase to build and test.',
        options: [
            { id: 'web', label: 'Web only', factor: 1, weeks: 0 },
            { id: 'web-mobile', label: 'Web + mobile apps', factor: 1.6, weeks: 4 },
        ],
    },
    {
        id: 'roles',
        label: 'How many kinds of users?',
        help: 'For example admin, staff and customers, each with their own screens and permissions.',
        options: [
            { id: 'one', label: 'One or two roles', factor: 1, weeks: 0 },
            { id: 'many', label: 'Three or more roles', factor: 1.2, weeks: 2 },
        ],
    },
    {
        id: 'autonomy',
        label: 'How much should the AI decide on its own?',
        help: 'Drafting for a person to approve is cheaper and safer than acting alone.',
        options: [
            { id: 'none', label: 'No AI needed', factor: 1, weeks: 0 },
            { id: 'assist', label: 'AI drafts, a person approves', factor: 1.15, weeks: 1 },
            { id: 'auto', label: 'AI acts on its own with guardrails', factor: 1.5, weeks: 3 },
        ],
    },
    {
        id: 'data',
        label: 'What state is your data in?',
        help: 'Scanned PDFs, spreadsheets and inconsistent records need a clean-up phase first.',
        options: [
            { id: 'clean', label: 'Clean and structured', factor: 1, weeks: 0 },
            { id: 'mixed', label: 'Mixed or messy', factor: 1.2, weeks: 2 },
        ],
    },
    {
        id: 'compliance',
        label: 'Any compliance needs?',
        help: 'Health, finance or personal data under the DPDP Act, audit trails, on-premise hosting.',
        options: [
            { id: 'standard', label: 'Standard', factor: 1, weeks: 0 },
            { id: 'regulated', label: 'Sensitive or regulated data', factor: 1.25, weeks: 2 },
        ],
    },
];

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
/** Round to the nearest ₹10,000 so the range doesn't look falsely precise. */
const round10k = (n: number) => Math.round(n / 10000) * 10000;

const isAIProject = (type: ProjectType) => type === 'agent' || type === 'chatbot';
/** "No AI needed" is the simplest answer for software, but not for an AI project. */
const optionLabel = (type: ProjectType, questionId: string, option: { id: string; label: string }) =>
    isAIProject(type) && questionId === 'autonomy' && option.id === 'none' ? 'AI answers or suggests, takes no action' : option.label;

export default function CostEstimator() {
    const [type, setType] = useState<ProjectType>('agent');
    const [answers, setAnswers] = useState<Record<string, string>>(() =>
        Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options[0].id])),
    );
    const [showForm, setShowForm] = useState(false);
    const [interacted, setInteracted] = useState(false);

    const selected = PROJECT_TYPES.find((p) => p.id === type)!;
    const isProductionAI = isAIProject(type) && answers.integrations !== '0-1';
    const project = useMemo(() => (isProductionAI ? { ...selected, ...PRODUCTION_AI } : selected), [isProductionAI, selected]);

    const result = useMemo(() => {
        let factor = 1;
        let extraWeeks = 0;
        const adjustments: { label: string; factor: number }[] = [];
        for (const q of QUESTIONS) {
            const picked = q.options.find((o) => o.id === answers[q.id]) ?? q.options[0];
            const opt = isProductionAI && q.id === 'integrations'
                ? { ...picked, factor: PRODUCTION_INTEGRATION_FACTOR[picked.id] ?? 1, weeks: picked.id === '4+' ? 2 : 0 }
                : picked;
            factor *= opt.factor;
            extraWeeks += opt.weeks;
            if (opt.factor !== 1) adjustments.push({ label: `${q.label.replace(/\?$/, '')}: ${opt.label}`, factor: opt.factor });
        }
        const low = Math.max(project.base, round10k(project.base * factor));
        const high = round10k(low * 1.5);
        return {
            low,
            high,
            weeksLow: project.weeks[0] + Math.round(extraWeeks * 0.6),
            weeksHigh: project.weeks[1] + extraWeeks,
            adjustments,
        };
    }, [answers, project, isProductionAI]);

    const touch = () => {
        if (!interacted) {
            setInteracted(true);
            trackEvent('estimator_start', { tool: 'software-cost-estimator' });
        }
    };

    const summary = [
        `Cost estimator: ${project.label}`,
        ...QUESTIONS.map((q) => {
            const picked = q.options.find((o) => o.id === answers[q.id]) ?? q.options[0];
            return `${q.label} ${optionLabel(type, q.id, picked)}`;
        }),
        `Indicative range: ${inr(result.low)} – ${inr(result.high)} + GST, ${result.weeksLow}–${result.weeksHigh} weeks`,
    ].join('\n');

    return (
        <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
                <fieldset>
                    <legend className="mb-3 text-base font-bold text-foreground">1. What are you building?</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                        {PROJECT_TYPES.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                aria-pressed={type === p.id}
                                onClick={() => { touch(); setType(p.id); setShowForm(false); }}
                                className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                                    type === p.id ? 'border-accent bg-accent/10 text-foreground' : 'border-border bg-background-card text-foreground-secondary hover:border-border-hover'
                                }`}
                            >
                                {p.label}
                                <span className="mt-1 block text-xs font-normal text-foreground-muted">{p.baseLabel}</span>
                            </button>
                        ))}
                    </div>
                </fieldset>

                {QUESTIONS.map((q, i) => (
                    <fieldset key={q.id}>
                        <legend className="text-base font-bold text-foreground">{i + 2}. {q.label}</legend>
                        <p className="mb-3 mt-1 text-sm text-foreground-muted">{q.help}</p>
                        <div className="flex flex-wrap gap-2">
                            {q.options.map((o) => (
                                <button
                                    key={o.id}
                                    type="button"
                                    aria-pressed={answers[q.id] === o.id}
                                    onClick={() => { touch(); setAnswers({ ...answers, [q.id]: o.id }); setShowForm(false); }}
                                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                        answers[q.id] === o.id ? 'border-accent bg-accent/10 text-accent' : 'border-border bg-background-card text-foreground-secondary hover:border-border-hover'
                                    }`}
                                >
                                    {optionLabel(type, q.id, o)}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>

            <section aria-label="Your estimate" className="lg:col-span-5">
                <div className="sticky top-28 rounded-2xl border border-border bg-background-card p-7" aria-live="polite">
                    <p className="text-xs font-bold text-accent">Your indicative range</p>
                    <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                        {inr(result.low)} – {inr(result.high)}
                    </p>
                    <p className="mt-1 text-sm text-foreground-secondary">+ GST · about {result.weeksLow}–{result.weeksHigh} weeks to launch</p>

                    <div className="mt-6 border-t border-border pt-5 text-sm">
                        <p className="font-semibold text-foreground">How we got there</p>
                        <ul className="mt-3 space-y-2 text-foreground-secondary">
                            <li className="flex justify-between gap-4"><span>Starting point: {project.baseLabel}</span></li>
                            {result.adjustments.length === 0 && <li>No adjustments: the simplest version of this project.</li>}
                            {result.adjustments.map((a) => (
                                <li key={a.label} className="flex justify-between gap-4">
                                    <span>{a.label}</span>
                                    <span className="shrink-0 font-semibold text-foreground">&times;{a.factor}</span>
                                </li>
                            ))}
                            <li className="text-xs text-foreground-muted">The upper end allows for scope found during discovery. LLM, hosting and paid-API costs are extra, at cost.</li>
                        </ul>
                    </div>

                    {!showForm ? (
                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(true);
                                trackEvent('estimator_complete', { tool: 'software-cost-estimator', type, low: result.low, high: result.high });
                            }}
                            className="mt-6 w-full rounded-lg bg-accent px-6 py-4 font-bold text-white transition-colors hover:bg-accent-hover"
                        >
                            Turn this into a fixed quote
                        </button>
                    ) : (
                        <div className="mt-6 border-t border-border pt-6">
                            <p className="mb-4 text-sm text-foreground-secondary">
                                We&apos;ll review your answers and reply within 2 hours (8 am–11 pm IST) with a firmer number. Free, no obligation.
                            </p>
                            <ContactForm defaultNeed={project.need} contextNote={summary} submitLabel="Send me a fixed quote" />
                        </div>
                    )}
                    <p className="mt-4 text-xs leading-relaxed text-foreground-muted">
                        Indicative only, built from Brynex Labs&apos; published prices for India. Outside India, we quote one fixed price in USD. Your fixed price comes after a free 30-minute scoping call.
                    </p>
                </div>
            </section>
        </div>
    );
}
