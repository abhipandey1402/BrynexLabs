import type { BlogPost } from '../blog';

const post: BlogPost = {
    slug: 'how-we-built-multi-tenant-hms-indian-clinics',
    title: 'Building a Multi-Tenant Hospital Management System for Indian Clinics: Lessons From Clinizy Care',
    seoTitle: 'Multi-Tenant Hospital Management System: How We Built It',
    excerpt: 'Clinizy Care, our multi-tenant hospital management system, runs every clinic on one shared MongoDB database. Each document carries a tenantId and a Mongoose plugin injects that filter into every read, write, count and aggregation, failing closed when no tenant is in context.',
    author: 'Abhi Pandey',
    date: 'Sep 30, 2026',
    readTime: '14 min read',
    category: 'Engineering',
    seoDescription: 'How we built Clinizy Care\'s multi-tenant hospital management system: shared MongoDB, a fail-closed Mongoose tenant guard, isolation tests and what broke.',
    primaryKeyword: 'multi-tenant hospital management system',
    keywords: ['multi-tenant SaaS architecture healthcare', 'database per tenant vs shared database', 'MongoDB multi-tenancy tenantId', 'how to test tenant isolation', 'hospital management software for clinics India'],
    relatedServices: ['saas-development', 'healthcare-software-development'],
    techTags: ['Multi-tenancy', 'MongoDB', 'Mongoose', 'Node.js', 'AsyncLocalStorage', 'AWS', 'DPDP Act'],
    publishedAt: '2026-09-30T09:30:00.000Z',
    updatedAt: '2026-11-24T06:30:00.000Z',
    status: 'published',
    content: `<p>Clinizy Care, the multi-tenant hospital management system we build and run for Indian clinics, keeps every clinic in one shared MongoDB database. Every tenant-owned document carries a <code>tenantId</code>. A Mongoose plugin adds the tenant filter to every read, write, count and aggregation, and with no tenant in context it fails closed. Here is why we chose that model, how the guard works, how we test it and what broke.</p>

<h2>Key takeaways</h2>
<ul>
<li><strong>Match the tenancy model to the price point.</strong> With plans from ₹1,499/month + GST, a database per clinic would cost and operate out of proportion. Shared collections with a strict guard fit the economics.</li>
<li><strong>Make scoping the default.</strong> A schema factory scopes 138 of our 171 data models automatically. Cross-tenant work has to opt out with an explicit flag.</li>
<li><strong>Fail closed and cover every operation.</strong> Our first guard only scoped reads. Updates, deletes, counts, aggregations and bulk inserts all need their own hooks.</li>
<li><strong>Prove isolation against a real database.</strong> Mocks can't show that clinic A can't see clinic B. An integration suite on an in-memory MongoDB replica set can.</li>
<li><strong>Plan for what shared costs you:</strong> single-clinic restore, noisy neighbours and a shared blast radius. Decide your answer before a clinic asks.</li>
</ul>

<h2>Key terms</h2>
<p><strong>A tenant</strong> is one customer organisation in a shared software system, here a clinic. Its data must stay invisible to every other customer, even though all of them run on the same application and database.</p>
<p><strong>Fail closed</strong> means a safety check that blocks the operation when it lacks the information it needs, such as which tenant a request belongs to, instead of letting it run unfiltered.</p>
<p><strong>A noisy neighbour</strong> is a tenant whose heavy usage, such as a large import or report, eats shared database or server capacity and slows the system for other tenants.</p>
<p><strong>The oplog</strong> is MongoDB's operations log, a record of every write on a replica set that secondary nodes use to stay in sync. On a shared cluster it contains every tenant's changes.</p>

<h2>What is a multi-tenant hospital management system?</h2>
<p>Every clinic is a tenant. It runs on the same application and infrastructure as every other clinic, but it must only ever see its own patients, visits, bills and prescriptions. That boundary has a lot of surface to hold.</p>
<p><a href="https://clinizy.in/features">The 11 modules of Clinizy Care</a> all read and write one shared patient record. They cover the OPD queue, GST billing, pharmacy, IPD and beds, prescriptions, lab, appointments, patient records, reports, SayRx voice prescriptions, and WhatsApp. Reception, the doctor, the pharmacy, the lab and the ward work on the same data, inside the same tenant line.</p>
<p>The customers shaped the architecture as much as the data did. Clinizy Care serves solo doctors, polyclinics, nursing homes and hospitals up to about 50 beds. It runs in the browser with nothing to install, in English, Hindi and Hinglish. Many small tenants, a low price and zero installation decided the tenancy model.</p>
<figure><img src="/blog-assets/how-we-built-multi-tenant-hms-indian-clinics/multi-tenant-hms-architecture.svg" alt="Architecture of a multi-tenant hospital management system: tenant context per request, a Mongoose tenant guard and one shared MongoDB" width="1200" height="740"><figcaption>How a request in Clinizy Care stays inside one clinic: auth, tenant context, modules, the fail-closed tenant guard, shared MongoDB and the side-effect queues. Source: Clinizy Care codebase, November 2026.</figcaption></figure>

<h2>Database per tenant vs shared database: which did we choose and why?</h2>
<p>Shared collections. At our price point, isolation has to come from code and tests rather than infrastructure. AWS's guide to <a href="https://builder.aws.com/content/39R5wiQL0HWOdSmRrLppJ1Sb9kC/multi-tenant-saas-database-design-patterns-on-aws">multi-tenant SaaS database design patterns</a> names three: <strong>silo</strong> (dedicated resources per tenant), <strong>bridge</strong> (shared server, separate structures) and <strong>pool</strong> (shared everything, split by a tenant key). Here is how they map to MongoDB.</p>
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
<p>MongoDB's <a href="https://www.mongodb.com/docs/atlas/build-multi-tenant-arch/">multi-tenant architecture guidance</a> supports this split. It suggests a database per tenant for "a small and stable number (up to a few hundred)" of tenants. It advises keeping data files (collections plus indexes) under about 1,000 per node. And it says shared collections need a <code>tenantId</code> filter on every query, which is the whole risk of the pool model in one line.</p>
<p>Database-per-tenant is not impossible at scale. Microsoft's <a href="https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns">SaaS tenancy patterns guide</a> says Azure SQL can manage well over 100,000 databases. The question for us was economics and operations, not feasibility. A clinic on a plan from ₹1,499/month + GST, per <a href="https://clinizy.in/pricing">Clinizy Care's pricing page</a>, can't carry its own database's share of migrations, monitoring and index builds.</p>

<h2>How does each request know which clinic it belongs to?</h2>
<p>Through a tenant context that the auth middleware sets once and every layer below reads. The middleware verifies the signed JWT (RS256), then validates its payload, including the tenant id, with a Zod schema. That schema lives in a shared package that both the API and the web app import, along with the role-permission catalogue. Only then does it call <code>runWithTenant(tid, next)</code>, which runs the rest of the request inside Node's <code>AsyncLocalStorage</code>.</p>
<p>The <a href="https://nodejs.org/api/async_context.html">Node.js documentation</a> describes AsyncLocalStorage as a way of storing data throughout the lifetime of a web request. A service six calls deep, or a Mongoose hook, can ask which tenant it is serving without a <code>tenantId</code> argument threaded through every function. A parameter nobody has to pass is one nobody can forget.</p>
<h3>Public routes resolve the tenant differently</h3>
<p>Public appointment booking resolves the tenant from the clinic's slug. The OPD screen in the waiting room resolves it from a display token. The data layer's rule never changes: no resolved tenant, no tenant data.</p>
<h3>Multi-branch clinics are linked tenants</h3>
<p>A clinic with three branches is three linked tenants. Staff get linked-clinic sign-in and a clinic switcher, but each request carries exactly one tenant, so the guard never reasons about hierarchies. Onboarding stays cheap for the same reason: a new clinic is a tenant record and its defaults, with no database, schema or index to provision.</p>

[CTA]

<h2>How does the Mongoose tenant guard work?</h2>
<p>Every tenant-owned model is built with a schema factory, <code>createTenantScopedSchema</code>, which applies a base plugin. As of November 2026, 138 of our 171 data models go through it. Most of the other 33 are deliberately platform-wide: tenants, medicine and lab-test masters, rate-limit buckets, cron locks and similar. For a new tenant-owned model, being scoped is the path of least resistance.</p>
<p>Mongoose registers <a href="https://mongoosejs.com/docs/middleware.html">middleware</a> per operation across document, model, aggregate and query hooks. A complete guard needs hooks for all of them.</p>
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
<tr><td>save</td><td>Fails closed when no tenant is supplied</td></tr>
</tbody>
</table>
<p>With the tenant <code>$match</code> first in every pipeline, later aggregation stages only ever see one clinic's documents. The base plugin also sets a default <code>maxTimeMS</code> of 30 seconds on reads, so MongoDB stops any runaway query. That is a cheap ceiling in a database every clinic shares.</p>
<h3>Failing closed</h3>
<p>What matters most is what happens when there is no tenant. Here is the heart of the filter injection, simplified from the real code.</p>
<pre><code>// Simplified from the Clinizy Care tenant plugin
const injectTenantFilter = (query) =&gt; {
  if (query.getFilter().tenantId) return;
  const tenantId = resolveScopeTenantId(query);
  query.where(tenantId ? { tenantId } : { tenantId: { $exists: false } });
};</code></pre>
<p>With a tenant in context, the query is scoped to it. Without one (a missing context, a background job, a plain bug), the filter only matches documents that have no <code>tenantId</code> at all. Tenant-owned documents always have one, so the query returns nothing instead of everything. An empty result is a bug report; a full result is a data leak.</p>
<p>Cross-tenant work is still possible, but never accidental. Scheduled jobs and the platform admin console opt out with an explicit flag, so every unscoped query shows up in code review as a deliberate choice.</p>

<h2>How do you test tenant isolation?</h2>
<p>With two lanes: a structural check that fails the build, and integration tests against a real database. Mocked-model unit tests can't prove isolation, because a mock returns whatever you tell it to. It can't show whether the filter that reaches MongoDB excludes another clinic's documents.</p>
<p><strong>The structural lane.</strong> A unit test fails the build if any tenant-scoped model lacks an index whose first key is <code>tenantId</code>. The first key is the point: the <a href="https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/">MongoDB manual on compound indexes</a> says an index supports queries on its prefix. Every scoped query filters on <code>tenantId</code>, so tenant-first indexes keep the guard's filter fast as data grows.</p>
<p><strong>The real-database lane.</strong> A 20-case integration suite runs against an in-memory MongoDB replica set. It proves that tenant A's reads, updateMany, deleteMany and aggregations never touch tenant B's rows. It also proves that queries and saves fail closed with no tenant, that a failed transaction rolls back every write, and that rate-limit counters stay atomic under concurrency. It has to be a replica set because MongoDB only supports multi-document transactions on replica sets and sharded clusters.</p>
<p>Both lanes sit inside thousands of automated tests across the API (Jest) and the web app (Vitest), with coverage gates in CI.</p>

<h2>How do you restore or export one clinic's data from a shared database?</h2>
<p>Not with a database restore. Microsoft's tenancy guide flags single-tenant point-in-time restore as one of the hard parts of a shared database: rolling the database back rolls back every tenant in it.</p>
<p>What Clinizy Care offers today is export and deletion at the clinic level. An owner can export all of the clinic's data to spreadsheets. Deleting an account is an immediate soft delete, purged after 30 days, which keeps records that must be retained, such as GST invoices and the audit log. The 30-day window covers the most common real request: "we closed the account by mistake".</p>
<p>Restoring one clinic to an earlier point in time is not a self-serve feature. The workable route in a pooled design is to restore a backup into a separate environment and copy that tenant's documents back by <code>tenantId</code>. The tenant key on every document is what makes that extraction possible. If you build a pooled system, decide and document this answer before a customer asks for it.</p>

<h2>What about noisy neighbours and the shared oplog?</h2>
<p>A busy clinic shouldn't slow down a quiet one, and in a shared database it can. Our defences are simple. The 30-second <code>maxTimeMS</code> caps runaway reads. Side effects (WhatsApp, SMS, email, PDFs and reports) go onto AWS SQS queues, each with a dead-letter queue, drained by a separate worker. A clinic's bulk recall campaign never sits on the request path.</p>
<p>WhatsApp sends also pass per-plan quotas that are reserved atomically before sending, as covered in <a href="/blog/whatsapp-business-api-clinic-scale">running the WhatsApp Business API for clinics at scale</a>.</p>
<p>The oplog is the subtler shared resource. MongoDB's guidance notes that tenants on a shared cluster share the operations log, so anything with oplog access sees every tenant's changes. The answer is defence in depth: tightly held database credentials, encryption in transit, role-based access in the application and an audit trail of every change.</p>
<p>When would a clinic group need its own cluster? When a hospital chain's contract requires physical separation, or its volume would dominate shared resources. Then a hybrid is the honest answer: the same code, one tenant moved to dedicated infrastructure. A clean <code>tenantId</code> on every document keeps that move possible.</p>

<h2>How does a shared-database HMS fit India's DPDP rules?</h2>
<p>In most clinic software, the clinic is the Data Fiduciary for patient data and the software vendor is its Data Processor. <a href="https://clinizy.in/privacy">Clinizy Care's privacy policy</a> sets out that split. The fiduciary stays responsible for processing done on its behalf, so the vendor's job is to ship the controls and make evidence easy to produce. Our <a href="/blog/dpdp-act-health-tech-builders">DPDP Act guide for healthcare builders</a> maps each duty to a control.</p>
<p>Three of those controls come straight from the tenancy design. All data sits on AWS in the Mumbai region (ap-south-1). The tenant guard makes "whose data was affected?" a query, not a forensic project. And the append-only audit trail records every create, update and delete through a field allowlist, so patient health data stays out of the log itself. The same rule applies to observability: tag logs and metrics with the tenant, never with patient fields.</p>
<p>For wider context, India's public health stack is growing fast. A <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202676912801.pdf">PIB backgrounder on the Ayushman Bharat Digital Mission</a> reports over 104 crore health records linked to over 93 crore ABHA accounts (as of 18 June 2026). Clinizy Care is not ABDM-integrated: ABHA linking is built but not yet certified, so nothing in the tenant model depends on it today.</p>

<h2>What broke along the way?</h2>
<h3>The first guard only covered reads</h3>
<p>The first version of the plugin scoped find queries and nothing else. An internal audit flagged that updates and deletes weren't covered. Because Mongoose registers middleware per operation, "the plugin handles tenancy" quietly meant "the plugin handles reads". We extended the guard to writes, then to count, distinct and insertMany. Lesson: list every operation your ODM exposes and decide what the guard does with each.</p>
<h3>A setting silently removed a filter</h3>
<p>A background job was meant to process active tenants only. Its filter used a field that wasn't in the schema, and Mongoose's <code>strictQuery</code> setting stripped it without complaint. The filter became empty, and the job walked every tenant ever created. The tenant guard couldn't catch it, because a job that iterates over tenants is cross-tenant by definition. Lesson: test the query that actually reaches the database, not the one you wrote.</p>
<h3>One crashed job is every clinic's outage</h3>
<p>Since Node.js 15, an unhandled promise rejection crashes the process by default. One inside a scheduled job could take down the API. In a single-tenant app, that is one customer's bad afternoon; in a multi-tenant system, it is every clinic at once. Every scheduled job now runs inside a guard, with a MongoDB-based lock so only one instance runs it.</p>
<h3>Midnight in Mumbai isn't midnight in UTC</h3>
<p>Our day and financial-year buckets first used UTC. India is UTC+5:30, so a bill raised at 1 a.m. IST on 1 April was still 31 March in UTC and landed in the previous financial year. Business dates are now computed explicitly in IST, one of several rules in our GST billing engine.</p>

<h2>The honest takeaway</h2>
<p>Shared-collection multi-tenancy moves isolation out of infrastructure and into code, so the code has to be treated like infrastructure. For us that meant a scoped-by-default schema factory and a guard that covers every operation and fails closed. It also meant tenant-first indexes enforced by a test, and integration tests against a real database. The failures were ordinary, and each left a rule we now design around.</p>
<p>The team that built Clinizy Care designs the same tenant model for clients through <a href="/services/healthcare-software-development">healthcare software development</a> and <a href="/services/saas-development">SaaS development</a>. The <a href="/case-studies/clinizy-care">Clinizy Care case study</a> shows the wider product, and fixed-scope SaaS builds start from our <a href="/pricing">published price list</a>. If you are weighing a tenancy design now, <a href="/services/healthcare-software-development">our healthcare engineers</a> can review it.</p>

[CTA]

<h2>Frequently asked questions</h2>
<h3>Is a shared database safe for patient data?</h3>
<p>Yes, if isolation is enforced and proven rather than assumed. A shared database is only as safe as the guard that scopes every query. That guard must cover every operation, fail closed when no tenant is present and be tested against a real database. Add encryption in transit, role-based access, an audit trail and India hosting, and a pooled design can protect patient data well at a clinic-friendly price.</p>
<h3>Database per tenant vs shared database: which is cheaper?</h3>
<p>A shared database is cheaper per tenant, often by a wide margin. With database-per-tenant, every signup is a provisioning job, and every migration, index build and monitor runs once per tenant. MongoDB suggests that model for up to a few hundred tenants. For thousands of small clinics, shared collections with a <code>tenantId</code> keep costs flat, but you pay in engineering discipline instead.</p>
<h3>What is the best way to test tenant isolation in a SaaS app?</h3>
<p>Run integration tests against a real database, not mocks. Create two tenants, then prove tenant A cannot read, update, delete or aggregate tenant B's data, and that queries with no tenant context return nothing. Add a structural test that fails the build if a tenant-scoped model lacks a tenant-first index. Our suite runs 20 such cases on an in-memory MongoDB replica set.</p>
<h3>Can a clinic chain run multiple branches in one account?</h3>
<p>Yes. In Clinizy Care, each branch is its own tenant, linked to the others. Staff with access to several branches sign in once and use a clinic switcher, but each request carries one tenant at a time. That keeps branch data separate by default, keeps the tenant guard simple, and means a branch can later be separated or reported on without untangling shared records.</p>
<h3>Can one large tenant be moved to its own database later?</h3>
<p>Yes, if every tenant-owned document carries a clean tenant key from day one. Moving a tenant then means copying its documents by <code>tenantId</code> into dedicated infrastructure and pointing that tenant's connections there, while the code stays the same. This hybrid route suits a hospital group whose contract or volume justifies physical separation. Retrofitting a tenant key later is far harder.</p>
<h3>Is Clinizy Care integrated with ABDM?</h3>
<p>No. ABHA linking in Clinizy Care is built, but ABDM certification is pending, so it is not live for clinics. ABDM is important context for Indian health software, with over 93 crore ABHA accounts reported by the government. The tenant architecture described here does not depend on it, and we will only describe ABDM support as live once certification is complete.</p>

<h2>How we put this guide together</h2>
<p>This write-up comes from the Clinizy Care codebase as it stood in November 2026: the schema factory, the tenant plugin, the isolation tests and the incidents described above. Architecture patterns and limits come from the AWS, MongoDB, Microsoft, Node.js and Mongoose documents linked in each section, checked on 24 November 2026. Abhi Pandey, who leads engineering for Clinizy Care, wrote it. Editorial note: counts such as the 171 data models are a snapshot and will drift as the product grows. We update the post when the architecture changes; if you spot an error, contact us and we will correct it.</p>
<h3>Sources</h3>
<ul>
<li><a href="https://builder.aws.com/content/39R5wiQL0HWOdSmRrLppJ1Sb9kC/multi-tenant-saas-database-design-patterns-on-aws">AWS Builder Center: Multi-tenant SaaS database design patterns on AWS</a></li>
<li><a href="https://www.mongodb.com/docs/atlas/build-multi-tenant-arch/">MongoDB: Build a multi-tenant architecture</a></li>
<li><a href="https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns">Microsoft Learn: Multi-tenant SaaS database tenancy patterns</a></li>
<li><a href="https://nodejs.org/api/async_context.html">Node.js: Asynchronous context tracking</a></li>
<li><a href="https://mongoosejs.com/docs/middleware.html">Mongoose: Middleware</a></li>
<li><a href="https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/">MongoDB: Compound indexes</a></li>
<li><a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202676912801.pdf">PIB: Ayushman Bharat Digital Mission backgrounder</a></li>
<li><a href="https://clinizy.in/features">Clinizy Care: Features</a></li>
<li><a href="https://clinizy.in/privacy">Clinizy Care: Privacy policy</a></li>
</ul>`,
};

export default post;
