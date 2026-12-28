import { LEVELS, WORDS } from './words.js';
import { GAPS, isDue, review } from './srs.js';
import { LESSON_SIZE, MOCK_PASS, PASS, ROUND, STARS, articleTip, builtRight, checkTyped, dayOf, examRight, levelState, mockQuestions, mockScore, numberDe, pace, passed, quiz, sample, shuffle, streakAfter, tiles, typedNumber } from './course.js';
import { EXAM } from './exam.js';
import { PAPERS } from './mock.js';
import { GRAMMAR } from './grammar.js';
import { RINA, STORIES } from './stories.js';
import { LETTERS, SOUNDS, letterText } from './sounds.js';
import { SKYLINES } from './skylines.js';
import { SPOKEN, audioName } from './audio.js';
import { DAY, DAYS, PAY, PRICE, askServer, readTicket } from './pay.js';

const SITE = 'https://abid-arham.github.io/german-shikhi/';

const KEY = 'german-shikhi:v2';
const state = JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? { cards: {}, stars: 0, streak: 0 };
state.done ??= {}; // finished tasks and passed tests, as '0:listen' and '0:test'
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const n = (x) => x.toLocaleString('bn-BD');
const app = document.getElementById('app');
const nav = document.getElementById('nav');

// ---------- Building blocks ----------

const isGerman = (text) => /[a-zäöü]/i.test(text) && !/[\u0980-\u09ff]/.test(text);

/** Builds an element. Text always goes in as text, never as HTML. German-only text is marked as German for screen readers. */
function h(tag, props = {}, ...children) {
  const el = Object.assign(document.createElement(tag), props);
  if (props?.textContent) el.textContent = String(props.textContent).replace(/([a-zäöüß])-(?=[\u0980-\u09ff])/gi, '$1-\u2060'); // keeps Berlin-এ on one line
  if (props?.textContent && isGerman(props.textContent) && !props.lang) el.lang = 'de';
  el.append(...children.filter((c) => c !== null && c !== undefined));
  return el;
}

const ICONS = {
  sound: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  back: 'M15 5l-7 7 7 7', close: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', play: 'M8 5.5v13l10.5-6.5z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13z', mic: 'M12 3.5a2.8 2.8 0 0 0-2.8 2.8v5a2.8 2.8 0 0 0 5.6 0v-5A2.8 2.8 0 0 0 12 3.5zM6 11.5a6 6 0 0 0 12 0M12 17.5v3',
  stop: 'M7 7h10v10H7z', share: 'M12 15V4M8 7.5L12 3.5l4 4M5 12.5v7h14v-7',
  route: 'M7 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9.5 17.5H14a4 4 0 0 0 4-4V9',
  book: 'M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM5 16.5a3 3 0 0 1 3-3h11',
  ticket: 'M4 7h16v3.5a1.8 1.8 0 0 0 0 3.5V17H4v-3a1.8 1.8 0 0 0 0-3.5zM14 7v10',
  hall: 'M4 9.5v5M7 7v10M17 7v10M20 9.5v5M7 12h10',
  table: 'M4 6h16v12H4zM4 10.5h16M10 6v12', calendar: 'M5 6h14v13H5zM5 10.5h14M9 3.5V8M15 3.5V8',
  phone: 'M8 3.5h8a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM11 17.5h2',
  train: 'M7 4h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 11h14M9 14h.01M15 14h.01M8.5 17l-2 3M15.5 17l2 3',
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}
const button = (label, onclick, { className = '', pic, ...props } = {}) =>
  h('button', { type: 'button', className, onclick, ...props }, pic ? icon(pic) : null, h('span', { textContent: label }));

/** Puts a new screen up. `busy` screens (lessons, tests) hide the menu. */
function show(...children) {
  document.body.classList.remove('wide', 'landing');
  app.replaceChildren(...children.filter((c) => c !== null && c !== undefined));
  scrollTo({ top: 0, behavior: 'instant' });
  app.focus({ preventScroll: true });
}

// ---------- Sound ----------

const player = new Audio();
let soundOver = null; // tells the current sound's caller that it ended or was cut off

const germanVoice = () => ('speechSynthesis' in window ? speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('de')) : undefined);

function hush() {
  player.onerror = player.onended = null;
  player.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  soundOver?.();
}

/** Plays the text's recording. If it can't load, the phone's German voice reads it; if there's none, `onfail` runs. */
function say(text, { slow = false, onend, onfail } = {}) {
  hush();
  const over = () => { if (soundOver === over) { soundOver = null; onend?.(); } };
  soundOver = over;
  player.onended = over;
  player.onerror = () => {
    const voice = germanVoice();
    if (!voice) { onfail?.(); return over(); }
    const u = Object.assign(new SpeechSynthesisUtterance(text), { lang: 'de-DE', voice, rate: slow ? 0.55 : 0.9 });
    u.onend = u.onerror = over;
    setTimeout(over, 30000); // some phones never report the end
    speechSynthesis.speak(u);
  };
  player.defaultPlaybackRate = slow ? 0.7 : 1;
  player.src = `audio/${audioName(text)}`;
  player.play().catch((e) => { if (e.name === 'NotAllowedError') over(); }); // no sound before the first tap; the button still works
}

/** Fetches a level's recordings ahead of time, one by one, so its lessons work without internet. */
let fetching = null;
async function keepOffline(i) {
  if (fetching === i || !navigator.serviceWorker?.controller || navigator.connection?.saveData) return;
  fetching = i;
  const texts = [...level(i).words.map((w) => w.de), ...LEVELS[i].sentences.map(([de]) => de),
    ...STORIES[i].lines.map(([, de]) => de), ...GRAMMAR[i].points.flatMap((p) => p.ex ?? []).map(([de]) => de), ...EXAM[i].filter((t) => t.listen).map((t) => t.text)];
  for (const text of texts) {
    if (fetching !== i) return;
    try { await fetch(`audio/${audioName(text)}`); } catch { fetching = null; return; } // offline: try again next visit
  }
}

// ---------- Pieces used on several screens ----------

const article = (de) => /^(der|die|das) /.exec(de)?.[1] ?? '';
const german = (de, extra = '') => h('div', { className: `de ${article(de)} ${extra}`, lang: 'de', textContent: de });
const listen = (text) => h('div', { className: 'row' },
  button('শুনুন', () => say(text), { className: 'soft', pic: 'sound' }),
  button('ধীরে শুনুন', () => say(text, { slow: true }), { className: 'soft', pic: 'sound' }));
const passage = (text) => h('p', { className: 'passage', lang: 'de', textContent: text });
const verdict = (good, text, ...more) => h('div', { className: `verdict ${good ? 'good' : ''}` }, h('p', { className: 'bn', textContent: text }), ...more);
const spot = () => { const el = h('div'); el.setAttribute('role', 'status'); return el; }; // feedback here is read out by screen readers

/** A yellow German town sign. */
const sign = (town, line, className = '') => h('div', { className: `sign ${className}` },
  h('b', { lang: 'de', textContent: town }), h('span', { textContent: line }));
/** The sign you pass when leaving a town: the next town above, this one crossed out below. */
const leavingSign = (next, town) => {
  const el = h('div', { className: 'sign leaving drop' }, h('div', {}, h('b', { lang: 'de', textContent: `↑ ${next}` })), h('div', {}, h('b', { lang: 'de', textContent: town })));
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `${town} পার হয়েছেন, সামনে ${next}`);
  return el;
};
/** The town's skyline, to stand on its sign. */
function skyline(town) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 400 120');
  svg.setAttribute('class', 'skyline');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of SKYLINES[town]) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  return svg;
}
const onSign = (town, el) => h('div', { className: 'city' }, skyline(town), el);
/** A German sentence with its meaning, to tap and hear. */
const sayRow = (de, bn, pic) => h('button', { type: 'button', className: 'word', onclick: () => say(de) },
  pic ? h('span', { textContent: pic }) : null, h('span', {}, h('b', { className: article(de), lang: 'de', textContent: de }), h('small', { textContent: bn })), icon('sound'));
const townAfter = (i) => LEVELS[i + 1]?.town ?? 'Berlin';

/** Stars and the streak. A streak counts only if the last study day was today or yesterday. */
function stats() {
  const now = Date.now();
  const alive = [dayOf(now), dayOf(new Date(now).setDate(new Date(now).getDate() - 1))].includes(state.lastDay);
  return h('div', { className: 'stats' },
    h('span', { textContent: `⭐ ${n(state.stars)}`, title: 'তারা' }), h('span', { textContent: `🔥 ${n(alive ? state.streak : 0)} দিন`, title: 'টানা কত দিন পড়েছেন' }));
}
const level = (i) => levelState(i, WORDS, state.cards, state.done);

/** The line above a task: a way out, how far along it is, and what it is. */
function progress(label, done, total) {
  const line = h('progress', { value: done, max: total });
  line.setAttribute('aria-label', label);
  const out = h('button', { type: 'button', className: 'soft round', onclick: leave }, icon('close'));
  out.setAttribute('aria-label', 'বের হোন');
  return h('div', { className: 'progress' }, out, line, h('span', { textContent: `${n(done)}/${n(total)}` }),
    h('span', { className: 'small', style: 'grid-column: 1 / -1', textContent: label }));
}

// ---------- The ticket. The first lesson and the first story episode are free. ----------
// ponytail: this lock runs on the phone and the course texts are public files, so someone technical can get around it.
// If that ever costs real money, serve the lessons from server/pay.js to ticket holders only.

const FREE = WORDS.slice(0, LESSON_SIZE);
let ticket = await readTicket(state.ticket);
const paid = () => !PAY.ways.length || ticket?.until > Date.now();
/** Sends a learner without a ticket to the ticket desk. */
const needsTicket = () => !paid() && (go('#plan-more'), true);

async function keepTicket(text) {
  const found = await readTicket(text);
  if (found && found.until >= (ticket?.until ?? 0)) { ticket = found; state.ticket = text; save(); }
  return found;
}
function dropTicket() { ticket = null; delete state.ticket; save(); }

/** A link with a ticket in it: back from paying, or a gift. */
async function openTicket(text) {
  const found = await keepTicket(text);
  history.replaceState(null, '', `#pay-${!found ? 'broken' : found.until > Date.now() ? 'done' : 'ended'}`); // the ticket shouldn't stay in the address
  route();
}

/** A bdapps subscription can be stopped by SMS too, so ask about it once a day. Without internet the ticket still lasts a week. */
async function refreshTicket() {
  if (!PAY.ways.includes('bdapps') || !ticket?.sub || ticket.until - Date.now() > 6 * DAY) return;
  const before = paid();
  try {
    const answer = await askServer('/bdapps/refresh', { ticket: state.ticket });
    if (answer.ended) dropTicket(); else if (answer.ticket) await keepTicket(answer.ticket);
  } catch { return; } // no internet: next visit
  if (before !== paid() && !session) route();
}

const daysLeft = () => Math.ceil((ticket.until - Date.now()) / DAY);
const dateBn = (time) => new Date(time).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
/** On the first page: the ticket ends soon, or has ended. A bdapps subscription renews itself, so it isn't mentioned while it runs. */
function ticketNote() {
  if (!PAY.ways.length || !ticket || (paid() && (ticket.sub || daysLeft() > 3))) return null;
  return h('a', { className: 'note', href: '#plan', textContent: paid() ? `টিকিটের আর ${n(daysLeft())} দিন বাকি। এখন নবায়ন করলেও বাকি দিনগুলো থাকবে।` : 'আপনার টিকিটের মেয়াদ শেষ। শেখা শব্দ ঝালাই করতে পারবেন, নতুন পাঠের জন্য টিকিট নিন।' });
}

