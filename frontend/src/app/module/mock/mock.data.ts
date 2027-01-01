import type { IMockTask, TMockPaper, TMockQuestion } from "./mock.interface";

// Full mock exams (papers) in the format of Goethe A1 (Start Deutsch 1): four timed parts of 15 points each.
// Every text is our own. Check them with a German speaker before sharing.
//
// A task has a part label, a Bangla instruction and questions, and may have a German text.
// `plays` means the text is heard, not read, and says how many times it can be played.
// `voices` names the speakers in order: M a man, F a woman; " — " in the text changes speaker.
// `write` adds a box for a free message, and `model` is its sample answer. A question is one of:
//   [prompt, choices, index of the right choice]   1 point
//   [prompt, the answer to type]                   1 point
//   { ask, max, model }                            up to `max` points, marked by the learner against the model answer
const RF = ["Richtig", "Falsch"];

const TALK = "কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।";

const CALL = "ঘোষণাটি শুনুন। বাক্যটি Richtig না Falsch?";

const PHONE = "ফোনের মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।";

const SIGN = "নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?";

const hear = (
	part: string,
	intro: string,
	plays: number,
	voices: string,
	text: string,
	...questions: TMockQuestion[]
): IMockTask => ({ part, intro, plays, voices, text, questions });

const read = (
	part: string,
	intro: string,
	text: string | undefined,
	...questions: TMockQuestion[]
): IMockTask => ({ part, intro, text, questions });

