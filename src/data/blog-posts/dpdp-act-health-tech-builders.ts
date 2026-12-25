import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: 'dpdp-act-health-tech-builders',
    title: 'DPDP Act for Healthcare: A Health-Tech Builder\'s Guide to the Rules, Deadlines and Controls',
    seoTitle: 'DPDP Act for Healthcare: A Health-Tech Builder\'s Guide',
    excerpt: 'The DPDP Act and Rules, 2025 turn privacy into a product spec for healthcare software: itemised notices, withdrawable consent, security safeguards, 72-hour breach reports and 90-day rights requests. Most duties commence on 13 May 2027. Here is each one mapped to an engineering control.',
    author: 'Abhi Pandey',
    date: 'Sep 30, 2026',
    readTime: '16 min read',
    category: 'Engineering',
    seoDescription: 'DPDP Act for healthcare, explained for builders: data fiduciary roles, consent, 72-hour breach reports, ₹250 crore penalties and the 13 May 2027 deadline.',
    primaryKeyword: 'DPDP Act for healthcare',
    keywords: ['DPDP compliance for healthcare', 'DPDP Rules 2025 timeline', 'DPDP Act for hospitals', 'health data under DPDP Act', 'data fiduciary vs data processor', 'DPDP compliance checklist'],
    relatedServices: ['healthcare-software-development', 'ai-native-software-engineering'],
    techTags: ['DPDP Act', 'DPDP Rules 2025', 'Health-tech', 'Data privacy', 'Access control', 'Audit logging', 'Breach response'],
    publishedAt: '2026-09-30T07:30:00.000Z',
    updatedAt: '2026-12-25T06:30:00.000Z',
    status: 'published',
    content: `<p>The DPDP Act for healthcare applies as soon as software handles a patient's digital personal data. For builders, it reads like a product spec. The DPDP Rules, 2025 require clear notices, consent that is easy to withdraw, security safeguards, a 72-hour breach report and working rights requests. Most duties commence on 13 May 2027. Below: each duty mapped to an engineering control, a 12-item DPDP compliance checklist with an owner and evidence for every row, and what Clinizy Care has built.</p>

<p><em>Editorial note: this is an engineering guide, not legal advice. We quote official texts and named secondary sources; how they apply to your organisation is a question for your lawyer.</em></p>

<h2>Key takeaways</h2>
<ul>
<li><strong>The main date is 13 May 2027.</strong> Notice, consent, security, breach, retention, children's data and rights duties commence then, per <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">Rule 1 of the DPDP Rules</a>. The Consent Manager phase began on 13 November 2026.</li>
<li><strong>Health data is not a separate legal category.</strong> One standard covers all digital personal data, but health records are where a breach does the most harm.</li>
<li><strong>The clinic is usually the Data Fiduciary.</strong> A software vendor is its Data Processor and cannot take over the clinic's liability.</li>
<li><strong>Rule 6 reads like an engineering checklist:</strong> encryption or masking, access control, logs, backups, one-year log retention and processor contracts. Failing it can cost up to ₹250 crore, according to <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB's backgrounder</a>.</li>
<li><strong>Retention and erasure collide in healthcare.</strong> Deletion logic must know which medical and tax records the law requires you to keep.</li>
</ul>

<h2>Who is who under the DPDP Act</h2>
<p><strong>A Data Fiduciary</strong> is any person or firm that decides why and how personal data is processed. When a clinic uses practice software, the clinic is usually the fiduciary for patient records.</p>
<p><strong>A Data Processor</strong> is any person or firm that processes personal data for a Data Fiduciary, such as a vendor hosting a clinic's records. The fiduciary stays responsible.</p>
<p><strong>A Consent Manager</strong> is a firm registered with the Data Protection Board. It gives people one place to give, review and withdraw consent, and it is separate from ABDM's consent manager.</p>
<p><strong>A Significant Data Fiduciary</strong> is a Data Fiduciary the government notifies based on factors such as the volume and sensitivity of its data. It must appoint a Data Protection Officer and an independent auditor and run periodic impact assessments.</p>

<h2>What is the DPDP Rules 2025 timeline for healthcare?</h2>
<p>Four dates matter, and the last one is 13 May 2027. The Act is Act No. 22 of 2023, enacted on 11 August 2023. Most of it lay dormant until the <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">Digital Personal Data Protection Rules, 2025</a> were published in the Gazette dated 13 November 2025, as G.S.R. 846(E).</p>
<p>PIB announced the Rules on 14 November. Its <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">backgrounder on the Rules</a> says the consultation drew 6,915 inputs and that the Rules set an 18-month phased compliance period. Rule 1 itself fixes the phases: Rule 4 one year after publication, and Rules 3, 5-16, 22 and 23 eighteen months after.</p>
<figure><img src="/blog-assets/dpdp-act-health-tech-builders/dpdp-act-rules-compliance-timeline.svg" alt="Timeline of the DPDP Act for healthcare: Act enacted August 2023, Rules notified November 2025, Consent Managers November 2026, core duties May 2027" width="1200" height="680"><figcaption>When each DPDP duty commences, from the commencement clause of the DPDP Rules, 2025. Source: DPDP Rules, 2025 (Gazette, meity.gov.in) and PIB's backgrounder of 17 November 2025.</figcaption></figure>
<table>
<thead>
<tr><th>Date</th><th>What comes into force</th><th>What it means for builders</th></tr>
</thead>
<tbody>
<tr><td>11 August 2023</td><td>The Act is enacted</td><td>Nothing operative yet</td></tr>
<tr><td>13 November 2025 (Gazette date; PIB announced 14 November)</td><td>Rules 1, 2 and 17-21: definitions and the Data Protection Board</td><td>The Board exists; product duties do not bite yet</td></tr>
<tr><td>13 November 2026 (commenced)</td><td>Registration of Consent Managers (Rule 4)</td><td>Consent platforms can register; per <a href="https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss">King, Stubb &amp; Kasiva</a>, they must be Indian companies with a net worth of at least ₹2 crore</td></tr>
<tr><td>13 May 2027</td><td>Rules 3, 5-16, 22 and 23: notice, security safeguards, breach intimation, retention, children's data, rights and grievances</td><td>Everything in the rest of this post</td></tr>
</tbody>
</table>
<h3>Where the sources disagree</h3>
<p>Three points need checking before you lock a plan. First, the notification date: the Gazette is dated 13 November 2025, PIB says "notified on 14 November", and law firms use both. Second, a DPDP (Removal of Difficulties) Order, 2026 changed wording in sections 9(1) and 10(2)(c)(ii), according to <a href="https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/">India Briefing</a>. It was issued on 5 October and gazetted on 7 October 2026.</p>
<p>The same report gives 13 March 2027 for sections 9 and 10, which conflicts with the 13 May 2027 date in the Rules. Third, MeitY consulted in January 2026 on compressing some timelines, reportedly for Significant Data Fiduciaries. The sources we checked show no notified amendment. Treat meity.gov.in as the authority and recheck before each planning cycle. Two scope notes: under section 3, paper records digitised later are covered. So is processing outside India when it is connected to offering goods or services to people in India, which brings a foreign telehealth or health-app company with patients in India into scope.</p>

<h2>Who is the Data Fiduciary when a clinic uses your software?</h2>
<p>Usually the clinic. The <strong>Data Fiduciary</strong> decides why and how data is processed. A <strong>Data Processor</strong> does the work on its behalf. The <strong>Data Principal</strong> is the patient, or for a child, the parent.</p>
<p>Under section 8(1), the fiduciary is responsible for compliance "irrespective of any agreement to the contrary". That includes processing its processor does. It may use a processor only under a valid contract, and Rule 6 requires that contract to cover reasonable security safeguards.</p>
<p>So we choose our words carefully. Clinizy Care is <strong>built to be DPDP Act 2023 aligned</strong>, but no vendor can hand a clinic compliance. <a href="https://clinizy.in/privacy">Clinizy Care's privacy policy</a> sets out the split. For patient data, the clinic is the Data Fiduciary and Brynex Labs is its Data Processor. For its own account data, Brynex Labs is the fiduciary. A vendor's job is to ship the controls, document them, and make evidence easy to produce. That is how we approach client work too.</p>

<h2>Is health data sensitive data under the DPDP Act?</h2>
<p>No, not as a legal category. The Act does not define sensitive or health data separately. Personal data is any data about an identifiable person (section 2(t)), so a diagnosis and a phone number carry the same duties.</p>
<p>Health appears in two places. Section 7's legitimate uses, which need no consent, include responding to a medical emergency and treatment during an epidemic. And the sensitivity of data is one factor the government may weigh when notifying a Significant Data Fiduciary (section 10(1)). The legal floor is uniform; the harm from a breach is not.</p>
<h3>What about children's data in paediatric clinics?</h3>
<p>Section 9 requires verifiable parental consent before processing a child's data (anyone under 18). It also bars tracking, behavioural monitoring and targeted advertising aimed at children. The Rules exempt clinical establishments and healthcare professionals from those two provisions where processing is limited to providing health services to the child.</p>
<p>The exemption is scoped to care, so promotional messages to parents would not obviously fall within it. Record the purpose next to the data so the boundary stays visible.</p>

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
<p>The stakes are set out in <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB's backgrounder</a>, which lists these maximum penalties:</p>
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
<p>One trap is easy to miss. If your audit log copies whole records, you have built a second, less-guarded copy of every patient chart. In Clinizy Care the audit trail records every create, update and delete automatically. A field allowlist decides what gets written, so patient health data stays out of the log itself.</p>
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

<h2>What does the DPDP Act for healthcare require after a breach?</h2>
<p>A rehearsed runbook that can say whose data was hit within hours. <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">Rule 7 of the DPDP Rules</a> sets two tracks. Each affected Data Principal must be told without delay. The Board must get a description without delay and a detailed report within 72 hours of the fiduciary becoming aware.</p>
<p>The stakes are not only regulatory. An <a href="https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026">IBM-sponsored Ponemon study</a> put India's average breach cost at a record ₹25.5 crore in 2026.</p>
<ol>
<li><strong>Contain.</strong> Revoke the compromised credentials or tokens and preserve logs before anything rotates them away.</li>
<li><strong>Scope.</strong> Query which tenants and which patients were touched. In a multi-tenant product, strict tenant scoping turns this into a query rather than a forensic project.</li>
<li><strong>Tell the clinic.</strong> The vendor is usually the processor, so the clinic (the fiduciary) must hear first and fast. Put the vendor's notice window in the contract.</li>
<li><strong>Notify patients</strong> in plain language: what happened, likely effects, what is being done, how to protect themselves and whom to contact. A clean patient contact registry makes this possible.</li>
<li><strong>Report to the Board</strong>: an initial description without delay, the detailed report within 72 hours.</li>
<li><strong>Keep the evidence</strong>: timeline, decisions and logs, ready for the Board's questions.</li>
</ol>

<h2>What must the product do for notice, consent and rights?</h2>
<p>Under Rule 3, a notice must stand on its own, in plain language. It must list the data and the specific purposes. It must also show how to withdraw consent, exercise rights and complain to the Board. Withdrawal must be as easy as giving consent (section 6(4)). Notices must be available in English or any Eighth Schedule language, and if consent is disputed, the fiduciary must prove it (section 6(10)).</p>
<p>Patients can ask for a summary of their data and who it was shared with. They can ask for correction and erasure, raise a grievance, and nominate someone to act for them. Fiduciaries must respond to rights requests within 90 days, according to <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB's summary of the Rules</a>. In engineering terms:</p>
<ul>
<li><strong>Consent is a record, not a checkbox:</strong> which notice version, which purposes, when given, when withdrawn.</li>
<li><strong>Notices are versioned, multilingual content,</strong> not hard-coded strings.</li>
<li><strong>Rights requests are a workflow with a clock:</strong> an owner, a status and a 90-day deadline for each.</li>
</ul>
<p>Messaging consent is the first place clinics meet this, which our <a href="/blog/whatsapp-business-api-clinic-scale">WhatsApp Business API guide for clinics</a> covers in detail.</p>

<h2>How do retention and erasure conflict for medical records?</h2>
<p>Section 8(7) requires erasure once consent is withdrawn or the purpose is served, unless another law says to keep the data. Healthcare has several such laws, and published guides point to different ones. <a href="https://www.taxmann.com/post/blog/dpdp-in-healthcare-ecosystem">Taxmann</a> cites 3 years for in-patient case sheets under the Clinical Establishments Rules. <a href="https://www.dpdpa.com/blogs/dpdpa_compliance_healthcare_hospitals_guide.html">dpdpa.com</a> cites at least 3 years from the start of treatment under Medical Council regulations.</p>
<p>We have not verified either against the Indian Medical Council (Professional Conduct) Regulations, 2002 or state Clinical Establishments Rules, and state rules vary. Ask your lawyer which period applies. The product implication holds whatever the number: retention is a policy per data category, with a legal-hold flag. An erasure request deletes what you may delete, restricts what you must keep, and records why. GST invoices carry their own retention duty too.</p>

<h2>How does ABDM consent differ from DPDP consent?</h2>
<p>They answer different questions. ABDM's consent flow runs through a consent manager linked to the patient's ABHA. It governs how records move between providers on the national network. DPDP consent covers the clinic's own processing of personal data. One does not replace the other, a point <a href="https://www.digio.in/blog/health-data-under-dpdp-why-hospitals-and-healthtechs-face-stricter-rules/">Digio's analysis</a> also makes.</p>
<p>Don't confuse ABDM's consent manager with the DPDP Rules' Consent Managers registered with the Board; they are separate schemes. For the record, Clinizy Care is not ABDM-integrated: ABHA linking is built, but certification is pending, so it is not live.</p>

<h2>DPDP compliance checklist for health-tech: 12 items, each with an owner and evidence</h2>
<p>This is the working list for a clinic and its software vendor. "Owner" is who must be able to answer for the item. "Evidence" is what you would show the Data Protection Board, or a hospital customer's auditor, if asked. Section numbers refer to the <a href="https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf">DPDP Act, 2023</a> and rule numbers to the <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">DPDP Rules, 2025</a>, both re-read on 25 December 2026. It is a builder's reading, not legal advice.</p>
<table>
<thead>
<tr><th>#</th><th>Have this in place</th><th>Source</th><th>Owner</th><th>Evidence to keep</th></tr>
</thead>
<tbody>
<tr><td>1</td><td>A data map: each category of patient data, its purpose, where it is stored and which processors receive it</td><td>Section 11(1), which lets a patient ask for a summary of her data and who it was shared with</td><td>Clinic, with the vendor supplying the system list</td><td>A dated inventory, reviewed when a module or processor is added</td></tr>
<tr><td>2</td><td>Roles in writing: the clinic as Data Fiduciary and the vendor as Data Processor, under a contract that requires security safeguards</td><td>Sections 8(1) and 8(2); Rule 6(1)(f)</td><td>Clinic owner and vendor</td><td>The signed contract or data processing terms</td></tr>
<tr><td>3</td><td>A notice that stands alone, in plain language, with an itemised list of data and purposes and a link to withdraw consent, use rights and complain to the Board</td><td>Section 5; Rule 3</td><td>Clinic approves the wording; vendor ships it as versioned content</td><td>Every notice version with its dates, and which version each patient saw</td></tr>
<tr><td>4</td><td>Consent stored as a record, with withdrawal as easy as giving it</td><td>Sections 6(1), 6(4) and 6(10)</td><td>Vendor builds it; the front desk uses it</td><td>Per patient: notice version, purposes, time given and time withdrawn</td></tr>
<tr><td>5</td><td>For patients under 18, a written line between care and everything else. Health services a clinic provides to a child are exempt from the parental-consent and tracking rules; promotional messages would not obviously qualify</td><td>Section 9; Rules 10 and 12 with the Fourth Schedule</td><td>Clinic</td><td>The purpose recorded against each use of a child's data, and parental consent where the exemption does not apply</td></tr>
<tr><td>6</td><td>Encryption or masking of patient data, and access limited by role</td><td>Rule 6(1)(a) and (b)</td><td>Vendor engineering; clinic admin decides who gets which role</td><td>Encryption settings, the role and permission list and a dated access review</td></tr>
<tr><td>7</td><td>Logs of who accessed patient data, reviewed, and kept for at least one year</td><td>Rule 6(1)(c) and (e); Rule 8(3)</td><td>Vendor engineering</td><td>The log retention setting and notes from each review</td></tr>
<tr><td>8</td><td>Backups, and a restore that has been tested</td><td>Rule 6(1)(d)</td><td>Vendor engineering</td><td>A dated restore-drill report</td></tr>
<tr><td>9</td><td>A breach runbook: tell each affected patient without delay, send the Board a description without delay and a detailed report within 72 hours</td><td>Section 8(6); Rule 7</td><td>Clinic reports; vendor alerts the clinic within the window set in the contract</td><td>The runbook, a drill record and a current patient contact list</td></tr>
<tr><td>10</td><td>A retention schedule per data category that names the law requiring you to keep it, and erasure of the rest once consent is withdrawn or the purpose is served</td><td>Section 8(7)</td><td>Clinic decides with its lawyer; vendor implements</td><td>The schedule, legal-hold flags and deletion logs</td></tr>
<tr><td>11</td><td>A published contact for data questions, a published way to make rights requests, and a grievance process that answers within the period you publish, at most 90 days</td><td>Sections 8(9), 8(10) and 11 to 14; Rules 9 and 14</td><td>Clinic names the person; vendor provides the workflow</td><td>The public page, and a request register with dates and outcomes</td></tr>
<tr><td>12</td><td>A list of every processor and the country where it processes patient data</td><td>Section 16; Rule 15</td><td>Vendor</td><td>A sub-processor list with regions, updated on every change</td></tr>
</tbody>
</table>
<p>Rule 1(4) brings Rules 3 and 5 to 16 into force eighteen months after publication, which is 13 May 2027. Rows 1 and 12 are not named duties. They are what lets you answer rows 9 and 11 in time. Clinics choosing software rather than building it can use this list alongside our <a href="/blog/clinic-management-software-india">clinic management software buyer's guide</a>.</p>

<h2>How does Clinizy Care map to the checklist?</h2>
<p>Here are the same duties against one live product. "Built" means in the product today; "In progress" means what we are building next.</p>
<table>
<thead>
<tr><th>Obligation (source)</th><th>Engineering control</th><th>Status in Clinizy Care</th></tr>
</thead>
<tbody>
<tr><td>Encryption (Rule 6)</td><td>All traffic over TLS with HSTS; uploaded files in S3 encrypted at rest with public access blocked; servers and storage on AWS Mumbai (ap-south-1)</td><td>Built</td></tr>
<tr><td>Encryption of secrets (Rule 6)</td><td>A clinic's own credentials, such as its WhatsApp token, encrypted with AES-256-GCM</td><td>Built</td></tr>
<tr><td>Field-level encryption (Rule 6)</td><td>Encryption for the most sensitive patient identifiers; design done</td><td>In progress</td></tr>
<tr><td>Masking (Rule 6)</td><td>Waiting-room token display shows patient initials only</td><td>Built</td></tr>
<tr><td>Access control (Rule 6)</td><td>Fail-closed tenant guard on every query, tested against a real database; role permissions from one shared catalogue that clinic admins can tailor for each staff role</td><td>Built</td></tr>
<tr><td>Authentication (Rule 6)</td><td>TOTP two-factor sign-in; short-lived access tokens; rotating refresh cookie with reuse detection</td><td>Built</td></tr>
<tr><td>Logs (Rules 6 and 8)</td><td>Append-only audit trail of every create, update and delete, with a field allowlist; kept for three years by default</td><td>Built</td></tr>
<tr><td>Visibility on reads (Rule 6)</td><td>Audit trail extended to reads of patient records</td><td>In progress</td></tr>
<tr><td>Notice and consent (sections 5-6; Rule 3)</td><td>Patient-level consent at registration, with purpose-specific notices and easy withdrawal</td><td>In progress</td></tr>
<tr><td>Access and erasure (sections 8(7), 11-12)</td><td>Owner exports all clinic data; account deletion is a soft delete purged after 30 days, keeping records that must be retained (such as GST invoices and the audit log)</td><td>Built (clinic level)</td></tr>
<tr><td>Individual rights (sections 11-13; Rule 14)</td><td>Workflow for one patient's access, correction and erasure request</td><td>In progress</td></tr>
</tbody>
</table>
<p>Every "In progress" row maps to a duty that commences on 13 May 2027. Patient consent happens at the front desk, so it has to be quick enough for a busy OPD counter. The tenant guard has its own write-up in <a href="/blog/how-we-built-multi-tenant-hms-indian-clinics">building a multi-tenant hospital management system for Indian clinics</a>. For the budget side of a build like this, see our guide to <a href="/blog/healthcare-app-development-cost-india">healthcare app development cost in India</a>.</p>

<h2>The honest takeaway</h2>
<p>The DPDP Act doesn't ask health-tech builders to become lawyers. It asks for software where consent is a record, access is a deliberate decision and every change leaves a trace. One person's data must be easy to find, hand over, correct or remove. We would rather publish an honest map, gaps labelled, than claim a compliance no vendor can give.</p>
<p>We build these controls in from the first sprint, and <a href="/products/clinizy-care">Clinizy Care</a> shows them in a live product. If you are adding models to clinical workflows, our page on <a href="/industries/healthcare">AI in healthcare</a> covers what we build. Fixed-scope builds start from our <a href="/pricing">published price list</a>, or ask our <a href="/services/healthcare-software-development">healthcare software development</a> team to review your DPDP gap list.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Does the DPDP Act apply to a small clinic?</h3>
<p>Yes. The Act has no size exemption for clinics that hold patients' digital data, including paper records later scanned. A solo practice is still a Data Fiduciary for its patients. It must meet notice, consent, security, breach and rights duties once they commence on 13 May 2027. Using compliant software helps, but the clinic stays responsible.</p>
<h3>Is health data "sensitive personal data" under the DPDP Act?</h3>
<p>No. Unlike earlier drafts and some foreign laws, the DPDP Act has no separate sensitive or health category. All digital personal data gets the same protection. Health still matters. Sensitivity is one factor in naming a Significant Data Fiduciary, and a health-record breach does more harm. It deserves your strongest controls.</p>
<h3>Who is liable if the clinic's software vendor is breached?</h3>
<p>The clinic, as Data Fiduciary, stays responsible to patients and the Board under section 8(1), even for processing its vendor does. The vendor's liability to the clinic depends on their contract. So the contract should require security safeguards and fix how fast the vendor must report a breach. It should also give the clinic the logs it needs for the 72-hour report.</p>
<h3>Does a clinic need a Data Protection Officer?</h3>
<p>Only if the government notifies it as a Significant Data Fiduciary, which brings a mandatory DPO, an independent auditor and periodic impact assessments. Most clinics will not be notified. Every fiduciary must still publish a contact for patients' data questions. Name a responsible person and make the contact easy to find.</p>
<h3>What happens on 13 May 2027?</h3>
<p>The core duties commence. Rules 3, 5-16, 22 and 23 cover notices, security, breach reports, retention, children's data, rights and grievances. From then, the Board can act on failures, with penalties of up to ₹250 crore. One report gives 13 March 2027 for sections 9 and 10, so check MeitY for the final position.</p>
<h3>Can a patient ask a clinic to delete their medical records?</h3>
<p>A patient can ask, and the clinic must respond, but other laws may require some records to be kept. Section 8(7) allows retention where another law requires it, and medical and tax record rules do. Delete what you may, restrict and document what you must keep, and tell the patient why. Confirm retention periods with your lawyer, as the period depends on the record type and the state.</p>

<h2>Sources</h2>
<p>This guide maps the DPDP Act and Rules to the controls we built, or are building, in Clinizy Care. Legal dates and duties come from the Gazette text of the Rules and PIB's backgrounder. Where we rely on law-firm or press summaries, we name them. All sources were checked again on 25 December 2026.</p>
<ul>
<li><a href="https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf">MeitY: Digital Personal Data Protection Act, 2023 (Gazette, No. 22 of 2023)</a></li>
<li><a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">MeitY: Digital Personal Data Protection Rules, 2025 (Gazette, G.S.R. 846(E))</a></li>
<li><a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB: DPDP Rules, 2025 notified (backgrounder)</a></li>
<li><a href="https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss">Legal500 (King, Stubb &amp; Kasiva): DPDP Act and Rules, the 2026 compliance milestones</a></li>
<li><a href="https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/">India Briefing: DPDP Removal of Difficulties Order 2026</a></li>
<li><a href="https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026">IBM India newsroom: Cost of a Data Breach 2026</a></li>
<li><a href="https://www.taxmann.com/post/blog/dpdp-in-healthcare-ecosystem">Taxmann: DPDP in the healthcare ecosystem</a></li>
<li><a href="https://www.dpdpa.com/blogs/dpdpa_compliance_healthcare_hospitals_guide.html">dpdpa.com: DPDPA compliance guide for hospitals</a></li>
<li><a href="https://www.digio.in/blog/health-data-under-dpdp-why-hospitals-and-healthtechs-face-stricter-rules/">Digio: Health data under DPDP</a></li>
<li><a href="https://clinizy.in/privacy">Clinizy Care: Privacy policy</a></li>
</ul>`,
};

export default post;
