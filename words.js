// The course as game levels. Each level follows one theme of the Goethe A1 exam (see docs/a1-framework.md).
// Every 5 words make one lesson. Each level's sentences are for the sentence-building task;
// they are chosen so their word tiles fit only one correct order.
// Pictures are emoji, so no image files are needed. Each level is a town on the way from Frankfurt to Berlin,
// with one fact about it.
// Check every word with a German speaker and every meaning with a Bangla speaker before sharing.
export const LEVELS = [
  { title: 'হ্যালো!', town: 'Frankfurt', fact: 'জার্মানির সবচেয়ে বড় বিমানবন্দর এখানে।', icon: '👋', grammar: 'ich / du / Sie, sein আর heißen: Ich heiße Rina. Ich bin aus Bangladesch.', exam: 'বলা ১: নিজের পরিচয় দেওয়া',
    sentences: [
      ['Ich heiße Rina.', 'আমার নাম রিনা।'],
      ['Wie heißen Sie?', 'আপনার নাম কী?'],
      ['Ich komme aus Bangladesch.', 'আমি বাংলাদেশ থেকে এসেছি।'],
      ['Woher kommst du?', 'তুমি কোথা থেকে এসেছ?'],
      ['Ich bin Karim.', 'আমি করিম।'],
      ['Ich spreche Bengalisch.', 'আমি বাংলা বলি।'],
      ['Sprechen Sie Deutsch?', 'আপনি কি জার্মান বলেন?'],
      ['Er kommt aus Deutschland.', 'সে জার্মানি থেকে এসেছে।']],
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
  { title: 'সংখ্যা ও প্রশ্ন', town: 'Mainz', fact: 'ছাপাখানার জনক গুটেনবার্গের জন্মশহর।', icon: '🔢', grammar: 'প্রশ্ন: wer, was, wo… ক্রিয়া থাকে দ্বিতীয় জায়গায়।', exam: 'বলা ১: ফোন নম্বর বলা · লেখা ১: ফর্ম পূরণ',
    sentences: [
      ['Wie alt bist du?', 'তোমার বয়স কত?'],
      ['Ich bin zwanzig Jahre alt.', 'আমার বয়স বিশ বছর।'],
      ['Wo wohnen Sie?', 'আপনি কোথায় থাকেন?'],
      ['Wie ist Ihre Telefonnummer?', 'আপনার ফোন নম্বর কী?'],
      ['Wann ist Ihr Geburtstag?', 'আপনার জন্মদিন কবে?'],
      ['Wie ist Ihre Adresse?', 'আপনার ঠিকানা কী?'],
      ['Was ist das?', 'এটা কী?'],
      ['Wer ist das?', 'উনি কে?']],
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
  { title: 'পরিবার', town: 'Koblenz', fact: 'রাইন আর মোজেল নদী এখানে মিলেছে।', icon: '👨‍👩‍👧', grammar: 'mein / dein (আমার / তোমার) আর haben: Ich habe einen Bruder.', exam: 'বলা ২: প্রশ্ন করা ও উত্তর দেওয়া',
    sentences: [
      ['Ich habe einen Bruder.', 'আমার একজন ভাই আছে।'],
      ['Das ist meine Mutter.', 'ইনি আমার মা।'],
      ['Hast du Geschwister?', 'তোমার কি ভাইবোন আছে?'],
      ['Mein Vater heißt Rahim.', 'আমার বাবার নাম রহিম।'],
      ['Meine Schwester wohnt in Dhaka.', 'আমার বোন ঢাকায় থাকে।'],
      ['Ich bin verheiratet.', 'আমি বিবাহিত।'],
      ['Wir haben zwei Kinder.', 'আমাদের দুটি সন্তান আছে।'],
      ['Mein Mann kommt aus Deutschland.', 'আমার স্বামী জার্মানি থেকে এসেছেন।']],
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
  { title: 'খাবার ও পানীয়', town: 'Bonn', fact: 'সুরকার বেটোফেনের জন্মশহর।', icon: '🍽️', grammar: 'ein / kein আর möchten: Ich möchte einen Kaffee.', exam: 'বলা ৩: কিছু চাওয়া',
    sentences: [
      ['Ich möchte einen Kaffee.', 'আমি একটা কফি চাই।'],
      ['Ich esse kein Fleisch.', 'আমি মাংস খাই না।'],
      ['Möchten Sie einen Tee?', 'আপনি কি চা নেবেন?'],
      ['Ich trinke gern Wasser.', 'আমার পানি খেতে ভালো লাগে।'],
      ['Das Essen ist lecker.', 'খাবারটা মজাদার।'],
      ['Ich habe Hunger.', 'আমার খিদে পেয়েছে।'],
      ['Die Rechnung, bitte.', 'বিলটা দিন, প্লিজ।'],
      ['Ich nehme eine Suppe.', 'আমি একটা স্যুপ নেব।']],
    lessons: [
      ['খাবার', [
        ['das Brot', 'রুটি', '🍞'], ['der Apfel', 'আপেল', '🍎'], ['das Wasser', 'পানি', '💧'],
        ['die Milch', 'দুধ', '🥛'], ['der Reis', 'ভাত', '🍚']]],
      ['খাবার ও পানীয়', [
        ['der Kaffee', 'কফি', '☕'], ['der Tee', 'চা', '🍵'], ['das Ei', 'ডিম', '🥚'],
        ['der Fisch', 'মাছ', '🐟'], ['das Fleisch', 'মাংস', '🥩']]],
      ['কাজের শব্দ ২', [
        ['essen', 'খাওয়া', '🍽️'], ['trinken', 'পান করা', '🥤'], ['schlafen', 'ঘুমানো', '😴'],
        ['arbeiten', 'কাজ করা', '💼'], ['lernen', 'শেখা', '✏️']]],
      ['ফল ও সবজি', [
        ['die Banane', 'কলা', '🍌'], ['die Orange', 'কমলা', '🍊'], ['die Kartoffel', 'আলু', '🥔'],
        ['die Tomate', 'টমেটো', '🍅'], ['das Gemüse', 'সবজি', '🥦']]],
      ['রান্নাঘরে', [
        ['der Zucker', 'চিনি', '🍬'], ['das Salz', 'লবণ', '🧂'], ['der Käse', 'পনির', '🧀'],
        ['die Butter', 'মাখন', '🧈'], ['das Öl', 'তেল', '🫒']]],
      ['আরও খাবার', [
        ['das Hähnchen', 'মুরগি', '🍗'], ['die Suppe', 'স্যুপ', '🍲'], ['der Salat', 'সালাদ', '🥗'],
        ['die Nudeln', 'নুডলস', '🍝'], ['das Brötchen', 'ছোট রুটি (বান)', '🥯']]],
      ['পানীয়', [
        ['der Saft', 'জুস', '🧃'], ['die Cola', 'কোলা', '🥤'], ['die Flasche', 'বোতল', '🍾'],
        ['die Tasse', 'কাপ', '☕'], ['das Glas', 'গ্লাস', '🥛']]],
      ['খাওয়ার সময়', [
        ['das Frühstück', 'সকালের নাশতা', '🥐'], ['das Mittagessen', 'দুপুরের খাবার', '🍛'], ['das Abendessen', 'রাতের খাবার', '🍽️'],
        ['der Hunger', 'খিদে', '🤤'], ['der Durst', 'তেষ্টা', '🫗']]],
      ['ক্যাফে ও রেস্টুরেন্ট', [
        ['das Restaurant', 'রেস্টুরেন্ট', '🏪'], ['das Café', 'ক্যাফে', '☕'], ['die Speisekarte', 'মেনু', '📜'],
        ['der Kellner', 'ওয়েটার', '🤵'], ['die Rechnung', 'বিল', '🧾']]],
      ['অর্ডার করা', [
        ['möchten', 'চাওয়া (ভদ্রভাবে)', '🙋‍♀️'], ['nehmen', 'নেওয়া', '🫴'], ['bestellen', 'অর্ডার করা', '📝'],
        ['bezahlen', 'দাম দেওয়া', '💳'], ['das Essen', 'খাবার', '🍱']]],
      ['স্বাদ', [
        ['gern', 'ভালো লাগে', '👍'], ['lecker', 'মজাদার', '😋'], ['satt', 'পেট ভরা', '😌'],
        ['scharf', 'ঝাল', '🌶️'], ['süß', 'মিষ্টি', '🍭']]],
      ['রান্না ও পছন্দ', [
        ['kochen', 'রান্না করা', '🍳'], ['schmecken', 'স্বাদ লাগা', '👅'], ['brauchen', 'দরকার হওয়া', '🧺'],
        ['mögen', 'পছন্দ করা', '💖'], ['probieren', 'চেখে দেখা', '🤏']]],
      ['ein / kein', [
        ['ein', 'একটি', '☝️'], ['kein', 'কোনো … নয়', '🚫'], ['nicht', 'না (নয়)', '🙅'],
        ['noch', 'আরও / এখনও', '➕'], ['genug', 'যথেষ্ট', '👌']]],
      ['থালা-বাসন', [
        ['der Teller', 'প্লেট', '🍽️'], ['der Löffel', 'চামচ', '🥄'], ['das Messer', 'ছুরি', '🔪'],
        ['die Gabel', 'কাঁটাচামচ', '🍴'], ['das Stück', 'টুকরা', '🍰']]]] },
  { title: 'কেনাকাটা', town: 'Köln', fact: 'এখানকার গির্জার চূড়া ১৫৭ মিটার উঁচু।', icon: '🛍️', grammar: 'বহুবচন আর দাম: Was kostet die Jacke?', exam: 'পড়া ২: বিজ্ঞাপন মেলানো',
    sentences: [
      ['Was kostet die Jacke?', 'জ্যাকেটটার দাম কত?'],
      ['Die Schuhe sind teuer.', 'জুতাগুলো দামি।'],
      ['Ich suche eine Hose.', 'আমি একটা প্যান্ট খুঁজছি।'],
      ['Haben Sie das in Blau?', 'এটা কি নীল রঙে আছে?'],
      ['Die Äpfel kosten zwei Euro.', 'আপেলগুলোর দাম দুই ইউরো।'],
      ['Ich zahle mit Karte.', 'আমি কার্ডে দাম দেব।'],
      ['Kann ich das anprobieren?', 'আমি কি এটা পরে দেখতে পারি?'],
      ['Der Supermarkt ist heute geschlossen.', 'সুপারমার্কেট আজ বন্ধ।']],
    lessons: [
      ['কাপড়', [
        ['die Hose', 'প্যান্ট', '👖'], ['das Hemd', 'শার্ট', '👔'], ['der Schuh', 'জুতা', '👟'],
        ['die Jacke', 'জ্যাকেট', '🧥'], ['das Kleid', 'মেয়েদের জামা', '👗']]],
      ['রং', [
        ['rot', 'লাল', '🔴'], ['blau', 'নীল', '🔵'], ['grün', 'সবুজ', '🟢'], ['gelb', 'হলুদ', '🟡'], ['schwarz', 'কালো', '⚫']]],
      ['আরও রং', [
        ['weiß', 'সাদা', '⚪'], ['grau', 'ধূসর', '🩶'], ['braun', 'বাদামি', '🟤'], ['orange', 'কমলা রং', '🟠'], ['lila', 'বেগুনি', '🟣']]],
      ['আরও কাপড়', [
        ['der Pullover', 'সোয়েটার', '🧶'], ['der Mantel', 'কোট', '🧥'], ['die Socke', 'মোজা', '🧦'],
        ['die Mütze', 'টুপি', '🧢'], ['der Rock', 'স্কার্ট', '🩳']]],
      ['দোকান', [
        ['das Geschäft', 'দোকান', '🏬'], ['der Markt', 'বাজার', '🧺'], ['die Bäckerei', 'বেকারি', '🥖'],
        ['das Kaufhaus', 'ডিপার্টমেন্ট স্টোর', '🏢'], ['der Kiosk', 'ছোট দোকান (কিয়স্ক)', '🗞️']]],
      ['দাম', [
        ['der Preis', 'দাম', '🏷️'], ['der Euro', 'ইউরো', '💶'], ['der Cent', 'সেন্ট', '🪙'],
        ['billig', 'সস্তা', '📉'], ['teuer', 'দামি', '💎']]],
      ['টাকা-পয়সা', [
        ['das Geld', 'টাকা', '💵'], ['bar', 'নগদ', '💴'], ['die Karte', 'কার্ড', '💳'],
        ['kosten', 'দাম হওয়া', '💲'], ['zahlen', 'পরিশোধ করা', '🤑']]],
      ['কেনাকাটার কাজ', [
        ['kaufen', 'কেনা', '🛍️'], ['verkaufen', 'বিক্রি করা', '🏪'], ['suchen', 'খোঁজা', '🔍'],
        ['finden', 'খুঁজে পাওয়া', '🎯'], ['anprobieren', 'পরে দেখা', '🪞']]],
      ['মাপ ও পরিমাণ', [
        ['das Kilo', 'কেজি', '⚖️'], ['das Gramm', 'গ্রাম', '⚖️'], ['der Liter', 'লিটার', '🫙'],
        ['die Packung', 'প্যাকেট', '📦'], ['die Dose', 'টিন / কৌটা', '🥫']]],
      ['কেমন জিনিস', [
        ['neu', 'নতুন', '✨'], ['gut', 'ভালো', '👍'], ['schlecht', 'খারাপ', '👎'],
        ['lang', 'লম্বা (দৈর্ঘ্যে)', '📏'], ['kurz', 'ছোট (দৈর্ঘ্যে)', '✂️']]],
      ['বিজ্ঞাপন', [
        ['das Angebot', 'অফার', '🎁'], ['die Anzeige', 'বিজ্ঞাপন', '📰'], ['günstig', 'কম দামে', '👌'],
        ['geöffnet', 'খোলা', '🟢'], ['geschlossen', 'বন্ধ', '🔴']]],
      ['দোকানে', [
        ['die Kleidung', 'পোশাক', '👚'], ['die Größe', 'সাইজ', '📐'], ['die Farbe', 'রং', '🎨'],
        ['die Tüte', 'দোকানের ব্যাগ', '🛍️'], ['die Kasse', 'ক্যাশ কাউন্টার', '🧾']]]] },
  { title: 'সময় ও দিন', town: 'Düsseldorf', fact: 'সবচেয়ে বেশি মানুষের রাজ্যটির রাজধানী।', icon: '📅', grammar: 'am Montag, um 8 Uhr আর আলাদা হওয়া ক্রিয়া: Der Kurs fängt an.', exam: 'শোনা ৩: ফোনের মেসেজ',
    sentences: [
      ['Der Kurs fängt um neun Uhr an.', 'কোর্স নয়টায় শুরু হয়।'],
      ['Ich stehe um sieben Uhr auf.', 'আমি সাতটায় ঘুম থেকে উঠি।'],
      ['Am Montag arbeite ich.', 'সোমবার আমি কাজ করি।'],
      ['Im Sommer ist es warm.', 'গ্রীষ্মে গরম থাকে।'],
      ['Wie spät ist es?', 'কয়টা বাজে?'],
      ['Es ist halb drei.', 'আড়াইটা বাজে।'],
      ['Ich rufe dich morgen an.', 'আমি তোমাকে কাল ফোন করব।'],
      ['Wir kaufen am Samstag ein.', 'আমরা শনিবার বাজার করি।']],
    lessons: [
      ['সপ্তাহের দিন', [
        ['der Montag', 'সোমবার', '📅'], ['der Dienstag', 'মঙ্গলবার', '📅'], ['der Mittwoch', 'বুধবার', '📅'],
        ['der Donnerstag', 'বৃহস্পতিবার', '📅'], ['der Freitag', 'শুক্রবার', '📅']]],
      ['ছুটির দিন ও সময়', [
        ['der Samstag', 'শনিবার', '🎉'], ['der Sonntag', 'রবিবার', '☀️'], ['heute', 'আজ', '📍'],
        ['morgen', 'আগামীকাল', '➡️'], ['gestern', 'গতকাল', '⬅️']]],
      ['মাস ১', [
        ['der Januar', 'জানুয়ারি', '❄️'], ['der Februar', 'ফেব্রুয়ারি', '💝'], ['der März', 'মার্চ', '🌱'],
        ['der April', 'এপ্রিল', '🌷'], ['der Mai', 'মে', '🌼']]],
      ['মাস ২', [
        ['der Juni', 'জুন', '☀️'], ['der Juli', 'জুলাই', '🏖️'], ['der August', 'আগস্ট', '🌻'],
        ['der September', 'সেপ্টেম্বর', '🍂'], ['der Oktober', 'অক্টোবর', '🎃']]],
      ['মাস ও ঋতু', [
        ['der November', 'নভেম্বর', '🌧️'], ['der Dezember', 'ডিসেম্বর', '🎄'], ['der Frühling', 'বসন্ত', '🌸'],
        ['der Sommer', 'গ্রীষ্ম', '🌞'], ['der Herbst', 'শরৎ / হেমন্ত', '🍁']]],
      ['সপ্তাহ ও মাস', [
        ['der Winter', 'শীত', '⛄'], ['die Woche', 'সপ্তাহ', '🗓️'], ['der Monat', 'মাস', '📆'],
        ['der Tag', 'দিন', '🌤️'], ['das Wochenende', 'সপ্তাহান্ত', '🛋️']]],
      ['দিনের ভাগ', [
        ['der Morgen', 'সকাল', '🌄'], ['der Mittag', 'দুপুর', '🕛'], ['der Nachmittag', 'বিকেল', '🕒'],
        ['der Abend', 'সন্ধ্যা', '🌆'], ['die Nacht', 'রাত', '🌃']]],
      ['ঘড়ি', [
        ['die Uhrzeit', 'সময় (ঘড়ির)', '⌚'], ['die Stunde', 'ঘণ্টা', '⏱️'], ['die Minute', 'মিনিট', '⏲️'],
        ['halb', 'আধা', '🕧'], ['das Viertel', 'পোয়া (১৫ মিনিট)', '🕒']]],
      ['এখন ও পরে', [
        ['jetzt', 'এখন', '⏰'], ['später', 'পরে', '⏩'], ['früh', 'তাড়াতাড়ি', '🐓'],
        ['spät', 'দেরিতে', '🌙'], ['bald', 'শিগগিরই', '⌛']]],
      ['কত ঘন ঘন', [
        ['immer', 'সবসময়', '♾️'], ['oft', 'প্রায়ই', '🔁'], ['manchmal', 'মাঝে মাঝে', '🌗'],
        ['nie', 'কখনো না', '🚫'], ['jeden Tag', 'প্রতিদিন', '📅']]],
      ['দিনের কাজ', [
        ['aufstehen', 'ঘুম থেকে ওঠা', '🛏️'], ['anfangen', 'শুরু হওয়া', '▶️'], ['aufhören', 'থামা', '⏹️'],
        ['einkaufen', 'বাজার করা', '🛒'], ['fernsehen', 'টিভি দেখা', '📺']]],
      ['আরও রুটিন', [
        ['duschen', 'গোসল করা', '🚿'], ['frühstücken', 'নাশতা করা', '🥐'], ['anrufen', 'ফোন করা', '📞'],
        ['abholen', 'আনতে যাওয়া', '🚗'], ['mitkommen', 'সাথে আসা', '👫']]]] },
  { title: 'বাসা', town: 'Dortmund', fact: 'জার্মানির সবচেয়ে বড় ফুটবল স্টেডিয়াম এখানে।', icon: '🏠', grammar: 'কোথায় আছে: in / auf + Dativ: Das Buch ist auf dem Tisch.', exam: 'পড়া ১: ছোট নোট ও ইমেইল',
    sentences: [
      ['Das Buch ist auf dem Tisch.', 'বইটা টেবিলের ওপরে।'],
      ['Die Katze ist unter dem Bett.', 'বিড়ালটা বিছানার নিচে।'],
      ['Meine Wohnung hat drei Zimmer.', 'আমার ফ্ল্যাটে তিনটা রুম আছে।'],
      ['Die Küche ist sehr klein.', 'রান্নাঘরটা খুব ছোট।'],
      ['Die Miete ist teuer.', 'ভাড়া অনেক বেশি।'],
      ['Wir ziehen im Mai um.', 'আমরা মে মাসে বাসা বদল করব।'],
      ['Das Sofa steht im Wohnzimmer.', 'সোফাটা বসার ঘরে।'],
      ['Der Schlüssel liegt neben der Lampe.', 'চাবিটা বাতির পাশে।']],
    lessons: [
      ['বাসা', [
        ['das Haus', 'বাড়ি', '🏠'], ['die Wohnung', 'ফ্ল্যাট', '🏢'], ['das Bett', 'বিছানা', '🛏️'],
        ['die Tür', 'দরজা', '🚪'], ['das Fenster', 'জানালা', '🪟']]],
      ['চারপাশে', [
        ['die Katze', 'বিড়াল', '🐱'], ['der Hund', 'কুকুর', '🐶'], ['das Buch', 'বই', '📖'],
        ['das Handy', 'মোবাইল ফোন', '📱'], ['die Uhr', 'ঘড়ি', '⌚']]],
      ['ঘরগুলো', [
        ['das Zimmer', 'রুম', '🚪'], ['die Küche', 'রান্নাঘর', '🍳'], ['das Bad', 'বাথরুম', '🛁'],
        ['das Schlafzimmer', 'শোবার ঘর', '🛏️'], ['das Wohnzimmer', 'বসার ঘর', '🛋️']]],
      ['বাসার অংশ', [
        ['der Balkon', 'বারান্দা', '🌇'], ['der Garten', 'বাগান', '🌳'], ['die Treppe', 'সিঁড়ি', '🪜'],
        ['der Keller', 'মাটির নিচের ঘর', '📦'], ['der Stock', 'তলা', '🏢']]],
      ['আসবাব', [
        ['der Tisch', 'টেবিল', '🪵'], ['der Stuhl', 'চেয়ার', '🪑'], ['der Schrank', 'আলমারি', '🗄️'],
        ['das Sofa', 'সোফা', '🛋️'], ['die Lampe', 'বাতি', '💡']]],
      ['যন্ত্রপাতি', [
        ['der Kühlschrank', 'ফ্রিজ', '🧊'], ['die Waschmaschine', 'ওয়াশিং মেশিন', '🫧'], ['der Herd', 'চুলা', '🔥'],
        ['der Fernseher', 'টিভি', '📺'], ['der Computer', 'কম্পিউটার', '💻']]],
      ['ভাড়া', [
        ['die Miete', 'ভাড়া', '💶'], ['der Vermieter', 'বাড়িওয়ালা', '🧑‍💼'], ['mieten', 'ভাড়া নেওয়া', '✍️'],
        ['die Nebenkosten', 'বাড়তি খরচ (বিদ্যুৎ, পানি)', '🧾'], ['die Kaution', 'জামানত', '🔐']]],
      ['বাসা বদল', [
        ['umziehen', 'বাসা বদল করা', '🚚'], ['einziehen', 'বাসায় ওঠা', '📥'], ['ausziehen', 'বাসা ছাড়া', '📤'],
        ['die Möbel', 'আসবাবপত্র', '🪑'], ['der Schlüssel', 'চাবি', '🔑']]],
      ['কেমন বাসা', [
        ['hell', 'আলো-ঝলমলে', '🔆'], ['dunkel', 'অন্ধকার', '🌑'], ['ruhig', 'শান্ত', '🤫'],
        ['laut', 'শব্দময়', '🔊'], ['modern', 'আধুনিক', '🏙️']]],
      ['কোথায় আছে', [
        ['auf', 'ওপরে', '⬆️'], ['unter', 'নিচে', '⬇️'], ['neben', 'পাশে', '↔️'],
        ['hier', 'এখানে', '📍'], ['dort', 'সেখানে', '👉']]],
      ['ঘরের কাজ', [
        ['putzen', 'পরিষ্কার করা', '🧹'], ['waschen', 'ধোয়া', '🧼'], ['aufräumen', 'গোছানো', '🧺'],
        ['öffnen', 'খোলা', '🔓'], ['schließen', 'বন্ধ করা', '🔒']]],
      ['বাসার জিনিস', [
        ['die Heizung', 'হিটার', '♨️'], ['das Licht', 'আলো', '💡'], ['der Müll', 'ময়লা', '🗑️'],
        ['die Dusche', 'শাওয়ার', '🚿'], ['die Toilette', 'টয়লেট', '🚽']]]] },
  { title: 'শহরে ও যাতায়াত', town: 'Bremen', fact: 'রূপকথার চার পশু-বাদকের শহর।', icon: '🚆', grammar: 'mit dem Bus, nach Berlin, zum Bahnhof আর আদেশ: Kommen Sie bitte!', exam: 'শোনা ২: ঘোষণা · পড়া ৩: সাইনবোর্ড',
    sentences: [
      ['Ich fahre mit dem Bus.', 'আমি বাসে যাই।'],
      ['Wir fliegen nach Berlin.', 'আমরা বিমানে বার্লিন যাচ্ছি।'],
      ['Wie komme ich zum Bahnhof?', 'রেলস্টেশনে কীভাবে যাব?'],
      ['Gehen Sie geradeaus.', 'সোজা যান।'],
      ['Gehen Sie nach links.', 'বাঁ দিকে যান।'],
      ['Der Zug hat Verspätung.', 'ট্রেনটা দেরিতে আসছে।'],
      ['Steigen Sie in Köln um.', 'কোলোনে ট্রেন বদলান।'],
      ['Die Haltestelle ist hier rechts.', 'স্টপটা এখানে ডান দিকে।']],
    lessons: [
      ['যাতায়াত', [
        ['der Bus', 'বাস', '🚌'], ['der Zug', 'ট্রেন', '🚆'], ['das Auto', 'গাড়ি', '🚗'],
        ['der Bahnhof', 'রেলস্টেশন', '🚉'], ['der Flughafen', 'বিমানবন্দর', '🛫']]],
      ['শহরে', [
        ['der Supermarkt', 'সুপারমার্কেট', '🛒'], ['die Apotheke', 'ওষুধের দোকান', '💊'], ['das Krankenhaus', 'হাসপাতাল', '🏥'],
        ['die Bank', 'ব্যাংক', '🏦'], ['die Schule', 'স্কুল', '🏫']]],
      ['শহরের যানবাহন', [
        ['die U-Bahn', 'মেট্রো', '🚇'], ['die S-Bahn', 'লোকাল ট্রেন', '🚈'], ['die Straßenbahn', 'ট্রাম', '🚋'],
        ['das Taxi', 'ট্যাক্সি', '🚕'], ['das Fahrrad', 'সাইকেল', '🚲']]],
      ['দূরের যাত্রা', [
        ['das Flugzeug', 'বিমান', '✈️'], ['das Schiff', 'জাহাজ', '🚢'], ['das Motorrad', 'মোটরসাইকেল', '🏍️'],
        ['zu Fuß', 'হেঁটে', '🚶'], ['der Verkehr', 'যান চলাচল', '🚥']]],
      ['স্টেশনে', [
        ['die Fahrkarte', 'টিকিট', '🎫'], ['das Gleis', 'প্ল্যাটফর্ম', '🛤️'], ['die Haltestelle', 'স্টপ', '🚏'],
        ['der Fahrplan', 'সময়সূচি', '🗒️'], ['die Abfahrt', 'ছাড়ার সময়', '⏱️']]],
      ['ঘোষণা', [
        ['die Ankunft', 'পৌঁছানোর সময়', '🛬'], ['die Verspätung', 'দেরি', '⏳'], ['der Automat', 'টিকিট মেশিন', '🏧'],
        ['die Durchsage', 'ঘোষণা', '📢'], ['der Ausgang', 'বের হওয়ার পথ', '🚪']]],
      ['রাস্তায়', [
        ['der Eingang', 'ঢোকার পথ', '🚪'], ['die Ecke', 'কোণ', '📐'], ['die Ampel', 'ট্রাফিক বাতি', '🚦'],
        ['der Platz', 'চত্বর', '⛲'], ['die Brücke', 'সেতু', '🌉']]],
      ['দিক', [
        ['links', 'বাঁয়ে', '⬅️'], ['rechts', 'ডানে', '➡️'], ['geradeaus', 'সোজা', '⬆️'],
        ['weit', 'দূরে', '🏞️'], ['nah', 'কাছে', '📍']]],
      ['শহর ও গ্রাম', [
        ['die Stadt', 'শহর', '🏙️'], ['das Dorf', 'গ্রাম', '🏡'], ['das Zentrum', 'কেন্দ্র', '🎯'],
        ['das Hotel', 'হোটেল', '🏨'], ['das Kino', 'সিনেমা হল', '🎬']]],
      ['আরও জায়গা', [
        ['das Museum', 'জাদুঘর', '🖼️'], ['der Park', 'পার্ক', '🌳'], ['die Kirche', 'গির্জা', '⛪'],
        ['das Rathaus', 'নগর ভবন', '🏛️'], ['die Moschee', 'মসজিদ', '🕌']]],
      ['ভ্রমণ', [
        ['die Reise', 'ভ্রমণ', '🗺️'], ['der Urlaub', 'ছুটি', '🏖️'], ['das Gepäck', 'মালপত্র', '🎒'],
        ['der Koffer', 'স্যুটকেস', '🧳'], ['der Pass', 'পাসপোর্ট', '🛂']]],
      ['চলাচল', [
        ['fahren', 'যাওয়া (গাড়িতে)', '🚗'], ['fliegen', 'উড়ে যাওয়া', '✈️'], ['einsteigen', 'ওঠা (গাড়িতে)', '⬆️'],
        ['aussteigen', 'নামা', '⬇️'], ['umsteigen', 'গাড়ি বদলানো', '🔄']]],
      ['পৌঁছানো ও অপেক্ষা', [
        ['ankommen', 'পৌঁছানো', '🏁'], ['abfahren', 'ছেড়ে যাওয়া', '👋'], ['warten', 'অপেক্ষা করা', '⏳'],
        ['parken', 'পার্ক করা', '🅿️'], ['zeigen', 'দেখানো', '👉']]],
      ['সাইনবোর্ড', [
        ['der Eintritt', 'প্রবেশ', '🎟️'], ['frei', 'খালি', '🆓'], ['besetzt', 'ভর্তি', '⛔'],
        ['verboten', 'নিষিদ্ধ', '🚫'], ['die Information', 'তথ্যকেন্দ্র', 'ℹ️']]]] },
  { title: 'শরীর ও স্বাস্থ্য', town: 'Hamburg', fact: 'জার্মানির সবচেয়ে বড় সমুদ্রবন্দর এখানে।', icon: '🩺', grammar: 'müssen / dürfen: Ich muss zum Arzt.', exam: 'শোনা ৩: ডাক্তারের চেম্বারের মেসেজ',
    sentences: [
      ['Ich muss zum Arzt.', 'আমাকে ডাক্তারের কাছে যেতে হবে।'],
      ['Mein Kopf tut weh.', 'আমার মাথা ব্যথা করছে।'],
      ['Ich habe Fieber.', 'আমার জ্বর।'],
      ['Sie müssen im Bett bleiben.', 'আপনাকে বিছানায় থাকতে হবে।'],
      ['Ich brauche einen Termin.', 'আমার একটা অ্যাপয়েন্টমেন্ট দরকার।'],
      ['Darf ich Wasser trinken?', 'আমি কি পানি খেতে পারি?'],
      ['Sie müssen die Tabletten nehmen.', 'আপনাকে ট্যাবলেটগুলো খেতে হবে।'],
      ['Rufen Sie einen Krankenwagen!', 'একটা অ্যাম্বুলেন্স ডাকুন!']],
    lessons: [
      ['শরীর', [
        ['das Auge', 'চোখ', '👁️'], ['das Ohr', 'কান', '👂'], ['die Nase', 'নাক', '👃'],
        ['die Hand', 'হাত', '✋'], ['der Fuß', 'পায়ের পাতা', '🦶']]],
      ['ডাক্তারের কাছে', [
        ['der Arzt', 'ডাক্তার', '🩺'], ['krank', 'অসুস্থ', '🤒'], ['der Kopf', 'মাথা', '🙆'],
        ['die Tablette', 'ট্যাবলেট', '💊'], ['der Termin', 'অ্যাপয়েন্টমেন্ট', '📆']]],
      ['শরীর ২', [
        ['der Bauch', 'পেট', '🫃'], ['der Rücken', 'পিঠ', '🔙'], ['das Bein', 'পা', '🦵'],
        ['der Arm', 'বাহু', '🦾'], ['der Zahn', 'দাঁত', '🦷']]],
      ['শরীর ৩', [
        ['der Hals', 'গলা', '🧣'], ['das Haar', 'চুল', '💇'], ['der Mund', 'মুখ', '👄'],
        ['das Gesicht', 'চেহারা', '🙂'], ['der Körper', 'শরীর', '🧍']]],
      ['অসুখ', [
        ['die Schmerzen', 'ব্যথা', '🤕'], ['das Fieber', 'জ্বর', '🌡️'], ['die Erkältung', 'সর্দি', '🤧'],
        ['der Husten', 'কাশি', '😷'], ['gesund', 'সুস্থ', '💪']]],
      ['ডাক্তারখানা', [
        ['die Praxis', 'চেম্বার', '🏥'], ['die Sprechstunde', 'রোগী দেখার সময়', '🕘'], ['die Versicherung', 'বিমা', '📄'],
        ['das Rezept', 'প্রেসক্রিপশন', '📝'], ['der Zahnarzt', 'দাঁতের ডাক্তার', '🦷']]],
      ['জরুরি', [
        ['der Notfall', 'জরুরি অবস্থা', '🚨'], ['der Krankenwagen', 'অ্যাম্বুলেন্স', '🚑'], ['Hilfe!', 'সাহায্য করুন!', '🆘'],
        ['die Medizin', 'ওষুধ', '💊'], ['wehtun', 'ব্যথা করা', '😣']]],
      ['নিয়ম', [
        ['müssen', 'করতেই হবে', '❗'], ['dürfen', 'অনুমতি থাকা', '✅'], ['sollen', 'উচিত', '👆'],
        ['liegen', 'শুয়ে থাকা', '🛌'], ['bleiben', 'থেকে যাওয়া', '🏠']]]] },
  { title: 'কাজ ও পড়াশোনা', town: 'Hannover', fact: 'বিশাল শিল্পমেলা Hannover Messe এখানে বসে।', icon: '💼', grammar: 'können / wollen আর অতীত (Perfekt): Ich habe gelernt.', exam: 'বলা ২: কাজ নিয়ে প্রশ্ন',
    sentences: [
      ['Ich kann gut kochen.', 'আমি ভালো রান্না করতে পারি।'],
      ['Ich will Deutsch lernen.', 'আমি জার্মান শিখতে চাই।'],
      ['Ich habe gestern gearbeitet.', 'আমি গতকাল কাজ করেছি।'],
      ['Was sind Sie von Beruf?', 'আপনার পেশা কী?'],
      ['Ich bin Krankenschwester.', 'আমি নার্স।'],
      ['Wir haben viel gelernt.', 'আমরা অনেক শিখেছি।'],
      ['Können Sie das bitte erklären?', 'আপনি কি এটা বুঝিয়ে বলতে পারবেন?'],
      ['Er arbeitet in einer Firma.', 'সে একটা কোম্পানিতে কাজ করে।']],
    lessons: [
      ['কাজ ও কোর্স', [
        ['die Arbeit', 'কাজ', '🏭'], ['der Beruf', 'পেশা', '👷'], ['der Lehrer', 'শিক্ষক', '👨‍🏫'],
        ['der Kurs', 'কোর্স', '📚'], ['die Sprache', 'ভাষা', '🗣️']]],
      ['পেশা', [
        ['der Ingenieur', 'প্রকৌশলী', '🛠️'], ['die Krankenschwester', 'নার্স', '👩‍⚕️'], ['der Koch', 'রাঁধুনি', '👨‍🍳'],
        ['der Fahrer', 'চালক', '🚖'], ['der Verkäufer', 'বিক্রেতা', '🧑‍💼']]],
      ['আরও পেশা', [
        ['der Student', 'ছাত্র (বিশ্ববিদ্যালয়)', '🎓'], ['die Lehrerin', 'শিক্ষিকা', '👩‍🏫'], ['der Arbeiter', 'শ্রমিক', '👷'],
        ['die Hausfrau', 'গৃহিণী', '🏠'], ['der Chef', 'বস', '🕴️']]],
      ['কর্মস্থল', [
        ['die Firma', 'কোম্পানি', '🏢'], ['das Büro', 'অফিস', '🗂️'], ['die Fabrik', 'কারখানা', '🏭'],
        ['der Arbeitsplatz', 'কর্মস্থল', '🧰'], ['der Job', 'চাকরি', '💼']]],
      ['চাকরির কথা', [
        ['der Lohn', 'বেতন', '💰'], ['die Stelle', 'পদ (চাকরির)', '📌'], ['arbeitslos', 'বেকার', '😔'],
        ['die Bewerbung', 'চাকরির আবেদন', '📨'], ['die Erfahrung', 'অভিজ্ঞতা', '🧠']]],
      ['পড়াশোনা', [
        ['die Universität', 'বিশ্ববিদ্যালয়', '🏛️'], ['die Prüfung', 'পরীক্ষা', '📝'], ['die Hausaufgabe', 'বাড়ির কাজ', '📓'],
        ['die Klasse', 'ক্লাস', '🏫'], ['das Zeugnis', 'সনদ / রেজাল্ট', '📜']]],
      ['ক্লাসে', [
        ['das Heft', 'খাতা', '📒'], ['der Kuli', 'কলম', '🖊️'], ['das Papier', 'কাগজ', '📄'],
        ['das Wörterbuch', 'অভিধান', '📕'], ['die Frage', 'প্রশ্ন', '❓']]],
      ['প্রশ্ন ও উত্তর', [
        ['die Antwort', 'উত্তর', '💬'], ['fragen', 'জিজ্ঞেস করা', '🙋'], ['antworten', 'উত্তর দেওয়া', '🗨️'],
        ['erklären', 'বুঝিয়ে বলা', '🧑‍🏫'], ['üben', 'অনুশীলন করা', '🔁']]],
      ['পারা ও চাওয়া', [
        ['können', 'পারা', '💪'], ['wollen', 'চাওয়া (ইচ্ছা)', '🎯'], ['wissen', 'জানা', '💡'],
        ['machen', 'করা', '🛠️'], ['studieren', 'পড়াশোনা করা', '📚']]],
      ['আগে যা করেছি', [
        ['gearbeitet', 'কাজ করেছে', '🏗️'], ['gelernt', 'শিখেছে', '📗'], ['gegessen', 'খেয়েছে', '🍽️'],
        ['geschlafen', 'ঘুমিয়েছে', '💤'], ['gesehen', 'দেখেছে', '👀']]]] },
  { title: 'অবসর ও আবহাওয়া', town: 'Leipzig', fact: 'সুরকার বাখ এখানে ২৭ বছর কাজ করেছেন।', icon: '🌤️', grammar: 'gern আর und / aber / denn: Ich lese gern, aber…', exam: 'শোনা ১: ছোট কথোপকথন',
    sentences: [
      ['Ich spiele gern Fußball.', 'আমার ফুটবল খেলতে ভালো লাগে।'],
      ['Das Wetter ist heute schön.', 'আজ আবহাওয়া সুন্দর।'],
      ['Ich lese gern, aber mein Bruder nicht.', 'আমার পড়তে ভালো লাগে, কিন্তু আমার ভাইয়ের না।'],
      ['Wir bleiben zu Hause, denn es ist kalt.', 'আমরা বাসায় থাকছি, কারণ ঠান্ডা।'],
      ['Möchtest du ins Kino gehen?', 'তুমি কি সিনেমা দেখতে যেতে চাও?'],
      ['Am Wochenende schwimme ich.', 'সপ্তাহান্তে আমি সাঁতার কাটি।'],
      ['Hörst du gern Musik?', 'তোমার কি গান শুনতে ভালো লাগে?'],
      ['Im Winter gibt es Schnee.', 'শীতে তুষার পড়ে।']],
    lessons: [
      ['আবহাওয়া', [
        ['das Wetter', 'আবহাওয়া', '🌤️'], ['die Sonne', 'সূর্য', '🌞'], ['der Regen', 'বৃষ্টি', '🌧️'],
        ['kalt', 'ঠান্ডা', '🥶'], ['warm', 'গরম', '🥵']]],
      ['আবহাওয়া ২', [
        ['der Schnee', 'তুষার', '❄️'], ['der Wind', 'বাতাস', '🌬️'], ['die Wolke', 'মেঘ', '☁️'],
        ['das Gewitter', 'ঝড়বৃষ্টি', '⛈️'], ['die Temperatur', 'তাপমাত্রা', '🌡️']]],
      ['কেমন আবহাওয়া', [
        ['heiß', 'খুব গরম', '🔥'], ['kühl', 'শীতল', '🍃'], ['sonnig', 'রোদেলা', '😎'],
        ['regnerisch', 'বৃষ্টিময়', '☔'], ['der Grad', 'ডিগ্রি', '🌡️']]],
      ['প্রকৃতি', [
        ['der Baum', 'গাছ', '🌳'], ['die Blume', 'ফুল', '🌺'], ['das Meer', 'সমুদ্র', '🌊'],
        ['der See', 'হ্রদ', '🏞️'], ['der Berg', 'পাহাড়', '⛰️']]],
      ['প্রাণী', [
        ['das Tier', 'প্রাণী', '🐾'], ['der Vogel', 'পাখি', '🐦'], ['das Pferd', 'ঘোড়া', '🐴'],
        ['die Kuh', 'গরু', '🐄'], ['das Huhn', 'মুরগি', '🐔']]],
      ['খেলাধুলা', [
        ['der Sport', 'খেলাধুলা', '🏅'], ['der Fußball', 'ফুটবল', '⚽'], ['schwimmen', 'সাঁতার কাটা', '🏊'],
        ['spielen', 'খেলা করা', '🎲'], ['laufen', 'দৌড়ানো', '🏃']]],
      ['শখ', [
        ['das Hobby', 'শখ', '🎨'], ['die Musik', 'গান-বাজনা', '🎵'], ['singen', 'গান গাওয়া', '🎤'],
        ['tanzen', 'নাচা', '💃'], ['das Foto', 'ছবি', '📷']]],
      ['অবসরে', [
        ['die Freizeit', 'অবসর', '🛋️'], ['das Spiel', 'গেম', '🎮'], ['der Film', 'সিনেমা', '🎞️'],
        ['das Konzert', 'কনসার্ট', '🎶'], ['die Party', 'পার্টি', '🎉']]],
      ['মিডিয়া', [
        ['das Internet', 'ইন্টারনেট', '🌐'], ['das Radio', 'রেডিও', '📻'], ['die Zeitung', 'খবরের কাগজ', '🗞️'],
        ['das Programm', 'অনুষ্ঠান', '📺'], ['hören', 'শোনা', '🎧']]],
      ['জোড়ার শব্দ', [
        ['und', 'এবং', '➕'], ['oder', 'অথবা', '🔀'], ['aber', 'কিন্তু', '↩️'],
        ['denn', 'কারণ', '💡'], ['auch', '-ও', '🔁']]]] },
  { title: 'সেবা ও চিঠি', town: 'Potsdam', fact: 'রাজপ্রাসাদ Sanssouci এখানে।', icon: '✉️', grammar: 'war / hatte আর চিঠির শুরু-শেষ: Liebe Anna, … Viele Grüße', exam: 'লেখা ২: ছোট মেসেজ লেখা (৩০ শব্দ)',
    sentences: [
      ['Ich war gestern krank.', 'আমি গতকাল অসুস্থ ছিলাম।'],
      ['Ich hatte keine Zeit.', 'আমার সময় ছিল না।'],
      ['Leider kann ich nicht kommen.', 'দুঃখিত, আমি আসতে পারব না।'],
      ['Ich möchte ein Paket schicken.', 'আমি একটা পার্সেল পাঠাতে চাই।'],
      ['Bitte füllen Sie das Formular aus.', 'অনুগ্রহ করে ফর্মটি পূরণ করুন।'],
      ['Vielen Dank für die Einladung!', 'দাওয়াতের জন্য অনেক ধন্যবাদ!'],
      ['Ich brauche ein Konto.', 'আমার একটা অ্যাকাউন্ট দরকার।'],
      ['Wo bekomme ich eine Briefmarke?', 'ডাকটিকিট কোথায় পাব?']],
    lessons: [
      ['ডাকঘর ও অফিস', [
        ['die Post', 'ডাকঘর', '📮'], ['der Brief', 'চিঠি', '✉️'], ['die Polizei', 'পুলিশ', '👮'],
        ['die E-Mail', 'ইমেইল', '📧'], ['die Briefmarke', 'ডাকটিকিট', '🔖']]],
      ['ডাকঘরে', [
        ['das Paket', 'পার্সেল', '📦'], ['die Postkarte', 'পোস্টকার্ড', '💌'], ['schicken', 'পাঠানো', '📤'],
        ['der Absender', 'প্রেরক', '🧑'], ['der Empfänger', 'প্রাপক', '📥']]],
      ['ফোনে', [
        ['das Telefon', 'টেলিফোন', '☎️'], ['die Nachricht', 'মেসেজ', '💬'], ['die SMS', 'এসএমএস', '📱'],
        ['telefonieren', 'ফোনে কথা বলা', '📞'], ['der Anrufbeantworter', 'আনসারিং মেশিন', '📟']]],
      ['ব্যাংক ও অফিস', [
        ['das Konto', 'অ্যাকাউন্ট', '🏦'], ['der Ausweis', 'পরিচয়পত্র', '🪪'], ['das Amt', 'সরকারি অফিস', '🏛️'],
        ['der Schalter', 'কাউন্টার', '🪟'], ['die Gebühr', 'ফি', '💶']]],
      ['অফিসের কাজ', [
        ['ausfüllen', 'পূরণ করা', '✍️'], ['unterschreiben', 'সই করা', '🖊️'], ['anmelden', 'নাম নিবন্ধন করা', '📝'],
        ['abgeben', 'জমা দেওয়া', '📥'], ['bekommen', 'পাওয়া', '🎁']]],
      ['চিঠির শুরু ও শেষ', [
        ['Lieber …', 'প্রিয় … (পুরুষ)', '💌'], ['Liebe …', 'প্রিয় … (নারী)', '💌'], ['Viele Grüße', 'শুভেচ্ছান্তে', '👋'],
        ['Sehr geehrte Damen und Herren', 'সম্মানিত মহোদয়', '🎩'], ['Mit freundlichen Grüßen', 'বিনীত', '🙏']]],
      ['আগে যা ছিল', [
        ['war', 'ছিল (হওয়া)', '🕰️'], ['hatte', 'ছিল (আমার কাছে)', '🎒'], ['leider', 'দুঃখের বিষয়', '😔'],
        ['vielleicht', 'হয়তো', '🤔'], ['sofort', 'এখনই', '⚡']]],
      ['দাওয়াত ও শুভেচ্ছা', [
        ['die Einladung', 'আমন্ত্রণ', '✉️'], ['einladen', 'দাওয়াত দেওয়া', '🎉'], ['absagen', 'বাতিল করা', '❌'],
        ['Bis bald!', 'শিগগিরই দেখা হবে', '👋'], ['Herzlichen Glückwunsch!', 'অভিনন্দন', '🎊']]]] },
];

export const WORDS = LEVELS.flatMap((level, i) =>
  level.lessons.flatMap(([topic, words]) => words.map(([de, bn, pic]) => ({ de, bn, pic, topic, level: i }))));
