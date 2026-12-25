import test from 'node:test';
import assert from 'node:assert/strict';
import report from '../.test-build/lib/leads/report.js';
import types from '../.test-build/lib/leads/types.js';
import score from '../.test-build/lib/leads/score.js';

const at = (min) => new Date(Date.UTC(2026, 11, 20, 6, min)).toISOString();
let n = 0;
const visit = (o = {}) => ({
    id: `s${(n += 1)}`, startedAt: at(0), lastAt: at(5), channel: 'direct', source: 'Direct or unknown',
    device: 'Computer', browser: 'Chrome', os: 'macOS', returning: false, pages: [{ p: '/', at: at(0), s: 5, d: 10 }], events: [], ...o,
});
const lead = (o = {}) => ({
    id: `l${(n += 1)}`, name: 'A', email: 'a@b.co', status: 'new', createdAt: at(0), channel: 'direct',
    source: 'Direct or unknown', origin: 'site', currency: 'INR', ...o,
});
const page = (p, min = 0, s = 5) => ({ p, at: at(min), s, d: 50 });
const event = (t, min = 1) => ({ t, at: at(min), p: '/' });

test('one browser with two visits is one visitor', () => {
    const s = report.summarise([visit({ vid: 'x' }), visit({ vid: 'x' }), visit()], []);
    assert.equal(s.visitors, 2);
    assert.equal(s.visits, 3);
});

test('hand-added and excluded leads cannot inflate the visitor rate', () => {
    const s = report.summarise(
        [visit({ events: [event('generate_lead')] }), visit()],
        [lead(), lead({ origin: 'manual' }), lead({ excluded: true, status: 'won', value: 100 })],
    );
    assert.equal(s.converted, 1);
    assert.equal(s.leads, 2);
    assert.equal(s.won, 0);
    assert.equal(s.wonInr, 0);
});

test('money adds up across currencies', () => {
    const s = report.summarise([], [
        lead({ status: 'won', value: 1000, currency: 'USD' }),
        lead({ status: 'won', value: 10000 }),
        lead({ status: 'proposal', value: 500, currency: 'USD' }),
    ]);
    assert.equal(s.wonInr, 100000);
    assert.equal(s.openInr, 45000);
    assert.equal(types.inrShort(420000), '₹4.2 lakh');
    assert.equal(types.inrShort(20000000), '₹2 crore');
});

test('the funnel never widens', () => {
    const steps = report.funnel([
        visit({ events: [event('generate_lead')] }),
        visit({ events: [event('form_start')] }),
        visit({ events: [event('cta_click')] }),
        visit({ pages: [page('/'), page('/pricing', 1)] }),
        visit(),
    ]).map((s) => s.count);
    assert.deepEqual(steps, [5, 4, 3, 2, 1]);
});

test('a page only gets credit when it was read before the form was sent', () => {
    const rows = report.byPage([visit({
        pages: [page('/services/x', 0), page('/pricing', 1), page('/about', 9)],
        events: [event('generate_lead', 5)],
    })]);
    const of = (p) => rows.find((r) => r.path === p).beforeLead;
    assert.equal(of('/pricing'), 1);
    assert.equal(of('/about'), 0);
});

test('first and last visit can credit different sources', () => {
    const l = lead({
        first: { channel: 'ai-search', source: 'ChatGPT', at: at(0) },
        last: { channel: 'organic-search', source: 'Google', at: at(1) },
        status: 'won', value: 5,
    });
    assert.equal(report.bySource([], [l], 'first', false)[0].channel, 'ai-search');
    assert.equal(report.bySource([], [l], 'last', true)[0].source, 'Google');
});

test('changes against a tiny base are not shown', () => {
    assert.equal(report.change(4, 2), null);
    assert.equal(report.change(15, 10), 50);
});

test('empty days are kept in the chart', () => {
    const days = report.daily([visit()], [lead()], '2026-12-19', '2026-12-21');
    assert.deepEqual(days.map((d) => [d.visits, d.leads]), [[0, 0], [1, 1], [0, 0]]);
});

