import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/** An honest side-by-side, as a real table so it reads well and is accessible. */
const rows: { label: string; freelancer: string; agency: string; brynex: string }[] = [
    {
        label: 'Who builds it',
        freelancer: 'One generalist, if they are available',
        agency: 'Often junior developers behind account managers',
        brynex: 'Senior engineers, the same people you speak to',
    },
    {
        label: 'How you pay',
        freelancer: 'Hourly, open-ended',
        agency: 'Retainers or time-and-materials',
        brynex: 'Fixed scope and price, billed by milestone',
    },
    {
        label: 'AI depth',
        freelancer: 'Varies widely',
        agency: 'Often a separate, newer team',
        brynex: 'Agents, RAG and evaluations in production',
    },
    {
        label: 'Communication',
        freelancer: 'Depends on one person',
        agency: 'Through account managers',
        brynex: 'Direct line to engineers, weekly demos',
    },
    {
        label: 'Code and IP',
        freelancer: 'Check the contract',
        agency: 'Usually yours after final payment',
        brynex: '100% yours, in your own repositories',
    },
];

export default function Comparison() {
    return (
        <SectionWrapper id="comparison" ariaLabel="Why choose Brynex Labs">
            <SectionHeader
                title="Why teams choose Brynex Labs"
                intro="How working with us compares with hiring a freelancer or a traditional agency."
            />

            {/* Phones: one card per criterion, so the Brynex answer is never scrolled off-screen. */}
            <ul className="space-y-4 md:hidden">
                {rows.map((row) => (
                    <li key={row.label} className="rounded-2xl border border-border bg-background-card p-5">
                        <h3 className="font-semibold text-foreground">{row.label}</h3>
                        <dl className="mt-3 space-y-2 text-sm">
                            <div className="flex gap-3"><dt className="w-24 shrink-0 text-foreground-muted">Freelancer</dt><dd className="text-foreground-secondary">{row.freelancer}</dd></div>
                            <div className="flex gap-3"><dt className="w-24 shrink-0 text-foreground-muted">Agency</dt><dd className="text-foreground-secondary">{row.agency}</dd></div>
                            <div className="flex gap-3 rounded-lg bg-accent/[0.07] p-2 -mx-2"><dt className="w-24 shrink-0 font-semibold text-accent">Brynex Labs</dt><dd className="font-medium text-foreground">{row.brynex}</dd></div>
                        </dl>
                    </li>
                ))}
            </ul>

            <div className="hidden overflow-x-auto rounded-3xl border border-border bg-background-card md:block">
                <table className="w-full min-w-[720px] border-collapse text-left">
                    <caption className="sr-only">Brynex Labs compared with freelancers and traditional agencies</caption>
                    <thead>
                        <tr className="border-b border-border">
                            <th scope="col" className="w-[18%] p-5 text-sm font-medium text-foreground-muted sm:p-6"><span className="sr-only">Criteria</span></th>
                            <th scope="col" className="p-5 text-sm font-semibold text-foreground-secondary sm:p-6">Freelancer</th>
                            <th scope="col" className="p-5 text-sm font-semibold text-foreground-secondary sm:p-6">Traditional agency</th>
                            <th scope="col" className="bg-accent/[0.06] p-5 text-sm font-semibold text-accent sm:p-6">Brynex Labs</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.label} className="border-b border-border last:border-0">
                                <th scope="row" className="p-5 align-top text-sm font-semibold text-foreground sm:p-6">{row.label}</th>
                                <td className="p-5 align-top text-sm leading-relaxed text-foreground-secondary sm:p-6">{row.freelancer}</td>
                                <td className="p-5 align-top text-sm leading-relaxed text-foreground-secondary sm:p-6">{row.agency}</td>
                                <td className="bg-accent/[0.06] p-5 align-top text-sm font-medium leading-relaxed text-foreground sm:p-6">{row.brynex}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </SectionWrapper>
    );
}
