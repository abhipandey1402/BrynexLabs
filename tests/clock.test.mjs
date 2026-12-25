import test from 'node:test';
import assert from 'node:assert/strict';
import clock from '../.test-build/lib/leads/clock.js';

const { replyDueAt, deskMinutes, istDay, istDayStart, duration, seconds } = clock;
const ist = (s) => new Date(`${s}+05:30`).toISOString();
const due = (s) => replyDueAt(ist(s)).toISOString();

test('a reply is due two open hours later', () => {
    assert.equal(due('2026-12-25T10:00:00'), ist('2026-12-25T12:00:00'));
    assert.equal(due('2026-12-25T01:00:00'), ist('2026-12-25T10:00:00'), 'at night the clock starts at 8 am');
    assert.equal(due('2026-12-25T22:00:00'), ist('2026-12-26T09:00:00'), 'an hour today and an hour tomorrow');
    assert.equal(due('2026-12-25T23:30:00'), ist('2026-12-26T10:00:00'));
    assert.equal(due('2026-12-25T21:00:00'), ist('2026-12-25T23:00:00'), 'ending exactly at closing time');
});

test('waiting time ignores the hours we are closed', () => {
    assert.equal(deskMinutes(ist('2026-12-25T10:00:00'), ist('2026-12-25T10:45:00')), 45);
    assert.equal(deskMinutes(ist('2026-12-25T22:30:00'), ist('2026-12-26T08:30:00')), 60);
    assert.equal(deskMinutes(ist('2026-12-25T02:00:00'), ist('2026-12-25T03:00:00')), 0);
    assert.equal(deskMinutes(ist('2026-12-25T08:00:00'), ist('2026-12-27T08:00:00')), 1800);
    assert.equal(deskMinutes(ist('2026-12-26T08:00:00'), ist('2026-12-25T08:00:00')), 0, 'never negative');
});

test('days are Indian days', () => {
    assert.equal(istDay('2026-12-25T19:00:00Z'), '2026-12-26');
    assert.equal(istDayStart('2026-12-26').toISOString(), '2026-12-25T18:30:00.000Z');
});

test('durations read naturally', () => {
    assert.equal(duration(12), '12m');
    assert.equal(duration(125), '2h 05m');
    assert.equal(duration(4560), '3d 4h');
    assert.equal(seconds(200), '3m 20s');
});
