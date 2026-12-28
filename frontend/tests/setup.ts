// Node has no saved progress, and the modules read it when they load.
const kept = new Map<string, string>();

Object.defineProperty(globalThis, "localStorage", {
	value: {
		getItem: (key: string) => kept.get(key) ?? null,
		setItem: (key: string, value: string) => kept.set(key, value),
	},
});

// The player makes one when it loads. Nothing is played in the tests.
Object.defineProperty(globalThis, "Audio", { value: class {} });
