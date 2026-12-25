/**
 * Writes src/data/lastmod.json: the real last-change date of each static route,
 * from git history (or today, for files with uncommitted changes). The sitemap
 * reads it, so lastmod never drifts from the content.
 *
 * Run before committing page changes: node scripts/gen-lastmod.mjs
 * (Not a build step: Vercel clones are shallow, so git dates are wrong there.)
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const today = new Date().toISOString().slice(0, 10);

const page = (dir) => `src/app/(site)${dir}/page.tsx`;
const ROUTES = {
    '/': [page(''), 'src/components/sections'],
    '/pricing': [page('/pricing'), 'src/data/pricing.ts'],
    '/tools/software-cost-estimator': [page('/tools/software-cost-estimator'), 'src/data/pricing.ts'],
    '/products/clinizy-care': [page('/products/clinizy-care'), 'src/data/products.ts'],
};
for (const r of ['/about', '/services', '/how-we-work', '/careers', '/contact', '/privacy', '/terms', '/case-studies',
    '/hire-ai-developers', '/ai-development-company-in-india', '/products', '/industries/healthcare', '/security-and-contracts']) ROUTES[r] = [page(r)];
for (const slug of ['ai-agents-automation', 'ai-native-software-engineering', 'saas-seo']) ROUTES[`/services/${slug}`] = ['src/data/services.ts'];
for (const f of readdirSync(path.join(ROOT, 'src/data/service-pages'))) {
    // Only files that define a service page; skip the index and shared helpers.
    if (readFileSync(path.join(ROOT, 'src/data/service-pages', f), 'utf8').includes('slug:')) ROUTES[`/services/${f.replace(/\.ts$/, '')}`] = [`src/data/service-pages/${f}`];
}
for (const slug of ['abhi-pandey', 'shashi-tiwari']) ROUTES[`/authors/${slug}`] = ['src/data/authors.ts'];

// Routes whose latest edit changed markup or links but not the text. They keep the
// date of their last real change. Remove a route from here when its text changes.
const TEXT_UNCHANGED_SINCE = {
    '/privacy': '2026-11-24',
    '/terms': '2026-11-24',
    '/careers': '2026-11-24',
    '/services/saas-seo': '2026-11-30',
};

const out = {};
for (const [route, files] of Object.entries(ROUTES)) {
    for (const f of files) if (!existsSync(path.join(ROOT, f))) throw new Error(`${route}: missing ${f}`);
    const dirty = git('status', '--porcelain', '--', ...files) !== '';
    out[route] = TEXT_UNCHANGED_SINCE[route] ?? (dirty ? today : git('log', '-1', '--format=%cs', '--', ...files));
}
writeFileSync(path.join(ROOT, 'src/data/lastmod.json'), `${JSON.stringify(out, null, 2)}\n`);
console.log(`lastmod.json: ${Object.keys(out).length} routes`);
