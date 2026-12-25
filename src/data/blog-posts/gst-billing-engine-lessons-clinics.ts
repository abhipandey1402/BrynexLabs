import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: 'gst-billing-engine-lessons-clinics',
    title: 'GST Billing for Clinics: Lessons From Building a Compliant Billing Engine',
    seoTitle: 'GST Billing for Clinics: Building a Compliant Engine',
    excerpt: 'Clinic consultations are GST-exempt and go on a bill of supply; medicines, non-ICU rooms above ₹5,000 a day and cosmetic work are taxable. Building Clinizy Care taught us most GST bugs are data bugs: store paise, keep rates on the master and compute dates in IST.',
    author: 'Abhi Pandey',
    date: 'Sep 30, 2026',
    readTime: '14 min read',
    category: 'Engineering',
    seoDescription: 'GST billing for clinics in India after GST 2.0: exempt consults, 5% medicines, the room-rent rule, bill of supply, e-invoicing limits and paise-safe rounding.',
    primaryKeyword: 'GST billing for clinics',
    keywords: ['is GST applicable on hospital bills', 'GST on medical services', 'GST on medicines 2026', 'bill of supply for exempt services', 'GST on hospital room rent', 'e-invoicing threshold for clinics'],
    relatedServices: ['healthcare-software-development', 'saas-development'],
    techTags: ['GST', 'Invoicing', 'E-invoicing', 'MongoDB', 'Healthcare', 'Billing engine', 'Tally'],
    publishedAt: '2026-09-30T06:30:00.000Z',
    updatedAt: '2026-12-25T06:30:00.000Z',
    status: 'published',
    content: `<p>GST billing for clinics rests on three facts. Healthcare services by a clinic or doctor are exempt, so consultations carry no GST and belong on a bill of supply. Medicines, cosmetic work and non-ICU rooms above ₹5,000 a day are taxable at their own rates. And most billing bugs are data bugs that show up as tax errors. Here is what building Clinizy Care's GST engine taught us.</p>

<p><em>Editorial note: this is an engineering write-up, not tax or legal advice. GST treatment depends on your facts and the rules change, so have a chartered accountant review your tax logic.</em></p>

<h2>Key takeaways</h2>
<ul>
<li><strong>Exempt is a property of each line, not of the clinic.</strong> Consultations are nil-rated; cosmetic procedures, hair transplants and non-ICU rooms above ₹5,000 a day are not.</li>
<li><strong>Exempt lines need the right document.</strong> Use a bill of supply, or an invoice-cum-bill of supply for a mixed bill, not a tax invoice with a 0% column.</li>
<li><strong>Rates are data, not code.</strong> GST 2.0 moved most medicines from 12% to 5% and 33 life-saving drugs to nil, per <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf">PIB's GST reforms backgrounder</a>. A rate change should be a master-data edit, not a deploy.</li>
<li><strong>Money is integers.</strong> Store every amount in paise, back-calculate tax from MRP, and allocate discounts before tax.</li>
<li><strong>E-invoicing applies above ₹5 crore turnover, for B2B tax invoices only.</strong> Most patient billing is outside it, but corporate work may not be.</li>
<li><strong>India runs on IST.</strong> UTC puts post-midnight bills on the wrong day and, on 31 March, in the wrong financial year.</li>
</ul>

<h2>GST terms used in this guide</h2>
<p><strong>A bill of supply</strong> is the document a GST-registered supplier issues instead of a tax invoice when a supply is exempt, such as a clinic consultation. It carries no tax.</p>
<p><strong>CGST, SGST and IGST</strong> are the parts of GST on a supply. An intra-state supply carries central and state tax in equal halves; an inter-state supply carries integrated tax (IGST) instead.</p>
<p><strong>Place of supply</strong> is the location GST law treats as where a supply happens. Comparing it with the supplier's location decides whether a bill carries CGST plus SGST or IGST.</p>
<p><strong>HSN and SAC codes</strong> are classification codes on GST documents: HSN codes classify goods such as medicines, and SAC codes classify services such as healthcare.</p>

<h2>Is GST applicable on clinic and hospital bills?</h2>
<p>Mostly not on the treatment, but often on the rest of the bill. Under entry 74 of <a href="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification12-CGST.pdf">Notification No. 12/2017-Central Tax (Rate)</a>, healthcare services by a clinical establishment, an authorised medical practitioner or para-medics are nil-rated.</p>
<p>The definition excludes hair transplant and cosmetic or plastic surgery, unless the surgery restores or reconstructs anatomy or function after a congenital defect, injury or trauma. Cosmetic work is taxed at 18%, per <a href="https://busy.in/gst-rates/hospital-bill/">BUSY's guide to GST on hospital bills</a>, a software vendor's page. Medicines sold over the counter, devices and some room charges are taxable at their own rates. So one OPD visit can produce exempt and taxable lines on the same bill.</p>
<figure><img src="/blog-assets/gst-billing-engine-lessons-clinics/clinic-invoice-gst-flow.svg" alt="Flow diagram of GST billing for clinics: exempt consultations on a bill of supply, taxable cosmetic work, room rent and pharmacy lines" width="1200" height="760"><figcaption>How a clinic invoice line is taxed, from registration check to document type. Source: CBIC Notification 12/2017-CT(R), Notifications 03 and 04/2022-CT(R), CGST Rules 46A and 49, PIB, and BUSY for the cosmetic rate. Not tax advice.</figcaption></figure>

<h2>What does GST billing for clinics have to get right?</h2>
<p>It has to tax each line correctly, pick the right document and keep totals exact to the paisa. One bill can mix an exempt consultation, medicines whose printed price already includes tax, and a procedure. The clinic may or may not be GST-registered, the patient is almost always an unregistered individual, and the front desk is busy.</p>
<p>Building billing for Clinizy Care, our hospital management software for Indian clinics, we encoded the rules below. Each one prevents a specific, boring, expensive bug, and we apply the same rules on client billing builds.</p>
<table>
<thead>
<tr><th>Billing rule</th><th>How to implement it</th><th>Bug it prevents</th></tr>
</thead>
<tbody>
<tr><td>Money is exact to the paisa</td><td>Integer paise everywhere</td><td>Floating-point drift</td></tr>
<tr><td>Intra-state: CGST + SGST; inter-state: IGST</td><td>GSTIN state code vs place of supply; SGST = tax minus CGST</td><td>Halves that don't add up to the tax</td></tr>
<tr><td>Healthcare services are exempt, with exclusions</td><td>Rate and SAC/HSN on the service or product master</td><td>Staff typing the wrong rate</td></tr>
<tr><td>Exempt supplies need a bill of supply</td><td>Document type derived from the lines and the clinic's registration</td><td>A tax invoice for an exempt service</td></tr>
<tr><td>Unregistered clinics can't collect GST</td><td>No GSTIN: every line nil, GST entry locked</td><td>Collecting tax illegally</td></tr>
<tr><td>MRP includes all taxes</td><td>GST = MRP minus round(MRP / (1 + rate))</td><td>A sale a paisa above MRP</td></tr>
<tr><td>Discounts reduce taxable value</td><td>Pro-rata allocation before tax</td><td>Tax on the pre-discount value</td></tr>
<tr><td>Invoice numbers unique per financial year</td><td>Atomic counter inside the bill's transaction</td><td>Duplicate numbers under concurrency</td></tr>
<tr><td>Indian dates are IST dates</td><td>Days, months and financial year computed in IST</td><td>Bills on the wrong day or financial year</td></tr>
<tr><td>Issued bills are records</td><td>Finalized bills immutable; day-close lock</td><td>Edits after cash is reconciled</td></tr>
</tbody>
</table>

<h2>How should you store money and round tax on an invoice?</h2>
<p>As integers in paise, never as floating-point rupees. In JavaScript, 0.1 + 0.2 evaluates to 0.30000000000000004. That is invisible on one bill, but it becomes a paisa somebody has to chase across a month of exports. In Clinizy Care, conversion happens once on the way in (toPaise = Math.round(rupees × 100)), and formatting back to rupees happens only at the display and PDF edge.</p>
<p>Integers don't remove rounding; they make it explicit. Take three lines at the 5% rate with a taxable value of ₹10.10 each. Each line's tax is 50.5 paise, rounding to 51, so the lines total 153 paise. But tax on the slab's combined ₹30.30 is 151.5 paise, rounding to 152. So we compute tax per line, then reconcile each GST slab one paisa at a time until line and slab totals agree. Nobody notices a paisa; everybody notices an invoice that doesn't add up.</p>

<h2>How do you decide between CGST + SGST and IGST?</h2>
<p>Compare the supplier's location with the place of supply. Intra-state supplies attract central plus state tax; inter-state supplies attract integrated tax. A GSTIN's first two digits are the state code, so our rule compares the clinic's GSTIN state code with the patient's state.</p>
<p>The intra-state split is where naive code goes wrong. Rounding tax / 2 for each half turns a 2,701-paisa tax into 1,351 + 1,351. We compute CGST = round(tax / 2) and SGST = tax minus CGST, giving 1,351 + 1,350, so the halves always add back to the exact tax.</p>
<p>If the patient's state is missing, we default to intra-state. That matches the fallback for goods supplied to an unregistered person in <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html">section 10(1)(ca) of the IGST Act</a>: the address on the invoice, or the supplier's location if none is recorded. Services follow section 12, where health services generally turn on where they are performed. Keep place of supply in one tested function, with an explicit branch per supply type, and have your CA sign off each branch.</p>
<pre><code>// Simplified for illustration; not production code
function splitTax(taxPaise: number, clinicGstin: string, patientState?: string) {
  const clinicState = clinicGstin.slice(0, 2);
  if (patientState &amp;&amp; patientState !== clinicState) {
    return { igst: taxPaise, cgst: 0, sgst: 0 };
  }
  const cgst = Math.round(taxPaise / 2); // missing state: intra-state
  return { igst: 0, cgst, sgst: taxPaise - cgst };
}</code></pre>

[CTA]

<h2>What is the GST on medicines in 2026, and why should rates be data?</h2>
<p>Mostly 5%, with 33 life-saving drugs at nil. PIB's <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf">backgrounder on the GST reforms</a> lists the changes effective 22 September 2025. Thirty-three life-saving drugs and diagnostic kits moved from 12% to nil, and other medicines, including Ayurveda, Unani and Homoeopathy, from 12% to 5%. Spectacles moved from 28% to 5%, and medical, dental and veterinary devices from 18% to 5%.</p>
<p><a href="https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/industries/56-gst-council-health-sector.pdf">Grant Thornton Bharat's note</a> counts 36 exempted medicines. We use PIB's figure; check the rate notification for the exact list.</p>
<p>That change is the best argument for rates as data. A codebase with a hard-coded list of rates, a validator that rejects other rates, or a slab summary with fixed 12% and 28% columns needs a code change and a deploy. In Clinizy Care the rate sits on the product or service master. Inventory items carry HSN codes, services carry SAC codes (healthcare services sit under heading 9993 in entry 74), and front-desk staff never type a rate. A rate change is a master-data edit, and each bill keeps the rate it was billed at, so editing the master never rewrites history.</p>
<p>Grant Thornton flags a knock-on effect for pharmacies: active ingredients stay at the higher rate while finished formulations moved down, so input credit can pile up and block working capital. That is a purchasing and reporting problem the engine should surface, not hide.</p>
<p>Tax identity is data too. Section 32 of the CGST Act bars an unregistered person from collecting tax, so when a clinic has no GSTIN, Clinizy Care forces every line to nil and locks GST entry. That rule once bit us from the other side. The clinic's GSTIN wasn't carried into the signed-in session, so registered clinics briefly couldn't bill with GST. Read tax identity from the source of truth, not a cached session.</p>

<h2>Is GST charged on hospital room rent?</h2>
<p>Only on non-ICU rooms charged above ₹5,000 a day. <a href="https://gstcouncil.gov.in/sites/default/files/2024-05/04_2022-ctr-eng_1.pdf">Notification No. 04/2022-Central Tax (Rate)</a> took those rooms out of the healthcare exemption from 18 July 2022. ICU, CCU, ICCU and NICU rooms stay exempt at any tariff.</p>
<p>The rate is 2.5% central tax under entry 31A of <a href="https://gstcouncil.gov.in/sites/default/files/2024-05/03_2022-ctr-eng_1.pdf">Notification No. 03/2022-Central Tax (Rate)</a>, so 5% with state tax, and the hospital cannot claim input tax credit. In a rates-as-data engine, this is a rule rather than a rate. Tax is keyed on room type and the daily tariff, evaluated per day. A ₹4,800 general-ward bed and a ₹6,000 private room are then treated differently on the same admission.</p>

<h2>When does a clinic issue a bill of supply instead of a tax invoice?</h2>
<p>Whenever a registered clinic supplies something exempt. <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html">Rule 49 of the CGST Rules</a> sets out the bill of supply, which section 31(3)(c) requires for exempt supplies. <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46a_v1.00.html">Rule 46A</a> lets a registered person supplying taxable and exempt items to an unregistered person issue one invoice-cum-bill of supply. That is the usual clinic case: an exempt consultation plus taxable pharmacy lines for a walk-in patient.</p>
<p>The engine should derive the document type rather than ask staff to pick it. All lines exempt: bill of supply. Mixed lines to an unregistered patient: invoice-cum-bill of supply, or two separate documents if the clinic prefers. Clinic not registered: no GST at all.</p>
<h3>Are medicines given to in-patients taxed?</h3>
<p>Generally not separately. CBIC's <a href="https://gstcouncil.gov.in/sites/default/files/2024-06/circularno-32-cgst.pdf">Circular No. 32/06/2018-GST</a> treats food given to in-patients on medical advice as part of a composite supply of healthcare. The same reasoning is commonly applied to medicines and consumables used during an admission, while out-patient pharmacy sales are taxed line by line. So the engine needs to know whether a pharmacy line belongs to an admission.</p>
<h3>Why exempt turnover must be tagged</h3>
<p>A clinic that makes both taxable and exempt supplies must reverse input tax credit linked to the exempt side, under rules 42 and 43 of the CGST Rules. GSTR-1 also asks for nil-rated and exempt supplies separately. So every line needs a clean taxable-or-exempt flag that survives into reports. Clinizy Care exports GSTR-1 data and Tally XML, so the accountant receives the split rather than rebuilding it.</p>

<h2>Do clinics need e-invoicing?</h2>
<p>Only for B2B tax invoices, and only above ₹5 crore aggregate turnover. The <a href="https://gstcouncil.gov.in/node/4365">GST Council records</a> that e-invoicing has been mandatory above ₹5 crore since 1 August 2023, under Notification 10/2023-Central Tax. There is also a reporting time limit. From 1 April 2025, taxpayers with turnover of ₹10 crore or more cannot report invoices older than 30 days, according to <a href="https://www.taxmann.com/post/blog/time-limit-of-30-days-for-reporting-e-invoice-on-irp-portal-for-taxpayers-with-aato-of-10-crores-and-above-gstn-update/">Taxmann's summary of the GSTN advisory</a>. The purchase side, matching supplier invoices against GSTR-2B, is covered in our guide to <a href="/blog/back-office-automation-ai-agents">back-office automation with AI agents</a>.</p>
<p>Most clinic billing is B2C or exempt, so patient bills fall outside it. It matters for taxable B2B work, such as pharmacy sales to other businesses or taxable services billed to a company. If a client hospital crosses the threshold, the engine needs IRN and QR fields on B2B invoices and a 30-day reporting clock. Ask your CA about edge cases such as corporate health-check contracts.</p>

<h2>How do you get the taxable value right for MRP pricing and discounts?</h2>
<h3>MRP-inclusive medicines</h3>
<p>Pharmacy lines run backwards. Pre-packaged goods declare an MRP inclusive of all taxes under the Legal Metrology (Packaged Commodities) Rules, 2011, so the tax is carved out of a fixed price. We compute taxable = round(MRP / (1 + rate)), then GST = MRP minus taxable.</p>
<p>Computing tax forward can overshoot. For a ₹40 MRP at the 5% rate, taxable rounds to 3,810 paise, and tax on that rounds to 191, totalling ₹40.01. Subtraction gives 190 paise, so the sale never exceeds MRP.</p>
<h3>Bill-level discounts</h3>
<p>Section 15(3)(a) of the CGST Act excludes a discount recorded on the invoice from the value of supply, and <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html">rule 46 of the CGST Rules</a> requires taxable value to account for discounts. A bill-level discount is harder than a line discount because lines carry different rates. We allocate it pro-rata before tax, and the last line absorbs any remainder.</p>
<p>Where the discount lands changes the tax. Take a ₹1,000 bill with a ₹500 exempt consultation and a ₹500 line taxed at 18%. A pro-rata ₹100 discount cuts the taxable line to ₹450 and its tax to ₹81. An earlier version of our engine taxed the pre-discount value, charging ₹90 instead of ₹81. An internal audit caught it, and we fixed it.</p>

<h2>How should invoice numbers, dates and record-keeping work?</h2>
<p>Rule 46 requires an invoice serial number unique for a financial year. Never count existing bills and add one, because two people billing at the same moment read the same count. In Clinizy Care, bill numbers are per clinic and per IST month (YYYYMM-NNNN), generated by an atomic counter inside the same MongoDB transaction that creates the bill. The GST invoice number is assigned only at finalization.</p>
<p>Per-clinic counters are one place tenancy shows up in billing, as we explain in <a href="/blog/how-we-built-multi-tenant-hms-indian-clinics">building a multi-tenant HMS for Indian clinics</a>. Midnight in India is 18:30 UTC. An earlier version of our engine used UTC, so bills raised after midnight IST could land on the previous day, and on the night of 31 March in the previous financial year. We now compute every day, month and financial-year bucket explicitly in IST.</p>
<h3>How long should billing records be kept?</h3>
<p>Longer than any single rule suggests. Section 36 of the CGST Act sets its own retention period for accounts, counted from the annual return's due date; your CA will confirm it. Medical records follow separate rules that depend on the record type and the state, as our <a href="/blog/dpdp-act-health-tech-builders">DPDP Act guide for healthcare</a> explains. The engineering answer is the same: finalized bills are never hard-deleted, and clinic account deletion in Clinizy Care keeps GST invoices.</p>

<h2>What should happen after a bill is finalized?</h2>
<p>Nothing that changes it. Finalized bills in Clinizy Care can't be edited. Cancelling is an atomic, race-safe void that computes the refund from the live amount paid, not a figure that went stale on someone's screen. Payments arrive as cash, UPI, card, netbanking and part-payments, and a day-close lock stops edits once a day's cash is reconciled. PDF invoices carry a UPI payment QR code and are rendered by a background worker.</p>

<h2>Build or buy a clinic billing engine?</h2>
<p>Buy, unless billing is your product. Most clinics should choose software that already handles exempt lines, MRP pricing and GSTR-1; our <a href="/blog/clinic-management-software-india">clinic management software buyer's guide</a> lists the demo tests. Health-tech teams building their own platform need every rule above, decided early. That means integers for money, rates on the master and one place-of-supply function. It also means the right document per line, taxable value before tax, IST dates and immutable finalized bills. What a platform like that costs to build is in our guide to <a href="/blog/healthcare-app-development-cost-india">healthcare app development cost in India</a>.</p>
<p>That is core work for our <a href="/services/healthcare-software-development">healthcare software development</a> team, and the <a href="/case-studies/clinizy-care">Clinizy Care case study</a> shows the product it runs in. Fixed-scope builds start from the figures on our <a href="/pricing">published price list</a>. Every bug in this post came from computing with the wrong input, not from misreading the law.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Is GST charged on a doctor's consultation?</h3>
<p>No. Healthcare services by a clinical establishment or an authorised medical practitioner are nil-rated under entry 74 of Notification 12/2017-Central Tax (Rate), so consultations carry no GST. The exclusions are hair transplant and cosmetic or plastic surgery that isn't reconstructive, which are taxed. A registered clinic records exempt consultations on a bill of supply, or an invoice-cum-bill of supply alongside taxable items.</p>
<h3>Are medicines billed by a hospital exempt from GST?</h3>
<p>It depends on how they are supplied. Medicines given to in-patients during treatment are generally treated as part of the exempt healthcare service. Medicines sold over the counter from the clinic's pharmacy are taxable at their own rate, mostly 5% since 22 September 2025, with 33 life-saving drugs at nil per PIB. Confirm your setup with a chartered accountant.</p>
<h3>Do clinics need GST registration?</h3>
<p>Not if they supply only exempt healthcare services; section 23 of the CGST Act excludes persons making only exempt supplies from registering. Once a clinic also makes taxable supplies, such as pharmacy sales or cosmetic procedures, registration depends on aggregate turnover against the threshold. That turnover counts exempt supplies too. An unregistered clinic cannot collect GST at all.</p>
<h3>What is the GST on medicines in 2026?</h3>
<p>Most medicines, including Ayurveda, Unani and Homoeopathy, have been taxed at 5% since 22 September 2025, down from 12%. PIB lists 33 life-saving drugs moved to nil, while Grant Thornton Bharat counts 36, so check the rate notification for the exact list. Medical devices, spectacles and diagnostic kits also moved down. Billing software should hold these rates as data.</p>
<h3>Is e-invoicing mandatory for hospitals and clinics?</h3>
<p>Only for B2B tax invoices, and only if aggregate turnover exceeds ₹5 crore, the threshold in force since 1 August 2023. Patient bills are B2C, and exempt healthcare services go on a bill of supply, so most clinic billing is outside e-invoicing. Larger hospitals with taxable B2B work need IRN-ready invoices and, at ₹10 crore or more, must report within 30 days.</p>
<h3>What is a bill of supply in a clinic?</h3>
<p>It is the document a GST-registered clinic issues for exempt services, such as consultations, instead of a tax invoice. It shows the clinic's GSTIN, a serial number unique for the financial year, the SAC code and the value, with no tax. When the same patient also buys taxable medicines, the clinic can issue one invoice-cum-bill of supply.</p>

<h2>Sources</h2>
<p>This guide draws on the GST billing engine we built and run in Clinizy Care, including the rounding, discount and IST bugs described above. Rules come from the CBIC, GST Council and PIB documents linked in each section, all checked again on 25 December 2026.</p>
<ul>
<li><a href="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification12-CGST.pdf">CBIC: Notification No. 12/2017-Central Tax (Rate)</a></li>
<li><a href="https://gstcouncil.gov.in/sites/default/files/2024-05/04_2022-ctr-eng_1.pdf">GST Council: Notification No. 04/2022-Central Tax (Rate)</a></li>
<li><a href="https://gstcouncil.gov.in/sites/default/files/2024-05/03_2022-ctr-eng_1.pdf">GST Council: Notification No. 03/2022-Central Tax (Rate)</a></li>
<li><a href="https://gstcouncil.gov.in/sites/default/files/2024-06/circularno-32-cgst.pdf">GST Council: Circular No. 32/06/2018-GST</a></li>
<li><a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html">CBIC: CGST Rules, rule 49 (bill of supply)</a></li>
<li><a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46a_v1.00.html">CBIC: CGST Rules, rule 46A (invoice-cum-bill of supply)</a></li>
<li><a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html">CBIC: CGST Rules, rule 46 (tax invoice)</a></li>
<li><a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html">CBIC: IGST Act, section 10</a></li>
<li><a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf">PIB: GST Reforms 2025 backgrounder</a></li>
<li><a href="https://gstcouncil.gov.in/node/4365">GST Council: e-invoicing notification 10/2023-Central Tax</a></li>
<li><a href="https://www.taxmann.com/post/blog/time-limit-of-30-days-for-reporting-e-invoice-on-irp-portal-for-taxpayers-with-aato-of-10-crores-and-above-gstn-update/">Taxmann: 30-day time limit for reporting e-invoices</a></li>
<li><a href="https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/industries/56-gst-council-health-sector.pdf">Grant Thornton Bharat: 56th GST Council meeting, healthcare sector</a></li>
<li><a href="https://busy.in/gst-rates/hospital-bill/">BUSY: GST rates on hospital bills</a></li>
</ul>`,
};

export default post;
