// Word validation backed by an open-source dictionary.
//
// Source: `an-array-of-english-words` (MIT licensed) — a ~275,000 word list
// derived from SCOWL (Spell Checker Oriented Word Lists). This replaces the
// previous hand-maintained word lists so that far more legitimate words are
// accepted during play.
import englishWords from "an-array-of-english-words";

// Build a fast O(1) lookup set of words that can actually appear on the board:
//   - at least 4 letters (the game only allows 4+ letter words)
//   - letters A–Z only (the grid has no punctuation, digits or accents)
// Words are stored upper-cased to match how the board reports letters.
const ONLY_LETTERS = /^[a-z]+$/;

export const DICTIONARY: Set<string> = (() => {
  const set = new Set<string>();
  for (const word of englishWords as string[]) {
    if (word.length >= 4 && ONLY_LETTERS.test(word)) {
      set.add(word.toUpperCase());
    }
  }
  return set;
})();

// True when the word exists in the dictionary (ignoring game rules).
export function isInDictionary(word: string): boolean {
  return DICTIONARY.has(word.toUpperCase());
}

// The game does not allow plurals. A word is treated as a plural when it ends
// in "S", is longer than four letters, and its singular form (the word without
// the trailing "S") is itself a real word — e.g. "CARES" -> "CARE". Words like
// "GLASS" or "CHESS" survive because "GLAS"/"CHES" are not real words, and
// four-letter words are judged purely on dictionary membership to avoid false
// positives such as "NEWS".
export function isPlural(word: string): boolean {
  const upper = word.toUpperCase();
  if (upper.length <= 4 || !upper.endsWith("S")) return false;
  return isInDictionary(upper.slice(0, -1));
}

// A word is valid to play when it is in the dictionary and is not a plural.
export function isValidWord(word: string): boolean {
  return isInDictionary(word) && !isPlural(word);
}

// Number of playable words in the dictionary (useful for debugging/analytics).
export function getDictionarySize(): number {
  return DICTIONARY.size;
}
