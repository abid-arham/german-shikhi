// What to study today, and the rewards for it. Pure functions, so they can be tested.
export const LESSON_SIZE = 5;
export const STARS = { remembered: 1, lessonDone: 10 };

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
