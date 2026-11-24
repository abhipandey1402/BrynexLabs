export default {
    slug: 'rag-pipeline-business-knowledge-guide',
    title: 'RAG for Business: How to Build a RAG Pipeline on Your Company Knowledge (2026)',
    seoTitle: 'RAG for Business: How to Build a Reliable AI Knowledge Base',
    excerpt: "RAG for business means an AI that answers from your own documents and cites each claim. For internal knowledge it usually beats fine-tuning. The hard parts are ingestion, permissions and evaluation, not the model.",
    author: 'Abhi Pandey',
    category: 'AI',
    seoDescription: 'RAG for business, explained: how to build a RAG pipeline on company documents with permissions, evals, Hindi queries, and real 2026 costs in INR.',
    relatedServices: ['rag-development', 'ai-chatbot-development', 'ai-agents-automation'],
    techTags: ['RAG', 'pgvector', 'Qdrant', 'BM25 hybrid search', 'Cross-encoder re-ranking', 'OWASP LLM Top 10', 'DPDP Act'],
    content: `<p>RAG for business means connecting a language model to your own documents so it answers from them, citing each claim, instead of guessing from its training data. At question time the system searches your files, hands the best passages to the model and instructs it to answer only from those. For support, policy, product and contract knowledge, it is usually the right first build. Our <a href="/services/rag-development">RAG development</a> work starts there.</p>

<h2>Key takeaways</h2>
<ul>
<li>RAG changes what a model can see, not how it behaves. Use it for facts that change and must be cited; use fine-tuning for tone and format.</li>
<li>Most of the effort is ingestion and data quality. In a Unisphere Research survey reported by DBTA, 71% of respondents named data quality a top generative AI issue.</li>
<li>Hybrid retrieval (keyword plus vector search) with a re-ranker is the 2026 default, not an extra.</li>
<li>Enforce permissions at retrieval time, before text reaches the model. A prompt instruction is not access control.</li>
<li>Accept a system only after it passes a golden set of 50 to 100 questions. Brynex RAG pilots start at ₹49,999 (GST extra) and take 2 to 4 weeks.</li>
</ul>

<h2>Key terms</h2>
<p><strong>Retrieval-augmented generation (RAG)</strong> is a design in which an AI system first searches your own documents for relevant passages, then has a language model answer only from those passages and cite them.</p>
<p><strong>An embedding</strong> is a list of numbers that represents the meaning of a passage of text, so passages with similar meaning sit close together and can be found by vector search without matching keywords.</p>
<p><strong>A vector database</strong> is a store that indexes embeddings and quickly returns the passages closest in meaning to a query. It can be a dedicated product such as Qdrant or an extension such as pgvector in PostgreSQL.</p>
<p><strong>Re-ranking</strong> is a second retrieval step in which a more precise model, often a cross-encoder, reorders the top candidate passages so only the most relevant few are passed to the language model.</p>

<h2>What is RAG for business, and when is it the right build?</h2>
<p>Retrieval-augmented generation (RAG) has two flows. Offline, your documents are cleaned, split into passages, converted into embeddings and stored in an index. Online, each question is matched against that index, the best passages go into the prompt, and the model writes an answer that cites them. The model never changes; only what it can see does.</p>
<p>RAG is the right build when the knowledge lives in documents or tickets, changes often, and users need to check where an answer came from. That covers help centres, HR handbooks, product manuals, SOPs and contract libraries.</p>
<p>It is the wrong build when the answer is a number in a database. "What were last month's collections?" needs a query, not a search over PDFs. Adoption is still early: in the same <a href="https://dbta.com/Editorial/Trends-and-Applications/RESEARCH-at-DBTA-Survey-RAG-Emerges-as-the-Connective-Tissue-of-Enterprise-AI-167699.aspx">Unisphere survey</a> (382 respondents, mostly large North American firms), 29% of respondents at organisations working with LLMs had RAG in place or were implementing it.</p>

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
<p>The usual pattern is RAG first, with fine-tuning added only if prompting cannot hold a format. Long context is a fine prototype: if pasting ten documents works, you have proven the use case before building an index.</p>

<h2>How do you build a RAG pipeline on company documents?</h2>
<p>Build it in five stages and expect the first to take longest. Scope one document set and one audience, such as "level-one support answers from the help centre", rather than "all company knowledge". Narrow scopes ship; wide ones stall.</p>

<h3>1. Ingest and clean the real sources</h3>
<p>Pull documents from where they actually live: Google Drive, SharePoint, Confluence, Zendesk or a folder of PDFs. Strip headers and footers, convert tables into text that keeps row and column meaning, run OCR on scans, and remove duplicates and superseded versions. Store the source link, owner, date and access group on every passage.</p>
<p>Two conflicting versions of a refund policy will produce a confident wrong answer however good the model is. That is why data preparation, not the model, is usually the largest line in a RAG budget.</p>

<h3>2. Chunk on structure, not character counts</h3>
<p>Split by headings, sections and list items, usually a few hundred tokens with a small overlap. A fact split across two chunks is retrieved by neither. Test two or three chunk sizes against real questions instead of guessing.</p>

<h3>3. Use hybrid retrieval and a re-ranker</h3>
<p>Vector search finds passages with similar meaning. Keyword search (BM25) finds exact strings such as SKUs, error codes and clause numbers. Run both, merge the results, then let a cross-encoder re-ranker reorder the top 20 to 50 candidates so only the best three to five reach the model.</p>
<p>Enterprise teams are moving the same way. In <a href="https://venturebeat.com/ai/the-retrieval-rebuild-why-hybrid-retrieval-intent-tripled-as-enterprise-rag-programs-hit-the-scale-wall">VentureBeat's Pulse survey</a>, intent to adopt hybrid retrieval rose from 10.3% to 33.3% in a single quarter of 2026. The monthly samples are small (45 to 58 respondents), so treat it as directional.</p>

<h3>4. Pick a vector store you can operate</h3>
<p>If you already run PostgreSQL, pgvector keeps vectors in the same database and backups. Qdrant, Pinecone or Weaviate suit large collections, complex filtering or tight latency targets. The metadata you store matters more than the brand.</p>

<h3>5. Generate grounded answers that can say no</h3>
<p>Instruct the model to answer only from the supplied passages, cite each one, and decline when the context does not contain the answer. Set a relevance threshold below which the system refuses instead of guessing. "That isn't in our documents" is a correct answer.</p>

[CTA]

<h2>How do you handle document permissions in RAG?</h2>
<p>Enforce permissions inside the retrieval query, before any text reaches the model. Every passage carries the access groups of its source document, and every search is filtered by the signed-in user's groups. Once restricted text is in the prompt, no instruction reliably keeps it out of the answer.</p>
<p>Three rules we apply:</p>
<ul>
<li><strong>Sync access lists</strong> from the source system (Google Workspace, Microsoft 365, Confluence) on a schedule, so a revoked share is revoked in the index too.</li>
<li><strong>Fail closed.</strong> A request without a resolved user and group returns nothing.</li>
<li><strong>Delete properly.</strong> Removing a document removes its chunks and embeddings, not just the file.</li>
</ul>
<p>The fail-closed rule comes from <a href="/case-studies/clinizy-care">Clinizy Care</a>, the multi-tenant clinic software we build and run. Every query there carries a tenant filter, and a query with no tenant in context returns nothing. Our first guard covered reads but not every write path; we extended it and now prove isolation with tests against a real database. A RAG permission filter deserves the same suspicion.</p>

<h2>How do you test a RAG system before launch?</h2>
<p>Write a golden set of 50 to 100 real questions, each with a reference answer and source document, and do not launch until the system passes it. Pull questions from support tickets, search logs or the people who answer them today. Include questions the documents cannot answer, so you test refusal as well as recall.</p>
<table>
<thead>
<tr><th>Check</th><th>What it tells you</th><th>Starting pass bar</th></tr>
</thead>
<tbody>
<tr><td>Retrieval recall@5</td><td>Is the right source in the top five passages?</td><td>90% or higher</td></tr>
<tr><td>Faithfulness</td><td>Is every claim supported by the retrieved text?</td><td>95% or higher</td></tr>
<tr><td>Answer correctness</td><td>Does the answer match the reference?</td><td>Agreed with the business owner</td></tr>
<tr><td>Correct refusal</td><td>Does it decline questions the documents cannot answer?</td><td>90% or higher</td></tr>
<tr><td>Permission leakage</td><td>Can a user retrieve text they should not see?</td><td>Zero cases</td></tr>
</tbody>
</table>
<p>These bars are our starting defaults, not an industry standard; raise them for customer-facing or regulated use. Re-run the set after every change to chunking, prompts, models or sources.</p>
<p>Many teams skip this. In <a href="https://www.langchain.com/state-of-agent-engineering">LangChain's State of Agent Engineering</a> survey of 1,340 practitioners, 52.4% ran offline evaluations on test sets and 32% named quality their top production blocker. The method carries over from our <a href="/blog/ai-agent-guardrails-evals-production">guide to AI agent guardrails and evals</a>.</p>

<h2>What are the security risks of a RAG system?</h2>
<p>The <a href="https://genai.owasp.org/llm-top-10/">OWASP Top 10 for LLM Applications 2025</a> names the two that matter most here: LLM08 Vector and Embedding Weaknesses, and LLM02 Sensitive Information Disclosure. In practice:</p>
<ul>
<li><strong>Injected documents.</strong> A page in the index that contains instructions can steer the model. Treat retrieved text as untrusted input, never as commands.</li>
<li><strong>Leaky indexes.</strong> Missing permission filters, or one shared index across customers, expose data between users or tenants.</li>
<li><strong>Sensitive data in logs.</strong> Prompts and passages end up in traces, so mask personal data before logging.</li>
</ul>
<p>Incidents are rising: the <a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai">Stanford AI Index 2026</a> counts 362 documented AI incidents in 2025, up from 233 in 2024. Grounding, citations and refusal rules are the cheapest defence a knowledge assistant has.</p>

<h2>RAG in India: Hindi queries, DPDP and data residency</h2>
<p>Indian deployments add three requirements that most global guides skip.</p>
<h3>Hinglish questions over English documents</h3>
<p>Staff often ask in Hinglish ("refund ka process kya hai?") while documents are in English. Test embedding models on mixed-language queries, or rewrite queries into English before retrieval, and keep a Hinglish slice in the golden set. Clinizy Care ships a separately written Hinglish locale beside English and Hindi for the same reason: Hinglish is its own register.</p>
<h3>DPDP Act obligations</h3>
<p>If indexed documents hold personal data, such as customer emails, patient notes or employee files, the DPDP Act covers the pipeline as well as the source. Plan for purpose limits, access control, deletion that reaches the index and clean logs. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP guide for health-tech builders</a> covers the dates. This is general information, not legal advice.</p>
<h3>Where the index lives</h3>
<p>Treat embeddings as sensitive as the text they encode. Hosting the index and application in an Indian cloud region, such as AWS ap-south-1 in Mumbai where Clinizy Care runs, keeps the stored copy in India. Calls to a foreign model API still send passages abroad for processing, so make that trade-off explicitly.</p>

<h2>How much does RAG development cost in India?</h2>
<p>A RAG system has a one-time build cost and a monthly running cost. Our published prices, with GST extra:</p>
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
<p>Messy or scanned sources, many systems to sync, strict permission rules and a high accuracy bar push a build up. Compare every package on our <a href="/pricing">pricing page</a>.</p>
<h3>A worked running-cost example</h3>
<p>Assume 1,000 questions a day, each sending about 4,500 input tokens (instructions plus five passages) and getting a 400-token answer. At <a href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic's list prices</a> on 24 November 2026, Claude Sonnet 5.5 costs $2 per million input tokens and $10 per million output tokens: about $0.013 per answer, or roughly $390 a month (about ₹34,000 at an assumed ₹88 to the dollar (the market rate was about ₹93 to the dollar on 24 November 2026, so check the day's rate)). The same load on Haiku 5.5, at $0.10 and $0.50, costs about $20 a month.</p>
<p>Prompt caching helps less than you might expect, because the retrieved passages change with every question; only the fixed instructions are cacheable. Agents that also call tools cost more; see <a href="/blog/how-much-do-ai-agents-cost-2026">what AI agents cost in 2026</a>.</p>

<h2>What building our own product taught us about grounded AI</h2>
<p>Clinizy Care is where we test patterns before we sell them. Two lessons carry straight into RAG work:</p>
<ul>
<li><strong>Let the database answer numbers.</strong> In Clinizy's AI design, every figure comes from a database query and the model only ranks and explains. Route "how many" and "how much" questions to structured queries, not document search.</li>
<li><strong>Keep a person on high-stakes output.</strong> Bol, our clinical-notes agent in early access, drafts a note and the doctor reviews it.</li>
</ul>
<p>We have shipped semantic retrieval for clients too: the matching agent in the <a href="/case-studies/regortalent-ai-recruitment-platform">RegorTalent platform</a> ranks candidates against roles using embeddings in PostgreSQL with pgvector, and shows the evidence behind every ranking.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>What is the difference between RAG and fine-tuning?</h3>
<p>RAG gives the model your documents at question time, so it answers from current knowledge and cites sources. Fine-tuning retrains the model's weights to change behaviour, such as tone or output format. It does not reliably add facts and cannot cite. For business knowledge that changes, start with RAG and add fine-tuning only if prompting cannot hold a required format.</p>
<h3>How many documents do you need before RAG is worth it?</h3>
<p>There is no minimum. If a few short documents answer every question, paste them into the prompt and skip the index. Once you have hundreds of pages, frequent updates or per-user permissions, RAG becomes cheaper and more accurate than long-context prompting, and it can cite the exact passage behind each answer.</p>
<h3>Which vector database should we choose?</h3>
<p>Pick one your team can operate. pgvector suits teams already on PostgreSQL; Qdrant, Pinecone and Weaviate suit larger collections, heavy filtering or strict latency targets. Test on your own golden set, because chunking, metadata and re-ranking affect answer quality more than the database brand does.</p>
<h3>How do you handle document permissions in RAG?</h3>
<p>Store each document's access groups on every chunk and filter every search by the signed-in user's groups before passages reach the model. Sync permissions from the source on a schedule, fail closed when the user is unknown, and delete chunks with the document. Never rely on a prompt to hide restricted content.</p>
<h3>How much does a RAG system cost?</h3>
<p>At Brynex, a pilot over one knowledge source starts at ₹49,999 and takes 2 to 4 weeks. A production system with several sources and permissions starts at ₹1,49,999 and takes 6 to 10 weeks. GST is extra and usage is billed at cost. In our worked example, 1,000 questions a day cost about $390 a month on Claude Sonnet 5.5.</p>
<h3>How do you stop a RAG chatbot hallucinating?</h3>
<p>Fix retrieval first, because the model cannot use a passage it never receives. Then instruct it to answer only from the supplied context, cite every claim and refuse below a relevance threshold. Measure faithfulness before launch and after every change. In the Unisphere survey, 89% of respondents with LLMs in production said a human in the loop matters to some degree.</p>

<p>Good RAG is decided by unglamorous work: clean sources, permission filters, hybrid retrieval and a golden set you trust. Start with one document set, measure, then widen. If you want that built on your documents with an accuracy report before launch, see our <a href="/services/rag-development">RAG development service</a>.</p>`,
};
