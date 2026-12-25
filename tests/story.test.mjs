import test from 'node:test';
import assert from 'node:assert/strict';
import storyModule from '../.test-build/lib/leads/story.js';

const { story } = storyModule;
const at = (min) => new Date(Date.UTC(2026, 11, 20, 6, min)).toISOString();
const visit = (o = {}) => ({
    id: 'v', startedAt: at(0), lastAt: at(5), channel: 'ai-search', source: 'ChatGPT', device: 'Phone', browser: 'Chrome', os: 'Android',
    returning: false, pages: [{ p: '/pricing', at: at(0), s: 90, d: 50 }, { p: '/contact', at: at(2), s: 30, d: 50 }], events: [], ...o,
});
const lead = (o = {}) => ({ createdAt: at(10), channel: 'ai-search', source: 'ChatGPT', sourcePath: '/contact', ...o });

test('a recorded visit becomes plain sentences', () => {
    const first = { channel: 'ai-search', source: 'ChatGPT', landing: '/pricing', at: at(0) };
    assert.equal(story(lead({ first }), [visit()]),
        'Found us through ChatGPT on 20 Dec 2026 and landed on Pricing. Read 2 pages for 2m, longest on Pricing. Wrote to us from Contact.');
});

test('visits after the lead arrived are not part of how they found us', () => {
    assert.match(story(lead(), [visit({ startedAt: at(30) })]), /not recorded for this lead/);
});

test('a hand-added lead does not claim its untraced visit came from the told source', () => {
    const told = { channel: 'whatsapp', source: 'WhatsApp', at: at(10) };
    const text = story(lead({ origin: 'manual', channel: 'whatsapp', source: 'WhatsApp', first: told, reachedBy: 'WhatsApp', sourcePath: undefined }), [visit({ channel: 'direct', source: 'Direct or unknown' })]);
    assert.match(text, /^First visited on 20 Dec 2026 and landed on Pricing\./);
    assert.match(text, /Got in touch through WhatsApp\.$/);
});
