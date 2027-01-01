import type { TTexts } from "../language.interface";

// English for the chats with Rina. Each key is the Bangla text as it stands in the code, with {} for a value.
// tests/language.test.ts checks that none is missing.
export const chatTexts: TTexts = {
	// module/chat/chat.data.ts
	"প্রথম আলাপ": "Getting to know each other",
	"Frankfurt বিমানবন্দর। স্যুটকেসের জন্য অপেক্ষা করছেন, পাশে দাঁড়িয়ে রিনা। এই আলাপে আপনার নাম করিম। রিনা কথা বলবেন, আপনি ঠিক উত্তরটা বেছে নেবেন।":
		"Frankfurt airport. You're waiting for your suitcase, and Rina is standing next to you. In this chat your name is Karim. Rina talks, and you pick the right answer.",
	"হ্যালো! তোমার নাম কী?": "Hello! What's your name?",
	"আমার নাম করিম।": "My name is Karim.",
	'aus মানে "থেকে"। এর পরে দেশ বা শহরের নাম বসে, মানুষের নাম নয়।':
		'aus means "from". After it comes a country or a town, not a person\'s name.',
	"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich heiße। আর du-এর সঙ্গে হয় du heißt।":
		"With ich the verb ends in e: ich heiße. With du it's du heißt.",
	"পরিচিত হয়ে খুশি হলাম, করিম! আমার নাম রিনা। তুমি কোথা থেকে এসেছ?":
		"Nice to meet you, Karim! My name is Rina. Where do you come from?",
	"আমি বাংলাদেশ থেকে এসেছি।": "I come from Bangladesh.",
	'এখানে "থেকে" কথাটা বাদ পড়েছে। দেশের নামের আগে aus লাগবে।':
		'The word for "from" is missing here. You need aus before the name of the country.',
	"বাক্যটা ঠিক, কিন্তু এটা ভাষার কথা। রিনা জানতে চেয়েছেন আপনি কোথা থেকে এসেছেন।":
		"The sentence is right, but it's about language. Rina asked where you come from.",
	"আমিও! কেমন আছ?": "Me too! How are you?",
	"ভালো, ধন্যবাদ! আর তুমি?": "Good, thanks! And you?",
	'বাংলা "আমি ভালো" থেকে এই ভুলটা হয়। জার্মানে এর মানে দাঁড়ায় "আমি (কোনো কাজে) দক্ষ"।':
		'This is a typical mistake. In German it means "I\'m good (at something)".',
	'এর মানে "শুভ রাত্রি"। ঘুমাতে যাওয়ার আগে বলে।':
		'This means "good night". You say it before going to sleep.',
	"আমিও ভালো, ধন্যবাদ! তুমি কি জার্মান বলো?":
		"I'm good too, thanks! Do you speak German?",
	"হ্যাঁ, আমি একটু একটু জার্মান বলি।": "Yes, I speak a little German.",
	"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich spreche। sprechen বসে wir আর Sie-এর সঙ্গে।":
		"With ich the verb ends in e: ich spreche. sprechen goes with wir and Sie.",
	"ভাষা বলতে পারার কথায় bin বসে না। লাগবে sprechen (কথা বলা): ich spreche।":
		"You don't use bin to say that you speak a language. You need sprechen (to speak): ich spreche.",
	"দারুণ! আরে, ওই তো আমার স্যুটকেস!": "Great! Oh, there's my suitcase!",
	"শেষ কথাটা আপনি বুঝতে পারেননি। কী বলবেন?":
		"You didn't catch the last sentence. What do you say?",
	"মাফ করো, কী বললে?": "Sorry, what did you say?",
	'এর মানে "বুঝেছি"। না বুঝলে বলতে পারেন: Ich verstehe nicht।':
		'This means "I understand". If you don\'t, you can say: Ich verstehe nicht.',
	"tschüss বললে আলাপ এখানেই শেষ হয়ে যাবে।":
		"If you say tschüss, the chat ends here.",
	"আমার স্যুটকেস এসে গেছে! আর ওটা? ওটা কি তোমার স্যুটকেস?":
		"My suitcase is here! And that one? Is that your suitcase?",
	"স্যুটকেসটা আপনার নয়। কী বলবেন?": "It isn't your suitcase. What do you say?",
	"না, এটা আমার স্যুটকেস নয়।": "No, that's not my suitcase.",
	'nein মানে "না", বসে উত্তরের শুরুতে। বাক্যের ভেতরে "নয়" বোঝাতে লাগে nicht।':
		'nein means "no" and starts the answer. For "not" inside a sentence you need nicht.',
	'এর মানে "আমি আমার স্যুটকেস নই"! "এটা" বোঝাতে লাগবে das ist।':
		'This means "I am not my suitcase"! For "that is" you need das ist.',
	"আচ্ছা! আমি এখন যাই। বিদায়, করিম!": "Okay! I'm going now. Bye, Karim!",
	"বিদায়, রিনা!": "Bye, Rina!",
	"সন্ধ্যায় দেখা হলে এটা বলে, বিদায় নিতে নয়।":
		"You say this when you meet in the evening, not when you leave.",
	"এটা বলে পরিচয়ের সময়। বিদায় নিতে বলুন Tschüss।":
		"You say this when you meet someone for the first time. To say goodbye, use Tschüss.",
	'রিনা স্যুটকেস নিয়ে চলে গেলেন। কিন্তু ওটা কি সত্যিই রিনার? জানতে শুনুন গল্পের প্রথম পর্ব, "ভুল স্যুটকেস"।':
		'Rina walks off with the suitcase. But is it really hers? Listen to the first episode of the story, "The wrong suitcase", to find out.',
	"ট্রেনে আবার দেখা": "Meeting again on the train",
	"Mainz যাওয়ার ট্রেন। পাশের সিটে তাকিয়ে দেখেন, রিনা! আপনি করিম, থাকেন Mainz-এ। এবার ঠিকানা, ফোন নম্বর আর বয়সের কথা।":
		"The train to Mainz. You look at the seat next to you, and it's Rina! You are Karim and you live in Mainz. This time you talk about addresses, phone numbers and age.",
	"করিম! হ্যালো! তুমি কোথায় যাচ্ছ?": "Karim! Hello! Where are you going?",
	"আমি মাইনৎস যাচ্ছি।": "I'm going to Mainz.",
	"এটা woher? (কোথা থেকে)-এর উত্তর। রিনা জিজ্ঞেস করেছেন wohin?, মানে কোন দিকে যাচ্ছেন।":
		"This answers woher? (where from). Rina asked wohin?, which means where to.",
	"এটা wann? (কখন)-এর উত্তর। wohin? মানে কোন দিকে।":
		"This answers wann? (when). wohin? means where to.",
	"আমিও! তুমি কি ওখানে থাকো? তোমার ঠিকানা কী?":
		"Me too! Do you live there? What's your address?",
	"হ্যাঁ, গার্টেনস্ট্রাসে বারো।": "Yes, Gartenstraße twelve.",
	"জার্মানে রাস্তার নাম আগে, বাড়ির নম্বর পরে।":
		"In German the street comes first, then the house number.",
	"এটা বয়সের কথা। Adresse মানে ঠিকানা।": "This is about age. Adresse means address.",
	"আর তোমার ফোন নম্বর কত?": "And what's your phone number?",
	"আমার নম্বর শূন্য এক সাত, তিন নয় দুই।":
		"My number is zero one seven, three nine two.",
	"bist বসে শুধু du-এর সঙ্গে। নম্বর একটা জিনিস, তাই ist।":
		"bist only goes with du. A number is a thing, so ist.",
	'kosten মানে "দাম হওয়া"। রিনা নম্বর চেয়েছেন, দাম নয়।':
		'kosten means "to cost". Rina asked for your number, not a price.',
	"ধন্যবাদ! আর তোমার বয়স কত?": "Thanks! And how old are you?",
	"আপনার বয়স ২৫। কী বলবেন?": "You are 25. What do you say?",
	"আমার বয়স পঁচিশ বছর।": "I'm twenty-five years old.",
	"এটা ৫২! জার্মানে ছোট অঙ্কটা আগে বলে: fünf-und-zwanzig, অর্থাৎ পাঁচ আর কুড়ি।":
		"That's 52! German says the small number first: fünf-und-zwanzig, so five and twenty.",
	"জার্মানে বয়স বলতে haben নয়, sein লাগে: Ich bin … Jahre alt।":
		"For age German uses sein, not haben: Ich bin … Jahre alt.",
	"আমার আটাশ। তোমার জন্মদিন কবে?": "I'm twenty-eight. When is your birthday?",
	"আমার জন্মদিন মে মাসে।": "My birthday is in May.",
	"এটা wo? (কোথায়)-এর উত্তর। wann? মানে কখন।":
		"This answers wo? (where). wann? means when.",
	"মাসের নামের আগে im বসে। am বসে দিনের আগে।":
		"im goes before months. am goes before days.",
	"দেখো! এটা আমার স্যুটকেস নয়। এখানে লেখা: ইয়োনাস ভেবার।":
		"Look! This isn't my suitcase. It says here: Jonas Weber.",
	"লোকটি কে, জানতে চান। কী বলবেন?":
		"You want to know who he is. What do you say?",
	"আরে! আর এই ইয়োনাস ভেবার কে?": "Oh! And who is Jonas Weber?",
	"wo? মানে কোথায়। মানুষটা কে জানতে চাইলে wer?":
		"wo? means where. To ask who a person is, use wer?",
	"প্রশ্ন-শব্দের ঠিক পরেই ক্রিয়া বসে: wer ist …?":
		"The verb comes right after the question word: wer ist …?",
	"জানি না তো! হোটেল ক্রোনেতে একটা রুমের ভাড়া কত?":
		"I don't know! How much is a room at Hotel Krone?",
	"ভাড়া মনে হয় ৭০ ইউরো। কী বলবেন?": "You think it's 70 euros. What do you say?",
	"মনে হয় সত্তর ইউরো।": "I think seventy euros.",
	"siebzehn মানে ১৭। শেষে zehn থাকলে ১৩ থেকে ১৯-এর একটা। ৭০ হলো siebzig।":
		"siebzehn means 17. Numbers from 13 to 19 end in zehn. 70 is siebzig.",
	"Uhr বলে ঘড়ির সময়ে। দাম বলতে Euro।":
		"Uhr is for the time. For a price, say Euro.",
	'রিনার কাছে এখন আপনার নম্বর আছে, তাই পথে পথে ফোন আসবে। Jonas Weber-কে কি হোটেলে পাওয়া যাবে? শুনুন গল্পের পর্ব "বারো নম্বর রুম"।':
		'Rina has your number now, so she\'ll call you along the way. Will she find Jonas Weber at the hotel? Listen to the episode "Room twelve".',
	"ফোনে পরিবারের গল্প": "Talking about family",
	"ফোন বাজছে। রিনা Koblenz-এ, Weber পরিবারের বাড়ি খুঁজতে খুঁজতে আপনাকে (করিমকে) ফোন করেছেন। কথা উঠল পরিবার নিয়ে।":
		"Your phone rings. Rina is in Koblenz, looking for the Weber family's house, and she calls you (Karim). You start talking about family.",
	"হ্যালো করিম! আমি রিনা বলছি। তোমার কি ভাইবোন আছে?":
		"Hello Karim! It's Rina. Do you have brothers or sisters?",
	"হ্যাঁ, আমার এক ভাই আছে।": "Yes, I have a brother.",
	"haben-এর পরে der-শব্দের ein হয়ে যায় einen: der Bruder, einen Bruder।":
		"After haben, ein becomes einen for der words: der Bruder, einen Bruder.",
	'"আমার আছে" বোঝাতে haben লাগে: ich habe। ich bin মানে "আমি হই"।':
		'For "I have" you need haben: ich habe. ich bin means "I am".',
	"তোমার ভাইয়ের নাম কী?": "What's your brother's name?",
	"আমার ভাইয়ের নাম সেলিম।": "My brother's name is Selim.",
	"meine বসে die-শব্দের আগে। der Bruder, তাই mein Bruder।":
		"meine goes before die words. It's der Bruder, so mein Bruder.",
	'dein মানে "তোমার"। নিজের ভাই হলো mein Bruder।':
		'dein means "your". Your own brother is mein Bruder.',
	"সুন্দর! আর তোমার বাবা-মা কোথায় থাকেন?": "Nice! And where do your parents live?",
	"আমার বাবা-মা ঢাকায় থাকেন।": "My parents live in Dhaka.",
	"Eltern মানে বাবা-মা দুজন, তাই ক্রিয়া হবে wohnen। wohnt বসে একজনের বেলায়।":
		"Eltern means both parents, so the verb is wohnen. wohnt is for one person.",
	"একের বেশি হলে meine লাগে: meine Eltern।":
		"For more than one you need meine: meine Eltern.",
	"আমার মা-ও ঢাকায় থাকেন। তুমি কি বিবাহিত?":
		"My mother lives in Dhaka too. Are you married?",
	"না, আমি অবিবাহিত।": "No, I'm single.",
	"ledig (অবিবাহিত) বলে দেয় আপনি কেমন, আপনার কী আছে তা নয়। তাই bin লাগবে।":
		"ledig (single) says what you are, not what you have. So you need bin.",
	'এর মানে "না, আমি বিবাহিত"। nein-এর সঙ্গে মেলে না।':
		"This means \"No, I'm married\". It doesn't fit with nein.",
	"আমিও অবিবাহিত। তবে আমার বোনের একটা বাচ্চা আছে!":
		"I'm single too. But my sister has a child!",
	"বাচ্চাটার বয়স জানতে চান। কী বলবেন?":
		"You want to know how old the child is. What do you say?",
	"বাচ্চাটার বয়স কত?": "How old is the child?",
	"বয়সের কথায় haben নয়, sein লাগে: Wie alt ist …?":
		"For age use sein, not haben: Wie alt ist …?",
	"groß মানে বড় বা লম্বা, এটা উচ্চতার প্রশ্ন। বয়স জানতে alt।":
		"groß means big or tall, so this asks about height. For age use alt.",
	"ওর বয়স দুই বছর। তুমি কি কোবলেনৎসের ভেবার পরিবারকে চেনো?":
		"The child is two years old. Do you know the Weber family in Koblenz?",
	"না, আমি পরিবারটাকে চিনি না।": "No, I don't know the family.",
	"wissen মানে কোনো তথ্য জানা। মানুষকে চেনা হলো kennen।":
		"wissen means to know a fact. To know a person is kennen.",
	"kennst বসে du-এর সঙ্গে। ich-এর সঙ্গে ক্রিয়ার শেষে e: ich kenne।":
		"kennst goes with du. With ich the verb ends in e: ich kenne.",
	"আমি এখন তাদের কাছে যাচ্ছি। ওই তো বাড়িটা!":
		"I'm visiting them now. There's the house!",
	"রিনাকে শুভকামনা জানান। কী বলবেন?": "Wish Rina good luck. What do you say?",
	"শুভকামনা, রিনা!": "Good luck, Rina!",
	'এর মানে "অভিনন্দন"। ভালো কিছু হয়ে যাওয়ার পরে বলে, আগে নয়।':
		'This means "congratulations". You say it after something good has happened, not before.',
	"এটা বলে ঘুমাতে যাওয়ার আগে।": "You say this before going to sleep.",
	'রিনা বেল বাজাচ্ছেন। দরজা খুলবেন কে? শুনুন গল্পের পর্ব "দরজায় লেখা Weber"।':
		'Rina rings the bell. Who will open the door? Listen to the episode "Weber on the door".',
	"খিদে পেয়েছে!": "I'm hungry!",
	"রিনা এখন Bonn-এ, আর পেটে ভীষণ খিদে। ক্যাফে খুঁজতে খুঁজতে আপনাকে (করিমকে) ফোন করলেন। আপনি তখন বাসায় খেতে বসেছেন।":
		"Rina is in Bonn now and terribly hungry. She's looking for a café and calls you (Karim). You're at home, just sitting down to eat.",
	"হ্যালো করিম! আমার খিদে পেয়েছে! তুমি কী খাচ্ছ?":
		"Hello Karim! I'm hungry! What are you eating?",
	"আমি মাছ-ভাত খাচ্ছি।": "I'm eating rice with fish.",
	'বাংলায় ভাত-পানি দুটোই "খাই"। জার্মানে trinken শুধু পানীয়ের জন্য, ভাতের বেলায় essen।':
		"In German trinken is only for drinks. With rice you need essen.",
	"ich-এর সঙ্গে ক্রিয়ার শেষে e বসে: ich esse।":
		"With ich the verb ends in e: ich esse.",
	"মজার! তুমি কি মাংসও খাও?": "Yummy! Do you eat meat too?",
	"না, আমি মাংস খাই না।": "No, I don't eat meat.",
	'জিনিসের নামের আগে "না" বলতে nicht নয়, kein।':
		'To say "no" or "not any" before a thing, use kein, not nicht.',
	"keinen বসে শুধু der-শব্দের আগে। das Fleisch, তাই kein।":
		"keinen only goes before der words. It's das Fleisch, so kein.",
	"আর কী পান করতে ভালো লাগে তোমার?": "And what do you like drinking?",
	"আমার দুধ-চা খেতে ভালো লাগে।": "I like drinking tea with milk.",
	"ক্রিয়া থাকে দ্বিতীয় জায়গায়, gern বসে তার পরে: ich trinke gern।":
		"The verb is in second place and gern comes after it: ich trinke gern.",
	'এর মানে দাঁড়ায় "আমি খুশিমনে দুধ-চা হই"! পান করা হলো trinken।':
		'This means "I like being tea with milk"! To drink is trinken.',
	"আমারও! আরে, ওই তো একটা ক্যাফে। স্যুপ কীভাবে অর্ডার দেব?":
		"Me too! Oh, there's a café. How do I order a soup?",
	"তুমি বলবে: আমি একটা স্যুপ চাই, প্লিজ।": "You say: I'd like a soup, please.",
	"will শুনতে রুক্ষ লাগে। ভদ্রভাবে কিছু চাইতে möchte আর bitte বলুন।":
		"will sounds rude. To ask politely, use möchte and bitte.",
	"einen বসে der-শব্দের আগে। die Suppe, তাই eine Suppe।":
		"einen goes before der words. It's die Suppe, so eine Suppe.",
	"ধন্যবাদ! স্যুপের জন্য কি আমার ছুরি লাগবে?":
		"Thanks! Do I need a knife for the soup?",
	"না, তোমার লাগবে একটা চামচ।": "No, you need a spoon.",
	"die Gabel মানে কাঁটাচামচ, তা দিয়ে স্যুপ খাওয়া যায় না! চামচ হলো der Löffel।":
		"die Gabel means fork, and you can't eat soup with that! A spoon is der Löffel.",
	"brauchen-এর পরে der-শব্দের ein হয় einen: der Löffel, einen Löffel।":
		"After brauchen, ein becomes einen for der words: der Löffel, einen Löffel.",
	"হা হা, ঠিক! জার্মানির খাবার কি ঝাল?":
		"Haha, that's right! Is the food in Germany spicy?",
	"না, ঝাল নয়।": "No, it isn't spicy.",
	"kein বসে জিনিসের নামের আগে। scharf (ঝাল) একটা গুণ, তাই nicht।":
		"kein goes before a thing. scharf (spicy) is a quality, so nicht.",
	'sehr scharf মানে "খুব ঝাল"। nein-এর সঙ্গে মেলে না।':
		'sehr scharf means "very spicy". It doesn\'t fit with nein.',
	"ইশ! আমি এখন ক্যাফেতে ঢুকি। মজা করে খাও, করিম!":
		"What a pity! I'm going into the café now. Enjoy your meal, Karim!",
	"ধন্যবাদ, তুমিও!": "Thanks, you too!",
	"এর মানে বিলটা দিন। রেস্তোরাঁয় খাওয়া শেষে ওয়েটারকে বলে।":
		'This means "the bill, please". You say it to the waiter after eating in a restaurant.',
	"Freut mich বলে পরিচয়ের সময়, gute Nacht ঘুমের আগে। Guten Appetit-এর উত্তরে বলুন Danke, gleichfalls।":
		"You say Freut mich when you meet someone, and gute Nacht before sleeping. The answer to Guten Appetit is Danke, gleichfalls.",
	'এবার রিনা নিজেই স্যুপ অর্ডার দেবেন। ক্যাফেতে অপেক্ষা করছে একটা মজার খবর: শুনুন গল্পের পর্ব "শুধু জামা আর জামা"।':
		'Now Rina will order the soup herself. Some funny news is waiting in the café: listen to the episode "Dresses and more dresses".',
	"ছোট হয়ে গেল জ্যাকেট": "The jacket is too small",
	"Köln-এ খুব ঠান্ডা। রিনা ফোন করলেন, আর আপনি (করিম) তখন Mainz-এর একটা বড় দোকানে জ্যাকেট খুঁজছেন।":
		"It's very cold in Köln. Rina calls while you (Karim) are looking for a jacket in a department store in Mainz.",
	"হ্যালো করিম! কোলনে যা ঠান্ডা! তুমি কোথায়?":
		"Hello Karim! It's so cold in Cologne! Where are you?",
	"আমি একটা বড় দোকানে আছি।": "I'm in the department store.",
	"das Kaufhaus, তাই in dem Kaufhaus, আর in dem জোড়া লেগে হয় im।":
		"It's das Kaufhaus, so in dem Kaufhaus, and in dem joins into im.",
	'aus মানে "থেকে"। "ভেতরে আছি" বোঝাতে im।':
		'aus means "from". For "inside" you need im.',
	"বেশ গরম জায়গা! ওখানে কী খুঁজছ?": "Nice and warm! What are you looking for there?",
	"আমি একটা জ্যাকেট খুঁজছি।": "I'm looking for a jacket.",
	"einen বসে der-শব্দের আগে। die Jacke, তাই eine Jacke।":
		"einen goes before der words. It's die Jacke, so eine Jacke.",
	"verkaufen মানে বিক্রি করা! খোঁজা হলো suchen।":
		"verkaufen means to sell! To look for is suchen.",
	"আমারও একটা জ্যাকেট লাগবে! কোন রংটা তোমার সুন্দর লাগে?":
		"I need a jacket too! Which colour do you like?",
	"নীল রংটা আমার সুন্দর লাগে।": "I like blue.",
	"groß মানে বড়, এটা মাপের কথা। Farbe মানে রং।":
		"groß means big, so that's about size. Farbe means colour.",
	"billig মানে সস্তা, এটা দামের কথা। Farbe মানে রং।":
		"billig means cheap, so that's about the price. Farbe means colour.",
	"আমারও! আর তোমার জ্যাকেটটার দাম কত?": "Me too! And how much is your jacket?",
	"জ্যাকেটটার দাম চল্লিশ ইউরো।": "The jacket costs forty euros.",
	"একটা জিনিস হলে kostet, একের বেশি হলে kosten।":
		"For one thing it's kostet, for more than one it's kosten.",
	"kaufen মানে কেনা, আর জ্যাকেট নিজে কিছু কেনে না! দাম হওয়া হলো kosten।":
		"kaufen means to buy, and a jacket doesn't buy anything! To cost is kosten.",
	"বেশ সস্তা তো! মাপে কি যথেষ্ট বড়?": "That's a good price! Is it big enough?",
	"না, বেশি ছোট।": "No, it's too small.",
	"die Jacke-র বদলে বলতে হয় sie। er বসে der-শব্দের বদলে।":
		"Instead of die Jacke you say sie. er replaces der words.",
	'sehr groß মানে "খুব বড়"। nein-এর সঙ্গে মেলে না।':
		'sehr groß means "very big". It doesn\'t fit with nein.',
	"দোকানদারকে জিজ্ঞেস করো! কী বলবে?": "Ask the shop assistant! What do you say?",
	"আপনি ৫০ সাইজ চান। কী বলবেন?": "You want size 50. What do you say?",
	"জ্যাকেটটা কি পঞ্চাশ সাইজেও আছে?": "Do you have the jacket in size fifty too?",
	"দোকানের অচেনা মানুষকে du নয়, Sie বলুন: Haben Sie …?":
		"Say Sie, not du, to strangers in a shop: Haben Sie …?",
	"Farbe মানে রং। সাইজ হলো Größe।": "Farbe means colour. Size is Größe.",
	"খুব ভালো! আর দাম দেবে কীভাবে?": "Very good! And how are you paying?",
	"আমি কার্ডে দাম দেব।": "I'm paying by card.",
	'nach মানে "দিকে" বা "পরে"। কী দিয়ে দাম দেবেন, তা বলতে mit।':
		'nach means "to" or "after". To say what you pay with, use mit.',
	'kosten মানে "দাম হওয়া", সেটা জিনিসের বেলায়। দাম দেওয়া হলো zahlen।':
		'kosten means "to cost", and only things do that. To pay is zahlen.',
	'আপনার জ্যাকেট হলো, কিন্তু রিনা এখনও শীতে কাঁপছেন। সামনেই একটা কাপড়ের দোকান: শুনুন গল্পের পর্ব "একজন মানুষ খুঁজছি"।':
		'You have your jacket, but Rina is still shivering. There\'s a clothes shop right in front of her: listen to the episode "Looking for a man".',
	"এত সকালে ফোন": "Such an early call",
	"শুক্রবার সকাল। রিনা Düsseldorf-এ, আজ Jonas-এর কনসার্ট। খুশিতে ঘুম ভেঙে গেছে, তাই এত সকালেই আপনাকে (করিমকে) ফোন!":
		"Friday morning. Rina is in Düsseldorf, and Jonas's concert is today. She was too excited to sleep, so she calls you (Karim) this early!",
	"শুভ সকাল, করিম! তুমি কি সব সময় এত সকালে ওঠো?":
		"Good morning, Karim! Do you always get up so early?",
	"হ্যাঁ, আমি সব সময় ছয়টায় উঠি।": "Yes, I always get up at six.",
	"aufstehen বাক্যে ভেঙে যায়: stehe দ্বিতীয় জায়গায়, auf একদম শেষে।":
		"aufstehen splits in a sentence: stehe in second place, auf right at the end.",
	"ঘড়ির সময়ের আগে um বসে। am বসে দিনের আগে।":
		"um goes before clock times. am goes before days.",
	"বাবা, এত ভোরে! আজ কী করছ?": "Oh, that's early! What are you doing today?",
	"আজ আমি কাজ করব।": "Today I'm working.",
	"ক্রিয়া সব সময় দ্বিতীয় জায়গায়। heute দিয়ে শুরু হলে তার পরেই arbeite।":
		"The verb is always in second place. If you start with heute, arbeite comes right after it.",
	"gestern মানে গতকাল। আজ হলো heute।": "gestern means yesterday. Today is heute.",
	"আর তোমার ছুটি কবে?": "And when do you have time off?",
	"সপ্তাহান্তে আমার ছুটি।": "I'm off at the weekend.",
	"দিন আর সপ্তাহান্তের আগে am বসে। im বসে মাস আর ঋতুর আগে।":
		"am goes before days and the weekend. im goes before months and seasons.",
	'এর মানে "আমি প্রতিদিন কাজ করি"। ছুটি কবে, তা বলা হলো না।':
		"This means \"I work every day\". It doesn't say when you're off.",
	"আজ কী বার? বৃহস্পতি না শুক্র?": "What day is it today? Thursday or Friday?",
	"আজ শুক্রবার।": "Today is Friday.",
	"Februar একটা মাস। রিনা জানতে চেয়েছেন কী বার।":
		"Februar is a month. Rina asked which day of the week it is.",
	'am Freitag মানে "শুক্রবারে"। আজ কী বার, তা বলতে am লাগে না।':
		'am Freitag means "on Friday". To say what day it is, you don\'t need am.',
	"দারুণ, আজই কনসার্ট! এখন কয়টা বাজে?":
		"Great, the concert is today! What time is it now?",
	"এখন সোয়া সাতটা। কী বলবেন?": "It's 7:15 now. What do you say?",
	"সোয়া সাতটা বাজে।": "It's quarter past seven.",
	"vor মানে আগে, তাই এটা পৌনে সাতটা। সোয়া হলো Viertel nach।":
		"vor means before, so this is quarter to seven. Quarter past is Viertel nach.",
	"বাংলার মতোই সোয়া আগে, ঘণ্টা পরে: Viertel nach sieben।":
		"The quarter comes first, then the hour: Viertel nach sieben.",
	"আজ সন্ধ্যায় তুমিও সঙ্গে আসবে?": "Are you coming along tonight?",
	"আপনি যেতে পারবেন না। কী বলবেন?": "You can't go. What do you say?",
	"না, দুঃখিত, আমি সঙ্গে আসছি না।": "No, unfortunately I'm not coming along.",
	"mitkommen বাক্যে ভেঙে যায়: komme দ্বিতীয় জায়গায়, mit একদম শেষে।":
		"mitkommen splits in a sentence: komme in second place, mit right at the end.",
	'এর মানে "হ্যাঁ, খুশি হয়ে আসব"। কিন্তু আপনি তো যেতে পারবেন না।':
		"This means \"Yes, I'd love to come\". But you can't go.",
	"ইশ! কাল তোমাকে ফোন করব।": "What a pity! I'll call you tomorrow.",
	"আচ্ছা, কাল কথা হবে!": "Good, talk to you tomorrow!",
	"guten Morgen মানে শুভ সকাল। কাল কথা হবে বোঝাতে bis morgen।":
		'guten Morgen means good morning. For "until tomorrow", say bis morgen.',
	"gestern মানে গতকাল, সেটা তো চলে গেছে! আগামীকাল হলো morgen।":
		"gestern means yesterday, and that's over! Tomorrow is morgen.",
	'রিনা সময়মতো পৌঁছাতে পারবেন তো? ঘড়ি নিয়ে একটা মজার ভুল অপেক্ষা করছে: শুনুন গল্পের পর্ব "halb acht মানে কয়টা?"।':
		'Will Rina get there in time? A funny mistake with the clock is waiting: listen to the episode "What time is halb acht?".',
	"চাবিটা কোথায়?": "Where is the key?",
	"Dortmund। Max-এর বাসার পথে রিনা আপনাকে (করিমকে) ফোন করেছেন। আপনি নিজের বাসায়, আর চাবিটা কিছুতেই খুঁজে পাচ্ছেন না!":
		"Dortmund. Rina is on her way to Max's place and calls you (Karim). You're at home, and you can't find your key anywhere!",
	"হ্যালো করিম! তুমি কি বাসায়?": "Hello Karim! Are you at home?",
	"হ্যাঁ, আমি রান্নাঘরে।": "Yes, I'm in the kitchen.",
	"কোথায় আছেন বলতে গেলে die হয়ে যায় der: die Küche, in der Küche।":
		"When you say where you are, die becomes der: die Küche, in der Küche.",
	"im হলো in dem, বসে der আর das-শব্দে। die Küche, তাই in der Küche।":
		"im is in dem, and it goes with der and das words. It's die Küche, so in der Küche.",
	"তোমার বাসাটা কেমন? বড় না ছোট?": "What's your flat like? Big or small?",
	"ছোট, তবে খুব আলোকিত।": "It's small, but very bright.",
	"die Wohnung-এর বদলে বলতে হয় sie। er বসে der-শব্দের বদলে।":
		"Instead of die Wohnung you say sie. er replaces der words.",
	"কোনো কিছু কেমন, তা বলতে ist লাগে, hat নয়।":
		"To say what something is like, you need ist, not hat.",
	"ওতে কয়টা ঘর?": "How many rooms does it have?",
	"দুইটা ঘর।": "It has two rooms.",
	"বাসায় কী কী আছে বলতে haben লাগে: sie hat।":
		"To say what a flat has, you need haben: sie hat.",
	"Zimmer-এর বহুবচনও Zimmer: ein Zimmer, zwei Zimmer।":
		"The plural of Zimmer is also Zimmer: ein Zimmer, zwei Zimmer.",
	"সুন্দর! ভাড়া কি বেশি?": "Nice! Is the rent high?",
	"হ্যাঁ, মাসে ছয়শ ইউরো দিই।": "Yes, I pay six hundred euros a month.",
	'"মাসে" বলতে im Monat। am বসে দিনের আগে।':
		'"A month" is im Monat. am goes before days.',
	"billig মানে সস্তা। ja-র সঙ্গে মেলে না, কারণ রিনা জিজ্ঞেস করেছেন teuer (দামি) কি না।":
		"billig means cheap. It doesn't fit with ja, because Rina asked if it's teuer (expensive).",
	"বাপ রে! আর এখন কী করছ?": "Oh dear! And what are you doing right now?",
	"আমার চাবি খুঁজছি।": "I'm looking for my key.",
	"suchen-এর পরে der-শব্দের mein হয় meinen: der Schlüssel, meinen Schlüssel।":
		"After suchen, mein becomes meinen for der words: der Schlüssel, meinen Schlüssel.",
	"putzen মানে পরিষ্কার করা! খোঁজা হলো suchen।":
		"putzen means to clean! To look for is suchen.",
	"ওটা কি টেবিলের ওপর?": "Is it on the table, maybe?",
	"না, ওটা সোফার নিচে!": "No, it's under the sofa!",
	"কোথায় আছে বলতে গেলে das হয়ে যায় dem: unter dem Sofa।":
		"When you say where something is, das becomes dem: unter dem Sofa.",
	'বাংলায় "সোফার নিচে", জার্মানে "নিচে" আগে আসে: unter dem Sofa।':
		'As in English, "under" comes first: unter dem Sofa.',
	"হা হা, দারুণ! এই তো, মাক্স এখানেই থাকে।":
		"Haha, very good! So, this is where Max lives.",
	"রিনাকে বলুন পরে আপনাকে ফোন করতে।": "Ask Rina to call you later.",
	"আচ্ছা! পরে আমাকে ফোন কোরো!": "Good! Call me later!",
	"anrufen ভেঙে যায়: ruf সামনে, an একদম শেষে।":
		"anrufen splits: ruf at the front, an right at the end.",
	"gestern মানে গতকাল! পরে হলো später।":
		"gestern means yesterday! Later is später.",
	'চাবি পাওয়া গেল সোফার নিচে। আর রিনার স্যুটকেস? শুনুন গল্পের পর্ব "টেবিলের নিচে"।':
		'Your key was under the sofa. And Rina\'s suitcase? Listen to the episode "Under the table".',
	"ম্যাপ হাতে করিম": "Karim reads the map",
	"রিনা Bremen স্টেশনে নেমেছেন, কিন্তু পথ চেনেন না। আপনি (করিম) বাসায় বসে ম্যাপ দেখে তাঁকে পথ বলে দিচ্ছেন।":
		"Rina has arrived at Bremen station, but she doesn't know the way. You (Karim) are at home with a map, giving her directions.",
	"হ্যালো করিম! আমি ব্রেমেনে। বাজারের চত্বরে কীভাবে যাব?":
		"Hello Karim! I'm in Bremen. How do I get to the market square?",
	"সোজা যাও, তারপর বাঁয়ে।": "Go straight on and then left.",
	"বন্ধুকে বললে ক্রিয়ার ছোট রূপ: Geh! অচেনা কাউকে: Gehen Sie!":
		"With a friend, use the short form of the verb: Geh! With a stranger: Gehen Sie!",
	"বাঁয়ে হলো nach links। zu বসে কোনো জায়গা বা মানুষের বেলায়।":
		"To the left is nach links. zu is for a place or a person.",
	"জায়গাটা কি দূরে?": "Is it far?",
	"না, হেঁটে দশ মিনিট।": "No, ten minutes on foot.",
	"বাস বা ট্রেনে mit লাগে, কিন্তু হেঁটে যাওয়াটা আলাদা: zu Fuß।":
		"With a bus or train you need mit, but going on foot is different: zu Fuß.",
	'sehr weit মানে "খুব দূরে"। nein-এর সঙ্গে মেলে না।':
		'sehr weit means "very far". It doesn\'t fit with nein.',
	"কিন্তু স্যুটকেসটা যা ভারী!": "But the suitcase is so heavy!",
	"রিনাকে বাসে যেতে বলুন।": "Tell Rina to take the bus.",
	"তাহলে বাসে যাও!": "Then go by bus!",
	"mit-এর পরে der হয়ে যায় dem: der Bus, mit dem Bus।":
		"After mit, der becomes dem: der Bus, mit dem Bus.",
	"fliegen মানে ওড়া, বাস তো ওড়ে না! বাসে যাওয়া হলো fahren।":
		"fliegen means to fly, and a bus doesn't fly! Going by bus is fahren.",
	"ভালো বুদ্ধি! টিকিট কোথায় কিনব?": "Good idea! Where do I buy a ticket?",
	"মেশিনে, ঢোকার দরজার পাশে।": "At the machine, next to the entrance.",
	"এটা wann? (কখন)-এর উত্তর। রিনা জিজ্ঞেস করেছেন wo?, মানে কোথায়।":
		"This answers wann? (when). Rina asked wo?, which means where.",
	"কোথায় আছে বলতে গেলে der হয়ে যায় dem: der Eingang, neben dem Eingang।":
		"When you say where something is, der becomes dem: der Eingang, neben dem Eingang.",
	"টিকিট পেয়েছি! কোথায় নামব?": "I have a ticket! Where do I get off?",
	"বাজারের চত্বরে নামো!": "Get off at the market square!",
	"aussteigen ভেঙে যায়: steig সামনে, aus একদম শেষে।":
		"aussteigen splits: steig at the front, aus right at the end.",
	"einsteigen মানে ওঠা। নামা হলো aussteigen।":
		"einsteigen means to get on. To get off is aussteigen.",
	"কিন্তু বাস তো আসছে না! ব্যাপার কী?": "But the bus isn't coming! What's going on?",
	"বাসটা দেরি করছে।": "The bus is late.",
	'জার্মানে বাসের দেরি "থাকে", তাই haben: Der Bus hat Verspätung।':
		'In German a bus "has" a delay, so haben: Der Bus hat Verspätung.',
	"Geburtstag মানে জন্মদিন! দেরি হলো Verspätung।":
		"Geburtstag means birthday! A delay is Verspätung.",
	"আহ্, ওই তো আসছে! আর তুমি ছুটিতে কোথায় যাচ্ছ?":
		"Ah, here it comes! And where are you going on holiday?",
	"আমি বিমানে বাংলাদেশ যাচ্ছি।": "I'm flying to Bangladesh.",
	"দেশ আর শহরের নামের আগে nach বসে। zu বসে জায়গা বা মানুষের বেলায়।":
		"nach goes before countries and towns. zu is for a place or a person.",
	"zu Fuß মানে হেঁটে। বাংলাদেশ পর্যন্ত হেঁটে যেতে অনেক দিন লাগবে!":
		"zu Fuß means on foot. Walking to Bangladesh would take a very long time!",
	'রিনা বাসে উঠে পড়লেন। চত্বরে নামতেই আবার ফোন বাজবে, তবে এবার করিমের নয়! শুনুন গল্পের পর্ব "চার নম্বর প্ল্যাটফর্ম"।':
		'Rina gets on the bus. At the square her phone will ring again, but this time it isn\'t Karim! Listen to the episode "Platform four".',
	"নার্স রিনার পরামর্শ": "Advice from nurse Rina",
	"রিনা ট্রেনে, Hamburg-এর হাসপাতালে ছুটছেন। পথে আপনাকে (করিমকে) ফোন করে শুনলেন, আপনার গলা বসে গেছে। নার্স তো, প্রশ্ন করবেনই!":
		"Rina is on the train, rushing to the hospital in Hamburg. She calls you (Karim) and hears that you've lost your voice. She's a nurse, so of course she asks questions!",
	"হ্যালো করিম! কী হয়েছে? তুমি কি অসুস্থ?":
		"Hello Karim! What's wrong? Are you ill?",
	"হ্যাঁ, আমার গলা ব্যথা করছে।": "Yes, my throat hurts.",
	"একটা জিনিস ব্যথা করলে tut weh, একের বেশি হলে tun weh।":
		"If one thing hurts it's tut weh, if more than one it's tun weh.",
	"der Hals, তাই mein Hals। meine বসে die-শব্দের আগে।":
		"It's der Hals, so mein Hals. meine goes before die words.",
	"হায় হায়! জ্বরও আছে নাকি?": "Oh no! Do you have a fever too?",
	"হ্যাঁ, জ্বর আর কাশি আছে।": "Yes, I have a fever and a cough.",
	'এর মানে "আমি জ্বর আর কাশি"! অসুখ থাকলে haben: ich habe Fieber।':
		'This means "I am fever and cough"! For an illness use haben: ich habe Fieber.',
	"gesund মানে সুস্থ। জ্বরের কথায় ja বলে আবার সুস্থ বললে মেলে না।":
		"gesund means healthy. Saying ja to a fever and then healthy doesn't fit.",
	"ডাক্তারের অ্যাপয়েন্টমেন্ট আছে?": "Do you have an appointment with the doctor?",
	"হ্যাঁ, দশটায় ডাক্তারের কাছে যেতে হবে।": "Yes, I have to be at the doctor's at ten.",
	"musst বসে du-এর সঙ্গে। ich আর er / sie-এর সঙ্গে শুধু muss।":
		"musst goes with du. With ich and er / sie it's just muss.",
	"nach বসে শহর আর দেশের আগে। মানুষের কাছে যেতে zu: zu dem Arzt, অর্থাৎ zum Arzt।":
		"nach goes before towns and countries. To go to a person, use zu: zu dem Arzt, so zum Arzt.",
	"ভালো! আর যথেষ্ট পানি-টানি খাচ্ছ তো?": "Good! And are you drinking enough?",
	"হ্যাঁ, অনেক পানি খাচ্ছি।": "Yes, I'm drinking a lot of water.",
	"viele বসে যা গোনা যায় তার আগে। পানি গোনা যায় না, তাই viel।":
		"viele goes before things you can count. You can't count water, so viel.",
	"রিনা জিজ্ঞেস করেছেন পান করার কথা (trinken), খাওয়ার কথা নয়।":
		"Rina asked about drinking (trinken), not eating.",
	"খুব ভালো! ট্যাবলেটও খাচ্ছ?": "Very good! Are you taking tablets too?",
	"হ্যাঁ, দিনে দুইটা ট্যাবলেট খাই।": "Yes, I take two tablets a day.",
	'বাংলায় ওষুধ "খাই", কিন্তু জার্মানে ওষুধ "নেয়": nehmen।':
		"As in English, you don't eat tablets, you take them: nehmen.",
	"দুইটা হলে বহুবচন লাগে: eine Tablette, zwei Tabletten।":
		"Two of them need the plural: eine Tablette, zwei Tabletten.",
	"ভালো। আজ কি কাজে যাচ্ছ?": "Good. Are you working today?",
	"না, আমাকে বিছানায় থাকতে হবে।": "No, I have to stay in bed.",
	"muss থাকলে আসল কাজটা একদম শেষে যায়: … im Bett bleiben।":
		"With muss, the main verb goes right to the end: … im Bett bleiben.",
	'nicht müssen মানে "না করলেও চলবে"। তাহলে তো বিছানায় থাকার দরকারই নেই!':
		"nicht müssen means \"don't have to\". Then you wouldn't need to stay in bed at all!",
	"ঠিক! আমি এখনই হাসপাতালে পৌঁছাব। তাড়াতাড়ি সুস্থ হয়ে ওঠো, করিম!":
		"Right! I'll be at the hospital in a moment. Get well soon, Karim!",
	"অনেক ধন্যবাদ, রিনা!": "Thank you very much, Rina!",
	"এটা বলে অসুস্থ মানুষকে। রিনা তো সুস্থ, তাঁকে ধন্যবাদ দিন।":
		"You say this to someone who is ill. Rina is well, so thank her.",
	'এর মানে "অভিনন্দন"। এখানে ধন্যবাদ দিতে হবে।':
		'This means "congratulations". Here you need to say thank you.',
	'আপনি বিশ্রাম নিন। রিনা হাসপাতালের দরজায়, ভেতরে Jonas! শুনুন গল্পের পর্ব "অবশেষে দেখা"।':
		'Get some rest. Rina is at the hospital door, and Jonas is inside! Listen to the episode "Together at last".',
	"চাকরির ইন্টারভিউর মহড়া": "Practising the job interview",
	"Hannover। আর দুই দিন পর রিনার ইন্টারভিউ। আপনিও (করিম) নতুন চাকরি খুঁজছেন, তাই ফোনেই মহড়া: রিনা সাজবেন বস, আপনি উত্তর দেবেন। এবার তাই du নয়, Sie!":
		"Hannover. Rina has her interview in two days. You (Karim) are looking for a new job too, so you practise on the phone: Rina plays the boss and you answer. So this time it's Sie, not du!",
	"শুভ দিন! আজ আমি বস। আপনি কী কাজ করেন?":
		"Good day! Today I'm the boss. What's your job?",
	"আমি রাঁধুনি।": "I'm a cook.",
	"নিজের পেশা বলতে ein বসে না। শুধু: Ich bin Koch।":
		"When you say your job, you leave out ein. Just: Ich bin Koch.",
	"পেশা বলতে Ich bin Koch। অথবা als দিয়ে: Ich arbeite als Koch।":
		"To say your job, use Ich bin Koch. Or use als: Ich arbeite als Koch.",
	"বাহ্! আপনি কোথায় কাজ করেছেন?": "Interesting! Where have you worked?",
	"আমি একটা রেস্তোরাঁয় কাজ করেছি।": "I've worked in a restaurant.",
	"করে ফেলা কাজ বলতে haben-এর সঙ্গে ge- রূপটা লাগে: gearbeitet।":
		"For something you've done, haben needs the ge- form: gearbeitet.",
	"bin লাগে যাওয়া-আসায়। কাজ করার বেলায় haben: ich habe … gearbeitet।":
		"bin is for going and coming. For working use haben: ich habe … gearbeitet.",
	"আর সেখানে কী করেছেন?": "And what did you do there?",
	"আমি প্রতিদিন স্যুপ রান্না করেছি।": "I cooked soup every day.",
	"gekocht যাবে একদম শেষে: Ich habe … gekocht।":
		"gekocht goes right to the end: Ich habe … gekocht.",
	"geschlafen মানে ঘুমিয়েছি! রান্না করেছি হলো gekocht।":
		"geschlafen means slept! Cooked is gekocht.",
	"দারুণ! আর জার্মান কোথায় শিখেছেন?": "Yummy! And where did you learn German?",
	"আমি একটা কোর্স করেছি।": "I did a course.",
	"der Kurs, তাই এখানে ein হয়ে যায় einen: einen Kurs।":
		"It's der Kurs, so here ein becomes einen: einen Kurs.",
	"machen-এর অতীত রূপ gemacht, শেষে t।":
		"The past form of machen is gemacht, with a t at the end.",
	"আপনি কি শনিবারেও কাজ করতে পারবেন?": "Can you work on Saturdays too?",
	"হ্যাঁ, শনিবার আমি কাজ করতে পারব।": "Yes, I can work on Saturday.",
	"am Samstag দিয়ে শুরু হলে ক্রিয়া তার ঠিক পরে: am Samstag kann ich।":
		"If you start with am Samstag, the verb comes right after it: am Samstag kann ich.",
	"kann-এর সঙ্গে কাজটা নিজের মূল রূপে থাকে: arbeiten।":
		"With kann, the main verb keeps its basic form: arbeiten.",
	"খুব ভালো! এখানে কেন কাজ করতে চান?": "Very good! Why would you like to work here?",
	"রান্না করতে ভালো লাগে, আর আমি অনেক শিখতে চাই।":
		"I like cooking and I'd like to learn a lot.",
	"möchte-র সঙ্গে কাজটা মূল রূপে থাকে: lernen। gelernt মানে শিখে ফেলেছি।":
		"With möchte, the main verb keeps its basic form: lernen. gelernt means you've already learned it.",
	"ব্যাকরণ ঠিক, কিন্তু এভাবে বললে চাকরিটা আর হবে না! ভদ্রভাবে möchte বলুন।":
		"The grammar is right, but you won't get the job like that! Say it politely with möchte.",
	"চমৎকার! আপনার আর কোনো প্রশ্ন আছে?": "Great! Do you have any more questions?",
	"কাজ কখন শুরু হয়, জানতে চান। কী বলবেন?":
		"You want to know when the work starts. What do you say?",
	"হ্যাঁ। কাজ কখন শুরু হয়?": "Yes. When does the work start?",
	"anfangen বাক্যে ভেঙে যায়: fängt সামনে, an একদম শেষে।":
		"anfangen splits in a sentence: fängt at the front, an right at the end.",
	"aufhören মানে শেষ হওয়া। শুরু হওয়া হলো anfangen।":
		"aufhören means to stop. To start is anfangen.",
	'মহড়ায় আপনি পাস! কিন্তু রিনার সনদটা এখনও হারানো স্যুটকেসে। শুনুন গল্পের পর্ব "হারানো জিনিসের অফিস"।':
		'You passed the practice interview! But Rina\'s certificate is still in the lost suitcase. Listen to the episode "The lost property office".',
	"রোদ আর বৃষ্টি": "Sun and rain",
	"Leipzig-এ রোদ, Mainz-এ বৃষ্টি। রিনা স্যুটকেস আনতে যাওয়ার পথে আপনাকে (করিমকে) ফোন করেছেন। আজ কথা আবহাওয়া আর শখ নিয়ে।":
		"Sun in Leipzig, rain in Mainz. Rina calls you (Karim) on her way to pick up the suitcase. Today you talk about the weather and hobbies.",
	"হ্যালো করিম! এখানে রোদ। মাইনৎসে আবহাওয়া কেমন?":
		"Hello Karim! It's sunny here. What's the weather like in Mainz?",
	"ঠান্ডা আর বৃষ্টি-বৃষ্টি।": "It's cold and rainy.",
	"আবহাওয়ার বাক্যে সামনে একটা es লাগে: Es ist kalt।":
		"A weather sentence needs an es in front: Es ist kalt.",
	'এর মানে "আমি ঠান্ডা আর বৃষ্টিমুখর"! আবহাওয়ার কথায় es ist।':
		'This means "I am cold and rainy"! For the weather, use es ist.',
	"আহা! বাসায় কী করতে ভালো লাগে তোমার?":
		"Oh, what a pity! What do you like doing at home?",
	"আমার গান শুনতে ভালো লাগে।": "I like listening to music.",
	"ক্রিয়া দ্বিতীয় জায়গায়, gern তার পরে: ich höre gern।":
		"The verb is in second place and gern comes after it: ich höre gern.",
	'gut মানে "ভালোভাবে"। কিছু করতে ভালো লাগে বোঝাতে gern।':
		'gut means "well". To say you like doing something, use gern.',
	"আমারও! তুমি কি ফুটবলও খেলো?": "Me too! Do you play football too?",
	"হ্যাঁ, তবে ভালো পারি না।": "Yes, but not well.",
	'denn মানে "কারণ"। এখানে "কিন্তু" লাগবে: aber।':
		'denn means "because". Here you need "but": aber.',
	'oder মানে "অথবা"। এখানে "কিন্তু" লাগবে: aber।':
		'oder means "or". Here you need "but": aber.',
	"হা হা! আজ খেলছ না কেন?": "Haha! Why aren't you playing today?",
	"আমি বাসায় থাকছি, কারণ বৃষ্টি হচ্ছে।": "I'm staying at home because it's raining.",
	"denn-এর পরে বাক্যের ক্রম বদলায় না: denn es regnet।":
		"After denn the word order doesn't change: denn es regnet.",
	'aber মানে "কিন্তু"। কারণ বলতে denn।':
		'aber means "but". To give a reason, use denn.',
	"বুঝতে পারছি! আমার সাঁতার কাটতে ভালো লাগে। আর তোমার?":
		"I understand! I like swimming. And you?",
	"আমার সাঁতার কাটতে ভালো লাগে না।": "I don't like swimming.",
	"kein বসে শুধু জিনিসের নামের আগে। এখানে nicht gern।":
		"kein only goes before things. Here it's nicht gern.",
	"nicht আগে, gern পরে: nicht gern।":
		"nicht comes first, then gern: nicht gern.",
	"সমস্যা নেই! সপ্তাহান্তে কী করছ?": "No problem! What are you doing at the weekend?",
	"সেলিমের সঙ্গে সিনেমায় যাচ্ছি।": "I'm going to the cinema with Selim.",
	'"সিনেমায় যাওয়া" হলো ins Kino (in das)। im Kino মানে "সিনেমা হলের ভেতরে আছি"।':
		'"Going to the cinema" is ins Kino (in das). im Kino means "I\'m inside the cinema".',
	'কারও সঙ্গে যাওয়া হলো mit। nach Selim মানে "সেলিমের পরে"।':
		'Going with someone is mit. nach Selim means "after Selim".',
	"মজা কোরো! আমি এখন আমার স্যুটকেসটা আনতে যাচ্ছি!":
		"Have fun! I'm going to pick up my suitcase now!",
	"শুনে খুশি হয়েছেন, সেটা বলুন।": "You're happy to hear that. Say so.",
	"অবশেষে! শুনে খুশি হলাম!": "At last! I'm happy to hear that!",
	'schade মানে "আফসোস"। এটা তো খুশির খবর!':
		'schade means "what a pity". But this is good news!',
	'এর মানে "আমি দুঃখিত"। খুশির খবরে বলুন Das freut mich।':
		'This means "I\'m sorry". For good news, say Das freut mich.',
	'স্যুটকেস কি এবার সত্যিই হাতে আসবে? আর Jonas কী চাইবেন রিনার কাছে? শুনুন গল্পের পর্ব "গান গাইবে?"।':
		'Will she really get the suitcase this time? And what will Jonas ask Rina for? Listen to the episode "Will you sing?".',
	"মায়ের কাছে চিঠি": "A letter to Mum",
	"Potsdam। কাল রিনার ইন্টারভিউ। মন শান্ত করতে মায়ের কাছে চিঠি লিখতে বসেছেন, আর ফোনে আপনি (করিম)।":
		"Potsdam. Rina's interview is tomorrow. To calm down she's writing a letter to her mum, with you (Karim) on the phone.",
	"হ্যালো করিম! গতকাল কোথায় ছিলে?": "Hello Karim! Where were you yesterday?",
	"গতকাল আমি সরকারি অফিসে ছিলাম।": "I was at the public office yesterday.",
	"gestern মানে গতকাল, তাই বলতে হবে ছিলাম: ich war।":
		'gestern means yesterday, so you need "was": ich war.',
	'hatte মানে "আমার কাছে ছিল"। কোথাও ছিলাম হলো war।':
		'hatte means "had". "Was" somewhere is war.',
	"আচ্ছা! ওখানে কী করলে?": "Oh! And what did you do there?",
	"একটা ফর্ম পূরণ করেছি।": "I filled in a form.",
	"ausfüllen দুই টুকরার ক্রিয়া, তাই ge বসে মাঝখানে: aus-ge-füllt।":
		"ausfüllen is a verb in two parts, so ge goes in the middle: aus-ge-füllt.",
	"einen বসে der-শব্দের আগে। das Formular, তাই ein Formular।":
		"einen goes before der words. It's das Formular, so ein Formular.",
	"সব ঠিকঠাক ছিল তো?": "And was everything all right?",
	"না, দুঃখের বিষয়, আমার সঙ্গে পরিচয়পত্র ছিল না।":
		"No, unfortunately I didn't have my identity card.",
	'জিনিসের নামের আগে "না" বলতে kein। der Ausweis, তাই keinen Ausweis।':
		'To say "not" before a thing, use kein. It\'s der Ausweis, so keinen Ausweis.',
	'"আমার কাছে ছিল" হলো ich hatte। ich war মানে "আমি ছিলাম"।':
		'"I had" is ich hatte. ich war means "I was".',
	"এই যা! আমি একটা চিঠি লিখছি। ডাকটিকিট কোথায় পাব?":
		"Oh dear! I'm writing a letter. Where can I get stamps?",
	"ডাকঘরে, কাউন্টারে।": "At the post office, at the counter.",
	"die Polizei মানে পুলিশ! ডাকঘর হলো die Post।":
		"die Polizei means the police! The post office is die Post.",
	"bei-এর পরে die হয়ে যায় der: bei der Post।":
		"After bei, die becomes der: bei der Post.",
	"ধন্যবাদ! চিঠিটা আমার মায়ের জন্য। শুরু করব কীভাবে?":
		"Thanks! The letter is for my mother. How do I start?",
	"লেখো: প্রিয় মা!": "Write: Dear Mum!",
	"Lieber লেখে পুরুষকে, Liebe লেখে নারীকে: Liebe Mama।":
		"You write Lieber to a man and Liebe to a woman: Liebe Mama.",
	"এটা অফিসের চিঠির শুরু। মাকে লিখতে Liebe।":
		"That's how a letter to an office starts. To your mum, write Liebe.",
	"সুন্দর! আর শেষে কী লিখব?": "Nice! And what do I write at the end?",
	"অনেক শুভেচ্ছা! তোমার রিনা।": "Best wishes! Your Rina.",
	"নিজের নামের আগে পুরুষ লেখে Dein, নারী লেখে Deine।":
		"Before his own name a man writes Dein, a woman writes Deine.",
	"এটা অফিসের চিঠির শেষ। মায়ের কাছে এভাবে লিখলে অদ্ভুত শোনাবে!":
		"That's how a letter to an office ends. To your mum it would sound strange!",
	"একদম ঠিক! কাল আমার ইন্টারভিউ। ভয় লাগছে!":
		"Perfect! My appointment is tomorrow. I'm scared!",
	"রিনাকে সাহস দিন। কী বলবেন?": "Encourage Rina. What do you say?",
	"ভয় নেই! তুমি পারবে!": "Don't be scared! You can do it!",
	"die Angst, তাই keine Angst।": "It's die Angst, so keine Angst.",
	"du-এর সঙ্গে ক্রিয়ার শেষে st: du schaffst।":
		"With du the verb ends in st: du schaffst.",
	'১২টি শহরে ১২টি আলাপ শেষ! রিনার সঙ্গে জার্মানে এতটা পথ কথা বলে এলেন। ইন্টারভিউ কেমন হলো? শুনুন গল্পের শেষ পর্ব "একটা চিঠি"।':
		'12 chats in 12 towns, all done! You\'ve talked with Rina in German all this way. How did the interview go? Listen to the last episode of the story, "A letter".',
};