const PAY_NOTES = {
  more: 'এই অংশ থেকে টিকিট লাগবে। শেখা শব্দ আর তারা সব থাকবে, টিকিট নিয়ে ঠিক এখান থেকেই শুরু করবেন।',
  done: 'টিকিট চালু হয়েছে। শুভ যাত্রা!',
  cancel: 'পেমেন্ট বাতিল হয়েছে। কোনো টাকা কাটা হয়নি।',
  failed: 'পেমেন্ট হয়নি। আবার চেষ্টা করতে পারেন। bKash থেকে টাকা কাটার মেসেজ পেয়ে থাকলে আবার টাকা না দিয়ে নিচে TrxID দিয়ে টিকিট নিন।',
  wait: 'bKash থেকে নিশ্চিত উত্তর আসেনি। আবার টাকা দেবেন না, আগে নিচের বোতামে যাচাই করুন।',
  ended: 'এই টিকিটের মেয়াদ শেষ।',
  broken: 'এই টিকিট ঠিক নেই। পুরো লিংকটি কপি হয়েছে কি না দেখুন।',
  phones: 'এই টিকিট ৫ বার চালু করা হয়ে গেছে, আর করা যাবে না।',
};
const REFUSALS = {
  offline: 'ইন্টারনেট সংযোগ নেই, অথবা সার্ভারে পৌঁছানো যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।',
  busy: 'bKash-এর সঙ্গে সংযোগ হচ্ছে না। আধা ঘণ্টা পরে আবার চেষ্টা করুন।',
  phone: 'নম্বরটি ঠিক নেই। ০১ দিয়ে শুরু ১১ সংখ্যার নম্বর দিন।',
  code: 'কোডটি মেলেনি। SMS দেখে আবার লিখুন।',
  refused: 'এই নম্বরে চালু করা যায়নি। Robi বা Airtel নম্বর কি না দেখুন।',
  'slow-down': 'অনেকবার চেষ্টা হয়েছে। এক ঘণ্টা পরে আবার চেষ্টা করুন।',
  'not-found': 'এই TrxID আর নম্বরের কোনো টিকিট পাওয়া যায়নি। bKash-এর মেসেজ দেখে মিলিয়ে নিন।',
  ended: PAY_NOTES.ended,
  phones: PAY_NOTES.phones,
  server: 'কিছু একটা কাজ করেনি। একটু পরে আবার চেষ্টা করুন।',
};
const latinDigits = (text) => text.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));

/** Where a ticket is bought, seen, stopped or brought back. */
function ticketDesk() {
  if (!PAY.ways.length) return [h('p', { className: 'note', textContent: 'পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে খোলা।' })];
  const answer = spot();
  /** A form that waits for the server and explains a refusal under the desk. */
  const form = (label, fields, work, className = 'main') => {
    const send = h('button', { className, textContent: label });
    return h('form', { className: 'list', onsubmit: async (e) => {
      e.preventDefault();
      send.disabled = true;
      answer.replaceChildren(h('p', { className: 'hint', textContent: 'একটু অপেক্ষা করুন…' }));
      try { await work(); answer.replaceChildren(); } catch (error) { answer.replaceChildren(h('p', { className: 'note', textContent: REFUSALS[error.message] ?? REFUSALS.server })); }
      send.disabled = false;
    } }, ...fields, send);
  };
  const field = (label, props) => {
    const input = h('input', { required: true, autocomplete: 'off', ...props });
    return [h('label', {}, h('span', { textContent: label }), input), () => latinDigits(input.value.trim())];
  };
  const opened = async (text) => { await keepTicket(text); go(paid() ? '#pay-done' : '#plan'); };

  const bkash = (label) => form(label, [], async () => { location.assign((await askServer('/bkash/start', { ticket: state.ticket })).url); });
  const bkashNote = () => h('p', { className: 'small center', textContent: `একবার দিলে ${n(DAYS)} দিন। নিজে থেকে আবার টাকা কাটে না।` });
  const restore = () => {
    const [trxField, trx] = field('bKash মেসেজের TrxID', { name: 'trx', autocapitalize: 'characters', spellcheck: false, maxLength: 20 });
    const [walletField, wallet] = field('যে নম্বর থেকে টাকা দিয়েছেন, তার শেষ ৪ সংখ্যা', { name: 'wallet', inputMode: 'numeric', maxLength: 4 });
    return h('details', {}, h('summary', { textContent: 'আগেই টাকা দিয়েছেন? টিকিট ফিরিয়ে আনুন' }), h('div', { className: 'inside' },
      form('টিকিট ফিরিয়ে আনুন', [trxField, walletField], async () => opened((await askServer('/restore', { trx: trx(), wallet: wallet() })).ticket), 'soft')));
  };
  const balance = () => {
    const [phoneField, phone] = field('Robi বা Airtel নম্বর', { type: 'tel', name: 'phone', autocomplete: 'tel', maxLength: 16 });
    const box = h('div', { className: 'inside list' }, h('p', { textContent: 'ফোনের ব্যালেন্স থেকে প্রতিদিন ৳৫ কাটবে, যতদিন আপনি বন্ধ না করেন। বন্ধ করার বোতাম এই পাতাতেই থাকবে।' }),
      form('SMS-এ কোড নিন', [phoneField], async () => {
        const { ref } = await askServer('/bdapps/request', { phone: phone() });
        const [codeField, code] = field('SMS-এ আসা কোড', { name: 'code', inputMode: 'numeric', autocomplete: 'one-time-code', maxLength: 8 });
        box.replaceChildren(form('দিনে ৳৫-এ চালু করুন', [codeField], async () => opened((await askServer('/bdapps/verify', { ref, code: code() })).ticket)));
        box.querySelector('input').focus();
      }));
    return h('details', { open: PAY.ways.length === 1 }, h('summary', { textContent: 'ফোনের ব্যালেন্স থেকে: দিনে ৳৫' }), box);
  };

  if (ticket?.sub) {
    const stop = form('সাবস্ক্রিপশন বন্ধ করুন', [], async () => { await askServer('/bdapps/stop', { ticket: state.ticket }); dropTicket(); route(); }, 'soft');
    return [h('section', { className: 'card list' }, h('h2', { textContent: 'আপনার টিকিট' }),
      h('p', { textContent: paid() ? 'সাবস্ক্রিপশন চালু আছে। প্রতিদিন ফোনের ব্যালেন্স থেকে ৳৫ কাটে।' : 'সাবস্ক্রিপশন এখনো চালু দেখাচ্ছে না। ফোনে ব্যালেন্স আছে কি না দেখুন, তারপর আবার যাচাই করুন।' }),
      paid() ? '' : form('আবার যাচাই করুন', [], async () => {
        const result = await askServer('/bdapps/refresh', { ticket: state.ticket });
        if (result.ended) dropTicket();
        if (result.ticket) await opened(result.ticket); else route();
      }), stop), answer];
  }
  if (paid()) return [h('section', { className: 'card list' }, h('h2', { textContent: 'আপনার টিকিট' }),
    h('p', {}, h('b', { textContent: `${dateBn(ticket.until)} পর্যন্ত` }), `, আর ${n(daysLeft())} দিন।`),
    ticket.trx ? h('p', { className: 'small', textContent: `TrxID: ${ticket.trx}। অন্য ফোনে টিকিট আনতে এটি লাগবে।` }) : ''),
  ...(PAY.ways.includes('bkash') ? [bkash(`আরও ${n(DAYS)} দিন যোগ করুন: ৳${n(PRICE)}`), bkashNote()] : []), answer];
  return [...(PAY.ways.includes('bkash') ? [bkash(`bKash-এ ${n(DAYS)} দিনের টিকিট: ৳${n(PRICE)}`), bkashNote()] : []),
    PAY.ways.includes('bdapps') ? balance() : null, answer, PAY.ways.includes('bkash') ? restore() : null];
}

// ---------- Pages. Each has an address, so the phone's Back button works. ----------

let queue = [];
let session = null;
let tidy = () => {}; // stops what the current screen left running (a clock, the microphone)

function route() {
  tidy();
  tidy = () => {};
  hush();
  session = null;
  if (location.hash.startsWith('#ticket=')) return openTicket(location.hash.slice(8));
  const [page, i, ...rest] = location.hash.slice(1).split('-');
  if ((['grammar', 'sounds'].includes(page) || (page === 'mock' && !state.mock)) && needsTicket()) return; // a mock exam that has begun can be finished
  const busy = page === 'mock';
  document.body.classList.toggle('busy', busy);
  nav.hidden = busy;
  for (const a of nav.children) a.toggleAttribute('aria-current', a.hash.slice(1) === ({ level: 'today', grammar: 'practice', sounds: 'practice', pay: 'plan' }[page] ?? page));
  if (page === 'level' && LEVELS[i - 1] && level(i - 1).open) return levelScreen(i - 1);
  if (!page || page === 'welcome') return landing();
  if (page === 'practice') return practice();
  if (page === 'grammar' && GRAMMAR[i - 1]) return grammarPage(i - 1);
  if (page === 'sounds') return soundsPage();
  if (page === 'words') return wordBook();
  if (page === 'plan') return plan(i);
  if (page === 'pay') return plan(i, rest.join('-'));
  if (page === 'mock') return mock();
  if (page !== 'today') history.replaceState(null, '', '#today'); // #play after a reload, or an unknown address
  home();
}
const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
/** Starts a lesson, game or test over the current page. Going back leaves it. */
function begin(details) {
  if (['', '#welcome'].includes(location.hash)) history.pushState(null, '', '#today'); // leaving leads to the daily plan, not back to the landing page
  history.pushState(null, '', '#play');
  document.body.classList.add('busy');
  nav.hidden = true;
  session = details;
}
const leave = () => history.back();
/** Leaves the finished session, then starts another one from the page below it. */
const thenStart = (fn) => { history.back(); addEventListener('popstate', () => setTimeout(fn), { once: true }); };

/** The next thing to do on the route, or null when everything is done. */
function nextStep() {
  const i = LEVELS.findIndex((_, k) => !level(k).passed);
  if (i === -1) return null;
  const s = level(i);
  if (s.lesson) return { i, free: s.lesson.words.every((w) => FREE.includes(w)), label: `পাঠ ${n(s.lesson.number)}: ${s.lesson.words[0].topic}`, start: () => start([], s.lesson.words, i) };
  const task = TASKS.find((t) => t.id !== 'say' && s[t.id] && !state.done[`${i}:${t.id}`]);
  return { i, label: task.id === 'story' ? `গল্প: ${STORIES[i].title}` : task.label, start: () => task.start(i) };
}

/** The route from Frankfurt to Berlin, with the towns that are open. */
function routeMap() {
  const mockOpen = !nextStep();
  const stops = LEVELS.map((lv, i) => {
    const s = level(i);
    const learned = s.words.filter((w) => state.cards[w.de]).length;
    const kind = s.passed ? 'passed' : s.open ? 'now' : '';
    const status = s.passed ? 'পাস' : s.open ? `${n(learned)}/${n(s.words.length)} শব্দ` : '';
    return h('li', { className: `stop ${kind}` },
      h('span', { className: 'dot' }, icon(s.passed ? 'check' : s.open ? 'train' : 'lock')),
      h('button', { type: 'button', className: 'town', disabled: !s.open, onclick: () => go(`#level-${i + 1}`) },
        h('span', {}, h('b', { lang: 'de', textContent: lv.town }), h('small', { textContent: `লেভেল ${n(i + 1)} · ${lv.title}` })),
        h('span', { textContent: status })));
  });
  stops.push(h('li', { className: `stop ${mockOpen ? 'now' : ''}` },
    h('span', { className: 'dot' }, icon(mockOpen ? 'train' : 'lock')),
    h('button', { type: 'button', className: 'town', disabled: !mockOpen, onclick: () => go('#mock') },
      h('span', {}, h('b', { lang: 'de', textContent: 'Berlin' }), h('small', { textContent: 'শেষ স্টেশন · Goethe A1 মক পরীক্ষা' })),
      h('span', { textContent: state.mock ? 'চলছে' : state.mockBest !== undefined ? `সেরা ${n(state.mockBest)}` : '' }))));

  return h('section', { className: 'list' }, h('h2', { textContent: 'যাত্রাপথ' }), h('ol', { className: 'route' }, ...stops));
}

/** The daily plan at #today: what to do next, and the route. Someone who hasn't started yet gets the landing page. */
function home() {
  if (!Object.keys(state.cards).length) return landing();
  const step = nextStep();
  const due = WORDS.filter((w) => state.cards[w.de] && isDue(state.cards[w.de], Date.now()));
  const today = h('section', { className: 'today' },
    h('h2', { textContent: step ? `আজকের যাত্রা: ${LEVELS[step.i].town}` : 'আপনি Berlin-এ! এবার মক পরীক্ষা।' }),
    step ? button(step.label, step.start, { className: 'main', pic: paid() || step.free ? 'play' : 'lock' })
      : button('মক পরীক্ষা দিন', () => go('#mock'), { className: 'main', pic: 'play' }),
    due.length ? button(`${n(due.length)}টি পুরোনো শব্দ ঝালাই করুন`, () => start(due, [], null), { className: 'review' }) : null,
    ticketNote(), examDay());
  show(
    h('div', { className: 'side' }, h('header', { className: 'top' }, h('span', { className: 'title', textContent: 'জার্মান শিখি' }), stats()), today,
      button('কোর্সের পরিচিতি দেখুন', () => go(''), { className: 'plain' })),
    routeMap());
  document.body.classList.add('wide');
}

