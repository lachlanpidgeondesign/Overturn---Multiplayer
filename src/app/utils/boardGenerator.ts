// Procedural letter-grid generator for Overturn.
//
// Goal: produce a fresh 6x6 board every game that is always "possible to fill" —
// i.e. every cell belongs to at least one valid, playable word — while feeling
// natural and varied. We do this constructively: real dictionary words are
// woven across the board (overlapping like a crossword) until all 36 cells are
// filled. Because a cell only ever gets a letter by being part of a placed
// valid word, full coverage is guaranteed by construction.
//
// Determinism: all randomness flows from a seeded RNG, so the same seed always
// yields the same board. This powers the shareable "Daily Challenge" board.
// If weaving ever fails within its attempt budget, we fall back to a curated
// pool of pre-vetted boards so the player never gets a broken grid.

import { DICTIONARY, isValidWord } from "./dictionary";
import { BOARD_POOL, type LetterGrid } from "./board-pool";

export type Player = "blue" | "red" | null;
export type CellState = { letter: string; piece: Player };

const SIZE = 6;
const MIN_LEN = 4;
const MAX_LEN = 8;

// ---------------------------------------------------------------------------
// Seeded RNG (xmur3 string hash -> mulberry32 PRNG). Small, fast, deterministic.
// ---------------------------------------------------------------------------
function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

function mulberry32(a: number): () => number {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rng = () => number;

function makeRng(seed: string): Rng {
  const seeder = xmur3(seed);
  return mulberry32(seeder());
}

function randInt(rng: Rng, n: number): number {
  return Math.floor(rng() * n);
}

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(rng, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------------------
// Dictionary indexes, built lazily on first use so page load stays fast.
//   byLength:  length -> list of playable words of that length
//   posChar:   "len:pos:char" -> list of playable words with `char` at `pos`
// Only playable (non-plural, 4-8 letter) words are indexed so anything we place
// is guaranteed to be a legal move.
// ---------------------------------------------------------------------------
let byLength: Map<number, string[]> | null = null;
let posChar: Map<string, string[]> | null = null;

function buildIndexes(): void {
  if (byLength && posChar) return;
  byLength = new Map();
  posChar = new Map();
  for (const raw of DICTIONARY) {
    const L = raw.length;
    if (L < MIN_LEN || L > MAX_LEN) continue;
    if (!isValidWord(raw)) continue; // exclude plurals — they aren't playable
    const w = raw; // already upper-cased in the dictionary
    let list = byLength.get(L);
    if (!list) byLength.set(L, (list = []));
    list.push(w);
    for (let i = 0; i < L; i++) {
      const key = `${L}:${i}:${w[i]}`;
      let bucket = posChar.get(key);
      if (!bucket) posChar.set(key, (bucket = []));
      bucket.push(w);
    }
  }
}

// A pattern is one entry per path cell: a required letter, or null for a blank
// (a currently-empty cell we're free to fill). Returns a word matching the
// pattern, chosen pseudo-randomly, or null if none exists.
function matchWord(pattern: (string | null)[], rng: Rng): string | null {
  const L = pattern.length;
  const fixed: { pos: number; ch: string }[] = [];
  for (let i = 0; i < L; i++) {
    const ch = pattern[i];
    if (ch) fixed.push({ pos: i, ch });
  }

  let candidates: string[] | undefined;
  if (fixed.length === 0) {
    candidates = byLength!.get(L);
  } else {
    // Use the most selective fixed letter as the candidate source.
    for (const f of fixed) {
      const list = posChar!.get(`${L}:${f.pos}:${f.ch}`);
      if (!list) return null; // no word has this letter here — impossible
      if (!candidates || list.length < candidates.length) candidates = list;
    }
  }
  if (!candidates || candidates.length === 0) return null;

  // Scan from a random offset so selection varies but stays deterministic.
  const start = randInt(rng, candidates.length);
  for (let k = 0; k < candidates.length; k++) {
    const w = candidates[(start + k) % candidates.length];
    if (w.length !== L) continue;
    let ok = true;
    for (const f of fixed) {
      if (w[f.pos] !== f.ch) {
        ok = false;
        break;
      }
    }
    if (ok) return w;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Weaving
// ---------------------------------------------------------------------------
type Grid = (string | null)[][];
type Coord = [number, number];

const DIRS: Coord[] = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1], [0, 1],
  [1, -1], [1, 0], [1, 1],
];

function emptyGrid(): Grid {
  return Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => null));
}

