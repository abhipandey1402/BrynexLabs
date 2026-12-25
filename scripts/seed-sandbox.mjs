/**
 * Fills the local sandbox database (scripts/sandbox.mjs) with invented visits
 * and leads. Refuses to run against anything but a database on this computer.
 */
import { MongoClient, ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI ?? '';
const name = process.env.MONGODB_DB ?? '';
if (!/^mongodb:\/\/127\.0\.0\.1:\d+\/?$/.test(uri) || !/sandbox/.test(name)) {
    console.error('seed-sandbox only runs on the local sandbox database. Use: node scripts/sandbox.mjs');
    process.exit(1);
}
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 20_000 });
await client.connect();
const db = client.db(name);
const leads = db.collection('contact_submissions');
const visits = db.collection('visits');
await Promise.all([leads.deleteMany({}), visits.deleteMany({}), db.collection('channel_spend').deleteMany({})]);
if (process.argv.includes('--empty')) { await client.close(); process.exit(0); }

// Same "random" data every time, so two runs can be compared.
let s = 20261225;
const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
const pick = (list) => list[Math.floor(rnd() * list.length)];
const weighted = (list) => { let r = rnd() * list.reduce((n, x) => n + x[0], 0); return list.find((x) => (r -= x[0]) <= 0) ?? list[0]; };
const hex = (n) => Array.from({ length: n }, () => Math.floor(rnd() * 16).toString(16)).join('');
const now = Date.now();
const iso = (ms) => new Date(ms).toISOString();
const DAY = 86_400_000;

const SOURCES = [
    [34, 'organic-search', 'Google', 0.020], [14, 'direct', 'Direct or unknown', 0.012], [11, 'ai-search', 'ChatGPT', 0.065],
    [4, 'ai-search', 'Perplexity', 0.05], [12, 'social', 'LinkedIn', 0.022], [5, 'directory', 'Clutch', 0.07],
    [9, 'paid-search', 'Google Ads', 0.03], [4, 'own-product', 'Clinizy Care', 0.02], [4, 'referral', 'inc42.com', 0.01], [3, 'organic-search', 'Bing', 0.02],
];
const PLACES = [[40, 'IN', 'Mumbai'], [30, 'IN', 'Bengaluru'], [18, 'IN', 'Pune'], [16, 'US', 'New York'], [10, 'US', 'Austin'], [9, 'GB', 'London'], [6, 'AE', 'Dubai'], [5, 'AU', 'Sydney'], [3, 'SG', 'Singapore']];
const PAGES = ['/', '/services/ai-agents-automation', '/services/mvp-development', '/hire-ai-developers', '/pricing', '/case-studies', '/services/generative-ai-development', '/blog/how-much-do-ai-agents-cost-2026', '/about', '/industries/healthcare', '/tools/software-cost-estimator', '/ai-development-company-in-india'];
const DEVICES = [[55, 'Phone', 'Chrome', 'Android'], [14, 'Phone', 'Safari', 'iOS'], [40, 'Computer', 'Chrome', 'Windows'], [18, 'Computer', 'Chrome', 'macOS'], [8, 'Computer', 'Edge', 'Windows'], [3, 'Tablet', 'Safari', 'iOS']];
const PEOPLE = ['Rohan Mehta', 'Emily Carter', 'Ananya Iyer', 'James Whitfield', 'Kabir Shah', 'Sofia Reyes', 'Vikram Nair', 'Oliver Grant', 'Priya Menon', 'Daniel Okafor', 'Neha Kulkarni', 'Hannah Lee', 'Arjun Reddy', 'Layla Haddad', 'Marcus Chen', 'Ishita Rao', 'Tom Baxter', 'Farah Siddiqui', 'Dev Malhotra', 'Grace Kim', 'Aditya Bose', 'Lucas Meyer', 'Sana Qureshi', 'William Hughes', 'Meera Joshi', 'Noah Fischer', 'Karan Sethi', 'Chloe Martin', 'Rahul Verma', 'Zara Ahmed'];
const NEEDS = ['ai-agent', 'genai-rag', 'mvp-saas', 'custom-software', 'dedicated-team', 'healthcare'];
const DETAILS = [
    'We answer about 400 support emails a day and most are order status or returns. We want an agent that can handle the simple ones inside Freshdesk and pass the rest to a person.',
    'Looking for an MVP of a booking app for physiotherapists. We have designs ready and want to launch by March.',
    'Need two senior engineers for six months to build retrieval over our contract archive, about 80,000 PDFs.',
    'Our invoices arrive by email in ten different formats and two people type them into Tally all day.',
    'Short call please.',
];