/** One question from the first town, answered on the spot. It isn't saved. */
function tryQuestion() {
  const [prompt, choices, answer] = EXAM[0][0].questions[1];
  const feedback = spot();
  const buttons = choices.map((text, k) => button(text, () => {
    buttons.forEach((b, m) => { b.disabled = true; if (m === answer) b.className = 'right'; });
    if (k !== answer) buttons[k].className = 'wrong';
    feedback.replaceChildren(verdict(k === answer, k === answer ? 'ঠিক!' : 'হয়নি। সবুজটি ঠিক।', h('p', { textContent: 'প্রশ্ন ছিল: আপনি কোথা থেকে এসেছেন? উত্তর: আমি বাংলাদেশ থেকে এসেছি।' })));
  }, { className: 'soft' }));
  return h('div', { className: 'card list' }, h('h3', { textContent: 'কোর্সের একটি প্রশ্ন' }),
    h('p', { className: 'prompt', textContent: prompt }), h('div', { className: 'list' }, ...buttons), feedback);
}

/** What the course is, for whom and at what price. The first page for everyone. Counts come from the course itself. */
function landing() {
  const fresh = !Object.keys(state.cards).length;
  const step = nextStep();
  const free = !PAY.ways.length;
  const lessons = LEVELS.reduce((sum, lv) => sum + lv.lessons.length, 0);
  const startButton = () => (fresh ? button('প্রথম ৫টি শব্দ শিখুন', step.start, { className: 'main', pic: 'play' }) : button('পড়া চালিয়ে যান', () => go('#today'), { className: 'main', pic: 'play' }));
  const part = (title, className, ...children) => h('section', { className: `part ${className}` }, h('h2', { textContent: title }), ...children);

  const words = h('div', { className: 'card list' }, h('h3', { textContent: 'চাপ দিয়ে শুনুন' }),
    h('div', { className: 'tries' }, ...['der Apfel', 'die Milch', 'das Brot'].map((de) => {
      const w = WORDS.find((x) => x.de === de);
      return h('button', { type: 'button', className: 'soft', onclick: () => say(de) }, h('span', { className: 'pic', textContent: w.pic }),
        h('b', { className: article(de), lang: 'de', textContent: de }), h('span', { textContent: w.bn }));
    })),
    h('p', { textContent: 'জার্মানে প্রতিটি জিনিসের আগে der, die বা das বসে। এখানে der নীল, die লাল আর das সবুজ, যেন চোখে দেখেই মনে থাকে।' }));

  const tasks = part('এখনই চেষ্টা করুন', 'try', words, tryQuestion(), storyTeaser());
  const problems = part('একা জার্মান শেখা যেখানে আটকে যায়', 'why', h('dl', {}, ...[
    ['“আজ কী পড়ব?”', 'অ্যাপ খুললেই একটি বোতামে আজকের পাঠ। শেষ হলে পরেরটি খোলে, খুঁজতে হয় না।'],
    ['“কাল শিখেছি, আজ ভুলে গেছি।”', `শেখা শব্দ ${GAPS.map(n).join(', ')} দিন পর আবার সামনে আসে। ভুল হলে আগেই ফিরে আসে।`],
    ['“পরীক্ষায় আসলে কী আসে?”', 'প্রতিটি শহরে পরীক্ষার ধাঁচের প্রশ্ন থাকে: ছোট বিজ্ঞাপন, সাইনবোর্ড, ফোনের মেসেজ, ফর্ম।'],
    ['“ব্যাখ্যা তো সব ইংরেজিতে।”', 'এখানে সব ব্যাখ্যা সহজ বাংলায়। ইংরেজি না জানলেও চলবে।'],
  ].map(([q, a]) => h('div', {}, h('dt', { textContent: q }), h('dd', { textContent: a })))));
  const features = part('কোর্সে যা আছে', 'has', h('ul', {}, ...[
    ['book', `${n(WORDS.length)}টি শব্দ, ${n(lessons)}টি ছোট পাঠ`, 'ছবি, অর্থ আর উচ্চারণসহ। এক পাঠে মাত্র ৫টি শব্দ।'],
    ['sound', `${n(STORIES.length)} পর্বের গল্প`, 'রিনার সঙ্গে শহরে শহরে ঘুরে শুনুন মানুষ কীভাবে কথা বলে।'],
    ['table', `${n(GRAMMAR.length)}টি ব্যাকরণ পাঠ`, 'A1-এর ব্যাকরণ, ছক আর উদাহরণ দিয়ে বোঝানো।'],
    ['mic', 'বলে দেখুন', 'নিজের কণ্ঠ রেকর্ড করে মিলিয়ে নিন। রেকর্ডিং ফোনের বাইরে যায় না।'],
    ['hall', `উচ্চারণের গাইড আর ${n(Object.keys(GAMES).length)}টি গেম`, 'বর্ণ, সংখ্যা আর der, die, das-এর অনুশীলন।'],
    ['train', `${n(PAPERS.length)}টি পুরো মক পরীক্ষা`, `শোনা, পড়া, লেখা, বলা। আসল পরীক্ষার মতো সময় ধরে, পাস ${n(MOCK_PASS)} নম্বরে।`],
    ['calendar', 'পরীক্ষার দিন গোনা', 'তারিখ দিন, দিনে কয়টি পাঠ করতে হবে অ্যাপ বলে দেবে।'],
    ['phone', 'ইন্টারনেট ছাড়াও', 'একবার খোলা শহর পরে ইন্টারনেট ছাড়াও পড়া যায়।'],
  ].map(([pic, title, text]) => h('li', {}, icon(pic), h('div', {}, h('h3', { textContent: title }), h('p', { textContent: text }))))));
  const how = h('section', { className: 'part how' },
    h('div', {}, h('h2', { textContent: 'যেভাবে এগোবেন' }), h('ol', { className: 'steps' }, ...[
      ['শব্দ শিখুন', 'Frankfurt থেকে শুরু। শুনুন, মনে করুন, মিলিয়ে নিন।'],
      ['অনুশীলন করুন', 'শুনে বাছুন, লিখে দেখুন, ব্যাকরণ শিখুন, বাক্য সাজান।'],
      ['শহরের পরীক্ষা দিন', `${n(PASS * 100)}% ঠিক হলে পরের শহর খুলবে। না হলে আবার দেওয়া যায়।`],
      ['Berlin-এ পৌঁছান', `${n(LEVELS.length)}টি শহর পেরিয়ে পুরো মক পরীক্ষা।`],
    ].map(([title, text]) => h('li', {}, h('h3', { textContent: title }), h('p', { textContent: text }))))),
    routeMap());
  const price = part('খরচ', 'cost', h('div', { className: 'ticket' },
    h('header', { lang: 'de' }, h('span', { textContent: 'MONATSKARTE' }), h('span', { textContent: 'Deutsch A1' })),
    h('div', { className: 'fare' }, h('b', { textContent: free ? 'বিনা মূল্যে' : `৳${n(PRICE)}` }), h('p', { textContent: free ? 'এখন পুরো কোর্স খোলা' : `${n(DAYS)} দিনের জন্য` })),
    h('div', { className: 'tear' }),
    h('div', { className: 'list inside' }, h('p', { textContent: free ? 'পেমেন্ট এখনো চালু হয়নি। কার্ড, ফোন নম্বর বা অ্যাকাউন্ট কিছুই লাগে না।' : 'প্রথম পাঠ আর গল্পের প্রথম পর্ব বিনা মূল্যে, অ্যাকাউন্ট ছাড়াই। ভালো লাগলে তারপর টিকিট নিন।' }),
      startButton(), h('a', { href: '#plan', textContent: 'প্ল্যানের বিস্তারিত' }))));
  const sources = part('কোন তথ্য কোথা থেকে', 'from', h('dl', {}, ...[
    ['পরীক্ষার কাঠামো', h('span', {}, 'Goethe-Institut-এর প্রকাশিত ', h('a', { href: 'https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf', target: '_blank', rel: 'noopener', textContent: 'A1 পরীক্ষার হ্যান্ডবুক' }), ' ধরে সাজানো।')],
    ['শব্দ আর প্রশ্ন', 'হ্যান্ডবুকের বিষয়গুলো ধরে আমাদের নিজেদের লেখা। আসল পরীক্ষার প্রশ্ন নয়।'],
    ['কণ্ঠ', 'কম্পিউটারে তৈরি, কোনো শিক্ষকের রেকর্ডিং নয়।'],
    ['আপনার অগ্রগতি', 'এই ফোনেই থাকে, কোথাও পাঠানো হয় না।'],
  ].map(([what, where]) => h('div', {}, h('dt', { textContent: what }), h('dd', {}, where)))));
  const limits = part('যা আমরা করি না', 'not', h('ul', {}, ...[
    'পাসের নিশ্চয়তা দিই না। মক পরীক্ষায় বুঝবেন কতটা তৈরি।',
    'শিক্ষকের মতো আপনার বলা আর লেখা শুধরে দিই না।',
    'সার্টিফিকেট দিই না। সেটি পরীক্ষা দিয়ে নিতে হয়।',
    'আমরা Goethe-Institut-এর অংশ নই।',
  ].map((text) => h('li', {}, icon('close'), h('span', { textContent: text })))));
  const questions = part('সাধারণ প্রশ্ন', 'faq', h('div', { className: 'list' },
    question('কোর্সটি কার জন্য?', 'যাঁরা বাংলা জানেন, জার্মান একেবারে শূন্য থেকে শিখতে চান বা Goethe A1 পরীক্ষা দেবেন।'),
    question('কিছু ইনস্টল করতে হবে?', 'না, ব্রাউজারেই চলে। চাইলে ফোনের হোম স্ক্রিনে রাখতে পারেন।'),
    ...commonQuestions()));

  const links = [['কোর্সে কী আছে', features], ['কীভাবে চলে', how], ['খরচ', price], ['প্রশ্ন', questions]];
  show(
    h('header', { className: 'top' }, h('span', { className: 'title', textContent: 'জার্মান শিখি' }),
      h('div', { className: 'jump' }, ...links.map(([label, to]) => button(label, () => to.scrollIntoView(), { className: 'plain' })))),
    h('section', { className: 'hero' },
      onSign('Berlin', leavingSign('Berlin', 'Dhaka')),
      h('div', {}, h('h1', { textContent: 'শূন্য থেকে জার্মান A1, পুরোটাই বাংলায়' }),
        h('p', { textContent: 'প্রতিটি লেভেল জার্মানির একটি শহর। শব্দ, উচ্চারণ, বাক্য আর পরীক্ষার অনুশীলন শেষ করে পরের শহরে যান। শেষ স্টেশন Berlin, সেখানে পুরো মক পরীক্ষা।' }),
        startButton(),
        h('p', { className: 'small', textContent: `${free ? 'এখন বিনা মূল্যে। ' : `প্রথম পাঠ বিনা মূল্যে, এরপর ${n(DAYS)} দিনে ৳${n(PRICE)}। `}ইনস্টল বা অ্যাকাউন্ট লাগে না।` }))),
    tasks, problems, features, how, price, sources, limits, questions,
    h('section', { className: 'today last' }, h('h2', { textContent: 'Frankfurt থেকে Berlin। শুরু হোক ৫টি শব্দ দিয়ে।' }), startButton()),
    h('footer', { className: 'small' }, CREDITS));
  document.body.classList.add('landing');
}

/** The first episode is open to everyone, before any lesson. */
const storyTeaser = () => h('section', { className: 'card list' },
  h('h2', { textContent: 'গল্পে গল্পে জার্মান' }),
  h('p', {}, h('b', { textContent: 'রিনার স্যুটকেস। ' }), 'ভুল স্যুটকেস হাতে Frankfurt-এ নেমেছেন রিনা। মালিককে খুঁজতে ঘুরতে হবে ১২টি শহর। প্রতি শহরে একটি পর্ব।'),
  button('প্রথম পর্ব শুনুন', () => startStory(0), { pic: 'sound' }));

