import test from 'node:test';
import assert from 'node:assert/strict';
import validate from '../.test-build/lib/leads/validate.js';

const { cleanUpdate } = validate;

test('losing a lead needs a real reason', () => {
    assert.equal(typeof cleanUpdate({ status: 'lost' }), 'string');
    assert.equal(typeof cleanUpdate({ status: 'lost', lostReason: 'toString' }), 'string');
    assert.deepEqual(cleanUpdate({ status: 'lost', lostReason: 'budget' }), { status: 'lost', lostReason: 'budget' });
});

test('values and dates are checked', () => {
    assert.equal(typeof cleanUpdate({ value: '5 lakh' }), 'string');
    assert.equal(typeof cleanUpdate({ value: -1 }), 'string');
    assert.deepEqual(cleanUpdate({ value: null }), { value: null });
    assert.equal(typeof cleanUpdate({ followUpAt: '2026-02-30' }), 'string');
    assert.deepEqual(cleanUpdate({ followUpAt: '2026-02-28' }), { followUpAt: '2026-02-28' });
});

test('unknown fields are never saved', () => {
    assert.equal(typeof cleanUpdate({ email: 'x@y.z', _id: '1' }), 'string');
});