function makeVisit(startedAt, src, place, device, vid, returning, outcome) {
    const count = outcome === 'lead' ? 3 + Math.floor(rnd() * 5) : rnd() < 0.42 ? 1 : 2 + Math.floor(rnd() * 4);
    const pages = {};
    const events = {};
    let t = startedAt;
    let e = 0;
    const landing = src[1] === 'ai-search' ? pick([PAGES[1], PAGES[7], PAGES[11], PAGES[3]]) : pick(PAGES);
    for (let i = 0; i < count; i += 1) {
        const p = i === 0 ? landing : i === count - 1 && outcome === 'lead' ? '/contact' : pick(PAGES);
        const secs = count === 1 && rnd() < 0.6 ? Math.floor(rnd() * 5) * 5 : 10 + Math.floor(rnd() * 22) * 5;
        pages[i] = { p, at: iso(t), s: secs, d: Math.min(100, 20 + Math.floor(rnd() * 80)) };
        if (outcome && i === count - 2) events[e++] = { t: 'cta_click', at: iso(t + secs * 800), p, m: 'Hero Primary Button' };
        t += secs * 1000 + 4000;
        if (i === count - 1 && outcome) {
            const end = t - 20_000;
            if (outcome === 'whatsapp') events[e++] = { t: 'whatsapp_click', at: iso(end), p, m: 'fab' };
            else {
                events[e++] = { t: 'form_start', at: iso(end), p };
                if (outcome === 'lead') events[e++] = { t: 'generate_lead', at: iso(t - 5000), p, m: 'ai agent' };
            }
        }
    }
    return {
        _id: hex(32), vid, startedAt: iso(startedAt), lastAt: iso(t), channel: src[1], source: src[2],
        ...(src[2] === 'Google Ads' ? { medium: 'cpc', campaign: 'ai-agents-india' } : src[2] === 'LinkedIn' && rnd() < 0.4 ? { medium: 'social', campaign: 'december-founder-post' } : {}),
        country: place[1], city: place[2], device: device[1], browser: device[2], os: device[3], returning, pages, events,
        expireAt: new Date(startedAt + 180 * DAY),
    };
}

