// Power-up definitions and shared helpers for Overturn.
//
// Three power-ups, each with a small per-game charge budget. They are designed
// around the two biggest pain points players hit: finding a word at all, and
// getting stuck on obscure letters (Q/Z/X/J) late in a game.
//
//   - Hint   : reveals the path of a currently-playable word (helpful)
//   - Reroll : swaps one empty cell's letter for a friendlier one (helpful)
//   - Shield : protects your cells from being overturned for 2 opponent turns
//              (competitive)
//
// The board is treated as client-authoritative (matching the existing
// multiplayer model, where the server simply stores whatever board the client
// sends), so all power-up logic lives here on the client and the server just
// relays the resulting board + shield state to the other player.

export type PieceColor = "blue" | "red";
export type PowerupType = "hint" | "reroll" | "shield";

// How many times each power-up can be used per game.
export type PowerupCharges = {
  hint: number;
  reroll: number;
  shield: number;
};

export const DEFAULT_POWERUP_CHARGES: PowerupCharges = {
  hint: 2,
  reroll: 2,
  shield: 1,
};

// Human-friendly labels used in buttons and toasts.
export const POWERUP_LABELS: Record<PowerupType, string> = {
  hint: "Hint",
  reroll: "Reroll",
  shield: "Shield",
};

// A shielded cell is protected from being overturned by the opponent for
// `turnsRemaining` of their upcoming turns.
export type Shield = {
  row: number;
  col: number;
  owner: PieceColor;
  turnsRemaining: number;
};

// Up to this many cells can be protected by a single Shield cast.
export const MAX_SHIELD_CELLS = 3;
// A freshly cast shield survives this many opponent turns.
export const SHIELD_DURATION = 2;

// Weighted pool of "friendly" letters used by Reroll. Biased toward vowels and
// common consonants, and deliberately excludes the hard/rare letters (J, Q, X,
// Z) so a reroll always makes the board easier to play, never harder.
const FRIENDLY_LETTER_WEIGHTS: Record<string, number> = {
  E: 12, A: 9, I: 8, O: 8, R: 8, N: 7, T: 7, S: 7,
  L: 5, C: 4, U: 4, D: 4, P: 3, M: 3, H: 3, G: 3,
  B: 2, F: 2, Y: 2, W: 2, K: 1, V: 1,
};

// Pick a weighted-random friendly letter, optionally avoiding one letter (so a
// reroll never "replaces" a tile with the same letter it already had).
export function pickFriendlyLetter(
  exclude?: string,
  rng: () => number = Math.random,
): string {
  const skip = (exclude ?? "").toUpperCase();
  const entries = Object.entries(FRIENDLY_LETTER_WEIGHTS).filter(
    ([letter]) => letter !== skip,
  );
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = rng() * total;
  for (const [letter, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return letter;
  }
  return entries[entries.length - 1][0];
}

// True when the given cell is currently protected by a live shield. When
// `owner` is supplied, only shields belonging to that side count.
export function isCellShielded(
  shields: Shield[],
  row: number,
  col: number,
  owner?: PieceColor,
): boolean {
  return shields.some(
    (s) =>
      s.row === row &&
      s.col === col &&
      s.turnsRemaining > 0 &&
      (owner ? s.owner === owner : true),
  );
}

// Advance shield timers after `mover` completes a turn (a word or a skip). A
// shield counts down only on the opponent's turns, so we decrement every shield
// NOT owned by the mover, then drop any that have expired.
export function decrementShields(shields: Shield[], mover: PieceColor): Shield[] {
  return shields
    .map((s) =>
      s.owner === mover ? s : { ...s, turnsRemaining: s.turnsRemaining - 1 },
    )
    .filter((s) => s.turnsRemaining > 0);
}
