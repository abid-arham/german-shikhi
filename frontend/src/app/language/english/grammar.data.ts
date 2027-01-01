import type { TTexts } from "../language.interface";

// English for the grammar. Each key is the Bangla text as it stands in the code, with {} for a value.
// tests/language.test.ts checks that none is missing.
export const grammarTexts: TTexts = {
	// module/grammar/grammar.data.ts
	"আমি, তুমি, আপনি": "I, you (informal), you (formal)",
	"ক্রিয়ার শেষটা বদলায়": "The verb ending changes",
	"বাংলায় আমরা বলি: আমি যাই, তুমি যাও, সে যায়। জার্মানেও ঠিক তা-ই। কে করছে, তার ওপর ক্রিয়ার শেষটা বদলায়।":
		"In English we say: I go, he goes. German does the same, but for every person. The ending of the verb depends on who is doing it.",
	কে: "Who",
	"sein (হওয়া)": "sein (to be)",
	"heißen (নাম হওয়া)": "heißen (to be called)",
	"kommen (আসা)": "kommen (to come)",
	"সে জার্মানি থেকে এসেছে।": "He comes from Germany.",
	'"আমি রিনা" বললে হবে না': "There is always a verb",
	'বাংলায় "আমি রিনা" বাক্যে কোনো ক্রিয়া নেই। জার্মানে ক্রিয়া ছাড়া বাক্য হয় না, তাই মাঝে "bin" লাগবেই।':
		'A German sentence needs a verb, just as in English. In Bangla you can say "I Rina", but in German "bin" has to be there.',
	"আমি রিনা।": "I am Rina.",
	"আমরা ঢাকার মানুষ।": "We are from Dhaka.",
	"du নাকি Sie?": "du or Sie?",
	'বাংলার "তুমি" আর "আপনি"-র মতোই। বন্ধু, পরিবার আর শিশুদের du বলুন। অচেনা মানুষ, অফিস আর দোকানে বলুন Sie। "আপনি" অর্থে Sie সব সময় বড় হাতের S দিয়ে লেখা হয়। ছোট হাতের sie মানে "সে (মেয়ে)" বা "তারা"।':
		'English has one "you", German has two. Say du to friends, family and children. Say Sie to strangers, at offices and in shops. Sie meaning "you" is always written with a capital S. With a small s, sie means "she" or "they".',
	"তুমি কোথা থেকে এসেছ?": "Where do you come from? (to a friend)",
	"আপনি কোথা থেকে এসেছেন?": "Where do you come from? (formal)",
	"ich-এর সঙ্গে সব সময় bin।": "With ich it's always bin.",
	"du-এর সঙ্গে ক্রিয়ার শেষে t বা st: du heißt, du kommst।":
		"With du the verb ends in t or st: du heißt, du kommst.",
	"er / sie-এর সঙ্গে শেষে t: er kommt।": "With er / sie it ends in t: er kommt.",
	"wir-এর সঙ্গে sind।": "With wir it's sind.",
	"অফিসে অচেনা একজনের নাম জানতে চান। কোনটি বলবেন?":
		"At an office you want to know a stranger's name. What do you say?",
	"অচেনা মানুষকে Sie (আপনি) বলতে হয়।": "You say Sie to people you don't know.",
	'"আমি রিনা" জার্মানে কোনটি?': 'Which one is "I am Rina" in German?',
	"জার্মান বাক্যে ক্রিয়া লাগবেই: ich bin।": "A German sentence needs a verb: ich bin.",
	"প্রশ্ন করা": "Asking questions",
	"ক্রিয়া থাকে দ্বিতীয় জায়গায়": "The verb comes second",
	'বাংলায় ক্রিয়া বসে শেষে: আমি ঢাকায় থাকি। জার্মানে ক্রিয়া বসে দ্বিতীয় জায়গায়। বাক্য "আজ" দিয়ে শুরু হলেও ক্রিয়া দ্বিতীয়ই থাকে, আর "আমি" চলে যায় তার পরে।':
		'English says "Today I am learning", with "I" before the verb. In German the verb always stays in second place. If the sentence starts with "today", "I" moves to after the verb.',
	"১ম": "1st",
	"২য়: ক্রিয়া": "2nd: verb",
	বাকিটা: "The rest",
	"আমি ঢাকায় থাকি।": "I live in Dhaka.",
	"আজ আমি জার্মান শিখছি।": "Today I'm learning German.",
	"W দিয়ে প্রশ্ন": "Questions with W",
	"জার্মানে প্রায় সব প্রশ্ন-শব্দ W দিয়ে শুরু। প্রশ্ন-শব্দ প্রথমে, তারপরই ক্রিয়া।":
		"Almost all German question words start with W. The question word comes first, then the verb.",
	মানে: "Meaning",
	যেমন: "Example",
	"কে?": "who?",
	"কী?": "what?",
	"কোথায়?": "where?",
	"কোথা থেকে?": "where from?",
	"কখন?": "when?",
	"কেমন / কীভাবে?": "how?",
	"ইনি কে?": "Who is this?",
	"আপনি কোথায় থাকেন?": "Where do you live? (formal)",
	"হ্যাঁ / না প্রশ্ন": "Yes / no questions",
	'উত্তর "হ্যাঁ" বা "না" হলে ক্রিয়াটা একদম সামনে চলে আসে। বাংলার "কি" শব্দটা এখানে লাগে না।':
		'If the answer is "yes" or "no", the verb moves to the very front. You don\'t need an extra word like "do".',
	"আপনি কি জার্মান বলেন?": "Do you speak German?",
	"তুমি কি বার্লিনে থাকো?": "Do you live in Berlin?",
	"উত্তরে জায়গা আছে (ঢাকায়), তাই wo: কোথায়।":
		"The answer names a place (in Dhaka), so wo: where.",
	'aus মানে "থেকে", তাই প্রশ্ন woher: কোথা থেকে।':
		'aus means "from", so the question is woher: where from.',
	"মানুষের কথা জানতে wer: কে।": "To ask about a person, use wer: who.",
	"কোন বাক্যটি ঠিক?": "Which sentence is right?",
	"ক্রিয়া (lerne) সব সময় দ্বিতীয় জায়গায়।":
		"The verb (lerne) is always in second place.",
	'কোন প্রশ্নের উত্তর "Ja" হতে পারে?': 'Which question can be answered with "Ja"?',
	"হ্যাঁ / না প্রশ্নে ক্রিয়া একদম সামনে থাকে।":
		"In a yes / no question the verb is at the very front.",
	"বয়স জানতে wie alt।": "To ask about age, use wie alt.",
	"আমার ভাই, আমার বোন": "My brother, my sister",
	"mein নাকি meine?": "mein or meine?",
	"der আর das শব্দের আগে mein, die শব্দের আগে meine। তোমার = dein / deine, আপনার = Ihr / Ihre, একই নিয়মে।":
		"Use mein before der and das words, and meine before die words. Your = dein / deine, or Ihr / Ihre when you're formal. The same rule applies.",
	আমার: "my",
	আপনার: "your (formal)",
	"die Kinder (অনেকে)": "die Kinder (more than one)",
	"ইনি আমার মা।": "This is my mother.",
	"আমার বাবার নাম রহিম।": "My father's name is Rahim.",
	"haben: আছে": "haben: to have",
	'বাংলায় বলি "আমার একটা ভাই আছে"। জার্মানে বলে "আমি রাখি একটা ভাই": Ich habe einen Bruder.':
		'It works as in English: "I have a brother" is Ich habe einen Bruder. Only the form of haben changes with the person.',
	"আমাদের দুটি সন্তান আছে।": "We have two children.",
	"তোমার কি ভাইবোন আছে?": "Do you have brothers or sisters?",
	"শুধু der বদলায়": "Only der changes",
	"haben, suchen, kaufen, möchten-এর পরে যে জিনিসটা আসে, সেখানে der-শব্দের ein হয়ে যায় einen, আর mein হয় meinen। die আর das বদলায় না।":
		"After haben, suchen, kaufen and möchten, the thing you have or want changes if it's a der word: ein becomes einen and mein becomes meinen. die and das don't change.",
	"এটা একটা…": "This is a…",
	"আমার একটা… আছে": "I have a…",
	"আমার একটি ভাই আছে।": "I have a brother.",
	"আমার একটি বোন আছে।": "I have a sister.",
	"die Mutter, তাই meine।": "die Mutter, so meine.",
	"der Bruder, আর haben-এর পরে ein হয় einen।":
		"der Bruder, and after haben ein becomes einen.",
	"er / sie-এর সঙ্গে hat।": "With er / sie it's hat.",
	'der Vater, আর "এটা আমার…" বাক্যে কিছু বদলায় না: mein।':
		'der Vater, and in a "This is my…" sentence nothing changes: mein.',
	"die Schwester, তাই eine। die কখনো বদলায় না।":
		"die Schwester, so eine. die never changes here.",
	"du-এর সঙ্গে hast।": "With du it's hast.",
	"একটা চাই, একটাও না": "I'd like one, I don't want any",
	"ভদ্রভাবে চাওয়া: möchte": "Asking politely: möchte",
	"দোকান, ক্যাফে, অফিস, সবখানে কিছু চাইতে Ich möchte …, bitte. বলুন। পরীক্ষার বলার অংশেও এটাই সবচেয়ে কাজের বাক্য।":
		"In shops, cafés and offices, ask for things with Ich möchte …, bitte. It's the most useful sentence in the speaking exam too.",
	"আমি একটা কফি চাই।": "I'd like a coffee.",
	"আপনি কি চা নেবেন?": "Would you like some tea?",
	"kein: একটাও না": "kein: not a, not any",
	'জিনিসের নামের আগে "না" বলতে kein। ein-এর সামনে শুধু একটা k বসিয়ে দিন, বাকি সব এক।':
		'To say "no" or "not a" before a thing, use kein. Just put a k in front of ein. Everything else stays the same.',
	চাই: "I'd like",
	"চাই না": "I don't want",
	"আমি মাংস খাই না।": "I don't eat meat.",
	"আমি দুধ চাই না।": "I don't want any milk.",
	"nicht: বাকি সব জায়গায়": "nicht: everywhere else",
	'ক্রিয়া বা গুণের "না" বলতে nicht। মনে রাখুন: জিনিসে kein, বাকিতে nicht।':
		'To say "not" with a verb or a quality, use nicht. Remember: kein for things, nicht for the rest.',
	"এটার স্বাদ ভালো না।": "It doesn't taste good.",
	"স্যুপটা ঝাল না।": "The soup isn't spicy.",
	"der Kaffee, আর möchten-এর পরে ein হয় einen।":
		"der Kaffee, and after möchten ein becomes einen.",
	"das Fleisch একটা জিনিস, তাই kein।": "das Fleisch is a thing, so kein.",
	"er / sie-এর সঙ্গেও möchte, ich-এর মতোই।":
		"With er / sie it's also möchte, the same as with ich.",
	"gut কোনো জিনিস নয়, গুণ। তাই nicht।":
		"gut isn't a thing, it's a quality. So nicht.",
	"die Suppe, তাই eine।": "die Suppe, so eine.",
	"die Milch, তাই keine।": "die Milch, so keine.",
	"একটা আপেল, দুইটা আপেল": "One apple, two apples",
	"বহুবচন শব্দের সঙ্গেই শিখুন": "Learn the plural with the word",
	'বাংলায় "দুইটা আপেল" বললে আপেল বদলায় না। জার্মানে শব্দটা নিজেই বদলে যায়, আর একেক শব্দ একেকভাবে। তাই নতুন শব্দ শেখার সময় বহুবচনটাও শিখে ফেলুন।':
		"English mostly adds an s: apple, apples. German has several ways, and each word has its own. So whenever you learn a new word, learn its plural too.",
	একটা: "One",
	অনেক: "Many",
	"কী হলো": "What changed",
	"ওপরে দুই ফোঁটা": "Two dots on top",
	"একই থাকে": "Stays the same",
	"আপেলগুলোর দাম দুই ইউরো।": "The apples cost two euros.",
	"জুতাগুলো দামি।": "The shoes are expensive.",
	"অনেক হলে সব die": "In the plural it's always die",
	"সুখবর! বহুবচনে der, die, das সবাই হয়ে যায় die। আর ক্রিয়াও বদলায়: একটা হলে kostet, অনেক হলে kosten।":
		"Good news! In the plural der, die and das all become die. The verb changes too: kostet for one, kosten for many.",
	"জ্যাকেটটার দাম কত?": "How much is the jacket?",
	"জুতাগুলোর দাম কত?": "How much are the shoes?",
	"এটা নেব: den, die, das": "I'll take it: den, die, das",
	"কিছু কিনতে বা নিতে গেলে der হয়ে যায় den। die আর das একই থাকে।":
		"When you buy or take something, der becomes den. die and das stay the same.",
	"আমি কোটটা নেব।": "I'll take the coat.",
	"আমি জ্যাকেটটা নেব।": "I'll take the jacket.",
	"আমি শার্টটা নেব।": "I'll take the shirt.",
	"জুতা এখানে অনেক (die Schuhe), তাই kosten।":
		"The shoes here are plural (die Schuhe), so kosten.",
	"একটা জ্যাকেট, তাই kostet।": "One jacket, so kostet.",
	"der Apfel-এর বহুবচন die Äpfel।": "The plural of der Apfel is die Äpfel.",
	"e দিয়ে শেষ হওয়া die-শব্দে সাধারণত n যোগ হয়।":
		"die words that end in e usually add an n.",
	"der Mantel, আর nehmen-এর পরে der হয় den।":
		"der Mantel, and after nehmen der becomes den.",
	"দাম ২,৫০ ইউরো। কীভাবে বলবেন?": "It costs €2.50. How do you say that?",
	"আগে ইউরো, তারপর সেন্ট। zweiundfünfzig মানে ৫২।":
		"First the euros, then the cents. zweiundfünfzig means 52.",
	"কয়টা বাজে, কোন দিনে": "What time, which day",
	"সময়ের আগে তিনটি ছোট শব্দ। ঘড়ির সময়ে um, দিনে আর দিনের ভাগে am, মাসে আর ঋতুতে im।":
		"Three little words come before times. um for the clock, am for days and parts of the day, im for months and seasons.",
	কখন: "When",
	"ঘড়ির সময়": "Clock time",
	"দিন, দিনের ভাগ": "Days, parts of the day",
	"মাস, ঋতু": "Months, seasons",
	"সোমবার আমি কাজ করি।": "I work on Monday.",
	"গ্রীষ্মে গরম থাকে।": "It's hot in summer.",
	"halb acht মানে সাড়ে সাতটা!": "halb acht means half past seven!",
	'সাবধান, এখানে সবাই ভুল করে। halb acht মানে "আটটার দিকে অর্ধেক পথ", অর্থাৎ ৭:৩০। বাংলায় আছে সোয়া আর পৌনে, জার্মানেও ঠিক তা-ই: Viertel nach আর Viertel vor।':
		'Careful, everyone gets this wrong. halb acht means "halfway to eight", so 7:30, not 8:30. The quarters are as in English: Viertel nach is quarter past and Viertel vor is quarter to.',
	ঘড়ি: "clock",
	জার্মান: "German",
	বাংলা: "English",
	নয়টা: "nine o'clock",
	"সোয়া নয়টা": "quarter past nine",
	"সাড়ে নয়টা": "half past nine",
	"পৌনে দশটা": "quarter to ten",
	"এখন আড়াইটা বাজে।": "It's half past two.",
	"এখন পৌনে দশটা বাজে।": "It's quarter to ten.",
	"দুই টুকরা হওয়া ক্রিয়া": "Verbs that split in two",
	"কিছু ক্রিয়া বাক্যে ভেঙে যায়। anfangen (শুরু হওয়া) হয়ে যায় fängt … an। মূল অংশ দ্বিতীয় জায়গায়, ছোট টুকরাটা একদম শেষে।":
		"Some verbs split in a sentence. anfangen (to begin) becomes fängt … an. The main part goes in second place, the little part goes right to the end.",
	"কোর্স নয়টায় শুরু হয়।": "The course starts at nine.",
	"আমি সাতটায় ঘুম থেকে উঠি।": "I get up at seven.",
	"আমি কাল তোমাকে ফোন করব।": "I'll call you tomorrow.",
	"দিনের আগে am।": "am before days.",
	"ঘড়ির সময়ের আগে um।": "um before clock times.",
	"ঋতুর আগে im।": "im before seasons.",
	"halb acht মানে কয়টা?": "What time is halb acht?",
	"আটটা বাজতে আধা ঘণ্টা বাকি: সাড়ে সাতটা।": "It's halfway to eight: half past seven.",
	"aufstehen: ছোট টুকরা auf চলে যায় শেষে।":
		"aufstehen: the little part auf goes to the end.",
	"Viertel vor neun মানে কয়টা?": "What time is Viertel vor neun?",
	"vor মানে আগে: নয়টার ১৫ মিনিট আগে, পৌনে নয়টা।":
		"vor means before: 15 minutes before nine, so quarter to nine.",
	"টেবিলের ওপর, খাটের নিচে": "On the table, under the bed",
	'আগে "ওপর", পরে "টেবিল"': 'First "on", then "the table"',
	'বাংলায় বলি "টেবিলের ওপর"। জার্মানে উল্টো, "ওপর" আগে আসে: auf dem Tisch.':
		'The order is the same as in English: "on the table" is auf dem Tisch. Only the word for "the" changes.',
	ভেতরে: "in",
	ওপরে: "on",
	নিচে: "under",
	পাশে: "next to",
	"বইটা টেবিলের ওপর।": "The book is on the table.",
	"বিড়ালটা খাটের নিচে।": "The cat is under the bed.",
	"কোথায় আছে? তখন der, die, das বদলায়": "Where is it? Then der, die, das change",
	"কোনো কিছু কোথায় আছে বলতে গেলে der আর das হয় dem, আর die হয় der। হ্যাঁ, die বদলে der!":
		"When you say where something is, der and das become dem, and die becomes der. Yes, die turns into der!",
	"চাবিটা বাতির পাশে।": "The key is next to the lamp.",
	"রিনা রান্নাঘরে।": "Rina is in the kitchen.",
	"in আর dem একসঙ্গে এলে জোড়া লেগে im হয়ে যায়। die-শব্দে জোড়া লাগে না: in der Küche।":
		"When in and dem meet, they join into im. That doesn't happen with die words: in der Küche.",
	"সোফাটা বসার ঘরে।": "The sofa is in the living room.",
	"বাচ্চারা বাগানে।": "The children are in the garden.",
	"der Tisch, কোথায় আছে বললে der হয় dem।":
		"der Tisch, and when you say where, der becomes dem.",
	"das Bett, কোথায় আছে বললে das হয় dem।":
		"das Bett, and when you say where, das becomes dem.",
	"die Lampe, কোথায় আছে বললে die হয় der।":
		"die Lampe, and when you say where, die becomes der.",
	"in dem মিলে im।": "in dem becomes im.",
	"die Küche, তাই in der Küche।": "die Küche, so in der Küche.",
	'"টেবিলের নিচে" কোনটি?': 'Which one is "under the table"?',
	"unter মানে নিচে।": "unter means under.",
	"বাসে চড়ে, বার্লিনের দিকে": "By bus, to Berlin",
	"কীসে চড়ে: mit": "How you travel: mit",
	"mit-এর পরে der আর das হয় dem, die হয় der। আগের শহরে শেখা নিয়মটাই। শুধু হেঁটে যাওয়াটা আলাদা: zu Fuß।":
		"After mit, der and das become dem, and die becomes der. It's the same rule you learned in the last town. Only going on foot is different: zu Fuß.",
	"কীসে?": "What by?",
	"zu Fuß (হেঁটে)": "zu Fuß (on foot)",
	"আমি বাসে যাই।": "I go by bus.",
	"আমি মেট্রোতে যাই।": "I go by underground.",
	"কোন দিকে: nach আর zu": "Where to: nach and zu",
	"শহর আর দেশের নামের আগে nach। কোনো জায়গা বা মানুষের কাছে গেলে zu। zu dem মিলে zum, আর zu der মিলে zur।":
		"Use nach before the names of towns and countries. Use zu for a place or a person. zu dem becomes zum, and zu der becomes zur.",
	"কোথায় যাবেন": "Where you're going",
	বার্লিন: "Berlin",
	বাংলাদেশ: "Bangladesh",
	বাসায়: "home",
	"স্টেশন (der)": "the station (der)",
	"ওষুধের দোকান (die)": "the pharmacy (die)",
	"আমরা বিমানে বার্লিন যাচ্ছি।": "We're going to Berlin by plane.",
	"আমি ওষুধের দোকানে যাচ্ছি।": "I'm going to the pharmacy.",
	"আমি বাসায় যাচ্ছি।": "I'm going home.",
	"পথ দেখানো: Gehen Sie…": "Giving directions: Gehen Sie…",
	"কাউকে কিছু করতে বললে ক্রিয়া সামনে, তারপর Sie। বন্ধুকে বললে শুধু ক্রিয়ার ছোট রূপ: Geh!, Komm!":
		"To tell someone to do something, put the verb first, then Sie. With a friend, use only the short form of the verb: Geh!, Komm!",
	"সোজা যান।": "Go straight on.",
	"বাঁয়ে যান।": "Go left.",
	"এসো!": "Come!",
	"der Bus, আর mit-এর পরে der হয় dem।":
		"der Bus, and after mit der becomes dem.",
	"দেশ আর শহরের আগে nach।": "nach before countries and towns.",
	"der Bahnhof: zu dem মিলে zum।": "der Bahnhof: zu dem becomes zum.",
	"die Apotheke: zu der মিলে zur।": "die Apotheke: zu der becomes zur.",
	'"সোজা যান" কোনটি?': 'Which one is "Go straight on"?',
	"আদেশ বা অনুরোধে ক্রিয়া সামনে।": "In an order or a request the verb comes first.",
	"die U-Bahn, আর mit-এর পরে die হয় der।":
		"die U-Bahn, and after mit die becomes der.",
	"করতে হবে, করা যাবে": "Must do, may do",
	"müssen আর dürfen": "müssen and dürfen",
	"müssen = করতেই হবে। dürfen = অনুমতি আছে। খেয়াল করুন: ich আর er / sie-এর রূপ একই, আর শেষে কিছু যোগ হয় না।":
		"müssen = have to. dürfen = be allowed to. Notice that the forms for ich and er / sie are the same, with no ending.",
	"আমাকে ডাক্তারের কাছে যেতে হবে।": "I have to go to the doctor.",
	"আমি কি পানি খেতে পারি?": "May I drink some water?",
	"আসল কাজটা একদম শেষে": "The main verb goes right to the end",
	'এখানে জার্মান বাংলার মতো! "আপনাকে বিছানায় থাকতে হবে": কাজটা শেষে আসে, আর তার রূপও বদলায় না।':
		'English says "You must stay in bed". German puts the action last: "You must in bed stay". Its form doesn\'t change.',
	"আপনাকে বিছানায় থাকতে হবে।": "You have to stay in bed.",
	"আপনাকে ট্যাবলেটগুলো খেতে হবে।": "You have to take the tablets.",
	"নিষেধ মানে nicht dürfen": "Forbidden is nicht dürfen",
	'সাইনবোর্ডের "নিষেধ" হলো nicht dürfen। কিন্তু nicht müssen মানে "না করলেও চলবে"। পরীক্ষায় এই ফাঁদ থাকে।':
		'"Forbidden" on a sign is nicht dürfen. But nicht müssen means "you don\'t have to". The exam likes to set this trap.',
	"এখানে গাড়ি রাখা নিষেধ।": "You're not allowed to park here.",
	"আজ আপনার কাজ না করলেও চলবে।": "You don't have to work today.",
	"ich-এর সঙ্গে muss।": "With ich it's muss.",
	"ich-এর সঙ্গে darf।": "With ich it's darf.",
	"আসল কাজ (bleiben) একদম শেষে যায়।":
		"The main verb (bleiben) goes right to the end.",
	"du-এর সঙ্গে musst।": "With du it's musst.",
	'"এখানে খাওয়া নিষেধ" কোনটি?': 'Which one is "Eating is not allowed here"?',
	"নিষেধ = nicht dürfen। nicht müssen মানে না খেলেও চলবে।":
		"Forbidden = nicht dürfen. nicht müssen means you don't have to eat.",
	"একটা মাথা, তাই tut। অনেক হলে tun: Meine Augen tun weh.":
		"One head, so tut. For more than one it's tun: Meine Augen tun weh.",
	"পারি, চাই, করেছি": "I can, I want, I did",
	"können আর wollen": "können and wollen",
	"können = পারা, wollen = চাওয়া (দৃঢ় ইচ্ছা)। müssen-এর মতোই আসল কাজটা বাক্যের শেষে যায়। কিছু চাইতে গেলে will না বলে möchte বলুন, will শুনতে রুক্ষ লাগে।":
		"können = can, wollen = want (firmly). As with müssen, the main verb goes to the end. When you ask for something, say möchte, not will. will sounds rude.",
	"আমি ভালো রান্না করতে পারি।": "I can cook well.",
	"আমি জার্মান শিখতে চাই।": "I want to learn German.",
	"অতীত: haben + ge…": "The past: haben + ge…",
	"যা করে ফেলেছেন, তা বলতে haben বসান দ্বিতীয় জায়গায়, আর কাজটা ge- দিয়ে একদম শেষে।":
		"To say what you've done, put haben in second place and the action right at the end, with ge- in front.",
	কাজ: "work",
	করেছি: "done",
	"আমি গতকাল কাজ করেছি।": "I worked yesterday.",
	"আমরা অনেক শিখেছি।": "We've learned a lot.",
	"ভালো ঘুম হয়েছে?": "Did you sleep well?",
	"যাওয়া-আসায় sein": "For going and coming: sein",
	"এক জায়গা থেকে আরেক জায়গায় গেলে haben নয়, sein লাগে: gehen, kommen, fahren, fliegen।":
		"When you move from one place to another, use sein, not haben: gehen, kommen, fahren, fliegen.",
	"আমি বার্লিন গিয়েছি।": "I went to Berlin.",
	"সে গতকাল এসেছে।": "He came yesterday.",
	"ich-এর সঙ্গে kann।": "With ich it's kann.",
	"er / sie-এর সঙ্গে will।": "With er / sie it's will.",
	"অতীতে haben + gearbeitet।": "In the past: haben + gearbeitet.",
	"lernen যাওয়া-আসা নয়, তাই haben। আর wir-এর সঙ্গে haben।":
		"lernen isn't going anywhere, so haben. And with wir it's haben.",
	"gegessen একদম শেষে যায়।": "gegessen goes right to the end.",
	"fahren মানে এক জায়গা থেকে আরেক জায়গায় যাওয়া, তাই sein: ich bin।":
		"fahren means going from one place to another, so sein: ich bin.",
	"ভালো লাগে, কিন্তু, কারণ": "Liking, but, because",
	"ভালো লাগে: gern": "Liking to do something: gern",
	"কোনো কাজ করতে ভালো লাগলে ক্রিয়ার পরে gern বসান। ভালো না লাগলে nicht gern। জিনিস ভালো লাগলে mögen: Ich mag Musik.":
		"If you like doing something, put gern after the verb. If you don't, nicht gern. If you like a thing, use mögen: Ich mag Musik.",
	"আমার ফুটবল খেলতে ভালো লাগে।": "I like playing football.",
	"আমার রান্না করতে ভালো লাগে না।": "I don't like cooking.",
	"আমার গান ভালো লাগে।": "I like music.",
	"দুই বাক্য জোড়া দেওয়া": "Joining two sentences",
	"এই চারটি শব্দের পরে বাক্যের ক্রম একটুও বদলায় না। লেখার পরীক্ষায় এগুলো ব্যবহার করলে লেখা অনেক সুন্দর হয়।":
		"After these four words the word order doesn't change at all. Use them in the writing exam and your text will read much better.",
	"এবং, আর": "and",
	কিন্তু: "but",
	অথবা: "or",
	কারণ: "because",
	"আমার পড়তে ভালো লাগে, কিন্তু আমার ভাইয়ের লাগে না।":
		"I like reading, but my brother doesn't.",
	"আমরা বাসায় থাকছি, কারণ ঠান্ডা।": "We're staying at home because it's cold.",
	"আবহাওয়ায় es": "es for the weather",
	'বাংলায় বলি "ঠান্ডা পড়েছে"। জার্মানে সামনে একটা es লাগে, যার আলাদা কোনো মানে নেই।':
		'It works as in English: "It is cold" is Es ist kalt. The es doesn\'t stand for anything.',
	"ঠান্ডা পড়েছে।": "It's cold.",
	"বৃষ্টি হচ্ছে।": "It's raining.",
	'"আমার সাঁতার কাটতে ভালো লাগে" কোনটি?': 'Which one is "I like swimming"?',
	"gern বসে ক্রিয়ার পরে।": "gern goes after the verb.",
	"ছোট, কিন্তু সুন্দর: aber।": "Small, but beautiful: aber.",
	"কারণ বলা হচ্ছে, তাই denn।": "It gives a reason, so denn.",
	"দুটির একটি: oder।": "One of the two: oder.",
	"denn-এর পরে বাক্যের ক্রম বদলায় না।": "After denn the word order doesn't change.",
	"আবহাওয়ার বাক্যে সামনে es।": "Weather sentences start with es.",
	"ছিলাম, ছিল আর চিঠি লেখা": "I was, it was, and writing a letter",
	"war আর hatte": "war and hatte",
	'sein আর haben-এর অতীত সবচেয়ে সহজ: "ছিলাম" = war, "আমার কাছে ছিল" = hatte।':
		'The past of sein and haben is the easiest: "I was" = war, "I had" = hatte.',
	"আমি গতকাল অসুস্থ ছিলাম।": "I was ill yesterday.",
	"আমার সময় ছিল না।": "I didn't have time.",
	"চিঠির শুরু আর শেষ": "How a letter starts and ends",
	"পরীক্ষায় প্রায় ৩০ শব্দের একটা মেসেজ লিখতে হয়। শুরু আর শেষ ঠিক থাকলে সেখানেই নম্বর। শুরুর লাইনে কমা, তার পরের লাইন ছোট হাতের অক্ষরে শুরু। শেষে Grüße-র পরে কমা লাগে না।":
		"In the exam you write a message of about 30 words. You already get marks for the right opening and closing. Put a comma after the opening line and start the next line with a small letter. There's no comma after Grüße at the end.",
	কাকে: "To whom",
	শুরু: "Opening",
	শেষ: "Closing",
	বান্ধবী: "friend (female)",
	বন্ধু: "friend",
	"পরিচিত মহিলা": "A woman you know",
	"পরিচিত পুরুষ": "A man you know",
	"নাম জানেন না": "You don't know the name",
	"তিনটি বাক্য মুখস্থ রাখুন": "Learn three sentences by heart",
	"ধন্যবাদ, দুঃখপ্রকাশ আর প্রশ্ন, এই তিনটি দিয়ে বেশির ভাগ মেসেজ লেখা যায়। Leider দিয়ে শুরু হলেও ক্রিয়া দ্বিতীয় জায়গায়।":
		"Saying thank you, saying sorry and asking: these three are enough for most messages. Even when a sentence starts with Leider, the verb comes second.",
	"দাওয়াতের জন্য অনেক ধন্যবাদ!": "Thank you for the invitation!",
	"দুঃখের বিষয়, আমি আসতে পারছি না।": "Unfortunately, I can't come.",
	"তোমার কখন সময় আছে?": "When do you have time?",
	"গতকাল অসুস্থ ছিলাম: sein-এর অতীত war।":
		"I was ill yesterday: the past of sein is war.",
	"সময় ছিল না: haben-এর অতীত hatte।":
		"I didn't have time: the past of haben is hatte.",
	"wir-এর সঙ্গে waren।": "With wir it's waren.",
	"বন্ধু Karim-কে লেখা শুরু করবেন কীভাবে?":
		"How do you start a message to your friend Karim?",
	"ছেলের নামের আগে Lieber, মেয়ের নামের আগে Liebe।":
		"Lieber before a man's name, Liebe before a woman's.",
	"অফিসে লেখা চিঠির শেষে কী লিখবেন?":
		"What do you write at the end of a letter to an office?",
	"অফিসে সব সময় Mit freundlichen Grüßen।":
		"To an office it's always Mit freundlichen Grüßen.",
	"Leider প্রথম, তাই ক্রিয়া (kann) দ্বিতীয়।":
		"Leider comes first, so the verb (kann) is second.",
};
