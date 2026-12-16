import * as kv from './kv_store.tsx';

export type Side = "blue" | "red";

// A cell protected from being overturned for `turnsRemaining` opponent turns.
export interface Shield {
  row: number;
  col: number;
  owner: Side;
  turnsRemaining: number;
}

export interface GameState {
  id: string;
  board: any[][];
  currentPlayer: Side;
  status: "waiting" | "playing" | "finished";
  winner?: Side | "tie";
  lastUpdated: number;
  // The most recent word that was played, so the other player can see it.
  // `null` means the last action was a skip.
  lastWord: string | null;
  lastWordPlayer: Side | null;
  // Increments on every move or skip. Clients use this to detect new actions
  // without diffing the whole board.
  moveCount: number;
  // Number of consecutive skips. Two in a row ends the game.
  passCount: number;
  // Rematch opt-in for each side. When both are true the game resets.
  rematch: { blue: boolean; red: boolean };
  // Increments each time a rematch resets the board, so clients can detect it.
  round: number;
  // Cells currently protected from being overturned, with per-shield timers.
  shields: Shield[];
  // The most recent power-up action (reroll/shield), tagged with the moveCount
  // it happened at so clients can tell a power-up apart from a word or skip.
  lastPowerup: { side: Side; type: string; moveCount: number } | null;
}

function newGameState(id: string, board: any[][]): GameState {
  return {
    id,
    board,
    currentPlayer: "blue",
    status: "waiting",
    lastUpdated: Date.now(),
    lastWord: null,
    lastWordPlayer: null,
    moveCount: 0,
    passCount: 0,
    rematch: { blue: false, red: false },
    round: 0,
    shields: [],
    lastPowerup: null,
  };
}

// Ensure games created by older server versions still expose the new fields.
function withDefaults(game: any): GameState {
  return {
    lastWord: null,
    lastWordPlayer: null,
    moveCount: 0,
    passCount: 0,
    round: 0,
    shields: [],
    lastPowerup: null,
    ...game,
    rematch: { blue: false, red: false, ...(game?.rematch ?? {}) },
  };
}

function countPieces(board: any[][]): { blue: number; red: number } {
  let blue = 0;
  let red = 0;
  for (const row of board ?? []) {
    for (const cell of row ?? []) {
      if (cell?.piece === "blue") blue++;
      else if (cell?.piece === "red") red++;
    }
  }
  return { blue, red };
}

export function computeWinner(board: any[][]): Side | "tie" {
  const { blue, red } = countPieces(board);
  return blue > red ? "blue" : red > blue ? "red" : "tie";
}

export async function createGame(initialBoard: any[][]): Promise<string> {
  const id = crypto.randomUUID().slice(0, 8);
  await kv.set(`game:${id}`, newGameState(id, initialBoard));
  return id;
}

export async function joinGame(id: string): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  if (!raw) return null;
  const game = withDefaults(raw);

  if (game.status === "waiting") {
    game.status = "playing";
    game.lastUpdated = Date.now();
    await kv.set(`game:${id}`, game);
  }
  return game;
}

export async function getGame(id: string): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  return raw ? withDefaults(raw) : null;
}

export async function updateGame(
  id: string,
  board: any[][],
  currentPlayer: Side,
  gameOver: boolean,
  winner?: string,
  lastWord?: string | null,
  lastWordPlayer?: Side | null,
  shields?: Shield[],
): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  if (!raw) return null;
  const game = withDefaults(raw);

  game.board = board;
  game.currentPlayer = currentPlayer;
  game.lastUpdated = Date.now();
  game.moveCount = (game.moveCount ?? 0) + 1;
  game.passCount = 0; // a real word breaks any skip streak
  if (lastWord !== undefined) game.lastWord = lastWord;
  if (lastWordPlayer !== undefined) game.lastWordPlayer = lastWordPlayer ?? null;
  if (shields !== undefined) game.shields = shields;

  if (gameOver) {
    game.status = "finished";
    game.winner = (winner as Side | "tie") ?? computeWinner(board);
  }

  await kv.set(`game:${id}`, game);
  return game;
}

export async function skipTurn(
  id: string,
  side: Side,
  currentPlayer: Side,
  shields?: Shield[],
): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  if (!raw) return null;
  const game = withDefaults(raw);

  game.currentPlayer = currentPlayer;
  game.lastUpdated = Date.now();
  game.moveCount = (game.moveCount ?? 0) + 1;
  game.passCount = (game.passCount ?? 0) + 1;
  game.lastWord = null;
  game.lastWordPlayer = side;
  if (shields !== undefined) game.shields = shields;

  // Two consecutive skips means neither player can move: end the game.
  if (game.passCount >= 2) {
    game.status = "finished";
    game.winner = computeWinner(game.board);
  }

  await kv.set(`game:${id}`, game);
  return game;
}

// Apply a power-up that changes the shared board/shields (reroll or shield).
// A power-up is a free action within the current player's turn: it advances the
// move counter (so the opponent notices) but does NOT change whose turn it is
// or touch the skip streak.
export async function applyPowerup(
  id: string,
  side: Side,
  board: any[][],
  shields: Shield[],
  powerupType: string,
): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  if (!raw) return null;
  const game = withDefaults(raw);

  game.board = board;
  if (shields !== undefined) game.shields = shields;
  game.lastUpdated = Date.now();
  game.moveCount = (game.moveCount ?? 0) + 1;
  game.lastPowerup = { side, type: powerupType, moveCount: game.moveCount };

  await kv.set(`game:${id}`, game);
  return game;
}

export async function requestRematch(
  id: string,
  side: Side,
  board: any[][],
): Promise<GameState | null> {
  const raw = await kv.get(`game:${id}`);
  if (!raw) return null;
  const game = withDefaults(raw);

  game.rematch[side] = true;
  game.lastUpdated = Date.now();

  // Once both players have opted in, reset for a fresh game.
  if (game.rematch.blue && game.rematch.red) {
    game.board = board;
    game.currentPlayer = "blue";
    game.status = "playing";
    game.winner = undefined;
    game.lastWord = null;
    game.lastWordPlayer = null;
    game.passCount = 0;
    game.moveCount = (game.moveCount ?? 0) + 1;
    game.round = (game.round ?? 0) + 1;
    game.rematch = { blue: false, red: false };
    game.shields = [];
    game.lastPowerup = null;
  }

  await kv.set(`game:${id}`, game);
  return game;
}
