import assert from 'node:assert/strict';
import test from 'node:test';
import { dayOf, nextLesson, streakAfter } from './course.js';
import { WORDS } from './words.js';

test('the course is whole lessons of five different words', () => {
  assert.equal(WORDS.length % 5, 0);
  assert.equal(new Set(WORDS.map((w) => w.de)).size, WORDS.length);
  for (const w of WORDS) assert.ok(w.de && w.bn && w.pic && w.topic, JSON.stringify(w));
});

test('the next lesson is the first five words not yet studied', () => {
  assert.deepEqual(nextLesson(WORDS, {}).words.map((w) => w.de), WORDS.slice(0, 5).map((w) => w.de));
  const seen = Object.fromEntries(WORDS.slice(0, 7).map((w) => [w.de, {}]));
  const lesson = nextLesson(WORDS, seen);
  assert.equal(lesson.number, 2);
  assert.deepEqual(lesson.words.map((w) => w.de), WORDS.slice(7, 10).map((w) => w.de));
  assert.equal(nextLesson(WORDS, Object.fromEntries(WORDS.map((w) => [w.de, {}]))), null);
});

test('the streak grows on consecutive days and restarts after a gap', () => {
  const day = (d, h = 20) => new Date(2026, 11, d, h).getTime();
  let s = streakAfter(undefined, day(23));
  assert.deepEqual(s, { streak: 1, lastDay: '2026-12-23' });
  assert.deepEqual(streakAfter(s, day(23, 23)), s); // twice in one day counts once
  s = streakAfter(s, day(24, 0));
  assert.equal(s.streak, 2);
  assert.equal(streakAfter(s, day(26)).streak, 1);
  assert.equal(dayOf(day(31, 23)), '2026-12-31');
  assert.equal(streakAfter({ streak: 4, lastDay: '2026-12-31' }, new Date(2027, 0, 1, 9).getTime()).streak, 5);
});
