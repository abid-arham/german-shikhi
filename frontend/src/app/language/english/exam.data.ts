import type { TTexts } from "../language.interface";

// English for the sounds and the mock exams. Each key is the Bangla text as it stands in the code, with {} for a value.
// tests/language.test.ts checks that none is missing.
export const examTexts: TTexts = {
	// module/exam/exam.data.ts
	"বলা ১ · নিজের পরিচয়": "Speaking 1 · Introducing yourself",
	"পরীক্ষক আপনাকে প্রশ্ন করছেন। ঠিক উত্তরটি বাছুন।":
		"The examiner is asking you questions. Choose the right answer.",
	"বলা ১ · বানান": "Speaking 1 · Spelling",
	"নামের বানান শুনুন। ঠিক নামটি বাছুন।":
		"Listen to the name being spelled. Choose the right name.",
	"লেখা ১ · ফর্ম পূরণ": "Writing 1 · Filling in a form",
	"লেখাটি পড়ুন, তারপর ফর্মের প্রতিটি ঘর লিখে পূরণ করুন।":
		"Read the text, then fill in every field of the form.",
	"বলা ১ · নম্বর": "Speaking 1 · Numbers",
	"শুনুন। ঠিক নম্বরটি বাছুন।": "Listen. Choose the right number.",
	"শুনুন। ঠিক উত্তরটি বাছুন।": "Listen. Choose the right answer.",
	"বলা ২ · উত্তর দেওয়া": "Speaking 2 · Answering",
	"কার্ডের বিষয়: Familie। প্রশ্নের ঠিক উত্তরটি বাছুন।":
		"Topic on the card: Familie. Choose the right answer to the question.",
	"বলা ২ · প্রশ্ন করা": "Speaking 2 · Asking",
	"কার্ডে একটি শব্দ আছে। সেটি দিয়ে ঠিক প্রশ্নটি বাছুন।":
		"There's a word on the card. Choose the right question with it.",
	"বলা ৩ · কিছু চাওয়া": "Speaking 3 · Asking for something",
	"কার্ডের ছবি দেখে ভদ্রভাবে চাওয়ার বাক্যটি বাছুন।":
		"Look at the picture on the card and choose the polite request.",
	"শোনা ১ · ক্যাফেতে": "Listening 1 · In a café",
	"কথোপকথনটি শুনুন। ঠিক উত্তরটি বাছুন।":
		"Listen to the conversation. Choose the right answer.",
	"পড়া ২ · বিজ্ঞাপন": "Reading 2 · Ads",
	"পরিস্থিতিটি পড়ুন। কোন বিজ্ঞাপনটি মেলে, a না b?":
		"Read the situation. Which ad fits, a or b?",
	"পড়া ৩ · নোটিশ": "Reading 3 · Notices",
	"দোকানের নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?":
		"Read the notice in the shop. Is the sentence Richtig or Falsch?",
	"শোনা ৩ · ফোনের মেসেজ": "Listening 3 · Phone messages",
	"মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।":
		"Listen to the message. Choose the right answer.",
	"পড়া ১ · ছোট নোট": "Reading 1 · Short notes",
	"নোটটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?":
		"Read the note. Is each sentence Richtig or Falsch?",
	"পড়া ১ · ইমেইল": "Reading 1 · Email",
	"ইমেইলটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?":
		"Read the email. Is each sentence Richtig or Falsch?",
	"শোনা ২ · ঘোষণা": "Listening 2 · Announcements",
	"ঘোষণাটি শুনুন। বাক্যটি Richtig না Falsch?":
		"Listen to the announcement. Is the sentence Richtig or Falsch?",
	"পড়া ৩ · সাইনবোর্ড": "Reading 3 · Signs",
	"সাইনবোর্ডটি পড়ুন। বাক্যটি Richtig না Falsch?":
		"Read the sign. Is the sentence Richtig or Falsch?",
	"শোনা ৩ · ডাক্তারের চেম্বার": "Listening 3 · At the doctor's",
	"ওষুধের দোকানের নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?":
		"Read the notice in the pharmacy. Is the sentence Richtig or Falsch?",
	"কার্ডের বিষয়: Arbeit। প্রশ্নের ঠিক উত্তরটি বাছুন।":
		"Topic on the card: Arbeit. Choose the right answer to the question.",
	"শোনা ১ · ছোট কথোপকথন": "Listening 1 · Short conversations",
	"লেখা ২ · ছোট মেসেজ": "Writing 2 · A short message",
	"আপনি কাল কোর্সে যেতে পারবেন না। শিক্ষিকাকে মেসেজ লিখছেন। প্রতিটি অংশের ঠিকটি বাছুন।":
		"You can't come to your course tomorrow. You're writing to your teacher. Choose the right line for each part.",
	"Anrede (শুরু)": "Anrede (opening)",
	"Grund (কারণ)": "Grund (reason)",
	"Bitte (অনুরোধ)": "Bitte (request)",
	"Gruß (শেষ)": "Gruß (closing)",
	"লেখা ২ · নিজে লিখুন": "Writing 2 · Write it yourself",
	"বন্ধু Anna-কে মেসেজের শুরু আর শেষটা লিখুন।":
		"Write the opening and closing of a message to your friend Anna.",
	"Anrede für Anna (প্রিয় আনা)": "Anrede für Anna (Dear Anna)",
	"Gruß am Ende (শুভেচ্ছান্তে)": "Gruß am Ende (Best wishes)",
	// module/mock/mock.data.ts
	"ফোনের মেসেজটি শুনুন। ঠিক উত্তরটি বাছুন।":
		"Listen to the phone message. Choose the right answer.",
	"নোটিশটি পড়ুন। বাক্যটি Richtig না Falsch?":
		"Read the notice. Is the sentence Richtig or Falsch?",
	"১৫টি প্রশ্ন। অংশ ১ ও ৩ দুবার শোনা যাবে, অংশ ২ একবার।":
		"15 questions. You can hear parts 1 and 3 twice, part 2 once.",
	"১৫টি প্রশ্ন: ছোট চিঠি, বিজ্ঞাপন আর নোটিশ।":
		"15 questions: short letters, ads and notices.",
	"মেসেজটি পড়ুন। প্রতিটি বাক্য Richtig না Falsch?":
		"Read the message. Is each sentence Richtig or Falsch?",
	"একটি ফর্মের ৫টি ঘর, আর প্রায় ৩০ শব্দের একটি মেসেজ।":
		"One form with 5 fields, and a message of about 30 words.",
	"লেখাটি পড়ুন, তারপর Arif-এর হয়ে ফর্মের ঘরগুলো পূরণ করুন।":
		"Read the text, then fill in the form for Arif.",
	"বান্ধবী Julia আপনাকে শনিবার রাতের খাবারে ডেকেছে। তাকে জার্মানে প্রায় ৩০ শব্দের একটি মেসেজ লিখুন। নিচের সব কটি বিষয় লিখবেন।":
		"Your friend Julia has invited you to dinner on Saturday. Write her a message of about 30 words in German. Write about all the points below.",
	"Danke für die Einladung (দাওয়াতের জন্য ধন্যবাদ)":
		"Danke für die Einladung (thank her for the invitation)",
	"Sie kommen später. Warum? (দেরিতে আসবেন, কারণ কী)":
		"Sie kommen später. Warum? (you'll be late, say why)",
	"Was bringen Sie mit? (কী নিয়ে আসবেন)":
		"Was bringen Sie mit? (what you'll bring)",
	"Anrede und Gruß (শুরুতে সম্বোধন, শেষে শুভেচ্ছা)":
		"Anrede und Gruß (an opening and a closing)",
	"শোনার অংশ": "Listening",
	"পড়ার অংশ": "Reading",
	"লেখার অংশ": "Writing",
	"বলার অংশ": "Speaking",
	"প্রতিটি কার্ডের উত্তর জোরে জোরে জার্মানে বলুন। শেষে নমুনা উত্তর দেখে নিজেই নম্বর দেবেন।":
		"Answer each card out loud in German. At the end you'll compare with a sample answer and mark yourself.",
	"নিজের পরিচয় দিন।": "Introduce yourself.",
	"বিষয়: Essen und Trinken। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।":
		"Topic: Essen und Trinken. Ask a question with the word on the card, then answer the other question.",
	"Karte: Frühstück (প্রশ্ন করুন)": "Karte: Frühstück (ask a question)",
	"„Trinken Sie gern Kaffee?“ (উত্তর দিন)":
		"„Trinken Sie gern Kaffee?“ (answer)",
	"বিষয়: Freizeit। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।":
		"Topic: Freizeit. Ask a question with the word on the card, then answer the other question.",
	"Karte: Wochenende (প্রশ্ন করুন)": "Karte: Wochenende (ask a question)",
	"„Machen Sie gern Sport?“ (উত্তর দিন)": "„Machen Sie gern Sport?“ (answer)",
	"কার্ডের জিনিসটি নিয়ে ভদ্রভাবে অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।":
		"Make a polite request about the thing on the card, then answer the other request.",
	"Karte: 🖊️ Stift (অনুরোধ করুন)": "Karte: 🖊️ Stift (make a request)",
	"„Können Sie bitte das Fenster öffnen?“ (উত্তর দিন)":
		"„Können Sie bitte das Fenster öffnen?“ (answer)",
	"আরেকটি কার্ড: অনুরোধ করুন, তারপর অন্য অনুরোধটির উত্তর দিন।":
		"Another card: make a request, then answer the other request.",
	"Karte: 💡 Licht (অনুরোধ করুন)": "Karte: 💡 Licht (make a request)",
	"„Können Sie bitte die Musik leiser machen?“ (উত্তর দিন)":
		"„Können Sie bitte die Musik leiser machen?“ (answer)",
	"লেখাটি পড়ুন, তারপর Nusrat-এর হয়ে লাইব্রেরি কার্ডের ফর্মের ঘরগুলো পূরণ করুন।":
		"Read the text, then fill in the library card form for Nusrat.",
	"আপনি অসুস্থ, তাই কাল কাজে যেতে পারবেন না। আপনার বস Herr Keller-কে জার্মানে প্রায় ৩০ শব্দের একটি মেসেজ লিখুন। নিচের সব কটি বিষয় লিখবেন।":
		"You're ill, so you can't go to work tomorrow. Write your boss, Herr Keller, a message of about 30 words in German. Write about all the points below.",
	"Warum schreiben Sie? (কেন লিখছেন)":
		"Warum schreiben Sie? (why you're writing)",
	"Wie lange bleiben Sie zu Hause? (কত দিন বাসায় থাকবেন)":
		"Wie lange bleiben Sie zu Hause? (how long you'll stay at home)",
	"Wann rufen Sie an? (কবে ফোন করবেন)": "Wann rufen Sie an? (when you'll call)",
	"বিষয়: Einkaufen। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।":
		"Topic: Einkaufen. Ask a question with the word on the card, then answer the other question.",
	"Karte: Brot (প্রশ্ন করুন)": "Karte: Brot (ask a question)",
	"„Gehen Sie gern einkaufen?“ (উত্তর দিন)":
		"„Gehen Sie gern einkaufen?“ (answer)",
	"বিষয়: Familie। কার্ডের শব্দ দিয়ে একটি প্রশ্ন করুন, তারপর অন্য প্রশ্নটির উত্তর দিন।":
		"Topic: Familie. Ask a question with the word on the card, then answer the other question.",
	"Karte: Geschwister (প্রশ্ন করুন)": "Karte: Geschwister (ask a question)",
	"„Wo wohnt Ihre Familie?“ (উত্তর দিন)": "„Wo wohnt Ihre Familie?“ (answer)",
	"Karte: 💧 Wasser (অনুরোধ করুন)": "Karte: 💧 Wasser (make a request)",
	"„Können Sie bitte die Tür schließen?“ (উত্তর দিন)":
		"„Können Sie bitte die Tür schließen?“ (answer)",
	"Karte: 📖 Buch (অনুরোধ করুন)": "Karte: 📖 Buch (make a request)",
	"„Haben Sie einen Kuli für mich?“ (উত্তর দিন)":
		"„Haben Sie einen Kuli für mich?“ (answer)",
	// module/sound/sound.data.ts
	আ: "ah",
	বে: "beh",
	ৎসে: "tseh",
	ডে: "deh",
	এ: "eh",
	এফ: "eff",
	গে: "geh",
	হা: "hah",
	ই: "ee",
	ইয়ট: "yot",
	কা: "kah",
	এল: "ell",
	এম: "emm",
	এন: "enn",
	ও: "oh",
	পে: "peh",
	কু: "koo",
	এর: "air",
	এস: "ess",
	টে: "teh",
	উ: "oo",
	ফাউ: "fow (like “fowl”)",
	ভে: "veh",
	ইক্স: "iks",
	উপসিলন: "üpsilon",
	ৎসেট: "tsett",
	"এ (মুখ বড় করে)": "eh (mouth wide)",
	"এ (ঠোঁট গোল)": "eh (lips round)",
	"ই (ঠোঁট গোল)": "ee (lips round)",
	এসৎসেট: "ess-tsett",
	'"আই"। লেখা e-i, কিন্তু পড়া হয় আই।': "Like “eye”. Written e-i, said “eye”.",
	'লম্বা "ঈ"। ei-এর উল্টো, গুলিয়ে ফেলবেন না।':
		"A long “ee”. The opposite of ei, so don't mix them up.",
	'"অয়"।': "Like “oy” in “boy”.",
	'"এ", মুখ একটু বেশি খুলে।': "Like “e” in “bed”, with your mouth a little wider.",
	'"এ" বলুন, কিন্তু ঠোঁট গোল করে, যেন "ও" বলছেন।':
		"Say “eh”, but round your lips as if saying “oh”.",
	'"ই" বলুন, কিন্তু ঠোঁট গোল করে, যেন "উ" বলছেন।':
		"Say “ee”, but round your lips as if saying “oo”.",
	"ch (a, o, u-এর পরে)": "ch (after a, o, u)",
	'"খ"-এর মতো, গলার ভেতর থেকে।':
		"Like “ch” in the Scottish “loch”, from the back of the throat.",
	"ch (e, i, ä, ö, ü-এর পরে)": "ch (after e, i, ä, ö, ü)",
	'নরম "শ" আর "হ"-এর মাঝামাঝি, জিভ ওপরে তুলে।':
		"A soft sound between “sh” and “h”, with your tongue raised.",
	'"শ"।': "Like “sh”.",
	"sp- / st- (শুরুতে)": "sp- / st- (at the start)",
	'"শ্প" আর "শ্ট"। স নয়, শ!': "“shp” and “sht”. Not s, but sh!",
	'"ৎস"।': "Like “ts” in “cats”.",
	'"ভ", ওপরের দাঁত নিচের ঠোঁটে ছুঁয়ে।':
		"Like the English “v”, top teeth touching your lower lip.",
	'বেশির ভাগ শব্দে "ফ"।': "In most words, like “f”.",
	"s (স্বরের আগে)": "s (before a vowel)",
	"ইংরেজি z-এর মতো।": "Like the English “z”.",
	'"স"।': "Like “s” in “see”.",
	'"ইয়"।': "Like “y” in “yes”.",
	"-er (শেষে)": "-er (at the end)",
	'"আ"-এর মতো। র প্রায় শোনাই যায় না।': "Like a short “ah”. You hardly hear the r.",
	"h (স্বরের পরে)": "h (after a vowel)",
	"শোনা যায় না, শুধু আগের স্বরটা লম্বা হয়।":
		"You don't hear it. It only makes the vowel before it longer.",
	"-b, -d, -g (শেষে)": "-b, -d, -g (at the end)",
	'"প", "ট", "ক" হয়ে যায়।': "They turn into “p”, “t”, “k”.",
	"-ig (শেষে)": "-ig (at the end)",
	'নরম "ইশ"।': "A soft “ish”.",
};
