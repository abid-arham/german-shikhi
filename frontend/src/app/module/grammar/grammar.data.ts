import type { IGrammarLesson } from "./grammar.interface";

// The grammar step of each level, explained in Bangla. One entry per level, in order.
// A point has a heading, a text, and maybe a table (first row is the heading row) and examples [German, Bangla], which are spoken.
// `quiz` questions are [prompt, choices, index of the right choice, why]. Choices are shuffled when shown.
// Check every text with a German speaker before sharing.
export const GRAMMAR: IGrammarLesson[] = [
	{
		title: "আমি, তুমি, আপনি",
		points: [
			{
				h: "ক্রিয়ার শেষটা বদলায়",
				p: "বাংলায় আমরা বলি: আমি যাই, তুমি যাও, সে যায়। জার্মানেও ঠিক তা-ই। কে করছে, তার ওপর ক্রিয়ার শেষটা বদলায়।",
				table: [
					["কে", "sein (হওয়া)", "heißen (নাম হওয়া)", "kommen (আসা)"],
					["ich", "bin", "heiße", "komme"],
					["du", "bist", "heißt", "kommst"],
					["er / sie", "ist", "heißt", "kommt"],
					["wir", "sind", "heißen", "kommen"],
					["ihr", "seid", "heißt", "kommt"],
					["Sie", "sind", "heißen", "kommen"],
				],
				ex: [
					["Ich komme aus Bangladesch.", "আমি বাংলাদেশ থেকে এসেছি।"],
					["Er kommt aus Deutschland.", "সে জার্মানি থেকে এসেছে।"],
				],
			},
			{
				h: '"আমি রিনা" বললে হবে না',
				p: 'বাংলায় "আমি রিনা" বাক্যে কোনো ক্রিয়া নেই। জার্মানে ক্রিয়া ছাড়া বাক্য হয় না, তাই মাঝে "bin" লাগবেই।',
				ex: [
					["Ich bin Rina.", "আমি রিনা।"],
					["Wir sind aus Dhaka.", "আমরা ঢাকার মানুষ।"],
				],
			},
			{
				h: "du নাকি Sie?",
				p: 'বাংলার "তুমি" আর "আপনি"-র মতোই। বন্ধু, পরিবার আর শিশুদের du বলুন। অচেনা মানুষ, অফিস আর দোকানে বলুন Sie। "আপনি" অর্থে Sie সব সময় বড় হাতের S দিয়ে লেখা হয়। ছোট হাতের sie মানে "সে (মেয়ে)" বা "তারা"।',
				ex: [
					["Woher kommst du?", "তুমি কোথা থেকে এসেছ?"],
					["Woher kommen Sie?", "আপনি কোথা থেকে এসেছেন?"],
				],
			},
		],
		quiz: [
			["Ich ___ Karim.", ["bin", "bist", "ist"], 0, "ich-এর সঙ্গে সব সময় bin।"],
			[
				"Wie ___ du?",
				["heißt", "heiße", "heißen"],
				0,
				"du-এর সঙ্গে ক্রিয়ার শেষে t বা st: du heißt, du kommst।",
			],
			[
				"Er ___ aus Deutschland.",
				["kommt", "kommst", "kommen"],
				0,
				"er / sie-এর সঙ্গে শেষে t: er kommt।",
			],
			["Wir ___ aus Dhaka.", ["sind", "bin", "seid"], 0, "wir-এর সঙ্গে sind।"],
			[
				"অফিসে অচেনা একজনের নাম জানতে চান। কোনটি বলবেন?",
				["Wie heißen Sie?", "Wie heißt du?", "Wie heißt er?"],
				0,
				"অচেনা মানুষকে Sie (আপনি) বলতে হয়।",
			],
			[
				'"আমি রিনা" জার্মানে কোনটি?',
				["Ich bin Rina.", "Ich Rina.", "Ich ist Rina."],
				0,
				"জার্মান বাক্যে ক্রিয়া লাগবেই: ich bin।",
			],
		],
	},

	{
		title: "প্রশ্ন করা",
		points: [
			{
				h: "ক্রিয়া থাকে দ্বিতীয় জায়গায়",
				p: 'বাংলায় ক্রিয়া বসে শেষে: আমি ঢাকায় থাকি। জার্মানে ক্রিয়া বসে দ্বিতীয় জায়গায়। বাক্য "আজ" দিয়ে শুরু হলেও ক্রিয়া দ্বিতীয়ই থাকে, আর "আমি" চলে যায় তার পরে।',
				table: [
					["১ম", "২য়: ক্রিয়া", "বাকিটা"],
					["Ich", "wohne", "in Dhaka."],
					["Heute", "lerne", "ich Deutsch."],
					["Wo", "wohnen", "Sie?"],
				],
				ex: [
					["Ich wohne in Dhaka.", "আমি ঢাকায় থাকি।"],
					["Heute lerne ich Deutsch.", "আজ আমি জার্মান শিখছি।"],
				],
			},
			{
				h: "W দিয়ে প্রশ্ন",
				p: "জার্মানে প্রায় সব প্রশ্ন-শব্দ W দিয়ে শুরু। প্রশ্ন-শব্দ প্রথমে, তারপরই ক্রিয়া।",
				table: [
					["শব্দ", "মানে", "যেমন"],
					["wer?", "কে?", "Wer ist das?"],
					["was?", "কী?", "Was ist das?"],
					["wo?", "কোথায়?", "Wo wohnen Sie?"],
					["woher?", "কোথা থেকে?", "Woher kommst du?"],
					["wann?", "কখন?", "Wann kommt er?"],
					["wie?", "কেমন / কীভাবে?", "Wie ist Ihre Adresse?"],
				],
				ex: [
					["Wer ist das?", "ইনি কে?"],
					["Wo wohnen Sie?", "আপনি কোথায় থাকেন?"],
				],
			},
			{
				h: "হ্যাঁ / না প্রশ্ন",
				p: 'উত্তর "হ্যাঁ" বা "না" হলে ক্রিয়াটা একদম সামনে চলে আসে। বাংলার "কি" শব্দটা এখানে লাগে না।',
				ex: [
					["Sprechen Sie Deutsch?", "আপনি কি জার্মান বলেন?"],
					["Wohnst du in Berlin?", "তুমি কি বার্লিনে থাকো?"],
				],
			},
		],
		quiz: [
			[
				"___ wohnen Sie? – In Dhaka.",
				["Wo", "Woher", "Wer"],
				0,
				"উত্তরে জায়গা আছে (ঢাকায়), তাই wo: কোথায়।",
			],
			[
				"___ kommst du? – Aus Bangladesch.",
				["Woher", "Wo", "Was"],
				0,
				'aus মানে "থেকে", তাই প্রশ্ন woher: কোথা থেকে।',
			],
			[
				"___ ist das? – Das ist mein Lehrer.",
				["Wer", "Was", "Wann"],
				0,
				"মানুষের কথা জানতে wer: কে।",
			],
			[
				"কোন বাক্যটি ঠিক?",
				[
					"Heute lerne ich Deutsch.",
					"Heute ich lerne Deutsch.",
					"Heute ich Deutsch lerne.",
				],
				0,
				"ক্রিয়া (lerne) সব সময় দ্বিতীয় জায়গায়।",
			],
			[
				'কোন প্রশ্নের উত্তর "Ja" হতে পারে?',
				["Sprechen Sie Deutsch?", "Was sprechen Sie?", "Wer spricht Deutsch?"],
				0,
				"হ্যাঁ / না প্রশ্নে ক্রিয়া একদম সামনে থাকে।",
			],
			[
				"Wie ___ bist du? – Zwanzig Jahre.",
				["alt", "viel", "spät"],
				0,
				"বয়স জানতে wie alt।",
			],
		],
	},

	{
		title: "আমার ভাই, আমার বোন",
		points: [
			{
				h: "mein নাকি meine?",
				p: "der আর das শব্দের আগে mein, die শব্দের আগে meine। তোমার = dein / deine, আপনার = Ihr / Ihre, একই নিয়মে।",
				table: [
					["শব্দ", "আমার", "আপনার"],
					["der Bruder", "mein Bruder", "Ihr Bruder"],
					["die Mutter", "meine Mutter", "Ihre Mutter"],
					["das Kind", "mein Kind", "Ihr Kind"],
					["die Kinder (অনেকে)", "meine Kinder", "Ihre Kinder"],
				],
				ex: [
					["Das ist meine Mutter.", "ইনি আমার মা।"],
					["Mein Vater heißt Rahim.", "আমার বাবার নাম রহিম।"],
				],
			},
			{
				h: "haben: আছে",
				p: 'বাংলায় বলি "আমার একটা ভাই আছে"। জার্মানে বলে "আমি রাখি একটা ভাই": Ich habe einen Bruder.',
				table: [
					["কে", "haben"],
					["ich", "habe"],
					["du", "hast"],
					["er / sie", "hat"],
					["wir", "haben"],
					["ihr", "habt"],
					["Sie", "haben"],
				],
				ex: [
					["Wir haben zwei Kinder.", "আমাদের দুটি সন্তান আছে।"],
					["Hast du Geschwister?", "তোমার কি ভাইবোন আছে?"],
				],
			},
			{
				h: "শুধু der বদলায়",
				p: "haben, suchen, kaufen, möchten-এর পরে যে জিনিসটা আসে, সেখানে der-শব্দের ein হয়ে যায় einen, আর mein হয় meinen। die আর das বদলায় না।",
				table: [
					["", "এটা একটা…", "আমার একটা… আছে"],
					["der", "ein Bruder", "einen Bruder"],
					["die", "eine Schwester", "eine Schwester"],
					["das", "ein Kind", "ein Kind"],
				],
				ex: [
					["Ich habe einen Bruder.", "আমার একটি ভাই আছে।"],
					["Ich habe eine Schwester.", "আমার একটি বোন আছে।"],
				],
			},
		],
		quiz: [
			[
				"Das ist ___ Mutter.",
				["meine", "mein", "meinen"],
				0,
				"die Mutter, তাই meine।",
			],
			[
				"Ich habe ___ Bruder.",
				["einen", "ein", "eine"],
				0,
				"der Bruder, আর haben-এর পরে ein হয় einen।",
			],
			[
				"Rina ___ zwei Kinder.",
				["hat", "habe", "hast"],
				0,
				"er / sie-এর সঙ্গে hat।",
			],
			[
				"Das ist ___ Vater.",
				["mein", "meine", "meinen"],
				0,
				'der Vater, আর "এটা আমার…" বাক্যে কিছু বদলায় না: mein।',
			],
			[
				"Hast du ___ Schwester?",
				["eine", "einen", "ein"],
				0,
				"die Schwester, তাই eine। die কখনো বদলায় না।",
			],
			["___ du Geschwister?", ["Hast", "Hat", "Haben"], 0, "du-এর সঙ্গে hast।"],
		],
	},

	{
		title: "একটা চাই, একটাও না",
		points: [
			{
				h: "ভদ্রভাবে চাওয়া: möchte",
				p: "দোকান, ক্যাফে, অফিস, সবখানে কিছু চাইতে Ich möchte …, bitte. বলুন। পরীক্ষার বলার অংশেও এটাই সবচেয়ে কাজের বাক্য।",
				table: [
					["কে", "möchten"],
					["ich", "möchte"],
					["du", "möchtest"],
					["er / sie", "möchte"],
					["wir", "möchten"],
					["ihr", "möchtet"],
					["Sie", "möchten"],
				],
				ex: [
					["Ich möchte einen Kaffee.", "আমি একটা কফি চাই।"],
					["Möchten Sie einen Tee?", "আপনি কি চা নেবেন?"],
				],
			},
			{
				h: "kein: একটাও না",
				p: 'জিনিসের নামের আগে "না" বলতে kein। ein-এর সামনে শুধু একটা k বসিয়ে দিন, বাকি সব এক।',
				table: [
					["শব্দ", "চাই", "চাই না"],
					["der Tee", "einen Tee", "keinen Tee"],
					["die Suppe", "eine Suppe", "keine Suppe"],
					["das Brot", "ein Brot", "kein Brot"],
				],
				ex: [
					["Ich esse kein Fleisch.", "আমি মাংস খাই না।"],
					["Ich möchte keine Milch.", "আমি দুধ চাই না।"],
				],
			},
			{
				h: "nicht: বাকি সব জায়গায়",
				p: 'ক্রিয়া বা গুণের "না" বলতে nicht। মনে রাখুন: জিনিসে kein, বাকিতে nicht।',
				ex: [
					["Das schmeckt nicht gut.", "এটার স্বাদ ভালো না।"],
					["Die Suppe ist nicht scharf.", "স্যুপটা ঝাল না।"],
				],
			},
		],
		quiz: [
			[
				"Ich möchte ___ Kaffee, bitte.",
				["einen", "eine", "ein"],
				0,
				"der Kaffee, আর möchten-এর পরে ein হয় einen।",
			],
			[
				"Ich esse ___ Fleisch.",
				["kein", "nicht", "keine"],
				0,
				"das Fleisch একটা জিনিস, তাই kein।",
			],
			[
				"Er ___ einen Tee.",
				["möchte", "möchtest", "möchten"],
				0,
				"er / sie-এর সঙ্গেও möchte, ich-এর মতোই।",
			],
			[
				"Das schmeckt ___ gut.",
				["nicht", "kein", "keine"],
				0,
				"gut কোনো জিনিস নয়, গুণ। তাই nicht।",
			],
			[
				"Sie nimmt ___ Suppe.",
				["eine", "einen", "ein"],
				0,
				"die Suppe, তাই eine।",
			],
			[
				"Wir haben ___ Milch.",
				["keine", "nicht", "keinen"],
				0,
				"die Milch, তাই keine।",
			],
		],
	},

	{
		title: "একটা আপেল, দুইটা আপেল",
		points: [
			{
				h: "বহুবচন শব্দের সঙ্গেই শিখুন",
				p: 'বাংলায় "দুইটা আপেল" বললে আপেল বদলায় না। জার্মানে শব্দটা নিজেই বদলে যায়, আর একেক শব্দ একেকভাবে। তাই নতুন শব্দ শেখার সময় বহুবচনটাও শিখে ফেলুন।',
				table: [
					["একটা", "অনেক", "কী হলো"],
					["der Apfel", "die Äpfel", "ওপরে দুই ফোঁটা"],
					["der Schuh", "die Schuhe", "+ e"],
					["die Jacke", "die Jacken", "+ n"],
					["das Kleid", "die Kleider", "+ er"],
					["das Auto", "die Autos", "+ s"],
					["der Pullover", "die Pullover", "একই থাকে"],
				],
				ex: [
					["Die Äpfel kosten zwei Euro.", "আপেলগুলোর দাম দুই ইউরো।"],
					["Die Schuhe sind teuer.", "জুতাগুলো দামি।"],
				],
			},
			{
				h: "অনেক হলে সব die",
				p: "সুখবর! বহুবচনে der, die, das সবাই হয়ে যায় die। আর ক্রিয়াও বদলায়: একটা হলে kostet, অনেক হলে kosten।",
				ex: [
					["Was kostet die Jacke?", "জ্যাকেটটার দাম কত?"],
					["Was kosten die Schuhe?", "জুতাগুলোর দাম কত?"],
				],
			},
			{
				h: "এটা নেব: den, die, das",
				p: "কিছু কিনতে বা নিতে গেলে der হয়ে যায় den। die আর das একই থাকে।",
				ex: [
					["Ich nehme den Mantel.", "আমি কোটটা নেব।"],
					["Ich nehme die Jacke.", "আমি জ্যাকেটটা নেব।"],
					["Ich nehme das Hemd.", "আমি শার্টটা নেব।"],
				],
			},
		],
		quiz: [
			[
				"Die Schuhe ___ fünfzig Euro.",
				["kosten", "kostet", "koste"],
				0,
				"জুতা এখানে অনেক (die Schuhe), তাই kosten।",
			],
			[
				"Was ___ die Jacke?",
				["kostet", "kosten", "kostest"],
				0,
				"একটা জ্যাকেট, তাই kostet।",
			],
			[
				"ein Apfel, zwei ___",
				["Äpfel", "Apfel", "Apfels"],
				0,
				"der Apfel-এর বহুবচন die Äpfel।",
			],
			[
				"eine Hose, zwei ___",
				["Hosen", "Hose", "Hoser"],
				0,
				"e দিয়ে শেষ হওয়া die-শব্দে সাধারণত n যোগ হয়।",
			],
			[
				"Ich nehme ___ Mantel.",
				["den", "der", "das"],
				0,
				"der Mantel, আর nehmen-এর পরে der হয় den।",
			],
			[
				"দাম ২,৫০ ইউরো। কীভাবে বলবেন?",
				["zwei Euro fünfzig", "fünfzig Euro zwei", "zweiundfünfzig Euro"],
				0,
				"আগে ইউরো, তারপর সেন্ট। zweiundfünfzig মানে ৫২।",
			],
		],
	},

	{
		title: "কয়টা বাজে, কোন দিনে",
		points: [
			{
				h: "um, am, im",
				p: "সময়ের আগে তিনটি ছোট শব্দ। ঘড়ির সময়ে um, দিনে আর দিনের ভাগে am, মাসে আর ঋতুতে im।",
				table: [
					["শব্দ", "কখন", "যেমন"],
					["um", "ঘড়ির সময়", "um acht Uhr"],
					["am", "দিন, দিনের ভাগ", "am Montag, am Abend"],
					["im", "মাস, ঋতু", "im Mai, im Sommer"],
				],
				ex: [
					["Am Montag arbeite ich.", "সোমবার আমি কাজ করি।"],
					["Im Sommer ist es warm.", "গ্রীষ্মে গরম থাকে।"],
				],
			},
			{
				h: "halb acht মানে সাড়ে সাতটা!",
				p: 'সাবধান, এখানে সবাই ভুল করে। halb acht মানে "আটটার দিকে অর্ধেক পথ", অর্থাৎ ৭:৩০। বাংলায় আছে সোয়া আর পৌনে, জার্মানেও ঠিক তা-ই: Viertel nach আর Viertel vor।',
				table: [
					["ঘড়ি", "জার্মান", "বাংলা"],
					["৯:০০", "neun Uhr", "নয়টা"],
					["৯:১৫", "Viertel nach neun", "সোয়া নয়টা"],
					["৯:৩০", "halb zehn", "সাড়ে নয়টা"],
					["৯:৪৫", "Viertel vor zehn", "পৌনে দশটা"],
				],
				ex: [
					["Es ist halb drei.", "এখন আড়াইটা বাজে।"],
					["Es ist Viertel vor zehn.", "এখন পৌনে দশটা বাজে।"],
				],
			},
			{
				h: "দুই টুকরা হওয়া ক্রিয়া",
				p: "কিছু ক্রিয়া বাক্যে ভেঙে যায়। anfangen (শুরু হওয়া) হয়ে যায় fängt … an। মূল অংশ দ্বিতীয় জায়গায়, ছোট টুকরাটা একদম শেষে।",
				ex: [
					["Der Kurs fängt um neun Uhr an.", "কোর্স নয়টায় শুরু হয়।"],
					["Ich stehe um sieben Uhr auf.", "আমি সাতটায় ঘুম থেকে উঠি।"],
					["Ich rufe dich morgen an.", "আমি কাল তোমাকে ফোন করব।"],
				],
			},
		],
		quiz: [
			["Ich arbeite ___ Montag.", ["am", "um", "im"], 0, "দিনের আগে am।"],
			[
				"Der Kurs fängt ___ neun Uhr an.",
				["um", "am", "im"],
				0,
				"ঘড়ির সময়ের আগে um।",
			],
			["___ Sommer ist es warm.", ["Im", "Am", "Um"], 0, "ঋতুর আগে im।"],
			[
				"halb acht মানে কয়টা?",
				["৭:৩০", "৮:৩০", "৮:১৫"],
				0,
				"আটটা বাজতে আধা ঘণ্টা বাকি: সাড়ে সাতটা।",
			],
			[
				"Ich stehe um sieben Uhr ___.",
				["auf", "an", "ein"],
				0,
				"aufstehen: ছোট টুকরা auf চলে যায় শেষে।",
			],
			[
				"Viertel vor neun মানে কয়টা?",
				["৮:৪৫", "৯:১৫", "৯:৪৫"],
				0,
				"vor মানে আগে: নয়টার ১৫ মিনিট আগে, পৌনে নয়টা।",
			],
		],
	},

	{
		title: "টেবিলের ওপর, খাটের নিচে",
		points: [
			{
				h: 'আগে "ওপর", পরে "টেবিল"',
				p: 'বাংলায় বলি "টেবিলের ওপর"। জার্মানে উল্টো, "ওপর" আগে আসে: auf dem Tisch.',
				table: [
					["শব্দ", "মানে"],
					["in", "ভেতরে"],
					["auf", "ওপরে"],
					["unter", "নিচে"],
					["neben", "পাশে"],
				],
				ex: [
					["Das Buch ist auf dem Tisch.", "বইটা টেবিলের ওপর।"],
					["Die Katze ist unter dem Bett.", "বিড়ালটা খাটের নিচে।"],
				],
			},
			{
				h: "কোথায় আছে? তখন der, die, das বদলায়",
				p: "কোনো কিছু কোথায় আছে বলতে গেলে der আর das হয় dem, আর die হয় der। হ্যাঁ, die বদলে der!",
				table: [
					["শব্দ", "কোথায়?"],
					["der Tisch", "auf dem Tisch"],
					["das Bett", "unter dem Bett"],
					["die Lampe", "neben der Lampe"],
				],
				ex: [
					["Der Schlüssel liegt neben der Lampe.", "চাবিটা বাতির পাশে।"],
					["Rina ist in der Küche.", "রিনা রান্নাঘরে।"],
				],
			},
			{
				h: "in dem = im",
				p: "in আর dem একসঙ্গে এলে জোড়া লেগে im হয়ে যায়। die-শব্দে জোড়া লাগে না: in der Küche।",
				ex: [
					["Das Sofa steht im Wohnzimmer.", "সোফাটা বসার ঘরে।"],
					["Die Kinder sind im Garten.", "বাচ্চারা বাগানে।"],
				],
			},
		],
		quiz: [
			[
				"Das Buch liegt auf ___ Tisch.",
				["dem", "der", "den"],
				0,
				"der Tisch, কোথায় আছে বললে der হয় dem।",
			],
			[
				"Die Katze ist unter ___ Bett.",
				["dem", "der", "das"],
				0,
				"das Bett, কোথায় আছে বললে das হয় dem।",
			],
			[
				"Der Schlüssel liegt neben ___ Lampe.",
				["der", "dem", "die"],
				0,
				"die Lampe, কোথায় আছে বললে die হয় der।",
			],
			[
				"Das Sofa steht ___ Wohnzimmer.",
				["im", "in", "auf"],
				0,
				"in dem মিলে im।",
			],
			[
				"Rina ist in ___ Küche.",
				["der", "dem", "die"],
				0,
				"die Küche, তাই in der Küche।",
			],
			[
				'"টেবিলের নিচে" কোনটি?',
				["unter dem Tisch", "auf dem Tisch", "neben dem Tisch"],
				0,
				"unter মানে নিচে।",
			],
		],
	},

	{
		title: "বাসে চড়ে, বার্লিনের দিকে",
		points: [
			{
				h: "কীসে চড়ে: mit",
				p: "mit-এর পরে der আর das হয় dem, die হয় der। আগের শহরে শেখা নিয়মটাই। শুধু হেঁটে যাওয়াটা আলাদা: zu Fuß।",
				table: [
					["শব্দ", "কীসে?"],
					["der Bus", "mit dem Bus"],
					["das Auto", "mit dem Auto"],
					["die U-Bahn", "mit der U-Bahn"],
					["", "zu Fuß (হেঁটে)"],
				],
				ex: [
					["Ich fahre mit dem Bus.", "আমি বাসে যাই।"],
					["Ich fahre mit der U-Bahn.", "আমি মেট্রোতে যাই।"],
				],
			},
			{
				h: "কোন দিকে: nach আর zu",
				p: "শহর আর দেশের নামের আগে nach। কোনো জায়গা বা মানুষের কাছে গেলে zu। zu dem মিলে zum, আর zu der মিলে zur।",
				table: [
					["কোথায় যাবেন", "জার্মান"],
					["বার্লিন", "nach Berlin"],
					["বাংলাদেশ", "nach Bangladesch"],
					["বাসায়", "nach Hause"],
					["স্টেশন (der)", "zum Bahnhof"],
					["ওষুধের দোকান (die)", "zur Apotheke"],
				],
				ex: [
					["Wir fliegen nach Berlin.", "আমরা বিমানে বার্লিন যাচ্ছি।"],
					["Ich gehe zur Apotheke.", "আমি ওষুধের দোকানে যাচ্ছি।"],
					["Ich gehe nach Hause.", "আমি বাসায় যাচ্ছি।"],
				],
			},
			{
				h: "পথ দেখানো: Gehen Sie…",
				p: "কাউকে কিছু করতে বললে ক্রিয়া সামনে, তারপর Sie। বন্ধুকে বললে শুধু ক্রিয়ার ছোট রূপ: Geh!, Komm!",
				ex: [
					["Gehen Sie geradeaus.", "সোজা যান।"],
					["Gehen Sie nach links.", "বাঁয়ে যান।"],
					["Komm bitte!", "এসো!"],
				],
			},
		],
		quiz: [
			[
				"Ich fahre mit ___ Bus.",
				["dem", "der", "den"],
				0,
				"der Bus, আর mit-এর পরে der হয় dem।",
			],
			[
				"Wir fliegen ___ Bangladesch.",
				["nach", "zum", "zur"],
				0,
				"দেশ আর শহরের আগে nach।",
			],
			[
				"Wie komme ich ___ Bahnhof?",
				["zum", "zur", "nach"],
				0,
				"der Bahnhof: zu dem মিলে zum।",
			],
			[
				"Ich gehe ___ Apotheke.",
				["zur", "zum", "nach"],
				0,
				"die Apotheke: zu der মিলে zur।",
			],
			[
				'"সোজা যান" কোনটি?',
				[
					"Gehen Sie geradeaus.",
					"Sie gehen geradeaus.",
					"Geradeaus Sie gehen.",
				],
				0,
				"আদেশ বা অনুরোধে ক্রিয়া সামনে।",
			],
			[
				"Ich fahre mit ___ U-Bahn.",
				["der", "dem", "die"],
				0,
				"die U-Bahn, আর mit-এর পরে die হয় der।",
			],
		],
	},

	{
		title: "করতে হবে, করা যাবে",
		points: [
			{
				h: "müssen আর dürfen",
				p: "müssen = করতেই হবে। dürfen = অনুমতি আছে। খেয়াল করুন: ich আর er / sie-এর রূপ একই, আর শেষে কিছু যোগ হয় না।",
				table: [
					["কে", "müssen", "dürfen"],
					["ich", "muss", "darf"],
					["du", "musst", "darfst"],
					["er / sie", "muss", "darf"],
					["wir", "müssen", "dürfen"],
					["ihr", "müsst", "dürft"],
					["Sie", "müssen", "dürfen"],
				],
				ex: [
					["Ich muss zum Arzt.", "আমাকে ডাক্তারের কাছে যেতে হবে।"],
					["Darf ich Wasser trinken?", "আমি কি পানি খেতে পারি?"],
				],
			},
			{
				h: "আসল কাজটা একদম শেষে",
				p: 'এখানে জার্মান বাংলার মতো! "আপনাকে বিছানায় থাকতে হবে": কাজটা শেষে আসে, আর তার রূপও বদলায় না।',
				ex: [
					["Sie müssen im Bett bleiben.", "আপনাকে বিছানায় থাকতে হবে।"],
					["Sie müssen die Tabletten nehmen.", "আপনাকে ট্যাবলেটগুলো খেতে হবে।"],
				],
			},
			{
				h: "নিষেধ মানে nicht dürfen",
				p: 'সাইনবোর্ডের "নিষেধ" হলো nicht dürfen। কিন্তু nicht müssen মানে "না করলেও চলবে"। পরীক্ষায় এই ফাঁদ থাকে।',
				ex: [
					["Hier darf man nicht parken.", "এখানে গাড়ি রাখা নিষেধ।"],
					["Sie müssen heute nicht arbeiten.", "আজ আপনার কাজ না করলেও চলবে।"],
				],
			},
		],
		quiz: [
			[
				"Ich ___ zum Arzt.",
				["muss", "musst", "müssen"],
				0,
				"ich-এর সঙ্গে muss।",
			],
			[
				"___ ich hier parken?",
				["Darf", "Darfst", "Dürfen"],
				0,
				"ich-এর সঙ্গে darf।",
			],
			[
				"কোন বাক্যটি ঠিক?",
				[
					"Sie müssen im Bett bleiben.",
					"Sie müssen bleiben im Bett.",
					"Sie bleiben müssen im Bett.",
				],
				0,
				"আসল কাজ (bleiben) একদম শেষে যায়।",
			],
			[
				"Du ___ viel Wasser trinken.",
				["musst", "muss", "müsst"],
				0,
				"du-এর সঙ্গে musst।",
			],
			[
				'"এখানে খাওয়া নিষেধ" কোনটি?',
				[
					"Hier darf man nicht essen.",
					"Hier muss man nicht essen.",
					"Hier darf man essen.",
				],
				0,
				"নিষেধ = nicht dürfen। nicht müssen মানে না খেলেও চলবে।",
			],
			[
				"Mein Kopf ___ weh.",
				["tut", "tue", "tun"],
				0,
				"একটা মাথা, তাই tut। অনেক হলে tun: Meine Augen tun weh.",
			],
		],
	},

	{
		title: "পারি, চাই, করেছি",
		points: [
			{
				h: "können আর wollen",
				p: "können = পারা, wollen = চাওয়া (দৃঢ় ইচ্ছা)। müssen-এর মতোই আসল কাজটা বাক্যের শেষে যায়। কিছু চাইতে গেলে will না বলে möchte বলুন, will শুনতে রুক্ষ লাগে।",
				table: [
					["কে", "können", "wollen"],
					["ich", "kann", "will"],
					["du", "kannst", "willst"],
					["er / sie", "kann", "will"],
					["wir", "können", "wollen"],
					["ihr", "könnt", "wollt"],
					["Sie", "können", "wollen"],
				],
				ex: [
					["Ich kann gut kochen.", "আমি ভালো রান্না করতে পারি।"],
					["Ich will Deutsch lernen.", "আমি জার্মান শিখতে চাই।"],
				],
			},
			{
				h: "অতীত: haben + ge…",
				p: "যা করে ফেলেছেন, তা বলতে haben বসান দ্বিতীয় জায়গায়, আর কাজটা ge- দিয়ে একদম শেষে।",
				table: [
					["কাজ", "করেছি"],
					["machen", "gemacht"],
					["lernen", "gelernt"],
					["arbeiten", "gearbeitet"],
					["essen", "gegessen"],
					["schlafen", "geschlafen"],
					["sehen", "gesehen"],
				],
				ex: [
					["Ich habe gestern gearbeitet.", "আমি গতকাল কাজ করেছি।"],
					["Wir haben viel gelernt.", "আমরা অনেক শিখেছি।"],
					["Hast du gut geschlafen?", "ভালো ঘুম হয়েছে?"],
				],
			},
			{
				h: "যাওয়া-আসায় sein",
				p: "এক জায়গা থেকে আরেক জায়গায় গেলে haben নয়, sein লাগে: gehen, kommen, fahren, fliegen।",
				ex: [
					["Ich bin nach Berlin gefahren.", "আমি বার্লিন গিয়েছি।"],
					["Er ist gestern gekommen.", "সে গতকাল এসেছে।"],
				],
			},
		],
		quiz: [
			[
				"Ich ___ gut kochen.",
				["kann", "kannst", "können"],
				0,
				"ich-এর সঙ্গে kann।",
			],
			[
				"Er ___ Deutsch lernen.",
				["will", "willst", "wollen"],
				0,
				"er / sie-এর সঙ্গে will।",
			],
			[
				"Ich habe gestern viel ___.",
				["gearbeitet", "arbeiten", "arbeite"],
				0,
				"অতীতে haben + gearbeitet।",
			],
			[
				"Wir ___ viel gelernt.",
				["haben", "sind", "hat"],
				0,
				"lernen যাওয়া-আসা নয়, তাই haben। আর wir-এর সঙ্গে haben।",
			],
			[
				"কোন বাক্যটি ঠিক?",
				[
					"Ich habe Reis gegessen.",
					"Ich habe gegessen Reis.",
					"Ich gegessen habe Reis.",
				],
				0,
				"gegessen একদম শেষে যায়।",
			],
			[
				"Ich ___ nach Berlin gefahren.",
				["bin", "habe", "ist"],
				0,
				"fahren মানে এক জায়গা থেকে আরেক জায়গায় যাওয়া, তাই sein: ich bin।",
			],
		],
	},

	{
		title: "ভালো লাগে, কিন্তু, কারণ",
		points: [
			{
				h: "ভালো লাগে: gern",
				p: "কোনো কাজ করতে ভালো লাগলে ক্রিয়ার পরে gern বসান। ভালো না লাগলে nicht gern। জিনিস ভালো লাগলে mögen: Ich mag Musik.",
				ex: [
					["Ich spiele gern Fußball.", "আমার ফুটবল খেলতে ভালো লাগে।"],
					["Ich koche nicht gern.", "আমার রান্না করতে ভালো লাগে না।"],
					["Ich mag Musik.", "আমার গান ভালো লাগে।"],
				],
			},
			{
				h: "দুই বাক্য জোড়া দেওয়া",
				p: "এই চারটি শব্দের পরে বাক্যের ক্রম একটুও বদলায় না। লেখার পরীক্ষায় এগুলো ব্যবহার করলে লেখা অনেক সুন্দর হয়।",
				table: [
					["শব্দ", "মানে"],
					["und", "এবং, আর"],
					["aber", "কিন্তু"],
					["oder", "অথবা"],
					["denn", "কারণ"],
				],
				ex: [
					[
						"Ich lese gern, aber mein Bruder nicht.",
						"আমার পড়তে ভালো লাগে, কিন্তু আমার ভাইয়ের লাগে না।",
					],
					["Wir bleiben zu Hause, denn es ist kalt.", "আমরা বাসায় থাকছি, কারণ ঠান্ডা।"],
				],
			},
			{
				h: "আবহাওয়ায় es",
				p: 'বাংলায় বলি "ঠান্ডা পড়েছে"। জার্মানে সামনে একটা es লাগে, যার আলাদা কোনো মানে নেই।',
				ex: [
					["Es ist kalt.", "ঠান্ডা পড়েছে।"],
					["Es regnet.", "বৃষ্টি হচ্ছে।"],
				],
			},
		],
		quiz: [
			[
				'"আমার সাঁতার কাটতে ভালো লাগে" কোনটি?',
				["Ich schwimme gern.", "Ich gern schwimme.", "Ich bin gern schwimmen."],
				0,
				"gern বসে ক্রিয়ার পরে।",
			],
			[
				"Das Zimmer ist klein, ___ es ist schön.",
				["aber", "denn", "oder"],
				0,
				"ছোট, কিন্তু সুন্দর: aber।",
			],
			[
				"Ich gehe zum Arzt, ___ ich bin krank.",
				["denn", "aber", "oder"],
				0,
				"কারণ বলা হচ্ছে, তাই denn।",
			],
			[
				"Möchtest du Tee ___ Kaffee?",
				["oder", "denn", "aber"],
				0,
				"দুটির একটি: oder।",
			],
			[
				"Wir bleiben zu Hause, denn ___",
				["es ist kalt.", "ist es kalt.", "kalt es ist."],
				0,
				"denn-এর পরে বাক্যের ক্রম বদলায় না।",
			],
			["___ regnet.", ["Es", "Er", "Das"], 0, "আবহাওয়ার বাক্যে সামনে es।"],
		],
	},

	{
		title: "ছিলাম, ছিল আর চিঠি লেখা",
		points: [
			{
				h: "war আর hatte",
				p: 'sein আর haben-এর অতীত সবচেয়ে সহজ: "ছিলাম" = war, "আমার কাছে ছিল" = hatte।',
				table: [
					["কে", "sein → war", "haben → hatte"],
					["ich", "war", "hatte"],
					["du", "warst", "hattest"],
					["er / sie", "war", "hatte"],
					["wir", "waren", "hatten"],
					["ihr", "wart", "hattet"],
					["Sie", "waren", "hatten"],
				],
				ex: [
					["Ich war gestern krank.", "আমি গতকাল অসুস্থ ছিলাম।"],
					["Ich hatte keine Zeit.", "আমার সময় ছিল না।"],
				],
			},
			{
				h: "চিঠির শুরু আর শেষ",
				p: "পরীক্ষায় প্রায় ৩০ শব্দের একটা মেসেজ লিখতে হয়। শুরু আর শেষ ঠিক থাকলে সেখানেই নম্বর। শুরুর লাইনে কমা, তার পরের লাইন ছোট হাতের অক্ষরে শুরু। শেষে Grüße-র পরে কমা লাগে না।",
				table: [
					["কাকে", "শুরু", "শেষ"],
					["বান্ধবী", "Liebe Anna,", "Viele Grüße"],
					["বন্ধু", "Lieber Karim,", "Viele Grüße"],
					[
						"পরিচিত মহিলা",
						"Sehr geehrte Frau Müller,",
						"Mit freundlichen Grüßen",
					],
					[
						"পরিচিত পুরুষ",
						"Sehr geehrter Herr Keller,",
						"Mit freundlichen Grüßen",
					],
					[
						"নাম জানেন না",
						"Sehr geehrte Damen und Herren,",
						"Mit freundlichen Grüßen",
					],
				],
			},
			{
				h: "তিনটি বাক্য মুখস্থ রাখুন",
				p: "ধন্যবাদ, দুঃখপ্রকাশ আর প্রশ্ন, এই তিনটি দিয়ে বেশির ভাগ মেসেজ লেখা যায়। Leider দিয়ে শুরু হলেও ক্রিয়া দ্বিতীয় জায়গায়।",
				ex: [
					["Vielen Dank für die Einladung!", "দাওয়াতের জন্য অনেক ধন্যবাদ!"],
					["Leider kann ich nicht kommen.", "দুঃখের বিষয়, আমি আসতে পারছি না।"],
					["Wann hast du Zeit?", "তোমার কখন সময় আছে?"],
				],
			},
		],
		quiz: [
			[
				"Ich ___ gestern krank.",
				["war", "bin", "hatte"],
				0,
				"গতকাল অসুস্থ ছিলাম: sein-এর অতীত war।",
			],
			[
				"Ich ___ gestern keine Zeit.",
				["hatte", "war", "habe"],
				0,
				"সময় ছিল না: haben-এর অতীত hatte।",
			],
			[
				"Wir ___ gestern im Kino.",
				["waren", "war", "hatten"],
				0,
				"wir-এর সঙ্গে waren।",
			],
			[
				"বন্ধু Karim-কে লেখা শুরু করবেন কীভাবে?",
				["Lieber Karim,", "Liebe Karim,", "Sehr geehrte Karim,"],
				0,
				"ছেলের নামের আগে Lieber, মেয়ের নামের আগে Liebe।",
			],
			[
				"অফিসে লেখা চিঠির শেষে কী লিখবেন?",
				["Mit freundlichen Grüßen", "Tschüss", "Gute Nacht"],
				0,
				"অফিসে সব সময় Mit freundlichen Grüßen।",
			],
			[
				"কোন বাক্যটি ঠিক?",
				[
					"Leider kann ich nicht kommen.",
					"Leider ich kann nicht kommen.",
					"Leider ich nicht kommen kann.",
				],
				0,
				"Leider প্রথম, তাই ক্রিয়া (kann) দ্বিতীয়।",
			],
		],
	},
];