test('the desk lists what is waiting, most urgent first', () => {
    const now = '2026-12-25T10:00:00.000Z';
    const items = report.desk([
        lead({ id: 'quiet', status: 'proposal', firstContactedAt: at(1), stageAt: at(1) }),
        lead({ id: 'due', status: 'contacted', firstContactedAt: at(1), followUpAt: '2026-12-25' }),
        lead({ id: 'later', status: 'contacted', firstContactedAt: at(1), followUpAt: '2026-12-28' }),
        lead({ id: 'reply' }),
        lead({ id: 'won', status: 'won' }),
        lead({ id: 'spam', excluded: true }),
    ], now);
    assert.deepEqual(items.map((i) => i.lead.id), ['reply', 'due', 'quiet']);
    assert.equal(items[0].late, true);
    assert.equal(items[1].late, false, 'due today is not late yet');
});

test('no conclusions from small samples', () => {
    assert.deepEqual(report.insights([visit({ channel: 'social', events: [event('generate_lead')] })], [lead()]), []);
});

test('the score explains itself and stops at 100', () => {
    const { score: total, reasons } = score.scoreLead({
        emailType: 'business', hasPhone: true, projectDetailsLength: 400, pageCount: 9, sessionSeconds: 900,
        sourcePath: '/services/x', pagesVisited: ['/pricing'], returned: true, country: 'US', budget: '50l-plus', timeline: 'asap',
    });
    assert.equal(total, 100);
    assert.ok(reasons.reduce((a, r) => a + r.points, 0) >= 100);
    assert.equal(score.scoreLead({ emailType: 'personal', hasPhone: false, projectDetailsLength: 0, pageCount: 1, sessionSeconds: 3 }).score, 0);
});

test('spend counts the days inside the range, and this month as spent so far', () => {
    const spend = report.spendInRange([{ month: '2026-11', channel: 'paid-search', inr: 30000 }, { month: '2026-12', channel: 'paid-search', inr: 31000 }], '2026-11-21', '2026-12-10');
    assert.equal(Math.round(spend.get('paid-search')), 41000);
});

test('the same person writing twice is one lead', () => {
    assert.equal(report.summarise([], [lead({ id: 'a' }), lead({ id: 'b', repeatOf: 'a' })]).leads, 1);
});

test('someone who wrote twice is counted once, even after the first enquiry is gone', () => {
    const a = lead({ id: 'a', createdAt: at(0) });
    const b = lead({ id: 'b', createdAt: at(1), repeatOf: 'a' });
    const c = lead({ id: 'c', createdAt: at(2), repeatOf: 'a' });
    const count = (list) => report.settleRepeats(list).filter(report.isCounted).map((l) => l.id);
    assert.deepEqual(count([a, b, c]), ['a']);
    assert.deepEqual(count([b, c]), ['b'], 'the first was deleted');
    assert.deepEqual(count([{ ...a, excluded: true }, b, c]), ['b'], 'the first was marked as spam');
    assert.deepEqual(count([a, { ...b, excluded: true }, { ...c, repeatOf: 'b' }]), ['a'], 'a chain leads to the first');
    assert.equal(report.settleRepeats([b, c]).find((l) => l.id === 'c').repeatOf, 'b');
});

test('a second project from the same person is a second deal but not a second lead', () => {
    const s = report.summarise([], [
        lead({ id: 'a' }),
        lead({ id: 'b', repeatOf: 'a', status: 'won', value: 50000 }),
    ]);
    assert.equal(s.leads, 1);
    assert.equal(s.won, 1);
    assert.equal(s.wonInr, 50000);
});

test('an unknown country is neither India nor abroad', () => {
    assert.equal(report.inMarket('all', undefined), true);
    assert.equal(report.inMarket('in', undefined), false);
    assert.equal(report.inMarket('abroad', undefined), false);
    assert.equal(report.inMarket('abroad', 'US'), true);
});