/** The exam countdown: how many lessons a day finish the course in time. */
function examDay() {
  const input = h('input', { type: 'date', name: 'exam-day', value: state.examDay ?? '', min: dayOf(Date.now()), onchange: () => {
    if (input.value) state.examDay = input.value; else delete state.examDay;
    save();
    route();
  } });
  const edit = h('label', { hidden: true }, h('span', { textContent: 'পরীক্ষার তারিখ' }), input);
  const reveal = (label) => button(label, (e) => { edit.hidden = false; e.currentTarget.hidden = true; input.focus(); }, { className: 'plain' });
  if (!state.examDay) return h('div', {}, reveal('পরীক্ষার তারিখ ঠিক করুন'), edit);
  const left = LEVELS.reduce((sum, _, i) => { const s = level(i); return sum + (s.lesson ? s.lesson.total - s.lesson.number + 1 : 0); }, 0);
  const { days, perDay } = pace(state.examDay, left, Date.now());
  const text = days < 0 ? 'পরীক্ষার তারিখ পেরিয়ে গেছে।' : days === 0 ? 'আজ আপনার পরীক্ষা। Viel Erfolg!'
    : `পরীক্ষার ${n(days)} দিন বাকি।${!left ? ' সব পাঠ শেষ, এবার মক পরীক্ষা দিন।' : perDay > 10 ? ' সব পাঠ শেষ করার সময় নেই। শেখা শব্দ ঝালাই করুন আর মক পরীক্ষা দিন।' : ` দিনে ${n(perDay)}টি পাঠ করলে সময়মতো শেষ হবে।`}`;
  return h('div', {}, h('p', { textContent: text }), reveal('তারিখ বদলান'), edit);
}

/** What a level asks after its lessons, in order. `opens` is what finishing it unlocks. */
const TASKS = [
  { id: 'story', icon: '🧳', label: 'গল্প', start: (i) => startStory(i) },
  { id: 'say', icon: '🗣️', label: 'বলে দেখুন', start: (i) => startSay(i) },
  { id: 'listen', icon: '🎧', label: 'শুনে বাছুন', start: (i) => startQuiz(i, 'listen'), opens: 'এবার লিখে দেখার পালা।' },
  { id: 'type', icon: '✍️', label: 'লিখে দেখুন', start: (i) => startTyping(i), opens: 'এবার ব্যাকরণের পালা।' },
  { id: 'grammar', icon: '📐', label: 'ব্যাকরণ', start: (i) => go(`#grammar-${i + 1}`), opens: 'এবার বাক্য সাজানোর পালা।' },
  { id: 'build', icon: '🧩', label: 'বাক্য সাজান', start: (i) => startBuild(i), opens: 'এবার পরীক্ষার মতো অনুশীলনের পালা।' },
  { id: 'exam', icon: '📝', label: 'পরীক্ষার মতো অনুশীলন', start: (i) => startExam(i), opens: 'এবার লেভেল পরীক্ষা দিতে পারেন।' },
  { id: 'test', icon: '🏆', label: 'লেভেল পরীক্ষা', start: (i) => startQuiz(i, 'test') },
];
/** A row in a task list: a tick when done, a lock when not open yet. */
const taskRow = (label, { done, open, onclick, again = false }) =>
  h('button', { type: 'button', className: `task ${done ? 'done' : open ? '' : 'soft'}`, disabled: !open || (done && !again), onclick },
    h('span', { textContent: label }), icon(done ? 'check' : open ? 'play' : 'lock'));

/** One town: what it teaches, and its tasks in order. */
function levelScreen(i) {
  const lv = LEVELS[i];
  const s = level(i);
  const current = s.lesson?.number;
  if (paid()) keepOffline(i);
  const lessons = lv.lessons.map(([topic], j) => taskRow(`${n(j + 1)}. ${topic}`, {
    done: !current || j + 1 < current, open: j + 1 === current, onclick: () => start([], s.lesson.words, i) }));
  show(
    h('div', { className: 'side' },
      h('header', { className: 'top' }, button('যাত্রাপথ', () => go('#today'), { className: 'plain', pic: 'back' }), stats()),
      onSign(lv.town, sign(lv.town, `লেভেল ${n(i + 1)} · ${lv.title}`)),
      h('p', { className: 'center', textContent: lv.fact }),
      h('div', { className: 'card' }, h('h2', { textContent: 'ব্যাকরণ' }), h('p', { textContent: lv.grammar }),
        button('পুরোটা পড়ুন', () => go(`#grammar-${i + 1}`), { className: 'plain' })),
      h('div', { className: 'card' }, h('h2', { textContent: 'পরীক্ষার কোন অংশের প্রস্তুতি' }), h('p', { textContent: lv.exam }))),
    h('section', { className: 'list' },
      ...(current ? [h('h2', { textContent: 'পাঠ' }), ...lessons]
        : [h('details', {}, h('summary', { textContent: `${n(lessons.length)}টি পাঠ শেষ` }), h('div', { className: 'list inside' }, ...lessons))]),
      h('h2', { textContent: 'অনুশীলন' }),
      // The story, grammar, speaking and the test can be repeated.
      ...TASKS.map((t) => taskRow(`${t.icon} ${t.label}${t.id === 'story' ? `: ${STORIES[i].title}` : t.id === 'say' ? ' (ঐচ্ছিক)' : t.id === 'test' ? ` (${n(PASS * 100)}% লাগবে)` : ''}`, {
        done: Boolean(state.done[`${i}:${t.id}`]), open: s[t.id], again: ['story', 'say', 'grammar', 'test'].includes(t.id), onclick: () => t.start(i) }))));
  document.body.classList.add('wide');
}

/** Every word of the course, to look up and hear. */
function wordBook() {
  const row = (w) => sayRow(w.de, w.bn, w.pic);
  const results = h('div', { className: 'list' });
  const open = paid() ? WORDS : WORDS.filter((w) => state.cards[w.de] || FREE.includes(w)); // what you've learned stays yours
  const draw = () => {
    const find = search.value.trim().toLowerCase();
    const found = find ? open.filter((w) => w.de.toLowerCase().includes(find) || w.bn.includes(find)) : [];
    if (find) results.replaceChildren(found.length ? h('div', { className: 'card', style: 'padding: 0' }, ...found.map(row))
      : h('p', { className: 'hint', textContent: paid() ? 'এই শব্দটি A1 তালিকায় নেই।' : 'আপনার শেখা শব্দের মধ্যে এটি নেই।' }));
    else if (!paid()) results.replaceChildren(h('div', { className: 'card', style: 'padding: 0' }, ...open.map(row)), button('সব শব্দ খুলুন', needsTicket, { className: 'main', pic: 'ticket' }));
    else results.replaceChildren(...LEVELS.map((lv, i) => {
      const box = h('details', {}, h('summary', { textContent: `${lv.icon} ${lv.title} (${n(level(i).words.length)}টি)` }));
      box.addEventListener('toggle', () => { if (box.open && box.children.length === 1) box.append(...level(i).words.map(row)); });
      return box;
    }));
  };
  const search = h('input', { type: 'search', name: 'search', placeholder: 'জার্মান বা বাংলায় খুঁজুন', oninput: draw });
  search.setAttribute('aria-label', 'শব্দ খুঁজুন');
  draw();
  const learned = Object.keys(state.cards).length;
  show(h('h1', { textContent: 'শব্দের খাতা' }), h('p', { textContent: `৬৫০টি A1 শব্দ। আপনি শিখেছেন ${n(learned)}টি। চাপ দিলে উচ্চারণ শুনবেন।` }), search, results);
}

let installPrompt = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });

const question = (q, a) => h('details', {}, h('summary', { textContent: q }), h('p', { textContent: a }));
/** Asked on the landing page and on the plan page. */
const commonQuestions = () => [
  question('এটা শেষ করলে কি পাস নিশ্চিত?', 'না, কেউ সেটা নিশ্চিত করতে পারে না। কোর্সের শব্দ আর অনুশীলন Goethe A1-এর কাঠামো ধরে সাজানো, আর মক পরীক্ষায় বুঝবেন আপনি কতটা তৈরি।'),
  question('উচ্চারণগুলো কার?', 'কম্পিউটারে তৈরি কণ্ঠ, কোনো শিক্ষকের রেকর্ডিং নয়।'),
  question('আমার তথ্য কোথায় থাকে?', `আপনার অগ্রগতি আর কণ্ঠের রেকর্ডিং এই ফোনেই থাকে, কোথাও পাঠানো হয় না। ব্রাউজারের ডেটা মুছলে অগ্রগতিও মুছে যাবে।${PAY.ways.includes('bkash') ? ' bKash-এ টিকিট নিলে আমাদের সার্ভারে শুধু TrxID, মেয়াদ আর নম্বরের শেষ ৪ সংখ্যা থাকে। PIN শুধু bKash-এর পাতায় দেবেন, আমরা তা দেখি না।' : ''}${PAY.ways.includes('bdapps') ? ' ব্যালেন্স থেকে নিলে সাবস্ক্রিপশন মেলানোর জন্য bdapps-এর দেওয়া গ্রাহক পরিচয় সার্ভারে থাকে।' : ''}`),
  question('Goethe-Institut কি এর সঙ্গে যুক্ত?', 'না। এটি আলাদা একটি উদ্যোগ। পরীক্ষার কাঠামো অনুসরণ করা হয়েছে, কিন্তু সব প্রশ্ন আমাদের নিজেদের লেখা।'),
];

/** The plan: what it costs, what's in it, and what isn't. `note` says how the learner got here, as in #pay-done. */
function plan(note, payment) {
  const has = (text) => h('li', {}, icon('check'), h('span', { textContent: text }));
  const install = installPrompt && button('ফোনের হোম স্ক্রিনে রাখুন', async () => { await installPrompt.prompt(); installPrompt = null; install.remove(); }, { className: 'soft' });
  const news = Object.hasOwn(PAY_NOTES, note ?? '') && h('p', { className: `note ${note === 'done' ? 'good' : ''}`, textContent: PAY_NOTES[note] });
  if (news) news.setAttribute('role', 'status');
  show(h('h1', { textContent: note === 'more' && !ticket && FREE.every((w) => state.cards[w.de]) ? 'প্রথম পাঠ শেষ। পরের স্টেশনে চলুন!' : 'এক টিকিটে Frankfurt থেকে Berlin' }), news || null,
    note === 'wait' && payment ? h('a', { className: 'button main', href: `${PAY.server}/bkash/back?status=success&paymentID=${payment}`, textContent: 'আবার যাচাই করুন' }) : null,
    h('section', { className: 'ticket' },
      h('header', { lang: 'de' }, h('span', { textContent: 'MONATSKARTE' }), h('span', { textContent: 'Deutsch A1' })),
      h('div', { className: 'fare' }, h('div', {}, h('b', { textContent: '৳৫' }), h('p', { textContent: 'প্রতিদিন' })), h('p', { textContent: 'মাসে ৳১৫০' }))),
    ...ticketDesk(),
    h('section', { className: 'ticket' }, h('div', { className: 'tear' }),
      h('ul', {},
        has('১২টি শহর, ৬৫০টি শব্দ, ১৩০টি ছোট পাঠ'),
        has('১২ পর্বের গল্প, প্রতিটি কথা কণ্ঠে শোনা যায়'),
        has('পুরো A1 ব্যাকরণ, সহজ বাংলায় আর ছক এঁকে'),
        has('উচ্চারণের গাইড আর তিনটি গেম'),
        has('প্রতিটি শব্দ আর বাক্যের উচ্চারণ, ধীরে শোনার সুবিধাসহ'),
        has('নিজের কণ্ঠ রেকর্ড করে মিলিয়ে দেখা'),
        has('ভুলে যাওয়ার আগেই পুরোনো শব্দ ফিরিয়ে আনা'),
        has('২টি পুরো মক পরীক্ষা, Goethe A1-এর মতো সময় আর নম্বরে'),
        has('একবার খোলা লেভেল ইন্টারনেট ছাড়াও চলে'))),
    button(paid() ? 'পড়া চালিয়ে যান' : 'যাত্রাপথে ফিরুন', () => go('#today'), { className: paid() ? 'main' : 'soft' }),
    install || null,
    h('section', { className: 'card list' }, h('h2', { textContent: 'ক্লাসরুম কোর্সের সঙ্গে তুলনা' }),
      h('p', { textContent: 'বাংলাদেশে ক্লাসরুম A1 কোর্সের দাম দেখা গেছে ৳৮,০০০ থেকে ৳৩৯,০০০ (ডিসেম্বর ২০২৬)। এখানে ছয় মাস পড়লেও খরচ ৳৯০০।' }),
      h('p', { textContent: 'তবে ক্লাসে শিক্ষক আপনার বলা আর লেখা শুধরে দেন, এই অ্যাপ তা পারে না। দুটো একসঙ্গেও চালাতে পারেন।' })),
    h('section', { className: 'list' }, h('h2', { textContent: 'প্রশ্ন' }),
      ...commonQuestions()),
    button('কোর্সের পরিচিতি দেখুন', () => go(''), { className: 'plain' }),
    h('p', { className: 'small' }, CREDITS));
}
const CREDITS = 'Voices: Thorsten-Voice (CC0) with Piper; VCTK speaker p229 (CC BY 4.0) with Kyutai Pocket TTS (CC BY 4.0). Fonts: Baloo Da 2, Barlow (OFL).';

