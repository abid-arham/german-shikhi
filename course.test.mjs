import assert from 'node:assert/strict';
import test from 'node:test';
import { GRAMMAR } from './grammar.js';
import { SKYLINES } from './skylines.js';
import { LETTERS, SOUNDS } from './sounds.js';
import { RINA, STORIES } from './stories.js';
import { ROUND, articleTip, builtRight, checkTyped, dayOf, examRight, levelState, mockQuestions, mockScore, nextLesson, numberDe, pace, passed, quiz, sentenceWords, streakAfter, tiles, typedNumber } from './course.js';
import { EXAM } from './exam.js';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { SPOKEN, audioName } from './audio.js';
import { PAPERS } from './mock.js';
import { LEVELS, WORDS } from './words.js';

test('the course is whole lessons of five different words', () => {
  for (const level of LEVELS) for (const [, words] of level.lessons) assert.equal(words.length, 5, level.title);
  assert.equal(new Set(WORDS.map((w) => w.de)).size, WORDS.length);
  for (const w of WORDS) assert.ok(w.de && w.bn && w.pic && w.topic && w.level >= 0, JSON.stringify(w));
  // Listening answers are told apart by their Bangla meaning, so it must be unique inside a level.
  LEVELS.forEach((_, i) => {
    const own = WORDS.filter((w) => w.level === i);
    assert.equal(new Set(own.map((w) => w.bn)).size, own.length, LEVELS[i].title);
  });
});

test('the next lesson is the first five words not yet studied', () => {
  assert.deepEqual(nextLesson(WORDS, {}).words.map((w) => w.de), WORDS.slice(0, 5).map((w) => w.de));
  const seen = Object.fromEntries(WORDS.slice(0, 7).map((w) => [w.de, {}]));
  const lesson = nextLesson(WORDS, seen);
  assert.equal(lesson.number, 2);
  assert.deepEqual(lesson.words.map((w) => w.de), WORDS.slice(7, 10).map((w) => w.de));
  assert.equal(nextLesson(WORDS, Object.fromEntries(WORDS.map((w) => [w.de, {}]))), null);
});

test('levels and their tasks open in order', () => {
  const cards = {};
  let s = levelState(0, WORDS, cards, {});
  assert.ok(s.open && s.lesson && !s.listen && !s.test);
  assert.equal(levelState(1, WORDS, cards, {}).open, false);

  for (const w of s.words) cards[w.de] = {};
  s = levelState(0, WORDS, cards, {});
  assert.ok(!s.lesson && s.listen && !s.type && !s.test, 'lessons done opens the listening game only');
  s = levelState(0, WORDS, cards, { '0:listen': true });
  assert.ok(s.type && !s.test, 'listening opens typing');
  s = levelState(0, WORDS, cards, { '0:listen': true, '0:type': true, '0:grammar': true });
  assert.ok(s.build && !s.test, 'grammar opens sentence building');
  s = levelState(0, WORDS, cards, { '0:listen': true, '0:type': true, '0:grammar': true, '0:build': true });
  assert.ok(s.exam && !s.test, 'sentence building opens exam practice');
  assert.ok(levelState(0, WORDS, cards, { '0:listen': true, '0:type': true, '0:grammar': true, '0:build': true, '0:exam': true }).test, 'exam practice opens the test');

  const done = { '0:listen': true, '0:type': true, '0:grammar': true, '0:build': true, '0:exam': true, '0:test': true };
  assert.ok(levelState(0, WORDS, cards, done).passed);
  const next = levelState(1, WORDS, cards, done);
  assert.ok(next.open && next.lesson && !next.listen, 'passing the test opens the next level at its first lesson');
});

test('a quiz asks 15 different words with three different choices each', () => {
  const words = WORDS.filter((w) => w.level === 0);
  assert.ok(words.length > ROUND);
  const q = quiz(words, ['read', 'listen']);
  assert.equal(q.length, ROUND);
  assert.equal(new Set(q.map((x) => x.word)).size, ROUND);
  assert.equal(quiz(words.slice(0, 5), ['read']).length, 5, 'a small level asks every word');
  assert.deepEqual(q.slice(0, 2).map((x) => x.kind), ['read', 'listen']);
  for (const x of q) {
    assert.equal(new Set(x.choices).size, 3);
    assert.ok(x.choices.includes(x.word));
  }
});

test('typed answers forgive case, punctuation and umlaut spelling, but not the article', () => {
  assert.equal(checkTyped('die mutter', 'die Mutter'), 'right');
  assert.equal(checkTyped('  Der   Fuss ', 'der Fuß'), 'right');
  assert.equal(checkTyped('fuenf', 'fünf'), 'right');
  assert.equal(checkTyped('das Cafe', 'das Café'), 'right');
  assert.equal(checkTyped('das Café', 'das Café'), 'right');
  assert.equal(checkTyped('fünf', 'fünf'), 'right');
  assert.equal(checkTyped('die U Bahn', 'die U-Bahn'), 'right');
  assert.equal(checkTyped('U-Bahn', 'die U-Bahn'), 'article');
  assert.equal(checkTyped("wie gehts", "Wie geht's?"), 'right');
  assert.equal(checkTyped('Mutter', 'die Mutter'), 'article');
  assert.equal(checkTyped('der Mutter', 'die Mutter'), 'article');
  assert.equal(checkTyped('die Vater', 'die Mutter'), 'wrong');
  assert.equal(checkTyped('', 'ja'), 'wrong');
});

