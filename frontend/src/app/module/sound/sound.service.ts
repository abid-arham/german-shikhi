/** What the voice is given for a letter, where the letter alone would be read wrongly. */
const letterText = (letter: string) => (letter === "ß" ? "Eszett" : letter);

export const SoundService = { letterText };
