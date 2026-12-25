/**
 * Runs the site against a throwaway local MongoDB so the admin, the lead form
 * and visit tracking can be tried end to end without touching production.
 *
 *   node scripts/sandbox.mjs          start the database, fill it, run next dev
 *   node scripts/sandbox.mjs --empty  same, but with no demo data
 *
 * Every setting that could reach a real service is replaced here: database,
 * email (points at a closed port), analytics IDs and the admin login. Values
 * set in the process win over .env.local, so production settings are unused.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';

const PORT = process.env.SANDBOX_PORT ?? '3117';
const DB_PORT = process.env.SANDBOX_DB_PORT ?? '27117';
const DATA = process.env.SANDBOX_DATA ?? path.join(tmpdir(), 'brynex-sandbox-db');

function findMongod() {
    if (process.env.MONGOD_BIN) return process.env.MONGOD_BIN;
    const cache = path.join(homedir(), '.cache/mongodb-binaries');
    const found = existsSync(cache)
        ? readdirSync(cache).filter((f) => f.startsWith('mongod') && !f.endsWith('.md5')).sort().pop()
        : undefined;
    return found ? path.join(cache, found) : 'mongod';
}

const env = {
    ...process.env,
    MONGODB_URI: `mongodb://127.0.0.1:${DB_PORT}`,
    MONGODB_DB: 'brynex_sandbox',
    // Local-only login. It opens nothing but this sandbox.
    ADMIN_EMAIL: 'admin@sandbox.test',
    ADMIN_PASSWORD: 'sandbox-only',
    ADMIN_SESSION_SECRET: 'sandbox-session-secret-not-used-anywhere-else',
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: '1',
    SMTP_USER: 'sandbox',
    SMTP_PASS: 'sandbox',
    SMTP_FROM: 'sandbox@sandbox.test',
    CONTACT_NOTIFY_EMAIL: 'nobody@sandbox.test',
    NEXT_PUBLIC_GA_MEASUREMENT_ID: '',
    NEXT_PUBLIC_CLARITY_PROJECT_ID: '',
    NEXT_PUBLIC_META_PIXEL_ID: '',
};

mkdirSync(DATA, { recursive: true });
const children = [];
const start = (cmd, args) => {
    const child = spawn(cmd, args, { stdio: 'inherit', env });
    children.push(child);
    child.on('exit', (code) => stop(code ?? 0));
    return child;
};
let stopping = false;
function stop(code) {
    if (stopping) return;
    stopping = true;
    for (const c of children) c.kill('SIGTERM');
    process.exitCode = code;
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

start(findMongod(), [
    '--dbpath', DATA, '--port', DB_PORT, '--bind_ip', '127.0.0.1',
    '--wiredTigerCacheSizeGB', '0.25', '--quiet', '--logpath', path.join(DATA, 'mongod.log'),
]);

const seed = spawn(process.execPath, ['scripts/seed-sandbox.mjs', ...process.argv.slice(2)], { stdio: 'inherit', env });
seed.on('exit', (code) => {
    if (code) return stop(code);
    console.log(`Sandbox: http://localhost:${PORT}  admin: http://localhost:${PORT}/super-admin`);
    start('npx', ['next', 'dev', '-p', PORT]);
});
