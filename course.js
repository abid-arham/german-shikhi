// What to study today, and the rewards for it. Pure functions, so they can be tested.
export const LESSON_SIZE = 5;
export const STARS = { remembered: 1, lessonDone: 10, correct: 1, levelPassed: 20 };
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
 * Inside a level, tasks open in order: the lessons, then the listening game, then the level test.
 */
export function levelState(i, words, cards, done) {
  const own = words.filter((w) => w.level === i);
  const lesson = nextLesson(own, cards);
  return {
    open: i === 0 || Boolean(done[`${i - 1}:test`]),
    words: own,
    lesson,
    listen: !lesson,
    test: !lesson && Boolean(done[`${i}:listen`]),
    passed: Boolean(done[`${i}:test`]),
  };
}

/** One question per word, in random order. Each offers the word and two others from the same list. */
export function quiz(words, kinds, rand = Math.random) {
  return shuffle(words, rand).map((word, j) => ({
    word,
    kind: kinds[j % kinds.length],
    choices: shuffle([word, ...shuffle(words.filter((w) => w !== word), rand).slice(0, 2)], rand),
  }));
}

export const passed = (right, total) => right >= Math.ceil(total * PASS);
