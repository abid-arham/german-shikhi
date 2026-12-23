// One full mock exam in the format of Goethe A1 (Start Deutsch 1): four timed parts of 15 points each.
// Every text is our own. Check them with a German speaker before sharing.
//
// A task has a part label, a Bangla instruction and questions, and may have a German text.
// `plays` means the text is heard, not read, and says how many times it can be played.
// `write` adds a box for a free message, and `model` is its sample answer. A question is one of:
//   [prompt, choices, index of the right choice]   1 point
//   [prompt, the answer to type]                   1 point
//   { ask, max, model }                            up to `max` points, marked by the learner against the model answer
const RF = ['Richtig', 'Falsch'];
const TALK = 'কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।';
const CALL = 'ঘোষণাটি শুনুন। বাক্যটি Richtig না Falsch?';
const PHONE = 'ফোনের মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।';
const SIGN = 'নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?';
const hear = (part, intro, plays, text, ...questions) => ({ part, intro, plays, text, questions });
const read = (part, intro, text, ...questions) => ({ part, intro, text, questions });

export const MOCK = [
  { name: 'Hören', bn: 'শোনা', icon: '🎧', minutes: 20,
    about: '১৫টি প্রশ্ন। অংশ ১ ও ৩ দুবার শোনা যাবে, অংশ ২ একবার।', tasks: [
    hear('Teil 1', TALK, 2, 'Entschuldigung, wo ist hier die Toilette? — Im ersten Stock, neben dem Aufzug. — Vielen Dank!',
      ['Wo ist die Toilette?', ['im Erdgeschoss', 'im ersten Stock', 'im zweiten Stock'], 1]),
    hear('Teil 1', TALK, 2, 'Was kostet das T-Shirt, bitte? — Das blaue kostet zwölf Euro, das rote nur neun Euro neunzig. — Gut, dann nehme ich das rote.',
      ['Wie viel bezahlt der Mann?', ['12,00 €', '19,90 €', '9,90 €'], 2]),
    hear('Teil 1', TALK, 2, 'Kommst du mit dem Auto, Peter? — Nein, das Auto ist kaputt. Ich nehme den Bus.',
      ['Wie kommt Peter?', ['🚗 mit dem Auto', '🚌 mit dem Bus', '🚲 mit dem Fahrrad'], 1]),
    hear('Teil 1', TALK, 2, 'Was essen wir heute Abend? Fisch? — Ach nein, ich möchte lieber Suppe. — Gut, dann koche ich Suppe.',
      ['Was essen sie heute Abend?', ['🍲 Suppe', '🐟 Fisch', '🍕 Pizza'], 0]),
    hear('Teil 1', TALK, 2, 'Haben Sie am Dienstag Zeit, Frau Kaya? — Am Dienstag arbeite ich. Aber am Donnerstag habe ich Zeit. — Gut, dann bis Donnerstag!',
      ['Wann treffen sie sich?', ['am Dienstag', 'am Mittwoch', 'am Donnerstag'], 2]),
    hear('Teil 1', TALK, 2, 'Guten Tag, ich habe ein Zimmer reserviert. Mein Name ist Rahman. — Guten Tag, Herr Rahman. Sie haben Zimmer zweihundertvierzehn.',
      ['Welches Zimmer hat Herr Rahman?', ['Zimmer 214', 'Zimmer 241', 'Zimmer 240'], 0]),
    hear('Teil 2', CALL, 1, 'Liebe Kundinnen und Kunden, heute im Angebot: ein Kilo Äpfel für nur einen Euro fünfzig!',
      ['Die Äpfel sind heute im Angebot.', RF, 0]),
    hear('Teil 2', CALL, 1, 'Achtung, bitte! Der Flug nach Wien startet heute nicht um zehn Uhr, sondern um elf Uhr dreißig.',
      ['Der Flug nach Wien startet um 10 Uhr.', RF, 1]),
    hear('Teil 2', CALL, 1, 'Frau Lena Müller, bitte kommen Sie zur Information. Ihr Sohn wartet hier.',
      ['Frau Müller soll zur Information kommen.', RF, 0]),
    hear('Teil 2', CALL, 1, 'Liebe Fahrgäste, wir sind jetzt in Köln. Bitte steigen Sie alle aus. Dieser Zug fährt nicht weiter.',
      ['Die Fahrgäste können im Zug bleiben.', RF, 1]),
    hear('Teil 3', PHONE, 2, 'Hallo Tim, hier ist Mama. Ich bin noch im Supermarkt und komme erst um sieben Uhr nach Hause. Das Essen steht im Kühlschrank.',
      ['Wo ist Tims Mutter?', ['im Büro', 'im Supermarkt', 'zu Hause'], 1]),
    hear('Teil 3', PHONE, 2, 'Guten Tag, hier ist die Zahnarztpraxis Doktor Lang. Ihr Termin am Montag geht leider nicht. Können Sie am Mittwoch um fünfzehn Uhr kommen?',
      ['Wann ist der neue Termin?', ['Montag, 15 Uhr', 'Mittwoch, 5 Uhr', 'Mittwoch, 15 Uhr'], 2]),
    hear('Teil 3', PHONE, 2, 'Hallo Samira, hier ist Julia. Meine neue Telefonnummer ist null eins fünf zwei, drei drei acht, sechs null sieben. Bis bald!',
      ['Wie ist Julias neue Nummer?', ['0152 338 607', '0152 383 607', '0125 338 607'], 0]),
    hear('Teil 3', PHONE, 2, 'Guten Tag, hier ist das Autohaus Becker. Ihr Auto ist fertig. Sie können es heute bis achtzehn Uhr abholen.',
      ['Bis wann kann man das Auto heute abholen?', ['bis 8 Uhr', 'bis 18 Uhr', 'bis 20 Uhr'], 1]),
    hear('Teil 3', PHONE, 2, 'Hallo Jonas, hier ist Paul. Wir spielen morgen Fußball, aber nicht im Park, sondern in der Schule. Bring bitte Wasser mit!',
      ['Was soll Jonas mitbringen?', ['Wasser', 'einen Ball', 'Schuhe'], 0])] },

  { name: 'Lesen', bn: 'পড়া', icon: '📖', minutes: 25,
    about: '১৫টি প্রশ্ন: ছোট চিঠি, বিজ্ঞাপন আর নোটিশ।', tasks: [
    read('Teil 1', 'মেসেজটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?',
      'Hallo Nadia, am Samstag habe ich Geburtstag. Ich werde 30! Die Party beginnt um 19 Uhr bei mir zu Hause. Kannst du bitte einen Salat mitbringen? Getränke habe ich schon. Liebe Grüße, Eva',
      ['Eva hat am Samstag Geburtstag.', RF, 0], ['Nadia soll Getränke mitbringen.', RF, 1], ['Die Party ist in einem Restaurant.', RF, 1]),
    read('Teil 1', 'ইমেইলটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?',
      'Lieber Herr Hossain, ich bin bis Freitag im Urlaub. Meine Kollegin Frau Roth hilft Ihnen gern. Sie arbeitet von Montag bis Donnerstag. Ihre Telefonnummer ist 030 44 55 66. Mit freundlichen Grüßen, Martin Vogel',
      ['Herr Vogel hat Urlaub.', RF, 0], ['Frau Roth arbeitet auch am Freitag.', RF, 1]),
    read('Teil 2', 'পরিস্থিতিটি পড়ুন। কোন বিজ্ঞাপনটি মেলে, a না b?', undefined,
      ['Sie möchten am Abend Deutsch lernen.',
        ['a: Sprachschule Nord – Deutsch A1, Montag bis Freitag, 9 bis 12 Uhr.', 'b: Deutsch A1 für Berufstätige – Dienstag und Donnerstag, 18 bis 20 Uhr.'], 1],
      ['Sie suchen eine kleine Wohnung für eine Person.',
        ['a: 1-Zimmer-Wohnung, 32 m², mit Küche und Bad, 420 €.', 'b: Haus mit Garten, 5 Zimmer, für Familien, 1.600 €.'], 0],
      ['Sie möchten mit dem Zug von Berlin nach Hamburg fahren.',
        ['a: Mit der Bahn: Berlin – Hamburg ab 17,90 €.', 'b: Mit dem Bus: Berlin – Hamburg ab 9,90 €.'], 0],
      ['Ihr Computer ist kaputt. Sie möchten keinen neuen kaufen.',
        ['a: Computer Klein – neue Computer ab 299 €.', 'b: PC-Hilfe Yilmaz – wir reparieren Ihren Computer in 24 Stunden.'], 1],
      ['Sie möchten im Sommer arbeiten. Sie sprechen nur wenig Deutsch.',
        ['a: Hotel am See sucht Mitarbeiter für das Büro. Sehr gutes Deutsch!', 'b: Eiscafé Roma sucht Hilfe für die Küche, Juni bis August. Wenig Deutsch ist kein Problem.'], 1]),
    read('Teil 3', SIGN, 'Im Haus: Der Aufzug ist kaputt. Bitte nehmen Sie die Treppe.',
      ['Man kann heute mit dem Aufzug fahren.', RF, 1]),
    read('Teil 3', SIGN, 'Am Restaurant: Heute geschlossen. Morgen sind wir ab 11 Uhr wieder für Sie da.',
      ['Heute kann man hier essen.', RF, 1]),
    read('Teil 3', SIGN, 'In der Bibliothek: Bitte leise sprechen! Essen und Trinken verboten.',
      ['Man darf hier nicht essen.', RF, 0]),
    read('Teil 3', SIGN, 'In der Sprachschule: Der Kurs A1 ist heute in Raum 12, nicht in Raum 7.',
      ['Der Kurs A1 ist heute in Raum 12.', RF, 0]),
    read('Teil 3', SIGN, 'Im Schwimmbad: Kinder unter 6 Jahren bezahlen nichts.',
      ['Für ein Kind von 4 Jahren muss man bezahlen.', RF, 1])] },

  { name: 'Schreiben', bn: 'লেখা', icon: '✍️', minutes: 20,
    about: 'একটি ফর্মের ৫টি ঘর, আর প্রায় ৩০ শব্দের একটি মেসেজ।', tasks: [
    read('Teil 1', 'লেখাটি পড়ুন, তারপর Arif-এর হয়ে ফর্মের ঘরগুলো পূরণ করুন।',
      'Ihr Freund Arif Khan möchte einen Deutschkurs machen. Er ist 1998 in Dhaka geboren. Jetzt wohnt er in Köln und arbeitet als Koch. Er hat keine Karte und bezahlt den Kurs bar.',
      ['Familienname', 'Khan'], ['Geburtsjahr', '1998'], ['Wohnort', 'Köln'], ['Beruf', 'Koch'], ['Zahlung (bar / mit Karte)', 'bar']),
    { part: 'Teil 2', write: true,
      intro: 'বান্ধবী Julia আপনাকে শনিবার রাতের খাবারে ডেকেছে। তাকে জার্মানে প্রায় ৩০ শব্দের একটি মেসেজ লিখুন। নিচের সব কটি বিষয় লিখবেন।',
      model: 'Liebe Julia, vielen Dank für die Einladung! Ich komme gern, aber erst um 20 Uhr. Ich muss am Samstag bis 19 Uhr arbeiten. Kann ich etwas mitbringen? Ich kann einen Kuchen backen. Viele Grüße, Rina',
      questions: [
        { ask: 'Danke für die Einladung (দাওয়াতের জন্য ধন্যবাদ)', max: 3, model: 'Vielen Dank für die Einladung!' },
        { ask: 'Sie kommen später. Warum? (দেরিতে আসবেন, কারণ কী)', max: 3, model: 'Ich komme erst um 20 Uhr. Ich muss am Samstag bis 19 Uhr arbeiten.' },
        { ask: 'Was bringen Sie mit? (কী নিয়ে আসবেন)', max: 3, model: 'Ich kann einen Kuchen backen.' },
        { ask: 'Anrede und Gruß (শুরুতে সম্বোধন, শেষে শুভেচ্ছা)', max: 1, model: 'Liebe Julia, … Viele Grüße, Rina' }] }] },

  { name: 'Sprechen', bn: 'বলা', icon: '🗣️', minutes: 15,
    about: 'প্রতিটি কার্ডের উত্তর জোরে জোরে জার্মানে বলুন। শেষে নমুনা উত্তর দেখে নিজেই নম্বর দেবেন।', tasks: [
    { part: 'Teil 1', intro: 'নিজের পরিচয় দিন।', questions: [
      { ask: 'Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?', max: 2,
        model: 'Ich heiße Rina Akter. Ich bin 28 Jahre alt. Ich komme aus Bangladesch und wohne in Dhaka. Ich spreche Bengalisch und ein bisschen Deutsch. Ich bin Lehrerin. Ich koche gern.' },
      { ask: 'Buchstabieren Sie bitte Ihren Familiennamen.', max: 1, model: 'A – K – T – E – R' }] },
    { part: 'Teil 2', intro: 'বিষয়: Essen und Trinken। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।', questions: [
      { ask: 'Karte: Frühstück (প্রশ্ন করুন)', max: 2, model: 'Was essen Sie zum Frühstück?' },
      { ask: '„Trinken Sie gern Kaffee?“ (উত্তর দিন)', max: 1, model: 'Ja, ich trinke jeden Morgen Kaffee.' }] },
    { part: 'Teil 2', intro: 'বিষয়: Freizeit। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।', questions: [
      { ask: 'Karte: Wochenende (প্রশ্ন করুন)', max: 2, model: 'Was machen Sie am Wochenende?' },
      { ask: '„Machen Sie gern Sport?“ (উত্তর দিন)', max: 1, model: 'Ja, ich spiele gern Fußball.' }] },
    { part: 'Teil 3', intro: 'কার্ডের জিনিসটি নিয়ে ভদ্রভাবে অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।', questions: [
      { ask: 'Karte: 🖊️ Stift (অনুরোধ করুন)', max: 2, model: 'Können Sie mir bitte einen Stift geben?' },
      { ask: '„Können Sie bitte das Fenster öffnen?“ (উত্তর দিন)', max: 1, model: 'Ja, natürlich.' }] },
    { part: 'Teil 3', intro: 'আরেকটি কার্ড: অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।', questions: [
      { ask: 'Karte: 💡 Licht (অনুরোধ করুন)', max: 2, model: 'Machen Sie bitte das Licht an.' },
      { ask: '„Können Sie bitte die Musik leiser machen?“ (উত্তর দিন)', max: 1, model: 'Ja, gern. Entschuldigung!' }] }] },
];
