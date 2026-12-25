export default {
    slug: 'rag-pipeline-business-knowledge-guide',
    title: 'RAG Pipeline for Company Documents: How to Build Reliable RAG for Business (2026)',
    seoTitle: 'RAG Pipeline for Company Documents: 2026 Build Guide',
    excerpt: "A RAG pipeline for company documents lets an AI answer from your own files and cite each claim. For internal knowledge it usually beats fine-tuning. The hard parts are ingestion, permissions and evaluation, not the model.",
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'RAG pipeline for company documents: architecture, hybrid search, document permissions, a golden-set eval, RAG vs fine-tuning and worked running costs.',
    primaryKeyword: 'RAG pipeline for company documents',
    keywords: ['RAG for business', 'RAG vs fine-tuning', 'RAG development cost India', 'document permissions in RAG', 'hybrid search and re-ranking', 'RAG chatbot on company documents'],
    relatedServices: ['rag-development', 'ai-chatbot-development', 'ai-agents-automation'],
    techTags: ['RAG', 'pgvector', 'Qdrant', 'BM25 hybrid search', 'Cross-encoder re-ranking', 'OWASP LLM Top 10', 'DPDP Act'],
    content: `<p>A RAG pipeline for company documents connects a language model to your own files, so it answers from them and cites each claim instead of guessing. At question time the system searches your documents, hands the best passages to the model and tells it to answer only from those. For support, policy, product and contract knowledge, it is usually the right first build. Our <a href="/services/rag-development">RAG development services</a> start there.</p>

<h2>Key takeaways</h2>
<ul>
<li>RAG changes what a model can see, not how it behaves. Use it for facts that change and must be cited; use fine-tuning for tone and format.</li>
<li>Most of the effort is ingestion and data quality, not the model or the vector database.</li>
<li>Hybrid retrieval (keyword plus vector search) with a re-ranker is the 2026 default, not an extra.</li>
<li>Enforce permissions at retrieval time, before text reaches the model. A prompt instruction is not access control.</li>
<li>Accept a system only after it passes a golden set of 50 to 100 real questions.</li>
<li>Running cost is mostly model tokens. Our worked example comes to about $390 a month for 1,000 questions a day.</li>
</ul>

<h2>What is RAG for business, and when is it the right build?</h2>
<p><strong>Retrieval-augmented generation (RAG)</strong> is a way to make a language model answer from your own documents: the system retrieves the relevant passages first, and the model writes from them. For a business it is a two-flow system: offline indexing of your documents and online answering from that index. Offline, documents are cleaned, split into passages, turned into embeddings and stored. Online, each question is matched against the index, the best passages go into the prompt, and the model writes an answer that cites them. The model never changes; only what it can see does.</p>
<p>The idea comes from a 2020 research paper, <a href="https://arxiv.org/abs/2005.11401">Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</a> by Patrick Lewis and colleagues. It paired a generator model with a searchable index of passages. Business RAG keeps that shape and swaps Wikipedia for your own files.</p>
<p>RAG is the right build when knowledge lives in documents or tickets, changes often, and users need to check where an answer came from. That covers help centres, HR handbooks, product manuals, SOPs and contract libraries.</p>
<p>It is the wrong build when the answer is a number in a database. "What were last month's collections?" needs a query, not a search over PDFs.</p>

<h2>RAG vs fine-tuning vs long context: which do you need?</h2>
<p>For adding knowledge, use RAG. Fine-tuning adjusts a model's weights so it behaves differently: a house style, a strict output format, a narrow classification skill. It does not reliably teach facts and cannot cite a source. Long context means pasting whole documents into every prompt, which works for a handful of files and gets slow and costly as the corpus grows.</p>
<table>
<thead>
<tr><th>Question</th><th>RAG</th><th>Fine-tuning</th><th>Long context</th></tr>
</thead>
<tbody>
<tr><td>What changes</td><td>What the model sees, per question</td><td>How the model behaves</td><td>What the model sees, all at once</td></tr>
<tr><td>Best for</td><td>Large, changing knowledge that needs citations</td><td>Tone, format, narrow skills</td><td>A few documents, one-off analysis</td></tr>
<tr><td>Adding a document</td><td>Re-index it in minutes</td><td>Retrain the model</td><td>Paste it into the prompt</td></tr>
<tr><td>Citations</td><td>Yes, per passage</td><td>No</td><td>Possible, less precise</td></tr>
<tr><td>Cost per question</td><td>Low: only top passages are sent</td><td>Low to run, costly to train</td><td>High: every token, every time</td></tr>
<tr><td>Per-user permissions</td><td>Filter at retrieval</td><td>Not possible</td><td>Curate the context per user</td></tr>
</tbody>
</table>
<p>The usual pattern is RAG first, with fine-tuning added only if prompting cannot hold a format. Long context is a fine prototype. If pasting ten documents works, you have proven the use case before building an index.</p>
<h3>RAG vs fine-tuning: a decision table</h3>
<p>Start from the failure you are trying to fix, not from the technique.</p>
<table>
<thead>
<tr><th>Your situation</th><th>Choose</th><th>Why</th></tr>
</thead>
<tbody>
<tr><td>Policies, prices or manuals change often, and staff must see where an answer came from</td><td>RAG</td><td>You re-index a document in minutes and every answer can cite its passage</td></tr>
<tr><td>Different people may see different documents</td><td>RAG</td><td>Permissions are filtered at retrieval. A tuned model cannot forget a fact for one user</td></tr>
<tr><td>The model has the facts but keeps breaking your tone or output format</td><td>Fine-tuning, after prompt examples and structured outputs have failed</td><td>This is a behaviour problem, and more documents will not fix it</td></tr>
<tr><td>One narrow, high-volume task, such as classifying tickets, where cost per call matters</td><td>Fine-tuning a small model</td><td>A small tuned model can match a large general one on that task for less per call</td></tr>
<tr><td>Knowledge changes and the format is strict</td><td>RAG first, then fine-tune the generator</td><td>Each fixes a different failure, so add the second only when tests show you need it</td></tr>
<tr><td>A handful of stable documents for one analysis</td><td>Long context</td><td>There is no index to build or maintain</td></tr>
<tr><td>The answer is a number in a database</td><td>Neither</td><td>Use a structured query and let the model explain the result</td></tr>
</tbody>
</table>
<p>If what you need is a copilot or an LLM app that drafts, not a knowledge system, that is <a href="/services/generative-ai-development">generative AI development</a>, and retrieval is one part of it.</p>

<h2>How do you build a RAG pipeline for company documents?</h2>
<p>Build it in five stages and expect the first to take longest. Scope one document set and one audience, such as "level-one support answers from the help centre", rather than "all company knowledge". Narrow scopes ship; wide ones stall.</p>
<figure><img src="/blog-assets/rag-pipeline-business-knowledge-guide/rag-pipeline-company-documents.svg" alt="RAG pipeline for company documents: ingest, clean, chunk, embed and index offline, then filter, retrieve, re-rank, generate and evaluate" width="1200" height="700"><figcaption>The offline indexing lane and the online answering lane of a RAG pipeline, with evaluation as a gate on both. Source: Brynex Labs build practice and pass bars, November 2026.</figcaption></figure>

<h3>1. Ingest and clean the real sources</h3>
<p>Pull documents from where they actually live: Google Drive, SharePoint, Confluence, Zendesk or a folder of PDFs. Strip headers and footers, turn tables into text that keeps row and column meaning, run OCR on scans, and remove duplicates and old versions. Store the source link, owner, date and access group on every passage. Our <a href="/blog/ai-agent-readiness-checklist">AI readiness checklist</a> lists the data questions to settle before any build starts.</p>
<p>Two conflicting versions of a refund policy will produce a confident wrong answer however good the model is. 71% of respondents named data quality a top issue for generative AI in a <a href="https://dbta.com/Editorial/Trends-and-Applications/RESEARCH-at-DBTA-Survey-RAG-Emerges-as-the-Connective-Tissue-of-Enterprise-AI-167699.aspx">Unisphere Research survey reported by DBTA</a> in January 2025. It covered 382 executives at large, mostly North American firms. That is why data preparation is usually the largest line in a RAG budget.</p>

<h3>2. Chunk on structure, not character counts</h3>
<p>Split by headings, sections and list items, usually a few hundred tokens with a small overlap. A fact split across two chunks is retrieved by neither. Test two or three chunk sizes against real questions instead of guessing.</p>

<h3>3. Use hybrid search and re-ranking</h3>
<p>Vector search finds passages with similar meaning. Keyword search (BM25) finds exact strings such as SKUs, error codes and clause numbers. Run both, merge the results, then let a cross-encoder re-ranker reorder the top 20 to 50 candidates so only the best three to five reach the model.</p>
<p>Enterprise teams are moving the same way. Intent to adopt hybrid retrieval rose from 10.3% to 33.3% in a single quarter of 2026, in <a href="https://venturebeat.com/ai/the-retrieval-rebuild-why-hybrid-retrieval-intent-tripled-as-enterprise-rag-programs-hit-the-scale-wall">VentureBeat's Pulse survey</a>. The monthly samples are small (45 to 58 respondents), so treat it as directional.</p>

<h3>4. Pick a vector store you can operate</h3>
<p>If you already run PostgreSQL, pgvector keeps vectors in the same database and backups. Qdrant, Pinecone or Weaviate suit large collections, complex filtering or tight latency targets. The metadata you store matters more than the brand.</p>

<h3>5. Generate grounded answers that can say no</h3>
<p>Tell the model to answer only from the supplied passages, cite each one, and decline when the context does not hold the answer. Set a relevance threshold below which the system refuses instead of guessing. "That isn't in our documents" is a correct answer.</p>

[CTA]

<h2>How do you handle document permissions in RAG?</h2>
<p>Enforce permissions inside the retrieval query, before any text reaches the model. Every passage carries the access groups of its source document, and every search is filtered by the signed-in user's groups. Once restricted text is in the prompt, no instruction reliably keeps it out of the answer.</p>
<p>Three rules we apply:</p>
<ul>
<li><strong>Sync access lists</strong> from the source system (Google Workspace, Microsoft 365, Confluence) on a schedule, so a revoked share is revoked in the index too.</li>
<li><strong>Fail closed.</strong> A request without a resolved user and group returns nothing.</li>
<li><strong>Delete properly.</strong> Removing a document removes its chunks and embeddings, not just the file.</li>
</ul>
<p>The fail-closed rule comes from <a href="/case-studies/clinizy-care">Clinizy Care</a>, the multi-tenant clinic software we build and run. Every query there carries a tenant filter, and a query with no tenant in context returns nothing. Our first guard covered reads but not every write path. We extended it and now prove isolation with tests against a real database, and a RAG permission filter deserves the same suspicion.</p>

<h2>How do you test a RAG system before launch?</h2>
<p>Write a golden set of 50 to 100 real questions, each with a reference answer and source document, and do not launch until the system passes it. Pull questions from support tickets, search logs or the people who answer them today. Include questions the documents cannot answer, so you test refusal as well as recall.</p>
<table>
<thead>
<tr><th>Check</th><th>What it tells you</th><th>Starting pass bar</th></tr>
</thead>
<tbody>
<tr><td>Retrieval recall@5</td><td>Is the right source in the top five passages?</td><td>At least 9 questions in 10</td></tr>
<tr><td>Faithfulness</td><td>Is every claim supported by the retrieved text?</td><td>At least 19 answers in 20</td></tr>
<tr><td>Answer correctness</td><td>Does the answer match the reference?</td><td>Agreed with the business owner</td></tr>
<tr><td>Correct refusal</td><td>Does it decline questions the documents cannot answer?</td><td>At least 9 in 10</td></tr>
<tr><td>Permission leakage</td><td>Can a user retrieve text they should not see?</td><td>Zero cases</td></tr>
</tbody>
</table>
<p>These bars are our starting defaults, not an industry standard; raise them for customer-facing or regulated use. Re-run the set after every change to chunking, prompts, models or sources.</p>
<p>Testing before launch is now normal practice. 87% of teams run evals and 70% use an LLM as a judge. Only 23% build online evals from production data. The figures are from <a href="https://www.langchain.com/state-of-agent-engineering">LangChain's State of Agent Engineering</a> survey of 1,106 practitioners, fielded in November and December 2026. Plan the production-data step for after launch. The method carries over from our <a href="/blog/ai-agent-guardrails-evals-production">playbook on AI agent guardrails and evals</a>.</p>

<h2>Why does a RAG chatbot give wrong answers, and what do you fix first?</h2>
<p>Find the stage that failed before you change anything. Take ten wrong answers and read the passages that were retrieved for each one. The pattern tells you where to work.</p>
<table>
<thead>
<tr><th>What you see</th><th>Likely cause</th><th>First fix</th></tr>
</thead>
<tbody>
<tr><td>The right passage was never retrieved</td><td>The fact was split across chunks, or the question used an exact code that vector search missed</td><td>Chunk on structure and add keyword search</td></tr>
<tr><td>The right passage was retrieved but did not reach the model</td><td>No re-ranking, or too few candidates</td><td>Re-rank the top 20 to 50 and pass the best three to five</td></tr>
<tr><td>Two retrieved passages disagree</td><td>Old and new versions are both in the index</td><td>Remove old versions at ingestion and store a date on every passage</td></tr>
<tr><td>The passage is right and the answer is still wrong</td><td>The model answered from memory or blended sources</td><td>Require a citation for every claim and measure faithfulness</td></tr>
<tr><td>A confident answer where the documents say nothing</td><td>No refusal rule</td><td>Set a relevance threshold and test refusals</td></tr>
<tr><td>A wrong number</td><td>The question needed a database, not documents</td><td>Route it to a structured query</td></tr>
</tbody>
</table>
<p>Start at the top of the table. The model cannot use a passage it never receives, so retrieval fixes come before prompt changes.</p>

<h2>What are the security risks of a RAG system?</h2>
<p>The two biggest are poisoned or leaky indexes and sensitive data in prompts. The <a href="https://genai.owasp.org/top-10-for-llm-applications-2026/">OWASP Top 10 for LLM Applications 2026</a> names them LLM09 Vector and Embedding Weaknesses and LLM02 Sensitive Information Disclosure. In practice:</p>
<ul>
<li><strong>Injected documents.</strong> A page in the index that contains instructions can steer the model. Treat retrieved text as untrusted input, never as commands.</li>
<li><strong>Leaky indexes.</strong> Missing permission filters, or one shared index across customers, expose data between users or tenants.</li>
<li><strong>Sensitive data in logs.</strong> Prompts and passages end up in traces, so mask personal data before logging.</li>
</ul>
<p>Incidents are rising: the <a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">Stanford AI Index 2026</a> counts 362 documented AI incidents in 2025, up from 233 in 2024. Grounding, citations and refusal rules are the cheapest defence a knowledge assistant has.</p>

<h2>Mixed-language queries, privacy law and where the index lives</h2>
<p>Three requirements appear once a RAG system serves more than one language or country. Our examples are from India, where our team works. The engineering is the same elsewhere.</p>
<h3>Mixed-language questions over English documents</h3>
<p>Staff often ask in a mix of languages while the documents are in English. In India that is Hinglish ("refund ka process kya hai?"). Test embedding models on mixed-language queries, or rewrite queries into English before retrieval, and keep a mixed-language slice in the golden set. Clinizy Care ships a separately written Hinglish locale beside English and Hindi for the same reason: Hinglish is its own register.</p>
<h3>Personal data in the index</h3>
<p>If indexed documents hold personal data, such as customer emails, patient notes or employee files, privacy law covers the pipeline as well as the source. Which law depends on whose data it is.</p>
<ul>
<li><strong>India:</strong> the DPDP Act. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP Act guide for healthcare</a> maps its duties to software controls.</li>
<li><strong>EU:</strong> the GDPR. India is not on the European Commission's list of <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en">countries with an adequacy decision</a>, so EU personal data handled by a team or a server in India needs a transfer tool such as standard contractual clauses.</li>
<li><strong>US patient records:</strong> HIPAA. A provider needs written assurances from a vendor before the vendor handles electronic patient data, under <a href="https://www.law.cornell.edu/cfr/text/45/164.308">45 CFR 164.308(b)</a>.</li>
</ul>
<p>Whichever applies, plan for purpose limits, access control, deletion that reaches the index and logs without personal data. This is general information, not legal advice.</p>
<h3>Where the index lives</h3>
<p>Treat embeddings as sensitive as the text they encode, and host the index in the region where the data must stay. Clinizy Care runs in AWS ap-south-1 in Mumbai, so its stored copy stays in India. A call to a model API can still send passages to another country for processing, so make that trade-off on purpose. Some APIs let you pin processing to a region for a premium: Anthropic, for example, prices US-only inference at 1.1 times its standard rates, per its <a href="https://platform.claude.com/docs/en/about-claude/pricing">API pricing documentation</a>.</p>

<h2>How much does RAG development cost?</h2>
<p>A RAG system has a one-time build cost and a monthly running cost. Our team is in India, and this is our published India price list, with GST extra. International projects are quoted in USD after a scoping call.</p>
<table>
<thead>
<tr><th>Stage</th><th>Scope</th><th>Price</th><th>Timeline</th></tr>
</thead>
<tbody>
<tr><td>Pilot</td><td>One knowledge source, chat or search interface, citations, accuracy report</td><td>From ₹49,999</td><td>2 to 4 weeks</td></tr>
<tr><td>Production</td><td>Several sources, permissions, dashboards</td><td>From ₹1,49,999</td><td>6 to 10 weeks</td></tr>
<tr><td>Enterprise</td><td>Many systems and complex access rules</td><td>Quoted after scoping</td><td>Varies</td></tr>
<tr><td>Running</td><td>Model calls, embeddings, hosting</td><td>Billed at cost</td><td>Monthly</td></tr>
</tbody>
</table>
<p>Messy or scanned sources, many systems to sync, strict permission rules and a high accuracy bar push a build up. Compare every package on our <a href="/pricing">pricing page</a>. For how build and model costs add up across other kinds of AI project, see our guide to <a href="/blog/ai-development-cost-india">AI development cost in India</a>.</p>
<h3>A worked running-cost example</h3>
<p>Assume 1,000 questions a day, each sending about 4,500 input tokens (instructions plus five passages) and getting a 400-token answer. Claude Sonnet 5.6 is listed at $2 per million input tokens and $10 per million output tokens on <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's pricing page</a> (25 December 2026). That is about $0.013 per answer, or roughly $390 a month.</p>
<p>At a planning rate of ₹90 to the dollar, $390 is roughly ₹35,000 a month. The same load on Claude Haiku 5.5, at $0.10 and $0.50, costs about $20 a month. Prompt caching helps less than you might expect, because the retrieved passages change with every question.</p>

<h2>What building our own product taught us about grounded AI</h2>
<p>Clinizy Care is where we test patterns before we sell them. Two rules carry straight into RAG work.</p>
<ul>
<li><strong>Keep a person on high-stakes output.</strong> SayRx, our voice-prescription add-on in Clinizy Care, drafts a prescription and the doctor reviews every line before it is saved.</li>
<li><strong>Let the database answer numbers.</strong> Route "how many" and "how much" questions to structured queries, not document search. A model can explain a figure. It should not produce one.</li>
</ul>
<p>We have shipped semantic retrieval for clients too. The matching agent in the RegorTalent recruitment platform ranks candidates against roles using embeddings in PostgreSQL with pgvector, and shows the evidence behind every ranking.</p>
<p>Retrieval is also the core of most support bots. Our <a href="/blog/automating-customer-support-ai-agents-playbook">playbook for AI agents in customer support</a> shows how a RAG layer sits under ticket answers and handoffs. If you only need a grounded assistant that answers, our <a href="/services/ai-chatbot-development">AI chatbot development</a> service covers it. For a full build with an accuracy report before launch, see our <a href="/services/rag-development">RAG development service</a>.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>What is the difference between RAG and fine-tuning?</h3>
<p>RAG gives the model your documents at question time, so it answers from current knowledge and cites sources. Fine-tuning retrains the model's weights to change behaviour, such as tone or output format. It does not reliably add facts and cannot cite. For business knowledge that changes, start with RAG and add fine-tuning only if prompting cannot hold a required format.</p>
<h3>How many documents do you need before RAG is worth it?</h3>
<p>There is no minimum. If a few short documents answer every question, paste them into the prompt and skip the index. Once you have hundreds of pages, frequent updates or per-user permissions, RAG becomes cheaper and more accurate than long-context prompting. It can also cite the exact passage behind each answer.</p>
<h3>How often should a RAG index be updated?</h3>
<p>Whenever a source document changes. Sync from the source system on a schedule, hourly or nightly for most teams, and re-index only the documents that changed. Remove a deleted document's chunks in the same run. Then re-run the golden set, because a new policy version can change which answer is correct.</p>
<h3>How much does a RAG system cost?</h3>
<p>At Brynex, a pilot over one knowledge source starts at ₹49,999 and takes 2 to 4 weeks. A production system with several sources and permissions starts at ₹1,49,999 and takes 6 to 10 weeks. GST is extra and usage is billed at cost. In our worked example, 1,000 questions a day cost about $390 a month on Claude Sonnet 5.6.</p>
<h3>Can you fix a RAG chatbot that another team built?</h3>
<p>Usually, yes. The work starts like a new build: collect real questions into a golden set, measure retrieval and faithfulness, then fix the weakest stage first. Expect most of the work in ingestion, chunking and ranking, not in the model. It falls under the same RAG development service, scoped after we see the system.</p>

<h2>Sources</h2>
<p>This guide draws on the tenant guard and Hinglish locale we built and run in Clinizy Care, and on our published price list. Linked figures were checked against their source pages on 25 December 2026.</p>
<ul>
<li><a href="https://arxiv.org/abs/2005.11401">arXiv: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al.)</a></li>
<li><a href="https://dbta.com/Editorial/Trends-and-Applications/RESEARCH-at-DBTA-Survey-RAG-Emerges-as-the-Connective-Tissue-of-Enterprise-AI-167699.aspx">DBTA: Survey finds RAG emerges as the connective tissue of enterprise AI</a></li>
<li><a href="https://venturebeat.com/ai/the-retrieval-rebuild-why-hybrid-retrieval-intent-tripled-as-enterprise-rag-programs-hit-the-scale-wall">VentureBeat: The retrieval rebuild, why hybrid retrieval intent tripled</a></li>
<li><a href="https://www.langchain.com/state-of-agent-engineering">LangChain: State of Agent Engineering</a></li>
<li><a href="https://genai.owasp.org/top-10-for-llm-applications-2026/">OWASP GenAI Security Project: Top 10 for LLM Applications 2026</a></li>
<li><a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">Stanford HAI: AI Index 2026, Responsible AI chapter</a></li>
<li><a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic: Claude API pricing</a></li>
<li><a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en">European Commission: Adequacy decisions</a></li>
<li><a href="https://www.law.cornell.edu/cfr/text/45/164.308">Cornell Legal Information Institute: 45 CFR 164.308, HIPAA administrative safeguards</a></li>
</ul>`,
};
