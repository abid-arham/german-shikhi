import assert from 'node:assert/strict';
import test from 'node:test';
import { GAPS, isDue, review } from './srs.js';

const night = new Date(2026, 11, 23, 22, 30).getTime();
const tomorrow = new Date(2026, 11, 24).getTime();

test('a remembered new word comes back at the start of the next day', () => {
  const card = review(undefined, true, night);
  assert.deepEqual(card, { box: 0, due: tomorrow });
  assert.equal(isDue(card, tomorrow - 1), false);
  assert.equal(isDue(card, tomorrow), true);
});

test('each remembered review waits longer, up to the last gap', () => {
  let card;
  const days = [];
  for (let i = 0; i < GAPS.length + 2; i++) {
    card = review(card, true, night);
    days.push(Math.round((card.due - tomorrow) / 86400000) + 1);
  }
  assert.deepEqual(days, [1, 3, 7, 14, 30, 30, 30]);
});

test('a missed word is due now and starts again from the first gap', () => {
  const missed = review({ box: 3, due: 0 }, false, night);
  assert.deepEqual(missed, { box: -1, due: night });
  assert.equal(isDue(missed, night), true);
  assert.equal(review(missed, true, night).due, tomorrow);
});
