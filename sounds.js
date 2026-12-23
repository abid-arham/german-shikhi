// How German is pronounced, for Bangla speakers: the alphabet, and the spellings that surprise.
// Every example is a word of the course, so its recording already exists.
// Check the Bangla spellings of sounds with someone who speaks both languages well.

/** [letter, its German name in Bangla letters] */
export const LETTERS = [
  ['A', 'আ'], ['B', 'বে'], ['C', 'ৎসে'], ['D', 'ডে'], ['E', 'এ'], ['F', 'এফ'], ['G', 'গে'], ['H', 'হা'], ['I', 'ই'], ['J', 'ইয়ট'],
  ['K', 'কা'], ['L', 'এল'], ['M', 'এম'], ['N', 'এন'], ['O', 'ও'], ['P', 'পে'], ['Q', 'কু'], ['R', 'এর'], ['S', 'এস'], ['T', 'টে'],
  ['U', 'উ'], ['V', 'ফাউ'], ['W', 'ভে'], ['X', 'ইক্স'], ['Y', 'উপসিলন'], ['Z', 'ৎসেট'], ['Ä', 'এ (মুখ বড় করে)'], ['Ö', 'এ (ঠোঁট গোল)'], ['Ü', 'ই (ঠোঁট গোল)'], ['ß', 'এসৎসেট'],
];
/** What the voice is given for a letter, where the letter alone would be read wrongly. */
export const letterText = (letter) => (letter === 'ß' ? 'Eszett' : letter);

/** [spelling, how it sounds, example words] */
export const SOUNDS = [
  ['ei', '"আই"। লেখা e-i, কিন্তু পড়া হয় আই।', ['eins', 'mein', 'heißen']],
  ['ie', 'লম্বা "ঈ"। ei-এর উল্টো, গুলিয়ে ফেলবেন না।', ['vier', 'lieben', 'spielen']],
  ['eu / äu', '"অয়"।', ['Deutsch', 'neun', 'der Euro']],
  ['ä', '"এ", মুখ একটু বেশি খুলে।', ['spät', 'der Käse', 'das Mädchen']],
  ['ö', '"এ" বলুন, কিন্তু ঠোঁট গোল করে, যেন "ও" বলছেন।', ['schön', 'zwölf', 'hören']],
  ['ü', '"ই" বলুন, কিন্তু ঠোঁট গোল করে, যেন "উ" বলছেন।', ['fünf', 'grün', 'üben']],
  ['ch (a, o, u-এর পরে)', '"খ"-এর মতো, গলার ভেতর থেকে।', ['acht', 'das Buch', 'auch']],
  ['ch (e, i, ä, ö, ü-এর পরে)', 'নরম "শ" আর "হ"-এর মাঝামাঝি, জিভ ওপরে তুলে।', ['ich', 'nicht', 'die Milch']],
  ['sch', '"শ"।', ['die Schule', 'schlafen', 'der Tisch']],
  ['sp- / st- (শুরুতে)', '"শ্প" আর "শ্ট"। স নয়, শ!', ['spielen', 'sprechen', 'die Stadt']],
  ['z / tz', '"ৎস"।', ['zehn', 'zwei', 'der Platz']],
  ['w', '"ভ", ওপরের দাঁত নিচের ঠোঁটে ছুঁয়ে।', ['was?', 'wo?', 'das Wasser']],
  ['v', 'বেশির ভাগ শব্দে "ফ"।', ['vier', 'der Vater', 'verstehen']],
  ['s (স্বরের আগে)', 'ইংরেজি z-এর মতো।', ['sieben', 'die Sonne', 'lesen']],
  ['ß / ss', '"স"।', ['heißen', 'weiß', 'essen']],
  ['j', '"ইয়"।', ['ja', 'das Jahr', 'jung']],
  ['-er (শেষে)', '"আ"-এর মতো। র প্রায় শোনাই যায় না।', ['die Mutter', 'der Lehrer', 'das Zimmer']],
  ['h (স্বরের পরে)', 'শোনা যায় না, শুধু আগের স্বরটা লম্বা হয়।', ['zehn', 'die Uhr', 'fahren']],
  ['-b, -d, -g (শেষে)', '"প", "ট", "ক" হয়ে যায়।', ['gelb', 'der Hund', 'der Tag']],
  ['-ig (শেষে)', 'নরম "ইশ"।', ['zwanzig', 'billig', 'ledig']],
];
