export default {
    slug: 'automating-customer-support-ai-agents-playbook',
    title: 'AI Agents for Customer Support in India: A Playbook for Tickets, Handoffs and WhatsApp',
    seoTitle: 'AI Agents for Customer Support in India: 2026 Playbook',
    excerpt: 'AI agents for customer support in India work best when you tier tickets: a grounded agent answers and acts on repetitive, low-risk requests, and a person gets anything uncertain or emotional, with full context. This playbook covers rollout, handoffs, WhatsApp, INR costs and the metrics that show real ROI.',
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'AI agents for customer support in India: what to automate, an 8-week rollout, human handoff, WhatsApp rules, INR cost per ticket and metrics that prove ROI.',
    primaryKeyword: 'AI agents for customer support in India',
    keywords: ['how to automate customer support with AI', 'WhatsApp AI customer support', 'AI customer support cost per ticket', 'AI agent human handoff', 'AI customer service ROI'],
    relatedServices: ['ai-agents-automation', 'ai-chatbot-development'],
    techTags: ['RAG', 'WhatsApp Business API', 'Anthropic Claude', 'Human handoff', 'LLM evals', 'Hinglish NLP'],
    content: `
        <p>AI agents for customer support in India work when you tier your tickets. A grounded agent answers repetitive questions and takes small, reversible actions such as order lookups or address changes. Anything uncertain, emotional, high-value or irreversible goes to a person, with the conversation and account context attached. Get that split right and you cut handling cost without the CSAT damage of old chatbots.</p>
        <p>The pressure to automate is real, and so is the risk. 91% of service and support leaders say executives are pressing them to adopt AI, according to Gartner research reported by <a href="https://www.destinationcrm.com/Articles/CRM-News/CRM-Across-the-Wire/Almost-All-Customer-Service-Leaders-Under-Pressure-to-Implement-AI-This-Year-173625.aspx">destinationCRM</a>. Yet only 4% of service organisations had achieved the ROI they expected, in a Gartner survey of 275 leaders reported by <a href="https://www.customerexperiencedive.com/news/only-4-of-customer-service-teams-have-achieved-expected-roi-from-ai-here/873732/">Customer Experience Dive</a> in November 2026. The gap is mostly design, not models.</p>

        <h2>Key takeaways</h2>
        <ul>
            <li><strong>Tier tickets, do not toggle automation.</strong> Sort intents into answer, retrieve, act and escalate, and give each rung its own autonomy limit.</li>
            <li><strong>Ground every answer.</strong> The agent answers from your help centre and resolved tickets, and hands off when retrieval is weak. A handoff is cheaper than a confident wrong answer.</li>
            <li><strong>Design the handoff as carefully as the bot.</strong> Keep a visible route to a person, pass the full context and staff the escalation queue.</li>
            <li><strong>In India, plan for WhatsApp first.</strong> Meta's pricing changed on 1 October 2026, so in-window utility messages now cost money.</li>
            <li><strong>Tokens are the cheap part.</strong> A mid-tier model costs about ₹2 per conversation by our estimate. Integration, testing and review time are the real cost.</li>
            <li><strong>Measure resolution, not deflection.</strong> Track reopen rate and CSAT by resolver, and expect a phased payback rather than an instant one.</li>
        </ul>

        <h2>Key terms</h2>
        <p><strong>Deflection</strong> is the share of conversations an AI agent closes without a human, whether or not the problem was solved. Resolution counts only problems that stay solved, which makes it the better measure.</p>
        <p><strong>Grounding</strong> means the agent answers only from passages retrieved from your help centre or resolved tickets and cites them. It hands off to a person when nothing relevant is found.</p>
        <p><strong>Shadow mode</strong> is a launch phase in which the AI agent drafts replies to real tickets, but a human approves or edits each one before it reaches the customer.</p>
        <p><strong>The customer service window</strong> is the 24-hour period on WhatsApp after the customer's last message. Free-form replies are allowed only inside it; outside it, a business must send an approved template.</p>

        <h2>What can AI agents for customer support actually do?</h2>
        <p>An AI support agent answers questions from your documentation, looks up account data and takes scoped actions through your systems' APIs. That last part separates it from a chatbot. A chatbot talks; an agent can check an order, apply a policy, issue a small refund and log what it did.</p>
        <p>Support is where most teams start. Customer service was the most common primary use case for agents at 26.5%, ahead of research and data analysis at 24.4%, in LangChain's <a href="https://www.langchain.com/state-of-agent-engineering">State of Agent Engineering</a> survey of 1,340 practitioners. It is a vendor survey with a self-selected audience. Still, it matches our scoping calls: support has volume, written policies and a known cost per ticket.</p>
        <p>There is also peer-reviewed evidence that AI help makes support staff faster. Access to an AI assistant raised issues resolved per hour by 15% on average across 5,172 support agents, according to the study <a href="https://arxiv.org/abs/2304.11771">Generative AI at Work</a>. Less experienced agents gained the most. That study covers AI assisting people, which is exactly what shadow mode and pre-worked handoffs do.</p>

        <h3>The containment ladder: four levels of autonomy</h3>
        <p>We sort every ticket type onto one of four rungs before writing any code. An intent climbs a rung only when it passes two tests: the agent is confident, and the action is reversible. If either answer is no, it escalates.</p>
        <ul>
            <li><strong>Rung 1, answer:</strong> questions with one stable answer that never depends on the account, such as opening hours, delivery charges, return windows and plan differences.</li>
            <li><strong>Rung 2, retrieve:</strong> questions answered somewhere in your help centre, runbooks or past resolved tickets. A retrieval pipeline pulls the relevant passages and the agent answers from them, with citations.</li>
            <li><strong>Rung 3, act:</strong> the agent looks up the order, checks the policy against the purchase date and performs a low-risk action such as a small refund. Anything above a value limit waits for one-click human approval.</li>
            <li><strong>Rung 4, escalate:</strong> everything else goes to a person, pre-worked with a summary, the account context, the relevant policy passage and a suggested resolution.</li>
        </ul>
        <p>Here is where the line usually falls in practice.</p>
        <table>
            <thead>
                <tr><th>Let the agent resolve</th><th>Send to a person</th></tr>
            </thead>
            <tbody>
                <tr><td>Password resets, order status, delivery and return policy</td><td>Billing disputes the customer sees as unfair</td></tr>
                <tr><td>Plan comparisons, setup and how-to questions</td><td>Bereavement, safety, medical, legal or financial hardship</td></tr>
                <tr><td>Answers grounded in your help centre and resolved tickets</td><td>Any query with weak retrieval or conflicting sources</td></tr>
                <tr><td>Reversible actions under a set limit, such as a small refund</td><td>Irreversible or high-value actions, such as account deletion</td></tr>
                <tr><td>Repetitive questions with a current written policy</td><td>Novel problems, outages and your largest accounts</td></tr>
            </tbody>
        </table>

        <h2>How do you automate customer support with AI, step by step?</h2>
        <p>You automate support in six steps over about eight weeks, and the first two involve no AI at all. Most failed rollouts skip straight to step four. The timeline below shows how the steps overlap.</p>
        <figure><img src="/blog-assets/automating-customer-support-ai-agents-playbook/ai-support-agent-rollout-timeline.svg" alt="Eight-week rollout timeline for AI agents for customer support, from ticket audit to shadow mode and live intents" width="1200" height="720"><figcaption>An illustrative eight-week rollout: four weeks of preparation and build, two of shadow mode, then intents go live one at a time. Source: Brynex Labs published prices and rollout steps, November 2026.</figcaption></figure>
        <h3>1. Audit 90 days of tickets</h3>
        <p>Export the last 90 days from your helpdesk, WhatsApp inbox and email, then cluster the tickets by intent. For each intent, record volume, average handling time and whether a written policy exists. That one spreadsheet shows how much volume sits on each rung, and whether the business case works before anyone writes a prompt.</p>
        <h3>2. Pick five to ten intents for the pilot</h3>
        <p>Choose high-volume intents on rungs 1 and 2, plus at most one rung-3 action. Leave disputes, complaints and anything regulated for later. A narrow pilot gives you clean before-and-after numbers, and those numbers fund phase two.</p>
        <h3>3. Fix the knowledge the agent will read</h3>
        <p>The agent can only be as accurate as its sources. Retire stale help articles, settle conflicting policies and write down what your senior agents know by heart. Our <a href="/blog/rag-pipeline-business-knowledge-guide">guide to building a RAG pipeline for company documents</a> covers chunking, retrieval, permissions and citations.</p>
        <h3>4. Connect tools with tight permissions</h3>
        <p>Give the agent read access to orders, accounts and ticket history, and write access only to the specific rung-3 actions. Each tool gets an allowlist, argument limits and a value cap. A refund tool that cannot exceed ₹2,000 cannot make a ₹2 lakh mistake.</p>
        <h3>5. Run in shadow mode, then go live one intent at a time</h3>
        <p>For the first one to two weeks, the agent drafts replies that a human approves or edits. Every edit becomes a test case. When an intent's drafts are accepted unchanged week after week, switch that intent to autonomous, starting with rung 1.</p>
        <h3>6. Measure, then expand</h3>
        <p>Compare resolution, reopen rate and CSAT against the baseline from step 1. Add new intents only when the current ones hold steady. This is also the point to decide whether a helpdesk add-on is enough, or whether you need a custom build from an <a href="/services/ai-agents-automation">AI agent development team</a>.</p>

        <h2>How should an AI agent hand off to a human?</h2>
        <p>An AI agent should hand off the moment it is unsure, the customer is upset or the action cannot be undone. The human should receive everything the agent knows. Handoff is where CSAT is won or lost, and most ranking guides give it a single line.</p>
        <h3>When to escalate</h3>
        <ul>
            <li>Retrieval confidence is low, sources conflict or nothing relevant came back.</li>
            <li>Sentiment turns negative, or the customer mentions a complaint, fraud, a legal issue or cancelling.</li>
            <li>The customer asks for a person. Honour it the first time, not the third.</li>
            <li>The action is irreversible or above your value limit.</li>
            <li>The topic is on your never-automate list: bereavement, safety, medical, legal or financial hardship.</li>
            <li>The agent has tried twice and the customer is still asking the same thing.</li>
        </ul>
        <h3>What the human receives</h3>
        <p>Never make a customer repeat what they said. The ticket should arrive with a two-line summary, the customer's identity and plan, what the agent already tried, the policy passages it retrieved and a suggested next step. A person who starts with context resolves faster, and that saved time often matters as much as the tickets the agent closes alone.</p>
        <h3>Never make AI a mandatory first step</h3>
        <p>Keep a visible route to a person on every channel. Customers who know they can reach a human are more patient with automation. Hiding the exit pushes frustrated people towards public complaints.</p>
        <p>Set a response-time target for the escalation queue as well. An agent that hands off quickly to a queue nobody watches has only moved the wait.</p>
        <p>The human role is changing, not disappearing. Nearly 80% of organisations intend to move some frontline agents into different roles, and 84% plan to broaden the role with new skills, per the Gartner research reported by <a href="https://www.destinationcrm.com/Articles/CRM-News/CRM-Across-the-Wire/Almost-All-Customer-Service-Leaders-Under-Pressure-to-Implement-AI-This-Year-173625.aspx">destinationCRM</a>. The people who remain handle the hardest conversations, so their queue needs to be fast and well equipped.</p>

        [CTA]

        <h2>Why AI agents for customer support in India start on WhatsApp</h2>
        <p>For many Indian businesses WhatsApp is the main support channel, not an add-on. Meta says 91% of online adults in India chat with a business every week, citing a 2025 Kantar study in its <a href="https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/">May 2026 Business AI announcement</a>. Treat that figure as vendor-reported, because Meta's post does not explain how the survey was run.</p>
        <h3>The WhatsApp rules your agent must respect</h3>
        <p>WhatsApp's platform rules shape how a support agent behaves. The customer service window stays open for 24 hours after the customer's last message, and free-form replies are allowed only inside it. Outside the window you can send only pre-approved templates. So the agent must check the window before replying and fall back to a template when it has closed.</p>
        <p>Pricing changed recently. From 1 October 2026, utility templates sent inside an open window are charged, and each number gets 1,000 free service messages a month, per <a href="https://developers.facebook.com/docs/whatsapp/pricing/">Meta's pricing documentation</a>. India accounts must also move to INR billing by 31 December 2026. <a href="https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1">Free Press Journal</a>, reading Meta's rate card, put India's utility and service rates at ₹0.115 per message before GST. Check the current rate card before you budget.</p>
        <h3>Hindi, Hinglish and regional languages</h3>
        <p>Indian customers switch language mid-sentence. Test the agent in Hindi, Hinglish (Hindi typed in Latin script) and every regional language you serve, and put those conversations in your evaluation set. A model that is accurate in English can still misread a Hinglish refund request, and only testing will show it.</p>

        <h2>How much does an AI support agent cost in India?</h2>
        <p>A focused AI support agent costs less to run than most teams expect. Model usage is cheap. The real costs are integrations, knowledge preparation, testing and the human review around the agent. At Brynex Labs a scoped agent pilot starts at ₹49,999 (2 to 4 weeks). A production agent system wired into your CRM and APIs starts at ₹1,49,999 (6 to 10 weeks). GST is extra on both.</p>
        <h3>Model cost per conversation</h3>
        <p>Take a support conversation that uses about 8,000 input tokens (instructions, history and retrieved passages) and 800 output tokens. Claude Sonnet 5.5 is listed at $2 per million input tokens and $10 per million output tokens on <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's pricing page</a>. That makes the conversation about $0.024, or roughly ₹2 at a planning rate of ₹90 to the dollar. Claude Haiku 5.5, at $0.10 and $0.50, costs about ₹0.11 for the same conversation. The token counts are our assumptions, so measure your own.</p>
        <h3>Illustrative economics at three volumes</h3>
        <p>The table uses assumptions, not benchmarks. It assumes a fully loaded human cost of ₹120 per ticket, three in ten tickets resolved by the agent, and about ₹2 of model cost per ticket. Swap in figures from your own audit.</p>
        <table>
            <thead>
                <tr><th>Tickets per month</th><th>Resolved by agent (3 in 10)</th><th>Human cost of those tickets</th><th>Model cost (about ₹2 per ticket)</th><th>What usually fits</th></tr>
            </thead>
            <tbody>
                <tr><td>2,000</td><td>600</td><td>₹72,000</td><td>about ₹4,000</td><td>A helpdesk AI add-on, or a ₹49,999 pilot if the agent must act in your systems</td></tr>
                <tr><td>10,000</td><td>3,000</td><td>₹3.6 lakh</td><td>about ₹20,000</td><td>A custom agent starts to pay back, especially with order or billing actions</td></tr>
                <tr><td>50,000</td><td>15,000</td><td>₹18 lakh</td><td>about ₹1 lakh</td><td>A production system that routes simple intents to a cheaper model</td></tr>
            </tbody>
        </table>
        <p>The table leaves out hosting, monitoring, maintenance and the time your team spends on escalations, which is why we quote run costs per project. It also shows why per-resolution SaaS pricing suits low volumes and gets expensive at high ones. That fee grows with every ticket, while a custom agent's model cost stays at a few rupees.</p>
        <h3>Build or buy?</h3>
        <p>Buy if your helpdesk's AI add-on covers your main intents and you only need answers. Build when the agent must act inside your own systems, run on WhatsApp with your templates, handle Hindi and Hinglish well or keep data in India. Many teams do both. Our <a href="/tools/software-cost-estimator">software cost estimator</a> gives a quick range for a custom build.</p>

        <h2>Which metrics show an AI support agent is working?</h2>
        <p>Track resolution, not deflection. Deflection counts conversations the agent closed; resolution counts problems that stayed solved. Chase deflection alone and the agent learns to end chats. Your reopen rate climbs, and the dashboard still looks green.</p>
        <table>
            <thead>
                <tr><th>Metric</th><th>What it measures</th><th>Why it matters</th></tr>
            </thead>
            <tbody>
                <tr><td>Containment rate</td><td>Conversations finished without a human</td><td>Volume signal only, and easy to game</td></tr>
                <tr><td>True resolution rate</td><td>Agent-closed tickets not reopened within 7 days</td><td>Reflects problems actually solved</td></tr>
                <tr><td>Reopen rate</td><td>Tickets reopened after closure</td><td>Early warning that the agent closes without solving</td></tr>
                <tr><td>CSAT by resolver</td><td>Satisfaction for agent-resolved vs human-resolved tickets</td><td>Shows whether automation is hurting experience</td></tr>
                <tr><td>Escalation quality</td><td>Handoffs where the human did not need to re-ask</td><td>Measures the step where CSAT is usually lost</td></tr>
                <tr><td>Cost per resolution</td><td>Total run cost divided by true resolutions</td><td>Ties the agent to your budget</td></tr>
            </tbody>
        </table>
        <p>Set expectations before launch. AI-forward service organisations invested about 1.8 times more in foundations than in the AI use cases themselves, according to the Gartner survey reported by <a href="https://www.customerexperiencedive.com/news/only-4-of-customer-service-teams-have-achieved-expected-roi-from-ai-here/873732/">Customer Experience Dive</a>. That matches our scoping work: the teams that succeed spend most of their effort on knowledge, integrations and handoffs, not on the model.</p>
        <p>Hold that against the long-range forecast. Agentic AI will autonomously resolve 80% of common customer service issues by 2029, cutting operational costs by 30%, Gartner predicted in March 2025, as reported by <a href="https://cxtoday.com/contact-center/agentic-ai-gartner-predicts-80-of-customer-problems-solved-without-human-help-by-2029">CX Today</a>. That is a forecast, not a measurement. Plan around today's ROI reality and treat 2029 as direction.</p>

        <h2>How do you stop an AI support agent from hallucinating?</h2>
        <p>Ground every answer in retrieved sources, check replies before they reach the customer and make the agent escalate instead of guessing. A wrong answer about a refund policy costs more than a handoff.</p>
        <ul>
            <li><strong>Grounding:</strong> the agent answers only from passages retrieved from your knowledge base and cites them. Empty or conflicting retrieval triggers a handoff.</li>
            <li><strong>Output checks:</strong> any price, date or policy in the reply must appear in the retrieved sources, and promises the policy does not allow are blocked.</li>
            <li><strong>Tool limits:</strong> the agent can call only the actions on its allowlist, with capped values.</li>
            <li><strong>Regression evals:</strong> replay a fixed set of real conversations, including Hindi and Hinglish ones, every time you change a prompt, model or knowledge source.</li>
        </ul>
        <p>Our <a href="/blog/ai-agent-guardrails-evals-production">playbook on AI agent guardrails and evals</a> covers the test harness, approval tiers and runtime controls in detail.</p>

        <h2>What we have learned building support automation</h2>
        <p>We build and run Clinizy Care, our own hospital management software for Indian clinics, so we see support automation from the operator's side too. Its WhatsApp integration runs directly on Meta's Cloud API. It uses approved English and Hindi templates, queued delivery with retries, signed webhooks, quiet hours, opt-outs and per-plan quotas. None of that is AI, and all of it has to work before an agent can sit on top.</p>
        <p>Saathi, a WhatsApp front desk agent for Clinizy, is on our roadmap rather than live, but its design shows how we scope support agents. It is planned to book and reschedule appointments, share queue position, and send reports and payment links. Anything clinical goes to a person, and that handoff rule is part of the feature definition, not an afterthought.</p>
        <p>Three lessons carry over to any support team:</p>
        <ul>
            <li><strong>Count review time as a cost.</strong> An agent that saves ten minutes but needs eight minutes of checking has saved little. Measure the whole loop, not just the model.</li>
            <li><strong>Make language a test, not a promise.</strong> Clinizy's interface ships in English, Hindi and Hinglish, and a translation-parity test fails the build if any screen is missing a string. Support agents need the same discipline in their evaluation sets.</li>
            <li><strong>Set the autonomy ceiling first.</strong> Agree what the agent may do alone before you build it. Retrofitting limits onto an agent people already trust is much harder.</li>
        </ul>
        <p>The <a href="/case-studies/clinizy-care">Clinizy Care case study</a> shows how we built the platform's 11 modules and 24 automations and how we run it in production.</p>
        <p>Start with a 90-day ticket audit, pilot five to ten intents and expand only when resolution and CSAT hold. Our <a href="/services/ai-agents-automation">AI agents and automation team</a> takes that from audit to production. If you only need an answer-only assistant, our <a href="/services/ai-chatbot-development">AI chatbot development</a> service is the lighter option.</p>

        [CTA]

        <h2>Frequently asked questions</h2>
        <h3>Can AI fully replace customer support agents?</h3>
        <p>No, and it should not try. AI agents handle repetitive, well-documented questions and low-risk actions well. Complaints, disputes, emotional situations and novel problems still need people. Most service leaders plan to retrain and redeploy frontline staff rather than remove them. The realistic goal is a better-equipped human team on the hard conversations while the agent clears routine ones.</p>
        <h3>What percentage of support tickets can AI resolve?</h3>
        <p>It depends on your ticket mix, so audit before trusting any benchmark. Count the intents that have one stable answer or a written policy, plus the low-risk actions you are willing to automate. Gartner's 2029 forecast covers common issues only and is a prediction, not today's reality. Your 90-day audit gives a far better estimate for your own business.</p>
        <h3>What does an AI customer support agent cost for an Indian business?</h3>
        <p>At Brynex Labs a scoped pilot starts at ₹49,999 plus GST and takes 2 to 4 weeks. A production agent system integrated with your CRM and APIs starts at ₹1,49,999 and takes 6 to 10 weeks. Model usage is small, about ₹2 per conversation on a mid-tier model by our estimate. Integration, knowledge preparation, testing and review time make up most of the cost.</p>
        <h3>How do you stop AI from giving customers wrong answers?</h3>
        <p>Make the agent answer only from retrieved passages of your own documentation. Check each reply against those sources before it is sent, and force a handoff when retrieval is weak or sources conflict. Then replay a fixed set of real conversations after every prompt, model or content change, so regressions show up in testing rather than in front of a customer.</p>
        <h3>Does AI customer support work on WhatsApp?</h3>
        <p>Yes. An agent can run on the WhatsApp Business Platform, replying freely inside the 24-hour customer service window and using approved templates outside it. Since 1 October 2026 Meta charges for utility messages inside the window and for service messages beyond 1,000 free per number each month. Model your message volume before launch, and test thoroughly in Hindi and Hinglish.</p>
        <h3>How long does it take to roll out an AI support agent?</h3>
        <p>Plan for about eight weeks for a focused first rollout. The ticket audit, knowledge fixes and tool connections take roughly four weeks, which matches our 2 to 4 week pilot build. Shadow mode then runs for one to two weeks. Intents go live one at a time after that, so full coverage grows over the following months.</p>
        <h3>Should we buy a helpdesk AI add-on or build a custom agent?</h3>
        <p>Buy if the add-on covers your main intents and you only need answers. Build when the agent must act in your own systems, run on WhatsApp with your templates, handle Hindi and Hinglish reliably or keep data in India. Many teams run both: an add-on for FAQs and a custom agent for the workflows that need real system access.</p>

        <h2>How we put this guide together</h2>
        <p>This guide draws on our published price list, what we built and run in Clinizy Care's WhatsApp integration, and the sources below. As an editorial rule, we fact check every linked figure against its source page; this round was done on 24 November 2026. It is written by Abhi Pandey, Founder and CTO of Brynex Labs. We update it when Meta's pricing, model prices or our own prices change. If you spot an error, contact us and we will correct it.</p>
        <h3>Sources</h3>
        <ul>
            <li><a href="https://www.customerexperiencedive.com/news/only-4-of-customer-service-teams-have-achieved-expected-roi-from-ai-here/873732/">Customer Experience Dive: Only 4% of customer service teams have achieved expected ROI from AI</a></li>
            <li><a href="https://www.destinationcrm.com/Articles/CRM-News/CRM-Across-the-Wire/Almost-All-Customer-Service-Leaders-Under-Pressure-to-Implement-AI-This-Year-173625.aspx">destinationCRM: Almost all customer service leaders under pressure to implement AI this year</a></li>
            <li><a href="https://arxiv.org/abs/2304.11771">arXiv: Generative AI at Work (Brynjolfsson, Li and Raymond)</a></li>
            <li><a href="https://www.langchain.com/state-of-agent-engineering">LangChain: State of Agent Engineering</a></li>
            <li><a href="https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/">Meta: Introducing Business AI on WhatsApp for small businesses in India</a></li>
            <li><a href="https://developers.facebook.com/docs/whatsapp/pricing/">Meta for Developers: WhatsApp Business Platform pricing</a></li>
            <li><a href="https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1">Free Press Journal: How much India pays for WhatsApp messages from October 1</a></li>
            <li><a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic: Claude API pricing</a></li>
            <li><a href="https://cxtoday.com/contact-center/agentic-ai-gartner-predicts-80-of-customer-problems-solved-without-human-help-by-2029">CX Today: Gartner predicts 80% of customer problems solved without human help by 2029</a></li>
        </ul>
    `,
};
