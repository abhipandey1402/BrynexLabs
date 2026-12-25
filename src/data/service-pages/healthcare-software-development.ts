import type { ServiceDetail } from '../services';
import { sectionsWithCustom } from './section-order';

const service: ServiceDetail = {
    slug: 'healthcare-software-development',
    title: 'Healthcare software development company that runs its own HMS',
    shortTitle: 'Healthcare Software Development',
    badge: 'Healthcare Apps, EMR & HMS Development',
    description:
        'Brynex Labs is a healthcare software and app development company in India. We build healthcare apps, telemedicine apps, EMR software and custom hospital management software for hospital groups, clinic chains and health-tech startups, and we built and run Clinizy Care. Custom builds start at ₹99,999, India-hosted and DPDP-aligned by default.',
    cardDescription:
        'Healthcare apps, telemedicine, EMR and custom HMS from the team that runs Clinizy Care. DPDP-aligned, India-hosted, from ₹99,999.',
    seo: {
        title: 'Healthcare Software Development Company | We Run Our Own HMS',
        metaDescription:
            'Healthcare software development company in India for healthcare apps, telemedicine, EMR and custom HMS, from the team that builds and runs Clinizy Care.',
    },
    hook:
        'We build healthcare software and we run it. Our own HMS, Clinizy Care, handles OPD queues, GST billing, prescriptions, pharmacy, IPD and lab for Indian clinics. Hospital groups and health-tech companies get custom apps, EMR and telemedicine systems designed on the same lessons.',
    answerSummary:
        'Brynex Labs is a healthcare software development company in India. We do healthcare app development, telemedicine app development, EMR software development and custom hospital management software for hospital groups, clinic chains and health-tech startups in India, the US and the UK. A focused MVP, such as a booking or follow-up app, starts at ₹99,999 (6–10 weeks). A multi-module platform starts at ₹2,49,999 (3–5 months), plus GST. Clinics that need ready-made software can use our Clinizy Care, from ₹1,499 a month plus GST.',
    metrics: [
        { value: '21', label: 'Modules in our own HMS' },
        { value: '₹99,999', label: 'Custom builds from' },
        { value: '100%', label: 'Code & IP ownership' },
    ],
    problemHeading: 'Why healthcare software projects stall',
    problemSummary:
        "Result: software the front desk works around, numbers the owner can't trust, and a compliance story nobody can explain to an auditor.",
    challenges: [
        "Off-the-shelf HMS that doesn't fit how your OPD, pharmacy or branches actually run",
        'Vendors who have never handled a clinical audit trail, GST on a pharmacy bill or a Hindi-speaking front desk',
        'Patient data spread across spreadsheets, paper registers and WhatsApp chats, with no audit trail',
        "The DPDP Act's core obligations commence in May 2027; most hospital systems lack consent or deletion workflows",
        "ABDM and NABH come up constantly, with few straight answers on what software can and can't do",
    ],
    solutions: [
        'Healthcare apps, EMR and custom HMS on one patient record across reception, doctor, pharmacy, lab and IPD',
        'Indian billing done right: GST by place of supply, exempt consultations, MRP-inclusive pharmacy and financial-year invoice numbers',
        'WhatsApp Business API for reminders, reports and recalls, with approved English and Hindi templates, opt-outs and quiet hours',
        'DPDP-aligned handling: AWS Mumbai hosting, role-based access, two-factor sign-in, audit trails, export and deletion',
        'Data models built for ABDM integration readiness, plus timestamped audit, medication and lab records that ease NABH documentation',
        'English, Hindi and Hinglish interfaces, with a test that fails the build if a translation is missing',
    ],
    subServices: {
        heading: 'Healthcare software development services',
        subheading: 'Built for Indian care settings first, with the controls international clients expect.',
        items: [
            {
                title: 'Healthcare app development',
                intro: 'Patient, doctor and staff apps on web and mobile:',
                points: [
                    'iOS and Android apps in React Native or Flutter, sharing one backend with the web app',
                    'Online booking, OTP sign-in, reports and prescriptions for patients',
                    'Doctor and staff apps for rounds, queues and approvals',
                    'Hindi and English interfaces, and screens that work on low-cost phones',
                ],
            },
            {
                title: 'Telemedicine app development',
                intro: "Remote care within India's rules:",
                points: [
                    'Video consults with booking and online payment',
                    'Patient identification and consent records, per the Telemedicine Practice Guidelines (2020)',
                    'E-prescriptions and follow-ups delivered on WhatsApp',
                    'A fallback to an audio call when the patient\'s connection cannot hold video',
                ],
            },
            {
                title: 'EMR software development (EMR / EHR)',
                intro: 'Clinical records doctors will actually use:',
                points: [
                    'Structured visit notes, vitals, history and allergies',
                    'Templates per specialty, and e-prescriptions with ICD-10 diagnosis codes',
                    'AI-drafted notes that a doctor reviews before signing',
                    'Records shaped around HL7 FHIR resources for ABDM readiness',
                ],
            },
            {
                title: 'Custom hospital management software development',
                intro: 'For hospitals and nursing homes:',
                points: [
                    'OPD queue, appointments and waiting-room token displays',
                    'IPD admissions, bed map and discharge summaries',
                    'Pharmacy inventory by batch and expiry, with MRP pricing',
                    'Lab orders and results flagged against reference ranges',
                ],
            },
            {
                title: 'Clinic management software development',
                intro: 'For clinic chains and specialty practices:',
                points: [
                    'Multi-branch setup with a branch switcher and central reports',
                    'GST billing, dues tracking and daily cash reports',
                    'Follow-up recalls and refill reminders that run on their own',
                    'WhatsApp reminders, queue updates and report delivery',
                ],
            },
            {
                title: 'Healthcare AI and automation',
                intro: 'AI with a clinician in the loop:',
                points: [
                    'Clinical notes drafted from dictation, reviewed before signing',
                    'Front-desk, reminder and recall automation',
                    "Pharmacy demand forecasting from the clinic's own prescribing",
                    'Owner reports where every figure comes from a database query',
                ],
            },
        ],
    },
    customSections: [
        {
            id: 'custom-hms-from-clinizy',
            layout: 'cards',
            heading: 'Custom hospital management software, based on how we built Clinizy Care',
            subheading:
                'Clinizy Care is our own HMS, live with 21 modules on one patient record. These are the decisions from that build that we bring to a custom one. Your system is written for you, and you own the code.',
            items: [
                {
                    title: 'One patient record first',
                    description:
                        'Reception, doctor, pharmacy, lab and IPD all read and write the same record. We build that record, the roles and the audit trail before any module, because retrofitting them later means rewriting every screen.',
                },
                {
                    title: 'A queue that updates itself',
                    description:
                        'In Clinizy Care the OPD queue is pushed to reception, the consulting room and the waiting-room TV at the same moment. The TV shows patient initials only. Walk-ins and appointments share one queue.',
                },
                {
                    title: 'Billing that survives an audit',
                    description:
                        'Amounts are held in paise as whole numbers. CGST and SGST or IGST follow the place of supply, consultations can be exempt, pharmacy MRP is tax-inclusive, and a finalised bill cannot be edited.',
                },
                {
                    title: 'Pharmacy, IPD and lab on the same data',
                    description:
                        'Stock is tracked by batch and expiry. Beds are shown on a live map. Lab results are flagged against reference ranges. Pharmacy dispenses against the prescription, and the bill picks up each line without anyone typing it twice.',
                },
                {
                    title: 'Messages through a queue',
                    description:
                        'WhatsApp messages, emails, PDFs and reports leave through queues with retries, so a slow provider never slows the front desk. Quiet hours, opt-outs and daily caps are enforced by the platform.',
                },
                {
                    title: 'Isolation, roles and three languages',
                    description:
                        'Every clinic\'s data is scoped by a guard on every database query that returns nothing when no clinic is set. Access is role-based with two-factor sign-in. The interface ships in English, Hindi and Hinglish.',
                },
            ],
        },
    ],
    theme: {
        sections: sectionsWithCustom([{ id: 'custom-hms-from-clinizy', after: 'subServices', background: 'default' }]),
    },
    processHeading: 'How we build healthcare software',
    processSummary:
        'A focused clinic, patient or telemedicine MVP fits in 6–10 weeks. A multi-module HMS for a hospital group runs 3–5 months or more, released module by module.',
    process: [
        {
            title: 'Week 1: Workflow discovery',
            description:
                'With your reception, doctors, pharmacy and owner, we map how a patient moves from registration to billing. We find where minutes and money leak before anyone writes a spec.',
        },
        {
            title: 'Week 2: Compliance and data design',
            description:
                'A data inventory, the fiduciary and processor split, a role matrix, audit and retention rules, the hosting region, and the scope of any ABDM, lab or insurance integration.',
        },
        {
            title: 'Weeks 3–4: Prototype the busiest screens',
            description:
                'The OPD queue, the prescription and the bill come first. We test them with the staff who use them at 11 am on a Monday.',
        },
        {
            title: 'Build sprints with weekly demos',
            description:
                'We build the shared patient record, roles and audit trail first, then modules in order of impact. You see a working demo every week on staging, with fictional data.',
        },
        {
            title: 'Go-live: migration, parallel run and training',
            description:
                'We migrate existing records, run the new system alongside the old one for a short period, and train staff in English or Hindi before the switch-over.',
        },
        {
            title: 'After launch: support and audit evidence',
            description:
                '30 or 90 days of support depending on the build, plus audit-log reports and a change log your quality and compliance teams can use.',
        },
    ],
    targetAudience: {
        for: [
            "Hospital groups and clinic chains whose workflows off-the-shelf HMS can't fit",
            'Health-tech startups building a healthcare app, an EMR or a telemedicine product',
            'Diagnostic labs and pharmacy chains that need custom integrations',
            'US and UK healthcare companies that want a senior India team with HIPAA-style controls',
            'Hospitals preparing for DPDP Act obligations and NABH documentation',
        ],
        notFor: [
            'A single clinic that needs standard HMS features (Clinizy Care, from ₹1,499/month + GST, fits better)',
            'You need an ABDM-certified product live next month',
            'You are building a regulated medical device or diagnostic algorithm',
            'No clinician or administrator can give us time each week',
        ],
    },
    pricing: {
        heading: 'Healthcare software development cost in India',
        subheading:
            'Fixed-scope, milestone-billed pricing for custom builds. These are our India prices, plus 18% GST. Outside India you get one fixed quote in USD. Need ready-made clinic software instead? Clinizy Care starts at ₹1,499/month + GST.',
        tiers: [
            {
                name: 'Launch MVP',
                tagline: 'A focused clinic, telemedicine or patient app',
                priceLabel: 'Starting at',
                price: '₹99,999',
                priceIN: '₹99,999',
                period: '/project',
                features: [
                    'One core clinical or patient workflow',
                    'Web app with staff and admin roles',
                    'India hosting, audit trail & role-based access',
                    'Live in 6–10 weeks',
                    '30 days of post-launch support',
                ],
                buttonText: 'Scope my healthcare MVP',
            },
            {
                name: 'SaaS Platform',
                tagline: 'A multi-module HMS or multi-clinic platform',
                priceLabel: 'Starting at',
                price: '₹2,49,999',
                priceIN: '₹2,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'One shared patient record across modules',
                    'Multi-tenant or multi-branch architecture',
                    'GST billing, pharmacy & lab modules',
                    'WhatsApp, English & Hindi interfaces',
                    'Live in 3–5 months · 90 days support',
                ],
                buttonText: 'Plan my platform',
            },
            {
                name: 'Enterprise',
                tagline: 'Hospital groups and integration-heavy builds',
                priceLabel: 'Custom scope',
                price: 'Custom',
                features: [
                    'Multi-site rollouts for hospital groups',
                    'Integrations with lab systems, PACS or a legacy HIS',
                    'ABDM integration readiness & FHIR data mapping',
                    'DPDP Act controls & audit evidence',
                    'Dedicated senior team & SLAs',
                ],
                buttonText: 'Talk to an architect',
            },
        ],
        assurances: [
            'NDA before you share any patient data',
            'India hosting on AWS Mumbai by default',
            'Milestone billing · GST extra',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why choose Brynex as your healthcare software development company',
        items: [
            {
                title: 'We built and run an HMS',
                description:
                    "Clinizy Care has 21 modules on one patient record and 28 built-in automations. We operate it in production, so we've already met the edge cases your project will hit.",
            },
            {
                title: 'Indian healthcare, not translated US templates',
                description:
                    'GST on pharmacy bills, Hindi and Hinglish front desks, WhatsApp-first patients and multi-branch clinics. We design for how Indian care settings really work.',
            },
            {
                title: 'Straight about compliance',
                description:
                    'We say DPDP-aligned, not compliant, because the hospital stays the data fiduciary. ABDM is integration readiness until certification is complete. We never claim a certificate we do not hold.',
            },
            {
                title: 'Senior engineers only',
                description:
                    '5+ senior engineers with 4+ years of average experience. The engineers who scope your HMS are the ones who build it.',
            },
            {
                title: 'A clinician stays in the loop',
                description:
                    'AI drafts and proposes. A doctor, pharmacist or owner confirms before anything is signed, ordered or sent to a patient.',
            },
        ],
    },
    comparison: {
        heading: 'How we compare with typical healthcare software vendors',
        rows: [
            { typical: 'One compliance slide for every country', ours: 'DPDP and NABH documentation in India, HIPAA-style controls for US clients, mapped to features' },
            { typical: '"ABDM compliant" with no certificate behind it', ours: 'ABDM described as readiness until certification is complete' },
            { typical: 'Generic billing that gets GST wrong', ours: 'GST by place of supply, exempt consults, MRP-inclusive pharmacy' },
            { typical: 'English-only screens', ours: 'English, Hindi and Hinglish, tested for missing strings' },
            { typical: 'Data hosted wherever is cheapest', ours: 'AWS Mumbai by default, with an audit trail on every change' },
            { typical: 'A portfolio of projects they no longer run', ours: 'A live HMS we operate every day' },
        ],
    },
    techStack: [
        { name: 'Next.js', icon: 'Next' },
        { name: 'React', icon: 'Re' },
        { name: 'TypeScript', icon: 'TS' },
        { name: 'Node.js', icon: 'Node' },
        { name: 'MongoDB', icon: 'MDB' },
        { name: 'PostgreSQL', icon: 'PG' },
        { name: 'Redis', icon: 'Rd' },
        { name: 'Zod', icon: 'Zod' },
        { name: 'AWS (Mumbai)', icon: 'AWS' },
        { name: 'Amazon SQS', icon: 'SQS' },
        { name: 'React Native', icon: 'RN' },
        { name: 'Flutter', icon: 'Fl' },
        { name: 'WhatsApp Cloud API', icon: 'WA' },
        { name: 'HL7 FHIR', icon: 'FHIR' },
        { name: 'Jest', icon: 'Jest' },
        { name: 'Docker', icon: 'Dk' },
        { name: 'GitHub Actions', icon: 'CI' },
        { name: 'Razorpay', icon: 'Rzp' },
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
    ],
    faqs: [
        {
            question: 'How much does healthcare software development cost in India?',
            answer:
                'A focused healthcare MVP, such as a booking or follow-up web app, starts at ₹99,999. A multi-module HMS or multi-clinic platform starts at ₹2,49,999, and hospital-group or integration-heavy projects are quoted on scope. All prices exclude 18% GST. Integrations, the number of modules, data migration and compliance work decide the final figure, which you get as a fixed quote within 72 hours.',
        },
        {
            question: 'Do you build healthcare mobile apps for iOS and Android?',
            answer:
                'Yes. We build patient, doctor and staff apps in React Native, or Flutter where it suits the project, sharing one backend with the web app. That covers OTP sign-in, booking, payments, push notifications and app store submission. One honest note: our own product, Clinizy Care, runs in the browser and has no native app, because clinic staff work at a desk.',
        },
        {
            question: 'How much does a healthcare or telemedicine app cost to build?',
            answer:
                'A focused patient web app with one core workflow, such as booking or follow-up, starts at ₹99,999 plus GST and takes 6–10 weeks. A telemedicine app is quoted on scope, because video consults, payments, a doctor app, lab or pharmacy integrations and data migration each add work. Our healthcare app development cost guide, linked at the end of this page, breaks the figure down by feature.',
        },
        {
            question: 'Should we build custom software or use Clinizy Care?',
            answer:
                "Use Clinizy Care if you run a clinic, nursing home or small hospital (up to about 50 beds) with standard needs. That means OPD, billing, pharmacy, IPD, lab and WhatsApp, from ₹1,499 a month plus GST, ready today. Hire Brynex for a custom build when you run a hospital group with unusual workflows, need deep integrations, or are building your own health-tech product.",
        },
        {
            question: 'How long does it take to build hospital management software?',
            answer:
                'A focused clinic or telemedicine MVP takes 6–10 weeks. A multi-module HMS with OPD, billing, pharmacy, lab and IPD takes 3–5 months, released module by module so staff start on the busiest areas first. Data migration from an existing system and staff training add time, and both are planned into the schedule from week one.',
        },
        {
            question: 'Is the software you build DPDP Act compliant?',
            answer:
                'We build software aligned with the DPDP Act, but no vendor can make you compliant. The hospital or clinic is usually the data fiduciary and stays responsible. We ship the controls the Act and the DPDP Rules, 2025 point to: India hosting, encryption, role-based access, logs, breach-response support, and export and deletion. The core obligations commence in May 2027.',
        },
        {
            question: 'Do you support ABDM and ABHA integration?',
            answer:
                "We design for ABDM integration readiness. ABHA capture, FHIR-shaped health records and consent-based sharing (the M1 to M3 milestones) are scoped per project. Clinizy Care's own ABDM integration is in sandbox with certification in progress, so we describe it as roadmap, not compliance. We won't call your product ABDM-certified until the National Health Authority's process is actually complete.",
        },
        {
            question: 'Can your software help with NABH accreditation?',
            answer:
                'Software can support NABH readiness, but it cannot earn accreditation for you. Assessors look at processes and records, so we make evidence easy to produce. That means an audit trail on every change, role-based access, consent records, timestamped medication and lab history, and exportable reports. Your quality team still runs the accreditation itself.',
        },
        {
            question: 'Do you build to HIPAA for US healthcare clients?',
            answer:
                "We build HIPAA-style controls for US clients: encryption in transit and at rest, least-privilege access, audit logs, a US hosting region and signed confidentiality terms. We don't claim HIPAA certification, because no official HIPAA certification exists, and we don't hold SOC 2 or ISO certifications. If your compliance team needs a Business Associate Agreement, we discuss it during scoping.",
        },
        {
            question: 'Where is patient data hosted?',
            answer:
                'For Indian clients, patient data stays in India on AWS ap-south-1 (Mumbai), the same region Clinizy Care runs in. US and UK clients get a region close to their patients. Access is role-based with two-factor sign-in, data is encrypted in transit, and every change is written to an audit trail. We can also deploy into your own AWS account.',
        },
        {
            question: 'Can you integrate WhatsApp for reminders and reports?',
            answer:
                'Yes. We integrate directly with the WhatsApp Cloud API, the same way Clinizy Care does. That includes approved utility templates in English and Hindi, a queue with retries and dead-letter handling, signed webhooks, quiet hours and opt-outs. Patients get reminders, queue updates, reports and follow-ups on the app they already use, and you see the delivery status of every message.',
        },
        {
            question: 'Which tech stack do you use for healthcare software?',
            answer:
                'We typically use Next.js and TypeScript on the front end, Node.js APIs, and MongoDB or PostgreSQL depending on how structured the clinical data is, all on AWS. Slow work such as WhatsApp messages, PDFs and reports runs through SQS queues. Mobile apps use React Native, or Flutter where it suits the project. Where interoperability matters, we shape records around HL7 FHIR resources. Every choice is documented.',
        },
        {
            question: 'Who owns the code and the patient data?',
            answer:
                'You own 100% of the code and IP, and patient data belongs to your organisation, never to us. We sign an NDA and a data processing agreement before touching real records. We use fictional data for development and demos, and hand over source code, infrastructure access and documentation on final payment.',
        },
        {
            question: 'What support do you provide after go-live?',
            answer:
                'Launch builds include 30 days of support and platform builds include 90, covering bugs, fixes and help through the first weeks of real patient traffic. A parallel run and staff training happen before the switch-over. After that, you can keep us for new modules and integrations, or move the system to your own team with a full handover.',
        },
        {
            question: 'What are your payment terms?',
            answer:
                'Milestone billing tied to delivered work. A first payment books the team, then payments follow milestones such as the approved prototype, each module going live and the final handover. Indian invoices carry 18% GST, payable by bank transfer or UPI. Hosting and WhatsApp messaging are billed at cost, and the milestone split is written into your proposal.',
        },
    ],
    customCta: {
        title: 'Planning custom healthcare software?',
        subtitle:
            'Tell us about your hospital, clinic group or product. An engineer who works on Clinizy Care will tell you whether to build or buy, with a fixed quote within 72 hours.',
        buttonText: 'Get a free estimate',
        bullets: [
            'Built by the team that runs a live HMS',
            'DPDP-aligned and India-hosted by default',
            'Fixed price from ₹99,999, 100% IP ownership',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'Healthcare app development cost in India', href: '/blog/healthcare-app-development-cost-india', description: 'What a healthcare app or HMS costs to build, from our own Clinizy Care build.' },
        { label: 'AI in healthcare', href: '/industries/healthcare', description: 'The healthcare AI we have shipped, with live and roadmap labelled.' },
        { label: 'Clinizy Care', href: '/products/clinizy-care', description: 'Ready-made hospital management software, from ₹1,499/month + GST.' },
        { label: 'Clinizy Care case study', href: '/case-studies/clinizy-care', description: 'How we built and run a multi-tenant hospital SaaS.' },
        { label: 'Healthcare AI platform case study', href: '/case-studies/healthcare-ai-platform-agent-roadmap', description: 'Five healthcare products, the AI inside them, and the roadmap ahead.' },
        { label: 'The DPDP Act for health-tech builders', href: '/blog/dpdp-act-health-tech-builders', description: 'Each obligation mapped to an engineering control.' },
        { label: 'GST billing engine lessons', href: '/blog/gst-billing-engine-lessons-clinics', description: 'What we learned building GST billing for clinics.' },
        { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development', description: 'Patient messaging and AI chatbots on your own WhatsApp number.' },
    ],
};

export default service;
