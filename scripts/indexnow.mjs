/**
 * Tell Bing and the other IndexNow engines that the live pages changed, so
 * they re-crawl soon after a deploy. ChatGPT and Copilot search lean on Bing.
 *
 *   node scripts/indexnow.mjs            list what would be sent (safe)
 *   node scripts/indexnow.mjs --send     send it
 *
 * Run with --send only after the new version is live on brynex.in.
 */
const HOST = 'brynex.in';
const KEY = '067665fcd826c1afbf310a6cc81e2996'; // public by design, see src/lib/indexnow.ts
const send = process.argv.includes('--send');

const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { signal: AbortSignal.timeout(20_000) })).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === HOST);
if (urlList.length === 0) {
    console.error('No URLs found in the live sitemap. Nothing sent.');
    process.exit(1);
}

if (!send) {
    console.log(urlList.join('\n'));
    console.log(`\n${urlList.length} URLs would be sent. Add --send to send them.`);
    process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(20_000),
});
console.log(`${urlList.length} URLs sent, IndexNow answered ${res.status}`);
if (!res.ok) process.exit(1);
