import { CLINIZY_GREEN_TEXT } from '../ClinizyLogo';
import type { CaseStudyAgent } from '@/data/case-studies';

function StatusBadge({ status }: { status: NonNullable<CaseStudyAgent['status']> }) {
    const live = status === 'Live';
    const early = status === 'Early access';
    return (
        <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                live ? CLINIZY_GREEN_TEXT : early ? 'border-accent/30 bg-accent/10 text-accent' : 'border-border text-foreground-muted'
            }`}
            style={live ? { borderColor: 'rgba(26,107,60,0.35)', backgroundColor: 'rgba(26,107,60,0.08)' } : undefined}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-[#1A6B3C] dark:bg-[#2E9B59]' : early ? 'bg-accent' : 'bg-foreground-muted/60'}`} aria-hidden="true" />
            {status}
        </span>
    );
}

/**
 * The AI agents (or AI pipeline stages) behind a case study. Each card says
 * what the agent does and the control that keeps it safe, because that second
 * line is what a buyer of AI agents actually needs to see.
 */
export default function AgentCards({ agents, className = '', compact = false }: { agents: CaseStudyAgent[]; className?: string; compact?: boolean }) {
    // Compact: two columns at most, for use inside a narrower panel.
    const cols = compact ? 'md:grid-cols-2' : `sm:grid-cols-2 ${agents.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`;
    return (
        <ul className={`grid gap-x-10 gap-y-12 ${cols} ${className}`}>
            {agents.map((agent) => (
                <li key={agent.name} className="flex flex-col border-t border-border pt-5">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-foreground-secondary">
                        {agent.status && <StatusBadge status={agent.status} />}
                        {agent.kind}
                    </span>
                    <h3 className="mt-3 flex flex-wrap items-baseline gap-x-2 text-xl tracking-[-0.02em] font-medium tracking-tight text-foreground">
                        {agent.nameHi && (
                            <span lang="hi" className="text-accent">
                                {agent.nameHi}
                            </span>
                        )}
                        {agent.name}
                    </h3>
                    <p className="text-foreground-muted">{agent.role}</p>
                    <p className="mt-3 leading-relaxed text-foreground-secondary">{agent.does}</p>
                    <p className="mt-4 leading-relaxed text-foreground-secondary">
                        <span className="font-medium text-foreground">Safeguard: </span>
                        {agent.safeguard}
                    </p>
                </li>
            ))}
        </ul>
    );
}
