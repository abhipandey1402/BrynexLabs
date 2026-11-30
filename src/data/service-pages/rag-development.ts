import type { ServiceDetail } from '../services';

const service: ServiceDetail = {
    slug: 'rag-development',
    title: 'RAG Development Services for Your Company Knowledge',
    shortTitle: 'RAG Development',
    badge: 'Retrieval-Augmented Generation',
    description:
        'RAG development services from an India-based AI studio: chatbots, search and assistants that answer from your own documents, with citations, permission checks and measured accuracy.',
    cardDescription:
        'AI that answers from your documents, with citations, access control and an accuracy score you can check.',
    seo: {
        title: 'RAG Development Services in India | Brynex Labs',
        metaDescription:
            'RAG development services for Indian and global teams: AI chatbots and search over your company documents, with citations and evals. Pilots from ₹49,999.',
    },
    hook:
        'Your answers already exist, buried in PDFs, wikis, tickets and shared drives. We build retrieval-augmented generation (RAG) systems that find the right passage, answer from it, cite it, and say "I don\'t know" when the documents are silent.',
    answerSummary:
        'RAG (retrieval-augmented generation) development means building an AI system that searches your own documents and answers from what it finds, with a citation for each claim. Brynex Labs builds RAG chatbots, enterprise knowledge bases and document assistants for companies in India, the USA and the UK. Pilots over one knowledge source start at ₹49,999 (GST extra) and go live in 2–4 weeks; production systems start at ₹1,49,999 and take 6–10 weeks.',
    metrics: [
        { value: '₹49,999', label: 'Pilots from' },
        { value: '2–4 wks', label: 'To a live pilot' },
        { value: '100%', label: 'Code & IP ownership' },
        { value: '5+', label: 'Senior engineers' },
    ],
    problemHeading: 'Why Most RAG Chatbots Give Wrong Answers',
    problemSummary:
        'People stop trusting the assistant after a few confident wrong answers, and go back to asking the one colleague who knows.',
    challenges: [
        'PDF parsing drops tables, headers and page structure, so the right fact never makes it into the index',
        'Fixed-size chunks cut a policy in half, and the model answers from the half that is missing the exception',
        'Pure vector search misses exact terms like product codes, clause numbers and names, which keyword search finds easily',
        'Old and new versions of the same document both get retrieved, and the model blends them into an answer that matches neither',
        'Everyone can see every document through the chatbot, including HR, finance and client files they should never see',
        'Nobody measured accuracy before launch, so there is no way to tell whether a change made things better or worse',
    ],
    solutions: [
        'Structure-aware ingestion that keeps headings, tables and page numbers, with OCR for scanned files',
        'Chunking by section and meaning rather than character count, with each chunk tagged by source, date, version and owner',
        'Hybrid retrieval: keyword (BM25) plus vector search, then a reranker that picks the few passages the model actually needs',
        'Permission filters applied at retrieval time, so the model never sees a document the user could not open themselves',
        'Answers that cite the exact source passage, and a refusal when retrieved passages do not support an answer',
        'An evaluation set of real questions with known answers, scored for retrieval and answer accuracy on every change',
    ],
    subServices: {
        heading: 'Our RAG Development Services',
        subheading: 'From a single document assistant to a company-wide knowledge layer.',
        items: [
            {
                title: 'RAG Chatbots on Company Documents',
                intro: 'Ask in plain language, get a cited answer:',
                points: [
                    'Internal assistants for policies, SOPs, product docs and contracts',
                    'Customer-facing help bots grounded in your help centre and manuals',
                    'Web, Slack, Microsoft Teams or WhatsApp interfaces',
                ],
            },
            {
                title: 'Enterprise Knowledge Base AI',
                intro: 'One search across scattered sources:',
                points: [
                    'Connectors for Google Drive, SharePoint, Confluence, Notion, Zendesk and databases',
                    'Incremental re-indexing, so edits appear in answers within hours, not after a rebuild',
                    'Source, owner and freshness shown next to every answer',
                ],
            },
            {
                title: 'Document Ingestion & Data Preparation',
                intro: 'The unglamorous part that decides accuracy:',
                points: [
                    'PDF, Word, Excel, HTML, email and scanned-image parsing',
                    'Duplicate and outdated-version detection before indexing',
                    'Metadata design: department, date, product, region, access level',
                ],
            },
            {
                title: 'Retrieval Engineering',
                intro: 'Finding the right passage, every time:',
                points: [
                    'Hybrid search, reranking and query rewriting for vague questions',
                    'Embedding model choice tested on your documents, including Hindi and mixed-language text',
                    'pgvector, Qdrant, Pinecone or Weaviate, chosen for your scale and stack',
                ],
            },
            {
                title: 'RAG Evaluation & Audits',
                intro: 'Already have a RAG pilot that disappoints?',
                points: [
                    'Golden question sets written with your subject experts',
                    'Separate scores for retrieval recall, faithfulness and answer correctness',
                    'A written list of what is failing and why, before anyone rewrites prompts',
                ],
            },
            {
                title: 'Agentic RAG & Structured Data',
                intro: 'When documents alone are not enough:',
                points: [
                    'Agents that decide which source to search and when to ask a follow-up question',
                    'Approved, parameterised queries for numbers held in databases, never free-form SQL',
                    'Knowledge-graph retrieval where answers depend on relationships between entities',
                ],
            },
        ],
    },
    processHeading: 'How We Build a RAG System That Stays Accurate',
    processSummary: 'Most RAG accuracy is won or lost before the model is involved, so that is where we start.',
    process: [
        {
            title: 'Source audit',
            description:
                'We inventory your documents: formats, volume, duplicates, how often they change and who may see what. This sizes the work and exposes the data problems early.',
        },
        {
            title: 'Golden question set',
            description:
                'Your team writes 50 to 200 real questions with the correct answer and source. This is the yardstick for every retrieval and model decision that follows.',
        },
        {
            title: 'Ingestion and indexing',
            description:
                'Parsing, cleaning, structure-aware chunking, metadata and embeddings, loaded into a vector database with permission tags attached to every chunk.',
        },
        {
            title: 'Retrieval tuning',
            description:
                'We measure whether the right passage appears in the top results, then tune chunking, hybrid weights and reranking until retrieval recall stops improving.',
        },
        {
            title: 'Answer generation and guardrails',
            description:
                'Prompts that answer only from retrieved passages, cite them and refuse when unsupported, plus prompt-injection and PII checks on inputs and documents.',
        },
        {
            title: 'Launch and freshness',
            description:
                'Rollout to a pilot group, feedback buttons on every answer, scheduled re-indexing and a dashboard tracking accuracy, cost and unanswered questions.',
        },
    ],
    targetAudience: {
        for: [
            'Teams where staff spend hours searching documents or asking the same colleague',
            'Support teams that want answers grounded in help docs and past tickets',
            'Companies with policies, contracts or SOPs that change and must be quoted exactly',
            'SaaS products adding "ask your data" features for their customers',
            'Teams with an existing RAG pilot that is not accurate enough to launch',
        ],
        notFor: [
            'Your answers live mainly in database tables (you need approved queries, not RAG)',
            'You have under 50 pages of content (a long-context prompt may be enough)',
            'You want the model to learn a writing style rather than facts (that is fine-tuning)',
            'Nobody on your side can confirm what a correct answer looks like',
        ],
    },
    pricing: {
        heading: 'RAG Development Pricing',
        subheading:
            'Fixed scope and milestone billing in INR. GST extra. Embedding, model and hosting usage is billed at cost:',
        tiers: [
            {
                name: 'RAG Pilot',
                tagline: 'One knowledge source, measured',
                priceLabel: 'Starting at',
                price: '₹49,999',
                priceIN: '₹49,999',
                period: '/project',
                features: [
                    'One knowledge source ingested and indexed',
                    'Chat or search interface with citations',
                    'Golden question set and accuracy report',
                    'Guardrails and "I don\'t know" handling',
                    'Live in 2–4 weeks · 30 days support',
                ],
                buttonText: 'Start with a Pilot',
            },
            {
                name: 'Production RAG System',
                tagline: 'A knowledge layer your team relies on',
                priceLabel: 'Starting at',
                price: '₹1,49,999',
                priceIN: '₹1,49,999',
                period: '/project',
                highlighted: true,
                features: [
                    'Multiple sources with connectors and re-indexing',
                    'Permission-aware retrieval and SSO',
                    'Hybrid search, reranking and agentic routing',
                    'Accuracy, cost and feedback dashboards',
                    'Live in 6–10 weeks · 90 days support',
                ],
                buttonText: 'Scope My RAG System',
            },
            {
                name: 'Enterprise Knowledge AI',
                tagline: 'Company-wide, on your infrastructure',
                priceLabel: 'Custom scope',
                price: 'Custom',
                priceIN: 'Custom',
                features: [
                    'Large or multilingual document estates',
                    'Self-hosted embeddings and models',
                    'Private cloud or on-premise deployment',
                    'Audit logs and security review',
                    'SLAs and a dedicated senior team',
                ],
                buttonText: 'Talk to an Architect',
            },
        ],
        assurances: [
            'Free 30-minute feasibility review',
            'NDA before we see a single document',
            'Milestone billing, GST invoice, INR payments',
            '100% code & IP ownership',
        ],
    },
    whyUs: {
        heading: 'Why Teams Choose Brynex as Their RAG Development Company',
        items: [
            {
                title: 'Retrieval first, prompts second',
                description:
                    'We measure whether the right passage is found before tuning how the answer is written. That is where most accuracy comes from.',
            },
            {
                title: 'Vector search we have shipped',
                description:
                    'For RegorTalent we built candidate matching on embeddings in a vector store, ranking on meaning rather than keywords, with every ranking explainable.',
            },
            {
                title: 'Provenance as a habit',
                description:
                    'In healthcare AI work, our drafting agents document only what the source contains and leave gaps visibly empty. We bring the same rule to RAG.',
            },
            {
                title: 'Honest about fit',
                description:
                    'If your data is tabular or tiny, we will say RAG is the wrong tool and suggest the cheaper option.',
            },
            {
                title: 'Senior engineers only',
                description:
                    'A team of 5+ engineers with 4+ years average experience, who scope, build and support your system themselves.',
            },
        ],
    },
    comparison: {
        heading: 'Brynex vs a Typical RAG Vendor',
        rows: [
            { typical: 'Upload PDFs, split every 1,000 characters', ours: 'Structure-aware parsing and chunking with metadata' },
            { typical: 'Vector search only', ours: 'Hybrid keyword and vector search with reranking' },
            { typical: 'Everyone sees everything', ours: 'Permission filters applied at retrieval time' },
            { typical: 'Answers with no sources', ours: 'Citations to the exact passage, or a refusal' },
            { typical: 'Accuracy judged by "looks right"', ours: 'Golden-set scores for retrieval and answers' },
            { typical: 'Index built once and left to rot', ours: 'Scheduled re-indexing and freshness tracking' },
        ],
    },
    techStack: [
        { name: 'LlamaIndex', icon: 'LI' },
        { name: 'LangChain', icon: 'LC' },
        { name: 'LangGraph', icon: 'LG' },
        { name: 'OpenAI', icon: 'GPT' },
        { name: 'Anthropic Claude', icon: 'Cld' },
        { name: 'Google Gemini', icon: 'Gem' },
        { name: 'Cohere Rerank', icon: 'Coh' },
        { name: 'Hugging Face', icon: 'HF' },
        { name: 'pgvector', icon: 'pgv' },
        { name: 'Qdrant', icon: 'Qd' },
        { name: 'Pinecone', icon: 'PC' },
        { name: 'Weaviate', icon: 'Wv' },
        { name: 'Elasticsearch', icon: 'ES' },
        { name: 'Unstructured', icon: 'Uns' },
        { name: 'Ragas', icon: 'Rgs' },
        { name: 'LangSmith', icon: 'LS' },
        { name: 'Python', icon: 'Py' },
        { name: 'FastAPI', icon: 'API' },
    ],
    faqs: [
        {
            question: 'How much does RAG development cost in India?',
            answer:
                'A RAG pilot over one knowledge source, with a chat or search interface, citations and an accuracy report, starts at ₹49,999 and takes 2–4 weeks. A production system with several sources, permissions and dashboards starts at ₹1,49,999 and takes 6–10 weeks. Enterprise estates are quoted after scoping. GST is extra; embedding, model and hosting usage is billed at cost.',
        },
        {
            question: 'How long does it take to build a RAG chatbot on company documents?',
            answer:
                'A pilot on one clean source, such as a help centre or a policy folder, goes live in 2–4 weeks. A production system across several sources with access control takes 6–10 weeks. Scanned documents, many duplicates or unclear ownership add data-preparation time, which we size in the free review before quoting.',
        },
        {
            question: 'What is the difference between RAG and fine-tuning?',
            answer:
                'RAG gives the model your facts at question time by retrieving relevant passages, so answers stay current and can cite sources. Fine-tuning changes the model itself, which suits a fixed format or tone but is poor at storing facts that change. For company knowledge, RAG is almost always the right start; fine-tuning is occasionally added later.',
        },
        {
            question: 'How accurate is a RAG system, and how do you measure it?',
            answer:
                'Accuracy depends on your documents, so we measure it rather than promise a number. Your team writes 50 to 200 real questions with known answers. We score retrieval (did the right passage come back?), faithfulness (did the answer stick to it?) and correctness. You see the scores before launch and after every change.',
        },
        {
            question: 'How do you stop a RAG chatbot from hallucinating?',
            answer:
                'The model is instructed to answer only from retrieved passages and to cite them. If the passages do not support an answer, it says so instead of guessing. We add output checks that compare claims against sources, and low-confidence answers can be routed to a person. The eval set then tells you how often errors still slip through.',
        },
        {
            question: 'Which documents and tools can a RAG system connect to?',
            answer:
                'PDFs, Word, Excel, PowerPoint, HTML, emails and scanned images, plus sources such as Google Drive, SharePoint, Confluence, Notion, Zendesk, Freshdesk and SQL databases. Each connector is scoped in the pilot. Numbers that live in databases are handled with approved, parameterised queries rather than text retrieval, so figures come straight from the source system.',
        },
        {
            question: 'Can the chatbot respect who is allowed to see which documents?',
            answer:
                'Yes. Every chunk carries the access rules of its source document, and retrieval filters by the signed-in user\'s permissions before anything reaches the model. A user can never get an answer drawn from a file they could not open themselves. We test this explicitly with users at different access levels before launch.',
        },
        {
            question: 'Is our data safe, and does the system support DPDP Act obligations?',
            answer:
                'We sign an NDA before seeing documents, can host the vector database and models in your cloud or an Indian region, and keep personal data out of logs. Major API providers do not train on API inputs by default. The design supports DPDP Act obligations: purpose limits, access control, audit logs and deletion that also removes a document\'s chunks from the index.',
        },
        {
            question: 'Which LLM and vector database do you use for RAG?',
            answer:
                'We choose by testing on your golden set. GPT, Claude and Gemini all perform well for answer generation, and open-source models work when data cannot leave your cloud. For storage, pgvector suits teams already on Postgres; Qdrant, Pinecone or Weaviate suit larger collections. Embedding models are tested on your documents, including Hindi text if you have it.',
        },
        {
            question: 'How do you keep answers up to date when documents change?',
            answer:
                'We set up incremental re-indexing: new or edited documents are parsed and embedded on a schedule or when they change, and deleted ones are removed from the index. Each chunk keeps its version and date, so superseded content is filtered out. The dashboard shows when each source was last synced.',
        },
        {
            question: 'What does a RAG system cost to run each month?',
            answer:
                'Run cost has three parts: embedding documents (mostly a one-time cost, plus updates), model calls per question, and hosting the vector database. We estimate all three in rupees during the pilot using your real document volume and expected questions, then reduce them with caching, smaller models for simple questions and tight context windows.',
        },
        {
            question: 'Who owns the RAG system and the index?',
            answer:
                'You do. Code, prompts, eval sets, the index and its configuration are yours, deployed in your accounts. We do not reuse your documents or questions for anyone else. If you switch vendors or bring the work in-house, you keep everything needed to run and extend it.',
        },
        {
            question: 'What support do you provide after a RAG system goes live?',
            answer:
                'Pilots include 30 days of support and production systems include 90 days. We review unanswered and down-voted questions, fix retrieval gaps, add new sources and re-run the eval set after every change. After that, a monthly support arrangement or a documented handover to your team are both options.',
        },
    ],
    customCta: {
        title: 'Want Answers From Your Own Documents?',
        subtitle:
            'Book a free 30-minute feasibility review. Bring a sample of your documents and five real questions; we will tell you how well RAG will work on them.',
        buttonText: 'Get a free estimate',
        bullets: [
            'An honest read on whether RAG fits your data',
            'The data-preparation work your documents need',
            'A fixed pilot quote from ₹49,999',
        ],
    },
    relatedLinks: [
        { label: 'Estimate your project cost', href: '/tools/software-cost-estimator', description: 'An indicative range in two minutes, with every assumption shown.' },
        { label: 'RAG pipeline guide for business knowledge', href: '/blog/rag-pipeline-business-knowledge-guide', description: 'How a RAG pipeline works, step by step, in plain language.' },
        { label: 'AI chatbot development', href: '/services/ai-chatbot-development', description: 'Put your RAG system behind a website or WhatsApp chatbot.' },
        { label: 'Generative AI development', href: '/services/generative-ai-development', description: 'Extraction, drafting and copilots built on the same foundations.' },
        { label: 'AI agent development', href: '/services/ai-agents-automation', description: 'When answers need to turn into actions in your systems.' },
        { label: 'RegorTalent case study', href: '/case-studies/regortalent-ai-recruitment-platform', description: 'Embedding-based matching in production, with explainable rankings.' },
        { label: 'Guardrails and evals in production', href: '/blog/ai-agent-guardrails-evals-production', description: 'How we test AI answers before and after launch.' },
    ],
};

export default service;
