# জার্মান শিখি (German Shikhi)

German for Bangla speakers, built around the Goethe A1 exam. Everything is explained in simple Bangla.

**Try it:** https://abid-arham.github.io/german-shikhi/

## What works now

The course is a game of 12 levels, one per theme of the Goethe A1 exam (greetings, numbers, family, food, shopping, time, home, town, health, work, free time, services). Level 1 is open; the rest are locked. Inside a level, tasks unlock in order: lessons of 5 words, a listening game, typing the German, building sentences from word tiles, exam-style practice (short ads, signs, phone messages, a form and a message to write), then a level test. Scoring 80% on the test opens the next level. After level 12, a full mock exam opens: listening, reading, writing and speaking, timed like the real one, with 60 of 100 points to pass. Each level also shows the grammar step it teaches and the exam part it prepares for. The full structure is in [docs/a1-framework.md](docs/a1-framework.md).

In a lesson you see a picture, the German and the Bangla meaning, and can hear the word. Then you try to recall the German and say whether you remembered. Words you miss come back before the session ends, and words missed in a game, typing or a test come back in reviews. All 12 levels have their full A1 word lists: 650 words in 130 lessons. Remembered words come back after 1, 3, 7, 14, then 30 days. You earn stars for remembered words, correct answers, finished lessons and passed levels, and a streak counts the days in a row you study. Progress is saved in your browser, so there's no sign-up.

Sound uses the phone's built-in German voice. If a phone has none, it says so and explains how to add one.

## Run it

```bash
npm start   # serves the page on http://localhost:8000
npm test    # checks the review schedule, lessons and level unlocking
```

No install step: it's plain HTML and JavaScript, so it needs no build.

## Plan

[docs/plan.md](docs/plan.md) is the product plan and Bangladesh research from 16 Dec 2026.
