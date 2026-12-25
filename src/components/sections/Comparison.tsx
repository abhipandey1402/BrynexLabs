import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

/** An honest side-by-side, as a real table so it reads well and is accessible. */
const rows: { label: string; freelancer: string; agency: string; brynex: string }[] = [
    {
        label: 'Who builds it',
        freelancer: 'One generalist, if they are available',
        agency: 'Often juniors, with an account manager in between',
        brynex: 'The senior engineers you speak to on the first call',
    },
    {
        label: 'How you pay',
        freelancer: 'By the hour, with no ceiling',
        agency: 'A retainer, or by the hour',
        brynex: 'A fixed price, paid by milestone',
    },
    {
        label: 'AI depth',
        freelancer: 'Varies widely',
        agency: 'Often a separate, newer team',
        brynex: 'We run AI in our own live product',
    },
    {
        label: 'Communication',
        freelancer: 'Depends on one person',
        agency: 'Through account managers',
        brynex: 'Straight to the engineers, with a demo every week',
    },
    {
        label: 'Code and IP',
        freelancer: 'Check the contract',
        agency: 'Usually yours after final payment',
        brynex: 'All yours, in your own repositories',
    },
];

export default function Comparison() {
    return (
        <SectionWrapper id="comparison" ariaLabel="Why choose Brynex Labs">
            <SectionHeader
                title="Why teams choose Brynex Labs"
                intro="Brynex Labs started in 2023 and stays small on purpose. This is how we compare with a freelancer or a traditional agency."
                action={{ label: 'About us', href: '/about' }}
            />

            {/* Phones: one card per criterion, so the Brynex answer is never scrolled off-screen. */}
            <ul className="space-y-4 md:hidden">
                {rows.map((row) => (
                    <li key={row.label} className="border-t border-border pt-5">
                        <h3 className="font-semibold text-foreground">{row.label}</h3>
                        <dl className="mt-3 space-y-2 text-sm">
                            <div className="flex gap-3"><dt className="w-24 shrink-0 text-foreground-muted">Freelancer</dt><dd className="text-foreground-secondary">{row.freelancer}</dd></div>
                            <div className="flex gap-3"><dt className="w-24 shrink-0 text-foreground-muted">Agency</dt><dd className="text-foreground-secondary">{row.agency}</dd></div>
                            <div className="flex gap-3 rounded-lg bg-accent/[0.07] p-2 -mx-2"><dt className="w-24 shrink-0 font-semibold text-accent">Brynex Labs</dt><dd className="font-medium text-foreground">{row.brynex}</dd></div>
                        </dl>
                    </li>
                ))}
            </ul>

            <div className="hidden overflow-x-auto border-t border-border md:block">
                <table className="w-full min-w-[720px] border-collapse text-left">
                    <caption className="sr-only">Brynex Labs compared with freelancers and traditional agencies</caption>
                    <thead>
                        <tr className="border-b border-border">
                            <th scope="col" className="w-[18%] p-5 text-sm font-medium text-foreground-muted sm:p-6"><span className="sr-only">Criteria</span></th>
                            <th scope="col" className="p-5 text-base font-medium text-foreground-secondary sm:p-6">Freelancer</th>
                            <th scope="col" className="p-5 text-base font-medium text-foreground-secondary sm:p-6">Traditional agency</th>
                            <th scope="col" className="p-5 text-base font-semibold text-accent sm:p-6">Brynex Labs</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.label} className="border-b border-border last:border-0">
                                <th scope="row" className="py-5 pr-5 align-top font-medium text-foreground sm:py-6">{row.label}</th>
                                <td className="p-5 align-top leading-relaxed text-foreground-secondary sm:p-6">{row.freelancer}</td>
                                <td className="p-5 align-top leading-relaxed text-foreground-secondary sm:p-6">{row.agency}</td>
                                <td className="p-5 align-top font-medium leading-relaxed text-foreground sm:p-6">{row.brynex}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </SectionWrapper>
    );
}
