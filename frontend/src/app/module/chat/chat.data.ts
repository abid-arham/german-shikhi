import type { IChat } from "./chat.interface";

// Talks with Rina, one per town and in the order of the levels. All of it is written here: nothing is made up while talking.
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
];
