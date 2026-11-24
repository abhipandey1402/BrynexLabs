export default {
    slug: 'ai-agent-guardrails-evals-production',
    title: 'AI Agent Guardrails and Evals: How to Ship Agents That Hold Up in Production',
    seoTitle: 'AI Agent Guardrails and Evals: A 2026 Production Playbook',
    excerpt: 'AI agent guardrails are runtime controls on what an agent can read, say and do; evals are the repeatable tests that prove it works. This playbook maps guardrails to the OWASP LLM Top 10, sets step and spend limits, and covers eval types, monitoring and an incident runbook.',
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'AI agent guardrails and evals that hold up in production: input checks, tool limits, human approval, offline evals, tracing, and an incident plan.',
    relatedServices: ['ai-agents-automation', 'generative-ai-development'],
    techTags: ['OWASP LLM Top 10', 'LLM evals', 'LLM-as-judge', 'LangSmith', 'OpenTelemetry', 'Prompt injection', 'Human-in-the-loop', 'DPDP Act'],
    content: `
        <p>AI agent guardrails are runtime controls that limit what an agent can read, say and do. Evals are the repeatable tests that measure whether it does its job correctly. You need both: guardrails stop a bad action in the moment, and evals tell you before launch, and after every change, how often the agent gets things wrong. Without them, you hear about failures from customers, auditors or the cloud bill.</p>
        <p>Agents are moving into production, and quality is what holds them back. In LangChain's <a href="https://www.langchain.com/state-of-agent-engineering">State of Agent Engineering</a> survey of 1,340 practitioners (November to December 2025), 57.3% had agents in production and 32% named quality as their primary blocker. It is a vendor survey, so treat it as directional. Failures are also more visible: Stanford HAI's <a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">AI Index 2026</a> counted 362 reported AI incidents in 2025, up from 233 in 2024.</p>

        <h2>Key takeaways</h2>
        <ul>
            <li><strong>Guardrails block; evals measure.</strong> Guardrails act on each request at runtime. Evals score the agent on a fixed test set before launch and after every change.</li>
            <li><strong>Map guardrails to named risks.</strong> Prompt injection, excessive agency, sensitive data disclosure and unbounded consumption each need a specific control, as the OWASP Top 10 for LLM applications sets out.</li>
            <li><strong>Gate by risk, not by habit.</strong> Approve irreversible and high-value actions; let reversible, low-value ones run. Approving everything trains people to click yes.</li>
            <li><strong>Cap steps, time and spend per run.</strong> A stuck loop should stop itself long before it hurts the budget or an API.</li>
            <li><strong>Check the checker.</strong> Calibrate any LLM judge against human labels, and recalibrate when the model or rubric changes.</li>
            <li><strong>Write the incident runbook before launch.</strong> Know who pulls the kill switch, how actions get reversed and when DPDP breach reporting applies.</li>
        </ul>

        <h2>Key terms</h2>
        <p><strong>Prompt injection</strong> is an attack in which text the model reads, whether typed by a user or hidden in a document, email or tool result, carries instructions meant to override the agent's own rules.</p>
        <p><strong>Excessive agency</strong> means giving an AI agent more tools, permissions or autonomy than its task needs, so a mistaken or manipulated output can trigger real damage. OWASP lists it among the main risks for LLM applications.</p>
        <p><strong>A golden set</strong> is a fixed collection of real, labelled cases with known correct outcomes, used to score an agent before launch and again after every prompt, model or knowledge change.</p>
        <p><strong>LLM-as-judge</strong> refers to using a language model to grade another model's answers against a written rubric. It scales review of open-ended output, but it must be calibrated against human labels and rechecked when its model changes.</p>

        <h2>What are AI agent guardrails, and how do they differ from evals?</h2>
        <p>AI agent guardrails are checks that sit around the model and its tools. They validate what goes in, constrain what comes out and control what the agent is allowed to do. You need them because a language model produces a plausible wrong answer with the same confidence as a right one, and an agent turns that answer into an action.</p>
        <p>Evals answer a different question: across hundreds of realistic tasks, how often does the agent get it right, and did the last change make that better or worse? A guardrail will not notice if your refund agent's accuracy slips from, say, 94% to 88% after a model upgrade. An eval suite can. Guardrails protect each run; evals protect the system over time.</p>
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

        <h2>Which guardrails does a production AI agent need?</h2>
        <p>A production agent needs guardrails at four points: on input, on tool calls, on output and on the run as a whole. The table maps each one to the risk it addresses in the <a href="https://genai.owasp.org/llm-top-10/">OWASP Top 10 for LLM Applications 2025</a>, along with its usual latency cost.</p>
        <table>
            <thead>
                <tr><th>Guardrail</th><th>Where it runs</th><th>What it stops</th><th>OWASP 2025</th><th>Latency cost</th></tr>
            </thead>
            <tbody>
                <tr><td>Input validation and injection screening</td><td>Input, including retrieved documents and tool outputs</td><td>Instructions smuggled in by users or content</td><td>LLM01 Prompt Injection</td><td>Low for rules, moderate for a classifier model</td></tr>
                <tr><td>Tool allowlist and argument limits</td><td>Before each tool call</td><td>Actions outside the agent's job, out-of-range values</td><td>LLM06 Excessive Agency</td><td>Negligible</td></tr>
                <tr><td>Risk-tiered human approval</td><td>Before irreversible or high-value actions</td><td>Costly mistakes taken with real authority</td><td>LLM06 Excessive Agency</td><td>Minutes to hours, but only on gated actions</td></tr>
                <tr><td>Step, time and spend caps</td><td>Across the whole run</td><td>Runaway loops and surprise bills</td><td>LLM10 Unbounded Consumption</td><td>Negligible</td></tr>
                <tr><td>Output schema validation</td><td>Output, before any downstream system uses it</td><td>Malformed or unsafe output passed to other systems</td><td>LLM05 Improper Output Handling</td><td>Negligible</td></tr>
                <tr><td>PII and secrets filter</td><td>Output and logs</td><td>Personal data or keys leaking to users or traces</td><td>LLM02 Sensitive Information Disclosure</td><td>Low</td></tr>
                <tr><td>Grounding and citation check</td><td>Output of retrieval-based answers</td><td>Fabricated facts, prices and policies</td><td>LLM09 Misinformation</td><td>Low to moderate</td></tr>
                <tr><td>Tenant and data-scope guard</td><td>Every database query and retrieval</td><td>One customer's data reaching another</td><td>LLM02 Sensitive Information Disclosure</td><td>Negligible</td></tr>
            </tbody>
        </table>
        <h3>Validate untrusted input, including what the agent reads</h3>
        <p>Prompt injection does not only come from the user. A retrieved web page, a PDF or a tool response can carry instructions too. Treat all of it as data, never as instructions: wrap retrieved content in clear delimiters, strip or flag instruction-like text, and never let content alone trigger a tool call. No filter stops every injection, which is why the tool limits below matter more.</p>
        <h3>Scope tool permissions tightly</h3>
        <p>Give each agent the smallest set of tools that does the job, with argument bounds on each: a refund tool with a maximum amount, an email tool that can only write to the customer on the ticket, a database tool that can only read the current tenant's records. In Clinizy Care, every query passes through a fail-closed tenant guard: if the tenant scope is missing, the query fails instead of returning another clinic's data.</p>
        <h3>Approve by risk tier, not everything</h3>
        <p>Human approval works only if people actually read what they approve. Route every action into one of three tiers: run automatically (reversible, low value), run and notify (reversible, higher value) or wait for approval (irreversible, external or above a threshold). Approving everything produces approval fatigue, and a reviewer who clicks yes 200 times a day is not a control.</p>
        <h3>Cap steps, time and spend</h3>
        <p>Agent cost grows with every step, because each model call re-sends the growing context. On <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's published price</a> for Claude Sonnet 5.5 ($2 per million input tokens, $10 per million output), a 15-step run that sends about 10,000 input tokens and returns 500 output tokens per step costs about $0.38, roughly ₹35 at an assumed ₹93 to the dollar. A loop that runs 200 steps costs more than ten times that. Prompt caching cuts the input cost sharply, but it does not remove the need for limits.</p>
        <p>Sensible starting limits, tuned per workflow:</p>
        <ul>
            <li>A maximum of 10 to 20 tool calls per run for most business workflows.</li>
            <li>A wall-clock timeout of one to three minutes for interactive agents.</li>
            <li>A per-run spend cap set at three to five times the median run cost, with the run stopped and logged when it hits.</li>
            <li>A daily budget alert at 80% of the expected spend, so a runaway day is caught before the invoice.</li>
        </ul>
        <h3>Validate output before anything uses it</h3>
        <p>Check every structured output against a schema before another system consumes it, and check free text for personal data, secrets and claims that are not in the retrieved sources. If an answer quotes a price, policy or date, the guardrail confirms it appears in the source passages. Hallucination is mostly a retrieval and grounding problem, so this check pairs with a well-built <a href="/blog/rag-pipeline-business-knowledge-guide">RAG pipeline</a>.</p>
        <p>Weak controls are expensive. Gartner, as reported by <a href="https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/">SD Times</a>, predicted in June 2025 that more than 40% of agentic AI projects will be cancelled by the end of 2027, citing costs, unclear value and inadequate risk controls.</p>

        [CTA]

        <h2>How do you evaluate an AI agent before production?</h2>
        <p>Build an offline eval suite: a fixed set of realistic tasks with known-good outcomes, scored automatically on every change. Manual spot checks do not catch regressions, because the same prompt can pass today and fail after a model update. The aim is to make quality a number that moves when you change something.</p>
        <p>Most teams combine several methods. In LangChain's survey, 59.8% relied on human review, 53.3% used LLM-as-judge and 52.4% ran offline evals on test sets. Academic data points the same way: the <a href="https://arxiv.org/html/2512.04123v3">Measuring Agents in Production</a> study found 74% of deployed agents rely on human-in-the-loop evaluation, and 75% of its case studies used no formal benchmarks. There is room to be more rigorous than the median.</p>
        <table>
            <thead>
                <tr><th>Eval type</th><th>What it catches</th><th>How often to run</th></tr>
            </thead>
            <tbody>
                <tr><td>Unit checks</td><td>Broken retrieval, tool parsing and routing</td><td>Every commit</td></tr>
                <tr><td>Offline golden set</td><td>Task success on real, labelled cases</td><td>Every prompt, model or knowledge change</td></tr>
                <tr><td>LLM-as-judge</td><td>Quality of open-ended answers at scale</td><td>With every golden-set run, after calibration</td></tr>
                <tr><td>Adversarial set</td><td>Injection, out-of-scope requests, unsafe actions</td><td>Every release, and when new attacks appear</td></tr>
                <tr><td>Guardrail tests</td><td>Guardrails that silently stopped firing</td><td>Every release</td></tr>
                <tr><td>Human review</td><td>Subtle errors, tone, judge mistakes</td><td>Weekly sample of live traffic</td></tr>
                <tr><td>Online sampling and A/B</td><td>Drift and real-world regressions</td><td>Continuously</td></tr>
            </tbody>
        </table>
        <h3>How many test cases do you need before launch?</h3>
        <p>Start with 50 to 100 real cases drawn from production data or a shadow run, covering your main intents in proportion to real traffic. Add 20 to 30 adversarial cases and, for Indian users, cases in Hindi and Hinglish. Then grow the set from production: every failure a reviewer finds becomes a new case, so the suite covers what actually goes wrong.</p>
        <h3>Who evaluates the evaluator?</h3>
        <p>An LLM judge has the same failure modes as the agent it grades, and it drifts when its own model changes. Calibrate it against a few dozen human-labelled examples before you trust it, track how often it agrees with the humans, and recalibrate whenever you change the judge model or the rubric. Keep rubrics narrow and explicit: "Does the answer state the refund window from the policy? Yes or no" beats "Rate helpfulness from 1 to 10".</p>
        <p>Agreement is the number to watch. If the judge and your reviewers disagree on more than a small share of cases, fix the rubric before you trust the scores.</p>

        <h2>How do you monitor AI agents in production?</h2>
        <p>Monitor with full traces, online evals and alerts on the metrics that map to real outcomes. Every run should record the input, each model call, each tool call and its result, the retrieved context and the final output. Agent behaviour is non-deterministic, so without traces you cannot reconstruct an incident; running it again rarely reproduces the failure.</p>
        <p>Tracing is now common. LangChain's survey found 89% of respondents have some observability for their agents and 62% have detailed step-level tracing. Tools such as LangSmith or OpenTelemetry-based stacks handle capture; the work is deciding what to alert on.</p>
        <p>Signals worth alerting on:</p>
        <ul>
            <li>Escalation or handoff rate moving sharply in either direction.</li>
            <li>Guardrail block rate rising, which often means a new attack or a broken upstream change.</li>
            <li>User retries and rephrasings, an early sign of wrong answers.</li>
            <li>Online eval scores on sampled traffic falling below the launch baseline.</li>
            <li>Cost and latency per run drifting above their caps.</li>
        </ul>
        <h3>Watch for silent drift</h3>
        <p>Agents degrade quietly. Model providers update models, your knowledge base changes and users find new ways to ask. Re-run the offline suite on a schedule even when nothing has changed on your side, and pin model versions where the provider allows it so upgrades happen when you choose.</p>
        <p>Traces often contain personal data, so treat them as personal data. Redact or tokenise identifiers before storage where you can, set a retention period, restrict who can read them and include them in your DPDP data map. Our <a href="/blog/automating-customer-support-ai-agents-playbook">customer support automation playbook</a> shows the metrics that matter for customer-facing agents.</p>

        <h2>What should you do when an agent misbehaves in production?</h2>
        <p>Follow a runbook you wrote before launch. Many agent incidents are not dramatic; they are a slow drift or a single bad action that repeats. The first job is to stop the repetition, the second is to understand the blast radius.</p>
        <ol>
            <li><strong>Contain.</strong> Pull the kill switch or drop the agent to draft-only mode, where it proposes and a human acts. This should be one action, held by named people, and tested in advance.</li>
            <li><strong>Preserve evidence.</strong> Freeze the traces, prompts, model version and knowledge snapshot for the affected window.</li>
            <li><strong>Measure the blast radius.</strong> Query the audit log for every action of the same type since the problem began, not just the one that was reported.</li>
            <li><strong>Reverse and notify.</strong> Undo or compensate affected actions and tell affected customers. If personal data was exposed, follow your DPDP breach process; a <a href="https://www.legal500.com/intelligence/india/food-drugs-healthcare-life-sciences/health-data-%26-the-dpdp-act%E2%80%94navigating-india%27s-healthcare-privacy-frontier">Samagra Law analysis</a> notes Board reporting within 72 hours under Rule 7.</li>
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

        <h2>How do AI guardrails apply under Indian rules?</h2>
        <p>India has no AI-specific law yet. MeitY released the India AI Governance Guidelines on 5 November 2025 under the IndiaAI Mission, built around seven guiding principles, six governance pillars and an action plan, according to <a href="https://www.scconline.com/blog/post/2025/11/06/meity-launches-india-ai-governance-guidelines-under-indiaai-mission-2025/">SCC Online</a>. The guidelines are principle-based and voluntary, but they are a useful reference when an enterprise customer asks how your agent is governed.</p>
        <p>The binding rules that matter most for agents come from the DPDP Act and Rules. If your agent processes personal data, its prompts, traces and transcripts fall under the same duties as the rest of your system: purpose limits, reasonable security safeguards, retention limits and breach reporting, with most obligations applying from 13 May 2027. Design for that now: minimise what reaches the model, keep personal details out of logs where possible and give users a clear route to a human for grievances. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP guide for builders</a> covers the details. This is general information, not legal advice.</p>
        <p>Governance is catching up globally too. The AI Index 2026 found the share of businesses with no responsible-AI policies fell from 24% to 11%, and AI-specific governance roles grew 17% in 2025. Reported obstacles included knowledge gaps (59%), budget (48%) and regulatory uncertainty (41%).</p>

        <h2>How we build guardrails at Brynex Labs</h2>
        <p>We put guardrails at the door, not just at the exit. Bol, the AI clinical notes feature in Clinizy Care (in early access), runs a guardrail agent that checks the doctor's dictation before anything is drafted and rejects non-clinical input. Off-topic requests stop before they reach the drafting step.</p>
        <p>On the <a href="/case-studies/healthcare-ai-platform-agent-roadmap">five-product healthcare AI platform</a> we engineered, the documentation product runs an input guardrail, a drafting agent and a code-check agent today. The roadmap adds a shared agent layer so every product's agents follow the same rules: a guardrail at the door, bounded toolsets, provenance and quotes, human review, an audit log, evaluation sets, usage metering and kill switches. Building those once, rather than per agent, is meant to make each new agent cheaper to ship and safer to run.</p>
        <p>Three rules we apply on every build:</p>
        <ul>
            <li><strong>Set the autonomy ceiling first.</strong> Agree how much each agent may do alone before it is built. Retrofitting limits onto an agent people already trust is far harder.</li>
            <li><strong>Let AI choose, not write.</strong> Setu, a planned Clinizy feature on our roadmap, is designed to answer owners' questions by choosing from pre-approved, clinic-scoped reports, so the AI never writes its own database queries or sees another clinic's data.</li>
            <li><strong>Keep sensitive data out of logs.</strong> Agents receive only the minimum data they need, and patient details stay out of logs by design.</li>
        </ul>
        <p>We also sequence rollouts by how easy outputs are to verify. Each agent goes through shadow mode, a pilot and a staged rollout, starting where a reviewer can check the output in seconds and leaving the strictest agents for last. Our <a href="/services/ai-agents-automation">AI agent development</a> engagements include an evaluation suite and guardrails from the pilot stage, not as a later add-on.</p>
        <p>If you are deciding whether you need several agents at all, read <a href="/blog/multi-agent-systems-when-to-use">when multi-agent systems are worth it</a> first: every extra agent adds blast radius and more guardrails to maintain.</p>

        [CTA]

        <h2>Frequently asked questions</h2>
        <h3>What is the difference between AI guardrails and evals?</h3>
        <p>Guardrails are runtime controls that check each input, output and action as it happens, and block or route anything unsafe. Evals are tests that score the agent across many realistic cases, before launch and after every change, to show whether quality is improving or slipping. Guardrails protect individual runs; evals protect the system over time. Production agents need both.</p>
        <h3>Do guardrails stop prompt injection?</h3>
        <p>They reduce it but cannot stop it completely. Input screening catches many known patterns, but new phrasings and instructions hidden in documents or tool outputs will get through sometimes. That is why the strongest defence is limiting what a successful injection can do: tight tool permissions, argument limits, human approval for risky actions and tenant-scoped data access.</p>
        <h3>How much latency do guardrails add?</h3>
        <p>It depends on the check. Rule-based checks, schema validation and tool allowlists add negligible time. A guardrail that calls a classifier or a second model adds a model call, often a noticeable fraction of a second or more. Run cheap checks inline, run expensive ones in parallel with generation where you can, and reserve human approval for high-risk actions only.</p>
        <h3>Which AI agent actions need human approval?</h3>
        <p>Anything irreversible, external or above a value threshold: payments and refunds over a limit, deleting or overwriting records, messages to many customers, changes to bank or account details, and anything with legal or medical weight. Reversible, low-value actions can run automatically with logging. Tier the approvals by risk so reviewers see few enough requests to read them properly.</p>
        <h3>How many test cases do I need before launch?</h3>
        <p>Start with 50 to 100 real cases covering your main intents in proportion to live traffic, plus 20 to 30 adversarial cases such as injection attempts and out-of-scope requests. Add Hindi and Hinglish cases if you serve Indian users. After launch, turn every failure a reviewer finds into a new case, so the suite keeps pace with real usage.</p>
        <h3>How do you monitor an AI agent in production?</h3>
        <p>Capture a full trace of every run, including inputs, model calls, tool calls, retrieved context and outputs. Score a sample of live traffic with the same rubrics you used offline, and alert on escalation rate, guardrail block rate, user retries, cost and latency. Route a weekly sample to human reviewers and feed their corrections back into the eval suite.</p>
        <h3>What tooling do you need for guardrails and evals?</h3>
        <p>Less than vendor decks suggest: a way to capture traces, a place to store a golden dataset, a runner that scores it on every change, and a few guardrail checks in the request path. LangSmith or an OpenTelemetry-based stack covers tracing and eval runs, and open-source libraries cover schema and content validation. The hard part is a test set that reflects your real tasks.</p>

        <p>Decide your outcome metric, your autonomy ceiling and your guardrail thresholds before you write the agent, not after it surprises you. If you are moving an agent from prototype to production, our <a href="/services/ai-agents-automation">AI agents and automation team</a> builds the evals, guardrails and monitoring alongside the agent, and our <a href="/services/generative-ai-development">generative AI development</a> practice applies the same controls to LLM features. If you would rather build this in-house, you can <a href="/hire-ai-developers">hire AI developers</a> who have shipped it before.</p>
    `,
};