function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
}

function countEmpty(grid: Grid): number {
  let n = 0;
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (grid[r][c] === null) n++;
  return n;
}

function emptyNeighbours(grid: Grid, r: number, c: number): number {
  let n = 0;
  for (const [dr, dc] of DIRS) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && grid[nr][nc] === null) n++;
  }
  return n;
}

function hasFilledNeighbour(grid: Grid, r: number, c: number): boolean {
  for (const [dr, dc] of DIRS) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && grid[nr][nc] !== null) return true;
  }
  return false;
}

// Pick the empty cells to attempt, best-first: grow from the frontier (cells
// touching filled ones) and tackle the most hemmed-in cells early so we don't
// strand an unfillable gap at the end.
function targetOrder(grid: Grid, rng: Rng): Coord[] {
  const empties: Coord[] = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === null) empties.push([r, c]);
    }
  }
  const shuffled = shuffle(empties, rng);
  const anyFilled = countEmpty(grid) < SIZE * SIZE;
  if (!anyFilled) return shuffled; // first placement: order doesn't matter
  return shuffled.sort((a, b) => {
    const fa = hasFilledNeighbour(grid, a[0], a[1]) ? 1 : 0;
    const fb = hasFilledNeighbour(grid, b[0], b[1]) ? 1 : 0;
    if (fa !== fb) return fb - fa; // frontier cells first
    // then most-constrained (fewest empty neighbours) first
    return emptyNeighbours(grid, a[0], a[1]) - emptyNeighbours(grid, b[0], b[1]);
  });
}

// Try to lay a valid word along a path that passes through `target`. Returns
// the chosen path and word, preferring placements that fill the most new cells.
function placeThrough(
  grid: Grid,
  target: Coord,
  rng: Rng,
  preferLong: boolean,
): { path: Coord[]; word: string } | null {
  const paths: Coord[][] = [];
  const MAX_PATHS = 1400;
  const visited = new Set<string>();

  const dfs = (path: Coord[]) => {
    if (paths.length >= MAX_PATHS) return;
    if (path.length >= MIN_LEN) paths.push(path.slice());
    if (path.length >= MAX_LEN) return;
    const [r, c] = path[path.length - 1];
    for (const [dr, dc] of shuffle(DIRS, rng)) {
      const nr = r + dr, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;
      visited.add(key);
      path.push([nr, nc]);
      dfs(path);
      path.pop();
      visited.delete(key);
    }
  };

  visited.add(`${target[0]},${target[1]}`);
  dfs([target]);

  const emptyIn = (path: Coord[]) =>
    path.reduce((n, [r, c]) => n + (grid[r][c] === null ? 1 : 0), 0);

  // Prefer paths that cover more empty cells; optionally bias toward longer
  // words early to lay a strong "spine". Random tiebreak keeps things varied.
  paths.sort((a, b) => {
    const ea = emptyIn(a), eb = emptyIn(b);
    if (ea !== eb) return eb - ea;
    if (preferLong && a.length !== b.length) return b.length - a.length;
    return rng() - 0.5;
  });

  for (const path of paths) {
    const pattern = path.map(([r, c]) => grid[r][c]);
    const word = matchWord(pattern, rng);
    if (word) return { path, word };
  }
  return null;
}

function applyPlacement(grid: Grid, path: Coord[], word: string): void {
  for (let i = 0; i < path.length; i++) {
    const [r, c] = path[i];
    grid[r][c] = word[i];
  }
}