// ---------- Lessons and reviews ----------

function start(due, fresh, levelIndex) {
  if (fresh.some((w) => !FREE.includes(w)) && needsTicket()) return;
  queue = [...fresh.map((w) => ({ w, learn: true })), ...shuffle([...due, ...fresh]).map((w) => ({ w }))];
  begin({ fresh: fresh.length, stars: 0, level: levelIndex, total: queue.length });
  next();
}

function next() {
  const item = queue.shift();
  if (!item) return finish();
  if (item.learn) return learnCard(item.w);
  recallCard(item.w);
}
const lessonProgress = (label) => progress(label, session.total - queue.length, session.total);

/** Saves the stars and streak, then shows a result screen with `lines` and `buttons`. */
function reward(stars, title, pic, lines, ...buttons) {
  hush();
  state.stars += stars;
  Object.assign(state, streakAfter(state, Date.now()));
  save();
  show(h('header', { className: 'top' }, h('span', { className: 'title', textContent: `+${n(stars)} ⭐` }), stats()),
    typeof pic === 'string' ? h('div', { className: 'pic', textContent: pic }) : pic,
    h('h1', { className: 'center', textContent: title }),
    ...lines.map((t) => (typeof t === 'string' ? h('p', { className: 'bn', textContent: t }) : t)),
    h('div', { className: 'end' }, ...buttons));
}

function finish() {
  if (session.fresh) session.stars += STARS.lessonDone;
  const step = session.fresh ? nextStep() : null; // straight on to the next lesson, or back
  reward(session.stars, session.fresh ? 'পাঠ শেষ!' : 'ঝালাই শেষ!', '⭐', [session.fresh ? `আরও ${n(session.fresh)}টি শব্দ আপনার।` : 'শব্দগুলো আবার মনে পড়ল।'],
    step ? button(`পরেরটি: ${step.label}`, () => thenStart(step.start), { className: 'main', pic: paid() || step.free ? 'play' : 'lock' }) : null,
    button('আজ এটুকুই', leave, { className: step ? 'soft' : 'main' }));
}

function learnCard(w) {
  show(lessonProgress(`নতুন শব্দ · ${w.topic}`),
    h('div', { className: 'pic', textContent: w.pic }), german(w.de), h('p', { className: 'bn', textContent: w.bn }), listen(w.de),
    h('div', { className: 'end' }, button('পরের শব্দ', next)));
  say(w.de);
}

function recallCard(w) {
  const answer = spot();
  answer.className = 'list';
  const end = h('div', { className: 'end' }, button('উত্তর দেখুন', () => {
    answer.replaceChildren(german(w.de), listen(w.de));
    end.replaceChildren(h('div', { className: 'row' },
      button('মনে ছিল না', () => grade(w, false), { className: 'no', pic: 'close' }),
      button('মনে ছিল', () => grade(w, true), { className: 'yes', pic: 'check' })));
    say(w.de);
  }));
  show(lessonProgress('মনে করুন'), h('div', { className: 'pic', textContent: w.pic }), h('p', { className: 'bn', textContent: w.bn }),
    h('p', { className: 'hint', textContent: 'জার্মানে কী বলে? মুখে বলুন, তারপর মিলিয়ে নিন।' }), answer, end);
}

function grade(w, remembered) {
  state.cards[w.de] = review(state.cards[w.de], remembered);
  if (remembered) session.stars += STARS.remembered;
  else { queue.push({ w }); session.total += 1; } // try again before the session ends
  save();
  next();
}
const missed = (w) => { state.cards[w.de] = review(state.cards[w.de], false); save(); }; // a missed word comes back in reviews

// ---------- Games and tests ----------

function round(i, mode, questions) {
  if (needsTicket()) return;
  begin({ level: i, mode, right: 0, questions, total: questions.length });
  ask();
}
const CARDS = { listen: choiceCard, test: choiceCard, type: typeCard, build: buildCard, exam: examCard, say: sayCard, story: quizCard, grammar: quizCard, numbers: numberCard, letters: letterCard };
function ask() {
  const q = session.questions.shift();
  if (!q) return endRound();
  CARDS[session.mode](q);
}
const roundProgress = (label) => progress(label, session.total - session.questions.length, session.total);

/** The listening game (hear the word, pick its meaning) or the level test (half listening, half reading). */
const startQuiz = (i, mode) => round(i, mode, quiz(level(i).words, mode === 'listen' ? ['listen'] : ['read', 'listen']));

function choiceCard({ word: w, kind, choices }) {
  const hear = kind === 'listen';
  const end = h('div', { className: 'end' });
  const buttons = choices.map((c) => h('button', { type: 'button', className: 'soft', textContent: hear ? `${c.pic}  ${c.bn}` : c.de, onclick: () => {
    const right = c === w;
    if (right) session.right += 1; else missed(w);
    buttons.forEach((b, k) => { b.disabled = true; if (choices[k] === w) b.className = 'right'; });
    if (!right) buttons[choices.indexOf(c)].className = 'wrong';
    if (hear) prompt.replaceChildren(german(w.de), listen(w.de));
    say(w.de);
    end.replaceChildren(button('পরের প্রশ্ন', ask));
    end.firstChild.focus({ preventScroll: true });
  } }));
  const prompt = h('div', { className: 'list' }, ...(hear ? [h('div', { className: 'pic', textContent: '🎧' }), listen(w.de)]
    : [h('div', { className: 'pic', textContent: w.pic }), h('p', { className: 'bn', textContent: w.bn })]));
  show(roundProgress(session.mode === 'test' ? 'লেভেল পরীক্ষা' : 'শুনে বাছুন'), prompt,
    h('p', { className: 'hint', textContent: hear ? 'কী শুনলেন? মানেটি বাছুন।' : 'জার্মানে কোনটি?' }),
    h('div', { className: 'list' }, ...buttons), end);
  if (hear) say(w.de, { onfail: () => prompt.replaceChildren(german(w.de), h('p', { className: 'note', textContent: 'শব্দ শোনানো যাচ্ছে না, তাই লেখাটি দেখানো হচ্ছে।' })) });
}

