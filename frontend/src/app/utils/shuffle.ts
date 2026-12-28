export type TRandom = () => number;

/** The items in random order, for cards and answer choices. */
export const shuffle = <T>(
	items: readonly T[],
	random: TRandom = Math.random,
) =>
	items
		.map((item) => ({ item, at: random() }))
		.sort((a, b) => a.at - b.at)
		.map(({ item }) => item);