const PAPER_1: TMockPaper = [
	{
		name: "Hören",
		bn: "শোনার অংশ",
		icon: "🎧",
		minutes: 20,
		about: "১৫টি প্রশ্ন। অংশ ১ ও ৩ দুবার শোনা যাবে, অংশ ২ একবার।",
		tasks: [
			hear(
				"Teil 1",
				TALK,
				2,
				"MFM",
				"Entschuldigung, wo ist hier die Toilette? — Im ersten Stock, neben dem Aufzug. — Vielen Dank!",
				[
					"Wo ist die Toilette?",
					["im Erdgeschoss", "im ersten Stock", "im zweiten Stock"],
					1,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MFM",
				"Was kostet das T-Shirt, bitte? — Das blaue kostet zwölf Euro, das rote nur neun Euro neunzig. — Gut, dann nehme ich das rote.",
				["Wie viel bezahlt der Mann?", ["12,00 €", "19,90 €", "9,90 €"], 2],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"FM",
				"Kommst du mit dem Auto, Peter? — Nein, das Auto ist kaputt. Ich nehme den Bus.",
				[
					"Wie kommt Peter?",
					["🚗 mit dem Auto", "🚌 mit dem Bus", "🚲 mit dem Fahrrad"],
					1,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"FMF",
				"Was essen wir heute Abend? Fisch? — Ach nein, ich möchte lieber Suppe. — Gut, dann koche ich Suppe.",
				["Was essen sie heute Abend?", ["🍲 Suppe", "🐟 Fisch", "🍕 Pizza"], 0],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MFM",
				"Haben Sie am Dienstag Zeit, Frau Kaya? — Am Dienstag arbeite ich. Aber am Donnerstag habe ich Zeit. — Gut, dann bis Donnerstag!",
				[
					"Wann treffen sie sich?",
					["am Dienstag", "am Mittwoch", "am Donnerstag"],
					2,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MF",
				"Guten Tag, ich habe ein Zimmer reserviert. Mein Name ist Rahman. — Guten Tag, Herr Rahman. Sie haben Zimmer zweihundertvierzehn.",
				[
					"Welches Zimmer hat Herr Rahman?",
					["Zimmer 214", "Zimmer 241", "Zimmer 240"],
					0,
				],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"F",
				"Liebe Kundinnen und Kunden, heute im Angebot: ein Kilo Äpfel für nur einen Euro fünfzig!",
				["Die Äpfel sind heute im Angebot.", RF, 0],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"M",
				"Achtung, bitte! Der Flug nach Wien startet heute nicht um zehn Uhr, sondern um elf Uhr dreißig.",
				["Der Flug nach Wien startet um 10 Uhr.", RF, 1],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"F",
				"Frau Lena Müller, bitte kommen Sie zur Information. Ihr Sohn wartet hier.",
				["Frau Müller soll zur Information kommen.", RF, 0],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"M",
				"Liebe Fahrgäste, wir sind jetzt in Köln. Bitte steigen Sie alle aus. Dieser Zug fährt nicht weiter.",
				["Die Fahrgäste können im Zug bleiben.", RF, 1],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Hallo Tim, hier ist Mama. Ich bin noch im Supermarkt und komme erst um sieben Uhr nach Hause. Das Essen steht im Kühlschrank.",
				["Wo ist Tims Mutter?", ["im Büro", "im Supermarkt", "zu Hause"], 1],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Guten Tag, hier ist die Zahnarztpraxis Doktor Lang. Ihr Termin am Montag geht leider nicht. Können Sie am Mittwoch um fünfzehn Uhr kommen?",
				[
					"Wann ist der neue Termin?",
					["Montag, 15 Uhr", "Mittwoch, 5 Uhr", "Mittwoch, 15 Uhr"],
					2,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Hallo Samira, hier ist Julia. Meine neue Telefonnummer ist null eins fünf zwei, drei drei acht, sechs null sieben. Bis bald!",
				[
					"Wie ist Julias neue Nummer?",
					["0152 338 607", "0152 383 607", "0125 338 607"],
					0,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"M",
				"Guten Tag, hier ist das Autohaus Becker. Ihr Auto ist fertig. Sie können es heute bis achtzehn Uhr abholen.",
				[
					"Bis wann kann man das Auto heute abholen?",
					["bis 8 Uhr", "bis 18 Uhr", "bis 20 Uhr"],
					1,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"M",
				"Hallo Jonas, hier ist Paul. Wir spielen morgen Fußball, aber nicht im Park, sondern in der Schule. Bring bitte Wasser mit!",
				["Was soll Jonas mitbringen?", ["Wasser", "einen Ball", "Schuhe"], 0],
			),
		],
	},

	{
		name: "Lesen",
		bn: "পড়ার অংশ",
		icon: "📖",
		minutes: 25,
		about: "১৫টি প্রশ্ন: ছোট চিঠি, বিজ্ঞাপন আর নোটিশ।",
		tasks: [
			read(
				"Teil 1",
				"মেসেজটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
				"Hallo Nadia, am Samstag habe ich Geburtstag. Ich werde 30! Die Party beginnt um 19 Uhr bei mir zu Hause. Kannst du bitte einen Salat mitbringen? Getränke habe ich schon. Liebe Grüße, Eva",
				["Eva hat am Samstag Geburtstag.", RF, 0],
				["Nadia soll Getränke mitbringen.", RF, 1],
				["Die Party ist in einem Restaurant.", RF, 1],
			),
			read(
				"Teil 1",
				"ইমেইলটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
				"Lieber Herr Hossain, ich bin bis Freitag im Urlaub. Meine Kollegin Frau Roth hilft Ihnen gern. Sie arbeitet von Montag bis Donnerstag. Ihre Telefonnummer ist 030 44 55 66. Mit freundlichen Grüßen, Martin Vogel",
				["Herr Vogel hat Urlaub.", RF, 0],
				["Frau Roth arbeitet auch am Freitag.", RF, 1],
			),
			read(
				"Teil 2",
				"পরিস্থিতিটি পড়ুন। কোন বিজ্ঞাপনটি মেলে, a না b?",
				undefined,
				[
					"Sie möchten am Abend Deutsch lernen.",
					[
						"a: Sprachschule Nord – Deutsch A1, Montag bis Freitag, 9 bis 12 Uhr.",
						"b: Deutsch A1 für Berufstätige – Dienstag und Donnerstag, 18 bis 20 Uhr.",
					],
					1,
				],
				[
					"Sie suchen eine kleine Wohnung für eine Person.",
					[
						"a: 1-Zimmer-Wohnung, 32 m², mit Küche und Bad, 420 €.",
						"b: Haus mit Garten, 5 Zimmer, für Familien, 1.600 €.",
					],
					0,
				],
				[
					"Sie möchten mit dem Zug von Berlin nach Hamburg fahren.",
					[
						"a: Mit der Bahn: Berlin – Hamburg ab 17,90 €.",
						"b: Mit dem Bus: Berlin – Hamburg ab 9,90 €.",
					],
					0,
				],
				[
					"Ihr Computer ist kaputt. Sie möchten keinen neuen kaufen.",
					[
						"a: Computer Klein – neue Computer ab 299 €.",
						"b: PC-Hilfe Yilmaz – wir reparieren Ihren Computer in 24 Stunden.",
					],
					1,
				],
				[
					"Sie möchten im Sommer arbeiten. Sie sprechen nur wenig Deutsch.",
					[
						"a: Hotel am See sucht Mitarbeiter für das Büro. Sehr gutes Deutsch!",
						"b: Eiscafé Roma sucht Hilfe für die Küche, Juni bis August. Wenig Deutsch ist kein Problem.",
					],
					1,
				],
			),
			read(
				"Teil 3",
				SIGN,
				"Im Haus: Der Aufzug ist kaputt. Bitte nehmen Sie die Treppe.",
				["Man kann heute mit dem Aufzug fahren.", RF, 1],
			),
			read(
				"Teil 3",
				SIGN,
				"Am Restaurant: Heute geschlossen. Morgen sind wir ab 11 Uhr wieder für Sie da.",
				["Heute kann man hier essen.", RF, 1],
			),
			read(
				"Teil 3",
				SIGN,
				"In der Bibliothek: Bitte leise sprechen! Essen und Trinken verboten.",
				["Man darf hier nicht essen.", RF, 0],
			),
			read(
				"Teil 3",
				SIGN,
				"In der Sprachschule: Der Kurs A1 ist heute in Raum 12, nicht in Raum 7.",
				["Der Kurs A1 ist heute in Raum 12.", RF, 0],
			),
			read(
				"Teil 3",
				SIGN,
				"Im Schwimmbad: Kinder unter 6 Jahren bezahlen nichts.",
				["Für ein Kind von 4 Jahren muss man bezahlen.", RF, 1],
			),
		],
	},

	{
		name: "Schreiben",
		bn: "লেখার অংশ",
		icon: "✍️",
		minutes: 20,
		about: "একটি ফর্মের ৫টি ঘর, আর প্রায় ৩০ শব্দের একটি মেসেজ।",
		tasks: [
			read(
				"Teil 1",
				"লেখাটি পড়ুন, তারপর Arif-এর হয়ে ফর্মের ঘরগুলো পূরণ করুন।",
				"Ihr Freund Arif Khan möchte einen Deutschkurs machen. Er ist 1998 in Dhaka geboren. Jetzt wohnt er in Köln und arbeitet als Koch. Er hat keine Karte und bezahlt den Kurs bar.",
				["Familienname", "Khan"],
				["Geburtsjahr", "1998"],
				["Wohnort", "Köln"],
				["Beruf", "Koch"],
				["Zahlung (bar / mit Karte)", "bar"],
			),
			{
				part: "Teil 2",
				write: true,
				intro:
					"বান্ধবী Julia আপনাকে শনিবার রাতের খাবারে ডেকেছে। তাকে জার্মানে প্রায় ৩০ শব্দের একটি মেসেজ লিখুন। নিচের সব কটি বিষয় লিখবেন।",
				model:
					"Liebe Julia, vielen Dank für die Einladung! Ich komme gern, aber erst um 20 Uhr. Ich muss am Samstag bis 19 Uhr arbeiten. Kann ich etwas mitbringen? Ich kann einen Kuchen backen. Viele Grüße, Rina",
				questions: [
					{
						ask: "Danke für die Einladung (দাওয়াতের জন্য ধন্যবাদ)",
						max: 3,
						model: "Vielen Dank für die Einladung!",
					},
					{
						ask: "Sie kommen später. Warum? (দেরিতে আসবেন, কারণ কী)",
						max: 3,
						model:
							"Ich komme erst um 20 Uhr. Ich muss am Samstag bis 19 Uhr arbeiten.",
					},
					{
						ask: "Was bringen Sie mit? (কী নিয়ে আসবেন)",
						max: 3,
						model: "Ich kann einen Kuchen backen.",
					},
					{
						ask: "Anrede und Gruß (শুরুতে সম্বোধন, শেষে শুভেচ্ছা)",
						max: 1,
						model: "Liebe Julia, … Viele Grüße, Rina",
					},
				],
			},
		],
	},

	{
		name: "Sprechen",
		bn: "বলার অংশ",
		icon: "🗣️",
		minutes: 15,
		about:
			"প্রতিটি কার্ডের উত্তর জোরে জোরে জার্মানে বলুন। শেষে নমুনা উত্তর দেখে নিজেই নম্বর দেবেন।",
		tasks: [
			{
				part: "Teil 1",
				intro: "নিজের পরিচয় দিন।",
				questions: [
					{
						ask: "Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?",
						max: 2,
						model:
							"Ich heiße Rina Akter. Ich bin 28 Jahre alt. Ich komme aus Bangladesch und wohne in Dhaka. Ich spreche Bengalisch und ein bisschen Deutsch. Ich bin Lehrerin. Ich koche gern.",
					},
					{
						ask: "Buchstabieren Sie bitte Ihren Familiennamen.",
						max: 1,
						model: "A – K – T – E – R",
					},
				],
			},
			{
				part: "Teil 2",
				intro:
					"বিষয়: Essen und Trinken। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: Frühstück (প্রশ্ন করুন)",
						max: 2,
						model: "Was essen Sie zum Frühstück?",
					},
					{
						ask: "„Trinken Sie gern Kaffee?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, ich trinke jeden Morgen Kaffee.",
					},
				],
			},
			{
				part: "Teil 2",
				intro:
					"বিষয়: Freizeit। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: Wochenende (প্রশ্ন করুন)",
						max: 2,
						model: "Was machen Sie am Wochenende?",
					},
					{
						ask: "„Machen Sie gern Sport?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, ich spiele gern Fußball.",
					},
				],
			},
			{
				part: "Teil 3",
				intro:
					"কার্ডের জিনিসটি নিয়ে ভদ্রভাবে অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: 🖊️ Stift (অনুরোধ করুন)",
						max: 2,
						model: "Können Sie mir bitte einen Stift geben?",
					},
					{
						ask: "„Können Sie bitte das Fenster öffnen?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, natürlich.",
					},
				],
			},
			{
				part: "Teil 3",
				intro: "আরেকটি কার্ড: অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: 💡 Licht (অনুরোধ করুন)",
						max: 2,
						model: "Machen Sie bitte das Licht an.",
					},
					{
						ask: "„Können Sie bitte die Musik leiser machen?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, gern. Entschuldigung!",
					},
				],
			},
		],
	},
];

