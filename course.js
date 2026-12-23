// What to study today, and the rewards for it. Pure functions, so they can be tested.
export const LESSON_SIZE = 5;
export const STARS = { remembered: 1, lessonDone: 10, correct: 1, levelPassed: 20, mockDone: 20 };
export const PASS = 0.8; // share of test answers needed to open the next level

/** The local calendar day, written as 2026-12-23. */
export const dayOf = (now) => new Date(now).toLocaleDateString('en-CA');

/** The next 5 words never studied, and which lesson they belong to. */
export function nextLesson(words, cards) {
  const first = words.findIndex((w) => !cards[w.de]);
  if (first === -1) return null;
  const number = Math.floor(first / LESSON_SIZE) + 1;
  const end = number * LESSON_SIZE;
  return { number, total: Math.ceil(words.length / LESSON_SIZE), words: words.slice(first, end).filter((w) => !cards[w.de]) };
}

/** The streak after studying today: it grows on a new day right after the last one, and restarts after a gap. */
export function streakAfter({ streak = 0, lastDay } = {}, now) {
  const today = dayOf(now);
  if (lastDay === today) return { streak, lastDay };
  const yesterday = dayOf(new Date(now).setDate(new Date(now).getDate() - 1));
  return { streak: lastDay === yesterday ? streak + 1 : 1, lastDay: today };
}

/** Random order, for cards and answer choices. */
export const shuffle = (a, rand = Math.random) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map(([, x]) => x);

/**
 * Where a level stands. A level opens when the one before it passes its test.
 * Inside a level, tasks open in order: the lessons, listening, typing, grammar, sentence building, exam practice, then the level test.
 */
export function levelState(i, words, cards, done) {
  const own = words.filter((w) => w.level === i);
  const lesson = nextLesson(own, cards);
  return {
    open: i === 0 || Boolean(done[`${i - 1}:test`]),
    words: own,
    lesson,
    say: !lesson, // the story and speaking practice are optional, so nothing waits for them
    story: !lesson,
    listen: !lesson,
    type: !lesson && Boolean(done[`${i}:listen`]),
    grammar: !lesson && ['listen', 'type'].every((t) => done[`${i}:${t}`]),
    build: !lesson && ['listen', 'type', 'grammar'].every((t) => done[`${i}:${t}`]),
    exam: !lesson && ['listen', 'type', 'grammar', 'build'].every((t) => done[`${i}:${t}`]),
    test: !lesson && ['listen', 'type', 'grammar', 'build', 'exam'].every((t) => done[`${i}:${t}`]),
    passed: Boolean(done[`${i}:test`]),
  };
}

/** Each game and test asks this many words, like each part of the Goethe exam (15 questions). */
export const ROUND = 15;
export const sample = (words, rand = Math.random) => shuffle(words, rand).slice(0, ROUND);

/** One question per sampled word. Each offers the word and two others from the whole list. */
export function quiz(words, kinds, rand = Math.random) {
  return sample(words, rand).map((word, j) => ({
    word,
    kind: kinds[j % kinds.length],
    choices: shuffle([word, ...shuffle(words.filter((w) => w !== word), rand).slice(0, 2)], rand),
  }));
}

/** Typed German, made comparable: case, punctuation and extra spaces don't count, and ae/oe/ue/ss stand for ä/ö/ü/ß. */
const plain = (s) => s.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // other accents: Café = Cafe
  .replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const withoutArticle = (s) => s.replace(/^(der|die|das) /, '');

/** 'right', 'article' (the word is right but der/die/das is wrong or missing), or 'wrong'. */
export function checkTyped(typed, de) {
  const [a, b] = [plain(typed), plain(de)];
  const squash = (s) => s.replace(/ /g, ''); // U-Bahn, U Bahn and UBahn all count
  if (squash(a) === squash(b)) return 'right';
  if (a && squash(withoutArticle(a)) === squash(withoutArticle(b))) return 'article';
  return 'wrong';
}

export const passed = (right, total) => right >= Math.ceil(total * PASS);

/** A sentence's words as tiles, without its final . ? or ! (a comma stays on its word). */
export const sentenceWords = (s) => s.replace(/[.?!]$/, '').split(' ');

/** The tiles in random order, never already in the right order. */
export function tiles(sentence, rand = Math.random) {
  const words = sentenceWords(sentence);
  if (new Set(words).size < 2) return words;
  let out;
  do out = shuffle(words, rand); while (out.join(' ') === words.join(' '));
  return out;
}

/** Whether the tiles were put in the right order. Equal words are interchangeable. */
export const builtRight = (chosen, sentence) => chosen.join(' ') === sentenceWords(sentence).join(' ');

/** Whether an exam-practice answer is right: the chosen choice's index, or the typed text for a gap. */
export const examRight = ([, choices, answer], given) =>
  typeof choices === 'string' ? checkTyped(given ?? '', choices) === 'right' : given === answer;

export const MOCK_PASS = 60; // of 100 points, as in the Goethe exam

/** A mock exam part's questions in order, each with the key its answer is saved under. */
export const mockQuestions = (part, p) =>
  part.tasks.flatMap((t, j) => t.questions.map((q, k) => ({ t, q, key: `${p}.${j}.${k}` })));

/**
 * The mock exam's result. `given` holds answers and `marks` the learner's own marks (0, 0.5 or 1), both by question key.
 * Each part is worth 15 raw points, which count as 25 of the 100.
 */
export function mockScore(mock, given, marks) {
  const parts = mock.map((part, p) => mockQuestions(part, p).reduce((sum, { q, key }) =>
    sum + (q.max ? q.max * (marks[key] ?? 0) : Number(examRight(q, given[key]))), 0));
  const points = Math.round(parts.reduce((a, b) => a + b, 0) / 60 * 100);
  return { parts, points, passed: points >= MOCK_PASS };
}

/**
 * Whole days until the exam, and how many lessons a day finish the course in time.
 * The last two weeks are kept free for mock exams.
 */
export function pace(examDay, lessonsLeft, now) {
  const days = Math.round((new Date(`${examDay}T00:00`) - new Date(now).setHours(0, 0, 0, 0)) / 86400000);
  return { days, perDay: days > 0 ? Math.ceil(lessonsLeft / Math.max(1, days - 14)) : 0 };
}

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
/** 0 to 99 in German words. The ones come first: 47 is siebenundvierzig. */
export const numberDe = (x) => (x < 20 ? ONES[x] : `${x % 10 ? `${x % 10 === 1 ? 'ein' : ONES[x % 10]}und` : ''}${TENS[Math.floor(x / 10)]}`);

/** The number typed, in Bangla or Western digits, or NaN. */
export const typedNumber = (s) => Number.parseInt(s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/\s/g, ''), 10);

// Endings that give a noun's article away. Only the ones with no exception in the course.
const ENDINGS = [[/(ung|heit|keit|schaft|tät|ion)$/, 'die'], [/chen$/, 'das'], [/tag$/, 'der']];
/** The ending that tells the article, as [ending, article], or null. */
export function articleTip(de) {
  const [, art] = ENDINGS.find(([end]) => end.test(de)) ?? [];
  return art ? [/(ung|heit|keit|schaft|tät|ion|chen|tag)$/.exec(de)[1], art] : null;
}