test('every level has sentences to build, each a complete sentence with a meaning', () => {
  for (const level of LEVELS) {
    assert.ok(level.sentences.length >= 6, level.title);
    for (const [de, bn] of level.sentences) {
      assert.match(de, /^[A-ZÄÖÜ].*[.?!]$/, de);
      assert.ok(bn && sentenceWords(de).length >= 3, de);
    }
  }
});

test('sentence tiles come shuffled and only the right order counts', () => {
  const s = 'Der Kurs fängt um neun Uhr an.';
  for (let k = 0; k < 20; k++) {
    const t = tiles(s);
    assert.deepEqual([...t].sort(), sentenceWords(s).sort());
    assert.notDeepEqual(t, sentenceWords(s));
  }
  assert.deepEqual(sentenceWords('Die Rechnung, bitte.'), ['Die', 'Rechnung,', 'bitte']);
  assert.ok(builtRight(['Der', 'Kurs', 'fängt', 'um', 'neun', 'Uhr', 'an'], s));
  assert.ok(!builtRight(['Der', 'Kurs', 'um', 'neun', 'Uhr', 'fängt', 'an'], s));
});

test('every level has exam practice, and every question can be answered', () => {
  assert.equal(EXAM.length, LEVELS.length);
  for (const tasks of EXAM) {
    assert.ok(tasks.length >= 1);
    for (const t of tasks) {
      assert.ok(t.part && t.intro && t.questions.length, JSON.stringify(t));
      if (t.listen) assert.ok(t.text, t.part);
      for (const q of t.questions) {
        const [prompt, choices, answer] = q;
        assert.ok(prompt, t.part);
        if (typeof choices === 'string') assert.ok(examRight(q, choices), prompt); // a gap: its own answer counts
        else {
          assert.ok(choices.length >= 2 && new Set(choices).size === choices.length, prompt);
          assert.ok(Number.isInteger(answer) && answer >= 0 && answer < choices.length, prompt);
        }
      }
    }
  }
});

test('exam answers: the right choice, or typed text that matches', () => {
  assert.ok(examRight(['Q', ['a', 'b'], 1], 1));
  assert.ok(!examRight(['Q', ['a', 'b'], 1], 0));
  assert.ok(examRight(['Vorname', 'Rina'], ' rina '));
  assert.ok(examRight(['Anrede', 'Liebe Anna'], 'Liebe Anna,'));
  assert.ok(!examRight(['Alter', '28'], '82'));
});

PAPERS.forEach((MOCK, k) => test(`mock paper ${k + 1} has four parts of 15 points, and every question can be answered`, () => {
  assert.deepEqual(MOCK.map((p) => [p.name, p.minutes]), [['Hören', 20], ['Lesen', 25], ['Schreiben', 20], ['Sprechen', 15]]);
  MOCK.forEach((part, p) => {
    const all = mockQuestions(part, p);
    assert.equal(all.reduce((sum, { q }) => sum + (q.max ?? 1), 0), 15, part.name);
    assert.equal(new Set(all.map((x) => x.key)).size, all.length);
    for (const { t, q } of all) {
      if (t.plays) assert.ok(t.text, t.part);
      if (q.max) assert.ok(q.ask && q.model, JSON.stringify(q));
      else if (Array.isArray(q[1])) assert.ok(new Set(q[1]).size === q[1].length && q[1][q[2]], q[0]);
      else assert.ok(examRight(q, q[1]), q[0]);
    }
  });
  assert.deepEqual(MOCK[0].tasks.map((t) => t.plays), [2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2, 2]);
}));

test('the mock exam is scored out of 100 and needs 60', () => {
  const [MOCK] = PAPERS;
  const given = {};
  const marks = {};
  assert.deepEqual(mockScore(MOCK, given, marks), { parts: [0, 0, 0, 0], points: 0, passed: false }, 'a blank paper');
  MOCK.forEach((part, p) => mockQuestions(part, p).forEach(({ q, key }) => {
    if (q.max) marks[key] = 1; else given[key] = Array.isArray(q[1]) ? q[2] : q[1];
  }));
  assert.deepEqual(mockScore(MOCK, given, marks), { parts: [15, 15, 15, 15], points: 100, passed: true });

  // Listening and reading full, the form full, then the message marks decide it: 35 raw points fail, 36 pass.
  for (const k of Object.keys(marks)) marks[k] = 0;
  assert.equal(mockScore(MOCK, given, marks).passed, false);
  marks['2.1.3'] = 1; // greeting and closing, 1 point
  assert.deepEqual(mockScore(MOCK, given, marks), { parts: [15, 15, 6, 0], points: 60, passed: true });
  marks['2.1.3'] = 0.5;
  assert.equal(mockScore(MOCK, given, marks).points, 59);
});

