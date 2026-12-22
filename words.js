// The course as game levels. Each level follows one theme of the Goethe A1 exam (see docs/a1-framework.md).
// Every 5 words make one lesson. Pictures are emoji, so no image files are needed.
// Check every word with a German speaker and every meaning with a Bangla speaker before sharing.
export const LEVELS = [
  { title: 'হ্যালো!', icon: '👋', grammar: 'ich / du / Sie, sein আর heißen: Ich heiße Rina. Ich bin aus Bangladesch.', exam: 'বলা ১: নিজের পরিচয় দেওয়া',
    lessons: [
      ['শুভেচ্ছা', [
        ['Hallo', 'হ্যালো', '🙋'], ['Tschüss', 'বিদায়', '👋'], ['Guten Morgen', 'শুভ সকাল', '🌅'],
        ['Gute Nacht', 'শুভ রাত্রি', '🌙'], ['Danke', 'ধন্যবাদ', '🙏']]],
      ['ভদ্রতা', [
        ['ja', 'হ্যাঁ', '✅'], ['nein', 'না', '❌'], ['bitte', 'দয়া করে', '🙂'],
        ['Entschuldigung', 'মাফ করবেন', '🙇'], ["Wie geht's?", 'কেমন আছেন?', '🤔']]],
      ['আমি, তুমি, সে', [
        ['ich', 'আমি', '☝️'], ['du', 'তুমি', '👉'], ['er', 'সে (ছেলে)', '👨'],
        ['sie', 'সে (মেয়ে)', '👩'], ['wir', 'আমরা', '👨‍👩‍👧']]],
      ['আরও শুভেচ্ছা', [
        ['Guten Tag', 'শুভ দিন', '🌞'], ['Guten Abend', 'শুভ সন্ধ্যা', '🌆'], ['Auf Wiedersehen', 'আবার দেখা হবে', '🤝'],
        ['Bis morgen', 'কাল দেখা হবে', '📆'], ['Vielen Dank', 'অনেক ধন্যবাদ', '💐']]],
      ['নাম', [
        ['heißen', 'নাম হওয়া', '🏷️'], ['der Name', 'নাম', '📛'], ['der Vorname', 'নামের প্রথম অংশ', '🔤'],
        ['der Familienname', 'পারিবারিক নাম (পদবি)', '👪'], ['buchstabieren', 'বানান করা', '🔡']]],
      ['কোথা থেকে', [
        ['woher?', 'কোথা থেকে?', '🧭'], ['aus', 'থেকে', '↩️'], ['das Land', 'দেশ', '🗺️'],
        ['Deutschland', 'জার্মানি', '🇩🇪'], ['Bangladesch', 'বাংলাদেশ', '🇧🇩']]],
      ['ভাষা', [
        ['Deutsch', 'জার্মান ভাষা', '💬'], ['Bengalisch', 'বাংলা ভাষা', '🗨️'], ['sprechen', 'কথা বলা', '🗣️'],
        ['verstehen', 'বোঝা', '💡'], ['wiederholen', 'আবার বলা', '🔁']]],
      ['আপনি ও আমরা', [
        ['Sie', 'আপনি', '🤵'], ['ihr', 'তোমরা', '👥'], ['Herr', 'জনাব', '🎩'],
        ['Frau', 'মিসেস', '👒'], ['Freut mich!', 'পরিচিত হয়ে খুশি হলাম', '😊']]]] },
  { title: 'সংখ্যা ও প্রশ্ন', icon: '🔢', grammar: 'প্রশ্ন: wer, was, wo… ক্রিয়া থাকে দ্বিতীয় জায়গায়।', exam: 'বলা ১: ফোন নম্বর বলা · লেখা ১: ফর্ম পূরণ',
    lessons: [
      ['সংখ্যা ১–৫', [
        ['eins', 'এক', '1️⃣'], ['zwei', 'দুই', '2️⃣'], ['drei', 'তিন', '3️⃣'], ['vier', 'চার', '4️⃣'], ['fünf', 'পাঁচ', '5️⃣']]],
      ['সংখ্যা ৬–১০', [
        ['sechs', 'ছয়', '6️⃣'], ['sieben', 'সাত', '7️⃣'], ['acht', 'আট', '8️⃣'], ['neun', 'নয়', '9️⃣'], ['zehn', 'দশ', '🔟']]],
      ['প্রশ্ন', [
        ['wer?', 'কে?', '🧑'], ['was?', 'কী?', '❓'], ['wo?', 'কোথায়?', '📍'],
        ['wann?', 'কখন?', '⏰'], ['wie viel?', 'কত?', '💰']]],
      ['সংখ্যা ১১–১৫', [
        ['elf', 'এগারো', '11'], ['zwölf', 'বারো', '12'], ['dreizehn', 'তেরো', '13'], ['vierzehn', 'চৌদ্দ', '14'], ['fünfzehn', 'পনেরো', '15']]],
      ['সংখ্যা ১৬–২০', [
        ['sechzehn', 'ষোলো', '16'], ['siebzehn', 'সতেরো', '17'], ['achtzehn', 'আঠারো', '18'], ['neunzehn', 'উনিশ', '19'], ['zwanzig', 'বিশ', '20']]],
      ['দশক', [
        ['dreißig', 'ত্রিশ', '30'], ['vierzig', 'চল্লিশ', '40'], ['fünfzig', 'পঞ্চাশ', '50'], ['sechzig', 'ষাট', '60'], ['siebzig', 'সত্তর', '70']]],
      ['বড় সংখ্যা', [
        ['achtzig', 'আশি', '80'], ['neunzig', 'নব্বই', '90'], ['hundert', 'একশো', '100'], ['tausend', 'এক হাজার', '1000'], ['null', 'শূন্য', '0']]],
      ['আরও প্রশ্ন', [
        ['wie?', 'কীভাবে?', '❔'], ['wohin?', 'কোথায় (যাবেন)?', '🚶‍♂️'], ['warum?', 'কেন?', '🤷'],
        ['welcher?', 'কোনটি?', '👆'], ['wie alt?', 'বয়স কত?', '🧓']]],
      ['ফোন ও ঠিকানা', [
        ['die Telefonnummer', 'ফোন নম্বর', '☎️'], ['die Adresse', 'ঠিকানা', '📬'], ['die Straße', 'রাস্তা', '🛣️'],
        ['die Hausnummer', 'বাড়ির নম্বর', '🏘️'], ['die Postleitzahl', 'পোস্ট কোড', '📮']]],
      ['বয়স ও জন্ম', [
        ['das Alter', 'বয়স', '⏳'], ['das Jahr', 'বছর', '🗓️'], ['der Geburtstag', 'জন্মদিন', '🎂'],
        ['der Geburtsort', 'জন্মস্থান', '📍'], ['geboren', 'জন্ম হয়েছে', '👶']]],
      ['ফর্ম পূরণ', [
        ['das Formular', 'ফর্ম', '📋'], ['ledig', 'অবিবাহিত', '🙋‍♂️'], ['verheiratet', 'বিবাহিত', '💍'],
        ['die Unterschrift', 'স্বাক্ষর', '✍️'], ['das Datum', 'তারিখ', '📅']]],
      ['অক্ষর ও লেখা', [
        ['das Alphabet', 'বর্ণমালা', '🔤'], ['der Buchstabe', 'অক্ষর', '🅰️'], ['schreiben', 'লেখা', '✏️'],
        ['lesen', 'পড়া', '📖'], ['die Zahl', 'সংখ্যা', '🔢']]]] },
  { title: 'পরিবার', icon: '👨‍👩‍👧', grammar: 'mein / dein (আমার / তোমার) আর haben: Ich habe einen Bruder.', exam: 'বলা ২: প্রশ্ন করা ও উত্তর দেওয়া',
    lessons: [
      ['পরিবার', [
        ['die Mutter', 'মা', '👩'], ['der Vater', 'বাবা', '👨'], ['der Bruder', 'ভাই', '👦'],
        ['die Schwester', 'বোন', '👧'], ['das Kind', 'শিশু', '🧒']]],
      ['কাজের শব্দ ১', [
        ['sein', 'হওয়া', '🟰'], ['haben', 'থাকা (আমার আছে)', '🤲'], ['kommen', 'আসা', '🚶'],
        ['gehen', 'যাওয়া', '🏃'], ['wohnen', 'বাস করা', '🏡']]],
      ['আরও পরিবার', [
        ['die Eltern', 'মা-বাবা', '👪'], ['die Geschwister', 'ভাইবোন', '👫'], ['der Sohn', 'ছেলে (সন্তান)', '👦'],
        ['die Tochter', 'মেয়ে (সন্তান)', '👧'], ['das Baby', 'ছোট্ট শিশু', '👶']]],
      ['বড় পরিবার', [
        ['die Großmutter', 'দাদি / নানি', '👵'], ['der Großvater', 'দাদা / নানা', '👴'], ['der Onkel', 'চাচা / মামা', '🧔'],
        ['die Tante', 'খালা / ফুফু', '👩‍🦱'], ['die Familie', 'পরিবার', '👨‍👩‍👦']]],
      ['বিয়ে ও বন্ধু', [
        ['der Mann', 'স্বামী / পুরুষ', '🤵'], ['die Frau', 'স্ত্রী / নারী', '👰'], ['der Freund', 'বন্ধু', '🧑‍🤝‍🧑'],
        ['die Freundin', 'বান্ধবী', '👭'], ['die Hochzeit', 'বিয়ে', '💒']]],
      ['মানুষ', [
        ['der Partner', 'সঙ্গী', '💑'], ['die Leute', 'লোকজন', '👥'], ['das Mädchen', 'মেয়ে শিশু', '👧'],
        ['der Junge', 'ছেলে শিশু', '👦'], ['die Person', 'ব্যক্তি', '🧍']]],
      ['আমার, তোমার', [
        ['mein', 'আমার', '🙋'], ['dein', 'তোমার', '👉'], ['unser', 'আমাদের', '🏘️'],
        ['Ihr', 'আপনার', '🤵'], ['zusammen', 'একসাথে', '🤝']]],
      ['কাজের শব্দ ৩', [
        ['lieben', 'ভালোবাসা', '❤️'], ['heiraten', 'বিয়ে করা', '💍'], ['besuchen', 'বেড়াতে যাওয়া', '🧳'],
        ['helfen', 'সাহায্য করা', '🙌'], ['kennen', 'চেনা', '🫱']]],
      ['চেহারা ও বয়স', [
        ['groß', 'বড় / লম্বা', '📏'], ['klein', 'ছোট', '🐭'], ['alt', 'বয়স্ক / পুরনো', '👴'],
        ['jung', 'তরুণ', '🧑'], ['schön', 'সুন্দর', '🌸']]],
      ['আশেপাশের মানুষ', [
        ['das Haustier', 'পোষা প্রাণী', '🐾'], ['der Nachbar', 'প্রতিবেশী', '🏘️'], ['die Nachbarin', 'প্রতিবেশী (নারী)', '🏡'],
        ['der Kollege', 'সহকর্মী', '👔'], ['der Gast', 'অতিথি', '🛎️']]]] },
  { title: 'খাবার ও পানীয়', icon: '🍽️', grammar: 'ein / kein আর möchten: Ich möchte einen Kaffee.', exam: 'বলা ৩: কিছু চাওয়া',
    lessons: [
      ['খাবার', [
        ['das Brot', 'রুটি', '🍞'], ['der Apfel', 'আপেল', '🍎'], ['das Wasser', 'পানি', '💧'],
        ['die Milch', 'দুধ', '🥛'], ['der Reis', 'ভাত', '🍚']]],
      ['খাবার ও পানীয়', [
        ['der Kaffee', 'কফি', '☕'], ['der Tee', 'চা', '🍵'], ['das Ei', 'ডিম', '🥚'],
        ['der Fisch', 'মাছ', '🐟'], ['das Fleisch', 'মাংস', '🥩']]],
      ['কাজের শব্দ ২', [
        ['essen', 'খাওয়া', '🍽️'], ['trinken', 'পান করা', '🥤'], ['schlafen', 'ঘুমানো', '😴'],
        ['arbeiten', 'কাজ করা', '💼'], ['lernen', 'শেখা', '✏️']]]] },
  { title: 'কেনাকাটা', icon: '🛍️', grammar: 'বহুবচন আর দাম: Was kostet die Jacke?', exam: 'পড়া ২: বিজ্ঞাপন মেলানো',
    lessons: [
      ['কাপড়', [
        ['die Hose', 'প্যান্ট', '👖'], ['das Hemd', 'শার্ট', '👔'], ['der Schuh', 'জুতা', '👟'],
        ['die Jacke', 'জ্যাকেট', '🧥'], ['das Kleid', 'মেয়েদের জামা', '👗']]],
      ['রং', [
        ['rot', 'লাল', '🔴'], ['blau', 'নীল', '🔵'], ['grün', 'সবুজ', '🟢'], ['gelb', 'হলুদ', '🟡'], ['schwarz', 'কালো', '⚫']]]] },
  { title: 'সময় ও দিন', icon: '📅', grammar: 'am Montag, um 8 Uhr আর আলাদা হওয়া ক্রিয়া: Der Kurs fängt an.', exam: 'শোনা ৩: ফোনের মেসেজ',
    lessons: [
      ['সপ্তাহের দিন', [
        ['der Montag', 'সোমবার', '📅'], ['der Dienstag', 'মঙ্গলবার', '📅'], ['der Mittwoch', 'বুধবার', '📅'],
        ['der Donnerstag', 'বৃহস্পতিবার', '📅'], ['der Freitag', 'শুক্রবার', '📅']]],
      ['ছুটির দিন ও সময়', [
        ['der Samstag', 'শনিবার', '🎉'], ['der Sonntag', 'রবিবার', '☀️'], ['heute', 'আজ', '📍'],
        ['morgen', 'আগামীকাল', '➡️'], ['gestern', 'গতকাল', '⬅️']]]] },
  { title: 'বাসা', icon: '🏠', grammar: 'কোথায় আছে: in / auf + Dativ: Das Buch ist auf dem Tisch.', exam: 'পড়া ১: ছোট নোট ও ইমেইল',
    lessons: [
      ['বাসা', [
        ['das Haus', 'বাড়ি', '🏠'], ['die Wohnung', 'ফ্ল্যাট', '🏢'], ['das Bett', 'বিছানা', '🛏️'],
        ['die Tür', 'দরজা', '🚪'], ['das Fenster', 'জানালা', '🪟']]],
      ['চারপাশে', [
        ['die Katze', 'বিড়াল', '🐱'], ['der Hund', 'কুকুর', '🐶'], ['das Buch', 'বই', '📖'],
        ['das Handy', 'মোবাইল ফোন', '📱'], ['die Uhr', 'ঘড়ি', '⌚']]]] },
  { title: 'শহরে ও যাতায়াত', icon: '🚆', grammar: 'mit dem Bus, nach Berlin, zum Bahnhof আর আদেশ: Kommen Sie bitte!', exam: 'শোনা ২: ঘোষণা · পড়া ৩: সাইনবোর্ড',
    lessons: [
      ['যাতায়াত', [
        ['der Bus', 'বাস', '🚌'], ['der Zug', 'ট্রেন', '🚆'], ['das Auto', 'গাড়ি', '🚗'],
        ['der Bahnhof', 'রেলস্টেশন', '🚉'], ['der Flughafen', 'বিমানবন্দর', '🛫']]],
      ['শহরে', [
        ['der Supermarkt', 'সুপারমার্কেট', '🛒'], ['die Apotheke', 'ওষুধের দোকান', '💊'], ['das Krankenhaus', 'হাসপাতাল', '🏥'],
        ['die Bank', 'ব্যাংক', '🏦'], ['die Schule', 'স্কুল', '🏫']]]] },
  { title: 'শরীর ও স্বাস্থ্য', icon: '🩺', grammar: 'müssen / dürfen: Ich muss zum Arzt.', exam: 'শোনা ৩: ডাক্তারের চেম্বারের মেসেজ',
    lessons: [
      ['শরীর', [
        ['das Auge', 'চোখ', '👁️'], ['das Ohr', 'কান', '👂'], ['die Nase', 'নাক', '👃'],
        ['die Hand', 'হাত', '✋'], ['der Fuß', 'পা', '🦶']]],
      ['ডাক্তারের কাছে', [
        ['der Arzt', 'ডাক্তার', '🩺'], ['krank', 'অসুস্থ', '🤒'], ['der Kopf', 'মাথা', '🙆'],
        ['die Tablette', 'ট্যাবলেট', '💊'], ['der Termin', 'অ্যাপয়েন্টমেন্ট', '📆']]]] },
  { title: 'কাজ ও পড়াশোনা', icon: '💼', grammar: 'können / wollen আর অতীত (Perfekt): Ich habe gelernt.', exam: 'বলা ২: কাজ নিয়ে প্রশ্ন',
    lessons: [
      ['কাজ ও কোর্স', [
        ['die Arbeit', 'কাজ', '🏭'], ['der Beruf', 'পেশা', '👷'], ['der Lehrer', 'শিক্ষক', '👨‍🏫'],
        ['der Kurs', 'কোর্স', '📚'], ['die Sprache', 'ভাষা', '🗣️']]]] },
  { title: 'অবসর ও আবহাওয়া', icon: '🌤️', grammar: 'gern আর und / aber / denn: Ich lese gern, aber…', exam: 'শোনা ১: ছোট কথোপকথন',
    lessons: [
      ['আবহাওয়া', [
        ['das Wetter', 'আবহাওয়া', '🌤️'], ['die Sonne', 'সূর্য', '🌞'], ['der Regen', 'বৃষ্টি', '🌧️'],
        ['kalt', 'ঠান্ডা', '🥶'], ['warm', 'গরম', '🥵']]]] },
  { title: 'সেবা ও চিঠি', icon: '✉️', grammar: 'war / hatte আর চিঠির শুরু-শেষ: Liebe Anna, … Viele Grüße', exam: 'লেখা ২: ছোট মেসেজ লেখা (৩০ শব্দ)',
    lessons: [
      ['ডাকঘর ও অফিস', [
        ['die Post', 'ডাকঘর', '📮'], ['der Brief', 'চিঠি', '✉️'], ['die Polizei', 'পুলিশ', '👮'],
        ['die E-Mail', 'ইমেইল', '📧'], ['die Briefmarke', 'ডাকটিকিট', '🔖']]]] },
];

export const WORDS = LEVELS.flatMap((level, i) =>
  level.lessons.flatMap(([topic, words]) => words.map(([de, bn, pic]) => ({ de, bn, pic, topic, level: i }))));
