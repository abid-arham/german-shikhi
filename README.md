# জার্মান শিখি (German Shikhi)

German for Bangla speakers, built around the Goethe A1 exam. Everything is explained in simple Bangla, and a button at the top of every page switches it to English. Another one switches between light and dark.

**Try it:** https://germanshikhi.anyosys.com/

## What works now

The course is a journey through 12 German towns, from Frankfurt to Berlin. Each town is a level, one per theme of the Goethe A1 exam (greetings, numbers, family, food, shopping, time, home, town, health, work, free time, services). The first town is open; the rest are locked. Inside a level, tasks unlock in order: lessons of 5 words, a listening game, typing the German, a grammar lesson with questions, building sentences from word tiles, exam-style practice (short ads, signs, phone messages, a form and a message to write), then a level test. Scoring 80% on the test opens the next level. There's also an optional speaking task: record yourself and compare. After level 12 comes Berlin, with a full mock exam in two versions: listening, reading, writing and speaking, timed like the real one, with 60 of 100 points to pass. Each level also shows the exam part it prepares for. The full structure is in [docs/a1-framework.md](docs/a1-framework.md).

In a lesson you see a picture, the German and the Bangla meaning, and can hear the word. Then you try to recall the German and say whether you remembered. Words you miss come back before the session ends, and words missed in a game, typing or a test come back in reviews. All 12 levels have their full A1 word lists: 650 words in 130 lessons. Remembered words come back after 1, 3, 7, 14, then 30 days. You earn stars for remembered words, correct answers, finished lessons and passed levels, and a streak counts the days in a row you study. Progress is saved in your browser, so there's no sign-up.

**The first page** is a landing page for everyone: three words to hear, a question to answer, what's in the course, how it works, the price, the sources and what the app doesn't do. Learners go on from it to their daily plan at `#today`, which is also the first button in the menu.

**The story.** Every town has one episode of a story: Rina, a nurse from Bangladesh, lands in Frankfurt with the wrong suitcase and follows its owner to Berlin. The lines are spoken one by one, a tap shows the Bangla, and three questions follow. An episode opens when the town's lessons are done, and the first one can be played from the front page.

**The practice page** has 12 grammar lessons that cover A1, a guide to the alphabet and the spellings that surprise Bangla speakers, and three games: der/die/das (at your own pace or against the clock), numbers by ear and letters by ear.

Set your exam date and the home screen shows how many lessons a day you need. There's a searchable word book, and a sign you can share when you pass a town.

Every German text the app speaks, including the story, the letters and the numbers 0 to 99, has a recording in `frontend/public/audio/`. If one can't play, the phone's own German voice reads it, and if there's none the text is shown. The site can be installed on a phone, and a town you've opened keeps working without internet.

## How it's organised

| Folder | What it does |
|---|---|
| [frontend/](frontend/) | The course: TypeScript, built with Vite, published on GitHub Pages |
| [backend/](backend/) | Takes payments and signs tickets: Express, Prisma, PostgreSQL |
| [docs/](docs/) | The course framework and the product plan |

The course is written in Bangla. Its English is in `frontend/src/app/language/english/`, listed by the Bangla text, and is only loaded by those who choose it. A text with values in it is written as `` t`${count}টি শব্দ` ``. After adding or changing a Bangla text, add its English there: `npm test` names every text that's missing.

Both halves are split into modules in `src/app/module/`, one folder per part of the product. The files in a module are named after their job:

| File | Holds |
|---|---|
| `<name>.interface.ts` | Its types |
| `<name>.data.ts` | Its texts, words and questions (frontend) |
| `<name>.validation.ts` | What a request must look like (backend) |
| `<name>.service.ts` | Its rules |
| `<name>.page.ts` | What it shows (frontend) |
| `<name>.controller.ts` | How it answers a request (backend) |
| `<name>.route.ts` | Its addresses |

Next to `module/`, `config/` has the settings, `lib/` the connections to the outside (storage, sound, bdapps, database), `utils/` small helpers, and `components/` (frontend) or `middleware/` (backend) what the modules share.

## Run it

**The whole app, with Docker.** This is all you need to try everything, payments included:

```bash
docker compose up     # then open http://localhost:8080, Ctrl+C stops it
```

It builds the latest code at every start, so after a change stop it and start it again. bdapps is a stand-in, no real money moves: [how to pay in the try-out](backend/README.md#try-it-without-accounts). Nothing is published, and only your computer can open it. `docker compose down` removes the containers and keeps the data.

**To work on the code** you need Node 24 or later, and Docker for the payment part. Changes to the course show in the browser at once.

```bash
npm run setup     # once: installs both halves
npm run dev       # the course on http://localhost:5173, without a way to sign up
npm run dev:pay   # the same with sign-up, using a stand-in for bdapps
npm test          # both halves; the backend's tests need its database, which this starts
```

After changing a German text, record it with `frontend/tools/make-audio.py` (the file explains how).

## Publish it

A push to `main` builds `frontend/` and publishes it, see [.github/workflows/pages.yml](.github/workflows/pages.yml). In the repository settings, Pages must be set to **GitHub Actions**.

## Payment

The course is paid from the first lesson, through Robi or Cirkle phone balance (৳5.56 a day, bdapps). Sign-up is built but switched off until the account exists, so until then only gift links open the course: see [backend/README.md](backend/README.md).

## Voices and fonts

The voices are computer-made. Man: [Thorsten-Voice](https://www.thorsten-voice.de/) (CC0) with [Piper](https://github.com/rhasspy/piper). Woman: speaker p229 of the [VCTK corpus](https://datashare.ed.ac.uk/handle/10283/3443) (CC BY 4.0) with [Kyutai Pocket TTS](https://github.com/kyutai-labs/pocket-tts) (CC BY 4.0). Fonts: Baloo Da 2 and Barlow, both under the Open Font License (see `frontend/public/fonts/`).

## Plan

[docs/plan.md](docs/plan.md) is the product plan and Bangladesh research from 16 Dec 2026.