const PAPER_2: TMockPaper = [
	{
		name: "Hören",
		bn: "শোনার অংশ",
		icon: "🎧",
		minutes: 20,
		about: PAPER_1[0].about,
		tasks: [
			hear(
				"Teil 1",
				TALK,
				2,
				"FMF",
				"Entschuldigung, wo finde ich die Milch? — Dort hinten, neben dem Brot. — Danke!",
				[
					"Wo ist die Milch?",
					["neben dem Obst", "neben dem Brot", "an der Kasse"],
					1,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"FMFMF",
				"Was kostet die Jacke, bitte? — Neunundfünfzig Euro. — Das ist zu teuer. — Diese hier kostet nur neununddreißig Euro. — Gut, die nehme ich.",
				["Wie viel bezahlt die Frau?", ["59 €", "49 €", "39 €"], 2],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MF",
				"Wann fährt der nächste Zug nach Bonn? — Um vierzehn Uhr zwanzig, von Gleis drei.",
				[
					"Wann fährt der Zug nach Bonn?",
					["um 14:20 Uhr", "um 14:12 Uhr", "um 4:30 Uhr"],
					0,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MF",
				"Gehst du heute Abend ins Kino, Sara? — Nein, ich bin müde. Ich bleibe zu Hause und lese.",
				[
					"Was macht Sara heute Abend?",
					["🎬 Sie geht ins Kino.", "📖 Sie liest.", "🍳 Sie kocht."],
					1,
				],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"MFMF",
				"Guten Tag, Frau Demir. Was tut Ihnen weh? — Mein Rücken tut weh. — Seit wann? — Seit drei Tagen.",
				["Was tut Frau Demir weh?", ["der Kopf", "der Bauch", "der Rücken"], 2],
			),
			hear(
				"Teil 1",
				TALK,
				2,
				"FM",
				"Kommen Sie aus der Türkei, Herr Alam? — Nein, ich komme aus Bangladesch. Aber meine Frau kommt aus der Türkei.",
				[
					"Woher kommt Herr Alam?",
					["aus Bangladesch", "aus der Türkei", "aus Deutschland"],
					0,
				],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"M",
				"Achtung, bitte! Der Zug nach Frankfurt fährt heute nicht von Gleis sieben, sondern von Gleis neun.",
				["Der Zug nach Frankfurt fährt heute von Gleis 7.", RF, 1],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"F",
				"Liebe Kundinnen und Kunden, unser Kaufhaus schließt in fünfzehn Minuten. Bitte gehen Sie jetzt zur Kasse.",
				["Das Kaufhaus schließt bald.", RF, 0],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"F",
				"Herr Karim Ali, bitte kommen Sie sofort zur Information. Ihr Pass liegt hier.",
				["Herr Ali soll zur Information kommen.", RF, 0],
			),
			hear(
				"Teil 2",
				CALL,
				1,
				"M",
				"Liebe Gäste, das Schwimmbad ist heute bis zwanzig Uhr geöffnet. Morgen bleibt es geschlossen.",
				["Morgen kann man hier schwimmen.", RF, 1],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"M",
				"Hallo Lisa, hier ist Markus. Mein Bus hat Verspätung, ich komme eine halbe Stunde später. Warte bitte im Café auf mich!",
				["Wo soll Lisa warten?", ["am Bahnhof", "im Café", "zu Hause"], 1],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Guten Tag, Frau Sultana, hier ist die Sprachschule Nord. Ihre Prüfung ist am neunten Mai um zehn Uhr. Bitte bringen Sie Ihren Pass mit.",
				[
					"Was soll Frau Sultana mitbringen?",
					["ihren Pass", "ein Foto", "ein Wörterbuch"],
					0,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Hallo Nina, hier ist Oma. Vielen Dank für die Blumen, sie sind sehr schön! Am Sonntag backe ich einen Kuchen. Kommst du?",
				[
					"Was macht Oma am Sonntag?",
					["Sie kauft Blumen.", "Sie besucht Nina.", "Sie backt einen Kuchen."],
					2,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"M",
				"Guten Tag, hier ist Krause, Ihr Vermieter. Ihre Heizung ist kaputt, richtig? Ich komme morgen früh um acht Uhr und repariere sie.",
				[
					"Wann kommt Herr Krause?",
					["heute Abend", "morgen früh", "morgen Abend"],
					1,
				],
			),
			hear(
				"Teil 3",
				PHONE,
				2,
				"F",
				"Hallo Tobias, hier ist Anna. Ich kann heute nicht in den Kurs kommen, mein Kind ist krank. Kannst du mir bitte die Hausaufgaben schicken?",
				[
					"Warum kommt Anna nicht in den Kurs?",
					["Ihr Kind ist krank.", "Sie muss arbeiten.", "Sie ist im Urlaub."],
					0,
				],
			),
		],
	},

	{
		name: "Lesen",
		bn: "পড়ার অংশ",
		icon: "📖",
		minutes: 25,
		about: PAPER_1[1].about,
		tasks: [
			read(
				"Teil 1",
				"মেসেজটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
				"Lieber Thomas, am Sonntag fahren wir mit dem Zug an den See. Kommst du mit? Wir treffen uns um Viertel vor neun am Bahnhof. Bring bitte Getränke mit, Essen habe ich schon. Viele Grüße, Katrin",
				["Sie fahren mit dem Auto an den See.", RF, 1],
				["Sie treffen sich am Bahnhof.", RF, 0],
				["Thomas soll Essen mitbringen.", RF, 1],
			),
			read(
				"Teil 1",
				"ইমেইলটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?",
				"Sehr geehrte Frau Akter, vielen Dank für Ihre Bewerbung. Wir möchten Sie gern kennenlernen. Können Sie am Dienstag um 10 Uhr in unser Büro kommen? Bitte rufen Sie uns an. Mit freundlichen Grüßen, Peter Lang, Hotel Sonne",
				["Frau Akter arbeitet schon im Hotel Sonne.", RF, 1],
				["Frau Akter soll im Hotel anrufen.", RF, 0],
			),
			read(
				"Teil 2",
				"পরিস্থিতিটি পড়ুন। কোন বিজ্ঞাপনটি মেলে, a না b?",
				undefined,
				[
					"Ihre Mutter wohnt in einer anderen Stadt. Sie möchten ihr Blumen schicken.",
					[
						"a: Blumen Rose – frische Blumen, nur in unserem Geschäft am Marktplatz.",
						"b: Blumen-Express – wir bringen Ihre Blumen in jede Stadt in Deutschland.",
					],
					1,
				],
				[
					"Sie suchen ein Fahrrad. Es darf nicht mehr als 100 Euro kosten.",
					[
						"a: Verkaufe Fahrrad, 3 Jahre alt, sehr gut, 80 €.",
						"b: Radhaus Weber – neue Fahrräder ab 350 €.",
					],
					0,
				],
				[
					"Heute ist Samstag. Sie haben starke Zahnschmerzen.",
					[
						"a: Zahnarzt Dr. Wolf – Montag bis Freitag, 8 bis 17 Uhr.",
						"b: Zahnarzt-Notdienst – auch am Wochenende für Sie da.",
					],
					1,
				],
				[
					"Sie möchten mit Ihren Kindern essen gehen. Die Kinder mögen Pizza.",
					[
						"a: Pizzeria Napoli – am Sonntag essen Kinder für 5 €.",
						"b: Café Linde – Kaffee und Kuchen, täglich 14 bis 18 Uhr.",
					],
					0,
				],
				[
					"Sie möchten schwimmen lernen.",
					[
						"a: Sport Huber – Schwimmhosen und Schwimmbrillen ab 12 €.",
						"b: Schwimmbad Nord – Schwimmkurse für Erwachsene, immer montags.",
					],
					1,
				],
			),
			read("Teil 3", SIGN, "An der Post: Am Samstag nur bis 12 Uhr geöffnet.", [
				"Am Samstag kann man hier um 14 Uhr ein Paket abgeben.",
				RF,
				1,
			]),
			read("Teil 3", SIGN, "Im Krankenhaus: Bitte machen Sie Ihr Handy aus!", [
				"Man soll hier nicht telefonieren.",
				RF,
				0,
			]),
			read(
				"Teil 3",
				SIGN,
				"Im Bus: Bitte vorn einsteigen und dem Fahrer die Fahrkarte zeigen.",
				["Der Fahrer möchte die Fahrkarte sehen.", RF, 0],
			),
			read(
				"Teil 3",
				SIGN,
				"Im Kaufhaus: Kinderkleidung finden Sie jetzt im dritten Stock.",
				["Kleidung für Kinder ist jetzt im zweiten Stock.", RF, 1],
			),
			read(
				"Teil 3",
				SIGN,
				"Am Museum: Am ersten Sonntag im Monat ist der Eintritt frei.",
				["Am ersten Sonntag im Monat bezahlt man nichts.", RF, 0],
			),
		],
	},

	{
		name: "Schreiben",
		bn: "লেখার অংশ",
		icon: "✍️",
		minutes: 20,
		about: PAPER_1[2].about,
		tasks: [
			read(
				"Teil 1",
				"লেখাটি পড়ুন, তারপর Nusrat-এর হয়ে লাইব্রেরি কার্ডের ফর্মের ঘরগুলো পূরণ করুন।",
				"Ihre Freundin Nusrat Jahan möchte Bücher aus der Bibliothek holen. Sie ist 2001 geboren und kommt aus Bangladesch. Jetzt wohnt sie in Bonn, im Lindenweg 8. Sie ist Studentin.",
				["Familienname", "Jahan"],
				["Geburtsjahr", "2001"],
				["Heimatland", "Bangladesch"],
				["Hausnummer", "8"],
				["Beruf", "Studentin"],
			),
			{
				part: "Teil 2",
				write: true,
				intro:
					"আপনি অসুস্থ, তাই কাল কাজে যেতে পারবেন না। আপনার বস Herr Keller-কে জার্মানে প্রায় ৩০ শব্দের একটি মেসেজ লিখুন। নিচের সব কটি বিষয় লিখবেন।",
				model:
					"Sehr geehrter Herr Keller, ich bin krank und kann morgen leider nicht zur Arbeit kommen. Der Arzt sagt, ich muss bis Donnerstag zu Hause bleiben. Ich rufe Sie am Donnerstag an. Mit freundlichen Grüßen, Rina Akter",
				questions: [
					{
						ask: "Warum schreiben Sie? (কেন লিখছেন)",
						max: 3,
						model:
							"Ich bin krank und kann morgen leider nicht zur Arbeit kommen.",
					},
					{
						ask: "Wie lange bleiben Sie zu Hause? (কত দিন বাসায় থাকবেন)",
						max: 3,
						model: "Ich muss bis Donnerstag zu Hause bleiben.",
					},
					{
						ask: "Wann rufen Sie an? (কবে ফোন করবেন)",
						max: 3,
						model: "Ich rufe Sie am Donnerstag an.",
					},
					{
						ask: "Anrede und Gruß (শুরুতে সম্বোধন, শেষে শুভেচ্ছা)",
						max: 1,
						model:
							"Sehr geehrter Herr Keller, … Mit freundlichen Grüßen, Rina Akter",
					},
				],
			},
		],
	},

	{
		name: "Sprechen",
		bn: "বলার অংশ",
		icon: "🗣️",
		minutes: 15,
		about: PAPER_1[3].about,
		tasks: [
			{
				part: "Teil 1",
				intro: "নিজের পরিচয় দিন।",
				questions: [
					{
						ask: "Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?",
						max: 2,
						model:
							"Ich heiße Karim Hossain. Ich bin 25 Jahre alt. Ich komme aus Bangladesch und wohne in Sylhet. Ich spreche Bengalisch, Englisch und ein bisschen Deutsch. Ich bin Student. Ich spiele gern Cricket.",
					},
					{
						ask: "Wie ist Ihre Telefonnummer?",
						max: 1,
						model:
							"Meine Telefonnummer ist null eins sieben, fünf fünf eins, zwei drei vier.",
					},
				],
			},
			{
				part: "Teil 2",
				intro:
					"বিষয়: Einkaufen। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: Brot (প্রশ্ন করুন)",
						max: 2,
						model: "Wo kaufen Sie Brot?",
					},
					{
						ask: "„Gehen Sie gern einkaufen?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, aber ich habe nicht viel Zeit.",
					},
				],
			},
			{
				part: "Teil 2",
				intro:
					"বিষয়: Familie। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।",
				questions: [
					{
						ask: "Karte: Geschwister (প্রশ্ন করুন)",
						max: 2,
						model: "Haben Sie Geschwister?",
					},
					{
						ask: "„Wo wohnt Ihre Familie?“ (উত্তর দিন)",
						max: 1,
						model: "Meine Familie wohnt in Sylhet.",
					},
				],
			},
			{
				part: "Teil 3",
				intro: PAPER_1[3].tasks[3].intro,
				questions: [
					{
						ask: "Karte: 💧 Wasser (অনুরোধ করুন)",
						max: 2,
						model: "Können Sie mir bitte ein Glas Wasser geben?",
					},
					{
						ask: "„Können Sie bitte die Tür schließen?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, gern.",
					},
				],
			},
			{
				part: "Teil 3",
				intro: PAPER_1[3].tasks[4].intro,
				questions: [
					{
						ask: "Karte: 📖 Buch (অনুরোধ করুন)",
						max: 2,
						model: "Geben Sie mir bitte das Buch.",
					},
					{
						ask: "„Haben Sie einen Kuli für mich?“ (উত্তর দিন)",
						max: 1,
						model: "Ja, natürlich. Hier, bitte.",
					},
				],
			},
		],
	},
];

/** A retake gets the next paper, then starts over with the first. */
export const PAPERS: TMockPaper[] = [PAPER_1, PAPER_2];
