// The course, in order: every 5 words make one lesson. Pictures are emoji, so no image files are needed.
// Check every word with a German speaker and every meaning with a Bangla speaker before sharing.
const topics = [
  ['শুভেচ্ছা', [
    ['Hallo', 'হ্যালো', '🙋'], ['Tschüss', 'বিদায়', '👋'], ['Guten Morgen', 'শুভ সকাল', '🌅'],
    ['Gute Nacht', 'শুভ রাত্রি', '🌙'], ['Danke', 'ধন্যবাদ', '🙏']]],
  ['ভদ্রতা', [
    ['ja', 'হ্যাঁ', '✅'], ['nein', 'না', '❌'], ['bitte', 'দয়া করে', '🙂'],
    ['Entschuldigung', 'মাফ করবেন', '🙇'], ["Wie geht's?", 'কেমন আছেন?', '🤔']]],
  ['সংখ্যা ১–৫', [
    ['eins', 'এক', '1️⃣'], ['zwei', 'দুই', '2️⃣'], ['drei', 'তিন', '3️⃣'], ['vier', 'চার', '4️⃣'], ['fünf', 'পাঁচ', '5️⃣']]],
  ['সংখ্যা ৬–১০', [
    ['sechs', 'ছয়', '6️⃣'], ['sieben', 'সাত', '7️⃣'], ['acht', 'আট', '8️⃣'], ['neun', 'নয়', '9️⃣'], ['zehn', 'দশ', '🔟']]],
  ['পরিবার', [
    ['die Mutter', 'মা', '👩'], ['der Vater', 'বাবা', '👨'], ['der Bruder', 'ভাই', '👦'],
    ['die Schwester', 'বোন', '👧'], ['das Kind', 'শিশু', '🧒']]],
  ['খাবার', [
    ['das Brot', 'রুটি', '🍞'], ['der Apfel', 'আপেল', '🍎'], ['das Wasser', 'পানি', '💧'],
    ['die Milch', 'দুধ', '🥛'], ['der Reis', 'ভাত', '🍚']]],
  ['খাবার ও পানীয়', [
    ['der Kaffee', 'কফি', '☕'], ['der Tee', 'চা', '🍵'], ['das Ei', 'ডিম', '🥚'],
    ['der Fisch', 'মাছ', '🐟'], ['das Fleisch', 'মাংস', '🥩']]],
  ['বাসা', [
    ['das Haus', 'বাড়ি', '🏠'], ['die Wohnung', 'ফ্ল্যাট', '🏢'], ['das Bett', 'বিছানা', '🛏️'],
    ['die Tür', 'দরজা', '🚪'], ['das Fenster', 'জানালা', '🪟']]],
  ['যাতায়াত', [
    ['der Bus', 'বাস', '🚌'], ['der Zug', 'ট্রেন', '🚆'], ['das Auto', 'গাড়ি', '🚗'],
    ['der Bahnhof', 'রেলস্টেশন', '🚉'], ['der Flughafen', 'বিমানবন্দর', '🛫']]],
  ['চারপাশে', [
    ['die Katze', 'বিড়াল', '🐱'], ['der Hund', 'কুকুর', '🐶'], ['das Buch', 'বই', '📖'],
    ['das Handy', 'মোবাইল ফোন', '📱'], ['die Uhr', 'ঘড়ি', '⌚']]],
  // New topics go at the end: saved progress is keyed by word, so inserting earlier would skip learners past them.
  ['আমি, তুমি, সে', [
    ['ich', 'আমি', '☝️'], ['du', 'তুমি', '👉'], ['er', 'সে (ছেলে)', '👨'],
    ['sie', 'সে (মেয়ে)', '👩'], ['wir', 'আমরা', '👨‍👩‍👧']]],
  ['কাজের শব্দ ১', [
    ['sein', 'হওয়া', '🟰'], ['haben', 'থাকা (আমার আছে)', '🤲'], ['kommen', 'আসা', '🚶'],
    ['gehen', 'যাওয়া', '🏃'], ['wohnen', 'বাস করা', '🏡']]],
  ['প্রশ্ন', [
    ['wer?', 'কে?', '🧑'], ['was?', 'কী?', '❓'], ['wo?', 'কোথায়?', '📍'],
    ['wann?', 'কখন?', '⏰'], ['wie viel?', 'কত?', '💰']]],
  ['সপ্তাহের দিন', [
    ['der Montag', 'সোমবার', '📅'], ['der Dienstag', 'মঙ্গলবার', '📅'], ['der Mittwoch', 'বুধবার', '📅'],
    ['der Donnerstag', 'বৃহস্পতিবার', '📅'], ['der Freitag', 'শুক্রবার', '📅']]],
  ['ছুটির দিন ও সময়', [
    ['der Samstag', 'শনিবার', '🎉'], ['der Sonntag', 'রবিবার', '☀️'], ['heute', 'আজ', '📍'],
    ['morgen', 'আগামীকাল', '➡️'], ['gestern', 'গতকাল', '⬅️']]],
  ['রং', [
    ['rot', 'লাল', '🔴'], ['blau', 'নীল', '🔵'], ['grün', 'সবুজ', '🟢'], ['gelb', 'হলুদ', '🟡'], ['schwarz', 'কালো', '⚫']]],
  ['কাজের শব্দ ২', [
    ['essen', 'খাওয়া', '🍽️'], ['trinken', 'পান করা', '🥤'], ['schlafen', 'ঘুমানো', '😴'],
    ['arbeiten', 'কাজ করা', '💼'], ['lernen', 'শেখা', '✏️']]],
  ['শরীর', [
    ['das Auge', 'চোখ', '👁️'], ['das Ohr', 'কান', '👂'], ['die Nase', 'নাক', '👃'],
    ['die Hand', 'হাত', '✋'], ['der Fuß', 'পা', '🦶']]],
  ['কাপড়', [
    ['die Hose', 'প্যান্ট', '👖'], ['das Hemd', 'শার্ট', '👔'], ['der Schuh', 'জুতা', '👟'],
    ['die Jacke', 'জ্যাকেট', '🧥'], ['das Kleid', 'মেয়েদের জামা', '👗']]],
  ['শহরে', [
    ['der Supermarkt', 'সুপারমার্কেট', '🛒'], ['die Apotheke', 'ওষুধের দোকান', '💊'], ['das Krankenhaus', 'হাসপাতাল', '🏥'],
    ['die Bank', 'ব্যাংক', '🏦'], ['die Schule', 'স্কুল', '🏫']]],
];

export const WORDS = topics.flatMap(([topic, words]) => words.map(([de, bn, pic]) => ({ de, bn, pic, topic })));
