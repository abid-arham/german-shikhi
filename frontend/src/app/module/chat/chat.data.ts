import type { IChat } from "./chat.interface";

// Talks with Rina, one per town and in the order of the levels. All of it is written here: nothing is made up while talking.
// They follow the story: each takes place just before the town's episode, and doesn't give it away.
// The learner plays Karim, because every right line has a recording. Wrong replies are never spoken, and each says in Bangla why it's wrong.
// Rina keeps to the words of the town's level where possible. Check every text with a German speaker before sharing.
export const CHATS: IChat[] = [
	{
		title: "প্রথম আলাপ",
		pic: "🛬",
		intro:
			"Frankfurt বিমানবন্দর। স্যুটকেসের জন্য অপেক্ষা করছেন, পাশে দাঁড়িয়ে রিনা। এই আলাপে আপনার নাম করিম। রিনা কথা বলবেন, আপনি ঠিক উত্তরটা বেছে নেবেন।",
		turns: [
			{
				rina: ["Hallo! Wie heißt du?", "হ্যালো! তোমার নাম কী?"],
				reply: ["Ich heiße Karim.", "আমার নাম করিম।"],
				wrong: [
					[
						"Ich bin aus Karim.",
						'aus মানে "থেকে"। এর পরে দেশ বা শহরের নাম বসে, মানুষের নাম নয়।',
					],
					[
						"Ich heißt Karim.",
						"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich heiße। আর du-এর সঙ্গে হয় du heißt।",
					],
				],
			},
			{
				rina: [
					"Freut mich, Karim! Ich heiße Rina. Woher kommst du?",
					"পরিচিত হয়ে খুশি হলাম, করিম! আমার নাম রিনা। তুমি কোথা থেকে এসেছ?",
				],
				reply: ["Ich komme aus Bangladesch.", "আমি বাংলাদেশ থেকে এসেছি।"],
				wrong: [
					[
						"Ich komme Bangladesch.",
						'এখানে "থেকে" কথাটা বাদ পড়েছে। দেশের নামের আগে aus লাগবে।',
					],
					[
						"Ich spreche Bengalisch.",
						"বাক্যটা ঠিক, কিন্তু এটা ভাষার কথা। রিনা জানতে চেয়েছেন আপনি কোথা থেকে এসেছেন।",
					],
				],
			},
			{
				rina: ["Ich auch! Wie geht's?", "আমিও! কেমন আছ?"],
				reply: ["Gut, danke! Und dir?", "ভালো, ধন্যবাদ! আর তুমি?"],
				wrong: [
					[
						"Ich bin gut.",
						'বাংলা "আমি ভালো" থেকে এই ভুলটা হয়। জার্মানে এর মানে দাঁড়ায় "আমি (কোনো কাজে) দক্ষ"।',
					],
					["Gute Nacht!", 'এর মানে "শুভ রাত্রি"। ঘুমাতে যাওয়ার আগে বলে।'],
				],
			},
			{
				rina: [
					"Auch gut, danke! Sprichst du Deutsch?",
					"আমিও ভালো, ধন্যবাদ! তুমি কি জার্মান বলো?",
				],
				reply: [
					"Ja, ich spreche ein bisschen Deutsch.",
					"হ্যাঁ, আমি একটু একটু জার্মান বলি।",
				],
				wrong: [
					[
						"Ja, ich sprechen Deutsch.",
						"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich spreche। sprechen বসে wir আর Sie-এর সঙ্গে।",
					],
					[
						"Ja, ich bin ein bisschen Deutsch.",
						"ভাষা বলতে পারার কথায় bin বসে না। লাগবে sprechen (কথা বলা): ich spreche।",
					],
				],
			},
			{
				rina: ["Super! Oh, da ist mein Koffer!", "দারুণ! আরে, ওই তো আমার স্যুটকেস!"],
				task: "শেষ কথাটা আপনি বুঝতে পারেননি। কী বলবেন?",
				reply: ["Entschuldigung, wie bitte?", "মাফ করো, কী বললে?"],
				wrong: [
					[
						"Ich verstehe.",
						'এর মানে "বুঝেছি"। না বুঝলে বলতে পারেন: Ich verstehe nicht।',
					],
					["Danke, tschüss!", "tschüss বললে আলাপ এখানেই শেষ হয়ে যাবে।"],
				],
			},
			{
				rina: [
					"Mein Koffer ist da! Und das? Ist das dein Koffer?",
					"আমার স্যুটকেস এসে গেছে! আর ওটা? ওটা কি তোমার স্যুটকেস?",
				],
				task: "স্যুটকেসটা আপনার নয়। কী বলবেন?",
				reply: ["Nein, das ist nicht mein Koffer.", "না, এটা আমার স্যুটকেস নয়।"],
				wrong: [
					[
						"Nein, das ist nein mein Koffer.",
						'nein মানে "না", বসে উত্তরের শুরুতে। বাক্যের ভেতরে "নয়" বোঝাতে লাগে nicht।',
					],
					[
						"Nein, ich bin nicht mein Koffer.",
						'এর মানে "আমি আমার স্যুটকেস নই"! "এটা" বোঝাতে লাগবে das ist।',
					],
				],
			},
			{
				rina: [
					"Okay! Ich gehe jetzt. Tschüss, Karim!",
					"আচ্ছা! আমি এখন যাই। বিদায়, করিম!",
				],
				reply: ["Tschüss, Rina!", "বিদায়, রিনা!"],
				wrong: [
					["Guten Abend, Rina!", "সন্ধ্যায় দেখা হলে এটা বলে, বিদায় নিতে নয়।"],
					["Freut mich, Rina!", "এটা বলে পরিচয়ের সময়। বিদায় নিতে বলুন Tschüss।"],
				],
			},
		],
		end: 'রিনা স্যুটকেস নিয়ে চলে গেলেন। কিন্তু ওটা কি সত্যিই রিনার? জানতে শুনুন গল্পের প্রথম পর্ব, "ভুল স্যুটকেস"।',
	},
	{
		title: "ট্রেনে আবার দেখা",
		pic: "🚆",
		intro:
			"Mainz যাওয়ার ট্রেন। পাশের সিটে তাকিয়ে দেখেন, রিনা! আপনি করিম, থাকেন Mainz-এ। এবার ঠিকানা, ফোন নম্বর আর বয়সের কথা।",
		turns: [
			{
				rina: ["Karim! Hallo! Wohin fährst du?", "করিম! হ্যালো! তুমি কোথায় যাচ্ছ?"],
				reply: ["Ich fahre nach Mainz.", "আমি মাইনৎস যাচ্ছি।"],
				wrong: [
					[
						"Ich komme aus Mainz.",
						"এটা woher? (কোথা থেকে)-এর উত্তর। রিনা জিজ্ঞেস করেছেন wohin?, মানে কোন দিকে যাচ্ছেন।",
					],
					[
						"Ich fahre um acht Uhr.",
						"এটা wann? (কখন)-এর উত্তর। wohin? মানে কোন দিকে।",
					],
				],
			},
			{
				rina: [
					"Ich auch! Wohnst du dort? Wie ist deine Adresse?",
					"আমিও! তুমি কি ওখানে থাকো? তোমার ঠিকানা কী?",
				],
				reply: ["Ja, Gartenstraße zwölf.", "হ্যাঁ, গার্টেনস্ট্রাসে বারো।"],
				wrong: [
					["Ja, zwölf Gartenstraße.", "জার্মানে রাস্তার নাম আগে, বাড়ির নম্বর পরে।"],
					["Ja, ich bin zwölf Jahre alt.", "এটা বয়সের কথা। Adresse মানে ঠিকানা।"],
				],
			},
			{
				rina: ["Und wie ist deine Telefonnummer?", "আর তোমার ফোন নম্বর কত?"],
				reply: [
					"Meine Nummer ist null eins sieben, drei neun zwei.",
					"আমার নম্বর শূন্য এক সাত, তিন নয় দুই।",
				],
				wrong: [
					[
						"Meine Nummer bist null eins sieben, drei neun zwei.",
						"bist বসে শুধু du-এর সঙ্গে। নম্বর একটা জিনিস, তাই ist।",
					],
					[
						"Meine Nummer kostet siebzehn Euro.",
						'kosten মানে "দাম হওয়া"। রিনা নম্বর চেয়েছেন, দাম নয়।',
					],
				],
			},
			{
				rina: ["Danke! Und wie alt bist du?", "ধন্যবাদ! আর তোমার বয়স কত?"],
				task: "আপনার বয়স ২৫। কী বলবেন?",
				reply: ["Ich bin fünfundzwanzig Jahre alt.", "আমার বয়স পঁচিশ বছর।"],
				wrong: [
					[
						"Ich bin zweiundfünfzig Jahre alt.",
						"এটা ৫২! জার্মানে ছোট অঙ্কটা আগে বলে: fünf-und-zwanzig, অর্থাৎ পাঁচ আর কুড়ি।",
					],
					[
						"Ich habe fünfundzwanzig Jahre.",
						"জার্মানে বয়স বলতে haben নয়, sein লাগে: Ich bin … Jahre alt।",
					],
				],
			},
			{
				rina: [
					"Ich bin achtundzwanzig. Wann ist dein Geburtstag?",
					"আমার আটাশ। তোমার জন্মদিন কবে?",
				],
				reply: ["Mein Geburtstag ist im Mai.", "আমার জন্মদিন মে মাসে।"],
				wrong: [
					[
						"Mein Geburtstag ist in Dhaka.",
						"এটা wo? (কোথায়)-এর উত্তর। wann? মানে কখন।",
					],
					[
						"Mein Geburtstag ist am Mai.",
						"মাসের নামের আগে im বসে। am বসে দিনের আগে।",
					],
				],
			},
			{
				rina: [
					"Schau mal! Das ist nicht mein Koffer. Hier steht: Jonas Weber.",
					"দেখো! এটা আমার স্যুটকেস নয়। এখানে লেখা: ইয়োনাস ভেবার।",
				],
				task: "লোকটি কে, জানতে চান। কী বলবেন?",
				reply: ["Oh! Und wer ist Jonas Weber?", "আরে! আর এই ইয়োনাস ভেবার কে?"],
				wrong: [
					[
						"Oh! Und wo ist Jonas Weber?",
						"wo? মানে কোথায়। মানুষটা কে জানতে চাইলে wer?",
					],
					[
						"Oh! Und wer Jonas Weber ist?",
						"প্রশ্ন-শব্দের ঠিক পরেই ক্রিয়া বসে: wer ist …?",
					],
				],
			},
			{
				rina: [
					"Ich weiß es nicht! Was kostet ein Zimmer im Hotel Krone?",
					"জানি না তো! হোটেল ক্রোনেতে একটা রুমের ভাড়া কত?",
				],
				task: "ভাড়া মনে হয় ৭০ ইউরো। কী বলবেন?",
				reply: ["Ich glaube, siebzig Euro.", "মনে হয় সত্তর ইউরো।"],
				wrong: [
					[
						"Ich glaube, siebzehn Euro.",
						"siebzehn মানে ১৭। শেষে zehn থাকলে ১৩ থেকে ১৯-এর একটা। ৭০ হলো siebzig।",
					],
					["Ich glaube, siebzig Uhr.", "Uhr বলে ঘড়ির সময়ে। দাম বলতে Euro।"],
				],
			},
		],
		end: 'রিনার কাছে এখন আপনার নম্বর আছে, তাই পথে পথে ফোন আসবে। Jonas Weber-কে কি হোটেলে পাওয়া যাবে? শুনুন গল্পের পর্ব "বারো নম্বর রুম"।',
	},
	{
		title: "ফোনে পরিবারের গল্প",
		pic: "👨‍👩‍👧",
		intro:
			"ফোন বাজছে। রিনা Koblenz-এ, Weber পরিবারের বাড়ি খুঁজতে খুঁজতে আপনাকে (করিমকে) ফোন করেছেন। কথা উঠল পরিবার নিয়ে।",
		turns: [
			{
				rina: [
					"Hallo Karim! Hier ist Rina. Hast du Geschwister?",
					"হ্যালো করিম! আমি রিনা বলছি। তোমার কি ভাইবোন আছে?",
				],
				reply: ["Ja, ich habe einen Bruder.", "হ্যাঁ, আমার এক ভাই আছে।"],
				wrong: [
					[
						"Ja, ich habe ein Bruder.",
						"haben-এর পরে der-শব্দের ein হয়ে যায় einen: der Bruder, einen Bruder।",
					],
					[
						"Ja, ich bin einen Bruder.",
						'"আমার আছে" বোঝাতে haben লাগে: ich habe। ich bin মানে "আমি হই"।',
					],
				],
			},
			{
				rina: ["Wie heißt dein Bruder?", "তোমার ভাইয়ের নাম কী?"],
				reply: ["Mein Bruder heißt Selim.", "আমার ভাইয়ের নাম সেলিম।"],
				wrong: [
					[
						"Meine Bruder heißt Selim.",
						"meine বসে die-শব্দের আগে। der Bruder, তাই mein Bruder।",
					],
					[
						"Dein Bruder heißt Selim.",
						'dein মানে "তোমার"। নিজের ভাই হলো mein Bruder।',
					],
				],
			},
			{
				rina: [
					"Schön! Und wo wohnen deine Eltern?",
					"সুন্দর! আর তোমার বাবা-মা কোথায় থাকেন?",
				],
				reply: ["Meine Eltern wohnen in Dhaka.", "আমার বাবা-মা ঢাকায় থাকেন।"],
				wrong: [
					[
						"Meine Eltern wohnt in Dhaka.",
						"Eltern মানে বাবা-মা দুজন, তাই ক্রিয়া হবে wohnen। wohnt বসে একজনের বেলায়।",
					],
					[
						"Mein Eltern wohnen in Dhaka.",
						"একের বেশি হলে meine লাগে: meine Eltern।",
					],
				],
			},
			{
				rina: [
					"Meine Mutter wohnt auch in Dhaka. Bist du verheiratet?",
					"আমার মা-ও ঢাকায় থাকেন। তুমি কি বিবাহিত?",
				],
				reply: ["Nein, ich bin ledig.", "না, আমি অবিবাহিত।"],
				wrong: [
					[
						"Nein, ich habe ledig.",
						"ledig (অবিবাহিত) বলে দেয় আপনি কেমন, আপনার কী আছে তা নয়। তাই bin লাগবে।",
					],
					[
						"Nein, ich bin verheiratet.",
						'এর মানে "না, আমি বিবাহিত"। nein-এর সঙ্গে মেলে না।',
					],
				],
			},
			{
				rina: [
					"Ich bin auch ledig. Aber meine Schwester hat ein Kind!",
					"আমিও অবিবাহিত। তবে আমার বোনের একটা বাচ্চা আছে!",
				],
				task: "বাচ্চাটার বয়স জানতে চান। কী বলবেন?",
				reply: ["Wie alt ist das Kind?", "বাচ্চাটার বয়স কত?"],
				wrong: [
					[
						"Wie alt hat das Kind?",
						"বয়সের কথায় haben নয়, sein লাগে: Wie alt ist …?",
					],
					[
						"Wie groß ist das Kind?",
						"groß মানে বড় বা লম্বা, এটা উচ্চতার প্রশ্ন। বয়স জানতে alt।",
					],
				],
			},
			{
				rina: [
					"Es ist zwei Jahre alt. Kennst du die Familie Weber in Koblenz?",
					"ওর বয়স দুই বছর। তুমি কি কোবলেনৎসের ভেবার পরিবারকে চেনো?",
				],
				reply: [
					"Nein, ich kenne die Familie nicht.",
					"না, আমি পরিবারটাকে চিনি না।",
				],
				wrong: [
					[
						"Nein, ich weiß die Familie nicht.",
						"wissen মানে কোনো তথ্য জানা। মানুষকে চেনা হলো kennen।",
					],
					[
						"Nein, ich kennst die Familie nicht.",
						"kennst বসে du-এর সঙ্গে। ich-এর সঙ্গে ক্রিয়ার শেষে e: ich kenne।",
					],
				],
			},
			{
				rina: [
					"Ich besuche sie jetzt. Da ist das Haus!",
					"আমি এখন তাদের কাছে যাচ্ছি। ওই তো বাড়িটা!",
				],
				task: "রিনাকে শুভকামনা জানান। কী বলবেন?",
				reply: ["Viel Glück, Rina!", "শুভকামনা, রিনা!"],
				wrong: [
					[
						"Herzlichen Glückwunsch, Rina!",
						'এর মানে "অভিনন্দন"। ভালো কিছু হয়ে যাওয়ার পরে বলে, আগে নয়।',
					],
					["Gute Nacht, Rina!", "এটা বলে ঘুমাতে যাওয়ার আগে।"],
				],
			},
		],
		end: 'রিনা বেল বাজাচ্ছেন। দরজা খুলবেন কে? শুনুন গল্পের পর্ব "দরজায় লেখা Weber"।',
	},
	{
		title: "খিদে পেয়েছে!",
		pic: "🍲",
		intro:
			"রিনা এখন Bonn-এ, আর পেটে ভীষণ খিদে। ক্যাফে খুঁজতে খুঁজতে আপনাকে (করিমকে) ফোন করলেন। আপনি তখন বাসায় খেতে বসেছেন।",
		turns: [
			{
				rina: [
					"Hallo Karim! Ich habe Hunger! Was isst du?",
					"হ্যালো করিম! আমার খিদে পেয়েছে! তুমি কী খাচ্ছ?",
				],
				reply: ["Ich esse Reis mit Fisch.", "আমি মাছ-ভাত খাচ্ছি।"],
				wrong: [
					[
						"Ich trinke Reis mit Fisch.",
						'বাংলায় ভাত-পানি দুটোই "খাই"। জার্মানে trinken শুধু পানীয়ের জন্য, ভাতের বেলায় essen।',
					],
					[
						"Ich esst Reis mit Fisch.",
						"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich esse।",
					],
				],
			},
			{
				rina: ["Lecker! Isst du auch Fleisch?", "মজার! তুমি কি মাংসও খাও?"],
				reply: ["Nein, ich esse kein Fleisch.", "না, আমি মাংস খাই না।"],
				wrong: [
					[
						"Nein, ich esse nicht Fleisch.",
						'জিনিসের নামের আগে "না" বলতে nicht নয়, kein।',
					],
					[
						"Nein, ich esse keinen Fleisch.",
						"keinen বসে শুধু der-শব্দের আগে। das Fleisch, তাই kein।",
					],
				],
			},
			{
				rina: ["Und was trinkst du gern?", "আর কী পান করতে ভালো লাগে তোমার?"],
				reply: ["Ich trinke gern Tee mit Milch.", "আমার দুধ-চা খেতে ভালো লাগে।"],
				wrong: [
					[
						"Ich gern trinke Tee mit Milch.",
						"ক্রিয়া থাকে দ্বিতীয় জায়গায়, gern বসে তার পরে: ich trinke gern।",
					],
					[
						"Ich bin gern Tee mit Milch.",
						'এর মানে দাঁড়ায় "আমি খুশিমনে দুধ-চা হই"! পান করা হলো trinken।',
					],
				],
			},
			{
				rina: [
					"Ich auch! Oh, da ist ein Café. Wie bestelle ich eine Suppe?",
					"আমারও! আরে, ওই তো একটা ক্যাফে। স্যুপ কীভাবে অর্ডার দেব?",
				],
				reply: [
					"Du sagst: Ich möchte eine Suppe, bitte.",
					"তুমি বলবে: আমি একটা স্যুপ চাই, প্লিজ।",
				],
				wrong: [
					[
						"Du sagst: Ich will eine Suppe!",
						"will শুনতে রুক্ষ লাগে। ভদ্রভাবে কিছু চাইতে möchte আর bitte বলুন।",
					],
					[
						"Du sagst: Ich möchte einen Suppe, bitte.",
						"einen বসে der-শব্দের আগে। die Suppe, তাই eine Suppe।",
					],
				],
			},
			{
				rina: [
					"Danke! Brauche ich für die Suppe ein Messer?",
					"ধন্যবাদ! স্যুপের জন্য কি আমার ছুরি লাগবে?",
				],
				reply: ["Nein, du brauchst einen Löffel.", "না, তোমার লাগবে একটা চামচ।"],
				wrong: [
					[
						"Nein, du brauchst eine Gabel.",
						"die Gabel মানে কাঁটাচামচ, তা দিয়ে স্যুপ খাওয়া যায় না! চামচ হলো der Löffel।",
					],
					[
						"Nein, du brauchst ein Löffel.",
						"brauchen-এর পরে der-শব্দের ein হয় einen: der Löffel, einen Löffel।",
					],
				],
			},
			{
				rina: [
					"Haha, stimmt! Ist das Essen in Deutschland scharf?",
					"হা হা, ঠিক! জার্মানির খাবার কি ঝাল?",
				],
				reply: ["Nein, es ist nicht scharf.", "না, ঝাল নয়।"],
				wrong: [
					[
						"Nein, es ist kein scharf.",
						"kein বসে জিনিসের নামের আগে। scharf (ঝাল) একটা গুণ, তাই nicht।",
					],
					[
						"Nein, es ist sehr scharf.",
						'sehr scharf মানে "খুব ঝাল"। nein-এর সঙ্গে মেলে না।',
					],
				],
			},
			{
				rina: [
					"Schade! Ich gehe jetzt ins Café. Guten Appetit, Karim!",
					"ইশ! আমি এখন ক্যাফেতে ঢুকি। মজা করে খাও, করিম!",
				],
				reply: ["Danke, gleichfalls!", "ধন্যবাদ, তুমিও!"],
				wrong: [
					[
						"Die Rechnung, bitte!",
						"এর মানে বিলটা দিন। রেস্তোরাঁয় খাওয়া শেষে ওয়েটারকে বলে।",
					],
					[
						"Freut mich, gute Nacht!",
						"Freut mich বলে পরিচয়ের সময়, gute Nacht ঘুমের আগে। Guten Appetit-এর উত্তরে বলুন Danke, gleichfalls।",
					],
				],
			},
		],
		end: 'এবার রিনা নিজেই স্যুপ অর্ডার দেবেন। ক্যাফেতে অপেক্ষা করছে একটা মজার খবর: শুনুন গল্পের পর্ব "শুধু জামা আর জামা"।',
	},
	{
		title: "ছোট হয়ে গেল জ্যাকেট",
		pic: "🧥",
		intro:
			"Köln-এ খুব ঠান্ডা। রিনা ফোন করলেন, আর আপনি (করিম) তখন Mainz-এর একটা বড় দোকানে জ্যাকেট খুঁজছেন।",
		turns: [
			{
				rina: [
					"Hallo Karim! Es ist so kalt in Köln! Wo bist du?",
					"হ্যালো করিম! কোলনে যা ঠান্ডা! তুমি কোথায়?",
				],
				reply: ["Ich bin im Kaufhaus.", "আমি একটা বড় দোকানে আছি।"],
				wrong: [
					[
						"Ich bin in Kaufhaus.",
						"das Kaufhaus, তাই in dem Kaufhaus, আর in dem জোড়া লেগে হয় im।",
					],
					["Ich bin aus Kaufhaus.", 'aus মানে "থেকে"। "ভেতরে আছি" বোঝাতে im।'],
				],
			},
			{
				rina: ["Schön warm! Was suchst du dort?", "বেশ গরম জায়গা! ওখানে কী খুঁজছ?"],
				reply: ["Ich suche eine Jacke.", "আমি একটা জ্যাকেট খুঁজছি।"],
				wrong: [
					[
						"Ich suche einen Jacke.",
						"einen বসে der-শব্দের আগে। die Jacke, তাই eine Jacke।",
					],
					[
						"Ich verkaufe eine Jacke.",
						"verkaufen মানে বিক্রি করা! খোঁজা হলো suchen।",
					],
				],
			},
			{
				rina: [
					"Ich brauche auch eine Jacke! Welche Farbe findest du schön?",
					"আমারও একটা জ্যাকেট লাগবে! কোন রংটা তোমার সুন্দর লাগে?",
				],
				reply: ["Blau finde ich schön.", "নীল রংটা আমার সুন্দর লাগে।"],
				wrong: [
					["Groß finde ich schön.", "groß মানে বড়, এটা মাপের কথা। Farbe মানে রং।"],
					[
						"Billig finde ich schön.",
						"billig মানে সস্তা, এটা দামের কথা। Farbe মানে রং।",
					],
				],
			},
			{
				rina: [
					"Ich auch! Und was kostet deine Jacke?",
					"আমারও! আর তোমার জ্যাকেটটার দাম কত?",
				],
				reply: ["Die Jacke kostet vierzig Euro.", "জ্যাকেটটার দাম চল্লিশ ইউরো।"],
				wrong: [
					[
						"Die Jacke kosten vierzig Euro.",
						"একটা জিনিস হলে kostet, একের বেশি হলে kosten।",
					],
					[
						"Die Jacke kauft vierzig Euro.",
						"kaufen মানে কেনা, আর জ্যাকেট নিজে কিছু কেনে না! দাম হওয়া হলো kosten।",
					],
				],
			},
			{
				rina: [
					"Das ist günstig! Ist sie groß genug?",
					"বেশ সস্তা তো! মাপে কি যথেষ্ট বড়?",
				],
				reply: ["Nein, sie ist zu klein.", "না, বেশি ছোট।"],
				wrong: [
					[
						"Nein, er ist zu klein.",
						"die Jacke-র বদলে বলতে হয় sie। er বসে der-শব্দের বদলে।",
					],
					[
						"Nein, sie ist sehr groß.",
						'sehr groß মানে "খুব বড়"। nein-এর সঙ্গে মেলে না।',
					],
				],
			},
			{
				rina: [
					"Frag den Verkäufer! Was sagst du?",
					"দোকানদারকে জিজ্ঞেস করো! কী বলবে?",
				],
				task: "আপনি ৫০ সাইজ চান। কী বলবেন?",
				reply: [
					"Haben Sie die Jacke auch in Größe fünfzig?",
					"জ্যাকেটটা কি পঞ্চাশ সাইজেও আছে?",
				],
				wrong: [
					[
						"Hast du die Jacke auch in Größe fünfzig?",
						"দোকানের অচেনা মানুষকে du নয়, Sie বলুন: Haben Sie …?",
					],
					[
						"Haben Sie die Jacke auch in Farbe fünfzig?",
						"Farbe মানে রং। সাইজ হলো Größe।",
					],
				],
			},
			{
				rina: ["Sehr gut! Und wie zahlst du?", "খুব ভালো! আর দাম দেবে কীভাবে?"],
				reply: ["Ich zahle mit Karte.", "আমি কার্ডে দাম দেব।"],
				wrong: [
					[
						"Ich zahle nach Karte.",
						'nach মানে "দিকে" বা "পরে"। কী দিয়ে দাম দেবেন, তা বলতে mit।',
					],
					[
						"Ich koste mit Karte.",
						'kosten মানে "দাম হওয়া", সেটা জিনিসের বেলায়। দাম দেওয়া হলো zahlen।',
					],
				],
			},
		],
		end: 'আপনার জ্যাকেট হলো, কিন্তু রিনা এখনও শীতে কাঁপছেন। সামনেই একটা কাপড়ের দোকান: শুনুন গল্পের পর্ব "একজন মানুষ খুঁজছি"।',
	},
	{
		title: "এত সকালে ফোন",
		pic: "⏰",
		intro:
			"শুক্রবার সকাল। রিনা Düsseldorf-এ, আজ Jonas-এর কনসার্ট। খুশিতে ঘুম ভেঙে গেছে, তাই এত সকালেই আপনাকে (করিমকে) ফোন!",
		turns: [
			{
				rina: [
					"Guten Morgen, Karim! Stehst du immer so früh auf?",
					"শুভ সকাল, করিম! তুমি কি সব সময় এত সকালে ওঠো?",
				],
				reply: [
					"Ja, ich stehe immer um sechs Uhr auf.",
					"হ্যাঁ, আমি সব সময় ছয়টায় উঠি।",
				],
				wrong: [
					[
						"Ja, ich aufstehe immer um sechs Uhr.",
						"aufstehen বাক্যে ভেঙে যায়: stehe দ্বিতীয় জায়গায়, auf একদম শেষে।",
					],
					[
						"Ja, ich stehe immer am sechs Uhr auf.",
						"ঘড়ির সময়ের আগে um বসে। am বসে দিনের আগে।",
					],
				],
			},
			{
				rina: [
					"Oh, das ist früh! Was machst du heute?",
					"বাবা, এত ভোরে! আজ কী করছ?",
				],
				reply: ["Heute arbeite ich.", "আজ আমি কাজ করব।"],
				wrong: [
					[
						"Heute ich arbeite.",
						"ক্রিয়া সব সময় দ্বিতীয় জায়গায়। heute দিয়ে শুরু হলে তার পরেই arbeite।",
					],
					["Gestern arbeite ich.", "gestern মানে গতকাল। আজ হলো heute।"],
				],
			},
			{
				rina: ["Und wann hast du frei?", "আর তোমার ছুটি কবে?"],
				reply: ["Am Wochenende habe ich frei.", "সপ্তাহান্তে আমার ছুটি।"],
				wrong: [
					[
						"Im Wochenende habe ich frei.",
						"দিন আর সপ্তাহান্তের আগে am বসে। im বসে মাস আর ঋতুর আগে।",
					],
					[
						"Jeden Tag arbeite ich.",
						'এর মানে "আমি প্রতিদিন কাজ করি"। ছুটি কবে, তা বলা হলো না।',
					],
				],
			},
			{
				rina: [
					"Welcher Tag ist heute? Donnerstag oder Freitag?",
					"আজ কী বার? বৃহস্পতি না শুক্র?",
				],
				reply: ["Heute ist Freitag.", "আজ শুক্রবার।"],
				wrong: [
					["Heute ist Februar.", "Februar একটা মাস। রিনা জানতে চেয়েছেন কী বার।"],
					[
						"Heute ist am Freitag.",
						'am Freitag মানে "শুক্রবারে"। আজ কী বার, তা বলতে am লাগে না।',
					],
				],
			},
			{
				rina: [
					"Super, heute ist das Konzert! Wie spät ist es jetzt?",
					"দারুণ, আজই কনসার্ট! এখন কয়টা বাজে?",
				],
				task: "এখন সোয়া সাতটা। কী বলবেন?",
				reply: ["Es ist Viertel nach sieben.", "সোয়া সাতটা বাজে।"],
				wrong: [
					[
						"Es ist Viertel vor sieben.",
						"vor মানে আগে, তাই এটা পৌনে সাতটা। সোয়া হলো Viertel nach।",
					],
					[
						"Es ist sieben Viertel.",
						"বাংলার মতোই সোয়া আগে, ঘণ্টা পরে: Viertel nach sieben।",
					],
				],
			},
			{
				rina: ["Kommst du heute Abend mit?", "আজ সন্ধ্যায় তুমিও সঙ্গে আসবে?"],
				task: "আপনি যেতে পারবেন না। কী বলবেন?",
				reply: [
					"Nein, ich komme leider nicht mit.",
					"না, দুঃখিত, আমি সঙ্গে আসছি না।",
				],
				wrong: [
					[
						"Nein, ich mitkomme leider nicht.",
						"mitkommen বাক্যে ভেঙে যায়: komme দ্বিতীয় জায়গায়, mit একদম শেষে।",
					],
					[
						"Ja, ich komme gern mit.",
						'এর মানে "হ্যাঁ, খুশি হয়ে আসব"। কিন্তু আপনি তো যেতে পারবেন না।',
					],
				],
			},
			{
				rina: ["Schade! Ich rufe dich morgen an.", "ইশ! কাল তোমাকে ফোন করব।"],
				reply: ["Gut, bis morgen!", "আচ্ছা, কাল কথা হবে!"],
				wrong: [
					[
						"Gut, guten Morgen!",
						"guten Morgen মানে শুভ সকাল। কাল কথা হবে বোঝাতে bis morgen।",
					],
					[
						"Gut, bis gestern!",
						"gestern মানে গতকাল, সেটা তো চলে গেছে! আগামীকাল হলো morgen।",
					],
				],
			},
		],
		end: 'রিনা সময়মতো পৌঁছাতে পারবেন তো? ঘড়ি নিয়ে একটা মজার ভুল অপেক্ষা করছে: শুনুন গল্পের পর্ব "halb acht মানে কয়টা?"।',
	},
	{
		title: "চাবিটা কোথায়?",
		pic: "🔑",
		intro:
			"Dortmund। Max-এর বাসার পথে রিনা আপনাকে (করিমকে) ফোন করেছেন। আপনি নিজের বাসায়, আর চাবিটা কিছুতেই খুঁজে পাচ্ছেন না!",
		turns: [
			{
				rina: ["Hallo Karim! Bist du zu Hause?", "হ্যালো করিম! তুমি কি বাসায়?"],
				reply: ["Ja, ich bin in der Küche.", "হ্যাঁ, আমি রান্নাঘরে।"],
				wrong: [
					[
						"Ja, ich bin in die Küche.",
						"কোথায় আছেন বলতে গেলে die হয়ে যায় der: die Küche, in der Küche।",
					],
					[
						"Ja, ich bin im Küche.",
						"im হলো in dem, বসে der আর das-শব্দে। die Küche, তাই in der Küche।",
					],
				],
			},
			{
				rina: [
					"Wie ist deine Wohnung? Groß oder klein?",
					"তোমার বাসাটা কেমন? বড় না ছোট?",
				],
				reply: ["Sie ist klein, aber sehr hell.", "ছোট, তবে খুব আলোকিত।"],
				wrong: [
					[
						"Er ist klein, aber sehr hell.",
						"die Wohnung-এর বদলে বলতে হয় sie। er বসে der-শব্দের বদলে।",
					],
					[
						"Sie hat klein, aber sehr hell.",
						"কোনো কিছু কেমন, তা বলতে ist লাগে, hat নয়।",
					],
				],
			},
			{
				rina: ["Wie viele Zimmer hat sie?", "ওতে কয়টা ঘর?"],
				reply: ["Sie hat zwei Zimmer.", "দুইটা ঘর।"],
				wrong: [
					["Sie ist zwei Zimmer.", "বাসায় কী কী আছে বলতে haben লাগে: sie hat।"],
					[
						"Sie hat zwei Zimmers.",
						"Zimmer-এর বহুবচনও Zimmer: ein Zimmer, zwei Zimmer।",
					],
				],
			},
			{
				rina: ["Schön! Ist die Miete teuer?", "সুন্দর! ভাড়া কি বেশি?"],
				reply: [
					"Ja, ich zahle sechshundert Euro im Monat.",
					"হ্যাঁ, মাসে ছয়শ ইউরো দিই।",
				],
				wrong: [
					[
						"Ja, ich zahle sechshundert Euro am Monat.",
						'"মাসে" বলতে im Monat। am বসে দিনের আগে।',
					],
					[
						"Ja, sie ist sehr billig.",
						"billig মানে সস্তা। ja-র সঙ্গে মেলে না, কারণ রিনা জিজ্ঞেস করেছেন teuer (দামি) কি না।",
					],
				],
			},
			{
				rina: ["Oh je! Und was machst du gerade?", "বাপ রে! আর এখন কী করছ?"],
				reply: ["Ich suche meinen Schlüssel.", "আমার চাবি খুঁজছি।"],
				wrong: [
					[
						"Ich suche mein Schlüssel.",
						"suchen-এর পরে der-শব্দের mein হয় meinen: der Schlüssel, meinen Schlüssel।",
					],
					[
						"Ich putze meinen Schlüssel.",
						"putzen মানে পরিষ্কার করা! খোঁজা হলো suchen।",
					],
				],
			},
			{
				rina: ["Ist er vielleicht auf dem Tisch?", "ওটা কি টেবিলের ওপর?"],
				reply: ["Nein, er ist unter dem Sofa!", "না, ওটা সোফার নিচে!"],
				wrong: [
					[
						"Nein, er ist unter das Sofa!",
						"কোথায় আছে বলতে গেলে das হয়ে যায় dem: unter dem Sofa।",
					],
					[
						"Nein, er ist dem Sofa unter!",
						'বাংলায় "সোফার নিচে", জার্মানে "নিচে" আগে আসে: unter dem Sofa।',
					],
				],
			},
			{
				rina: [
					"Haha, sehr gut! So, hier wohnt Max.",
					"হা হা, দারুণ! এই তো, মাক্স এখানেই থাকে।",
				],
				task: "রিনাকে বলুন পরে আপনাকে ফোন করতে।",
				reply: ["Gut! Ruf mich später an!", "আচ্ছা! পরে আমাকে ফোন কোরো!"],
				wrong: [
					[
						"Gut! Anruf mich später!",
						"anrufen ভেঙে যায়: ruf সামনে, an একদম শেষে।",
					],
					["Gut! Ruf mich gestern an!", "gestern মানে গতকাল! পরে হলো später।"],
				],
			},
		],
		end: 'চাবি পাওয়া গেল সোফার নিচে। আর রিনার স্যুটকেস? শুনুন গল্পের পর্ব "টেবিলের নিচে"।',
	},
	{
		title: "ম্যাপ হাতে করিম",
		pic: "🗺️",
		intro:
			"রিনা Bremen স্টেশনে নেমেছেন, কিন্তু পথ চেনেন না। আপনি (করিম) বাসায় বসে ম্যাপ দেখে তাঁকে পথ বলে দিচ্ছেন।",
		turns: [
			{
				rina: [
					"Hallo Karim! Ich bin in Bremen. Wie komme ich zum Marktplatz?",
					"হ্যালো করিম! আমি ব্রেমেনে। বাজারের চত্বরে কীভাবে যাব?",
				],
				reply: ["Geh geradeaus und dann nach links.", "সোজা যাও, তারপর বাঁয়ে।"],
				wrong: [
					[
						"Gehen geradeaus und dann nach links.",
						"বন্ধুকে বললে ক্রিয়ার ছোট রূপ: Geh! অচেনা কাউকে: Gehen Sie!",
					],
					[
						"Geh geradeaus und dann zu links.",
						"বাঁয়ে হলো nach links। zu বসে কোনো জায়গা বা মানুষের বেলায়।",
					],
				],
			},
			{
				rina: ["Ist das weit?", "জায়গাটা কি দূরে?"],
				reply: ["Nein, zehn Minuten zu Fuß.", "না, হেঁটে দশ মিনিট।"],
				wrong: [
					[
						"Nein, zehn Minuten mit Fuß.",
						"বাস বা ট্রেনে mit লাগে, কিন্তু হেঁটে যাওয়াটা আলাদা: zu Fuß।",
					],
					[
						"Nein, es ist sehr weit.",
						'sehr weit মানে "খুব দূরে"। nein-এর সঙ্গে মেলে না।',
					],
				],
			},
			{
				rina: ["Aber der Koffer ist so schwer!", "কিন্তু স্যুটকেসটা যা ভারী!"],
				task: "রিনাকে বাসে যেতে বলুন।",
				reply: ["Dann fahr mit dem Bus!", "তাহলে বাসে যাও!"],
				wrong: [
					[
						"Dann fahr mit der Bus!",
						"mit-এর পরে der হয়ে যায় dem: der Bus, mit dem Bus।",
					],
					[
						"Dann flieg mit dem Bus!",
						"fliegen মানে ওড়া, বাস তো ওড়ে না! বাসে যাওয়া হলো fahren।",
					],
				],
			},
			{
				rina: [
					"Gute Idee! Wo kaufe ich eine Fahrkarte?",
					"ভালো বুদ্ধি! টিকিট কোথায় কিনব?",
				],
				reply: ["Am Automaten, neben dem Eingang.", "মেশিনে, ঢোকার দরজার পাশে।"],
				wrong: [
					[
						"Am Montag, um neun Uhr.",
						"এটা wann? (কখন)-এর উত্তর। রিনা জিজ্ঞেস করেছেন wo?, মানে কোথায়।",
					],
					[
						"Am Automaten, neben der Eingang.",
						"কোথায় আছে বলতে গেলে der হয়ে যায় dem: der Eingang, neben dem Eingang।",
					],
				],
			},
			{
				rina: [
					"Ich habe eine Fahrkarte! Wo steige ich aus?",
					"টিকিট পেয়েছি! কোথায় নামব?",
				],
				reply: ["Steig am Marktplatz aus!", "বাজারের চত্বরে নামো!"],
				wrong: [
					[
						"Aussteig am Marktplatz!",
						"aussteigen ভেঙে যায়: steig সামনে, aus একদম শেষে।",
					],
					["Steig am Marktplatz ein!", "einsteigen মানে ওঠা। নামা হলো aussteigen।"],
				],
			},
			{
				rina: [
					"Aber der Bus kommt nicht! Was ist los?",
					"কিন্তু বাস তো আসছে না! ব্যাপার কী?",
				],
				reply: ["Der Bus hat Verspätung.", "বাসটা দেরি করছে।"],
				wrong: [
					[
						"Der Bus ist Verspätung.",
						'জার্মানে বাসের দেরি "থাকে", তাই haben: Der Bus hat Verspätung।',
					],
					[
						"Der Bus hat Geburtstag.",
						"Geburtstag মানে জন্মদিন! দেরি হলো Verspätung।",
					],
				],
			},
			{
				rina: [
					"Ah, da kommt er! Und wohin fährst du im Urlaub?",
					"আহ্, ওই তো আসছে! আর তুমি ছুটিতে কোথায় যাচ্ছ?",
				],
				reply: ["Ich fliege nach Bangladesch.", "আমি বিমানে বাংলাদেশ যাচ্ছি।"],
				wrong: [
					[
						"Ich fliege zu Bangladesch.",
						"দেশ আর শহরের নামের আগে nach বসে। zu বসে জায়গা বা মানুষের বেলায়।",
					],
					[
						"Ich gehe zu Fuß nach Bangladesch.",
						"zu Fuß মানে হেঁটে। বাংলাদেশ পর্যন্ত হেঁটে যেতে অনেক দিন লাগবে!",
					],
				],
			},
		],
		end: 'রিনা বাসে উঠে পড়লেন। চত্বরে নামতেই আবার ফোন বাজবে, তবে এবার করিমের নয়! শুনুন গল্পের পর্ব "চার নম্বর প্ল্যাটফর্ম"।',
	},
	{
		title: "নার্স রিনার পরামর্শ",
		pic: "🤒",
		intro:
			"রিনা ট্রেনে, Hamburg-এর হাসপাতালে ছুটছেন। পথে আপনাকে (করিমকে) ফোন করে শুনলেন, আপনার গলা বসে গেছে। নার্স তো, প্রশ্ন করবেনই!",
		turns: [
			{
				rina: [
					"Hallo Karim! Was ist los? Bist du krank?",
					"হ্যালো করিম! কী হয়েছে? তুমি কি অসুস্থ?",
				],
				reply: ["Ja, mein Hals tut weh.", "হ্যাঁ, আমার গলা ব্যথা করছে।"],
				wrong: [
					[
						"Ja, mein Hals tun weh.",
						"একটা জিনিস ব্যথা করলে tut weh, একের বেশি হলে tun weh।",
					],
					[
						"Ja, meine Hals tut weh.",
						"der Hals, তাই mein Hals। meine বসে die-শব্দের আগে।",
					],
				],
			},
			{
				rina: ["Oh nein! Hast du auch Fieber?", "হায় হায়! জ্বরও আছে নাকি?"],
				reply: ["Ja, ich habe Fieber und Husten.", "হ্যাঁ, জ্বর আর কাশি আছে।"],
				wrong: [
					[
						"Ja, ich bin Fieber und Husten.",
						'এর মানে "আমি জ্বর আর কাশি"! অসুখ থাকলে haben: ich habe Fieber।',
					],
					[
						"Ja, ich bin ganz gesund.",
						"gesund মানে সুস্থ। জ্বরের কথায় ja বলে আবার সুস্থ বললে মেলে না।",
					],
				],
			},
			{
				rina: ["Hast du einen Termin beim Arzt?", "ডাক্তারের অ্যাপয়েন্টমেন্ট আছে?"],
				reply: [
					"Ja, ich muss um zehn Uhr zum Arzt.",
					"হ্যাঁ, দশটায় ডাক্তারের কাছে যেতে হবে।",
				],
				wrong: [
					[
						"Ja, ich musst um zehn Uhr zum Arzt.",
						"musst বসে du-এর সঙ্গে। ich আর er / sie-এর সঙ্গে শুধু muss।",
					],
					[
						"Ja, ich muss um zehn Uhr nach Arzt.",
						"nach বসে শহর আর দেশের আগে। মানুষের কাছে যেতে zu: zu dem Arzt, অর্থাৎ zum Arzt।",
					],
				],
			},
			{
				rina: ["Gut! Und trinkst du genug?", "ভালো! আর যথেষ্ট পানি-টানি খাচ্ছ তো?"],
				reply: ["Ja, ich trinke viel Wasser.", "হ্যাঁ, অনেক পানি খাচ্ছি।"],
				wrong: [
					[
						"Ja, ich trinke viele Wasser.",
						"viele বসে যা গোনা যায় তার আগে। পানি গোনা যায় না, তাই viel।",
					],
					[
						"Ja, ich esse viel Brot.",
						"রিনা জিজ্ঞেস করেছেন পান করার কথা (trinken), খাওয়ার কথা নয়।",
					],
				],
			},
			{
				rina: ["Sehr gut! Nimmst du auch Tabletten?", "খুব ভালো! ট্যাবলেটও খাচ্ছ?"],
				reply: [
					"Ja, ich nehme zwei Tabletten am Tag.",
					"হ্যাঁ, দিনে দুইটা ট্যাবলেট খাই।",
				],
				wrong: [
					[
						"Ja, ich esse zwei Tabletten am Tag.",
						'বাংলায় ওষুধ "খাই", কিন্তু জার্মানে ওষুধ "নেয়": nehmen।',
					],
					[
						"Ja, ich nehme zwei Tablette am Tag.",
						"দুইটা হলে বহুবচন লাগে: eine Tablette, zwei Tabletten।",
					],
				],
			},
			{
				rina: ["Gut. Arbeitest du heute?", "ভালো। আজ কি কাজে যাচ্ছ?"],
				reply: ["Nein, ich muss im Bett bleiben.", "না, আমাকে বিছানায় থাকতে হবে।"],
				wrong: [
					[
						"Nein, ich muss bleiben im Bett.",
						"muss থাকলে আসল কাজটা একদম শেষে যায়: … im Bett bleiben।",
					],
					[
						"Nein, ich muss nicht im Bett bleiben.",
						'nicht müssen মানে "না করলেও চলবে"। তাহলে তো বিছানায় থাকার দরকারই নেই!',
					],
				],
			},
			{
				rina: [
					"Richtig! Ich bin gleich im Krankenhaus. Gute Besserung, Karim!",
					"ঠিক! আমি এখনই হাসপাতালে পৌঁছাব। তাড়াতাড়ি সুস্থ হয়ে ওঠো, করিম!",
				],
				reply: ["Vielen Dank, Rina!", "অনেক ধন্যবাদ, রিনা!"],
				wrong: [
					[
						"Gute Besserung, Rina!",
						"এটা বলে অসুস্থ মানুষকে। রিনা তো সুস্থ, তাঁকে ধন্যবাদ দিন।",
					],
					[
						"Herzlichen Glückwunsch, Rina!",
						'এর মানে "অভিনন্দন"। এখানে ধন্যবাদ দিতে হবে।',
					],
				],
			},
		],
		end: 'আপনি বিশ্রাম নিন। রিনা হাসপাতালের দরজায়, ভেতরে Jonas! শুনুন গল্পের পর্ব "অবশেষে দেখা"।',
	},
	{
		title: "চাকরির ইন্টারভিউর মহড়া",
		pic: "💼",
		intro:
			"Hannover। আর দুই দিন পর রিনার ইন্টারভিউ। আপনিও (করিম) নতুন চাকরি খুঁজছেন, তাই ফোনেই মহড়া: রিনা সাজবেন বস, আপনি উত্তর দেবেন। এবার তাই du নয়, Sie!",
		turns: [
			{
				rina: [
					"Guten Tag! Ich bin heute die Chefin. Was sind Sie von Beruf?",
					"শুভ দিন! আজ আমি বস। আপনি কী কাজ করেন?",
				],
				reply: ["Ich bin Koch.", "আমি রাঁধুনি।"],
				wrong: [
					["Ich bin ein Koch.", "নিজের পেশা বলতে ein বসে না। শুধু: Ich bin Koch।"],
					[
						"Ich arbeite Koch.",
						"পেশা বলতে Ich bin Koch। অথবা als দিয়ে: Ich arbeite als Koch।",
					],
				],
			},
			{
				rina: [
					"Interessant! Wo haben Sie gearbeitet?",
					"বাহ্! আপনি কোথায় কাজ করেছেন?",
				],
				reply: [
					"Ich habe in einem Restaurant gearbeitet.",
					"আমি একটা রেস্তোরাঁয় কাজ করেছি।",
				],
				wrong: [
					[
						"Ich habe in einem Restaurant arbeiten.",
						"করে ফেলা কাজ বলতে haben-এর সঙ্গে ge- রূপটা লাগে: gearbeitet।",
					],
					[
						"Ich bin in einem Restaurant gearbeitet.",
						"bin লাগে যাওয়া-আসায়। কাজ করার বেলায় haben: ich habe … gearbeitet।",
					],
				],
			},
			{
				rina: ["Und was haben Sie dort gemacht?", "আর সেখানে কী করেছেন?"],
				reply: [
					"Ich habe jeden Tag Suppe gekocht.",
					"আমি প্রতিদিন স্যুপ রান্না করেছি।",
				],
				wrong: [
					[
						"Ich habe gekocht jeden Tag Suppe.",
						"gekocht যাবে একদম শেষে: Ich habe … gekocht।",
					],
					[
						"Ich habe jeden Tag Suppe geschlafen.",
						"geschlafen মানে ঘুমিয়েছি! রান্না করেছি হলো gekocht।",
					],
				],
			},
			{
				rina: [
					"Lecker! Und wo haben Sie Deutsch gelernt?",
					"দারুণ! আর জার্মান কোথায় শিখেছেন?",
				],
				reply: ["Ich habe einen Kurs gemacht.", "আমি একটা কোর্স করেছি।"],
				wrong: [
					[
						"Ich habe ein Kurs gemacht.",
						"der Kurs, তাই এখানে ein হয়ে যায় einen: einen Kurs।",
					],
					[
						"Ich habe einen Kurs gemachen.",
						"machen-এর অতীত রূপ gemacht, শেষে t।",
					],
				],
			},
			{
				rina: [
					"Können Sie auch am Samstag arbeiten?",
					"আপনি কি শনিবারেও কাজ করতে পারবেন?",
				],
				reply: [
					"Ja, am Samstag kann ich arbeiten.",
					"হ্যাঁ, শনিবার আমি কাজ করতে পারব।",
				],
				wrong: [
					[
						"Ja, am Samstag ich kann arbeiten.",
						"am Samstag দিয়ে শুরু হলে ক্রিয়া তার ঠিক পরে: am Samstag kann ich।",
					],
					[
						"Ja, am Samstag kann ich gearbeitet.",
						"kann-এর সঙ্গে কাজটা নিজের মূল রূপে থাকে: arbeiten।",
					],
				],
			},
			{
				rina: [
					"Sehr gut! Warum möchten Sie hier arbeiten?",
					"খুব ভালো! এখানে কেন কাজ করতে চান?",
				],
				reply: [
					"Ich koche gern und möchte viel lernen.",
					"রান্না করতে ভালো লাগে, আর আমি অনেক শিখতে চাই।",
				],
				wrong: [
					[
						"Ich koche gern und möchte viel gelernt.",
						"möchte-র সঙ্গে কাজটা মূল রূপে থাকে: lernen। gelernt মানে শিখে ফেলেছি।",
					],
					[
						"Ich will Geld, und zwar sofort!",
						"ব্যাকরণ ঠিক, কিন্তু এভাবে বললে চাকরিটা আর হবে না! ভদ্রভাবে möchte বলুন।",
					],
				],
			},
			{
				rina: [
					"Prima! Haben Sie noch eine Frage?",
					"চমৎকার! আপনার আর কোনো প্রশ্ন আছে?",
				],
				task: "কাজ কখন শুরু হয়, জানতে চান। কী বলবেন?",
				reply: ["Ja. Wann fängt die Arbeit an?", "হ্যাঁ। কাজ কখন শুরু হয়?"],
				wrong: [
					[
						"Ja. Wann anfängt die Arbeit?",
						"anfangen বাক্যে ভেঙে যায়: fängt সামনে, an একদম শেষে।",
					],
					[
						"Ja. Wann hört die Arbeit auf?",
						"aufhören মানে শেষ হওয়া। শুরু হওয়া হলো anfangen।",
					],
				],
			},
		],
		end: 'মহড়ায় আপনি পাস! কিন্তু রিনার সনদটা এখনও হারানো স্যুটকেসে। শুনুন গল্পের পর্ব "হারানো জিনিসের অফিস"।',
	},
	{
		title: "রোদ আর বৃষ্টি",
		pic: "🌦️",
		intro:
			"Leipzig-এ রোদ, Mainz-এ বৃষ্টি। রিনা স্যুটকেস আনতে যাওয়ার পথে আপনাকে (করিমকে) ফোন করেছেন। আজ কথা আবহাওয়া আর শখ নিয়ে।",
		turns: [
			{
				rina: [
					"Hallo Karim! Hier ist es sonnig. Wie ist das Wetter in Mainz?",
					"হ্যালো করিম! এখানে রোদ। মাইনৎসে আবহাওয়া কেমন?",
				],
				reply: ["Es ist kalt und regnerisch.", "ঠান্ডা আর বৃষ্টি-বৃষ্টি।"],
				wrong: [
					[
						"Ist kalt und regnerisch.",
						"আবহাওয়ার বাক্যে সামনে একটা es লাগে: Es ist kalt।",
					],
					[
						"Ich bin kalt und regnerisch.",
						'এর মানে "আমি ঠান্ডা আর বৃষ্টিমুখর"! আবহাওয়ার কথায় es ist।',
					],
				],
			},
			{
				rina: [
					"Oh, schade! Was machst du gern zu Hause?",
					"আহা! বাসায় কী করতে ভালো লাগে তোমার?",
				],
				reply: ["Ich höre gern Musik.", "আমার গান শুনতে ভালো লাগে।"],
				wrong: [
					[
						"Ich gern höre Musik.",
						"ক্রিয়া দ্বিতীয় জায়গায়, gern তার পরে: ich höre gern।",
					],
					[
						"Ich höre Musik gut.",
						'gut মানে "ভালোভাবে"। কিছু করতে ভালো লাগে বোঝাতে gern।',
					],
				],
			},
			{
				rina: [
					"Ich auch! Spielst du auch Fußball?",
					"আমারও! তুমি কি ফুটবলও খেলো?",
				],
				reply: ["Ja, aber nicht gut.", "হ্যাঁ, তবে ভালো পারি না।"],
				wrong: [
					["Ja, denn nicht gut.", 'denn মানে "কারণ"। এখানে "কিন্তু" লাগবে: aber।'],
					["Ja, oder nicht gut.", 'oder মানে "অথবা"। এখানে "কিন্তু" লাগবে: aber।'],
				],
			},
			{
				rina: ["Haha! Warum spielst du heute nicht?", "হা হা! আজ খেলছ না কেন?"],
				reply: [
					"Ich bleibe zu Hause, denn es regnet.",
					"আমি বাসায় থাকছি, কারণ বৃষ্টি হচ্ছে।",
				],
				wrong: [
					[
						"Ich bleibe zu Hause, denn regnet es.",
						"denn-এর পরে বাক্যের ক্রম বদলায় না: denn es regnet।",
					],
					[
						"Ich bleibe zu Hause, aber es regnet.",
						'aber মানে "কিন্তু"। কারণ বলতে denn।',
					],
				],
			},
			{
				rina: [
					"Das verstehe ich! Ich schwimme gern. Und du?",
					"বুঝতে পারছি! আমার সাঁতার কাটতে ভালো লাগে। আর তোমার?",
				],
				reply: ["Ich schwimme nicht gern.", "আমার সাঁতার কাটতে ভালো লাগে না।"],
				wrong: [
					[
						"Ich schwimme kein gern.",
						"kein বসে শুধু জিনিসের নামের আগে। এখানে nicht gern।",
					],
					["Ich schwimme gern nicht.", "nicht আগে, gern পরে: nicht gern।"],
				],
			},
			{
				rina: [
					"Kein Problem! Was machst du am Wochenende?",
					"সমস্যা নেই! সপ্তাহান্তে কী করছ?",
				],
				reply: ["Ich gehe mit Selim ins Kino.", "সেলিমের সঙ্গে সিনেমায় যাচ্ছি।"],
				wrong: [
					[
						"Ich gehe mit Selim im Kino.",
						'"সিনেমায় যাওয়া" হলো ins Kino (in das)। im Kino মানে "সিনেমা হলের ভেতরে আছি"।',
					],
					[
						"Ich gehe nach Selim ins Kino.",
						'কারও সঙ্গে যাওয়া হলো mit। nach Selim মানে "সেলিমের পরে"।',
					],
				],
			},
			{
				rina: [
					"Viel Spaß! Ich hole jetzt meinen Koffer ab!",
					"মজা কোরো! আমি এখন আমার স্যুটকেসটা আনতে যাচ্ছি!",
				],
				task: "শুনে খুশি হয়েছেন, সেটা বলুন।",
				reply: ["Endlich! Das freut mich!", "অবশেষে! শুনে খুশি হলাম!"],
				wrong: [
					["Endlich! Das ist schade!", 'schade মানে "আফসোস"। এটা তো খুশির খবর!'],
					[
						"Endlich! Das tut mir leid!",
						'এর মানে "আমি দুঃখিত"। খুশির খবরে বলুন Das freut mich।',
					],
				],
			},
		],
		end: 'স্যুটকেস কি এবার সত্যিই হাতে আসবে? আর Jonas কী চাইবেন রিনার কাছে? শুনুন গল্পের পর্ব "গান গাইবে?"।',
	},
	{
		title: "মায়ের কাছে চিঠি",
		pic: "💌",
		intro:
			"Potsdam। কাল রিনার ইন্টারভিউ। মন শান্ত করতে মায়ের কাছে চিঠি লিখতে বসেছেন, আর ফোনে আপনি (করিম)।",
		turns: [
			{
				rina: [
					"Hallo Karim! Wo warst du gestern?",
					"হ্যালো করিম! গতকাল কোথায় ছিলে?",
				],
				reply: ["Ich war gestern auf dem Amt.", "গতকাল আমি সরকারি অফিসে ছিলাম।"],
				wrong: [
					[
						"Ich bin gestern auf dem Amt.",
						"gestern মানে গতকাল, তাই বলতে হবে ছিলাম: ich war।",
					],
					[
						"Ich hatte gestern auf dem Amt.",
						'hatte মানে "আমার কাছে ছিল"। কোথাও ছিলাম হলো war।',
					],
				],
			},
			{
				rina: ["Oh! Und was hast du dort gemacht?", "আচ্ছা! ওখানে কী করলে?"],
				reply: ["Ich habe ein Formular ausgefüllt.", "একটা ফর্ম পূরণ করেছি।"],
				wrong: [
					[
						"Ich habe ein Formular geausfüllt.",
						"ausfüllen দুই টুকরার ক্রিয়া, তাই ge বসে মাঝখানে: aus-ge-füllt।",
					],
					[
						"Ich habe einen Formular ausgefüllt.",
						"einen বসে der-শব্দের আগে। das Formular, তাই ein Formular।",
					],
				],
			},
			{
				rina: ["Und war alles gut?", "সব ঠিকঠাক ছিল তো?"],
				reply: [
					"Nein, ich hatte leider keinen Ausweis.",
					"না, দুঃখের বিষয়, আমার সঙ্গে পরিচয়পত্র ছিল না।",
				],
				wrong: [
					[
						"Nein, ich hatte leider nicht Ausweis.",
						'জিনিসের নামের আগে "না" বলতে kein। der Ausweis, তাই keinen Ausweis।',
					],
					[
						"Nein, ich war leider keinen Ausweis.",
						'"আমার কাছে ছিল" হলো ich hatte। ich war মানে "আমি ছিলাম"।',
					],
				],
			},
			{
				rina: [
					"Oh je! Ich schreibe einen Brief. Wo bekomme ich Briefmarken?",
					"এই যা! আমি একটা চিঠি লিখছি। ডাকটিকিট কোথায় পাব?",
				],
				reply: ["Bei der Post, am Schalter.", "ডাকঘরে, কাউন্টারে।"],
				wrong: [
					[
						"Bei der Polizei, am Schalter.",
						"die Polizei মানে পুলিশ! ডাকঘর হলো die Post।",
					],
					[
						"Bei die Post, am Schalter.",
						"bei-এর পরে die হয়ে যায় der: bei der Post।",
					],
				],
			},
			{
				rina: [
					"Danke! Der Brief ist für meine Mutter. Wie fange ich an?",
					"ধন্যবাদ! চিঠিটা আমার মায়ের জন্য। শুরু করব কীভাবে?",
				],
				reply: ["Schreib: Liebe Mama!", "লেখো: প্রিয় মা!"],
				wrong: [
					[
						"Schreib: Lieber Mama!",
						"Lieber লেখে পুরুষকে, Liebe লেখে নারীকে: Liebe Mama।",
					],
					[
						"Schreib: Sehr geehrte Damen und Herren!",
						"এটা অফিসের চিঠির শুরু। মাকে লিখতে Liebe।",
					],
				],
			},
			{
				rina: [
					"Schön! Und was schreibe ich am Ende?",
					"সুন্দর! আর শেষে কী লিখব?",
				],
				reply: ["Viele Grüße! Deine Rina.", "অনেক শুভেচ্ছা! তোমার রিনা।"],
				wrong: [
					[
						"Viele Grüße! Dein Rina.",
						"নিজের নামের আগে পুরুষ লেখে Dein, নারী লেখে Deine।",
					],
					[
						"Mit freundlichen Grüßen! Frau Akter.",
						"এটা অফিসের চিঠির শেষ। মায়ের কাছে এভাবে লিখলে অদ্ভুত শোনাবে!",
					],
				],
			},
			{
				rina: [
					"Perfekt! Morgen ist mein Termin. Ich habe Angst!",
					"একদম ঠিক! কাল আমার ইন্টারভিউ। ভয় লাগছে!",
				],
				task: "রিনাকে সাহস দিন। কী বলবেন?",
				reply: ["Keine Angst! Du schaffst das!", "ভয় নেই! তুমি পারবে!"],
				wrong: [
					["Kein Angst! Du schaffst das!", "die Angst, তাই keine Angst।"],
					[
						"Keine Angst! Du schafft das!",
						"du-এর সঙ্গে ক্রিয়ার শেষে st: du schaffst।",
					],
				],
			},
		],
		end: '১২টি শহরে ১২টি আলাপ শেষ! রিনার সঙ্গে জার্মানে এতটা পথ কথা বলে এলেন। ইন্টারভিউ কেমন হলো? শুনুন গল্পের শেষ পর্ব "একটা চিঠি"।',
	},
];