/** Many phone keyboards here have no German letters, so offer them as buttons. */
const umlautKeys = (input) => h('div', { className: 'row keys' }, ...['ä', 'ö', 'ü', 'ß'].map((k) => button(k, () => {
  input.setRangeText(k, input.selectionStart, input.selectionEnd, 'end');
  input.focus();
}, { className: 'soft' })));
function germanInput(label) {
  const input = h('input', { name: 'answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, lang: 'de', enterKeyHint: 'done' });
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', label);
  return input;
}
/** An answer to type, with its German letters and a check button. `onanswer` gets the text once. */
function typedAnswer(label, onanswer, digits = false) {
  const input = germanInput(label);
  if (digits) input.inputMode = 'numeric';
  const keys = digits ? h('span', { hidden: true }) : umlautKeys(input);
  const check = button('মিলিয়ে দেখুন', () => {
    if (!input.value.trim()) return input.focus();
    input.disabled = true;
    keys.remove();
    check.remove();
    onanswer(input.value);
  });
  input.onkeydown = (e) => { if (e.key === 'Enter' && !input.disabled) check.click(); };
  return { input, keys, check };
}

/** Typing practice: see the picture and meaning, type the German. */
const startTyping = (i) => round(i, 'type', sample(level(i).words));

function typeCard(w) {
  const feedback = spot();
  const { input, keys, check } = typedAnswer('জার্মানে লিখুন', (typed) => {
    const result = checkTyped(typed, w.de);
    if (result === 'right') session.right += 1; else missed(w);
    feedback.replaceChildren(verdict(result === 'right', { right: 'ঠিক!', article: 'শব্দ ঠিক, কিন্তু der / die / das ভুল।', wrong: 'হয়নি। সঠিক উত্তর:' }[result], german(w.de)));
    say(w.de);
    end.replaceChildren(button('পরের শব্দ', ask));
    end.firstChild.focus();
  });
  const end = h('div', { className: 'end' }, check);
  show(roundProgress('লিখে দেখুন'), h('div', { className: 'pic', textContent: w.pic }), h('p', { className: 'bn', textContent: w.bn }),
    h('p', { className: 'hint', textContent: article(w.de) ? 'জার্মানে লিখুন, der / die / das সহ।' : 'জার্মানে লিখুন।' }), input, keys, feedback, end);
  input.focus();
}

/** Sentence building: tap the German word tiles into the right order. */
const startBuild = (i) => round(i, 'build', shuffle(LEVELS[i].sentences));

function buildCard([de, bn]) {
  const pool = tiles(de);
  const chosen = []; // positions in pool, in the order tapped
  const line = h('div', { className: 'tiles answer' });
  const bank = h('div', { className: 'tiles' });
  const feedback = spot();
  let checked = false;
  const draw = () => {
    // Tap a tile below to add it; tap a placed tile to send it back.
    line.replaceChildren(...chosen.map((k, j) => h('button', { type: 'button', lang: 'de', textContent: pool[k], disabled: checked, onclick: () => { chosen.splice(j, 1); draw(); } })));
    bank.replaceChildren(...pool.map((t, k) => h('button', { type: 'button', className: `soft ${chosen.includes(k) ? 'used' : ''}`, lang: 'de', textContent: t, disabled: checked, onclick: () => { chosen.push(k); draw(); } })));
    check.disabled = chosen.length !== pool.length;
  };
  const check = button('মিলিয়ে দেখুন', () => {
    checked = true;
    const right = builtRight(chosen.map((k) => pool[k]), de);
    if (right) session.right += 1;
    draw();
    bank.remove();
    feedback.replaceChildren(verdict(right, right ? 'ঠিক!' : 'হয়নি। সঠিক বাক্য:', german(de, 'sentence')), h('p', {}), listen(de));
    say(de);
    end.replaceChildren(button('পরের বাক্য', ask));
    end.firstChild.focus({ preventScroll: true });
  });
  const end = h('div', { className: 'end' }, check);
  show(roundProgress('বাক্য সাজান'), h('p', { className: 'bn', textContent: bn }),
    h('p', { className: 'hint', textContent: 'জার্মান শব্দগুলো ঠিক ক্রমে সাজান। ভুল হলে সাজানো শব্দে চাপ দিয়ে ফেরত আনুন।' }), line, bank, feedback, end);
  draw();
}

/** Speaking practice: hear a sentence, record yourself, compare. The recording never leaves the phone. */
const startSay = (i) => round(i, 'say', shuffle(LEVELS[i].sentences).slice(0, 5));

function sayCard([de, bn]) {
  const own = spot();
  own.className = 'list';
  let recorder = null;
  let address = null;
  const release = () => { recorder?.stream.getTracks().forEach((t) => t.stop()); recorder = null; };
  tidy(); // the card before this one
  tidy = () => { release(); if (address) URL.revokeObjectURL(address); };
  const idle = (label) => { mic.className = 'main'; mic.replaceChildren(icon('mic'), h('span', { textContent: label })); };
  const mic = h('button', { type: 'button', onclick: async () => {
    if (recorder) return recorder.state === 'recording' && recorder.stop();
    hush();
    try {
      recorder = new MediaRecorder(await navigator.mediaDevices.getUserMedia({ audio: true }));
    } catch {
      return own.replaceChildren(h('p', { className: 'note', textContent: 'মাইক্রোফোন পাওয়া যায়নি। রেকর্ড ছাড়াই জোরে জোরে বলুন।' }));
    }
    if (!mic.isConnected) return release(); // left the card while the phone was asking for permission
    const chunks = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      const type = recorder?.mimeType;
      release();
      if (!mic.isConnected) return;
      if (address) URL.revokeObjectURL(address);
      address = URL.createObjectURL(new Blob(chunks, { type }));
      const mine = h('audio', { controls: true, src: address, style: 'width: 100%' });
      own.replaceChildren(h('p', { className: 'hint', textContent: 'আপনার কণ্ঠ শুনুন, তারপর জার্মান কণ্ঠের সঙ্গে মেলান।' }), mine);
      idle('আবার রেকর্ড করুন');
    };
    recorder.start();
    setTimeout(((r) => () => { if (r.state === 'recording') r.stop(); })(recorder), 15000);
    mic.className = 'no recording';
    mic.replaceChildren(icon('stop'), h('span', { textContent: 'থামান' }));
  } });
  idle('রেকর্ড করুন');
  show(roundProgress('বলে দেখুন'), h('p', { className: 'bn', textContent: bn }), german(de, 'sentence'), listen(de), mic, own,
    h('p', { className: 'hint', textContent: 'রেকর্ডিং আপনার ফোনেই থাকে, কোথাও পাঠানো হয় না।' }),
    h('div', { className: 'end' }, button('পরের বাক্য', () => { session.right += 1; ask(); }, { className: 'soft' })));
  say(de);
}

/** Exam practice: short tasks in the format of the Goethe A1 parts this level trains. */
const startExam = (i) => round(i, 'exam', EXAM[i].flatMap((t) => t.questions.map((q, j) => ({ t, q, first: j === 0 }))));

function examCard({ t, q, first }) {
  const [prompt, choices] = q;
  const end = h('div', { className: 'end' });
  const feedback = spot();
  const after = (right, answerText) => {
    if (right) session.right += 1;
    feedback.replaceChildren(verdict(right, right ? 'ঠিক!' : `সঠিক উত্তর: ${answerText}`), ...(t.listen ? [h('p', {}), passage(t.text)] : [])); // after answering, show what was said
    end.replaceChildren(button('পরের প্রশ্ন', ask));
    end.firstChild.focus({ preventScroll: true });
  };
  let answerArea;
  if (typeof choices === 'string') { // a gap to fill in, as on the exam form
    const { input, keys, check } = typedAnswer(prompt, (typed) => after(examRight(q, typed), choices));
    answerArea = [input, keys];
    end.append(check);
  } else {
    const order = choices.length >= 3 ? shuffle(choices.map((_, k) => k)) : choices.map((_, k) => k);
    const buttons = order.map((k) => h('button', { type: 'button', className: 'soft', lang: 'de', textContent: choices[k], onclick: () => {
      buttons.forEach((b, m) => { b.disabled = true; if (examRight(q, order[m])) b.className = 'right'; });
      const right = examRight(q, k);
      if (!right) buttons[order.indexOf(k)].className = 'wrong';
      after(right, choices[q[2]]);
    } }));
    answerArea = [h('div', { className: 'list' }, ...buttons)];
  }
  const text = !t.text ? null : t.listen ? h('div', { className: 'list' }, listen(t.text)) : passage(t.text);
  show(roundProgress(t.part), h('p', { className: 'hint', textContent: t.intro }), text, h('p', { className: 'prompt', textContent: prompt }), ...answerArea, feedback, end);
  if (t.listen && first) say(t.text, { onfail: () => text.replaceChildren(passage(t.text)) });
}

function endRound() {
  tidy();
  tidy = () => {};
  const { level: i, mode, right, total } = session;
  const key = `${i}:${mode}`;
  const score = `${n(right)}/${n(total)} ঠিক`;
  const back = button('ঠিক আছে', leave, { className: 'main' });
  if (GAMES[mode]) return gameOver(mode, right, total);
  if (mode === 'story') {
    const firstTime = !state.done[key];
    state.done[key] = true;
    const fresh = !Object.keys(state.cards).length; // came here straight from the first page
    return reward(right + (firstTime ? STARS.lessonDone : 0), 'পর্ব শেষ!', skyline(townAfter(i)), [score, STORIES[i].end],
      fresh ? button('প্রথম ৫টি শব্দ শিখুন', () => thenStart(nextStep().start), { className: 'main', pic: 'play' }) : back,
      fresh ? button('পরে শিখব', leave, { className: 'soft' }) : null);
  }
  if (mode === 'say') {
    state.done[key] = true;
    return reward(right, 'দারুণ বলেছেন!', '🗣️', ['প্রতিদিন একটু করে জোরে বলুন।'], back);
  }
  if (mode !== 'test') {
    state.done[key] = true;
    const task = TASKS.find((t) => t.id === mode);
    const inLevel = level(i).open; // grammar can also be read ahead, from the practice page
    return reward(right * STARS.correct, `${task.label}: শেষ!`, task.icon, inLevel ? [score, task.opens] : [score],
      mode === 'grammar' ? button(inLevel ? `${LEVELS[i].town}-এ ফিরুন` : 'ঠিক আছে', () => location.replace(inLevel ? `#level-${i + 1}` : '#practice'), { className: 'main' }) : back);
  }
  if (!passed(right, total)) {
    return reward(right * STARS.correct, 'আরেকবার চেষ্টা করুন', '💪', [score, `পাস করতে ${n(Math.ceil(total * PASS))}টি ঠিক লাগবে। ভুল শব্দগুলো ঝালাইয়ে আসবে।`],
      button('আবার পরীক্ষা দিন', () => thenStart(() => startQuiz(i, 'test')), { className: 'main' }),
      button('পরে দেব', leave, { className: 'soft' }));
  }
  const firstTime = !state.done[key];
  state.done[key] = true;
  reward(right * STARS.correct + (firstTime ? STARS.levelPassed : 0), `${LEVELS[i].town} পার!`, onSign(townAfter(i), leavingSign(townAfter(i), LEVELS[i].town)),
    [score, i + 1 < LEVELS.length ? `পরের শহর ${townAfter(i)}: ${LEVELS[i + 1].title}` : 'সব লেভেল শেষ! Berlin-এ মক পরীক্ষা খুলে গেছে।'],
    button('বন্ধুদের জানান', () => share(LEVELS[i].town, `${n(i + 1)}টি লেভেল পাস, ${n(state.stars)} তারা`), { className: 'soft', pic: 'share' }),
    button('যাত্রাপথে ফিরুন', () => location.replace('#today'), { className: 'main' }));
}

// ---------- Stories, grammar, sounds and games ----------

/** An episode: its lines come one by one, spoken, then a few questions about it. */
function startStory(i) {
  if (i > 0 && needsTicket()) return;
  const { title, intro, lines, questions } = STORIES[i];
  begin({ level: i, mode: 'story', right: 0, questions: shuffle(questions), total: questions.length });
  const label = `গল্প · পর্ব ${n(i + 1)}: ${title}`;
  const talk = h('ol', { className: `talk ${state.storyBn ? 'both' : ''}` });
  talk.setAttribute('aria-live', 'polite');
  const bangla = button('', () => { state.storyBn = !state.storyBn; save(); talk.classList.toggle('both', state.storyBn); name(); }, { className: 'plain' });
  const name = () => { bangla.firstChild.textContent = state.storyBn ? 'বাংলা লুকান' : 'সব কথার বাংলা দেখান'; };
  name();
  const top = h('div');
  const more = button('পরের কথা', () => turn(), { className: 'main' });
  let at = 0;
  const turn = () => {
    if (at === lines.length) return ask();
    const [who, de, bn] = lines[at++];
    const line = h('li', { className: `turn ${who === RINA ? 'rina' : ''}` }, h('small', { textContent: who }),
      h('button', { type: 'button', className: 'bubble', onclick: () => { line.classList.add('open'); say(de); } }, h('span', { lang: 'de', textContent: de }), icon('sound'), h('span', { className: 'meaning', textContent: bn })));
    talk.append(line);
    top.replaceChildren(progress(label, at, lines.length));
    say(de, { onfail: () => {} });
    if (at === lines.length) more.replaceChildren(h('span', { textContent: `${n(questions.length)}টি প্রশ্নের উত্তর দিন` }));
    scrollTo({ top: document.body.scrollHeight });
  };
  show(progress(label, 0, lines.length), h('div', { className: 'grow list center story' }, onSign(LEVELS[i].town, sign(LEVELS[i].town, title)), h('p', { className: 'bn', textContent: intro })),
    h('div', { className: 'end' }, button('শুরু করুন', () => {
      show(top, h('p', { className: 'hint', textContent: 'কথায় চাপ দিলে আবার শুনবেন, আর বাংলাও দেখবেন।' }), bangla, talk, h('div', { className: 'end float' }, more));
      turn();
    }, { className: 'main', pic: 'play' })));
}

/** A question with three choices, and why the right one is right. */
function quizCard([prompt, choices, answer, why]) {
  const end = h('div', { className: 'end' });
  const feedback = spot();
  const order = shuffle(choices.map((_, k) => k));
  const buttons = order.map((k) => h('button', { type: 'button', className: 'soft', textContent: choices[k], onclick: () => {
    const right = k === answer;
    if (right) session.right += 1;
    buttons.forEach((b, m) => { b.disabled = true; if (order[m] === answer) b.className = 'right'; });
    if (!right) buttons[order.indexOf(k)].className = 'wrong';
    if (prompt.includes('___')) line.textContent = prompt.replace('___', choices[answer]);
    feedback.replaceChildren(verdict(right, right ? 'ঠিক!' : `সঠিক উত্তর: ${choices[answer]}`, why ? h('p', { textContent: why }) : ''));
    end.replaceChildren(button(session.questions.length ? 'পরের প্রশ্ন' : 'ফল দেখুন', ask));
    end.firstChild.focus({ preventScroll: true });
  } }));
  const line = h('p', { className: 'prompt center', textContent: prompt });
  show(roundProgress(session.mode === 'story' ? `গল্প: ${STORIES[session.level].title}` : `ব্যাকরণ: ${GRAMMAR[session.level].title}`),
    line, h('div', { className: 'list' }, ...buttons), feedback, end);
}

/** A level's grammar, to read at any time. */
function grammarPage(i) {
  const { title, points, quiz: questions } = GRAMMAR[i];
  const cell = (tag) => (text) => h(tag, { textContent: text.replaceAll(' / ', '\u00a0/\u00a0'), className: article(text) });
  const table = ([head, ...rows]) => h('div', { className: 'scroll', tabIndex: 0 }, h('table', {},
    h('thead', {}, h('tr', {}, ...head.map(cell('th')))), h('tbody', {}, ...rows.map((cells) => h('tr', {}, ...cells.map(cell('td')))))));
  const open = level(i).open;
  show(h('header', { className: 'top' }, button(open ? LEVELS[i].town : 'অনুশীলন', () => go(open ? `#level-${i + 1}` : '#practice'), { className: 'plain', pic: 'back' }), stats()),
    h('div', {}, h('p', { className: 'small', textContent: `ব্যাকরণ ${n(i + 1)}` }), h('h1', { textContent: title })),
    ...points.map((p) => h('section', { className: 'card point' }, h('h2', { textContent: p.h }), h('p', { textContent: p.p }), p.table ? table(p.table) : null,
      p.ex ? h('div', { className: 'examples' }, ...p.ex.map(([de, bn]) => sayRow(de, bn))) : null)),
    button(`${n(questions.length)}টি প্রশ্নে যাচাই করুন`, () => round(i, 'grammar', shuffle(questions)), { className: 'main', pic: 'play' }));
}

/** The alphabet and the spellings that surprise a Bangla speaker. */
function soundsPage() {
  show(h('header', { className: 'top' }, button('অনুশীলন', () => go('#practice'), { className: 'plain', pic: 'back' }), stats()),
    h('h1', { textContent: 'জার্মান উচ্চারণ' }),
    h('p', { textContent: 'জার্মানে যা লেখা, প্রায় তা-ই পড়া হয়। এই নিয়মগুলো জানলে নতুন শব্দও ঠিক পড়তে পারবেন।' }),
    h('h2', { textContent: 'বর্ণমালা' }),
    h('p', { className: 'small', textContent: 'পরীক্ষায় নিজের নাম বানান করে বলতে হয়। চাপ দিয়ে শুনুন।' }),
    h('div', { className: 'letters' }, ...LETTERS.map(([letter, bn]) => h('button', { type: 'button', className: 'soft', onclick: () => say(letterText(letter)) },
      h('b', { lang: 'de', textContent: letter }), h('small', { textContent: bn })))),
    button('শুনে বর্ণ চিনুন', () => GAMES.letters.start(), { className: 'main', pic: 'play' }),
    h('h2', { textContent: 'যেখানে সবাই আটকায়' }),
    ...SOUNDS.map(([spelling, how, words]) => h('section', { className: 'card sound' }, h('b', { textContent: spelling }), h('p', { textContent: how }),
      h('div', { className: 'chips' }, ...words.map((de) => button(de, () => say(de), { className: 'soft', pic: 'sound' }))))));
}

const nouns = (words) => words.filter((w) => article(w.de));
/** Games outside the towns. The best score of each is kept. */
const GAMES = {
  articles: { icon: '🏁', label: 'der, die, das দৌড়', about: '৬০ সেকেন্ডে কয়টা ঠিক?', start: () => articleIntro() },
  numbers: { icon: '🔢', label: 'সংখ্যা শুনুন', about: 'শুনে সংখ্যায় লিখুন', start: () => round(null, 'numbers', shuffle(Array.from({ length: 87 }, (_, k) => k + 13)).slice(0, 10)) },
  letters: { icon: '🔤', label: 'বর্ণ চিনুন', about: 'শুনে ঠিক বর্ণটি বাছুন', start: () => round(null, 'letters', shuffle(LETTERS).slice(0, 10)) },
};
function gameOver(mode, right, total, ...extra) {
  const best = state.best?.[mode] ?? 0;
  const counts = mode !== 'articles' || !total; // without the clock, that game keeps no best score
  if (counts && right > best) state.best = { ...state.best, [mode]: right };
  reward(right * STARS.correct, total ? `${n(right)}/${n(total)} ঠিক` : `${n(right)}টি ঠিক!`, GAMES[mode].icon,
    [!counts ? 'এবার ঘড়ি চালিয়ে দেখুন!' : right > best ? 'আপনার নতুন সেরা!' : `আপনার সেরা: ${n(best)}`, ...extra],
    button('আবার খেলুন', () => thenStart(GAMES[mode].start), { className: 'main', pic: 'play' }), button('আজ এটুকুই', leave, { className: 'soft' }));
}

function numberCard(x) {
  const de = numberDe(x);
  const feedback = spot();
  const { input, keys, check } = typedAnswer('সংখ্যাটি লিখুন', (typed) => {
    const right = typedNumber(typed) === x;
    if (right) session.right += 1;
    const [ones, tens] = [x % 10, x - (x % 10)];
    feedback.replaceChildren(verdict(right, right ? `ঠিক! ${n(x)}` : `হয়নি। সঠিক উত্তর: ${n(x)}`, german(de, 'sentence'),
      x > 20 && ones ? h('p', { textContent: `আগে ${n(ones)}, তারপর ${n(tens)}।` }) : ''));
    end.replaceChildren(button(session.questions.length ? 'পরের সংখ্যা' : 'ফল দেখুন', ask));
    end.firstChild.focus();
  }, true);
  const end = h('div', { className: 'end' }, check);
  const heard = h('div', { className: 'list' }, listen(de));
  show(roundProgress('সংখ্যা শুনুন'), h('div', { className: 'pic', textContent: '🔢' }), h('p', { className: 'hint', textContent: 'কোন সংখ্যা শুনলেন? যেমন ৪৭ বা 47 লিখুন।' }), heard, input, keys, feedback, end);
  say(de, { onfail: () => heard.replaceChildren(german(de)) });
  input.focus();
}

const ALIKE = ['AEIÄ', 'GJKH', 'VWFB', 'UÜOÖ', 'CZSß', 'BDPT', 'MNLR', 'QXYU']; // letters whose names are easily confused
function letterCard([letter]) {
  const end = h('div', { className: 'end' });
  const feedback = spot();
  const text = letterText(letter);
  const buttons = shuffle([...ALIKE.find((g) => g.includes(letter))]).map((c) => h('button', { type: 'button', className: 'soft', lang: 'de', textContent: c, onclick: (e) => {
    const right = c === letter;
    if (right) session.right += 1; else e.currentTarget.className = 'wrong';
    buttons.forEach((b) => { b.disabled = true; if (b.textContent === letter) b.className = 'right'; });
    feedback.replaceChildren(verdict(right, `${letter}: ${LETTERS.find(([l]) => l === letter)[1]}`));
    end.replaceChildren(button(session.questions.length ? 'পরের বর্ণ' : 'ফল দেখুন', ask));
    end.firstChild.focus({ preventScroll: true });
  } }));
  const heard = h('div', { className: 'list' }, listen(text));
  show(roundProgress('বর্ণ চিনুন'), h('div', { className: 'pic', textContent: '👂' }), h('p', { className: 'hint', textContent: 'কোন বর্ণ শুনলেন?' }), heard, h('div', { className: 'four' }, ...buttons), feedback, end);
  say(text, { onfail: () => heard.replaceChildren(h('p', { className: 'note', textContent: `শব্দ শোনানো যাচ্ছে না। বর্ণটির নাম: ${LETTERS.find(([l]) => l === letter)[1]}` })) });
}

/** der, die or das? As many as you can in a minute, or fifteen without a clock. */
function articleIntro() {
  if (needsTicket()) return;
  begin({ mode: 'articles' });
  const tip = (end, art, de) => h('li', {}, h('b', { lang: 'de', textContent: `-${end}` }), ' → ', h('b', { className: art, lang: 'de', textContent: art }), ' ', h('span', { lang: 'de', textContent: de }));
  show(h('header', { className: 'top' }, button('অনুশীলন', leave, { className: 'plain', pic: 'back' })),
    h('div', { className: 'pic', textContent: '🏁' }), h('h1', { className: 'center', textContent: 'der, die, das দৌড়' }),
    h('p', { className: 'bn', textContent: '৬০ সেকেন্ড। যতগুলো পারেন।' }),
    h('section', { className: 'card list' }, h('h2', { textContent: 'শেষটা দেখেই বোঝা যায়' }),
      h('ul', { className: 'list' }, tip('ung', 'die', 'die Wohnung'), tip('ion', 'die', 'die Information'), tip('chen', 'das', 'das Mädchen'), tip('tag', 'der', 'der Montag'))),
    h('div', { className: 'end' }, button('ঘড়ি চালু করুন', () => articleRun(true), { className: 'main', pic: 'play' }), button(`ঘড়ি ছাড়া ${n(ROUND)}টি`, () => articleRun(false), { className: 'soft' })));
}
function articleRun(timed) {
  const own = nouns(WORDS.filter((w) => state.cards[w.de]));
  const words = own.length >= 20 ? own : nouns(WORDS.filter((w) => w.level < 5)); // too few learned yet: common ones
  let deck = [];
  let right = 0;
  let asked = 0;
  const wrong = new Set();
  const until = Date.now() + 60000;
  const mine = session;
  let ended = false;
  const over = () => {
    if (ended || session !== mine) return;
    ended = true;
    tidy();
    tidy = () => {};
    gameOver('articles', right, timed ? 0 : ROUND, wrong.size ? h('div', { className: 'card', style: 'padding: 0' }, ...[...wrong].map((w) => sayRow(w.de, w.bn, w.pic))) : null);
  };
  const line = progress('der, die, das দৌড়', 0, timed ? 60 : ROUND);
  const [, bar, count, score] = line.children; // changed in place, so the way out can always be tapped
  const tick = () => {
    const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
    bar.value = timed ? left : asked;
    count.textContent = timed ? `⏱️ ${n(left)}` : `${n(asked)}/${n(ROUND)}`;
    score.textContent = `${n(right)}টি ঠিক`;
    if (timed && !left) over();
  };
  const clock = timed ? setInterval(tick, 1000) : 0;
  tidy = () => clearInterval(clock);
  const card = h('div', { className: 'list grow center' });
  const feedback = spot();
  const next = () => {
    if (ended || session !== mine) return;
    if (!timed && asked === ROUND) return over();
    if (!deck.length) deck = shuffle(words);
    const w = deck.pop();
    const art = article(w.de);
    asked += 1;
    tick();
    if (ended) return;
    const noun = german(w.de.slice(4));
    card.replaceChildren(h('div', { className: 'pic', textContent: w.pic }), noun, h('p', { className: 'bn', textContent: w.bn }));
    const buttons = ['der', 'die', 'das'].map((a) => h('button', { type: 'button', className: `art-${a}`, lang: 'de', textContent: a, onclick: () => {
      const good = a === art;
      if (good) right += 1; else wrong.add(w);
      buttons.forEach((b) => { b.disabled = true; b.style.opacity = b.textContent === art ? 1 : 0.25; });
      noun.textContent = w.de;
      noun.classList.add(art);
      const hint = !good && articleTip(w.de);
      feedback.replaceChildren(h('p', { className: 'hint', textContent: good ? 'ঠিক!' : hint ? `-${hint[0]} থাকলে সব সময় ${hint[1]}` : `হয়নি: ${w.de}` }));
      setTimeout(next, good ? 350 : 1500);
    } }));
    feedback.replaceChildren(h('p', { className: 'hint', textContent: 'কোনটি বসবে?' }));
    choices.replaceChildren(...buttons);
  };
  const choices = h('div', { className: 'row' });
  show(line, card, feedback, h('div', { className: 'end' }, choices));
  next();
}

/** Everything that can be practised at any time. */
function practice() {
  const storyRow = (s, i) => {
    const done = Boolean(state.done[`${i}:story`]);
    return taskRow(`${s.pic} ${n(i + 1)}. ${s.title}`, { done, open: i === 0 || done || (level(i).open && level(i).story), again: true, onclick: () => startStory(i) });
  };
  const rows = STORIES.map(storyRow);
  const shown = rows.filter((r) => !r.disabled).length + 1; // the open episodes and the next one
  show(h('div', { className: 'side' }, h('header', { className: 'top' }, h('h1', { textContent: 'অনুশীলন' }), stats()),
    h('h2', { textContent: 'গেম' }),
    ...Object.entries(GAMES).map(([id, g]) => h('button', { type: 'button', className: 'soft game', onclick: g.start }, h('span', { className: 'pic', textContent: g.icon }),
      h('span', {}, h('b', { textContent: g.label }), h('small', { textContent: state.best?.[id] ? `আপনার সেরা: ${n(state.best[id])}` : g.about })), icon('play'))),
    h('button', { type: 'button', className: 'soft game', onclick: () => go('#sounds') }, h('span', { className: 'pic', textContent: '🗣️' }),
      h('span', {}, h('b', { textContent: 'জার্মান উচ্চারণ' }), h('small', { textContent: 'বর্ণমালা আর কঠিন ধ্বনি' })), icon('play'))),
  h('div', { className: 'side' },
    h('section', { className: 'list' }, h('h2', { textContent: 'গল্প: রিনার স্যুটকেস' }),
      h('p', { className: 'small', textContent: 'প্রতিটি শহরের পাঠ শেষ করলে সেখানকার পর্ব খোলে।' }), ...rows.slice(0, shown), rows.length > shown ? h('details', {}, h('summary', { textContent: `আরও ${n(rows.length - shown)}টি পর্ব` }), h('div', { className: 'list inside' }, ...rows.slice(shown))) : null),
    h('section', { className: 'list' }, h('h2', { textContent: 'ব্যাকরণ' }),
      h('p', { className: 'small', textContent: 'পুরো A1 ব্যাকরণ, যখন খুশি পড়ুন।' }),
      ...GRAMMAR.map((g, i) => h('button', { type: 'button', className: `task ${state.done[`${i}:grammar`] ? 'done' : 'soft'}`, onclick: () => go(`#grammar-${i + 1}`) },
        h('span', { textContent: `${n(i + 1)}. ${g.title}` }), icon(state.done[`${i}:grammar`] ? 'check' : 'book'))))));
  document.body.classList.add('wide');
}

/** A town sign as a picture to share, made on the phone. Where sharing files isn't possible, it's downloaded. */
async function share(town, line) {
  await document.fonts.ready;
  const canvas = h('canvas', { width: 1080, height: 1080 });
  const g = canvas.getContext('2d');
  const box = (color, inset, r) => { g.fillStyle = color; g.beginPath(); g.roundRect(90 + inset, 450 + inset, 900 - 2 * inset, 400 - 2 * inset, r); g.fill(); };
  const words = (text, y, font, color) => { g.fillStyle = color; g.font = font; g.fillText(text, 540, y, 820); };
  const [land, holes] = SKYLINES[town];
  g.fillStyle = '#0a4d86';
  g.fillRect(0, 0, 1080, 1080);
  g.save();
  g.translate(90, 183); // the skyline, 900 wide, standing on the sign
  g.scale(2.25, 2.25);
  g.fillStyle = '#7fb2da';
  g.fill(new Path2D(land));
  g.fillStyle = '#0a4d86';
  g.fill(new Path2D(holes));
  g.restore();
  box('#ffcc00', 0, 48); box('#000', 14, 38); box('#ffcc00', 24, 30);
  g.textAlign = 'center';
  words(town, 660, '600 170px Barlow', '#000');
  words(line, 775, "600 58px 'Baloo Da 2'", '#000');
  words('আমি জার্মান শিখছি!', 130, "700 72px 'Baloo Da 2'", '#fff');
  words('জার্মান শিখি: বাংলায় জার্মান A1', 945, "600 46px 'Baloo Da 2'", '#fff');
  words(SITE.replace('https://', ''), 1015, '600 40px Barlow', '#fff');
  const file = new File([await new Promise((ok) => { canvas.toBlob(ok, 'image/png'); })], 'german-shikhi.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text: `${town} পার! জার্মান শিখছি বাংলায়: ${SITE}` }); } catch { /* closed the share sheet */ }
    return;
  }
  const url = URL.createObjectURL(file);
  h('a', { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ---------- The mock exam: four timed parts. An unfinished sitting is saved in state.mock, so it survives a reload. ----------

const MARKS = [[1, 'পুরো'], [0.5, 'আংশিক'], [0, 'হয়নি']];
const clockText = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${n(Math.floor(s / 60))}:${n(s % 60).padStart(2, '০')}`; };

function mock() {
  tidy();
  tidy = () => {};
  const taken = state.mockTaken ?? (state.mockBest === undefined ? 0 : 1); // each sitting gets the next paper
  const m = state.mock ?? { paper: taken % PAPERS.length, part: 0, endsAt: null, marking: false, late: false, given: {}, plays: {}, marks: {} };
  const paper = PAPERS[m.paper ?? 0];
  if (m.part === paper.length) return mockResult(m, paper);
  if (m.marking) return mockMark(m, paper);
  if (m.endsAt) return mockPaper(m, paper);
  const part = paper[m.part];
  show(h('header', { className: 'top' }, button('যাত্রাপথ', () => go('#today'), { className: 'plain', pic: 'back' })),
    sign('Berlin', `মক পরীক্ষা ${n((m.paper ?? 0) + 1)} · অংশ ${n(m.part + 1)}/${n(paper.length)}`),
    m.late ? h('p', { className: 'note', textContent: 'আগের অংশের সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।' }) : null,
    h('div', { className: 'pic', textContent: part.icon }),
    h('h1', { className: 'center', textContent: `${part.bn} (${part.name})` }),
    h('p', { className: 'bn', textContent: `${n(part.minutes)} মিনিট, ২৫ পয়েন্ট` }),
    h('p', { className: 'hint', textContent: part.about }),
    h('p', { className: 'hint', textContent: m.part ? 'এখানে বিরতি নিতে পারেন। শুরু করলে ঘড়ি আর থামবে না।'
      : `মোট ৪টি অংশ, ১০০ পয়েন্ট। পাস করতে ${n(MOCK_PASS)} লাগবে। শুরু করলে ঘড়ি আর থামবে না।` }),
    h('div', { className: 'end' }, button('শুরু করুন', () => {
      state.mock = Object.assign(m, { late: false, endsAt: Date.now() + part.minutes * 60000 });
      save();
      mock();
    }, { className: 'main' })));
}

/** One part as a single paper: answers can be changed until it is handed in or the time is up. */
function mockPaper(m, paper) {
  const part = paper[m.part];
  const questions = mockQuestions(part, m.part);
  const submit = (late) => {
    hush();
    Object.assign(m, { endsAt: null, late });
    if (questions.some(({ q }) => q.max)) m.marking = true; else m.part += 1;
    save();
    mock();
  };
  if (Date.now() >= m.endsAt) return submit(true);
  const clock = h('span', { textContent: clockText(m.endsAt - Date.now()) });
  const timer = setInterval(() => {
    clock.textContent = clockText(m.endsAt - Date.now());
    if (Date.now() >= m.endsAt) submit(true);
  }, 1000);
  tidy = () => clearInterval(timer);

  const keep = (key, value) => { m.given[key] = value; save(); };
  const question = ({ q, key }, number) => {
    if (q.max) return h('p', { className: 'prompt', textContent: q.ask });
    const [prompt, choices] = q;
    const label = h('p', { className: 'prompt', textContent: `${n(number)}. ${prompt}` });
    if (typeof choices === 'string') {
      const input = germanInput(prompt);
      input.value = m.given[key] ?? '';
      input.oninput = () => keep(key, input.value);
      const keys = umlautKeys(input);
      keys.addEventListener('click', () => keep(key, input.value));
      return h('div', { className: 'list' }, label, input, keys);
    }
    const buttons = choices.map((c, k) => h('button', { type: 'button', textContent: c, lang: 'de', onclick: () => { keep(key, k); draw(); } }));
    const draw = () => buttons.forEach((b, k) => { b.className = m.given[key] === k ? 'picked' : 'soft'; b.ariaPressed = String(m.given[key] === k); });
    draw();
    return h('div', { className: 'list' }, label, ...buttons);
  };
  const playButton = (t, key) => {
    const left = () => t.plays - (m.plays[key] ?? 0);
    const name = h('span');
    const b = h('button', { type: 'button', className: 'soft', onclick: () => {
      m.plays[key] = (m.plays[key] ?? 0) + 1;
      save();
      const ready = () => { name.textContent = left() ? `শুনুন (${n(left())} বার)` : 'আর শোনা যাবে না'; b.disabled = !left(); };
      say(t.text, { onend: ready, onfail: () => b.after(h('p', { className: 'note', textContent: 'শব্দ শোনানো যাচ্ছে না, তাই লেখাটি দেখানো হচ্ছে।' }), passage(t.text)) });
      b.disabled = true; // until this playing ends, so a double tap doesn't use up both
      name.textContent = 'চলছে…';
    } }, icon('sound'), name);
    name.textContent = left() ? `শুনুন (${n(left())} বার)` : 'আর শোনা যাবে না';
    b.disabled = !left();
    return b;
  };
  const message = (key) => {
    const count = h('p', { className: 'small' });
    const box = h('textarea', { rows: 7, lang: 'de', spellcheck: false, value: m.given[key] ?? '' });
    box.setAttribute('aria-label', 'মেসেজ');
    const draw = () => { count.textContent = `${n(box.value.split(/\s+/).filter(Boolean).length)} শব্দ (প্রায় ৩০টি লিখুন)`; };
    const changed = () => { keep(key, box.value); draw(); };
    box.oninput = changed;
    const keys = umlautKeys(box);
    keys.addEventListener('click', changed);
    draw();
    return [box, keys, count];
  };

  const blank = () => questions.filter(({ q, key }) => !q.max && (m.given[key] ?? '') === '').length
    + part.tasks.filter((t, j) => t.write && !m.given[`${m.part}.${j}.write`]?.trim()).length;
  let asked = false;
  const hand = button('জমা দিন', () => {
    if (blank() && !asked) {
      asked = true;
      hand.lastChild.textContent = `${n(blank())}টি উত্তর বাকি। তবু জমা দেবেন?`;
      return;
    }
    submit(false);
  }, { className: 'main' });

  let number = 0;
  show(h('div', { className: 'sticky' }, h('span', { textContent: `${part.bn} (${part.name})` }), clock),
    ...part.tasks.map((t, j) => {
      const key = `${m.part}.${j}`;
      return h('section', { className: 'question' },
        h('p', { className: 'small', textContent: t.part }), h('p', { textContent: t.intro }),
        t.plays ? playButton(t, key) : t.text ? passage(t.text) : null,
        ...questions.filter((x) => x.t === t).map((x) => question(x, x.q.max ? 0 : ++number)),
        ...(t.write ? message(`${key}.write`) : []));
    }), hand);
}

/** The message and the speaking cards can't be marked by the app, so the learner marks them against a sample answer. */
function mockMark(m, paper) {
  const part = paper[m.part];
  const own = mockQuestions(part, m.part).filter(({ q }) => q.max);
  const done = button('পরের ধাপ', () => {
    Object.assign(m, { marking: false, part: m.part + 1 });
    save();
    mock();
  }, { className: 'main' });
  const check = () => { done.disabled = own.some(({ key }) => m.marks[key] === undefined); };
  check();
  show(h('h1', { textContent: `${part.bn}: নিজে নম্বর দিন` }),
    m.late ? h('p', { className: 'note', textContent: 'সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।' }) : null,
    h('p', { textContent: 'নমুনা উত্তরের সঙ্গে মিলিয়ে সৎভাবে নম্বর দিন। হুবহু এক হতে হবে না, অর্থ আর ব্যাকরণ ঠিক থাকলেই হলো।' }),
    ...part.tasks.flatMap((t, j) => (!t.write ? [] : [
      h('h2', { textContent: 'আপনার মেসেজ' }), passage(m.given[`${m.part}.${j}.write`]?.trim() || '—'),
      h('h2', { textContent: 'নমুনা' }), passage(t.model)])),
    ...own.map(({ q, key }) => {
      const buttons = MARKS.map(([v, label]) => button(label, () => { m.marks[key] = v; save(); draw(); check(); }));
      const draw = () => buttons.forEach((b, k) => { const on = m.marks[key] === MARKS[k][0]; b.className = on ? 'picked' : 'soft'; b.ariaPressed = String(on); });
      draw();
      return h('section', { className: 'question' }, h('p', { className: 'prompt', textContent: q.ask }), passage(q.model),
        SPOKEN.has(q.model) ? button('নমুনা শুনুন', () => say(q.model), { className: 'soft', pic: 'sound' }) : null, h('div', { className: 'row' }, ...buttons));
    }), done);
}

function mockResult(m, paper) {
  const { parts, points, passed: pass } = mockScore(paper, m.given, m.marks);
  const all = paper.flatMap((part, p) => mockQuestions(part, p).map((x) => ({ ...x, part }))).filter(({ q }) => !q.max);
  const wrong = all.filter(({ q, key }) => !examRight(q, m.given[key]));
  state.mockBest = Math.max(state.mockBest ?? 0, points);
  state.mockTaken = (m.paper ?? 0) + 1;
  delete state.mock; // reward() saves
  reward(all.length - wrong.length + STARS.mockDone, pass ? 'পাস!' : 'আরেকটু প্রস্তুতি দরকার', sign(`${points} / 100`, 'মক পরীক্ষার ফল', 'drop'),
    [pass ? 'আসল পরীক্ষাতেও ৬০ পেলেই পাস।' : `পাস করতে ${n(MOCK_PASS)} লাগবে।`],
    ...paper.map((part, p) => h('div', { className: 'card score' }, h('span', { textContent: `${part.icon} ${part.bn}` }), h('b', { textContent: `${n(Math.round(parts[p] / 15 * 250) / 10)}/২৫` }))),
    h('p', { className: 'note', textContent: 'মেসেজ আর বলার নম্বর আপনার নিজের দেওয়া, তাই আসল পরীক্ষার ফল আলাদা হতে পারে।' }),
    wrong.length ? button(`ভুলগুলো দেখুন (${n(wrong.length)})`, () => mockReview(wrong, m.given), { className: 'soft' }) : null,
    pass ? button('বন্ধুদের জানান', () => share('Berlin', `মক পরীক্ষায় ${n(points)}/১০০`), { className: 'soft', pic: 'share' }) : null,
    button('ঠিক আছে', () => go('#today'), { className: 'main' }));
}

function mockReview(wrong, given) {
  const text = (q, a) => (Array.isArray(q[1]) ? q[1][a] : a) || '—';
  show(h('h1', { textContent: 'ভুলগুলো' }),
    ...wrong.map(({ t, q, key, part }) => h('section', { className: 'question' },
      h('p', { className: 'small', textContent: `${part.bn} · ${t.part}` }), t.text ? passage(t.text) : null,
      t.plays ? button('আবার শুনুন', () => say(t.text), { className: 'soft', pic: 'sound' }) : null,
      h('p', { className: 'prompt', textContent: q[0] }),
      h('p', { textContent: `আপনার উত্তর: ${text(q, given[key])}` }),
      verdict(true, `সঠিক উত্তর: ${text(q, Array.isArray(q[1]) ? q[2] : q[1])}`))),
    button('ঠিক আছে', () => go('#today'), { className: 'main' }));
}

// ---------- Start ----------

nav.append(...[['today', 'route', 'যাত্রা'], ['practice', 'hall', 'অনুশীলন'], ['words', 'book', 'শব্দ'], ['plan', 'ticket', 'প্ল্যান']].map(([hash, pic, label]) =>
  h('a', { href: `#${hash}` }, icon(pic), h('span', { textContent: label }))));
addEventListener('popstate', route); // also fires when an address in the menu is followed
route();
refreshTicket();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); // without it the course still works online
