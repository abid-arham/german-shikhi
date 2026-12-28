import type { IExamTask } from "./exam.interface";

// Exam-style tasks, one list per level, in the format of the Goethe A1 part each level trains.
// A task has a part label, a Bangla instruction, an optional German text and questions.
// `listen` means the text is heard. It names the speakers in order: M a man, F a woman; " — " in the text changes speaker.
// A question is [prompt, choices, index of the right choice] or [prompt, the answer to type].
// Choices are shuffled only when there are three or more, so Richtig/Falsch and a/b keep their order.
// Check every text with a German speaker before sharing.
const RF = ["Richtig", "Falsch"];

export const EXAM: IExamTask[][] = [
	[
		// 1 · Speaking 1
		{
			part: "বলা ১ · নিজের পরিচয়",
			intro: "পরীক্ষক আপনাকে প্রশ্ন করছেন। ঠিক উত্তরটি বাছুন।",
			questions: [
				[
					"Wie heißen Sie?",
					[
						"Ich heiße Rina.",
						"Ich bin zwanzig Jahre alt.",
						"Ich komme aus Bangladesch.",
					],
					0,
				],
				[
					"Woher kommen Sie?",
					[
						"Ich komme aus Bangladesch.",
						"Ich wohne in Berlin.",
						"Ich heiße Karim.",
					],
					0,
				],
				[
					"Welche Sprachen sprechen Sie?",
					["Bengalisch und ein bisschen Deutsch.", "In Dhaka.", "Danke, gut."],
					0,
				],
				[
					"Wie geht es Ihnen?",
					["Gut, danke!", "Tschüss!", "Ich heiße Rina."],
					0,
				],
			],
		},
		{
			part: "বলা ১ · বানান",
			intro: "নামের বানান শুনুন। ঠিক নামটি বাছুন।",
			listen: "M",
			text: "Mein Name ist K, A, R, I, M.",
			questions: [["Wie heißt der Mann?", ["Karim", "Karin", "Kamil"], 0]],
		},
		{
			part: "বলা ১ · বানান",
			intro: "নামের বানান শুনুন। ঠিক নামটি বাছুন।",
			listen: "F",
			text: "Ich buchstabiere: R, I, N, A.",
			questions: [["Wie heißt die Frau?", ["Rina", "Nira", "Rena"], 0]],
		},
	],
	[
		// 2 · Writing 1, Speaking 1
		{
			part: "লেখা ১ · ফর্ম পূরণ",
			intro: "লেখাটি পড়ুন, তারপর ফর্মের প্রতিটি ঘর লিখে পূরণ করুন।",
			text: "Rina Akter kommt aus Bangladesch. Sie ist 28 Jahre alt und verheiratet. Sie wohnt in Berlin, in der Gartenstraße 12.",
			questions: [
				["Vorname", "Rina"],
				["Familienname", "Akter"],
				["Alter", "28"],
				["Familienstand (ledig / verheiratet)", "verheiratet"],
				["Hausnummer", "12"],
			],
		},
		{
			part: "বলা ১ · নম্বর",
			intro: "শুনুন। ঠিক নম্বরটি বাছুন।",
			listen: "F",
			text: "Meine Telefonnummer ist null eins sieben sechs, vier vier fünf, zwei zwei null.",
			questions: [
				[
					"Welche Nummer ist richtig?",
					["0176 445 220", "0167 445 220", "0176 454 220"],
					0,
				],
			],
		},
		{
			part: "বলা ১ · নম্বর",
			intro: "শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "F",
			text: "Ich bin dreiundzwanzig Jahre alt.",
			questions: [["Wie alt ist die Frau?", ["23", "32", "13"], 0]],
		},
	],
	[
		// 3 · Speaking 2
		{
			part: "বলা ২ · উত্তর দেওয়া",
			intro: "কার্ডের বিষয়: Familie। প্রশ্নের ঠিক উত্তরটি বাছুন।",
			questions: [
				[
					"Haben Sie Geschwister?",
					[
						"Ja, ich habe zwei Brüder.",
						"Ja, ich bin Lehrer.",
						"Nein, ich wohne in Dhaka.",
					],
					0,
				],
				[
					"Sind Sie verheiratet?",
					[
						"Ja, mein Mann heißt Karim.",
						"Ja, ich habe Hunger.",
						"Nein, ich komme aus Bangladesch.",
					],
					0,
				],
				[
					"Wo wohnt Ihre Familie?",
					["In Sylhet.", "Am Montag.", "Zwei Kinder."],
					0,
				],
			],
		},
		{
			part: "বলা ২ · প্রশ্ন করা",
			intro: "কার্ডে একটি শব্দ আছে। সেটি দিয়ে ঠিক প্রশ্নটি বাছুন।",
			questions: [
				[
					"Karte: Kinder?",
					["Haben Sie Kinder?", "Sind Sie Kinder?", "Kinder Sie haben?"],
					0,
				],
				[
					"Karte: Bruder?",
					[
						"Wie heißt Ihr Bruder?",
						"Wie heißt Ihre Bruder?",
						"Wer heißt Bruder Ihr?",
					],
					0,
				],
			],
		},
	],
	[
		// 4 · Speaking 3, Listening 1
		{
			part: "বলা ৩ · কিছু চাওয়া",
			intro: "কার্ডের ছবি দেখে ভদ্রভাবে চাওয়ার বাক্যটি বাছুন।",
			questions: [
				[
					"Karte: ☕",
					[
						"Ich möchte einen Kaffee, bitte.",
						"Der Kaffee ist teuer.",
						"Ich trinke nie Kaffee.",
					],
					0,
				],
				[
					"Karte: 💧",
					[
						"Können Sie mir bitte Wasser geben?",
						"Wasser ist gesund.",
						"Das Wasser ist kalt.",
					],
					0,
				],
				[
					"Karte: 🧾",
					[
						"Die Rechnung, bitte.",
						"Die Rechnung ist da.",
						"Ich habe keine Rechnung.",
					],
					0,
				],
				[
					"Jemand fragt: „Haben Sie Salz?“",
					["Ja, hier, bitte.", "Ich heiße Salz.", "Nein, ich bin satt."],
					0,
				],
			],
		},
		{
			part: "শোনা ১ · ক্যাফেতে",
			intro: "কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "MFM",
			text: "Was möchten Sie? — Einen Tee und ein Brötchen, bitte. — Gern. Das macht vier Euro fünfzig.",
			questions: [
				[
					"Was bestellt die Frau?",
					["Tee und ein Brötchen", "Kaffee und Kuchen", "Wasser und Suppe"],
					0,
				],
				["Wie viel kostet das?", ["4,50 €", "5,40 €", "4,15 €"], 0],
			],
		},
	],
	[
		// 5 · Reading 2, Reading 3
		{
			part: "পড়া ২ · বিজ্ঞাপন",
			intro: "পরিস্থিতিটি পড়ুন। কোন বিজ্ঞাপনটি মেলে, a না b?",
			questions: [
				[
					"Sie brauchen eine Winterjacke. Sie haben nicht viel Geld.",
					[
						"a: Kaufhaus König – Winterjacken ab 29 €! Nur diese Woche.",
						"b: Mode Berger – neue Sommerkleider ab 49 €.",
					],
					0,
				],
				[
					"Sie möchten am Sonntag Brot kaufen.",
					[
						"a: Bäckerei Frisch – Montag bis Samstag 6 bis 18 Uhr.",
						"b: Bäckerei am Bahnhof – auch sonntags geöffnet, 7 bis 12 Uhr.",
					],
					1,
				],
				[
					"Sie suchen Schuhe für Ihr Kind.",
					[
						"a: Sport Meyer – Fußballschuhe für Herren.",
						"b: Schuhhaus Lenz – Kinderschuhe, Größe 20 bis 35.",
					],
					1,
				],
			],
		},
		{
			part: "পড়া ৩ · নোটিশ",
			intro: "দোকানের নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?",
			text: "Liebe Kunden! Am Samstag ist unser Geschäft von 9 bis 14 Uhr geöffnet. Am Montag ist es geschlossen.",
			questions: [
				["Am Samstag kann man um 16 Uhr einkaufen.", RF, 1],
				["Am Montag kann man hier nicht einkaufen.", RF, 0],
			],
		},
	],
	[
		// 6 · Listening 3
		{
			part: "শোনা ৩ · ফোনের মেসেজ",
			intro: "মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "F",
			text: "Hallo Rina, hier ist Anna. Wir gehen am Freitag ins Kino. Der Film fängt um acht Uhr an. Kommst du mit? Ruf mich bitte an. Tschüss!",
			questions: [
				["Wann fängt der Film an?", ["um 8 Uhr", "um 18 Uhr", "um 9 Uhr"], 0],
				[
					"Was soll Rina machen?",
					["Anna anrufen", "Kinokarten kaufen", "am Freitag arbeiten"],
					0,
				],
			],
		},
		{
			part: "শোনা ৩ · ফোনের মেসেজ",
			intro: "মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "F",
			text: "Guten Tag, hier ist die Sprachschule Berlin. Ihr Deutschkurs fängt nicht am Montag an, sondern am Mittwoch, um halb zehn. Vielen Dank.",
			questions: [
				[
					"Wann beginnt der Kurs?",
					["Mittwoch, 9:30 Uhr", "Montag, 9:30 Uhr", "Mittwoch, 10:30 Uhr"],
					0,
				],
			],
		},
	],
	[
		// 7 · Reading 1
		{
			part: "পড়া ১ · ছোট নোট",
			intro: "নোটটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
			text: "Liebe Mina, ich bin heute bis 18 Uhr im Büro. Bitte räum die Küche auf und kauf Milch und Brot. Der Schlüssel liegt neben der Lampe. Danke! Deine Sara",
			questions: [
				["Mina soll einkaufen.", RF, 0],
				["Der Schlüssel ist im Schrank.", RF, 1],
				["Sara ist am Nachmittag zu Hause.", RF, 1],
			],
		},
		{
			part: "পড়া ১ · ইমেইল",
			intro: "ইমেইলটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
			text: "Hallo Herr Weber, die Wohnung in der Parkstraße ist noch frei. Sie hat zwei Zimmer, eine Küche und ein Bad. Die Miete ist 650 Euro. Sie können die Wohnung am Donnerstag um 17 Uhr sehen. Viele Grüße, Lisa Brandt",
			questions: [
				["Die Wohnung hat drei Zimmer.", RF, 1],
				["Herr Weber kann die Wohnung am Donnerstag sehen.", RF, 0],
			],
		},
	],
	[
		// 8 · Listening 2, Reading 3
		{
			part: "শোনা ২ · ঘোষণা",
			intro: "ঘোষণাটি শুনুন। বাক্যটি Richtig না Falsch?",
			listen: "M",
			text: "Achtung an Gleis vier: Der Zug nach München hat zwanzig Minuten Verspätung.",
			questions: [["Der Zug nach München kommt später.", RF, 0]],
		},
		{
			part: "শোনা ২ · ঘোষণা",
			intro: "ঘোষণাটি শুনুন। বাক্যটি Richtig না Falsch?",
			listen: "F",
			text: "Liebe Fahrgäste, die U-Bahn fährt heute nicht. Bitte nehmen Sie den Bus Nummer fünf.",
			questions: [["Die Fahrgäste sollen heute mit dem Bus fahren.", RF, 0]],
		},
		{
			part: "পড়া ৩ · সাইনবোর্ড",
			intro: "সাইনবোর্ডটি পড়ুন। বাক্যটি Richtig না Falsch?",
			text: "Bahnhof: Eingang Nord heute geschlossen. Bitte nehmen Sie den Eingang Süd.",
			questions: [["Heute kann man den Eingang Süd nehmen.", RF, 0]],
		},
		{
			part: "পড়া ৩ · সাইনবোর্ড",
			intro: "সাইনবোর্ডটি পড়ুন। বাক্যটি Richtig না Falsch?",
			text: "Parken verboten! Nur für Taxis.",
			questions: [["Hier können alle Autos parken.", RF, 1]],
		},
	],
	[
		// 9 · Listening 3
		{
			part: "শোনা ৩ · ডাক্তারের চেম্বার",
			intro: "মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "M",
			text: "Guten Tag, hier ist die Praxis Doktor Schmidt. Die Praxis ist heute geschlossen. Morgen ist die Sprechstunde von acht bis zwölf Uhr. Im Notfall rufen Sie bitte eins eins zwei an.",
			questions: [
				[
					"Wann ist morgen Sprechstunde?",
					["8 bis 12 Uhr", "8 bis 20 Uhr", "12 bis 18 Uhr"],
					0,
				],
				[
					"Was soll man im Notfall machen?",
					["112 anrufen", "in die Praxis kommen", "eine E-Mail schreiben"],
					0,
				],
			],
		},
		{
			part: "পড়া ৩ · নোটিশ",
			intro: "ওষুধের দোকানের নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?",
			text: "Apotheke am Markt: heute ab 20 Uhr geschlossen. Nachtdienst: Apotheke am Bahnhof.",
			questions: [["Heute Nacht ist die Apotheke am Bahnhof geöffnet.", RF, 0]],
		},
	],
	[
		// 10 · Speaking 2
		{
			part: "বলা ২ · উত্তর দেওয়া",
			intro: "কার্ডের বিষয়: Arbeit। প্রশ্নের ঠিক উত্তরটি বাছুন।",
			questions: [
				[
					"Was sind Sie von Beruf?",
					["Ich bin Koch.", "Ich bin aus Dhaka.", "Ich habe Hunger."],
					0,
				],
				[
					"Wo arbeiten Sie?",
					["In einem Restaurant.", "Am Wochenende.", "Mit dem Bus."],
					0,
				],
				[
					"Wann fängt Ihre Arbeit an?",
					["Um sieben Uhr.", "In der Küche.", "Ja, gern."],
					0,
				],
			],
		},
		{
			part: "বলা ২ · প্রশ্ন করা",
			intro: "কার্ডে একটি শব্দ আছে। সেটি দিয়ে ঠিক প্রশ্নটি বাছুন।",
			questions: [
				[
					"Karte: Beruf?",
					[
						"Was sind Sie von Beruf?",
						"Was Beruf sind Sie?",
						"Wer ist Ihr Beruf?",
					],
					0,
				],
				[
					"Karte: Deutsch lernen?",
					[
						"Wo lernen Sie Deutsch?",
						"Wo Sie lernen Deutsch?",
						"Deutsch lernen wo Sie?",
					],
					0,
				],
			],
		},
	],
	[
		// 11 · Listening 1
		{
			part: "শোনা ১ · ছোট কথোপকথন",
			intro: "কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "FM",
			text: "Was machst du am Wochenende? — Am Samstag spiele ich Fußball, und am Sonntag besuche ich meine Eltern.",
			questions: [
				[
					"Was macht der Mann am Sonntag?",
					[
						"Er besucht seine Eltern.",
						"Er spielt Fußball.",
						"Er geht ins Kino.",
					],
					0,
				],
			],
		},
		{
			part: "শোনা ১ · ছোট কথোপকথন",
			intro: "কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "MF",
			text: "Wie ist das Wetter in Hamburg? — Es regnet, und es ist kalt. Nur acht Grad!",
			questions: [
				[
					"Wie ist das Wetter?",
					["Regen, 8 Grad", "Sonne, 18 Grad", "Schnee, 0 Grad"],
					0,
				],
			],
		},
		{
			part: "শোনা ১ · ছোট কথোপকথন",
			intro: "কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "MF",
			text: "Gehen wir heute ins Konzert? — Heute kann ich nicht, ich muss arbeiten. Aber morgen gern!",
			questions: [
				[
					"Wann gehen sie ins Konzert?",
					["morgen", "heute", "am Wochenende"],
					0,
				],
			],
		},
	],
	[
		// 12 · Writing 2, Listening 3
		{
			part: "লেখা ২ · ছোট মেসেজ",
			intro:
				"আপনি কাল কোর্সে যেতে পারবেন না। শিক্ষিকাকে মেসেজ লিখছেন। প্রতিটি অংশের ঠিকটি বাছুন।",
			questions: [
				[
					"Anrede (শুরু)",
					["Liebe Frau Weber,", "Hallo Weber,", "Tschüss Frau Weber,"],
					0,
				],
				[
					"Grund (কারণ)",
					[
						"ich kann morgen leider nicht kommen, denn ich bin krank.",
						"ich komme morgen gern, denn ich bin krank.",
						"morgen kann nicht ich kommen.",
					],
					0,
				],
				[
					"Bitte (অনুরোধ)",
					[
						"Können Sie mir bitte die Hausaufgaben schicken?",
						"Sie können Hausaufgaben.",
						"Wo ist die Hausaufgabe gestern?",
					],
					0,
				],
				[
					"Gruß (শেষ)",
					["Viele Grüße, Rina", "Guten Morgen, Rina", "Bitte, Rina"],
					0,
				],
			],
		},
		{
			part: "লেখা ২ · নিজে লিখুন",
			intro: "বন্ধু Anna-কে মেসেজের শুরু আর শেষটা লিখুন।",
			questions: [
				["Anrede für Anna (প্রিয় আনা)", "Liebe Anna"],
				["Gruß am Ende (শুভেচ্ছান্তে)", "Viele Grüße"],
			],
		},
		{
			part: "শোনা ৩ · ফোনের মেসেজ",
			intro: "মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।",
			listen: "F",
			text: "Hier ist die Post am Bahnhof. Ihr Paket ist da. Sie können es ab Dienstag abholen. Bitte bringen Sie Ihren Ausweis mit.",
			questions: [
				[
					"Was müssen Sie mitbringen?",
					["den Ausweis", "das Paket", "eine Briefmarke"],
					0,
				],
			],
		},
	],
];
