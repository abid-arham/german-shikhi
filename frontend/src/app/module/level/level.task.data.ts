import type { ITask } from "./level.interface";

/** A level's tasks, in order. */
export const TASKS: ITask[] = [
	{ id: "story", icon: "🧳", label: "গল্প", again: true },
	{ id: "say", icon: "🗣️", label: "বলে দেখুন", again: true },
	{ id: "listen", icon: "🎧", label: "শুনে বাছুন", opens: "এবার লিখে দেখার পালা।" },
	{ id: "type", icon: "✍️", label: "লিখে দেখুন", opens: "এবার ব্যাকরণের পালা।" },
	{
		id: "grammar",
		icon: "📐",
		label: "ব্যাকরণ",
		opens: "এবার বাক্য সাজানোর পালা।",
		again: true,
	},
	{
		id: "build",
		icon: "🧩",
		label: "বাক্য সাজান",
		opens: "এবার পরীক্ষার মতো অনুশীলনের পালা।",
	},
	{
		id: "exam",
		icon: "📝",
		label: "পরীক্ষার মতো অনুশীলন",
		opens: "এবার লেভেল পরীক্ষা দিতে পারেন।",
	},
	{ id: "test", icon: "🏆", label: "লেভেল পরীক্ষা", again: true },
];
