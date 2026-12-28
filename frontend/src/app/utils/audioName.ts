/** The recording's file name: a short hash of the text (32-bit FNV-1a). */
export const audioName = (text: string) => {
	let hash = 0x811c9dc5;
	for (const byte of new TextEncoder().encode(text)) {
		hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
	}
	return `${hash.toString(16).padStart(8, "0")}.mp3`;
};
