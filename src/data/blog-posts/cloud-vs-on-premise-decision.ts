import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: "cloud-vs-on-premise-decision",
    title: "Cloud vs On-Premise Cost Comparison 2026: 3-Year TCO, AI Workloads and Data Rules",
    seoTitle: "Cloud vs On-Premise Cost Comparison: 3-Year TCO in 2026",
    excerpt: "Start in the public cloud, because it buys speed and elasticity while workloads still change. On-premise or colocation wins only for large, steady workloads you will run for at least three years and can afford to staff, and the same test applies to GPUs for AI.",
    author: "Abhi Pandey",
    date: "May 06, 2026",
    readTime: "13 min read",
    category: "Cloud",
    seoDescription: "Cloud vs on-premise cost comparison for 2026: a worked 3-year TCO, cloud waste, repatriation, API vs GPU costs for AI, data location rules and hybrid.",
    primaryKeyword: "cloud vs on-premise cost comparison",
    keywords: [
        "cloud vs on-premise",
        "when is on-premise cheaper than cloud",
        "cloud repatriation",
        "self-host LLM vs API cost",
        "cloud vs on-premise India DPDP",
        "hybrid cloud vs on-premise",
    ],
    relatedServices: ["ai-native-software-engineering", "ai-consulting"],
    techTags: ["AWS", "Kubernetes", "FinOps", "vLLM", "Anthropic Claude", "DPDP Act"],
    publishedAt: "2026-05-06T09:30:00.000Z",
    updatedAt: '2026-12-25T06:30:00.000Z',
    status: 'published',
    content: `<p>A cloud vs on-premise cost comparison in 2026 has a clear default: start in the public cloud. It turns a hardware bill into a monthly one, launches in days and spares you an infrastructure team. On-premise or colocated servers win only when a workload is large, steady and predictable, you can staff it, and it will run for three years or more. The same test applies to AI.</p>

<h2>Key takeaways</h2>
<ul>
<li><strong>Cloud is the default, but not because it is cheaper.</strong> You pay a premium for speed and elasticity, which is worth it while workloads still change.</li>
<li><strong>Waste is rising again.</strong> Wasted cloud spend rose to 29% in 2026, the first rise in five years, with AI workloads named as a driver, per <a href="https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows">Flexera's 2026 State of the Cloud report</a>. Fix waste before moving anything.</li>
<li><strong>On-premise pays only when three things hold:</strong> high, steady utilisation, a three-year horizon and savings of at least three times the extra people cost. We call it the 60-3-3 test.</li>
<li><strong>For AI, start with model APIs.</strong> Self-host an open-weight model only at high, steady volume or when data cannot leave your network.</li>
<li><strong>Data location is usually a design choice, not a legal wall.</strong> GDPR offers several <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/rules-international-data-transfers_en">mechanisms for moving data abroad</a>, and India's DPDP Rules allow cross-border transfers subject to government conditions, per <a href="https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/">SCC Online's summary</a>.</li>
<li><strong>Hybrid is where mature teams land:</strong> steady, heavy workloads on hardware you control, spiky ones in the cloud.</li>
</ul>

<h2>Repatriation, colocation and the other terms used here</h2>
<p><strong>Cloud repatriation</strong> means moving workloads from public cloud back to servers a company owns or leases in a colocation facility, usually to cut the cost of large, steady workloads.</p>
<p><strong>Colocation</strong> is renting space, power, cooling and network connectivity in a third-party data centre for servers you own. You control the hardware without building your own facility.</p>
<p><strong>An open-weight model</strong> is an AI model whose trained weights are published for download, so it can run on your own or rented hardware instead of only through the developer's paid API.</p>
<p><strong>Total cost of ownership (TCO)</strong> is the full cost of running a workload over a set period, usually three to five years. It covers hardware or cloud fees, facilities, licences, support and the people who operate it.</p>

<h2>Cloud vs on-premise: which should you choose in 2026?</h2>
<p>Choose the cloud if your workloads are still changing, your traffic is spiky or growing, or you do not want to hire people to run hardware. Choose on-premise or colocation only if usage is large, steady and predictable, and you can staff the operations work it needs. Most startups and SMEs sit firmly in the first group. It is also the default on our own <a href="/services/ai-native-software-engineering">custom software development</a> projects.</p>
<p>The cloud is rarely the cheapest way to run one fixed server for five years. It wins on what matters early: no capital outlay, launch in hours, pay for what you use, and someone else handles power, cooling and failed disks.</p>
<table>
<thead>
<tr><th>Factor</th><th>Public cloud</th><th>On-premise or colocation</th></tr>
</thead>
<tbody>
<tr><td>Upfront cost</td><td>Near zero, pay as you go</td><td>High: servers, storage and network bought up front</td></tr>
<tr><td>Cost at steady, high scale</td><td>Higher: you rent capacity indefinitely</td><td>Lower once hardware is amortised over three to five years</td></tr>
<tr><td>Time to launch</td><td>Hours to days</td><td>Weeks to months for procurement and racking</td></tr>
<tr><td>Spiky or unpredictable load</td><td>Scales up and down on demand</td><td>You buy for peak and pay for idle</td></tr>
<tr><td>Operations burden</td><td>Provider runs the physical layer</td><td>You own hardware, patching, spares and on-call</td></tr>
<tr><td>Best fit</td><td>New, growing or variable workloads</td><td>Large, stable, predictable baseline workloads</td></tr>
</tbody>
</table>
<p>The table has no overall winner. It has a crossover point: early on almost every row favours the cloud, and as a workload matures the cost and operations rows take over. If you are still choosing foundations, pair this with our guide on <a href="/blog/choose-right-tech-stack-saas">how to choose a tech stack for SaaS</a>.</p>

<h2>Cloud vs on-premise cost comparison: what does each really cost?</h2>
<p>The only fair comparison is TCO over the hardware's life, usually three to five years. Cloud TCO is compute, storage, data transfer, managed services and support, plus waste. On-premise TCO is amortised hardware, colocation and power, network, spares, licences and the people who run it. The people line is the one most spreadsheets leave out.</p>
<p>Waste is the cloud's biggest hidden line, and Flexera's 2026 survey links its rise to AI workloads. Flexera surveyed more than 750 people and sells cost tools, so treat it as a signal, not a census.</p>
<h3>A worked three-year example</h3>
<p>These are round, made-up inputs that show the method, not benchmarks. Replace every line with your own bill and real quotes. We assume three-year amortisation and ₹30 lakh a year per extra infrastructure engineer in India, fully loaded with on-call cover. The sums are in rupees. At a planning rate of ₹90 to the dollar, ₹30 lakh is about $33,000 and ₹3 crore about $333,000.</p>
<table>
<thead>
<tr><th>Per year (illustrative)</th><th>Small steady workload</th><th>Large steady workload</th></tr>
</thead>
<tbody>
<tr><td>Current cloud bill</td><td>₹30 lakh</td><td>₹3 crore</td></tr>
<tr><td>Hardware, amortised over 3 years</td><td>₹10 lakh (₹30 lakh upfront)</td><td>₹67 lakh (₹2 crore upfront)</td></tr>
<tr><td>Colocation, power and bandwidth</td><td>₹6 lakh</td><td>₹24 lakh</td></tr>
<tr><td>Saving before people</td><td>₹14 lakh</td><td>₹2.09 crore</td></tr>
<tr><td>Extra infrastructure engineers</td><td>₹30 lakh (one engineer)</td><td>₹60 lakh (two engineers)</td></tr>
<tr><td>Net saving</td><td>Minus ₹16 lakh</td><td>₹1.49 crore</td></tr>
<tr><td>Saving before people, as a multiple of people cost</td><td>0.5x: fails</td><td>3.5x: passes</td></tr>
</tbody>
</table>
<p>The small workload loses money even though its hardware costs a third of the cloud bill. You cannot hire 0.3 of an on-call rotation, so the first engineer wipes out the saving. Most companies that believe they are in the right-hand column are really in the left one.</p>
<p>Where your engineers sit changes the answer. US median pay for software developers was $135,980 in May 2025, per the <a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm">US Bureau of Labor Statistics</a>. Two engineers at that base pay cost about $272,000 a year, more than the large workload's ₹2.09 crore saving, which is about $232,000. The move that passes with an Indian operations team fails with a US one.</p>

<h2>When does on-premise become cheaper? The 60-3-3 test</h2>
<p>On-premise becomes cheaper when a workload is predictable, big enough that the saving is material, and long-lived enough to amortise hardware. Miss any one of the three and the move usually loses money once hidden costs arrive. We use a simple internal rule, the <strong>Brynex 60-3-3 test</strong>. Move a workload only when all three hold:</p>
<ul>
<li><strong>The 60: steady utilisation.</strong> Baseline use stays above roughly three-fifths of provisioned capacity for 12 months or more. If it still scales to zero at night or triples during launches, elasticity is still earning its keep.</li>
<li><strong>The first 3: a three-year horizon.</strong> You are confident the workload will run for at least three years, because owned hardware amortises over three to five. A shorter horizon means you never recover the capital.</li>
<li><strong>The second 3: three times the people cost.</strong> After hardware and colocation, the yearly saving is at least three times the fully loaded cost of the extra engineers and on-call cover. The buffer exists because self-hosting always costs more than the spreadsheet says.</li>
</ul>
<p>Before running the test, clean up. Right-size instances, delete idle resources, commit steady load to reserved pricing and set budget alerts. With 29% of spend wasted on average, many teams that think they have a cloud-versus-on-premise problem really have a utilisation problem.</p>

[CTA]

<h2>What is cloud repatriation, and does it actually save money?</h2>
<p>Cloud repatriation means moving workloads from public cloud back to servers you own or lease in a colocation facility. In practice it is selective: teams pull back a few heavy, steady workloads where the maths is obvious and leave everything else where it is. It is a reaction to bills that grew faster than the business, not a rejection of the cloud.</p>
<p>The best-documented case is 37signals, maker of Basecamp and HEY. The company was paying about $1.5 million a year for Amazon S3, and bought roughly $1.5 million of Pure Storage hardware holding 18 PB, as <a href="https://www.theregister.com/2025/05/09/37signals_cloud_repatriation_storage_savings">The Register reported in May 2025</a>. The new storage was expected to cost under $200,000 a year to run, saving about $1.3 million a year. The company said its total infrastructure bill would fall from $3.2 million to "well under a million".</p>
<figure><img src="/blog-assets/cloud-vs-on-premise-decision/cloud-vs-on-premise-3-year-cost.svg" alt="Cloud vs on-premise cost comparison chart: 37signals' three-year cumulative storage cost, Amazon S3 versus owned hardware, break-even near month 14" width="1200" height="720" loading="lazy" decoding="async"><figcaption>Cumulative three-year storage cost for 37signals, using the figures the company gave The Register: S3 at about $1.5M a year versus $1.5M of hardware plus under $200k a year to run. Staff are excluded. Source: <a href="https://www.theregister.com/2025/05/09/37signals_cloud_repatriation_storage_savings">The Register, 9 May 2025</a>; chart by Brynex Labs.</figcaption></figure>
<p>These are the company's projections, not audited savings. 37signals also had the preconditions the 60-3-3 test checks: large, steady workloads and an operations team already in place, so the move needed no extra staff. Copy the reasoning, not the conclusion.</p>
<p>In systems we review, the first candidates are usually storage-heavy archives, databases with flat query volume and always-on compute. Bursty and experimental services stay in the cloud.</p>

<h2>Should AI workloads run on cloud APIs or your own GPUs?</h2>
<p>Start with a hosted model API: pay per token, provision nothing and switch models as prices fall. Rent cloud GPUs to fine-tune or pilot an open-weight model. Buy or colocate GPUs only when a model will be busy most of the day for years, or when contracts forbid sending data to a third party.</p>
<table>
<thead>
<tr><th>Option</th><th>Cost model</th><th>Best for</th><th>Main risk</th></tr>
</thead>
<tbody>
<tr><td>Model API</td><td>Per token, no upfront cost</td><td>Most products, uneven traffic, fast iteration</td><td>Bill grows with usage; data leaves your network</td></tr>
<tr><td>Rented cloud GPUs</td><td>Per hour</td><td>Fine-tuning, evaluations, open-weight pilots</td><td>Idle GPUs are expensive; capacity can be scarce</td></tr>
<tr><td>Own or colocated GPUs</td><td>Capital plus power, cooling and people</td><td>Steady, high-volume inference; strict data control</td><td>Hardware ages while models and prices move</td></tr>
</tbody>
</table>
<h3>What does API inference actually cost?</h3>
<p>Less than most people expect, and it is easy to estimate. Anthropic's <a href="https://platform.claude.com/docs/en/about-claude/pricing">official pricing page</a> (checked 25 December 2026) lists Claude Sonnet 5.6 at $2 per million input tokens and $10 per million output tokens. It lists Haiku 5.5 at $0.10 and $0.50 for prompts up to 100,000 tokens.</p>
<p>Take a support assistant handling 10,000 conversations a day, each using 3,000 input and 500 output tokens. On Sonnet 5.6 that is $60 of input and $50 of output, about $110 a day or $3,300 a month. On Haiku 5.5 the same traffic costs about $5.50 a day.</p>
<p>Batch processing gets a 50% discount, and Sonnet 5.6 cache hits cost 0.05 times the base input rate, according to the <a href="https://platform.claude.com/docs/en/about-claude/pricing">same Anthropic page</a>. Caching helps when every request repeats a long system prompt. Claude 4.7 and later models also produce about 30% more tokens for the same text, per <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's pricing notes</a>, so measure on the model you will actually use.</p>
<p>Prices keep falling, too. Stanford HAI's <a href="https://hai.stanford.edu/ai-index/2025-ai-index-report">2025 AI Index</a> found that inference for a system at GPT-3.5 level became more than 280 times cheaper between November 2022 and October 2024. That data is two years old, but the direction matters: buying GPUs locks in today's cost curve.</p>
<h3>When does self-hosting an open-weight model pay off?</h3>
<p>When the GPU stays busy. Apply the 60-3-3 test to GPU utilisation: if inference would keep a card working most of the day for three years, self-hosting can beat per-token pricing. Other valid reasons are contracts that keep data on your network, offline or edge use, and pinning a model version for regulated work.</p>
<p>Budget for an inference server such as vLLM, evaluations, upgrades and on-call, not just the cards. Our guide to <a href="/blog/how-much-do-ai-agents-cost-2026">what AI agents cost to build and run</a> covers the full monthly bill. If you are still deciding whether an AI idea is worth building at all, our <a href="/services/ai-consulting">AI consulting</a> review tests it on data, risk and cost first.</p>

<h2>Do data protection laws force you on-premise?</h2>
<p>Rarely. The main privacy laws govern how you protect and move personal data, not whether you rent or own the servers.</p>
<ul>
<li><strong>EU (GDPR).</strong> Personal data can leave the EU through what the European Commission calls "a diversified toolkit of mechanisms", including adequacy decisions and standard contractual clauses, per its page on <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/rules-international-data-transfers_en">rules on international data transfers</a>.</li>
<li><strong>US health data (HIPAA).</strong> The technical safeguards in <a href="https://www.govinfo.gov/content/pkg/CFR-2023-title45-vol2/pdf/CFR-2023-title45-vol2-sec164-312.pdf">45 CFR 164.312</a> cover access control, audit controls, integrity, authentication and transmission security. They bind "a covered entity or business associate" and do not say where the server must sit.</li>
<li><strong>India (DPDP).</strong> Cross-border transfers are allowed subject to government conditions. The next section has the detail.</li>
</ul>
<p>A contract, a sector regulator or a customer's procurement team is more likely to fix a location than the general law, so read those first. This is engineering guidance, not legal advice.</p>

<h2>What changes for cloud vs on-premise in India?</h2>
<p>Indian cloud demand is growing fast. Gartner forecasts end-user public cloud spending in India at $17.5 billion in 2026, up 28.1% from $13.7 billion in 2025. IaaS grows fastest at 40% and PaaS at 25.4%, as reported by <a href="https://www.freepressjournal.in/tech/indias-public-cloud-spending-to-cross-17-billion-in-2026-amid-ai-driven-demand-report">Free Press Journal</a>. The Gartner analyst quoted named application modernisation and digital sovereignty as drivers.</p>
<h3>Does the DPDP Act require data to stay in India?</h3>
<p>Not as a blanket rule. The Digital Personal Data Protection Rules, 2025 were notified in November 2025 with an eighteen-month period for phased compliance, per the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB backgrounder</a>. By our count that puts most obligations in May 2027. <a href="https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/">SCC Online's summary</a> notes that cross-border transfers are allowed subject to conditions the Central Government may set. It adds that security safeguards also bind the processors a business hires.</p>
<p>So the cloud does not make you non-compliant, and on-premise does not make you compliant. Encryption, access control, audit logs and breach response matter wherever the servers sit. The highest penalty, up to ₹250 crore, applies to a failure to keep reasonable security safeguards. Significant Data Fiduciaries must also follow government directions on restricted categories of data, including local storage where needed. Both points are in the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">same PIB backgrounder</a>. Sector regulators can add stricter localisation rules, so check yours.</p>
<p>Our <a href="/blog/dpdp-act-health-tech-builders">DPDP guide for health-tech builders</a> goes deeper. This is engineering guidance, not legal advice.</p>
<h3>Indian regions and rupee exposure</h3>
<p>AWS runs Mumbai (ap-south-1) and Hyderabad regions, and Microsoft Azure and Google Cloud also operate regions in India, so latency and data location rarely force an on-premise decision. The India-specific issue is currency. Hyperscaler and model-API prices are set in US dollars, so a weaker rupee raises your bill, and Indian invoices add GST. Owned hardware swaps that monthly exposure for a one-time purchase and rupee salaries.</p>

<h2>Is hybrid cloud the best of both worlds?</h2>
<p>For most mature organisations, yes. Hybrid puts each workload on the cost model that fits it: the database running hot every day on owned hardware, the launch-day spike and the prototype in the cloud. Containers and infrastructure as code make moving a workload a technical decision, not a rewrite. The price is two environments, two networks and two security perimeters.</p>
<p>Use this sequence to decide, one workload at a time:</p>
<ol>
<li><strong>Is the workload still changing, spiky or seasonal?</strong> Keep it in the cloud.</li>
<li><strong>Does a law or contract forbid a third-party host?</strong> Plan for private or on-premise infrastructure from day one.</li>
<li><strong>Does it need GPUs?</strong> Use an API first, rented GPUs for experiments, and owned GPUs only if they would stay busy.</li>
<li><strong>Have you removed waste?</strong> If not, do that before anything else.</li>
<li><strong>Does it pass 60-3-3?</strong> If yes, it is a candidate for colocation. If not, optimise it in place.</li>
<li><strong>Can you staff two environments?</strong> Go hybrid only if the answer is yes.</li>
</ol>

<h2>How we make this call at Brynex Labs</h2>
<p><a href="/case-studies/clinizy-care">Clinizy Care</a>, the hospital management software we build and run for Indian clinics, lives entirely on AWS in Mumbai (ap-south-1). It uses EC2 for compute, S3 for files, SES for email, SQS queues with dead-letter queues for WhatsApp and PDF jobs, and MongoDB as its database. Cloud fits the economics: many small clinics on plans from ₹1,499 a month + GST, a small senior team with no wish to rack servers, and patient data that should sit in India.</p>
<p>Some trade-offs are deliberate. The live OPD queue streams to waiting-room screens from a single process, which is cheap and simple. Scaling it horizontally would need a pub/sub layer, a cost we chose not to pay yet.</p>
<p>For client systems we start with a 12-month utilisation inventory per service, clean up waste, then apply the 60-3-3 test. For AI features we look at prompt caching and routing simple requests to smaller models before anyone prices a GPU. That is how we run architecture and cost reviews.</p>
<p>Cloud vs on-premise is a maths problem, not a belief. Start in the cloud, cut waste, test your biggest steady workloads against 60-3-3 and move only the ones that clearly pass. Whether to build the software at all is the earlier question, and our <a href="/blog/build-vs-buy-software">build vs buy software cost</a> guide covers it. For a new build, our <a href="/tools/software-cost-estimator">software cost estimator</a> gives a first range, and our <a href="/services/ai-native-software-engineering">custom software development</a> team can review your architecture and cloud bill.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Is on-premise more secure than cloud?</h3>
<p>Not by default. Security depends on configuration, patching, access control and monitoring, and the major clouds give you strong tools for all four. On-premise gives physical control but makes power, cooling and hardware failure your problem. 57% of respondents said their latest major outage cost over $100,000, and power was the leading cause, in <a href="https://intelligence.uptimeinstitute.com/resource/annual-outage-analysis-2026">Uptime Institute's 2026 outage analysis</a>.</p>
<h3>Can I use both cloud and on-premise?</h3>
<p>Yes, and most mature companies do. Hybrid keeps steady, heavy workloads such as large databases and storage on hardware you control, and leaves spiky, seasonal or experimental services in the cloud. The price is operating two environments, so go hybrid only when a specific workload clearly passes a break-even test like 60-3-3.</p>
<h3>What is cloud repatriation?</h3>
<p>Cloud repatriation is moving workloads from public cloud back to owned or colocated servers. It is usually partial: companies move a few large, predictable workloads where the saving is obvious and keep the rest in the cloud. 37signals is the best-known example, projecting about $1.3 million a year saved on storage alone.</p>
<h3>When does on-premise become cheaper than cloud?</h3>
<p>When three things hold. The workload runs at high, steady utilisation for a year or more and will keep running for at least three years. The yearly saving after hardware and colocation is also at least three times the cost of the extra engineers. Below that scale, salaries usually erase the hardware saving.</p>
<h3>Does the cloud help with DPDP or GDPR compliance?</h3>
<p>It helps, but it does not make you compliant on its own. Major clouds offer encryption, key management, access logs and regional hosting, which make obligations easier to meet. You still own consent, purpose limits, breach response and how your own team touches data. Under India's DPDP Rules, security safeguards also bind your processors.</p>
<h3>Should I self-host an LLM?</h3>
<p>Usually not at first. Hosted APIs are cheap per request, need no GPUs and let you switch models as prices fall. Self-host an open-weight model when inference would keep GPUs busy most of the day for years, when contracts forbid sending data to a third party, or when you must pin a model version.</p>

<h2>Sources</h2>
<p>This guide draws on how we run Clinizy Care on AWS Mumbai and on the cost reviews we do for clients. The worked example uses illustrative inputs, and the chart uses the figures 37signals gave The Register. Sources were checked on 25 December 2026.</p>
<ul>
<li><a href="https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows">Flexera: 2026 State of the Cloud press release</a>.</li>
<li><a href="https://www.theregister.com/2025/05/09/37signals_cloud_repatriation_storage_savings">The Register: 37signals cloud repatriation storage savings</a>.</li>
<li><a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic: Claude API pricing</a>.</li>
<li><a href="https://hai.stanford.edu/ai-index/2025-ai-index-report">Stanford HAI: AI Index Report 2025</a>.</li>
<li><a href="https://www.freepressjournal.in/tech/indias-public-cloud-spending-to-cross-17-billion-in-2026-amid-ai-driven-demand-report">Free Press Journal: India's public cloud spending to cross $17 billion in 2026 (Gartner)</a>.</li>
<li><a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB: Digital Personal Data Protection Rules, 2025 backgrounder</a>.</li>
<li><a href="https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/">SCC Online: DPDP Rules 2025 key highlights</a>.</li>
<li><a href="https://intelligence.uptimeinstitute.com/resource/annual-outage-analysis-2026">Uptime Institute: Annual Outage Analysis 2026</a>.</li>
<li><a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/rules-international-data-transfers_en">European Commission: Rules on international data transfers</a>.</li>
<li><a href="https://www.govinfo.gov/content/pkg/CFR-2023-title45-vol2/pdf/CFR-2023-title45-vol2-sec164-312.pdf">US Government Publishing Office: 45 CFR 164.312, technical safeguards</a>.</li>
<li><a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm">US Bureau of Labor Statistics: Software Developers, Occupational Outlook Handbook</a>.</li>
</ul>`,
};

export default post;
