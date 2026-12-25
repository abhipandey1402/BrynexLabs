export default {
    slug: 'ai-agent-guardrails-evals-production',
    title: 'AI Agent Guardrails and Evals: How to Ship Agents That Hold Up in Production',
    seoTitle: 'AI Agent Guardrails and Evals: A Production Playbook',
    excerpt: 'AI agent guardrails are runtime controls on what an agent can read, say and do; evals are the repeatable tests that prove it works. This playbook maps five guardrail layers to the OWASP 2026 LLM and agentic risk lists, sets step and spend limits, and covers eval types, monitoring and an incident runbook.',
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'AI agent guardrails and evals for production: five guardrail layers mapped to OWASP 2026 risks, test sets, LLM judges, approval tiers and an incident runbook.',
    primaryKeyword: 'AI agent guardrails and evals',
    keywords: ['AI agent guardrails', 'LLM guardrails', 'how to evaluate AI agents', 'LLM evals in production', 'AI agent monitoring', 'prompt injection guardrails', 'guardrails vs evals', 'human-in-the-loop approval'],
    relatedServices: ['ai-agents-automation', 'generative-ai-development'],
    techTags: ['OWASP LLM Top 10', 'OWASP Agentic Top 10', 'LLM evals', 'LLM-as-judge', 'LangSmith', 'OpenTelemetry', 'Prompt injection', 'Human-in-the-loop', 'DPDP Act'],
    content: `
        <p>AI agent guardrails and evals solve two different problems. <strong>Guardrails</strong> are runtime controls that limit what an agent can read, say and do. <strong>Evals</strong> are repeatable tests that measure how often it does the job correctly. Guardrails stop a bad action in the moment. Evals tell you, before launch and after every change, how often the agent gets things wrong. Skip either and you hear about failures from customers, auditors or the cloud bill.</p>
        <p>Security is now the main thing holding agents back. 33% of companies name security and compliance as their top blocker to putting agents in production, up from 16% a year earlier, in LangChain's <a href="https://www.langchain.com/state-of-agent-engineering">2027 State of Agent Engineering</a> survey of 1,106 respondents. It is a vendor survey, so treat it as directional. Failures are also more visible: the AI Incident Database recorded 362 incidents in 2025, up from 233 in 2024, according to the <a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">Stanford AI Index 2026</a>.</p>

        <h2>Key takeaways</h2>
        <ul>
            <li><strong>Guardrails block; evals measure.</strong> Guardrails act on each request at runtime. Evals score the agent on a fixed test set before launch and after every change.</li>
            <li><strong>Map guardrails to named risks.</strong> Prompt injection, excessive agency, data leaks and runaway spend each need a specific control. OWASP's 2026 lists for LLM and agentic applications name them.</li>
            <li><strong>Gate by risk, not by habit.</strong> Approve irreversible and high-value actions; let reversible, low-value ones run. Approving everything trains people to click yes.</li>
            <li><strong>Cap steps, time and spend per run.</strong> A stuck loop should stop itself long before it hurts the budget or an API.</li>
            <li><strong>Check the checker.</strong> Calibrate any LLM judge against human labels, and recalibrate when the model or rubric changes.</li>
            <li><strong>Write the incident runbook before launch.</strong> Know who pulls the kill switch, how actions get reversed and which breach-reporting deadline applies to you.</li>
        </ul>

        <h2>AI agent guardrails and evals: what is the difference?</h2>
        <p>Guardrails are checks that sit around the model and its tools; evals are tests that score the whole system over many cases. Guardrails validate what goes in, constrain what comes out and control what the agent may do. You need them because a model produces a plausible wrong answer with the same confidence as a right one, and an agent turns that answer into an action.</p>
        <p>Evals answer a different question. Across hundreds of realistic tasks, how often does the agent get it right, and did the last change help or hurt? A guardrail will not notice if your refund agent drops from 94 correct answers in 100 to 88 after a model upgrade. An eval suite will. Both are part of every <a href="/services/ai-agents-automation">AI agent development</a> build we take on, from the pilot stage. If you have not chosen a workflow yet, the <a href="/blog/ai-agent-readiness-checklist">AI agent readiness checklist</a> comes first.</p>
        <table>
            <thead>
                <tr><th>Aspect</th><th>Guardrails</th><th>Evals</th></tr>
            </thead>
            <tbody>
                <tr><td>When it runs</td><td>On every request, in real time</td><td>Before launch, on every change, and on sampled live traffic</td></tr>
                <tr><td>What it does</td><td>Blocks, rewrites or routes a single input, output or action</td><td>Scores quality across many cases</td></tr>
                <tr><td>What it catches</td><td>Known bad patterns at the moment they happen</td><td>Regressions, drift and weak spots in reasoning</td></tr>
                <tr><td>Typical failure</td><td>Too strict and blocks good work, or too loose and misses new attacks</td><td>Test set no longer reflects real traffic</td></tr>
            </tbody>
        </table>

        <h2>Which AI agent guardrails does a production system need?</h2>
        <p>A production agent needs guardrails in five layers: input checks, tool permissions, output checks, human approval, and monitoring across the whole run. The diagram shows the order a request passes through them.</p>
        <figure><img src="/blog-assets/ai-agent-guardrails-evals-production/ai-agent-guardrail-layers.svg" alt="Layered diagram of AI agent guardrails: input checks, tool permissions, output checks, human approval and monitoring" width="1200" height="720"><figcaption>Five guardrail layers between a request and an agent's action, each mapped to its OWASP 2026 risk ID. Source: OWASP Top 10 for LLM Applications 2026; Brynex Labs build practice, December 2026.</figcaption></figure>
        <p>The table maps each control to the risk it addresses in OWASP's <a href="https://genai.owasp.org/top-10-for-llm-applications-2026/">Top 10 for LLM Applications 2026</a>, with its usual latency cost. Where OWASP's newer <a href="https://genai.owasp.org/top-10-for-agentic-applications-2026/">Top 10 for Agentic Applications 2026</a> has a matching entry, the ASI number is shown too. The 2026 LLM list renumbers the 2025 one. Excessive Agency, for example, moved from LLM06 to LLM03.</p>
        <table>
            <thead>
                <tr><th>Guardrail</th><th>Where it runs</th><th>What it stops</th><th>OWASP 2026 risk</th><th>Latency cost</th></tr>
            </thead>
            <tbody>
                <tr><td>Input validation and injection screening</td><td>Input, including retrieved documents and tool outputs</td><td>Instructions smuggled in by users or content</td><td>LLM01 Prompt Injection; ASI01 Agent Goal Hijack</td><td>Low for rules, moderate for a classifier model</td></tr>
                <tr><td>Tool allowlist and argument limits</td><td>Before each tool call</td><td>Actions outside the agent's job, out-of-range values</td><td>LLM03 Excessive Agency; ASI02 Tool Misuse and Exploitation</td><td>Negligible</td></tr>
                <tr><td>Risk-tiered human approval</td><td>Before irreversible or high-value actions</td><td>Costly mistakes taken with real authority</td><td>LLM03 Excessive Agency</td><td>Minutes to hours, but only on gated actions</td></tr>
                <tr><td>Step, time and spend caps</td><td>Across the whole run</td><td>Runaway loops and surprise bills</td><td>LLM06 Unbounded Consumption; ASI08 Cascading Failures</td><td>Negligible</td></tr>
                <tr><td>Output schema validation</td><td>Output, before any downstream system uses it</td><td>Malformed or unsafe output passed to other systems</td><td>LLM10 Improper Output Handling</td><td>Negligible</td></tr>
                <tr><td>PII and secrets filter</td><td>Output and logs</td><td>Personal data or keys leaking to users or traces</td><td>LLM02 Sensitive Information Disclosure</td><td>Low</td></tr>
                <tr><td>Grounding and citation check</td><td>Output of retrieval-based answers</td><td>Fabricated facts, prices and policies</td><td>LLM07 Misinformation</td><td>Low to moderate</td></tr>
                <tr><td>Tenant and data-scope guard</td><td>Every database query and retrieval</td><td>One customer's data reaching another</td><td>LLM02 Sensitive Information Disclosure; ASI03 Identity and Privilege Abuse</td><td>Negligible</td></tr>
            </tbody>
        </table>
        <h3>Prompt injection guardrails: validate everything the agent reads</h3>
        <p><strong>Prompt injection</strong> is text that carries instructions meant to override the agent's rules. It does not only come from the user. A retrieved web page, a PDF or a tool response can carry instructions too. Treat all of it as data, never as instructions: wrap retrieved content in clear delimiters, flag instruction-like text, and never let content alone trigger a tool call. No filter stops every injection, which is why the tool limits below matter more.</p>
        <h3>Scope tool permissions tightly</h3>
        <p><strong>Excessive agency</strong> means an agent has more tools, permissions or autonomy than its task needs, so one mistaken or manipulated output can do real damage. Give each agent the smallest set of tools that does the job, with bounds on each argument. A refund tool gets a maximum amount. An email tool can only write to the customer on the ticket, and a database tool can only read the current tenant's records.</p>
        <p>In Clinizy Care, every query passes through a fail-closed tenant guard. If the tenant scope is missing, the query fails instead of returning another clinic's data.</p>
        <h3>Approve by risk tier, not everything</h3>
        <p>Human approval works only if people actually read what they approve. Route every action into one of three tiers: run automatically (reversible, low value), run and notify (reversible, higher value) or wait for approval (irreversible, external or above a limit). A reviewer who clicks yes 200 times a day is not a control.</p>
        <h3>Cap steps, time and spend</h3>
        <p>Agent cost grows with every step, because each model call re-sends the growing context. Claude Sonnet 5.6 is listed at $2 per million input tokens and $10 per million output tokens on <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's pricing page</a>. A 15-step run sending about 10,000 input tokens and returning 500 output tokens per step costs about $0.38.</p>
        <p>A loop that runs 200 steps costs more than ten times that. Prompt caching cuts the input cost sharply, but it does not remove the need for limits. Our <a href="/blog/how-much-do-ai-agents-cost-2026">AI agent cost guide</a> works through the token maths. Sensible starting limits, tuned per workflow:</p>
        <ul>
            <li>A maximum of 10 to 20 tool calls per run for most business workflows.</li>
            <li>A wall-clock timeout of one to three minutes for interactive agents.</li>
            <li>A per-run spend cap at three to five times the median run cost, with the run stopped and logged when it hits.</li>
            <li>A daily budget alert at four-fifths of expected spend, so a runaway day is caught before the invoice.</li>
        </ul>
        <h3>Validate output before anything uses it</h3>
        <p>Check every structured output against a schema before another system consumes it. Check free text for personal data, secrets and claims that are not in the retrieved sources. If an answer quotes a price, policy or date, the guardrail confirms it appears in the source passages. Hallucination is mostly a retrieval problem, so this check pairs with a well-built <a href="/blog/rag-pipeline-business-knowledge-guide">RAG pipeline for company documents</a>. When retrieval is the weak point, that is a job for <a href="/services/rag-development">RAG development services</a>, not for another guardrail.</p>
        <p>Weak controls are expensive. More than 40% of agentic AI projects will be cancelled by the end of 2027, Gartner predicted in June 2025, as reported by <a href="https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/">SD Times</a>. It cited costs, unclear value and inadequate risk controls.</p>

        [CTA]

        <h2>How do you evaluate AI agents before production?</h2>
        <p>Build an offline eval suite: a fixed set of realistic tasks with known-good outcomes, scored automatically on every change. Manual spot checks do not catch regressions, because the same prompt can pass today and fail after a model update. The aim is to make quality a number that moves when you change something.</p>
        <p>Most teams now run evals, but few trust them once the agent is live. 87% of teams run evals, up from 71% a year earlier, and 70% use LLM judges, which have overtaken human review, in <a href="https://www.langchain.com/state-of-agent-engineering">LangChain's survey</a>. Yet only 12% are very confident they would quickly detect a quality regression in production. Academic data shows the same gap: 75% of the case studies in <a href="https://arxiv.org/html/2512.04123v3">Measuring Agents in Production</a> evaluated without benchmark sets. There is room to be more rigorous than the median.</p>
        <table>
            <thead>
                <tr><th>Eval type</th><th>What it catches</th><th>How often to run</th></tr>
            </thead>
            <tbody>
                <tr><td>Unit checks</td><td>Broken retrieval, tool parsing and routing</td><td>Every commit</td></tr>
                <tr><td>Offline golden set (a fixed set of real, labelled cases)</td><td>Task success against known correct outcomes</td><td>Every prompt, model or knowledge change</td></tr>
                <tr><td>LLM-as-judge (a model grades answers against a rubric)</td><td>Quality of open-ended answers at scale</td><td>With every golden-set run, after calibration</td></tr>
                <tr><td>Adversarial set</td><td>Injection, out-of-scope requests, unsafe actions</td><td>Every release, and when new attacks appear</td></tr>
                <tr><td>Guardrail tests</td><td>Guardrails that silently stopped firing</td><td>Every release</td></tr>
                <tr><td>Human review</td><td>Subtle errors, tone, judge mistakes</td><td>Weekly sample of live traffic</td></tr>
                <tr><td>Online sampling and A/B</td><td>Drift and real-world regressions</td><td>Continuously</td></tr>
            </tbody>
        </table>
        <h3>How many test cases do you need before launch?</h3>
        <p>Start with 50 to 100 real cases drawn from production data or a shadow run, covering your main intents in proportion to real traffic. Add 20 to 30 adversarial cases, plus cases in every language your users write in. For Indian users that means Hindi and Hinglish as well as English. Then grow the set from production: every failure a reviewer finds becomes a new case.</p>
        <h3>Who evaluates the evaluator?</h3>
        <p>An LLM judge has the same failure modes as the agent it grades, and it drifts when its own model changes. Calibrate it against a few dozen human-labelled examples before you trust it. Track how often it agrees with the humans, and recalibrate whenever you change the judge model or the rubric.</p>
        <p>Keep rubrics narrow and explicit. "Does the answer state the refund window from the policy? Yes or no" beats "Rate helpfulness from 1 to 10". If the judge and your reviewers disagree on more than a small share of cases, fix the rubric first.</p>

        <h2>How do you monitor AI agents in production?</h2>
        <p>Monitor with full traces, online evals and alerts on metrics tied to real outcomes. Every run should record the input, each model call, each tool call and its result, the retrieved context and the final output. Agent behaviour is non-deterministic, so without traces you cannot rebuild an incident.</p>
        <p>Production is where most teams are weakest. Only 31% use production data to catch regressions and 23% use it to build online evals, according to <a href="https://www.langchain.com/state-of-agent-engineering">LangChain's State of Agent Engineering</a>. Tools such as LangSmith or OpenTelemetry-based stacks handle capture. The real work is deciding what to alert on:</p>
        <ul>
            <li>Escalation or handoff rate moving sharply in either direction.</li>
            <li>Guardrail block rate rising, which often means a new attack or a broken upstream change.</li>
            <li>User retries and rephrasings, an early sign of wrong answers.</li>
            <li>Online eval scores on sampled traffic falling below the launch baseline.</li>
            <li>Cost and latency per run drifting above their caps.</li>
        </ul>
        <h3>Watch for silent drift</h3>
        <p>Agents degrade quietly. Providers update models, your knowledge base changes and users find new ways to ask. Re-run the offline suite on a schedule even when nothing has changed on your side. Pin model versions where the provider allows it, so upgrades happen when you choose.</p>
        <p>Traces often contain personal data, so treat them as personal data. Redact identifiers before storage where you can, set a retention period, restrict who can read them and include them in the data map you keep for GDPR, India's DPDP Act or whichever privacy law covers your users. Our <a href="/blog/automating-customer-support-ai-agents-playbook">playbook for AI agents in customer support</a> lists the metrics that matter for customer-facing agents.</p>

        <h2>What should you do when an agent misbehaves in production?</h2>
        <p>Follow a runbook you wrote before launch. Many agent incidents are not dramatic; they are a slow drift or a single bad action that repeats. The first job is to stop the repetition, and the second is to measure the blast radius.</p>
        <ol>
            <li><strong>Contain.</strong> Pull the kill switch or drop the agent to draft-only mode, where it proposes and a human acts. This should be one action, held by named people and tested in advance.</li>
            <li><strong>Preserve evidence.</strong> Freeze the traces, prompts, model version and knowledge snapshot for the affected window.</li>
            <li><strong>Measure the blast radius.</strong> Query the audit log for every action of the same type since the problem began, not just the one that was reported.</li>
            <li><strong>Reverse and notify.</strong> Undo or compensate affected actions and tell affected customers. If personal data was exposed, a legal deadline starts. GDPR requires notifying the data protection authority within 72 hours unless the breach is unlikely to put people at risk, per the <a href="https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en">European Data Protection Board</a>. India's <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">DPDP Rules 2025</a> (Rule 7, in force from May 2027) require a detailed report to the Data Protection Board within 72 hours of becoming aware. HIPAA gives covered entities up to 60 calendar days to notify affected individuals (<a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.404">45 CFR 164.404</a>).</li>
            <li><strong>Fix and add a test.</strong> Change the prompt, guardrail or tool limit, and add the failing case to the eval suite so it cannot quietly return.</li>
            <li><strong>Re-enable in stages.</strong> Return to shadow mode, then a small share of traffic, then full autonomy once the evals hold.</li>
        </ol>
        <p>Agree severity levels in advance so the response is proportionate:</p>
        <table>
            <thead>
                <tr><th>Severity</th><th>Example</th><th>First response</th></tr>
            </thead>
            <tbody>
                <tr><td>High</td><td>Wrong refunds paid, personal data shown to the wrong customer</td><td>Kill switch now, reverse actions, assess breach reporting</td></tr>
                <tr><td>Medium</td><td>Accuracy falling on one intent, rising escalations</td><td>Move that intent to draft-only, investigate within a day</td></tr>
                <tr><td>Low</td><td>Tone or formatting issues, isolated wrong answers caught by review</td><td>Add test cases, fix in the next release</td></tr>
            </tbody>
        </table>

        <h2>Which laws and frameworks shape AI agent guardrails?</h2>
        <p>No major market has a law written only for AI agents, but several rules decide what your guardrails must prove. What matters is where your users are, not where your team sits.</p>
        <ul>
            <li><strong>United States.</strong> NIST's AI Risk Management Framework is voluntary, and enterprise buyers often ask about it. Its <a href="https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence">Generative AI Profile (NIST AI 600-1, July 2024)</a> is the most practical checklist. NIST released a draft version 2.0 of the framework on 9 December 2026 and is taking comments until 8 February 2027, per <a href="https://www.nist.gov/itl/ai-risk-management-framework">its framework page</a>.</li>
            <li><strong>European Union.</strong> The <a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai">EU AI Act</a> (Regulation (EU) 2024/1689) sorts AI systems into four risk levels. High-risk systems need human oversight, and people must be told when they are talking to a machine such as a chatbot. Most of the Act has applied since 2 August 2026, and the high-risk rules for uses such as employment and education apply from 2 December 2027. GDPR covers any personal data in prompts, traces and transcripts.</li>
            <li><strong>India.</strong> MeitY released the India AI Governance Guidelines on 5 November 2025 under the IndiaAI Mission, with seven guiding principles and six governance pillars, according to <a href="https://www.scconline.com/blog/post/2025/11/06/meity-launches-india-ai-governance-guidelines-under-indiaai-mission-2025/">SCC Online</a>. The binding duties come from the DPDP Act and Rules: purpose limits, reasonable security, retention limits and breach reporting. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP guide for builders</a> covers the dates and the checklist.</li>
        </ul>
        <p>Design for the strictest rule you face. Minimise what reaches the model, keep personal details out of logs and give users a clear route to a human. This is general information, not legal advice.</p>
        <p>Governance is catching up. The share of businesses with no responsible-AI policies fell from 24% to 11%, and AI-specific governance roles grew 17% in 2025, per the <a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">AI Index 2026</a>.</p>

        <h2>How we build guardrails at Brynex Labs</h2>
        <p>We are a senior engineering team in India, and we put guardrails at the door, not just at the exit. On the <a href="/case-studies/healthcare-ai-platform-agent-roadmap">five-product healthcare AI platform</a> we engineered, the documentation product runs an input guardrail, a drafting agent and a code-check agent today. The input guardrail checks that text is clinical before anything is drafted, so off-topic requests never reach the drafting agent.</p>
        <p>The roadmap adds a shared agent layer so every product's agents follow the same rules. It covers a guardrail at the door, bounded toolsets, provenance and quotes, human review, an audit log, evaluation sets, usage metering and kill switches. Building those once, rather than per agent, is meant to make each new agent cheaper to ship and safer to run. Three rules we apply on every build:</p>
        <ul>
            <li><strong>Set the autonomy ceiling first.</strong> Agree how much each agent may do alone before it is built. Retrofitting limits onto an agent people already trust is far harder.</li>
            <li><strong>Let AI choose, not write.</strong> Setu, a planned Clinizy feature on our roadmap, is designed to answer owners by choosing from pre-approved, clinic-scoped reports. The AI never writes its own database queries.</li>
            <li><strong>Keep sensitive data out of logs.</strong> Agents receive only the minimum data they need, and patient details stay out of logs by design.</li>
        </ul>
        <p>We also sequence rollouts by how easy outputs are to verify. Each agent goes through shadow mode, a pilot and a staged rollout, starting where a reviewer can check output in seconds. What each package includes is listed on <a href="/pricing">our pricing page</a>. International projects are quoted in USD after a scoping call.</p>
        <p>If you are deciding whether you need several agents at all, read <a href="/blog/multi-agent-systems-when-to-use">single-agent vs multi-agent systems</a> first. Every extra agent adds blast radius and more guardrails to maintain. When you are ready to move an agent from prototype to production, our <a href="/services/ai-agents-automation">AI agents and automation team</a> builds the evals, guardrails and monitoring alongside it.</p>

        [CTA]

        <h2>Frequently asked questions</h2>
        <h3>Do guardrails stop prompt injection?</h3>
        <p>They reduce it but cannot stop it completely. Input screening catches many known patterns, but new phrasings and instructions hidden in documents or tool outputs will sometimes get through. That is why the strongest defence is limiting what a successful injection can do: tight tool permissions, argument limits, human approval for risky actions and tenant-scoped data access.</p>
        <h3>How much latency do guardrails add?</h3>
        <p>It depends on the check. Rule-based checks, schema validation and tool allowlists add negligible time. A guardrail that calls a classifier or a second model adds a model call, often a noticeable fraction of a second. Run cheap checks inline, run expensive ones in parallel with generation where you can, and keep human approval for high-risk actions only.</p>
        <h3>Which AI agent actions need human approval?</h3>
        <p>Anything irreversible, external or above a value limit. That covers payments and refunds over a limit, deleting records, messages to many customers, changes to bank details, and anything with legal or medical weight. Reversible, low-value actions can run automatically with logging. Tier approvals by risk so reviewers see few enough requests to read them properly.</p>
        <h3>Are AI guardrails the same as a model's safety filters?</h3>
        <p>No. A model provider's safety filters block broad categories such as abusive or dangerous content. They know nothing about your refund limit, your customers or your policies. Application guardrails enforce your own rules around the model: which tools it may call, with what values and on whose data. You need both, and only the second kind is yours to build and test.</p>
        <h3>What is the difference between LLM evals and agent evals?</h3>
        <p>An LLM eval scores one response: is the answer correct, grounded and well formed? An agent eval scores a whole run: did the agent pick the right tools in a sensible order, stay inside its limits and finish the task? Agent evals check the tool calls and the final state of your systems, not only the text. Most teams need both.</p>
        <h3>What tooling do you need for guardrails and evals?</h3>
        <p>Less than vendor decks suggest. You need a way to capture traces, a place to store a golden dataset, a runner that scores it on every change, and a few guardrail checks in the request path. LangSmith or an OpenTelemetry-based stack covers tracing and eval runs. The hard part is a test set that reflects your real tasks.</p>

        <h2>Sources</h2>
        <p>This playbook draws on the input guardrail and agent layer we built for a healthcare AI platform, and on the tenant guard in Clinizy Care. Linked figures were checked against their source pages on 25 December 2026.</p>
        <ul>
            <li><a href="https://www.langchain.com/state-of-agent-engineering">LangChain: 2027 State of Agent Engineering</a></li>
            <li><a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">Stanford HAI: AI Index 2026, Responsible AI chapter</a></li>
            <li><a href="https://genai.owasp.org/top-10-for-llm-applications-2026/">OWASP GenAI Security Project: Top 10 for LLM Applications 2026</a></li>
            <li><a href="https://genai.owasp.org/top-10-for-agentic-applications-2026/">OWASP GenAI Security Project: Top 10 for Agentic Applications 2026</a></li>
            <li><a href="https://arxiv.org/html/2512.04123v3">arXiv: Measuring Agents in Production (Pan et al.)</a></li>
            <li><a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST: AI Risk Management Framework</a></li>
            <li><a href="https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence">NIST: AI RMF Generative AI Profile (NIST AI 600-1)</a></li>
            <li><a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai">European Commission: AI Act regulatory framework</a></li>
            <li><a href="https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en">European Data Protection Board: data breaches guide</a></li>
            <li><a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.404">eCFR: 45 CFR 164.404, notification to individuals</a></li>
            <li><a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">MeitY: Digital Personal Data Protection Rules 2025</a></li>
            <li><a href="https://www.scconline.com/blog/post/2025/11/06/meity-launches-india-ai-governance-guidelines-under-indiaai-mission-2025/">SCC Online: MeitY launches India AI Governance Guidelines</a></li>
            <li><a href="https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/">SD Times: Gartner says more than 40% of agentic AI projects will be cancelled</a></li>
            <li><a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic: Claude API pricing</a></li>
        </ul>
    `,
};