test('the level test needs 80 percent', () => {
  assert.ok(passed(12, 15));
  assert.ok(!passed(11, 15));
  assert.ok(passed(8, 10) && !passed(7, 10));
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

test('every spoken text has its own recording, and the speakers match the lines', () => {
  const names = new Set([...SPOKEN.keys()].map(audioName));
  assert.equal(names.size, SPOKEN.size, 'two texts share a file name');
  for (const [text, voices] of SPOKEN) {
    assert.match(voices, /^[MF]+$/, text);
    if (text.includes(' — ')) assert.equal(voices.length, text.split(' — ').length, text);
    assert.ok(existsSync(`audio/${audioName(text)}`), `no recording: run tools/make-audio.py for "${text}"`);
  }
  assert.deepEqual(readdirSync('audio').filter((f) => !names.has(f)), [], 'recordings nothing uses');
});

test('the exam pace leaves two weeks for mock exams', () => {
  const now = new Date(2026, 11, 23, 20).getTime();
  assert.deepEqual(pace('2027-02-05', 60, now), { days: 44, perDay: 2 });
  assert.deepEqual(pace('2026-12-30', 10, now), { days: 7, perDay: 10 }, 'close to the exam, everything is left for today');
  assert.deepEqual(pace('2026-12-23', 10, now), { days: 0, perDay: 0 });
  assert.equal(pace('2026-12-20', 10, now).days, -3);
  assert.equal(pace('2027-02-05', 0, now).perDay, 0);
});

test('every town differs, and every file kept for offline use exists', () => {
  assert.equal(new Set(LEVELS.map((l) => l.town)).size, LEVELS.length);
  for (const l of LEVELS) assert.ok(l.town && l.fact, l.title);
  const files = /const FILES = \[([^\]]+)/.exec(readFileSync('sw.js', 'utf8'))[1].match(/'[^']+'/g).map((f) => f.slice(1, -1));
  for (const f of files) assert.ok(existsSync(f), f);
  for (const f of readdirSync('.').filter((x) => x.endsWith('.js') && x !== 'sw.js')) assert.ok(files.includes(f), `${f} is missing from sw.js`);
});

test('grammar comes between typing and sentence building', () => {
  const cards = Object.fromEntries(WORDS.filter((w) => w.level === 0).map((w) => [w.de, {}]));
  const s = levelState(0, WORDS, cards, { '0:listen': true, '0:type': true });
  assert.ok(s.story && s.grammar && !s.build && !s.test);
});

test('numbers in German, and typed answers in either script', () => {
  assert.deepEqual([0, 1, 7, 12, 16, 17, 20, 21, 47, 66, 77, 99].map(numberDe), ['null', 'eins', 'sieben', 'zwölf', 'sechzehn', 'siebzehn', 'zwanzig',
    'einundzwanzig', 'siebenundvierzig', 'sechsundsechzig', 'siebenundsiebzig', 'neunundneunzig']);
  assert.deepEqual(['৪৭', '47', ' 4 7 ', '৪7'].map(typedNumber), [47, 47, 47, 47]);
  assert.ok(Number.isNaN(typedNumber('abc')));
});

test('article tips are never wrong about a word of the course', () => {
  for (const { de } of WORDS.filter((w) => /^(der|die|das) /.test(w.de))) {
    const tip = articleTip(de);
    if (tip) assert.equal(tip[1], de.slice(0, 3), de);
  }
  assert.deepEqual(articleTip('die Wohnung'), ['ung', 'die']);
  assert.equal(articleTip('der Tisch'), null);
});

test('every level has a story, a grammar lesson and a skyline, and their questions can be answered', () => {
  assert.deepEqual([STORIES.length, GRAMMAR.length], [LEVELS.length, LEVELS.length]);
  for (const l of [...LEVELS, { town: 'Berlin' }]) assert.equal(SKYLINES[l.town]?.length, 2, l.town);
  for (const [prompt, choices, answer] of [...STORIES, ...GRAMMAR].flatMap((x) => x.questions ?? x.quiz)) {
    assert.ok(new Set(choices).size === 3 && choices[answer], prompt);
  }
  for (const s of STORIES) for (const [who, de, bn] of s.lines) {
    assert.ok(bn, de);
    assert.equal(SPOKEN.get(de), who === RINA ? 'F' : 'M', `${who} speaks with the wrong voice: ${de}`);
  }
  for (const g of GRAMMAR) for (const p of g.points) if (p.table) for (const r of p.table) assert.equal(r.length, p.table[0].length, p.h);
});

test('every sound example is a word of the course, and letters that sound alike cover the alphabet', () => {
  const words = new Set(WORDS.map((w) => w.de));
  for (const [, , examples] of SOUNDS) for (const de of examples) assert.ok(words.has(de), de);
  assert.equal(new Set(LETTERS.map(([l]) => l)).size, 30);
});
