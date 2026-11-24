import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: 'how-we-built-multi-tenant-hms-indian-clinics',
    title: 'How We Built a Multi-Tenant Hospital Management System for Indian Clinics',
    seoTitle: 'Multi-Tenant Hospital Management System: How We Built It',
    excerpt: 'Clinizy Care, our multi-tenant hospital management system, runs every clinic on one shared MongoDB database. Each document carries a tenantId and a Mongoose plugin injects that filter into every read, write, count and aggregation, failing closed when no tenant is in context.',
    author: 'Abhi Pandey',
    date: 'Sep 30, 2026',
    readTime: '13 min read',
    category: 'Engineering',
    seoDescription: 'How we built Clinizy Care\'s multi-tenant HMS for Indian clinics: shared MongoDB, a Mongoose tenant guard, 23 isolation tests and what broke on the way.',
    relatedServices: ['saas-development', 'healthcare-software-development'],
    techTags: ['Multi-tenancy', 'MongoDB', 'Mongoose', 'Node.js', 'AsyncLocalStorage', 'AWS', 'DPDP Act'],
    publishedAt: '2026-09-30T09:30:00.000Z',
    updatedAt: '2026-11-24T06:30:00.000Z',
    status: 'published',
    content: `<p>Clinizy Care, the multi-tenant hospital management system we build and run for Indian clinics, keeps every clinic in one shared MongoDB database. Each tenant-owned document carries a <code>tenantId</code>, every request runs inside its clinic's tenant context, and a Mongoose plugin adds the tenant filter to every read, write, count and aggregation. With no tenant in context, it fails closed. Here is why we chose that model, how the guard works, how we test it and what broke.</p>

<h2>Key takeaways</h2>
<ul>
<li><strong>Match the tenancy model to the price point.</strong> With plans from ₹1,499/month + GST (per clinizy.in), a database per clinic would cost and operate out of proportion. Shared collections with a strict guard fit the economics.</li>
<li><strong>Make scoping the default.</strong> A schema factory scopes 70 of our 98 data models automatically. Cross-tenant work has to opt out with an explicit flag.</li>
<li><strong>Fail closed and cover every operation.</strong> Our first guard only scoped reads. Updates, deletes, counts, aggregations and bulk inserts all need their own hooks.</li>
<li><strong>Prove isolation against a real database.</strong> Mocks can't show that clinic A can't see clinic B. A 23-case suite on an in-memory MongoDB replica set can.</li>
<li><strong>Plan for what shared costs you:</strong> single-clinic restore, noisy neighbours and a shared blast radius. Decide your answer before a clinic asks.</li>
</ul>

<h2>Key terms</h2>
<p><strong>A tenant</strong> is one customer organisation in a shared software system, here a clinic, whose data must stay invisible to every other customer even though all of them run on the same application and database.</p>
<p><strong>Fail closed</strong> means a safety check that, when it lacks the information it needs, such as which tenant a request belongs to, blocks the operation instead of letting it run unfiltered.</p>
<p><strong>A noisy neighbour</strong> is a tenant whose heavy usage, such as a large import or report, consumes shared database or server resources and slows the system for other tenants on the same infrastructure.</p>
<p><strong>The oplog</strong> is MongoDB's operations log, a record of every write on a replica set that secondary nodes use to stay in sync. On a shared cluster it contains every tenant's changes.</p>

<h2>What does multi-tenancy mean for a hospital management system?</h2>
<p>Every clinic is a tenant. It runs on the same application and infrastructure as every other clinic, but it must only ever see its own patients, visits, bills and prescriptions. That boundary has a lot of surface to hold.</p>
<p><a href="https://clinizy.in/features">The 11 modules of Clinizy Care</a> (OPD queue, GST billing, pharmacy and inventory, IPD and beds, digital prescriptions, lab, appointments, patient records, reports, AI clinical documentation in early access, and WhatsApp) all read and write one shared patient record. Reception, the doctor, the pharmacy, the lab and the ward work on the same data, inside the same tenant line.</p>
<p>The customers shaped the architecture as much as the data did. Clinizy Care serves solo doctors, polyclinics, nursing homes and hospitals up to about 50 beds. It runs in the browser with nothing to install, in English, Hindi and Hinglish. Many small tenants, a low price and zero installation decided the tenancy model. The product side is on the <a href="/products/clinizy-care">Clinizy Care product page</a>; this post stays on the data layer.</p>

<h2>Database per tenant vs shared database: which did we choose and why?</h2>
<p>Shared collections. At our price point, isolation has to come from code and tests rather than infrastructure. AWS's guide to <a href="https://builder.aws.com/content/39R5wiQL0HWOdSmRrLppJ1Sb9kC/multi-tenant-saas-database-design-patterns-on-aws">multi-tenant SaaS database design patterns</a> names three: <strong>silo</strong> (dedicated resources per tenant), <strong>bridge</strong> (shared server, separate structures) and <strong>pool</strong> (shared everything, separated by a tenant key). Here is how they map to MongoDB and why we landed where we did.</p>
<table>
<thead>
<tr><th>Pattern</th><th>MongoDB equivalent</th><th>Isolation</th><th>Cost and ops per tenant</th><th>When we'd pick it</th><th>Why not for small clinics</th></tr>
</thead>
<tbody>
<tr><td>Silo</td><td>A database (or cluster) per tenant</td><td>Strongest, at the infrastructure level</td><td>Highest: provisioning, migrations, indexes and monitoring per database</td><td>A few hundred large tenants, or a contract that demands physical separation</td><td>Every signup becomes a provisioning job; costs swamp a low monthly fee</td></tr>
<tr><td>Bridge</td><td>A collection set per tenant</td><td>Medium: naming and access rules</td><td>High: collections and indexes multiply with every tenant</td><td>Rarely; MongoDB's own guidance steers away from it</td><td>The data-file count grows with every clinic</td></tr>
<tr><td>Pool</td><td>Shared collections with a <code>tenantId</code> on every document</td><td>Logical, enforced by the application</td><td>Lowest: a new tenant is new data, not new infrastructure</td><td>Many small tenants at a low price</td><td>Our choice, provided the guard is strict and tested</td></tr>
</tbody>
</table>
<p>MongoDB's <a href="https://www.mongodb.com/docs/atlas/build-multi-tenant-arch/">multi-tenant architecture guidance</a> supports this split. It recommends a database per tenant for "a small and stable number (up to a few hundred)" of tenants, advises keeping data files (collections plus indexes) under about 1,000 per node, and says shared collections need a <code>tenantId</code> filter on every query. That last line is the whole risk of the pool model in one sentence.</p>
<p>Database-per-tenant is not impossible at scale. Microsoft's <a href="https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns">SaaS tenancy patterns guide</a> says Azure SQL can manage well over 100,000 databases. The question for us was economics and operations, not feasibility. A clinic on a plan from ₹1,499/month + GST (per clinizy.in) can't carry its own database's share of migrations, monitoring and index builds.</p>

<h2>How does each request know which clinic it belongs to?</h2>
<p>Through a tenant context that the auth middleware sets once and every layer below reads implicitly. The middleware verifies the signed JWT (RS256), then validates its payload, including the tenant id, with a Zod schema from a shared package that both the API and the web app import. That package also holds the role-permission matrix. Only then does it call <code>runWithTenant(tid, next)</code>, which runs the rest of the request inside Node's <code>AsyncLocalStorage</code>.</p>
<p>The <a href="https://nodejs.org/api/async_context.html">Node.js documentation</a> describes AsyncLocalStorage as a way of storing data throughout the lifetime of a web request. A service six calls deep, or a Mongoose hook, can ask which tenant it is serving without a <code>tenantId</code> argument threaded through every function. A parameter nobody has to pass is one nobody can forget.</p>
<h3>Public routes resolve the tenant differently</h3>
<p>Public appointment booking resolves the tenant from the clinic's slug. The OPD screen in the waiting room resolves it from a display token. The data layer's rule never changes: no resolved tenant, no tenant data.</p>
<h3>Multi-branch clinics are linked tenants</h3>
<p>A clinic with three branches is three linked tenants. Staff get linked-clinic sign-in and a clinic switcher, but each request carries exactly one tenant. The guard never reasons about hierarchies. Onboarding stays cheap for the same reason: a new clinic is a tenant record and its defaults, with no database, schema or index to provision.</p>

[CTA]

<h2>How does the Mongoose tenant guard work?</h2>
<p>Every tenant-owned model is built with a schema factory, <code>createTenantScopedSchema</code>, which applies a base plugin. 70 of our 98 models go through it. The other 28 are deliberately platform-wide: tenants, plans, configuration and similar. For a new tenant-owned model, being scoped is the path of least resistance.</p>
<p>Mongoose registers <a href="https://mongoosejs.com/docs/middleware.html">middleware</a> per operation across document, model, aggregate and query hooks, so a complete guard needs hooks for all of them:</p>
<table>
<thead>
<tr><th>Operation family</th><th>What the guard does</th></tr>
</thead>
<tbody>
<tr><td>find, findOne and the findOneAnd* variants</td><td>Adds the tenant filter before the query runs</td></tr>
<tr><td>update, delete and replace operations</td><td>Scopes the write to the current tenant</td></tr>
<tr><td>count, countDocuments, distinct</td><td>Scopes the count or the distinct values</td></tr>
<tr><td>aggregate</td><td>Prepends a <code>$match</code> stage on <code>tenantId</code></td></tr>
<tr><td>insertMany</td><td>Throws if no tenant is available</td></tr>
<tr><td>save</td><td>Applies the tenant scope to document saves</td></tr>
</tbody>
</table>
<p>With the tenant <code>$match</code> first in every pipeline, later aggregation stages only ever see one clinic's documents. The plugin also sets a default <code>maxTimeMS</code> of 30 seconds on queries, so MongoDB terminates any runaway operation. That is a cheap ceiling in a database every clinic shares.</p>
<h3>Failing closed</h3>
<p>What matters most is what happens when there is no tenant. This is the heart of the filter injection, simplified from the real code:</p>
<pre><code>// Simplified from the Clinizy Care tenant plugin
const injectTenantFilter = (query) =&gt; {
  if (query.getFilter().tenantId) return;
  const tenantId = resolveScopeTenantId(query);
  query.where(tenantId ? { tenantId } : { tenantId: { $exists: false } });
};</code></pre>
<p>With a tenant in context, the query is scoped to it. Without one (a missing context, a background job, a plain bug), the filter only matches documents that have no <code>tenantId</code> at all. Tenant-owned documents always have one, so the query returns nothing instead of everything. An empty result is a bug report; a full result is a data leak.</p>
<p>Cross-tenant work is still possible, but never accidental. Scheduled jobs and the platform admin console opt out with an explicit flag, so every unscoped query shows up in code review as a deliberate choice.</p>

<h2>How do you test tenant isolation?</h2>
<p>With two lanes: a structural check that fails the build, and an integration suite that runs against a real database. Mocked-model unit tests can't prove isolation, because a mock returns whatever you tell it to. It can't show whether the filter that reaches MongoDB excludes another clinic's documents.</p>
<p><strong>The structural lane.</strong> A unit test fails the build if any tenant-scoped model lacks an index whose first key is <code>tenantId</code>. The first key is the point: per the <a href="https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/">MongoDB manual on compound indexes</a>, an index supports queries on its prefix. Every scoped query filters on <code>tenantId</code>, so tenant-first indexes keep the guard's filter fast as data grows.</p>
<p><strong>The real-database lane.</strong> A 23-case integration suite runs against an in-memory MongoDB replica set. It proves that tenant A can't read, update, delete, count or aggregate tenant B's data, that queries fail closed with no tenant, and that transaction rollback behaves. It has to be a replica set because MongoDB only supports multi-document transactions on replica sets and sharded clusters. Both lanes sit inside thousands of automated tests across the API (Jest) and the web app (Vitest), with coverage gates in CI.</p>

<h2>How do you restore or export one clinic's data from a shared database?</h2>
<p>Not with a database restore. Microsoft's tenancy guide flags single-tenant point-in-time restore as one of the hard parts of a shared database: rolling the database back rolls back every tenant in it.</p>
<p>What Clinizy Care offers today is export and deletion at the clinic level. An owner can export all of the clinic's data to spreadsheets. Deleting an account is an immediate soft delete, purged after 30 days, which keeps records that must be retained, such as GST invoices and the audit log. The 30-day window covers the most common real request: "we closed the account by mistake".</p>
<p>Restoring one clinic to an earlier point in time is not a self-serve feature. The workable route in a pooled design is to restore a backup into a separate environment and copy that tenant's documents back by <code>tenantId</code>. The tenant key on every document is what makes that extraction possible at all. If you build a pooled system, decide and document this answer before a customer asks for it.</p>

<h2>What about noisy neighbours and the shared oplog?</h2>
<p>A busy clinic shouldn't slow down a quiet one, and in a shared database it can. Our defences are simple. The 30-second <code>maxTimeMS</code> caps runaway queries. Side effects (WhatsApp, SMS, email, PDFs and reports) go onto AWS SQS queues, each with a dead-letter queue, drained by a separate worker, so a clinic's bulk recall campaign never sits on the request path. WhatsApp sends also pass per-plan quotas that are reserved atomically before sending, covered in <a href="/blog/whatsapp-business-api-clinic-scale">running the WhatsApp Business API at clinic scale</a>.</p>
<p>The oplog is the subtler shared resource. MongoDB's guidance notes that tenants on a shared cluster share the operations log, so anything with oplog access sees every tenant's changes. The answer is defence in depth around the cluster: tightly held database credentials, encryption in transit, role-based access in the application and an audit trail of every change.</p>
<p>When would a clinic group need its own cluster? When a hospital chain's contract requires physical separation, or its volume would dominate shared resources. Then a hybrid is the honest answer: the same code, one tenant moved to dedicated infrastructure. A clean <code>tenantId</code> on every document keeps that move possible.</p>

<h2>How does a shared-database HMS fit India's DPDP rules?</h2>
<p>In most clinic software, the clinic is the Data Fiduciary for patient data and the software vendor is its Data Processor. <a href="https://clinizy.in/privacy">Clinizy Care's privacy policy</a> sets out that split. The fiduciary stays responsible for processing done on its behalf, so the vendor's job is to ship the controls and make evidence easy to produce. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP Act guide for health-tech builders</a> maps each obligation to a control.</p>
<p>Three of those controls come straight from the tenancy design. All data sits on AWS in the Mumbai region (ap-south-1). The tenant guard makes "whose data was affected?" a query, not a forensic project. And the append-only audit trail records every create, update and delete through a field allowlist, so patient health data stays out of the log itself. The same rule applies to observability: tag logs and metrics with the tenant, never with patient fields.</p>
<p>For wider context, India's public health stack is growing fast. A <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202676912801.pdf">PIB backgrounder on the Ayushman Bharat Digital Mission</a> reports over 104 crore health records linked to over 93 crore ABHA accounts (as of 18 June 2026). Clinizy Care is not ABDM-integrated: ABHA linking is in sandbox, with certification in progress, so nothing in the tenant model depends on it today.</p>

<h2>What broke along the way?</h2>
<h3>The first guard only covered reads</h3>
<p>The first version of the plugin scoped find queries and nothing else. An internal audit flagged that updates and deletes weren't covered. Because Mongoose registers middleware per operation, "the plugin handles tenancy" quietly meant "the plugin handles reads". We extended the guard to writes, then to count, distinct and insertMany. Lesson: list every operation your ODM exposes and decide what the guard does with each.</p>
<h3>A setting silently removed a filter</h3>
<p>A background job was meant to process active tenants only. Its filter used a field that wasn't in the schema, and Mongoose's <code>strictQuery</code> setting stripped it without complaint. The filter became empty, and the job walked every tenant ever created. The tenant guard couldn't catch it, because a job that iterates over tenants is cross-tenant by definition. Lesson: test the query that actually reaches the database, not the one you wrote.</p>
<h3>One crashed job is every clinic's outage</h3>
<p>Since Node.js 15, an unhandled promise rejection crashes the process by default. One inside a scheduled job could take down the API. In a single-tenant app, that is one customer's bad afternoon; in a multi-tenant system, it is every clinic at once. Every scheduled job now runs inside a guard, with a MongoDB-based lock so only one instance runs it.</p>
<h3>Midnight in Mumbai isn't midnight in UTC</h3>
<p>Our day and financial-year buckets first used UTC. India is UTC+5:30, so a bill raised at 1 a.m. IST on 1 April was still 31 March in UTC and landed in the previous financial year. Business dates are now computed explicitly in IST. More billing edge cases are in our <a href="/blog/gst-billing-engine-lessons-clinics">GST billing engine lessons</a>.</p>

<h2>The honest takeaway</h2>
<p>Shared-collection multi-tenancy moves isolation out of infrastructure and into code, so the code has to be treated like infrastructure. For us that meant a scoped-by-default schema factory, a guard that covers every operation and fails closed, tenant-first indexes enforced by a test, and an integration suite against a real database. The failures were ordinary ones, and each left a rule we now design around. It is the same approach our <a href="/services/saas-development">SaaS development</a> team brings to client platforms.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Is a shared database safe for patient data?</h3>
<p>Yes, if isolation is enforced and proven rather than assumed. A shared database is only as safe as the guard that scopes every query, so that guard must cover every operation, fail closed when no tenant is present and be tested against a real database. Add encryption in transit, role-based access, an audit trail and India hosting, and a pooled design can protect patient data well at a clinic-friendly price.</p>
<h3>Database per tenant vs shared database: which is cheaper?</h3>
<p>A shared database is cheaper per tenant, often by a wide margin. With database-per-tenant, every signup is a provisioning job and every migration, index build and monitor runs once per tenant. MongoDB suggests that model for up to a few hundred tenants. For thousands of small clinics, shared collections with a <code>tenantId</code> keep costs flat, but you pay in engineering discipline instead.</p>
<h3>How do you test tenant isolation?</h3>
<p>Run integration tests against a real database, not mocks. Create two tenants, then prove tenant A cannot read, update, delete, count or aggregate tenant B's data, and that queries with no tenant context return nothing. Add a structural test that fails the build if a tenant-scoped model lacks a tenant-first index. Our suite has 23 such cases on an in-memory MongoDB replica set.</p>
<h3>Can a clinic chain run multiple branches in one account?</h3>
<p>Yes. In Clinizy Care, each branch is its own tenant, linked to the others. Staff with access to several branches sign in once and use a clinic switcher, but each request carries one tenant at a time. That keeps branch data separate by default, keeps the tenant guard simple, and means a branch can later be separated or reported on without untangling shared records.</p>
<h3>Can one large tenant be moved to its own database later?</h3>
<p>Yes, if every tenant-owned document carries a clean tenant key from day one. Moving a tenant then means copying its documents by <code>tenantId</code> into dedicated infrastructure and pointing that tenant's connections there, while the application code stays the same. This hybrid route suits a hospital group whose contract or volume justifies physical separation. Retrofitting a tenant key later is far harder.</p>
<h3>Is Clinizy Care integrated with ABDM?</h3>
<p>No. ABHA linking in Clinizy Care is in sandbox with certification in progress, and it is not live for clinics. ABDM is important context for Indian health software, with over 93 crore ABHA accounts reported by the government, but the tenant architecture described here does not depend on it. We will only describe ABDM support as live once certification is complete.</p>

<h2>Building a multi-tenant health platform?</h2>
<p>The team that built and runs Clinizy Care designs the same scoped-by-default, fail-closed tenant model for clients. See our <a href="/services/healthcare-software-development">healthcare software development</a> service for clinical products, <a href="/services/saas-development">SaaS development</a> for the platform build, and the <a href="/case-studies/clinizy-care">Clinizy Care case study</a> for the wider picture. If you are weighing databases, our guide to <a href="/blog/choose-right-tech-stack-saas">choosing a SaaS tech stack</a> covers the trade-offs, and <a href="/services/healthcare-software-development">our healthcare engineering team</a> can review your tenancy design.</p>`,
};

export default post;
