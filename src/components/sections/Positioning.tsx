import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import StudioFacts from '../StudioFacts';

const PRINCIPLES = [
    { title: 'Senior people only', body: 'The engineers who scope your project are the ones who build it.' },
    { title: 'Fixed price, written down', body: 'Scope, timeline and cost agreed before work starts.' },
    { title: 'Built like owners', body: 'We run our own live product, so we design for running cost and reliability.' },
    { title: 'Yours to keep', body: 'Code in your repositories, documentation and a clean handover.' },
];

export default function Positioning() {
    return (
        <SectionWrapper id="about" ariaLabel="About Brynex Labs">
            <SectionHeader
                title="A small senior team that also runs its own product"
                intro="Brynex Labs was founded in 2023 in India. We build software for clients in India, the US and the UK, and we build and operate our own SaaS, so we know what production really asks of a system."
                action={{ label: 'About us', href: '/about' }}
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <StudioFacts className="lg:col-span-6" />

                <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-6">
                    {PRINCIPLES.map((p) => (
                        <li key={p.title} className="border-l-2 border-accent/60 pl-5">
                            <h3 className="font-semibold text-foreground">{p.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">{p.body}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <p className="mt-12 text-sm text-foreground-muted">
                Our own product is <Link href="/products/clinizy-care" className="font-semibold text-foreground hover:text-accent">Clinizy Care</Link>, hospital software for Indian clinics, which we build and run ourselves.
            </p>
        </SectionWrapper>
    );
}
