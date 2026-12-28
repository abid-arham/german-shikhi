import type { IStory } from "./story.interface";

// One story in twelve episodes, one per town: Rina picks up the wrong suitcase in Frankfurt and follows its owner to Berlin.
// `lines` are [speaker, German, Bangla]. Rina speaks with the woman's voice, everyone else with the man's.
// `questions` are [prompt, choices, index of the right choice]. Choices are shuffled when shown.
// Check every text with a German speaker before sharing.
export const RINA = "Rina";

export const STORIES: IStory[] = [
	{
		title: "ভুল স্যুটকেস",
		pic: "🧳",
		intro:
			"রিনা একজন নার্স। বার্লিনে চাকরির জন্য আজই বাংলাদেশ থেকে Frankfurt-এ নেমেছেন। কিন্তু স্যুটকেসটা খুলতেই চমকে গেলেন…",
		lines: [
			["Rina", "Guten Tag! Hilfe, bitte!", "শুভ দিন! একটু সাহায্য করুন!"],
			["Herr Kaya", "Guten Tag! Wie heißen Sie?", "শুভ দিন! আপনার নাম কী?"],
			[
				"Rina",
				"Ich heiße Rina Akter. Ich komme aus Bangladesch.",
				"আমার নাম রিনা আক্তার। আমি বাংলাদেশ থেকে এসেছি।",
			],
			[
				"Herr Kaya",
				"Freut mich, Frau Akter. Ist das Ihr Koffer?",
				"পরিচিত হয়ে খুশি হলাম, মিসেস আক্তার। এটা কি আপনার স্যুটকেস?",
			],
			["Rina", "Nein! Das ist nicht mein Koffer.", "না! এটা আমার স্যুটকেস নয়।"],
			[
				"Herr Kaya",
				"Hier ist ein Name: Jonas Weber.",
				"এখানে একটা নাম আছে: ইয়োনাস ভেবার।",
			],
			["Rina", "Wer ist Jonas Weber?", "ইয়োনাস ভেবার কে?"],
			[
				"Herr Kaya",
				"Das weiß ich nicht. Aber hier steht: Hotel Krone, Mainz.",
				"সেটা জানি না। তবে এখানে লেখা আছে: হোটেল ক্রোনে, মাইনৎস।",
			],
			["Rina", "Danke! Auf Wiedersehen!", "ধন্যবাদ! আবার দেখা হবে!"],
		],
		questions: [
			[
				"রিনার কী সমস্যা?",
				["অন্য কারও স্যুটকেস চলে এসেছে", "পাসপোর্ট হারিয়েছেন", "বিমান মিস করেছেন"],
				0,
			],
			["স্যুটকেসে কার নাম লেখা?", ["Jonas Weber", "Herr Kaya", "Rina Akter"], 0],
			["Rina: „Das ist ___ mein Koffer.“", ["nicht", "nein", "kein"], 0],
		],
		end: "রিনার নার্সিং সনদ রয়ে গেছে Jonas-এর কাছে থাকা স্যুটকেসে! সেটা ছাড়া চাকরি হবে না। চলুন Mainz।",
	},

	{
		title: "বারো নম্বর রুম",
		pic: "🏨",
		intro: "Mainz-এর হোটেল Krone। রিনা রিসেপশনে Jonas Weber-কে খুঁজছেন।",
		lines: [
			[
				"Rezeption",
				"Guten Abend! Kann ich Ihnen helfen?",
				"শুভ সন্ধ্যা! আপনাকে সাহায্য করতে পারি?",
			],
			[
				"Rina",
				"Ja, bitte. Ich suche Jonas Weber. Wo ist er?",
				"হ্যাঁ। আমি ইয়োনাস ভেবারকে খুঁজছি। তিনি কোথায়?",
			],
			[
				"Rezeption",
				"Herr Weber? Zimmer zwölf. Aber er ist nicht da.",
				"হের ভেবার? বারো নম্বর রুম। কিন্তু তিনি নেই।",
			],
			["Rina", "Wann kommt er?", "তিনি কখন আসবেন?"],
			[
				"Rezeption",
				"Er kommt nicht. Er ist jetzt in Koblenz.",
				"তিনি আসবেন না। তিনি এখন কোবলেনৎসে।",
			],
			["Rina", "Oh nein! Was kostet ein Zimmer?", "হায় হায়! একটা রুমের ভাড়া কত?"],
			[
				"Rezeption",
				"Fünfundsechzig Euro. Wie ist Ihre Adresse?",
				"পঁয়ষট্টি ইউরো। আপনার ঠিকানা কী?",
			],
			["Rina", "Meine Adresse? Dhaka, Bangladesch!", "আমার ঠিকানা? ঢাকা, বাংলাদেশ!"],
		],
		questions: [
			["Jonas এখন কোথায়?", ["Koblenz-এ", "১২ নম্বর রুমে", "Frankfurt-এ"], 0],
			["রুমের ভাড়া কত?", ["৬৫ ইউরো", "৫৬ ইউরো", "৫০ ইউরো"], 0],
			["Rina: „___ kommt er?“ (কখন)", ["Wann", "Wo", "Wer"], 0],
		],
		end: "রিসেপশনের লোকটি বললেন, Koblenz-এ Weber পরিবারের বাড়ি আছে। রিনা ভোরের ট্রেন ধরলেন।",
	},

	{
		title: "দরজায় লেখা Weber",
		pic: "🚪",
		intro: 'Koblenz-এর একটা বাড়ির দরজায় লেখা "Weber"। রিনা বেল বাজালেন।',
		lines: [
			["Herr Weber", "Ja, bitte?", "জি, বলুন?"],
			[
				"Rina",
				"Guten Morgen! Wohnt Jonas Weber hier?",
				"শুভ সকাল! ইয়োনাস ভেবার কি এখানে থাকেন?",
			],
			[
				"Herr Weber",
				"Nein. Aber Jonas ist mein Sohn.",
				"না। তবে ইয়োনাস আমার ছেলে।",
			],
			[
				"Rina",
				"Ich habe seinen Koffer. Und er hat meinen Koffer!",
				"আমার কাছে তাঁর স্যুটকেস। আর তাঁর কাছে আমার স্যুটকেস!",
			],
			[
				"Herr Weber",
				"Ach so! Kommen Sie bitte. Möchten Sie einen Tee?",
				"ও আচ্ছা! আসুন, আসুন। চা খাবেন?",
			],
			[
				"Rina",
				"Gern, danke. Ist das Ihre Familie auf dem Foto?",
				"হ্যাঁ, ধন্যবাদ। ছবিতে এটা কি আপনার পরিবার?",
			],
			[
				"Herr Weber",
				"Ja. Das ist meine Frau, das ist Jonas, und das ist meine Tochter Lea.",
				"হ্যাঁ। এটা আমার স্ত্রী, এটা ইয়োনাস, আর এটা আমার মেয়ে লেয়া।",
			],
			["Rina", "Jonas hat eine Trompete!", "ইয়োনাসের হাতে একটা ট্রাম্পেট!"],
			[
				"Herr Weber",
				"Ja, er ist Musiker. Heute besucht er seine Schwester in Bonn.",
				"হ্যাঁ, ও সংগীতশিল্পী। আজ ও বনে ওর বোনের কাছে যাচ্ছে।",
			],
		],
		questions: [
			["Herr Weber Jonas-এর কে?", ["বাবা", "ভাই", "চাচা"], 0],
			["Jonas কী করেন?", ["সংগীতশিল্পী", "নার্স", "শিক্ষক"], 0],
			[
				"Herr Weber: „Das ist ___ Tochter Lea.“",
				["meine", "mein", "meinen"],
				0,
			],
		],
		end: "Bonn-এ Jonas-এর বোন Lea-র একটা ক্যাফে আছে। রিনার আবার খিদেও পেয়েছে।",
	},

	{
		title: "শুধু জামা আর জামা",
		pic: "☕",
		intro: "Bonn। রিনা Lea-র ক্যাফেতে বসেছেন। সারা দিন কিছু খাওয়া হয়নি।",
		lines: [
			["Kellner", "Guten Tag! Was möchten Sie?", "শুভ দিন! কী নেবেন?"],
			[
				"Rina",
				"Ich möchte eine Suppe und ein Brötchen, bitte.",
				"আমি একটা স্যুপ আর একটা ছোট রুটি নেব।",
			],
			[
				"Kellner",
				"Gern. Möchten Sie auch etwas trinken?",
				"নিশ্চয়ই। কিছু পান করবেন?",
			],
			[
				"Rina",
				"Ja, einen Tee mit Milch. Ist Jonas Weber hier?",
				"হ্যাঁ, দুধ দিয়ে এক কাপ চা। ইয়োনাস ভেবার কি এখানে?",
			],
			[
				"Kellner",
				"Jonas? Nein, er ist in Köln. Er braucht eine Hose.",
				"ইয়োনাস? না, ও কোলনে। ওর একটা প্যান্ট দরকার।",
			],
			["Rina", "Eine Hose? Warum?", "প্যান্ট? কেন?"],
			[
				"Kellner",
				"In seinem Koffer sind nur Kleider!",
				"ওর স্যুটকেসে শুধু মেয়েদের জামা!",
			],
			[
				"Rina",
				"Das sind meine Kleider! Die Rechnung, bitte!",
				"ওগুলো আমার জামা! বিলটা দিন!",
			],
		],
		questions: [
			["রিনা কী পান করলেন?", ["দুধ-চা", "কফি", "পানি"], 0],
			["Jonas কেন Köln-এ গেছেন?", ["প্যান্ট কিনতে", "গান গাইতে", "বোনকে দেখতে"], 0],
			["Rina: „Ich möchte ___ Suppe.“", ["eine", "einen", "ein"], 0],
		],
		end: "রিনা স্যুপ শেষ না করেই ছুটলেন। Köln-এর কোন দোকানে পাওয়া যাবে Jonas-কে?",
	},

	{
		title: "একজন মানুষ খুঁজছি",
		pic: "👖",
		intro: "Köln-এর একটা কাপড়ের দোকান। বাইরে ঠান্ডা, আর রিনার গরম কাপড় তো অন্য স্যুটকেসে!",
		lines: [
			["Verkäufer", "Guten Tag! Was suchen Sie?", "শুভ দিন! কী খুঁজছেন?"],
			["Rina", "Ich suche einen Mann.", "আমি একজন পুরুষ মানুষ খুঁজছি।"],
			[
				"Verkäufer",
				"Einen Mann? Wir verkaufen nur Hosen und Hemden!",
				"পুরুষ মানুষ? আমরা তো শুধু প্যান্ট আর শার্ট বেচি!",
			],
			[
				"Rina",
				"Nein, nein! Er heißt Jonas Weber und kauft heute eine Hose.",
				"না, না! তাঁর নাম ইয়োনাস ভেবার, আজ একটা প্যান্ট কিনবেন।",
			],
			[
				"Verkäufer",
				"Ach ja, der Musiker! Er ist schon weg.",
				"ও হ্যাঁ, সেই সংগীতশিল্পী! তিনি চলে গেছেন।",
			],
			[
				"Rina",
				"Schade! Was kostet die Jacke dort? Es ist so kalt.",
				"ইশ! ওই জ্যাকেটটার দাম কত? যা ঠান্ডা!",
			],
			[
				"Verkäufer",
				"Die rote Jacke? Nur neununddreißig Euro. Das ist ein Angebot.",
				"লাল জ্যাকেটটা? মাত্র ঊনচল্লিশ ইউরো। অফার চলছে।",
			],
			[
				"Rina",
				"Gut, ich nehme die Jacke. Ich zahle mit Karte.",
				"ভালো, জ্যাকেটটা নিলাম। কার্ডে দাম দেব।",
			],
			[
				"Verkäufer",
				"Danke! Herr Weber spielt am Freitag in Düsseldorf. Um halb acht!",
				"ধন্যবাদ! হের ভেবার শুক্রবার ড্যুসেলডর্ফে বাজাবেন। halb acht-এ!",
			],
		],
		questions: [
			["রিনা কী কিনলেন?", ["লাল জ্যাকেট", "নীল প্যান্ট", "সাদা শার্ট"], 0],
			["দাম কত?", ["৩৯ ইউরো", "৯৩ ইউরো", "৩০ ইউরো"], 0],
			["রিনা কীভাবে দাম দিলেন?", ["কার্ডে", "নগদে", "দাম দেননি"], 0],
		],
		end: 'কনসার্ট halb acht-এ। রিনা ভাবলেন, "acht মানে আট, তাহলে সাড়ে আটটা!" ঠিক ভাবলেন তো?',
	},

	{
		title: "halb acht মানে কয়টা?",
		pic: "🕢",
		intro: "শুক্রবার রাত, Düsseldorf। রিনা সময়ের আগেই এসেছেন, অন্তত তিনি তা-ই ভাবছেন।",
		lines: [
			[
				"Rina",
				"Guten Abend! Eine Karte für das Konzert, bitte.",
				"শুভ সন্ধ্যা! কনসার্টের একটা টিকিট দিন।",
			],
			[
				"Mann an der Kasse",
				"Für das Konzert heute? Das ist fast zu Ende!",
				"আজকের কনসার্টের? সেটা তো প্রায় শেষ!",
			],
			["Rina", "Was? Es fängt um halb acht an!", "কী? ওটা তো halb acht-এ শুরু!"],
			[
				"Mann an der Kasse",
				"Ja, um sieben Uhr dreißig. Und jetzt ist es Viertel nach acht.",
				"হ্যাঁ, সাতটা ত্রিশে। আর এখন বাজে সোয়া আটটা।",
			],
			[
				"Rina",
				"Oh nein! Halb acht ist nicht acht Uhr dreißig?",
				"হায় হায়! halb acht মানে সাড়ে আটটা নয়?",
			],
			[
				"Mann an der Kasse",
				"Nein, halb acht ist sieben Uhr dreißig. Das ist schwer, ich weiß.",
				"না, halb acht মানে সাড়ে সাতটা। কঠিন, আমি জানি।",
			],
			["Rina", "Wo ist Jonas Weber morgen?", "কাল ইয়োনাস ভেবার কোথায় থাকবেন?"],
			[
				"Mann an der Kasse",
				"Am Samstag ist er in Dortmund. Er schläft bei Max.",
				"শনিবার তিনি ডর্টমুন্ডে। মাক্সের বাসায় ঘুমাবেন।",
			],
		],
		questions: [
			["halb acht মানে কয়টা?", ["সাড়ে সাতটা", "সাড়ে আটটা", "আটটা"], 0],
			["রিনা কয়টায় এলেন?", ["৮:১৫", "৭:৩০", "৮:৩০"], 0],
			["Jonas শনিবার কোথায়?", ["Dortmund-এ", "Düsseldorf-এ", "Köln-এ"], 0],
		],
		end: "এই ভুল আর কোনো দিন হবে না! পরদিন সকালে রিনা Max-এর বাসার ঠিকানা জোগাড় করলেন।",
	},

	{
		title: "টেবিলের নিচে",
		pic: "🛋️",
		intro:
			'Dortmund। Jonas-এর বন্ধু Max দরজা খুললেন। দুজনেই তরুণ, তাই "du" করে কথা বলছেন।',
		lines: [
			["Max", "Hallo! Du bist Rina, oder?", "হ্যালো! তুমি রিনা, তাই না?"],
			["Rina", "Ja! Aber woher weißt du das?", "হ্যাঁ! কিন্তু তুমি জানলে কীভাবে?"],
			[
				"Max",
				"Dein Name steht auf dem Koffer. Komm rein!",
				"স্যুটকেসের ওপর তোমার নাম লেখা। ভেতরে এসো!",
			],
			[
				"Rina",
				"Mein Koffer! Wo ist er? Im Wohnzimmer?",
				"আমার স্যুটকেস! কোথায় ওটা? বসার ঘরে?",
			],
			[
				"Max",
				"Gestern war er unter dem Tisch. Aber jetzt ist er weg.",
				"গতকাল টেবিলের নিচে ছিল। কিন্তু এখন নেই।",
			],
			["Rina", "Weg? Und wo ist Jonas?", "নেই? আর ইয়োনাস কোথায়?"],
			[
				"Max",
				"In Bremen. Er hat den Koffer, und er sucht dich!",
				"ব্রেমেনে। স্যুটকেসটা ওর কাছে, আর ও তোমাকেই খুঁজছে!",
			],
			[
				"Rina",
				"Er sucht mich? Und ich suche ihn!",
				"সে আমাকে খুঁজছে? আর আমি তাকে!",
			],
			[
				"Max",
				"Hier ist seine Nummer. Du kannst hier schlafen, das Sofa ist frei.",
				"এই নাও ওর নম্বর। তুমি এখানে ঘুমাতে পারো, সোফাটা খালি আছে।",
			],
		],
		questions: [
			["গতকাল স্যুটকেসটা কোথায় ছিল?", ["টেবিলের নিচে", "সোফার ওপর", "রান্নাঘরে"], 0],
			["Jonas Bremen-এ কী করছেন?", ["রিনাকে খুঁজছেন", "ঘুমাচ্ছেন", "প্যান্ট কিনছেন"], 0],
			["Max: „Dein Name steht auf ___ Koffer.“", ["dem", "der", "das"], 0],
		],
		end: "দুজন দুজনকে খুঁজছেন! এবার নিশ্চয়ই দেখা হবে। Bremen, আসছি!",
	},

	{
		title: "চার নম্বর প্ল্যাটফর্ম",
		pic: "🚉",
		intro:
			"Bremen। রিনা শহরের মাঝখানে, এমন সময় ফোন বেজে উঠল। এই প্রথম Jonas-এর গলা!",
		lines: [
			[
				"Jonas",
				"Hallo, hier ist Jonas Weber. Bist du Rina?",
				"হ্যালো, আমি ইয়োনাস ভেবার বলছি। তুমি কি রিনা?",
			],
			["Rina", "Jonas! Endlich! Wo bist du?", "ইয়োনাস! অবশেষে! তুমি কোথায়?"],
			[
				"Jonas",
				"Ich bin am Bahnhof, Gleis vier. Und du?",
				"আমি রেলস্টেশনে, চার নম্বর প্ল্যাটফর্মে। আর তুমি?",
			],
			[
				"Rina",
				"Ich bin auf dem Marktplatz. Wie komme ich zum Bahnhof?",
				"আমি বাজারের চত্বরে। স্টেশনে কীভাবে যাব?",
			],
			[
				"Jonas",
				"Geh geradeaus und an der Ampel nach links. Oder nimm die Straßenbahn!",
				"সোজা যাও, ট্রাফিক বাতিতে গিয়ে বাঁয়ে। অথবা ট্রাম ধরো!",
			],
			["Rina", "Ich laufe! Warte bitte!", "আমি দৌড়াচ্ছি! একটু অপেক্ষা করো!"],
			[
				"Jonas",
				"Das geht nicht. Mein Zug fährt in zwei Minuten nach Hamburg.",
				"সেটা হবে না। আমার ট্রেন দুই মিনিট পরে হামবুর্গ যাচ্ছে।",
			],
			["Rina", "Nach Hamburg? Warum?", "হামবুর্গ? কেন?"],
			["Jonas", "Ich muss ins Krankenhaus!", "আমাকে হাসপাতালে যেতে হবে!"],
		],
		questions: [
			[
				"Jonas কোথা থেকে ফোন করছেন?",
				["রেলস্টেশন থেকে", "হাসপাতাল থেকে", "বাজার থেকে"],
				0,
			],
			["ট্রাফিক বাতিতে কোন দিকে যেতে হবে?", ["বাঁয়ে", "ডানে", "সোজা"], 0],
			["Rina: „Wie komme ich ___ Bahnhof?“", ["zum", "zur", "nach"], 0],
		],
		end: "হাসপাতাল? কী হয়েছে Jonas-এর? রিনা তো নার্স, এবার তাঁকেই দরকার।",
	},

	{
		title: "অবশেষে দেখা",
		pic: "🏥",
		intro: "Hamburg-এর হাসপাতাল। রিনা দৌড়ে ঢুকলেন, আর এই প্রথম মুখোমুখি দুজন।",
		lines: [
			["Jonas", "Rina? Du bist es!", "রিনা? তুমিই তো!"],
			[
				"Rina",
				"Jonas! Was ist los? Bist du krank?",
				"ইয়োনাস! কী হয়েছে? তুমি কি অসুস্থ?",
			],
			[
				"Jonas",
				"Mein Arm tut weh. Dein Koffer ist so schwer!",
				"আমার হাত ব্যথা করছে। তোমার স্যুটকেসটা যা ভারী!",
			],
			[
				"Rina",
				"Oh! Das sind meine Bücher. Hast du auch Fieber?",
				"ওহ! ওতে আমার বইগুলো। জ্বরও আছে নাকি?",
			],
			[
				"Jonas",
				"Nein. Aber ich darf heute nicht Trompete spielen.",
				"না। কিন্তু আজ আমার ট্রাম্পেট বাজানো মানা।",
			],
			[
				"Rina",
				"Ich bin Krankenschwester. Du musst jetzt viel schlafen und viel trinken.",
				"আমি নার্স। তোমাকে এখন অনেক ঘুমাতে হবে আর অনেক পানি খেতে হবে।",
			],
			[
				"Jonas",
				"Ja, Frau Doktor! Hier ist mein Koffer. Danke!",
				"জি, ডাক্তার সাহেবা! এই তো আমার স্যুটকেস। ধন্যবাদ!",
			],
			["Rina", "Und wo ist mein Koffer?", "আর আমার স্যুটকেস কোথায়?"],
			[
				"Jonas",
				"Oh nein! Er ist noch im Zug!",
				"হায় হায়! ওটা তো ট্রেনেই রয়ে গেছে!",
			],
		],
		questions: [
			["Jonas-এর কী হয়েছে?", ["হাত ব্যথা", "জ্বর", "দাঁত ব্যথা"], 0],
			["রিনার স্যুটকেস এত ভারী কেন?", ["ভেতরে বই", "ভেতরে ট্রাম্পেট", "ভেতরে জুতা"], 0],
			["Rina: „Du ___ jetzt viel schlafen.“", ["musst", "muss", "müssen"], 0],
		],
		end: "Jonas-এর স্যুটকেস ফিরল, রিনারটা এখন ট্রেনে চেপে একা একা Hannover যাচ্ছে!",
	},

	{
		title: "হারানো জিনিসের অফিস",
		pic: "🗂️",
		intro:
			"Hannover স্টেশনের হারানো জিনিসের অফিস। দুই দিন পর বার্লিনে রিনার চাকরির ইন্টারভিউ।",
		lines: [
			["Beamter", "Guten Tag! Was haben Sie verloren?", "শুভ দিন! কী হারিয়েছেন?"],
			[
				"Rina",
				"Ich habe meinen Koffer verloren. Er ist groß und blau.",
				"আমার স্যুটকেস হারিয়েছি। ওটা বড় আর নীল।",
			],
			["Beamter", "Was ist im Koffer?", "স্যুটকেসে কী আছে?"],
			[
				"Rina",
				"Kleider, Bücher und mein Zeugnis. Ich brauche es für meine Arbeit.",
				"জামা, বই আর আমার সনদ। চাকরির জন্য ওটা আমার লাগবে।",
			],
			["Beamter", "Was sind Sie von Beruf?", "আপনি কী কাজ করেন?"],
			[
				"Rina",
				"Ich habe in Dhaka als Krankenschwester gearbeitet. Jetzt will ich in Berlin arbeiten.",
				"ঢাকায় নার্স হিসেবে কাজ করেছি। এখন বার্লিনে কাজ করতে চাই।",
			],
			[
				"Beamter",
				"Sie haben gut Deutsch gelernt! Können Sie bitte dieses Formular ausfüllen?",
				"আপনি তো ভালো জার্মান শিখেছেন! এই ফর্মটা পূরণ করতে পারবেন?",
			],
			["Rina", "Ja, das kann ich!", "হ্যাঁ, পারব!"],
			[
				"Beamter",
				"Sehr gut. Ihr Koffer ist in Leipzig. Sie können ihn morgen abholen.",
				"খুব ভালো। আপনার স্যুটকেস লাইপৎসিগে। কাল নিয়ে আসতে পারবেন।",
			],
		],
		questions: [
			["স্যুটকেসে সবচেয়ে জরুরি জিনিস কোনটি?", ["সনদ", "জামা", "টাকা"], 0],
			["স্যুটকেসটা এখন কোথায়?", ["Leipzig-এ", "Hannover-এ", "Berlin-এ"], 0],
			[
				"Beamter: „Sie haben gut Deutsch ___!“",
				["gelernt", "lernen", "lernt"],
				0,
			],
		],
		end: "রিনা নিজেই ফর্ম পূরণ করলেন, পুরোটা জার্মানে! এক সপ্তাহ আগে এটা ভাবাই যেত না।",
	},

	{
		title: "গান গাইবে?",
		pic: "🌳",
		intro:
			"Leipzig। স্যুটকেস হাতে পেয়ে রিনা হাসছেন। Jonas-ও এসেছেন, হাতের ব্যথা কমে গেছে।",
		lines: [
			[
				"Jonas",
				"Da ist dein Koffer! Ist alles da?",
				"এই তো তোমার স্যুটকেস! সব আছে তো?",
			],
			[
				"Rina",
				"Ja! Meine Bücher, meine Kleider und mein Zeugnis!",
				"হ্যাঁ! আমার বই, জামা আর আমার সনদ!",
			],
			[
				"Jonas",
				"Super! Das Wetter ist schön. Gehen wir in den Park?",
				"দারুণ! আবহাওয়াটা সুন্দর। চলো পার্কে যাই?",
			],
			["Rina", "Gern, denn ich bin so glücklich!", "চলো, আমি আজ খুব খুশি!"],
			[
				"Jonas",
				"Was machst du gern in deiner Freizeit?",
				"অবসরে কী করতে ভালো লাগে তোমার?",
			],
			[
				"Rina",
				"Ich koche gern, und ich singe gern. Aber nur zu Hause!",
				"রান্না করতে ভালো লাগে, গান গাইতেও। তবে শুধু বাসায়!",
			],
			[
				"Jonas",
				"Du singst? Ich spiele am Sonntag in Berlin. Sing mit mir!",
				"তুমি গান গাও? রবিবার আমি বার্লিনে বাজাচ্ছি। আমার সঙ্গে গাও!",
			],
			[
				"Rina",
				"Ich? Auf Deutsch? Nein, nein, nein!",
				"আমি? জার্মান ভাষায়? না, না, না!",
			],
		],
		questions: [
			["আবহাওয়া কেমন?", ["সুন্দর", "বৃষ্টি হচ্ছে", "খুব ঠান্ডা"], 0],
			[
				"রিনার কী করতে ভালো লাগে?",
				["রান্না করতে আর গাইতে", "ফুটবল খেলতে", "সিনেমা দেখতে"],
				0,
			],
			["Rina: „Ich singe ___.“", ["gern", "möchte", "liebe"], 0],
		],
		end: 'মুখে "না" বললেন ঠিকই, কিন্তু সারা রাত রিনা গুনগুন করে গাইলেন…',
	},

	{
		title: "একটা চিঠি",
		pic: "💌",
		intro:
			"Potsdam, Berlin-এর ঠিক আগের স্টেশন। আজ সকালে রিনার ইন্টারভিউ ছিল। Jonas ফোন করেছেন।",
		lines: [
			[
				"Jonas",
				"Hallo Rina! Wie war dein Termin?",
				"হ্যালো রিনা! তোমার ইন্টারভিউ কেমন হলো?",
			],
			["Rina", "Sehr gut! Ich habe die Stelle!", "খুব ভালো! চাকরিটা আমি পেয়েছি!"],
			[
				"Jonas",
				"Herzlichen Glückwunsch! Hattest du Angst?",
				"অনেক অভিনন্দন! ভয় পেয়েছিলে?",
			],
			[
				"Rina",
				"Ja, ich hatte Angst. Aber die Leute waren sehr nett.",
				"হ্যাঁ, ভয় পেয়েছিলাম। কিন্তু মানুষগুলো খুব ভালো ছিল।",
			],
			["Jonas", "Hast du meinen Brief bekommen?", "আমার চিঠি পেয়েছ?"],
			[
				"Rina",
				"Ja. „Liebe Rina, sing bitte mit mir! Viele Grüße, Jonas.“",
				'হ্যাঁ। "প্রিয় রিনা, আমার সঙ্গে গাও না! শুভেচ্ছা, ইয়োনাস।"',
			],
			["Jonas", "Und? Was sagst du?", "তো? কী বলো?"],
			[
				"Rina",
				"Leider kann ich nicht Nein sagen. Ich komme!",
				'দুঃখের বিষয়, "না" বলতে পারছি না। আমি আসছি!',
			],
			[
				"Jonas",
				"Fantastisch! Bis Sonntag in Berlin!",
				"দারুণ! রবিবার বার্লিনে দেখা হবে!",
			],
		],
		questions: [
			[
				"রিনার ইন্টারভিউয়ের ফল কী?",
				["চাকরিটা পেয়েছেন", "আবার যেতে হবে", "চাকরিটা হয়নি"],
				0,
			],
			["Jonas রিনাকে কী পাঠিয়েছিলেন?", ["চিঠি", "ফুল", "ট্রাম্পেট"], 0],
			["Rina: „Ja, ich ___ Angst.“", ["hatte", "war", "hast"], 0],
		],
		end: "রবিবার, Berlin। মঞ্চে রিনা, পাশে Jonas-এর ট্রাম্পেট। রিনা পেরেছেন। এবার আপনার পালা: মক পরীক্ষা!",
	},
];
