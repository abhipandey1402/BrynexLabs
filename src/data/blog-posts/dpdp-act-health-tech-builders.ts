import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: 'dpdp-act-health-tech-builders',
    title: 'DPDP Act for Healthcare: A Health-Tech Builder\'s Guide to the Rules, Deadlines and Controls',
    seoTitle: 'DPDP Act for Healthcare: A Health-Tech Builder\'s Guide',
    excerpt: 'The DPDP Act and Rules, 2025 turn privacy into a product spec for healthcare software: itemised notices, withdrawable consent, security safeguards, 72-hour breach reports and 90-day rights requests. Most duties commence on 13 May 2027. Here is each one mapped to an engineering control.',
    author: 'Abhi Pandey',
    date: 'Sep 30, 2026',
    readTime: '12 min read',
    category: 'Engineering',
    seoDescription: 'DPDP Act and Rules 2025 for health-tech: who is the data fiduciary, consent, 72-hour breach reporting, ₹250 crore penalties and the May 2027 deadline.',
    relatedServices: ['healthcare-software-development', 'ai-native-software-engineering'],
    techTags: ['DPDP Act', 'DPDP Rules 2025', 'Health-tech', 'Data privacy', 'Access control', 'Audit logging', 'Breach response'],
    publishedAt: '2026-09-30T07:30:00.000Z',
    updatedAt: '2026-11-24T06:30:00.000Z',
    status: 'published',
    content: `<p>The DPDP Act applies to healthcare software as soon as it handles a patient's digital personal data, and for builders it reads like a product spec. The DPDP Rules, 2025 require itemised notices, consent as easy to withdraw as to give, minimum security safeguards, a breach report to the Data Protection Board within 72 hours and working rights requests. Most duties commence on 13 May 2027. Below, each obligation is mapped to an engineering control, with an honest account of what Clinizy Care has built.</p>

<p><em>This is an engineering guide, not legal advice. We quote official texts and named secondary sources; how they apply to your organisation is a question for your lawyer.</em></p>

<h2>Key takeaways</h2>
<ul>
<li><strong>The main date is 13 May 2027.</strong> Notice, consent, security, breach, retention, children's data and rights duties commence then. The Consent Manager phase began on 13 November 2026.</li>
<li><strong>Health data is not a separate legal category.</strong> One standard covers all digital personal data, but health records are where a breach does the most harm.</li>
<li><strong>The clinic is usually the Data Fiduciary.</strong> A software vendor is its Data Processor and cannot take over the clinic's liability.</li>
<li><strong>Rule 6 reads like an engineering checklist:</strong> encryption or masking, access control, logs, backups, one-year log retention and processor contracts. The penalty ceiling for failing it is ₹250 crore.</li>
<li><strong>Retention and erasure collide in healthcare.</strong> Deletion logic must know which medical and tax records the law requires you to keep.</li>
</ul>

<h2>Key terms</h2>
<p><strong>A Data Fiduciary</strong> is any person or organisation that, alone or with others, decides the purpose and means of processing personal data. When a clinic uses practice software, the clinic is usually the Data Fiduciary for patient records.</p>
<p><strong>A Data Processor</strong> is any person or organisation that processes personal data on behalf of a Data Fiduciary, such as a software vendor hosting a clinic's records. The fiduciary stays responsible for compliance.</p>
<p><strong>A Consent Manager</strong> is an entity registered with the Data Protection Board that gives people a single, interoperable platform to give, manage, review and withdraw consent. It is separate from ABDM's health-record consent manager.</p>
<p><strong>A Significant Data Fiduciary</strong> is a Data Fiduciary the central government notifies based on factors such as the volume and sensitivity of the data it processes. It must appoint a Data Protection Officer and an independent auditor and run periodic impact assessments.</p>

<h2>What is the DPDP Act timeline for healthcare?</h2>
<p>The Act is Act No. 22 of 2023, enacted on 11 August 2023. Most of it sat dormant until the <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">Digital Personal Data Protection Rules, 2025</a> were notified in the Gazette dated 13 November 2025, announced by PIB on 14 November. PIB's <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">backgrounder on the Rules</a> says the consultation drew 6,915 inputs and that the Rules set an 18-month phased compliance period.</p>
<table>
<thead>
<tr><th>Date</th><th>What comes into force</th><th>What it means for builders</th></tr>
</thead>
<tbody>
<tr><td>11 August 2023</td><td>The Act is enacted</td><td>Nothing operative yet</td></tr>
<tr><td>13 November 2025 (Gazette date; PIB announced 14 November)</td><td>Definitions, the Data Protection Board and the penalty framework</td><td>The Board exists; product duties do not bite yet</td></tr>
<tr><td>13 November 2026 (commenced)</td><td>Registration of Consent Managers (Rule 4)</td><td>Consent platforms can register; per <a href="https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss">King, Stubb &amp; Kasiva</a>, they must be Indian companies with a net worth of at least ₹2 crore</td></tr>
<tr><td>13 May 2027</td><td>Rules 3, 5-16, 22 and 23: notice, security safeguards, breach intimation, retention, children's data, rights and grievances</td><td>Everything in the rest of this post</td></tr>
</tbody>
</table>
<h3>Where the sources disagree</h3>
<p>Three points need checking before you lock a plan. First, the notification date: the Gazette is dated 13 November 2025 and PIB says "notified on 14 November", and law firms use both. Second, a DPDP (Removal of Difficulties) Order, 2026, issued on 5 October and gazetted on 7 October 2026, changed wording in sections 9(1) and 10(2)(c)(ii), according to <a href="https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/">India Briefing</a>. The same report gives 13 March 2027 for sections 9 and 10, which conflicts with the 13 May 2027 date other sources give.</p>
<p>Third, MeitY consulted in January 2026 on compressing some timelines, reportedly for Significant Data Fiduciaries; the sources we checked do not confirm a final outcome. Treat meity.gov.in as the authority and recheck before each planning cycle. One more scope note for clinics moving off paper: under section 3, data collected on paper and digitised later is also covered.</p>

<h2>Who is the Data Fiduciary when a clinic uses your software?</h2>
<p>Usually the clinic. The <strong>Data Fiduciary</strong> decides the purpose and means of processing; a <strong>Data Processor</strong> processes on its behalf; the <strong>Data Principal</strong> is the patient (or, for a child, the parent or guardian). A <strong>Significant Data Fiduciary</strong> is notified by the government and must appoint a Data Protection Officer and an independent auditor.</p>
<p>Under section 8(1), the fiduciary is responsible for compliance "irrespective of any agreement to the contrary", including for processing its processor does. It may use a processor only under a valid contract, and Rule 6 requires that contract to cover reasonable security safeguards.</p>
<p>So we choose our words carefully. Clinizy Care is <strong>built to be DPDP Act 2023 aligned</strong>, but no vendor can hand a clinic compliance. <a href="https://clinizy.in/privacy">Clinizy Care's privacy policy</a> sets out the split: Brynex Labs is a Data Processor for patient data, where the clinic is the Data Fiduciary, and a Data Fiduciary for its own account data. A vendor's job is to ship the controls, document them, and make evidence easy to produce.</p>

<h2>Is health data sensitive data under the DPDP Act?</h2>
<p>No, not as a legal category. The Act does not define sensitive or health data separately. Personal data is any data about an identifiable individual (section 2(t)), so a diagnosis and a phone number carry the same obligations.</p>
<p>Health appears in two places. Section 7's legitimate uses, which do not need consent, include responding to a medical emergency and treatment during an epidemic. And the sensitivity of data processed is one factor the government may weigh when notifying a Significant Data Fiduciary (section 10(1)). The legal floor is uniform; the harm from a breach is not.</p>
<h3>What about children's data in paediatric clinics?</h3>
<p>Section 9 requires verifiable parental consent before processing a child's data (anyone under 18) and bars tracking, behavioural monitoring and targeted advertising aimed at children. The Rules exempt clinical establishments and healthcare professionals from those two provisions where processing is restricted to providing health services to the child. The exemption is scoped to care, so promotional messages to parents would not obviously fall within it. Record the purpose next to the data so the boundary stays visible.</p>

<h2>What does "reasonable security safeguards" mean in code?</h2>
<p>Rule 6 is the closest the law comes to an engineering spec. At a minimum, safeguards must include:</p>
<ul>
<li><strong>Data security measures</strong> such as encryption, obfuscation, masking or virtual tokens.</li>
<li><strong>Access control</strong> over the systems used by the fiduciary or its processor.</li>
<li><strong>Visibility on access</strong> through logs, monitoring and review.</li>
<li><strong>Continuity</strong>, such as data backups, if data is compromised.</li>
<li><strong>One-year retention</strong> of those logs, unless another law requires otherwise.</li>
<li><strong>Processor contracts</strong> that require safeguards.</li>
</ul>
<p>The stakes, as summarised in PIB's backgrounder:</p>
<table>
<thead>
<tr><th>Failure</th><th>Maximum penalty</th></tr>
</thead>
<tbody>
<tr><td>Failing to take reasonable security safeguards</td><td>₹250 crore</td></tr>
<tr><td>Failing to notify the Board or affected people of a breach</td><td>₹200 crore</td></tr>
<tr><td>Breaching the obligations on children's data</td><td>₹200 crore</td></tr>
<tr><td>Other violations</td><td>₹50 crore</td></tr>
</tbody>
</table>
<p>One trap is easy to miss. If your audit log copies whole records to satisfy the logging rule, you have built a second, less-guarded copy of every patient chart. In Clinizy Care the audit trail records every create, update and delete automatically, but a field allowlist decides what gets written, so patient health data stays out of the log itself.</p>
<pre><code>// Simplified illustration, not our production code
const AUDIT_SAFE_FIELDS = {
  appointment: ['status', 'doctorId', 'slotTime'],
  invoice: ['status', 'total', 'paymentMode'],
};

function auditFields(entity, changes) {
  const allowed = AUDIT_SAFE_FIELDS[entity] || [];
  return Object.fromEntries(
    Object.entries(changes).filter(([key]) =&gt; allowed.includes(key))
  );
}</code></pre>

[CTA]

<h2>What should a health-tech breach response look like?</h2>
<p>A rehearsed runbook that can answer "whose data?" within hours. Rule 7 sets two tracks: each affected Data Principal must be told without delay, and the Board must get a description without delay and a detailed report within 72 hours of the fiduciary becoming aware. The stakes are not only regulatory: an <a href="https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026">IBM-sponsored Ponemon study</a> put India's average breach cost at a record ₹25.5 crore in 2026.</p>
<ol>
<li><strong>Contain.</strong> Revoke the compromised credentials or tokens and preserve logs before anything rotates them away.</li>
<li><strong>Scope.</strong> Query which tenants and which patients were touched. In a multi-tenant product, strict tenant scoping turns this into a query rather than a forensic project.</li>
<li><strong>Tell the clinic.</strong> The vendor is usually the processor, so the clinic (the fiduciary) must hear first and fast. Put the vendor's notice window in the contract.</li>
<li><strong>Notify patients</strong> in plain language: what happened, likely consequences, what is being done, how to protect themselves and whom to contact. A clean patient contact registry makes this possible.</li>
<li><strong>Report to the Board</strong>: an initial description without delay, the detailed report within 72 hours.</li>
<li><strong>Keep the evidence</strong>: timeline, decisions and logs, ready for the Board's questions.</li>
</ol>

<h2>What must the product do for notice, consent and rights?</h2>
<p>Under Rule 3, a notice must stand on its own, in plain language, with an itemised list of the data, the specific purposes, and a way to withdraw consent, exercise rights and complain to the Board. Withdrawal must be as easy as giving consent (section 6(4)), notices must be available in English or any Eighth Schedule language, and if consent is disputed, the fiduciary must prove it (section 6(10)).</p>
<p>The rights are access to a summary of the data and who it was shared with, correction and erasure, grievance redressal, and nominating someone to act on death or incapacity. PIB's backgrounder says fiduciaries must respond to rights requests within 90 days. In engineering terms:</p>
<ul>
<li><strong>Consent is a record, not a checkbox:</strong> which notice version, which purposes, when given, when withdrawn.</li>
<li><strong>Notices are versioned, multilingual content,</strong> not hard-coded strings.</li>
<li><strong>Rights requests are a workflow with a clock:</strong> an owner, a status and a 90-day deadline for each.</li>
</ul>

<h2>How do retention and erasure conflict for medical records?</h2>
<p>Section 8(7) requires erasure once consent is withdrawn or the purpose is served, unless another law requires retention. Healthcare is full of such laws, and the published numbers don't agree. <a href="https://www.taxmann.com/post/blog/dpdp-in-healthcare-ecosystem">Taxmann</a> cites 3 years for in-patient case sheets under the Clinical Establishments Rules; <a href="https://www.dpdpa.com/blogs/dpdpa_compliance_healthcare_hospitals_guide.html">dpdpa.com</a> cites 7 years "per Medical Council regulations". We have not verified either against the Indian Medical Council (Professional Conduct) Regulations, 2002 or state Clinical Establishments Rules, and state rules vary. Ask your lawyer which period applies.</p>
<p>The product implication holds whatever the number: retention is a policy per data category, with a legal-hold flag. An erasure request deletes what you may delete, restricts what you must keep, and records why. Tax records add their own obligations, which our <a href="/blog/gst-billing-engine-lessons-clinics">GST billing engine post</a> touches on.</p>

<h2>How does ABDM consent differ from DPDP consent?</h2>
<p>They answer different questions. ABDM's consent flow, run through a health information exchange consent manager linked to the patient's ABHA, governs sharing health records between providers on the national network. DPDP consent covers the clinic's own processing of personal data. One does not replace the other, a point <a href="https://www.digio.in/blog/health-data-under-dpdp-why-hospitals-and-healthtechs-face-stricter-rules/">Digio's analysis</a> also makes.</p>
<p>Don't confuse ABDM's consent manager with the DPDP Rules' Consent Managers registered with the Board; they are separate schemes. For the record, Clinizy Care is not ABDM-integrated: ABHA linking is in sandbox with certification in progress.</p>

<h2>How does Clinizy Care map to the DPDP obligations?</h2>
<p>"Built" means in the product today; "In progress" means what we are building next. This doubles as a builder's checklist for any health-tech product.</p>
<table>
<thead>
<tr><th>Obligation (source)</th><th>Engineering control</th><th>Status in Clinizy Care</th></tr>
</thead>
<tbody>
<tr><td>Encryption (Rule 6)</td><td>All traffic over TLS with HSTS; uploaded files in S3 encrypted at rest with public access blocked; servers and storage on AWS Mumbai (ap-south-1)</td><td>Built</td></tr>
<tr><td>Encryption of secrets (Rule 6)</td><td>A clinic's own credentials, such as its WhatsApp token, encrypted with AES-256-GCM</td><td>Built</td></tr>
<tr><td>Field-level encryption (Rule 6)</td><td>Encryption for the most sensitive patient identifiers; design done</td><td>In progress</td></tr>
<tr><td>Masking (Rule 6)</td><td>Waiting-room token display shows patient initials only</td><td>Built</td></tr>
<tr><td>Access control (Rule 6)</td><td>Fail-closed tenant guard on every query, tested against a real database; seven staff roles with one permission matrix</td><td>Built</td></tr>
<tr><td>Authentication (Rule 6)</td><td>TOTP two-factor sign-in; short-lived access tokens; rotating refresh cookie with reuse detection</td><td>Built</td></tr>
<tr><td>Logs (Rules 6 and 8)</td><td>Append-only audit trail of every create, update and delete, with a field allowlist; retained for two years</td><td>Built</td></tr>
<tr><td>Visibility on reads (Rule 6)</td><td>Audit trail extended to reads of patient records</td><td>In progress</td></tr>
<tr><td>Notice and consent (sections 5-6; Rule 3)</td><td>Patient-level consent at registration, with purpose-specific notices and easy withdrawal</td><td>In progress</td></tr>
<tr><td>Access and erasure (sections 8(7), 11-12)</td><td>Owner exports all clinic data; account deletion is a soft delete purged after 30 days, keeping records that must be retained (such as GST invoices and the audit log)</td><td>Built (clinic level)</td></tr>
<tr><td>Individual rights (sections 11-13; Rule 14)</td><td>Workflow for one patient's access, correction and erasure request</td><td>In progress</td></tr>
</tbody>
</table>
<p>Every "In progress" row maps to a duty that commences on 13 May 2027. Patient consent happens at the front desk, so it has to be quick enough for a busy OPD counter. The tenant guard has its own write-up in <a href="/blog/how-we-built-multi-tenant-hms-indian-clinics">how we built a multi-tenant HMS for Indian clinics</a>, and WhatsApp consent is covered in <a href="/blog/whatsapp-business-api-clinic-scale">our WhatsApp Business API guide for clinics</a>.</p>

<h2>The honest takeaway</h2>
<p>The DPDP Act doesn't ask health-tech builders to become lawyers. It asks for software where consent is a record, access is a deliberate decision, every change leaves a trace, and one person's data can be found, handed over, corrected or removed. We would rather publish an honest map, gaps labelled, than claim a compliance no vendor can give.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Does the DPDP Act apply to a small clinic?</h3>
<p>Yes. The Act has no size exemption for clinics that process patients' digital personal data, including paper records later digitised. A solo practice is still a Data Fiduciary for its patients' data and must meet notice, consent, security, breach and rights duties once they commence on 13 May 2027. Using compliant software helps, but the clinic stays responsible.</p>
<h3>Is health data "sensitive personal data" under the DPDP Act?</h3>
<p>No. Unlike earlier drafts and some foreign laws, the DPDP Act has no separate sensitive or health category. All digital personal data gets the same protection. Health still matters: the sensitivity of data processed is one factor the government may weigh when notifying a Significant Data Fiduciary, and a health-record breach does more harm, so it deserves your strongest controls.</p>
<h3>Who is liable if the clinic's software vendor is breached?</h3>
<p>The clinic, as Data Fiduciary, stays responsible to patients and the Board under section 8(1), even for processing its vendor does. The vendor's liability to the clinic depends on their contract. That is why the contract should require security safeguards, fix how quickly the vendor must report a breach, and give the clinic the logs and exports it needs to meet the 72-hour report.</p>
<h3>Does a clinic need a Data Protection Officer?</h3>
<p>Only if the government notifies it as a Significant Data Fiduciary, which brings a mandatory DPO, an independent auditor and periodic impact assessments. Most clinics will not be notified. Every fiduciary must still publish contact details for someone who can answer patients' questions about their data, so name a responsible person and make the contact easy to find.</p>
<h3>What happens on 13 May 2027?</h3>
<p>The core duties of Data Fiduciaries commence: Rules 3 and 5-16, 22 and 23, covering notices, security safeguards, breach reporting, retention, children's data, rights and grievances. From then, the Board can act on failures, with penalties of up to ₹250 crore. One report gives 13 March 2027 for sections 9 and 10, so check MeitY for the final position.</p>
<h3>Can a patient ask a clinic to delete their medical records?</h3>
<p>A patient can ask, and the clinic must respond, but other laws may require some records to be kept. Section 8(7) allows retention where another law requires it, and medical and tax record rules do. Delete what you may, restrict and document what you must keep, and tell the patient why. Confirm retention periods with your lawyer, as published figures conflict.</p>

<h2>Building health software that handles patient data?</h2>
<p>Our <a href="/services/healthcare-software-development">healthcare software development</a> team builds these controls in from the first sprint, and <a href="/products/clinizy-care">Clinizy Care</a> shows them in a live product. For the wider picture of what we build for hospitals and clinics, see our <a href="/industries/healthcare">healthcare industry page</a> and our <a href="/services/ai-native-software-engineering">AI-native software engineering</a> service, or ask our <a href="/services/healthcare-software-development">healthcare engineers</a> to review your DPDP gap list.</p>`,
};

export default post;