const allVisits = [];
const allLeads = [];
let person = 0;
for (let i = 0; i < 1500; i += 1) {
    const when = now - Math.pow(rnd(), 1.25) * 118 * DAY - 3600_000;
    const src = weighted(SOURCES);
    const place = weighted(PLACES);
    const device = weighted(DEVICES);
    const vid = hex(32);
    const roll = rnd();
    const outcome = roll < src[3] ? 'lead' : roll < src[3] + 0.018 ? 'dropped' : roll < src[3] + 0.036 ? 'whatsapp' : null;
    const earlier = outcome === 'lead' && rnd() < 0.5;
    const visit = makeVisit(when, src, place, device, vid, earlier, outcome);
    if (earlier) allVisits.push(makeVisit(when - (1 + rnd() * 6) * DAY, weighted(SOURCES), place, device, vid, false, null));
    allVisits.push(visit);
    if (outcome !== 'lead') continue;

    const journey = allVisits.filter((v) => v.vid === vid);
    const named = journey.filter((v) => v.channel !== 'direct');
    const touch = (v) => ({ channel: v.channel, source: v.source, ...(v.campaign ? { campaign: v.campaign } : {}), landing: v.pages[0].p, at: v.startedAt });
    const first = touch(named[0] ?? journey[0]);
    const last = touch(named[named.length - 1] ?? visit);
    const created = Object.values(visit.events).find((x) => x.t === 'generate_lead').at;
    const age = (now - Date.parse(created)) / DAY;
    const who = PEOPLE[person % PEOPLE.length];
    person += 1;
    const work = rnd() < 0.62;
    const abroad = place[1] !== 'IN';
    const status = age < 1 ? 'new' : weighted([[age < 5 ? 25 : 2, 'new'], [22, 'contacted'], [20, 'qualified'], [16, 'proposal'], [16, 'won'], [22, 'lost']])[1];
    const spoke = status !== 'new' ? iso(Math.min(now, Date.parse(created) + (8 + rnd() * 260) * 60_000)) : undefined;
    const id = new ObjectId();
    const value = ['qualified', 'proposal', 'won'].includes(status) ? (abroad ? 1000 * (4 + Math.floor(rnd() * 24)) : 25_000 * (3 + Math.floor(rnd() * 30))) : undefined;
    const doc = {
        _id: id, name: who, email: `${who.toLowerCase().replace(' ', '.')}@${work ? pick(['northwind.example', 'acme.example', 'lumen.example', 'harbor.example']) : 'gmail.com'}`,
        phone: rnd() < 0.7 ? (abroad ? '+1 212 555 0142' : `+91 98${Math.floor(rnd() * 9)}00 0${1000 + person}`) : undefined,
        timezone: { IN: 'Asia/Kolkata', US: 'America/New_York', GB: 'Europe/London', AE: 'Asia/Dubai', AU: 'Australia/Sydney', SG: 'Asia/Singapore' }[place[1]],
        need: pick(NEEDS), budget: rnd() < 0.6 ? pick(['1-5l', '5-20l', '20-50l', 'unsure']) : undefined, timeline: rnd() < 0.6 ? pick(['asap', '1-3m', 'exploring']) : undefined,
        projectDetails: rnd() < 0.7 ? pick(DETAILS) : undefined, ctaSource: 'Hero Primary Button', sourcePath: '/contact', landingPage: visit.pages[0].p,
        country: place[1], city: place[2], pagesVisited: Object.values(visit.pages).map((p) => p.p), pageCount: Object.keys(visit.pages).length,
        sessionSeconds: Object.values(visit.pages).reduce((n, p) => n + p.s, 0), emailType: work ? 'business' : 'personal', companyDomain: work ? 'northwind.example' : undefined,
        visitId: visit._id, visitorId: vid, visitCount: journey.length, channel: first.channel, source: first.source, firstTouch: first, lastTouch: last,
        status, stageAt: spoke ?? created, firstContactedAt: spoke, valueCurrency: abroad ? 'USD' : 'INR', value,
        lostReason: status === 'lost' ? weighted([[5, 'budget'], [2, 'no-reply'], [2, 'timing'], [1, 'competitor']])[1] : undefined,
        followUpAt: ['contacted', 'qualified', 'proposal'].includes(status) && rnd() < 0.6 ? iso(now + (rnd() * 9 - 3) * DAY).slice(0, 10) : undefined,
        activities: spoke ? [{ id: new ObjectId().toHexString(), type: pick(['call', 'whatsapp', 'email']), at: spoke, text: 'Introduced ourselves and asked about the current process.' }, { id: new ObjectId().toHexString(), type: 'stage', at: spoke, text: 'New to Contacted' }] : [],
        emailStatus: 'sent', emailAttempts: 1, createdAt: created, updatedAt: spoke ?? created,
    };
    // Rough stand-in for the real score; the lead page explains the real one.
    doc.leadScore = Math.min(100, (work ? 25 : 0) + (doc.phone ? 15 : 0) + ((doc.projectDetails ?? '').length > 50 ? 8 : 0) + (['5-20l', '20-50l'].includes(doc.budget) ? 15 : doc.budget === '1-5l' ? 8 : 0) + (['asap', '1-3m'].includes(doc.timeline) ? 10 : 0) + (doc.pageCount >= 6 ? 15 : 10) + (doc.sessionSeconds >= 300 ? 15 : 10) + 15);
    allLeads.push(Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined)));
    for (const v of journey) { v.leadId = id.toHexString(); delete v.expireAt; }
}
// One person from before visits were recorded, and one whose email failed.
allLeads.push({
    _id: new ObjectId(), name: 'Old Format Lead', email: 'old@legacy.example', timezone: 'Asia/Calcutta', status: 'closed', emailStatus: 'sent', emailAttempts: 1,
    referrer: 'https://www.google.com/', landingPage: '/services/mvp-development', pageCount: 4, sessionSeconds: 210, value: 5000,
    createdAt: iso(now - 70 * DAY), updatedAt: iso(now - 60 * DAY), notes: [{ id: '1', text: 'Asked us to call after Diwali.', createdAt: iso(now - 69 * DAY) }],
});
if (allLeads[0]) Object.assign(allLeads.sort((a, b) => b.createdAt.localeCompare(a.createdAt))[1], { emailStatus: 'failed', lastEmailError: 'Connection timed out' });

await visits.insertMany(allVisits);
await leads.insertMany(allLeads);
const month = iso(now + 330 * 60_000).slice(0, 7);
await db.collection('channel_spend').insertOne({ _id: `${month}|paid-search`, month, channel: 'paid-search', inr: 24000 });
console.log(`Sandbox filled: ${allVisits.length} visits, ${allLeads.length} leads (all invented).`);
await client.close();
