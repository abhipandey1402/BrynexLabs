export default {
    slug: 'ai-agent-readiness-checklist',
    title: 'AI Agent Readiness Checklist: 12 Things Your Business Needs Before You Build',
    seoTitle: 'AI Agent Readiness Checklist: 12-Point Self-Assessment',
    excerpt: 'Your business is ready for AI agents when you can name one high-volume workflow, the agent can reach its data and systems, and one person owns the result. This 12-point checklist scores data, permissions, governance, privacy compliance and skills before you spend on a build.',
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'AI agent readiness checklist: score your business on 12 points covering data, systems, permissions, governance, privacy law and skills before you build.',
    primaryKeyword: 'AI agent readiness checklist',
    keywords: ['AI readiness assessment', 'is my business ready for AI agents', 'data readiness for AI agents', 'AI readiness checklist India DPDP', 'agentic AI governance checklist'],
    relatedServices: ['ai-consulting', 'ai-agents-automation'],
    techTags: ['AI readiness assessment', 'Data readiness', 'GDPR', 'DPDP Act', 'LLM evals', 'Observability', 'Human-in-the-loop'],
    content: `
        <p>Your business is ready for an AI agent when three things are true. You can name one repetitive, high-volume workflow worth automating, the agent can reach the data and systems it depends on, and one person owns the result. Score those, plus nine supporting checks on data, permissions, governance and privacy compliance, with the 12-point AI agent readiness checklist below before you spend on a build.</p>
        <p>Most organisations are not there yet, and that is normal. Close to three-quarters of companies plan to deploy agentic AI within two years, yet only 21% of them have a mature governance model for autonomous agents, found Deloitte's <a href="https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html">State of AI in the Enterprise 2026</a> survey of 3,235 leaders. Gartner predicted in February 2025 that organisations would abandon 60% of AI projects that lack AI-ready data through 2026, <a href="https://www.freevacy.com/news/gartner/gartner-reveals-60-of-ai-projects-with-data-issues-will-fail/6155">as reported by Freevacy</a>. Readiness work is cheaper than a cancelled project, and it is where our <a href="/services/ai-consulting">AI consulting</a> engagements start.</p>

        <h2>Key takeaways</h2>
        <ul>
            <li><strong>Readiness belongs to a task, not a company.</strong> A ten-person firm with one clean, documented workflow is more ready than an enterprise with a hundred vague ones.</li>
            <li><strong>Data and access decide most pilots.</strong> If you cannot export 90 days of labelled records from one source of truth, fix that before you build.</li>
            <li><strong>Operational controls are part of readiness.</strong> Least-privilege permissions, a kill switch, rollback, audit logs and cost caps should exist before launch, not after an incident.</li>
            <li><strong>Privacy law is a line item.</strong> An agent that logs personal data falls under GDPR, HIPAA or India's DPDP Act, whichever covers your users. Most DPDP Rules duties apply from 13 May 2027.</li>
            <li><strong>Score before you spend.</strong> Nine or more out of 12 means you are ready for a scoped pilot; below six, start with data and governance.</li>
        </ul>

        <h2>Is my business ready for AI agents?</h2>
        <p>You are ready when you can describe one workflow clearly enough for a new hire to follow: the inputs, the steps, the systems involved and what a good outcome looks like. If you cannot write that down, an agent cannot do it either. Vagueness in the brief becomes unpredictability in production.</p>
        <p>Run this three-question test first:</p>
        <ol>
            <li><strong>Is there a named workflow?</strong> Not "use AI in support" but "draft first replies to billing questions in the ticket queue".</li>
            <li><strong>Can the agent reach what it needs?</strong> Read access to the data, and APIs for any action it must take.</li>
            <li><strong>Does one person own the outcome?</strong> Someone who owns the metric and can approve changes to what the agent may do.</li>
        </ol>
        <p>Three yeses mean a pilot is worth scoping. The 12-point checklist below then tells you what to prepare. Notice what is missing: you do not need an in-house AI team or a data science function to be ready for a first agent. That matters wherever AI talent is scarce. In India, for example, 59% of organisations cite a persistent shortage of skilled AI talent, and more than 95% allocate under 20% of their IT budget to AI and ML, per the <a href="https://www.ey.com/en_in/newsroom/2025/11/india-s-ai-shift-from-pilots-to-performance-47-percent-of-enterprises-have-multiple-ai-use-cases-live-in-production-ey-cii-report">EY-CII AIdea of India: Outlook 2026</a> report. Partnering for the build is common; owning the outcome cannot be outsourced.</p>
        <p>Not sure which workflow to bring? Score your candidates first with the five-factor method in our guide to <a href="/blog/ai-agents-in-business-practical-guide">AI agent use cases for business</a>. If the winner is purely rule-based, an agent may be the wrong tool: a workflow tool or a script will be cheaper and more predictable, as our comparison of <a href="/blog/ai-agents-vs-rpa-vs-zapier-which-automation-fits">AI agents, RPA and Zapier</a> explains.</p>

        <h2>The 12-point AI agent readiness checklist</h2>
        <p>This is the checklist we run before quoting any agent build. Score each point yes, partial or no, and collect the evidence in the last column, because "we think so" is not a yes. Copy the table into a spreadsheet and fill it in with the person who owns the workflow.</p>
        <table>
            <thead>
                <tr><th>#</th><th>Checkpoint</th><th>What good looks like</th><th>Evidence to check</th></tr>
            </thead>
            <tbody>
                <tr><td>1</td><td>A named workflow</td><td>One task, one queue, written in a sentence a new hire understands</td><td>The written brief and the queue or inbox it lives in</td></tr>
                <tr><td>2</td><td>A measured baseline</td><td>Weekly volume, minutes per task, cost per item and error rate known today</td><td>Last month's report or a two-week time study</td></tr>
                <tr><td>3</td><td>An accountable owner</td><td>One person owns the metric and approves changes to the agent's limits</td><td>A named owner with authority in the project brief</td></tr>
                <tr><td>4</td><td>One source of truth</td><td>The records the task depends on live in one queryable system that everyone treats as correct</td><td>A 90-day export with clean, labelled fields</td></tr>
                <tr><td>5</td><td>Current knowledge to ground answers</td><td>Policies, SOPs and product docs are current and owned</td><td>Last-updated dates and a named owner per document</td></tr>
                <tr><td>6</td><td>An evaluation set</td><td>50 to 100 real cases with known-good outcomes</td><td>A labelled spreadsheet you can score the agent against</td></tr>
                <tr><td>7</td><td>APIs and approved credentials</td><td>Every system the agent acts in has an API or integration hook</td><td>Written approval for each credential, read and write separately</td></tr>
                <tr><td>8</td><td>Least-privilege permissions and cost caps</td><td>The agent can call only the tools it needs, with value and spend limits</td><td>A tool allowlist with argument limits and a monthly spend cap</td></tr>
                <tr><td>9</td><td>Decision boundaries and handoff</td><td>What the agent may do alone vs escalate is written down</td><td>An escalation rule, a human queue and a response-time target</td></tr>
                <tr><td>10</td><td>Audit log, kill switch and rollback</td><td>Every agent action is logged and can be paused or reversed</td><td>A tested off switch and a rollback procedure</td></tr>
                <tr><td>11</td><td>Privacy law and data handling</td><td>You know which personal data the agent sees, where it goes and how long logs are kept</td><td>A data-flow diagram, notices and vendor processing terms</td></tr>
                <tr><td>12</td><td>Skills and budget to run it</td><td>Someone can maintain prompts, evals and integrations after launch, with a run budget</td><td>A named maintainer and a monthly run-cost line in the budget</td></tr>
            </tbody>
        </table>
        <h3>How to score your readiness</h3>
        <p>Count each yes as 1, partial as 0.5 and no as 0. Then read the total:</p>
        <ul>
            <li><strong>9 to 12:</strong> ready for a scoped pilot on this workflow.</li>
            <li><strong>6 to 8.5:</strong> targeted preparation first, usually data, permissions or ownership.</li>
            <li><strong>Below 6:</strong> start with data and governance, not a build. Otherwise you pay engineers to discover gaps a whiteboard session would have found.</li>
        </ul>
        <p>One override applies whatever the total: a "no" on points 3, 4 or 10 blocks launch. Without an owner, a source of truth or an off switch, a high score elsewhere does not make the project safe.</p>
        <figure><img src="/blog-assets/ai-agent-readiness-checklist/ai-agent-readiness-scorecard.svg" alt="AI agent readiness checklist scorecard: 12 points in four dimensions, three blocker points and score bands from prepare to pilot" width="1200" height="740"><figcaption>The 12 checkpoints grouped into four dimensions, with the three blockers and the score bands. Source: Brynex Labs 12-point AI agent readiness checklist, November 2026.</figcaption></figure>

        [CTA]

        <h2>What data do you need to build an AI agent? Data readiness in five minutes</h2>
        <p>You need three data assets: a reliable system of record the agent can read, a curated knowledge base to ground its answers, and a set of real examples to test it against. Volume matters far less than cleanliness and access.</p>
        <p><strong>The system of record</strong> is the one system whose records everyone treats as correct: customers, orders, tickets, invoices. <strong>The knowledge base</strong> is what the agent reasons over: policies, SOPs, product documents and past resolutions, usually served through a retrieval (RAG) layer. If you do not have that layer yet, <a href="/services/rag-development">RAG development services</a> build it over your own documents. <strong>The evaluation set</strong> is 50 to 100 real cases with known-good outcomes. It turns "good enough to ship" into a measured decision.</p>
        <h3>A five-minute data readiness test</h3>
        <ol>
            <li>Can you export the last 90 days of records for this workflow, with the outcome labelled (approved, rejected, resolved, escalated)?</li>
            <li>Is there one system everyone agrees is correct when two copies disagree?</li>
            <li>Do the policy documents have an owner and a last-updated date from this year?</li>
            <li>When a record is wrong, does someone fix it at the source rather than in a spreadsheet copy?</li>
            <li>Could you hand 50 of those records to a new hire and get the same decisions your team makes?</li>
        </ol>
        <p>Two or more "no" answers mean data work comes first. Gartner's warning about abandoned projects comes from the same place: 63% of organisations lacked confidence in their data management practices for AI, in the survey <a href="https://www.freevacy.com/news/gartner/gartner-reveals-60-of-ai-projects-with-data-issues-will-fail/6155">Freevacy reports</a>. That survey dates from July 2024, so treat it as background rather than a current measure. You do not need a data lake; you need the slice this workflow touches to be accurate, accessible and current.</p>

        <h2>Which operational controls must be in place before launch?</h2>
        <p>Before an agent touches live systems you need five controls: least-privilege permissions, spend and step caps, an audit log, a kill switch and a rollback path. Most readiness checklists skip these, yet they decide how bad a bad day gets. Our <a href="/blog/ai-agent-guardrails-evals-production">guardrails and evals playbook</a> shows how to build each one.</p>
        <p>The research shows why. Among deployed agents, 69% retrieve confidential data and 74% rely on human-in-the-loop evaluation, according to <a href="https://arxiv.org/html/2512.04123v3">Measuring Agents in Production</a>, a study led by UC Berkeley researchers using 306 survey responses and 20 case studies. Production agents are bounded, supervised and close to sensitive data, so the controls have to match.</p>
        <table>
            <thead>
                <tr><th>Control</th><th>What it means in practice</th><th>Ready when</th></tr>
            </thead>
            <tbody>
                <tr><td>Least privilege</td><td>The agent gets only the tools and records the task needs, read and write separated</td><td>Each tool is on an allowlist with argument limits</td></tr>
                <tr><td>Spend and step caps</td><td>Hard limits on model spend, tool calls and loop length per run</td><td>A runaway run stops itself and alerts someone</td></tr>
                <tr><td>Audit log</td><td>Every input, retrieval, tool call and output is recorded</td><td>You can reconstruct any decision a week later</td></tr>
                <tr><td>Kill switch</td><td>One action pauses the agent and routes work to humans</td><td>It has been tested, not just designed</td></tr>
                <tr><td>Rollback</td><td>Agent actions can be reversed or compensated</td><td>You know how to undo a wrong refund or update</td></tr>
            </tbody>
        </table>
        <h3>An agentic AI governance checklist you can borrow</h3>
        <p>If you want an external frame for governance, use the NIST AI Risk Management Framework, a voluntary framework <a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST released in January 2023</a>; a draft version 2.0 went out for comment in December 2026. Its core has four functions, govern, map, measure and manage, per <a href="https://airc.nist.gov/airmf-resources/airmf/5-sec-core/">NIST's AI Resource Center</a>. Our checklist maps onto them: points 3 and 11 are govern, 1, 2 and 4 are map, 6 is measure, and 8 to 10 are manage.</p>

        <h2>Which privacy laws apply to an AI agent?</h2>
        <p>The privacy law that covers your customers also covers your agent. An agent that reads customer records, stores transcripts or sends data to a model provider is processing personal data, and these laws do not treat AI as a separate case. Three regimes come up most often:</p>
        <ul>
            <li><strong>GDPR (people in the EU):</strong> a personal data breach must be reported to the data protection authority within 72 hours, unless it is unlikely to put people at risk, per the <a href="https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en">European Data Protection Board</a>. Your agent's logs must be good enough to meet that clock.</li>
            <li><strong>HIPAA (US patient data):</strong> affected individuals must be told of a breach within 60 calendar days of discovery, under <a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.404">45 CFR 164.404</a>.</li>
            <li><strong>India's DPDP Act:</strong> the Digital Personal Data Protection Act 2023 and the DPDP Rules 2025 cover the digital personal data of people in India. Most obligations apply from 13 May 2027.</li>
        </ul>
        <h3>India's DPDP Rules: the dates that matter</h3>
        <p>The Rules were notified in the Gazette dated 13 November 2025; the government's <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB backgrounder</a> gives 14 November and sets an 18-month phased compliance period. Law firm King, Stubb &amp; Kasiva, writing on <a href="https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss">Legal500</a>, lists the Consent Manager provisions from 13 November 2026. The core obligations (notice, security safeguards, breach notification, retention and data principal rights) follow from 13 May 2027. Penalties are large: up to ₹250 crore (about $28 million at ₹90 to the dollar) for failing to maintain reasonable security safeguards, per the PIB backgrounder. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP guide for builders</a> goes deeper.</p>
        <h3>What to add to your readiness review, whichever law applies</h3>
        <ul>
            <li><strong>Data map:</strong> which personal data the agent reads, writes, logs and sends to third parties, including model providers.</li>
            <li><strong>Notice and consent:</strong> the notice you give customers covers the purposes for which the agent processes their data.</li>
            <li><strong>Minimisation:</strong> send the model only the fields the task needs, and keep personal details out of logs where you can.</li>
            <li><strong>Retention:</strong> a written period for transcripts and traces, with deletion that actually runs.</li>
            <li><strong>Rights and breaches:</strong> know your deadlines. In India, the PIB backgrounder gives 90 days to respond to rights requests, and Rule 7 of the <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">DPDP Rules 2025</a> gives 72 hours to report a breach to the Data Protection Board. Your agent's logs need to support both.</li>
            <li><strong>Processor terms:</strong> written data-processing terms with every vendor in the chain.</li>
        </ul>
        <p>This section is general information, not legal advice; confirm specifics with your counsel.</p>

        <h2>Which readiness gap should you fix first?</h2>
        <p>Fix data access first, then decision boundaries, then governance. Data takes the longest calendar time and nothing ships without it. Where a system has no usable API, scope that connector first; it is the kind of work <a href="/services/ai-integration-services">AI integration services</a> cover. Boundaries and governance are cheap to write down and prevent the expensive mistakes. If the real problem is that the workflow itself is fuzzy, sharpen the brief until a new hire could follow it, then score again.</p>
        <p>Budget is the other early decision. Keep the pilot budget separate from the run budget, and agree the success threshold and the stop threshold before you start. A pilot's job is to buy evidence cheaply. In India, a Brynex agent pilot starts at ₹49,999 plus GST and runs 2 to 4 weeks. International projects are quoted in USD after a scoping call. Our <a href="/blog/how-much-do-ai-agents-cost-2026">AI agent cost guide</a> covers build and monthly run costs.</p>

        <h2>How we run readiness reviews at Brynex Labs</h2>
        <p>We are an engineering team in India working with clients at home and abroad. Our consulting work usually starts with this checklist, filled in with the workflow owner. We look for the reason a project would fail, not the reason it might succeed, and we say "not yet" when the data or ownership is missing.</p>
        <p>Three lessons from our own builds shape how we score:</p>
        <ul>
            <li><strong>Not every workflow needs an agent.</strong> On the <a href="/case-studies/healthcare-ai-platform-agent-roadmap">five-product healthcare AI platform</a> we engineered, only one product runs language-model agents today. Three run deterministic engines (referral triage rules, an outreach workflow engine and a rate-benchmarking engine), and the fifth runs speech models. Add an agent only where it saves real time at acceptable risk.</li>
            <li><strong>Keep facts in the database.</strong> In <a href="/products/clinizy-care">Clinizy Care</a>, our hospital management software, every clinic's data is scoped by a fail-closed tenant guard on every query. Our planned AI features follow the same rule: the owner's morning brief (on the roadmap) takes every figure from a database query, and the AI only ranks and explains.</li>
            <li><strong>Guard the input, not just the output.</strong> On the healthcare AI platform we engineered, an input guardrail rejects non-clinical input before the drafting agent sees it. Readiness includes deciding what the agent should refuse.</li>
        </ul>
        <p>If the score says build, we scope a pilot; the packages are on our <a href="/pricing">pricing page</a>. If it says prepare, we tell you which rows to fix and roughly what that involves.</p>
        <p>Score the checklist honestly, fix the one or two rows that fail and run a small, measurable pilot rather than a broad programme. If you want a second opinion, our <a href="/services/ai-consulting">AI consulting team</a> runs readiness reviews against this checklist and tells you plainly whether to build now or prepare first.</p>

        [CTA]

        <h2>Frequently asked questions</h2>
        <h3>What is an AI readiness assessment?</h3>
        <p>An AI readiness assessment is a structured check of whether a specific workflow, its data, its systems and the people around it can support an AI system safely. A good one ends with a score and a short list of gaps to fix, not a slide deck. For agents, it should also cover permissions, kill switches, audit logs and privacy obligations.</p>
        <h3>How long does it take to get AI-ready?</h3>
        <p>It depends on which rows fail. Writing down decision boundaries, naming an owner and setting spend caps can be done in days. Cleaning the data slice for one workflow, getting API credentials approved and building an evaluation set usually take longer, because they depend on other teams. Fix the slowest item first and run the pilot as soon as the blocking rows turn green.</p>
        <h3>Do small businesses need an AI readiness assessment?</h3>
        <p>Yes, but a light one. A small business can run the 12-point checklist in an afternoon with the person who owns the workflow. Small teams often score well on ownership and clarity, and poorly on data and access, because records live in spreadsheets and WhatsApp chats. Fixing that one data slice is usually the best first investment.</p>
        <h3>Can you start a pilot before every row is green?</h3>
        <p>Yes, if the three blockers pass: an owner, a source of truth and an off switch. Start in draft mode, where the agent proposes and a person approves every action, on a small slice of the queue. That exposes the remaining gaps with real data while the risk stays low. Close them before you widen what the agent may do alone.</p>

        <h2>Sources</h2>
        <p>This is the checklist we use before quoting agent builds, shaped by the healthcare platform case study and by running Clinizy Care. Figures come from the sources below, checked on 25 December 2026.</p>
        <ul>
            <li><a href="https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html">Deloitte: State of AI in the Enterprise 2026 press release</a></li>
            <li><a href="https://www.freevacy.com/news/gartner/gartner-reveals-60-of-ai-projects-with-data-issues-will-fail/6155">Freevacy: Gartner reveals 60% of AI projects with data issues will fail</a></li>
            <li><a href="https://www.ey.com/en_in/newsroom/2025/11/india-s-ai-shift-from-pilots-to-performance-47-percent-of-enterprises-have-multiple-ai-use-cases-live-in-production-ey-cii-report">EY India: EY-CII AIdea of India Outlook 2026 press release</a></li>
            <li><a href="https://arxiv.org/html/2512.04123v3">arXiv: Measuring Agents in Production (Pan et al.)</a></li>
            <li><a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST: AI Risk Management Framework</a></li>
            <li><a href="https://airc.nist.gov/airmf-resources/airmf/5-sec-core/">NIST AI Resource Center: AI RMF Core</a></li>
            <li><a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf">PIB: Digital Personal Data Protection Rules 2025 backgrounder</a></li>
            <li><a href="https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss">Legal500 (King, Stubb &amp; Kasiva): DPDP Act and Rules 2025 compliance milestones</a></li>
            <li><a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">MeitY: Digital Personal Data Protection Rules 2025 (Gazette text)</a></li>
            <li><a href="https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en">European Data Protection Board: data breaches</a></li>
            <li><a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.404">eCFR: 45 CFR 164.404, notification to individuals</a></li>
        </ul>
    `,
};
