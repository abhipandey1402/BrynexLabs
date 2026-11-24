/**
 * The three core service pages were copied into MongoDB (service_pages) on
 * 2026-06-16 and those copies override src/data/services.ts on the live site,
 * so every code improvement since then never shipped (including a stale USD
 * SaaS SEO price). This backs the copies up to docs/backups/ and removes them,
 * making the code the source of truth again. Re-runnable.
 *
 * Usage: node scripts/retire-db-service-copies.mjs [--dry-run]
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DRY_RUN = process.argv.includes('--dry-run');
const SLUGS = ['ai-agents-automation', 'ai-native-software-engineering', 'saas-seo'];

const env = Object.fromEntries(
    readFileSync(path.join(ROOT, '.env.local'), 'utf8')
        .split('\n')
        .map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/))
        .filter(Boolean)
        .map((m) => [m[1], m[2]]),
);

const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
await client.connect();
const col = client.db(env.MONGODB_DB || 'brynexlabs').collection('service_pages');
const docs = await col.find({ slug: { $in: SLUGS } }).toArray();
console.log(`Found ${docs.length} DB copies: ${docs.map((d) => d.slug).join(', ') || 'none'}`);

if (docs.length && !DRY_RUN) {
    const dir = path.join(ROOT, 'docs', 'backups');
    mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `service_pages-${new Date().toISOString().slice(0, 10)}.json`);
    writeFileSync(file, JSON.stringify(docs, null, 2));
    console.log(`Backed up to ${path.relative(ROOT, file)}`);
    const res = await col.deleteMany({ slug: { $in: SLUGS } });
    console.log(`Deleted ${res.deletedCount} documents.`);
} else if (DRY_RUN) {
    console.log('[dry-run] nothing changed.');
}
await client.close();
