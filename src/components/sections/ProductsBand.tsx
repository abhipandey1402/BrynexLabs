import Link from 'next/link';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { BrowserFrame } from '../DeviceFrame';
import { CLINIZY } from '@/data/products';

const LINK = 'font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent';

/** Our own product: one large real screenshot and what it taught us. */
export default function ProductsBand() {
    const dashboard = CLINIZY.screenshots.dashboard;

    return (
        <SectionWrapper id="products" ariaLabel="Our product">
            <SectionHeader
                title="We run our own software too"
                intro="Clinizy Care is hospital software for Indian clinics. We designed it, built it and keep it running, so we know what happens after launch day."
            />

            {dashboard && (
                <div className="overflow-hidden border-b border-border md:max-h-[600px]">
                    <BrowserFrame shot={dashboard} address="clinizy.in/dashboard" sizes="(min-width: 1320px) 1320px, 100vw" className="w-full" />
                </div>
            )}

            <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10">
                <p className="text-lg leading-relaxed text-foreground-secondary md:col-span-7">
                    One patient record runs through 21 modules, from the front desk to pharmacy and billing, with 28
                    automations and screens in English, Hindi and Hinglish. SayRx, its AI prescription writer, is live as a
                    paid add-on.
                </p>
                <div className="flex flex-wrap gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
                    <Link href="/products/clinizy-care" className={LINK}>How we built Clinizy Care</Link>
                    <a href={CLINIZY.homeUrl} target="_blank" rel="noopener" className={LINK}>Visit clinizy.in</a>
                </div>
            </div>
        </SectionWrapper>
    );
}
