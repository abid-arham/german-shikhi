import type { TTexts } from "../language.interface";

// English for the pages themselves: buttons, headings and notes. Each key is the Bangla text as it stands in the code, with {} for a value.
// tests/language.test.ts checks that none is missing.
export const pageTexts: TTexts = {
	// app.ts
	যাত্রা: "Journey",
	অনুশীলন: "Practice",
	শব্দ: "Words",
	প্ল্যান: "Plan",
	// components/answerInput.ts
	"মিলিয়ে দেখুন": "Check",
	// components/german.ts
	শুনুন: "Listen",
	"ধীরে শুনুন": "Listen slowly",
	// components/progress.ts
	তারা: "Stars",
	"🔥 {} দিন": "🔥 {} days",
	"টানা কত দিন পড়েছেন": "Days studied in a row",
	"বের হোন": "Leave",
	// components/requestForm.ts
	"একটু অপেক্ষা করুন…": "One moment…",
	// components/shareSign.ts
	"আমি জার্মান শিখছি!": "I'm learning German!",
	"জার্মান শিখি: বাংলায় জার্মান A1": "German Shikhi: German A1, step by step",
	"{} পার! জার্মান শিখছি বাংলায়: {}": "{} done! I'm learning German here: {}",
	// components/sign.ts
	"{} পার হয়েছেন, সামনে {}": "You've passed {}, next stop {}",
	// components/talk.ts
	"বাংলা লুকান": "Hide the English",
	"সব কথার বাংলা দেখান": "Show the English for everything",
	"কথায় চাপ দিলে আবার শুনবেন, আর বাংলাও দেখবেন।":
		"Tap a line to hear it again and see it in English.",
	// module/chat/chat.page.ts
	"রিনার সঙ্গে আলাপ: {}": "Chat with Rina: {}",
	আপনি: "You",
	"ফল দেখুন": "See your result",
	"পরের কথা": "Next line",
	রিনা: "Rina",
	"কী বলবেন?": "What do you say?",
	"শুরু করুন": "Start",
	"আলাপ শেষ!": "Chat finished!",
	"{}টির মধ্যে {}টি প্রথমবারেই ঠিক": "{1} of {0} right the first time",
	// module/exam/exam.page.ts
	"ঠিক!": "Right!",
	"সঠিক উত্তর: {}": "Right answer: {}",
	"পরের প্রশ্ন": "Next question",
	// module/exercise/building.page.ts
	"হয়নি। সঠিক বাক্য:": "Not quite. The right sentence:",
	"পরের বাক্য": "Next sentence",
	"বাক্য সাজান": "Build the sentence",
	"জার্মান শব্দগুলো ঠিক ক্রমে সাজান। ভুল হলে সাজানো শব্দে চাপ দিয়ে ফেরত আনুন।":
		"Put the German words in the right order. Tap a placed word to take it back.",
	// module/exercise/choice.page.ts
	"কী শুনলেন? মানেটি বাছুন।": "What did you hear? Choose the meaning.",
	"জার্মানে কোনটি?": "Which one is it in German?",
	"শব্দ শোনানো যাচ্ছে না, তাই লেখাটি দেখানো হচ্ছে।":
		"The sound isn't playing, so here is the text.",
	"শুনে বাছুন": "Listen and choose",
	"লেভেল পরীক্ষা": "Level test",
	// module/exercise/speaking.page.ts
	"আপনার কণ্ঠ শুনুন, তারপর জার্মান কণ্ঠের সঙ্গে মেলান।":
		"Listen to yourself, then compare with the German voice.",
	"আবার রেকর্ড করুন": "Record again",
	থামান: "Stop",
	"মাইক্রোফোন পাওয়া যায়নি। রেকর্ড ছাড়াই জোরে জোরে বলুন।":
		"No microphone found. Just say it out loud without recording.",
	"রেকর্ড করুন": "Record",
	"বলে দেখুন": "Say it",
	"রেকর্ডিং আপনার ফোনেই থাকে, কোথাও পাঠানো হয় না।":
		"Recordings stay on your phone and aren't sent anywhere.",
	"দারুণ বলেছেন!": "Well said!",
	"প্রতিদিন একটু করে জোরে বলুন।": "Speak out loud a little every day.",
	// module/exercise/typing.page.ts
	"শব্দ ঠিক, কিন্তু der / die / das ভুল।":
		"The word is right, but der / die / das is wrong.",
	"হয়নি। সঠিক উত্তর:": "Not quite. The right answer:",
	"জার্মানে লিখুন": "Write it in German",
	"পরের শব্দ": "Next word",
	"লিখে দেখুন": "Write it",
	"জার্মানে লিখুন, der / die / das সহ।":
		"Write it in German, with der / die / das.",
	"জার্মানে লিখুন।": "Write it in German.",
	// module/game/article.page.ts
	"-{} থাকলে সব সময় {}": "Words ending in -{} always take {}",
	"হয়নি: {}": "Not quite: {}",
	"{}টি ঠিক": "{} right",
	"কোনটি বসবে?": "Which one fits?",
	"৬০ সেকেন্ডে আপনার সেরা": "Your best in 60 seconds",
	"কিবোর্ডে 1, 2, 3 চেপে আরও দ্রুত খেলা যায়।":
		"Press 1, 2, 3 on the keyboard to play faster.",
	"৬০ সেকেন্ড। যতগুলো পারেন।": "60 seconds. As many as you can.",
	"শেষটা দেখেই বোঝা যায়": "You can tell by the ending",
	"ঘড়ি চালু করুন": "Turn on the clock",
	"ঘড়ি ছাড়া {}টি": "{} without a clock",
	// module/game/game.data.ts
	"der, die, das দৌড়": "der, die, das race",
	"৬০ সেকেন্ডে কয়টা ঠিক?": "How many can you get in 60 seconds?",
	"সংখ্যা শুনুন": "Hear the number",
	"শুনে সংখ্যায় লিখুন": "Listen and write it in digits",
	"বর্ণ চিনুন": "Know the letters",
	"শুনে ঠিক বর্ণটি বাছুন": "Listen and choose the right letter",
	// module/game/game.result.ts
	"এবার ঘড়ি চালিয়ে দেখুন!": "Now try it with the clock on!",
	"আপনার নতুন সেরা!": "Your new best!",
	"আপনার সেরা: {}": "Your best: {}",
	"{}/{} ঠিক": "{}/{} right",
	"{}টি ঠিক!": "{} right!",
	"আবার খেলুন": "Play again",
	"আজ এটুকুই": "That's all for today",
	// module/game/letter.page.ts
	"পরের বর্ণ": "Next letter",
	"কোন বর্ণ শুনলেন?": "Which letter did you hear?",
	"শব্দ শোনানো যাচ্ছে না। বর্ণটির নাম: {}":
		"The sound isn't playing. The letter is called: {}",
	// module/game/number.page.ts
	"আগে {}, তারপর {}।": "First {}, then {}.",
	"সংখ্যাটি লিখুন": "Write the number",
	"পরের সংখ্যা": "Next number",
	"কোন সংখ্যা শুনলেন? যেমন ৪৭ বা 47 লিখুন।":
		"Which number did you hear? Write it in digits, such as 47.",
	// module/grammar/grammar.page.ts
	"{}-এ ফিরুন": "Back to {}",
	"ঠিক আছে": "Got it",
	"ব্যাকরণ: {}": "Grammar: {}",
	"ব্যাকরণ {}": "Grammar {}",
	"{}টি প্রশ্নে যাচাই করুন": "Check yourself with {} questions",
	// module/insight/insight.page.ts
	"শেখা শব্দ": "Words learned",
	"আপনার শব্দভান্ডার": "Your vocabulary",
	"{}টির মধ্যে {}টি শেখা": "{1} of {0} learned",
	"ভালো মনে আছে": "Remembered well",
	শিখছেন: "Learning",
	"ভুলে গেছেন": "Forgotten",
	"আজকের শব্দ": "Word of the day",
	ঝালাই: "Review",
	"{}টি শব্দ ভুলে যাওয়ার আগে আবার দেখে নিন।":
		"See {} words again before you forget them.",
	"ঝালাই শুরু করুন": "Start the review",
	"আজ আর কিছু বাকি নেই। পরের ঝালাই {}।": "Nothing left for today. Next review {}.",
	"শব্দ শেখার পর ভুলে যাওয়ার আগেই সেগুলো এখানে ফিরে আসবে।":
		"Words you've learned come back here before you forget them.",
	"যে শব্দগুলো ভুলে গেছেন": "Words you forgot",
	"Goethe A1 মক পরীক্ষা": "Goethe A1 mock exam",
	"{} মিনিট": "{} minutes",
	"১০০ পয়েন্টে {} পেলে পাস।{}": "You pass with {} of 100 points.{}",
	" আপনার সেরা {}।": " Your best is {}.",
	"পরীক্ষা চালিয়ে যান": "Continue the exam",
	"মক পরীক্ষা দিন": "Take a mock exam",
	"{}টি শহর শেষ করলে খুলবে। আপনি শেষ করেছেন {}টি।":
		"Opens after {} towns. You've finished {}.",
	// module/journey/journey.map.ts
	"লেভেল {} · {}": "Level {} · {}",
	পাস: "passed",
	"{}/{} শব্দ": "{}/{} words",
	"সেরা {}": "best {}",
	"শেষ স্টেশন · Goethe A1 মক পরীক্ষা": "Last stop · Goethe A1 mock exam",
	চলছে: "in progress",
	যাত্রাপথ: "Your route",
	// module/journey/journey.page.ts
	"পরীক্ষার তারিখ পেরিয়ে গেছে।": "Your exam date has passed.",
	"আজ আপনার পরীক্ষা। Viel Erfolg!": "Your exam is today. Viel Erfolg!",
	"পরীক্ষার {} দিন বাকি।": "{} days until your exam.",
	"{} সব পাঠ শেষ, এবার মক পরীক্ষা দিন।":
		"{} You've finished every lesson. Now take a mock exam.",
	"{} সব পাঠ শেষ করার সময় নেই। শেখা শব্দ ঝালাই করুন আর মক পরীক্ষা দিন।":
		"{} There isn't time to finish every lesson. Review the words you know and take a mock exam.",
	"{} দিনে {}টি পাঠ করলে সময়মতো শেষ হবে।":
		"{0} At {1} lessons a day you'll finish in time.",
	"পরীক্ষার তারিখ": "Exam date",
	"তারিখ বদলান": "Change the date",
	"পরীক্ষার তারিখ ঠিক করুন": "Set your exam date",
	"{}টি পুরোনো শব্দ ঝালাই করুন": "Review {} earlier words",
	"জার্মান শিখি": "German Shikhi",
	"আজকের যাত্রা: {}": "Today's trip: {}",
	"আপনি Berlin-এ! এবার মক পরীক্ষা।": "You're in Berlin! Time for the mock exam.",
	"কোর্সের পরিচিতি দেখুন": "About this course",
	// module/journey/journey.service.ts
	"পাঠ {}: {}": "Lesson {}: {}",
	"গল্প: {}": "Story: {}",
	// module/landing/landing.data.ts
	"“আজ কী পড়ব?”": "“What should I study today?”",
	"অ্যাপ খুললেই একটি বোতামে আজকের পাঠ। শেষ হলে পরেরটি খোলে, খুঁজতে হয় না।":
		"Open the app and one button starts today's lesson. When it's done, the next one opens. No searching.",
	"“কাল শিখেছি, আজ ভুলে গেছি।”": "“I learned it yesterday and forgot it today.”",
	"শেখা শব্দ {} দিন পর আবার সামনে আসে। ভুল হলে আগেই ফিরে আসে।":
		"Words come back after {} days. The ones you miss come back sooner.",
	"“পরীক্ষায় আসলে কী আসে?”": "“What is really in the exam?”",
	"প্রতিটি শহরে পরীক্ষার ধাঁচের প্রশ্ন থাকে: ছোট বিজ্ঞাপন, সাইনবোর্ড, ফোনের মেসেজ, ফর্ম।":
		"Every town has exam-style questions: short ads, signs, phone messages, a form.",
	"“ব্যাখ্যা তো সব ইংরেজিতে।”": "“The explanations are too hard to follow.”",
	"এখানে সব ব্যাখ্যা সহজ বাংলায়। ইংরেজি না জানলেও চলবে।":
		"Everything here is explained in plain language, in Bangla or English. Switch whenever you like.",
	"{}টি শব্দ, {}টি ছোট পাঠ": "{} words in {} short lessons",
	"ছবি, অর্থ আর উচ্চারণসহ। এক পাঠে মাত্র ৫টি শব্দ।":
		"With pictures, meanings and sound. Only 5 words in each lesson.",
	"{} পর্বের গল্প": "A story in {} episodes",
	"রিনার সঙ্গে শহরে শহরে ঘুরে শুনুন মানুষ কীভাবে কথা বলে।":
		"Travel from town to town with Rina and hear how people really talk.",
	"{}টি ব্যাকরণ পাঠ": "{} grammar lessons",
	"A1-এর ব্যাকরণ, ছক আর উদাহরণ দিয়ে বোঝানো।":
		"A1 grammar, explained with tables and examples.",
	"নিজের কণ্ঠ রেকর্ড করে মিলিয়ে নিন। রেকর্ডিং ফোনের বাইরে যায় না।":
		"Record yourself and compare. Recordings never leave your phone.",
	"উচ্চারণের গাইড আর {}টি গেম": "A pronunciation guide and {} games",
	"বর্ণ, সংখ্যা আর der, die, das-এর অনুশীলন।":
		"Practise letters, numbers and der, die, das.",
	"{}টি পুরো মক পরীক্ষা": "{} full mock exams",
	"শোনা, পড়া, লেখা, বলা। আসল পরীক্ষার মতো সময় ধরে, পাস {} নম্বরে।":
		"Listening, reading, writing, speaking. Timed like the real exam, with {} points to pass.",
	"পরীক্ষার দিন গোনা": "Exam countdown",
	"তারিখ দিন, দিনে কয়টি পাঠ করতে হবে অ্যাপ বলে দেবে।":
		"Enter your date and the app tells you how many lessons to do each day.",
	"ইন্টারনেট ছাড়াও": "Works offline too",
	"একবার খোলা শহর পরে ইন্টারনেট ছাড়াও পড়া যায়।":
		"Once you've opened a town, you can study it without internet.",
	"শব্দ শিখুন": "Learn words",
	"Frankfurt থেকে শুরু। শুনুন, মনে করুন, মিলিয়ে নিন।":
		"Start in Frankfurt. Listen, recall, check.",
	"অনুশীলন করুন": "Practise",
	"শুনে বাছুন, লিখে দেখুন, ব্যাকরণ শিখুন, বাক্য সাজান।":
		"Listen and choose, write, learn grammar, build sentences.",
	"শহরের পরীক্ষা দিন": "Take the town's test",
	"{}% ঠিক হলে পরের শহর খুলবে। না হলে আবার দেওয়া যায়।":
		"{}% right opens the next town. If not, you can take it again.",
	"Berlin-এ পৌঁছান": "Arrive in Berlin",
	"{}টি শহর পেরিয়ে পুরো মক পরীক্ষা।": "After {} towns, a full mock exam.",
	"শব্দ আর প্রশ্ন": "Words and questions",
	"হ্যান্ডবুকের বিষয়গুলো ধরে আমাদের নিজেদের লেখা। আসল পরীক্ষার প্রশ্ন নয়।":
		"Written by us, following the topics in the handbook. They aren't real exam questions.",
	কণ্ঠ: "Voices",
	"কম্পিউটারে তৈরি, কোনো শিক্ষকের রেকর্ডিং নয়।":
		"Made by computer, not recorded by a teacher.",
	"আপনার অগ্রগতি": "Your progress",
	"এই ফোনেই থাকে, কোথাও পাঠানো হয় না।":
		"Stays on this phone and isn't sent anywhere.",
	"পাসের নিশ্চয়তা দিই না। মক পরীক্ষায় বুঝবেন কতটা তৈরি।":
		"We don't promise you'll pass. The mock exam shows how ready you are.",
	"শিক্ষকের মতো আপনার বলা আর লেখা শুধরে দিই না।":
		"We don't correct your speaking and writing the way a teacher does.",
	"সার্টিফিকেট দিই না। সেটি পরীক্ষা দিয়ে নিতে হয়।":
		"We don't give certificates. You get one by taking the exam.",
	"আমরা Goethe-Institut-এর অংশ নই।": "We aren't part of the Goethe-Institut.",
	"কোর্সটি কার জন্য?": "Who is this course for?",
	"যাঁরা বাংলা জানেন, জার্মান একেবারে শূন্য থেকে শিখতে চান বা Goethe A1 পরীক্ষা দেবেন।":
		"Anyone who knows Bangla or English and wants to learn German from zero or take the Goethe A1 exam.",
	"কিছু ইনস্টল করতে হবে?": "Do I have to install anything?",
	"না, ব্রাউজারেই চলে। চাইলে ফোনের হোম স্ক্রিনে রাখতে পারেন।":
		"No, it runs in your browser. You can add it to your phone's home screen if you like.",
	// module/landing/landing.page.ts
	"প্রথম ৫টি শব্দ শিখুন": "Learn your first 5 words",
	"পড়া চালিয়ে যান": "Keep studying",
	"{} ইনস্টল বা অ্যাকাউন্ট লাগে না।": "{} Nothing to install, no account needed.",
	"শূন্য থেকে জার্মান A1, পুরোটাই বাংলায়": "German A1 from zero, explained simply",
	"প্রতিটি লেভেল জার্মানির একটি শহর। শব্দ, উচ্চারণ, বাক্য আর পরীক্ষার অনুশীলন শেষ করে পরের শহরে যান। শেষ স্টেশন Berlin, সেখানে পুরো মক পরীক্ষা।":
		"Every level is a German town. Learn its words, sounds and sentences, practise for the exam, then move on to the next one. The last stop is Berlin, with a full mock exam.",
	"চাপ দিয়ে শুনুন": "Tap to listen",
	"জার্মানে প্রতিটি জিনিসের আগে der, die বা das বসে। এখানে der নীল, die লাল আর das সবুজ, যেন চোখে দেখেই মনে থাকে।":
		"In German, every noun has der, die or das in front. Here der is blue, die is red and das is green, so your eyes help you remember.",
	"হয়নি। সবুজটি ঠিক।": "Not quite. The green one is right.",
	"প্রশ্ন ছিল: আপনি কোথা থেকে এসেছেন? উত্তর: আমি বাংলাদেশ থেকে এসেছি।":
		"The question was: Where do you come from? The answer: I come from Bangladesh.",
	"কোর্সের একটি প্রশ্ন": "A question from the course",
	"এখনই চেষ্টা করুন": "Try it now",
	"কোর্সে যা আছে": "What's in the course",
	"যেভাবে এগোবেন": "How it works",
	"সাবস্ক্রাইব করুন": "Subscribe",
	"একটি সাবস্ক্রিপশন, পুরো কোর্স": "One subscription, the whole course",
	"পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে, কার্ড বা ফোন নম্বর কিছুই লাগে না।":
		"Payment isn't open yet. Until it is, the whole course is free. No card or phone number needed.",
	"প্ল্যানের বিস্তারিত": "More about the plan",
	"কোন তথ্য কোথা থেকে": "Where our information comes from",
	"পরীক্ষার কাঠামো": "Exam structure",
	"Goethe-Institut-এর প্রকাশিত ": "Follows the Goethe-Institut's published ",
	"A1 পরীক্ষার হ্যান্ডবুক": "A1 exam handbook",
	" ধরে সাজানো।": ".",
	"যা আমরা করি না": "What we don't do",
	"সাধারণ প্রশ্ন": "Common questions",
	"কোর্সে কী আছে": "What's inside",
	"কীভাবে চলে": "How it works",
	খরচ: "Price",
	প্রশ্ন: "question",
	"একা জার্মান শেখা যেখানে আটকে যায়": "Where learning German alone gets hard",
	"Frankfurt থেকে Berlin। শুরু হোক ৫টি শব্দ দিয়ে।":
		"From Frankfurt to Berlin. It starts with 5 words.",
	// module/lesson/lesson.page.ts
	"এই পাঠের শব্দ": "Words in this lesson",
	"এই ঝালাইয়ের শব্দ": "Words in this review",
	"পাঠ শেষ!": "Lesson finished!",
	"ঝালাই শেষ!": "Review finished!",
	"আরও {}টি শব্দ আপনার।": "{} more words are yours.",
	"শব্দগুলো আবার মনে পড়ল।": "You remembered the words again.",
	"পরেরটি: {}": "Next: {}",
	"নতুন শব্দ · {}": "New word · {}",
	"উত্তর দেখুন": "Show the answer",
	"মনে ছিল না": "I didn't know it",
	"মনে ছিল": "I knew it",
	"মনে করুন": "Recall",
	"জার্মানে কী বলে? মুখে বলুন, তারপর মিলিয়ে নিন।":
		"What is it in German? Say it out loud, then check.",
	// module/level/level.page.ts
	" (ঐচ্ছিক)": " (optional)",
	" ({}% লাগবে)": " ({}% needed)",
	পাঠ: "Lessons",
	"{}টি পাঠ শেষ": "{} lessons done",
	ব্যাকরণ: "Grammar",
	"পুরোটা পড়ুন": "Read it all",
	"পরীক্ষার কোন অংশের প্রস্তুতি": "Which part of the exam this prepares you for",
	// module/level/level.result.ts
	"{}: শেষ!": "{}: done!",
	"আরেকবার চেষ্টা করুন": "Try once more",
	"পাস করতে {}টি ঠিক লাগবে। ভুল শব্দগুলো ঝালাইয়ে আসবে।":
		"You need {} right to pass. The words you missed will come back in your reviews.",
	"আবার পরীক্ষা দিন": "Take the test again",
	"পরে দেব": "Later",
	"{} পার!": "{} done!",
	"পরের শহর {}: {}": "Next town {}: {}",
	"সব লেভেল শেষ! Berlin-এ মক পরীক্ষা খুলে গেছে।":
		"All levels finished! The mock exam in Berlin is open.",
	"বন্ধুদের জানান": "Tell your friends",
	"{}টি লেভেল পাস, {} তারা": "{} levels passed, {} stars",
	"যাত্রাপথে ফিরুন": "Back to your route",
	// module/level/level.task.data.ts
	গল্প: "Story",
	"এবার লিখে দেখার পালা।": "Now it's time to write.",
	"এবার ব্যাকরণের পালা।": "Now it's time for grammar.",
	"এবার বাক্য সাজানোর পালা।": "Now it's time to build sentences.",
	"এবার পরীক্ষার মতো অনুশীলনের পালা।": "Now it's time for exam-style practice.",
	"পরীক্ষার মতো অনুশীলন": "Exam-style practice",
	"এবার লেভেল পরীক্ষা দিতে পারেন।": "Now you can take the level test.",
	// module/mock/mock.marking.page.ts
	পুরো: "Full",
	আংশিক: "Partly",
	হয়নি: "No",
	"নমুনা শুনুন": "Hear the sample",
	"আপনার মেসেজ": "Your message",
	নমুনা: "Sample",
	"পরের ধাপ": "Next step",
	"{}: নিজে নম্বর দিন": "{}: mark yourself",
	"সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।":
		"Time is up, so your answers have been handed in.",
	"নমুনা উত্তরের সঙ্গে মিলিয়ে সৎভাবে নম্বর দিন। হুবহু এক হতে হবে না, অর্থ আর ব্যাকরণ ঠিক থাকলেই হলো।":
		"Compare with the sample answer and mark yourself honestly. It doesn't have to match word for word, as long as the meaning and grammar are right.",
	// module/mock/mock.page.ts
	"মক পরীক্ষা {} · অংশ {}/{}": "Mock exam {} · Part {}/{}",
	"আগের অংশের সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।":
		"Time was up for the last part, so your answers have been handed in.",
	"{} মিনিট, ২৫ পয়েন্ট": "{} minutes, 25 points",
	"এখানে বিরতি নিতে পারেন। শুরু করলে ঘড়ি আর থামবে না।":
		"You can take a break here. Once you start, the clock won't stop.",
	"মোট ৪টি অংশ, ১০০ পয়েন্ট। পাস করতে {} লাগবে। শুরু করলে ঘড়ি আর থামবে না।":
		"4 parts, 100 points in total. You need {} to pass. Once you start, the clock won't stop.",
	// module/mock/mock.paper.page.ts
	"{} শব্দ (প্রায় {}টি লিখুন)": "{} words (write about {})",
	"শুনুন ({} বার)": "Listen ({} left)",
	"আর শোনা যাবে না": "No more plays left",
	"চলছে…": "Playing…",
	"জমা দিন": "Hand in",
	"{}টি উত্তর বাকি। তবু জমা দেবেন?": "{} answers missing. Hand in anyway?",
	// module/mock/mock.result.page.ts
	"আবার শুনুন": "Listen again",
	"আপনার উত্তর: {}": "Your answer: {}",
	ভুলগুলো: "Mistakes",
	"পাস!": "Passed!",
	"আরেকটু প্রস্তুতি দরকার": "A little more practice needed",
	"মক পরীক্ষার ফল": "Your mock exam result",
	"আসল পরীক্ষাতেও {} পেলেই পাস।": "{} is enough to pass the real exam too.",
	"পাস করতে {} লাগবে।": "You need {} to pass.",
	"মেসেজ আর বলার নম্বর আপনার নিজের দেওয়া, তাই আসল পরীক্ষার ফল আলাদা হতে পারে।":
		"You marked the message and the speaking part yourself, so your real result may differ.",
	"ভুলগুলো দেখুন ({})": "See your mistakes ({})",
	"মক পরীক্ষায় {}/১০০": "{}/100 in the mock exam",
	// module/plan/plan.data.ts
	"১২টি শহর, ৬৫০টি শব্দ, ১৩০টি ছোট পাঠ": "12 towns, 650 words, 130 short lessons",
	"১২ পর্বের গল্প, প্রতিটি কথা কণ্ঠে শোনা যায়":
		"A story in 12 episodes, every line spoken",
	"পুরো A1 ব্যাকরণ, সহজ বাংলায় আর ছক এঁকে":
		"All of A1 grammar, in plain language with tables",
	"উচ্চারণের গাইড আর তিনটি গেম": "A pronunciation guide and three games",
	"প্রতিটি শব্দ আর বাক্যের উচ্চারণ, ধীরে শোনার সুবিধাসহ":
		"Every word and sentence spoken, slowly if you like",
	"নিজের কণ্ঠ রেকর্ড করে মিলিয়ে দেখা": "Record your own voice and compare",
	"ভুলে যাওয়ার আগেই পুরোনো শব্দ ফিরিয়ে আনা":
		"Brings back old words before you forget them",
	"২টি পুরো মক পরীক্ষা, Goethe A1-এর মতো সময় আর নম্বরে":
		"2 full mock exams, timed and marked like Goethe A1",
	"একবার খোলা লেভেল ইন্টারনেট ছাড়াও চলে": "Levels you've opened work offline too",
	"বাংলাদেশে ক্লাসরুম A1 কোর্সের দাম দেখা গেছে ৳৮,০০০ থেকে ৳৩৯,০০০ (ডিসেম্বর ২০২৬)। এখানে ছয় মাস পড়লে খরচ প্রায় {}।":
		"Classroom A1 courses in Bangladesh were seen for ৳8,000 to ৳39,000 (December 2026). Six months here costs about {}.",
	"তবে ক্লাসে শিক্ষক আপনার বলা আর লেখা শুধরে দেন, এই অ্যাপ তা পারে না। দুটো একসঙ্গেও চালাতে পারেন।":
		"But in a class, a teacher corrects your speaking and writing. This app can't do that. You can also do both together.",
	"আপনার অগ্রগতি আর কণ্ঠের রেকর্ডিং এই ফোনেই থাকে, কোথাও পাঠানো হয় না। ব্রাউজারের ডেটা মুছলে অগ্রগতিও মুছে যাবে।":
		"Your progress and voice recordings stay on this phone and aren't sent anywhere. If you clear your browser's data, your progress is deleted too.",
	"ব্যালেন্স থেকে নিলে সাবস্ক্রিপশন মেলানোর জন্য bdapps-এর দেওয়া গ্রাহক পরিচয় সার্ভারে থাকে।":
		"If you pay from your phone balance, our server keeps the customer ID that bdapps gives us, to match your subscription.",
	"এটা শেষ করলে কি পাস নিশ্চিত?": "Will I definitely pass after this?",
	"না, কেউ সেটা নিশ্চিত করতে পারে না। কোর্সের শব্দ আর অনুশীলন Goethe A1-এর কাঠামো ধরে সাজানো, আর মক পরীক্ষায় বুঝবেন আপনি কতটা তৈরি।":
		"No, nobody can promise that. The words and practice follow the structure of Goethe A1, and the mock exam shows how ready you are.",
	"উচ্চারণগুলো কার?": "Whose voices are these?",
	"কম্পিউটারে তৈরি কণ্ঠ, কোনো শিক্ষকের রেকর্ডিং নয়।":
		"Voices made by computer, not a teacher's recordings.",
	"আমার তথ্য কোথায় থাকে?": "Where is my data kept?",
	"Goethe-Institut কি এর সঙ্গে যুক্ত?": "Is the Goethe-Institut part of this?",
	"না। এটি আলাদা একটি উদ্যোগ। পরীক্ষার কাঠামো অনুসরণ করা হয়েছে, কিন্তু সব প্রশ্ন আমাদের নিজেদের লেখা।":
		"No. This is a separate project. It follows the structure of the exam, but we wrote all the questions ourselves.",
	// module/plan/plan.page.ts
	"প্রতিদিন, {}": "a day, {}",
	"কোর্স শেষ হবে প্রায় {} দিনে।": "You'll finish the course in about {} days.",
	"{} দিন, দিনে {}": "{} days at {} a day",
	"আপনার কত খরচ হবে?": "What will it cost you?",
	"দিনে কয়টি পাঠ করবেন?": "How many lessons will you do a day?",
	"বাকি {}টি পাঠ আর শেষে মক পরীক্ষার {} দিন ধরে একটি আনুমানিক হিসাব।":
		"An estimate for the {} lessons left, plus {} days of mock exams at the end.",
	"আপনার টিকিট": "Your ticket",
	"{} পর্যন্ত": "Until {}",
	", আর {} দিন।": ", {} days left.",
	"পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে খোলা।":
		"Payment isn't open yet. Until it is, the whole course is free.",
	"নম্বর দিয়ে সাইন-আপ শিগগিরই চালু হবে। আপনার নম্বর কোথাও পাঠানো হয়নি। ততদিন পুরো কোর্স বিনা মূল্যে খোলা।":
		"Sign-up with a number opens soon. Your number wasn't sent anywhere. Until then the whole course is free.",
	"ফোনের হোম স্ক্রিনে রাখুন": "Add to your home screen",
	"প্রথম পাঠ শেষ। পরের স্টেশনে চলুন!": "First lesson done. On to the next station!",
	"এক টিকিটে Frankfurt থেকে Berlin": "One ticket from Frankfurt to Berlin",
	"ক্লাসরুম কোর্সের সঙ্গে তুলনা": "Compared with a classroom course",
	// module/platform/platform.page.ts
	"এই শহরের শেখা শব্দ": "Words learned in this town",
	"এই শহরের শব্দ": "This town's words",
	"মক পরীক্ষা": "Mock exam",
	"পরীক্ষার অংশ": "Parts of the exam",
	উত্তরপত্র: "Answer sheet",
	"প্রশ্ন {}, {}": "Question {}, {}",
	"উত্তর দেওয়া হয়েছে": "answered",
	"উত্তর বাকি": "not answered yet",
	"{}টির মধ্যে {}টির উত্তর দেওয়া": "{1} of {0} answered",
	"কোনটি ঠিক, কোনটি ভুল, এখানে দেখাবে":
		"You'll see here what's right and what's wrong",
	"আপনার উত্তর": "Your answers",
	"{}টি ঠিক, {}টি ভুল": "{} right, {} wrong",
	// module/practice/practice.page.ts
	"আরও {}টি {}": "{} more {}",
	"রিনার সঙ্গে আলাপ": "Chat with Rina",
	"রিনা জার্মানে কথা বলবেন, আপনি উত্তর বেছে নেবেন। প্রতিটি শহরের পাঠ শেষ করলে সেখানকার আলাপ খোলে।":
		"Rina speaks German and you choose your replies. Finish a town's lessons to open its chat.",
	আলাপ: "chats",
	"গল্প: রিনার স্যুটকেস": "Story: Rina's suitcase",
	"প্রতিটি শহরের পাঠ শেষ করলে সেখানকার পর্ব খোলে।":
		"Finish a town's lessons to open its episode.",
	পর্ব: "episodes",
	"জার্মান উচ্চারণ": "German pronunciation",
	"বর্ণমালা আর কঠিন ধ্বনি": "The alphabet and the tricky sounds",
	"পুরো A1 ব্যাকরণ, যখন খুশি পড়ুন।": "All of A1 grammar. Read it whenever you like.",
	// module/sound/sound.page.ts
	"জার্মানে যা লেখা, প্রায় তা-ই পড়া হয়। এই নিয়মগুলো জানলে নতুন শব্দও ঠিক পড়তে পারবেন।":
		"German is read almost exactly as it's written. Once you know these rules, you can read new words correctly too.",
	"পরীক্ষায় নিজের নাম বানান করে বলতে হয়। চাপ দিয়ে শুনুন।":
		"In the exam you have to spell your own name. Tap to listen.",
	"শুনে বর্ণ চিনুন": "Know the letters by ear",
	"যেখানে সবাই আটকায়": "Where everyone gets stuck",
	// module/story/story.page.ts
	"গল্পে গল্পে জার্মান": "German through a story",
	"রিনার স্যুটকেস। ": "Rina's suitcase. ",
	"ভুল স্যুটকেস হাতে Frankfurt-এ নেমেছেন রিনা। মালিককে খুঁজতে ঘুরতে হবে ১২টি শহর। প্রতি শহরে একটি পর্ব।":
		"Rina lands in Frankfurt with the wrong suitcase. To find its owner she has to travel through 12 towns. One episode in each.",
	"প্রথম পর্ব শুনুন": "Hear the first episode",
	"গল্প · পর্ব {}: {}": "Story · Episode {}: {}",
	"{}টি প্রশ্নের উত্তর দিন": "Answer {} questions",
	"পরে শিখব": "I'll study later",
	"পর্ব শেষ!": "Episode finished!",
	// module/subscription/subscription.data.ts
	"Robi বা Cirkle": "Robi or Cirkle",
	"ভ্যাট, এসডি ও এসসি সহ": "incl. VAT, SD and SC",
	"মোবাইল নম্বর দিন": "Enter your mobile number",
	"SMS-এ আসা OTP দিন": "Enter the OTP from the SMS",
	"সাবস্ক্রিপশন চালু হবে, প্রতিদিন নিজে থেকে নবায়ন হবে":
		"Your subscription starts and renews itself every day",
	"পুরো কোর্স খুলে যাবে, শেখা শুরু করুন": "The whole course opens. Start learning",
	"১২টি শহরের সব পাঠ আর ৬৫০টি শব্দ": "Every lesson in 12 towns, and 650 words",
	"১২ পর্বের গল্প, প্রতিটি কথা কণ্ঠে": "A story in 12 episodes, every line spoken",
	"পুরো A1 ব্যাকরণ, সহজ বাংলায়": "All of A1 grammar, in plain language",
	"উচ্চারণের গাইড আর সব গেম": "A pronunciation guide and every game",
	"২টি পুরো মক পরীক্ষা": "2 full mock exams",
	"সাবস্ক্রিপশনের খরচ কত?": "What does the subscription cost?",
	"দিনে {}, {}। টাকা কাটে আপনার ফোনের ব্যালেন্স থেকে, আর বন্ধ না করা পর্যন্ত প্রতিদিন নিজে থেকে নবায়ন হয়।":
		"{} a day, {}. It's taken from your phone balance and renews itself every day until you stop it.",
	"কোন নম্বর দিয়ে সাবস্ক্রাইব করা যায়?": "Which numbers can subscribe?",
	"শুধু {} নম্বর দিয়ে। Airtel এখন Cirkle, তাই পুরোনো Airtel নম্বরও চলবে। অন্য অপারেটরের নম্বর দিয়ে এখন নেওয়া যায় না।":
		"Only {} numbers. Airtel is now Cirkle, so old Airtel numbers work too. Numbers from other operators can't be used for now.",
	"সাবস্ক্রিপশন কীভাবে বন্ধ করব?": "How do I stop the subscription?",
	"প্ল্যান পাতায় “সাবস্ক্রিপশন বন্ধ করুন” বোতামে চাপ দিন। তারপর আর টাকা কাটবে না।":
		"Press “Stop the subscription” on the Plan page. After that, no more money is taken.",
	// module/subscription/subscription.page.ts
	"দিনে {} ({})": "{} a day ({})",
	"SMS-এ আসা OTP": "OTP from the SMS",
	"OTP মিলিয়ে চালু করুন": "Check the OTP and start",
	"{} নম্বর দিয়ে শুরু করুন": "Start with your {} number",
	"নম্বরে একটি OTP যাবে। সাবস্ক্রিপশনের টাকা আপনার ফোনের ব্যালেন্স থেকে কাটবে।":
		"We'll send an OTP to your number. The subscription is paid from your phone balance.",
	"মোবাইল নম্বর": "Mobile number",
	"OTP পাঠান": "Send OTP",
	"আগে থেকেই সদস্য? লগইন করুন": "Already a member? Log in",
	"সদস্য লগইন": "Member login",
	"যে নম্বরে সাবস্ক্রিপশন চালু আছে, সেটি দিন। OTP মিললে কোর্স এই ফোনেও খুলে যাবে।":
		"Enter the number that has the subscription. Once the OTP matches, the course opens on this phone too.",
	"নতুন? সাবস্ক্রাইব করুন": "New here? Subscribe",
	", নিজে থেকে নবায়ন হয়।": ", renews itself.",
	"Robi ও Cirkle-এ {} · পুরো কোর্স": "{} on Robi and Cirkle · the whole course",
	"এখন বিনা মূল্যে। পরে Robi ও Cirkle-এ {}":
		"Free for now. Later {} on Robi and Cirkle",
	"যেভাবে সাবস্ক্রাইব করবেন": "How to subscribe",
	"শুধু {} গ্রাহকদের জন্য। পুরোনো Airtel নম্বর এখন Cirkle, তাই সেটিও চলবে।":
		"Only for {} customers. Old Airtel numbers are now Cirkle, so they work too.",
	"দিনে {}": "{} a day",
	"নম্বর দিয়ে শুরু করুন": "Start with your number",
	"আপনার সাবস্ক্রিপশন": "Your subscription",
	"সাবস্ক্রিপশন চালু আছে। ফোনের ব্যালেন্স থেকে {} কাটে।":
		"Your subscription is active. {} is taken from your phone balance.",
	"সাবস্ক্রিপশন এখনো চালু দেখাচ্ছে না। ফোনে ব্যালেন্স আছে কি না দেখুন, তারপর আবার যাচাই করুন।":
		"Your subscription doesn't show as active yet. Check your phone balance, then check again.",
	"আবার যাচাই করুন": "Check again",
	"সাবস্ক্রিপশন বন্ধ করুন": "Stop the subscription",
	// module/ticket/ticket.data.ts
	"এই অংশ থেকে টিকিট লাগবে। শেখা শব্দ আর তারা সব থাকবে, টিকিট নিয়ে ঠিক এখান থেকেই শুরু করবেন।":
		"From here on you need a ticket. Your words and stars all stay, and you'll start again right here.",
	"টিকিট চালু হয়েছে। শুভ যাত্রা!": "Your ticket is active. Have a good trip!",
	"সাবস্ক্রিপশন বন্ধ হয়েছে। ফোনের ব্যালেন্স থেকে আর টাকা কাটবে না।":
		"Your subscription has stopped. No more money will be taken from your phone balance.",
	"এই টিকিটের মেয়াদ শেষ।": "This ticket has expired.",
	"এই টিকিট ঠিক নেই। পুরো লিংকটি কপি হয়েছে কি না দেখুন।":
		"This ticket isn't valid. Check that you copied the whole link.",
	"ইন্টারনেট সংযোগ নেই, অথবা সার্ভারে পৌঁছানো যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।":
		"You're offline, or the server can't be reached. Try again in a moment.",
	"নম্বরটি ঠিক নেই। ০১ দিয়ে শুরু ১১ সংখ্যার নম্বর দিন।":
		"That number isn't right. Enter an 11-digit number starting with 01.",
	"কোডটি মেলেনি। SMS দেখে আবার লিখুন।":
		"The code doesn't match. Check the SMS and type it again.",
	"এই নম্বরে চালু করা যায়নি। Robi বা Cirkle নম্বর কি না দেখুন।":
		"It couldn't be started for this number. Check that it's a Robi or Cirkle number.",
	"অনেকবার চেষ্টা হয়েছে। এক ঘণ্টা পরে আবার চেষ্টা করুন।":
		"Too many tries. Try again in an hour.",
	"কিছু একটা কাজ করেনি। একটু পরে আবার চেষ্টা করুন।":
		"Something went wrong. Try again in a moment.",
	// module/ticket/ticket.page.ts
	"টিকিটের আর {} দিন বাকি।": "{} days left on your ticket.",
	"আপনার টিকিটের মেয়াদ শেষ। শেখা শব্দ ঝালাই করতে পারবেন, নতুন পাঠের জন্য সাবস্ক্রাইব করুন।":
		"Your ticket has expired. You can still review the words you know. Subscribe for new lessons.",
	// module/word/word.page.ts
	"{} {} ({}টি)": "{} {} ({})",
	"সব শব্দ": "All words",
	"যা শিখেছি": "Learned",
	"যা ভুলে গেছি": "Forgotten",
	"যা শেখা বাকি": "Still to learn",
	"এখানে এখন কোনো শব্দ নেই।": "There are no words here yet.",
	"এই শব্দটি এই তালিকায় নেই।": "This word isn't in this list.",
	"আপনার শেখা শব্দের মধ্যে এটি নেই।": "This isn't among the words you've learned.",
	"সব শব্দ খুলুন": "Show all words",
	"জার্মান বা বাংলায় খুঁজুন": "Search in German or English",
	"শব্দ খুঁজুন": "Search for a word",
	"শব্দের খাতা": "Word book",
	"{}টি A1 শব্দ। চাপ দিলে উচ্চারণ শুনবেন।": "{} A1 words. Tap one to hear it.",
	// the welcome page's first buttons, and the settings
	"ডার্ক মোড": "Dark mode",
	"খেলতে খেলতে শিখুন": "Learn by playing",
	প্রশ্নোত্তর: "Questions",
	"প্রধান মেনু": "Main menu",
	"ইনস্টল লাগে না, ফোনের ব্রাউজারেই চলে।":
		"Nothing to install. It runs in your phone's browser.",
	"আগে থেকেই সদস্য? ": "Already a member? ",
	"লগইন করুন": "Log in",
	"আমাদের হোয়াটসঅ্যাপ গ্রুপে যোগ দিন": "Join our WhatsApp group",
	"সবাই মিলে জার্মান শিখি, প্রশ্ন করি, অনুশীলন করি":
		"Learn German together, ask questions and practise",
	"হোয়াটসঅ্যাপ গ্রুপ পরে আসছে": "WhatsApp group coming later",
	"গ্রুপের লিংক এখানেই দেওয়া হবে": "We'll share the group link here",
	"প্রথম ৫টি শব্দ বিনা মূল্যে শিখুন": "Learn your first 5 words for free",
	"পুরো কোর্স আপনার জন্য খোলা।": "The whole course is open to you.",
};
