// Spaced review with Leitner boxes. A word you remember waits longer each time;
// a word you miss starts again and comes back in the same session.
export const GAPS = [1, 3, 7, 14, 30]; // days

const DAY = 24 * 60 * 60 * 1000;
const midnight = (t) => new Date(t).setHours(0, 0, 0, 0);

/** Returns the word's new state. A new word has no state. */
export function review(card, remembered, now = Date.now()) {
  if (!remembered) return { box: -1, due: now };
  const box = Math.min((card?.box ?? -1) + 1, GAPS.length - 1);
  return { box, due: midnight(now) + GAPS[box] * DAY };
}

export const isDue = (card, now = Date.now()) => card.due <= now;
