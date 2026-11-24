# SEO / GEO / lead-gen overhaul — November 2026

Branch: `feat/seo-geo-leadgen-overhaul` · Date: 2026-11-24

Research inputs (session scratchpad, summarised here): live technical/schema/GEO audit of brynex.in (score 72/100 before), money-keyword competitor research (19 keywords, 23 pages opened), per-post SERP benchmarks for all 17 posts + 8 new-post briefs, and a review of the Clinizy Care marketing site's lead-capture patterns.

## Critical fixes

| Issue | Fix |
|---|---|
| **GA4 recorded nothing**: the CSP blocked googletagmanager / google-analytics; Clarity & Meta IDs were also missing from the production build | CSP now allow-lists GA4, Clarity, Meta (`next.config.mjs`). GA4 init moved into the route effect with `send_page_view:false` (no double first pageview). **Owner: set `NEXT_PUBLIC_CLARITY_PROJECT_ID` and `NEXT_PUBLIC_META_PIXEL_ID` in Vercel → Production, then redeploy.** |
| **Live service pages were stale June copies** in MongoDB `service_pages`, overriding `services.ts` (incl. a "$1,500–3,000/month" SaaS SEO FAQ contradicting ₹50K) | `scripts/retire-db-service-copies.mjs` backs them up to `docs/backups/` and deletes them, so code is canonical. Run at deploy time. |
| Most pages had no og:image / site name / locale; Twitter cards leaked the homepage title | `DEFAULT_OG` + `twitterCard()` in `src/lib/seo.ts`, spread into every page's metadata. New default OG image copy. |
| Sitemap was `force-dynamic` (~1–5 s) | `revalidate = 3600` (CMS saves still call `revalidatePath('/sitemap.xml')`). New routes added, honest lastmod. |

## Homepage & positioning
- Hero is services-first: H1 "AI agents & custom software, shipped to production", keyword sub-head, **"See Clinizy Care" button removed**, primary CTA "Get a free estimate", secondary "See our work", WhatsApp link, 7 service quick-links, and Clinizy shown as one of three shipped products.
- Section order: Hero → Services → Who we work with → Positioning → Why → Clinizy band (as proof) → …
- Title/description now target "AI & Software Development Company in India". FAQs rewritten around buyer queries (cost, MVP cost, international, IP, models).

## New pages (all in sitemap and llms.txt)
- `/services/generative-ai-development`, `/services/rag-development`, `/services/ai-chatbot-development`, `/services/ai-consulting`, `/services/mvp-development`, `/services/saas-development`, `/services/healthcare-software-development` — data files in `src/data/service-pages/`, ~2,300–2,600 words, 12–13 FAQs each, answer-first "Direct answer" box, related links.
- `/pricing` — every published price (from `src/data/pricing.ts`), price drivers, billing, FAQs, OfferCatalog schema.
- `/tools/software-cost-estimator` — interactive estimator anchored to published prices, shows its working, hands the summary into the lead form.
- Custom 404 with navigation.
- `/hire-ai-developers` expanded (~2,350 words), `/services` hub expanded, core three services got answer summaries + related links.

## Lead generation
- **Two-step form** (`ContactForm`): step 1 = need chips + name + email + optional phone → lead saved and emailed immediately; step 2 (optional) = budget, timeline, details, preferred call slot → `/api/contact/qualify` (write-once, 6-hour window). Need pre-selected from the page. Honeypot. Escaped notification email with score, need, budget, CTA source, landing page.
- WhatsApp floating button + WhatsApp/phone in hero, contact page, footer, form, success screen (`src/data/site.ts`, `+91 76730 71402`).
- GA4 events: `cta_click`, `form_start`, `generate_lead`, `lead_qualified`, `whatsapp_click`, `estimator_start`, `estimator_complete`, `page_view`. **Owner: mark `generate_lead` (and optionally `lead_qualified`, `whatsapp_click`) as Key events in GA4.**
- Admin leads list shows need/budget/timeline/CTA; CSV export includes them. `gclid` captured for future Ads.