// One full weaving attempt. Returns a completely filled grid or null on a dead
// end (the caller can then retry with the next attempt).
function weave(rng: Rng): Grid | null {
  const grid = emptyGrid();
  let placements = 0;
  const MAX_PLACEMENTS = 40;

  while (countEmpty(grid) > 0) {
    if (placements >= MAX_PLACEMENTS) return null;
    const targets = targetOrder(grid, rng);
    let progressed = false;
    for (const target of targets) {
      const preferLong = placements < 2; // first couple of words form the spine
      const result = placeThrough(grid, target, rng, preferLong);
      if (result) {
        applyPlacement(grid, result.path, result.word);
        placements++;
        progressed = true;
        break;
      }
    }
    if (!progressed) return null; // no empty cell could be filled — dead end
  }
  return grid;
}

// ---------------------------------------------------------------------------
// Validation — coverage is guaranteed by construction, so this mainly confirms
// the board is rich enough to be fun. Stops early once the threshold is met.
// ---------------------------------------------------------------------------
const MIN_DISTINCT_WORDS = 24;

function isRichEnough(grid: Grid): boolean {
  const found = new Set<string>();
  const visited = new Set<string>();

  const dfs = (r: number, c: number, path: Coord[], word: string): boolean => {
    const nextWord = word + grid[r][c];
    if (nextWord.length >= MIN_LEN && isValidWord(nextWord)) {
      found.add(nextWord);
      if (found.size >= MIN_DISTINCT_WORDS) return true;
    }
    if (nextWord.length >= MAX_LEN) return false;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;
      visited.add(key);
      path.push([nr, nc]);
      const done = dfs(nr, nc, path, nextWord);
      path.pop();
      visited.delete(key);
      if (done) return true;
    }
    return false;
  };

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      visited.clear();
      visited.add(`${r},${c}`);
      if (dfs(r, c, [[r, c]], "")) return true;
    }
  }
  return found.size >= MIN_DISTINCT_WORDS;
}

// Every cell has a letter (sanity check for the coverage guarantee).
function isComplete(grid: Grid): boolean {
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!grid[r][c]) return false;
  return true;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
function toBoard(grid: LetterGrid): CellState[][] {
  return grid.map((row) => row.map((letter) => ({ letter, piece: null as Player })));
}

function gridToLetters(grid: Grid): LetterGrid {
  return grid.map((row) => row.map((cell) => cell as string));
}

function poolBoard(rng: Rng): LetterGrid {
  return BOARD_POOL[randInt(rng, BOARD_POOL.length)];
}

export interface GenerateOptions {
  /** Seed for deterministic output (e.g. the daily board). Random if omitted. */
  seed?: string;
}

// Fixed number of attempts (no wall-clock budget) so a given seed always
// produces the same board regardless of machine speed — essential for the
// shared daily board.
const MAX_ATTEMPTS = 40;

/** Generate a fresh, always-fillable 6x6 letter grid as raw letters. */
export function generateLetters(options: GenerateOptions = {}): LetterGrid {
  buildIndexes();
  const seed = options.seed ?? randomSeed();
  const rng = makeRng(seed);

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const grid = weave(rng);
    if (grid && isComplete(grid) && isRichEnough(grid)) {
      return gridToLetters(grid);
    }
  }
  // Deterministic fallback so the player always gets a valid board.
  return poolBoard(rng);
}

/** Generate a fresh board as game cells ({ letter, piece: null }). */
export function generateBoard(options: GenerateOptions = {}): CellState[][] {
  return toBoard(generateLetters(options));
}

/** Instant board from the curated pool — used for the initial (hidden) mount. */
export function poolBoardCells(seed?: string): CellState[][] {
  const rng = makeRng(seed ?? randomSeed());
  return toBoard(poolBoard(rng));
}

/** Stable seed for today's shared Daily Challenge board (UTC date based). */
export function getDailySeed(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `daily-${y}-${m}-${d}`;
}

/** A one-off random seed for casual games. */
export function randomSeed(): string {
  return `rnd-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
}
