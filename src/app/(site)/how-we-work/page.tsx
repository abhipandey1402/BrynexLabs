import TopGlow from '@/components/TopGlow';
import { Metadata } from 'next';
import { DEFAULT_OG, twitterCard } from '@/lib/seo';
import FinalCTA from '@/components/sections/FinalCTA';
import SectionWrapper from '@/components/SectionWrapper';
import Engagement from '@/components/sections/Engagement';

export const metadata: Metadata = {
    twitter: twitterCard('Our software development process | Brynex Labs', 'Our software development process in 6 phases: discovery, architecture, weekly-demo sprints, testing, zero-downtime launch and scaling for AI and SaaS products.'),
    title: 'Our software development process | Brynex Labs',
    description: 'Our software development process in 6 phases: discovery, architecture, weekly-demo sprints, testing, zero-downtime launch and scaling for AI and SaaS products.',
    alternates: { canonical: '/how-we-work' },
    openGraph: {
        ...DEFAULT_OG,
        title: 'Our software development process | Brynex Labs',
        description: 'Our 6-phase agile software development process, from discovery and architecture to deployment and scaling.',
        url: '/how-we-work'
    }
};

const phases = [
    {
        title: 'Discovery',
        description: 'We talk to the people who will use it, look at what you already have and agree what success means. If the idea has a hole in it, this is where we say so.',
        items: ['Interviews with your team', 'Who uses it, and when', 'What competitors do', 'A review of existing code'],
    },
    {
        title: 'Planning and architecture',
        description: 'We draw the system before we build it, choose a stack your next engineer will know, and write down the plan with dates.',
        items: ['System diagrams', 'Database design', 'API contracts', 'A dated plan'],
    },
    {
        title: 'Build in weekly sprints',
        description: 'Senior engineers write the code and a second one reviews it. Every week you get a demo of what works, on a link you can open yourself.',
        items: ['A demo every week', 'Peer-reviewed code', 'Automated builds and releases', 'Progress you can check any day'],
    },
    {
        title: 'Testing and security',
        description: 'We test the main journeys end to end, try to break it under load and scan for security holes before real users arrive.',
        items: ['End-to-end tests', 'Security scans', 'Load tests', 'Edge cases on real devices'],
    },
    {
        title: 'Launch',
        description: 'We set up the cloud, the monitoring and the database moves, and keep a way back in case something goes wrong on the day.',
        items: ['Releases without downtime', 'Monitoring and alerts', 'Speed checks', 'A rollback plan'],
    },
    {
        title: 'Support and scaling',
        description: 'For 30 to 90 days after launch we fix, tune and answer questions. After that you can keep us on or run it yourself.',
        items: ['Error monitoring', 'New features', 'Lower running costs', 'Room to grow'],
    },
];

/** Each phase starts a little further right, so the page reads as a timeline. */
const OFFSET = ['lg:ml-0', 'lg:ml-[7%]', 'lg:ml-[14%]', 'lg:ml-[21%]', 'lg:ml-[28%]', 'lg:ml-[35%]'];

export default function HowWeWorkPage() {
    return (
        <div className="relative isolate pt-24 md:pt-32">
            <TopGlow />
            <SectionWrapper className="!pt-0">
                <h1 className="max-w-[14em] text-[2.6rem] font-medium leading-[1.02] !tracking-[-0.045em] text-foreground md:text-7xl">
                    A software development process that ships every week.
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-foreground-secondary md:text-xl md:leading-relaxed">
                    Six phases, from the first conversation to life after launch. We plan the system before we write code, then show
                    you working software every week.
                </p>

                <h2 className="sr-only">The six phases of a project</h2>
                <ol className="mt-16 space-y-14 md:mt-24 lg:space-y-10">
                    {phases.map((phase, index) => (
                        <li key={phase.title} className={`lg:w-[65%] ${OFFSET[index]}`}>
                            <span className={`block h-2 rounded-[5px] lg:h-7 ${index === phases.length - 1 ? 'bg-accent' : 'bg-foreground dark:bg-[#33405A]'}`} aria-hidden="true" />
                            <div className="mt-6 grid gap-5 md:grid-cols-12 md:gap-8">
                                <div className="md:col-span-7">
                                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-foreground">{phase.title}</h3>
                                    <p className="mt-3 leading-relaxed text-foreground-secondary">{phase.description}</p>
                                </div>
                                <ul className="space-y-1.5 text-foreground-secondary md:col-span-5 md:pt-1.5">
                                    {phase.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </SectionWrapper>

            <div id="engagement-models" className="scroll-mt-20">
                <Engagement />
            </div>
            <FinalCTA />
        </div>
    );
}