## Blog (25 posts)
- All 17 posts rewritten against SERP benchmarks (targets 2,250–3,450 words), stale facts fixed (WhatsApp pricing Oct 2026, DPDP dates, GST bill of supply/e-invoicing, unsourced stats removed), answer-first intros, key takeaways, question H2s, tables, FAQs, 6–10 internal links, sourced external links (95 checked; all resolve or are bot-blocked real pages).
- 8 new posts: ai-development-cost-india, how-to-choose-ai-development-company, outsourcing-ai-development-to-india, hire-ai-developers-india-cost, clinic-management-software-india, ai-chatbot-vs-ai-agent, b2b-saas-seo-strategy (Shashi Tiwari), build-vs-buy-software.
- New optional `seoTitle` (≤60 chars) on posts, CMS field included. Seeder no longer fabricates staggered publish dates: existing posts keep theirs, new posts are dated on first seed, `updatedAt` = refresh date.
- Publish: `node scripts/seed-blogs.mjs` (DB posts) + deploy (code posts).

## Performance / bundle
- Navbar no longer ships the whole service dataset to the browser (slim `serviceLinks` prop); service types/helpers split into `src/data/service-types.ts`.

## Owner actions (cannot be done from code)
1. **Search Console + GA4 access for brynex.in**: the configured service account (`clinizy-seo-reader@…`) only sees clinizy.in. Add it as a user on the brynex.in GSC property and the brynex.in GA4 property so audits can use real query/landing data.
2. Vercel env: Clarity + Meta Pixel IDs (above). Confirm `NEXT_PUBLIC_GA_MEASUREMENT_ID` = the **brynex.in** stream.
3. After deploy: submit `https://brynex.in/sitemap.xml` in GSC and Bing Webmaster Tools; request indexing for /, /pricing and the 7 new service pages.
4. Entity/off-site (biggest remaining gap per audit): create real Clutch, GoodFirms, Crunchbase, GitHub org and Wikidata profiles, collect 3–5 genuine client reviews, then add the URLs to `SITE_SOCIAL_PROFILES` in `src/lib/seo.ts`. Link Clinizy's directory listings back to brynex.in. Add a real city/address to schema only if one exists.
5. Review the flagged claims list (below) and correct anything that isn't how you actually work.

## Claims for the founder to confirm
- 3–5 h overlap with US Eastern/UK (shorter window for US Pacific); 2-week replacement guarantee; start within 72 h.
- Launch MVP ₹99,999 scope (one core journey, auth, admin, deploy) and exclusions (native apps, multi-tenancy, >1–2 integrations, data migration).
- "We don't hold SOC 2 / ISO 27001"; "no Clutch/GoodFirms/G2 profile yet"; "not a research lab / can't staff a 30-person programme or 24×7 rota".
- Capabilities named as offered (not past work): Razorpay UPI AutoPay, HL7 FHIR mapping, DPAs, HubSpot/Zoho/Salesforce/Shopify/Freshdesk/Zendesk integrations, Hindi embeddings.
- Clinizy: single-clinic restore described as not self-serve.
- Exchange rates in posts are labelled planning rates (₹88/₹90) with a note that the market rate was ~₹93 on 2026-11-24.

## Round 2 (same day): optimisation pass — extra items to confirm
- Core service pages now promise: eval set of 50–200 real cases; agents start read-only, then shadow mode; written 90-day SEO plan by week 3; monthly SEO report and call; SEO access read-only with no export of customer personal data; "digital PR and link earning" offered under SaaS SEO.
- Removed as unverifiable: "40–60% below US agency rates" (metric), "ship at twice the pace". The hire page still says "40–60% below US agency rates" in copy: confirm or remove.
- Accessibility: axe-core reports zero WCAG A/AA violations on the audited pages (light + dark). Re-run after any colour change: dark muted text is rgb(140,140,140), dark orange text #FB923C, light muted rgb(107,107,107).
- claude-blog scores after the pass: 74–84/100 (13 posts "Strong"). Remaining deductions are heuristics we chose not to game (Flesch "too easy", markdown-only definition detection, no inline images).
