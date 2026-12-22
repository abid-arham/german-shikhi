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
];

export const WORDS = topics.flatMap(([topic, words]) => words.map(([de, bn, pic]) => ({ de, bn, pic, topic })));
