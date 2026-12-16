// Everyday words, used by the computer opponent, hints and the board
// generator, so the bot never plays words most people wouldn't know.
// Players can still play any word in the full dictionary.
//
// Source: `wordlist-english` (MIT licensed), from SCOWL size levels 10 and 20,
// the most common English words (plus the common British spellings).
import english10 from "wordlist-english/english-words-10.json";
import english20 from "wordlist-english/english-words-20.json";
import british10 from "wordlist-english/british-words-10.json";
import british20 from "wordlist-english/british-words-20.json";
import { isValidWord } from "./dictionary";

// Common, but not something the bot or a hint should suggest.
const BLOCKED = new Set([
  "ARSE", "BASTARD", "BUGGER", "BUGGERED", "CRAP", "CRAPPY", "DAMN",
  "RAPE", "RAPED", "RAPING", "RAPIST", "SEXY", "SLAG",
]);

export const COMMON_WORDS: Set<string> = (() => {
  const set = new Set<string>();
  for (const word of [...english10, ...english20, ...british10, ...british20] as string[]) {
    if (!/^[a-z]{4,8}$/.test(word)) continue;
    const upper = word.toUpperCase();
    if (!BLOCKED.has(upper) && isValidWord(upper)) set.add(upper);
  }
  return set;
})();

// Every prefix of a common word, so board searches can stop early.
const PREFIXES: Set<string> = (() => {
  const set = new Set<string>();
  for (const word of COMMON_WORDS) {
    for (let i = 1; i <= word.length; i++) set.add(word.slice(0, i));
  }
  return set;
})();

type Cell = { letter: string; piece: "blue" | "red" | null };
export type FoundWord = { word: string; cells: [number, number][] };

// Walk every path of up to 8 letters on the board, calling `visit` for each
// path that spells a common word.
export function forEachCommonWord(
  letters: string[][],
  visit: (word: string, path: [number, number][]) => void,
) {
  const rows = letters.length;
  const cols = letters[0]?.length ?? 0;
  const used = letters.map(row => row.map(() => false));
  const path: [number, number][] = [];

  const dfs = (r: number, c: number, prefix: string) => {
    const word = prefix + letters[r][c];
    if (!PREFIXES.has(word)) return;
    used[r][c] = true;
    path.push([r, c]);
    if (word.length >= 4 && COMMON_WORDS.has(word)) visit(word, path);
    if (word.length < 8) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if ((dr || dc) && nr >= 0 && nr < rows && nc >= 0 && nc < cols && !used[nr][nc]) dfs(nr, nc, word);
        }
      }
    }
    path.pop();
    used[r][c] = false;
  };

  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dfs(r, c, "");
}

// Common words that are legal moves right now: not already played and, once
// the board has pieces, covering at least one claimed and one empty cell.
// One path is returned per word.
export function findCommonMoves(board: Cell[][], usedWords: Set<string>): FoundWord[] {
  const anyClaimed = board.some(row => row.some(cell => cell.piece !== null));
  const found = new Map<string, [number, number][]>();
  forEachCommonWord(board.map(row => row.map(cell => cell.letter)), (word, path) => {
    if (found.has(word) || usedWords.has(word)) return;
    if (anyClaimed) {
      const touchesClaimed = path.some(([r, c]) => board[r][c].piece !== null);
      const touchesEmpty = path.some(([r, c]) => board[r][c].piece === null);
      if (!touchesClaimed || !touchesEmpty) return;
    }
    found.set(word, path.slice());
  });
  return [...found].map(([word, cells]) => ({ word, cells }));
}
