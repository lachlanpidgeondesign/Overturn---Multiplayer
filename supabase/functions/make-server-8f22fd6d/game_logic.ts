import * as kv from './kv_store.tsx';

export type Side = "blue" | "red";
// "live" games are played in one sitting. "async" (turn by turn) games give
// each player a day per move and can be picked up again later.
export type Mode = "live" | "async";

// How long a player has to make each move in a turn-by-turn game.
export const ASYNC_TURN_MS = 24 * 60 * 60 * 1000;
// Running out of time skips your turn this many times; the next time out loses.
const TIMEOUT_SKIPS_ALLOWED = 1;
// How many games are remembered in each player's "Your games" list.
const MAX_LISTED_GAMES = 50;

// A cell protected from being overturned for `turnsRemaining` opponent turns.
export interface Shield {
  row: number;
  col: number;
  owner: Side;
  turnsRemaining: number;
}

export interface PlayedWord {
  word: string;
  player: Side;
}

export interface GameState {
  id: string;
  mode: Mode;
  board: any[][];
  currentPlayer: Side;
  status: "waiting" | "playing" | "finished";
  winner?: Side | "tie";
  // Why the game ended early, if it did.
  winReason: "timeout" | null;
  lastUpdated: number;
  // Secret per-browser tokens identifying who plays each side. Never sent to
  // clients; every action must present the token for the side it acts as.
  players: { blue: string | null; red: string | null };
  names: { blue: string; red: string };
  // The most recent word that was played, so the other player can see it.
  // `null` means the last action was a skip.
  lastWord: string | null;
  lastWordPlayer: Side | null;
  // Every word played this round, so a game can be resumed later.
  words: PlayedWord[];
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
  // Turn by turn only: when the current move is due. Null until both players
  // have joined, and once the game is over.
  turnDeadline: number | null;
  // Turn by turn only: how many times each side has run out of time.
  timeouts: { blue: number; red: number };
  // The most recent time out, tagged like `lastPowerup`.
  lastTimeout: { side: Side; moveCount: number } | null;
}

// An error that should be reported to the client with a specific HTTP status.
export class GameError extends Error {
  constructor(message: string, public status: 400 | 403 | 404 | 409) {
    super(message);
  }
}

const other = (side: Side): Side => (side === "blue" ? "red" : "blue");

// ---- Input validation -------------------------------------------------------

const GAME_ID_RE = /^[a-f0-9]{8}$/;
const PLAYER_ID_RE = /^[A-Za-z0-9-]{16,64}$/;
const BOARD_SIZE = 6;

function requireGameId(id: unknown): string {
  if (typeof id !== "string" || !GAME_ID_RE.test(id)) throw new GameError("Game not found", 404);
  return id;
}

function requirePlayerId(playerId: unknown): string {
  if (typeof playerId !== "string" || !PLAYER_ID_RE.test(playerId)) {
    throw new GameError("Missing or invalid player id", 400);
  }
  return playerId;
}

function cleanName(name: unknown): string {
  if (typeof name !== "string") return "";
  return name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 20);
}

function requireBoard(board: unknown): any[][] {
  const ok = Array.isArray(board) && board.length === BOARD_SIZE && board.every(row =>
    Array.isArray(row) && row.length === BOARD_SIZE && row.every(cell =>
      cell && typeof cell.letter === "string" && cell.letter.length <= 3 &&
      (cell.piece === null || cell.piece === "blue" || cell.piece === "red")
    )
  );
  if (!ok) throw new GameError("Invalid board", 400);
  return (board as any[][]).map(row => row.map(cell => ({ letter: cell.letter, piece: cell.piece })));
}

function requireShields(shields: unknown): Shield[] {
  if (shields === undefined) return [];
  const ok = Array.isArray(shields) && shields.length <= BOARD_SIZE * BOARD_SIZE && shields.every(s =>
    s && Number.isInteger(s.row) && Number.isInteger(s.col) &&
    (s.owner === "blue" || s.owner === "red") && Number.isInteger(s.turnsRemaining)
  );
  if (!ok) throw new GameError("Invalid shields", 400);
  return (shields as Shield[]).map(({ row, col, owner, turnsRemaining }) => ({ row, col, owner, turnsRemaining }));
}

function cleanWord(word: unknown): string | null {
  if (typeof word !== "string") return null;
  const upper = word.toUpperCase();
  return /^[A-Z]{1,16}$/.test(upper) ? upper : null;
}

// ---- State helpers ------------------------------------------------------------

function newGameState(id: string, board: any[][], mode: Mode, playerId: string, name: string): GameState {
  return {
    id,
    mode,
    board,
    currentPlayer: "blue",
    status: "waiting",
    winReason: null,
    lastUpdated: Date.now(),
    players: { blue: playerId, red: null },
    names: { blue: name, red: "" },
    lastWord: null,
    lastWordPlayer: null,
    words: [],
    moveCount: 0,
    passCount: 0,
    rematch: { blue: false, red: false },
    round: 0,
    shields: [],
    lastPowerup: null,
    turnDeadline: null,
    timeouts: { blue: 0, red: 0 },
    lastTimeout: null,
  };
}

// Fill in fields that older saved games may be missing.
function withDefaults(game: any): GameState {
  return {
    mode: "live",
    winReason: null,
    lastWord: null,
    lastWordPlayer: null,
    words: [],
    moveCount: 0,
    passCount: 0,
    round: 0,
    shields: [],
    lastPowerup: null,
    turnDeadline: null,
    lastTimeout: null,
    ...game,
    players: { blue: null, red: null, ...(game?.players ?? {}) },
    names: { blue: "", red: "", ...(game?.names ?? {}) },
    rematch: { blue: false, red: false, ...(game?.rematch ?? {}) },
    timeouts: { blue: 0, red: 0, ...(game?.timeouts ?? {}) },
  };
}

function sideOf(game: GameState, playerId: string | null): Side | null {
  if (!playerId) return null;
  if (game.players.blue === playerId) return "blue";
  if (game.players.red === playerId) return "red";
  return null;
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

// Shields count down on the opponent's turns only (mirrors the client helper).
function decrementShields(shields: Shield[], mover: Side): Shield[] {
  return shields
    .map(s => (s.owner === mover ? s : { ...s, turnsRemaining: s.turnsRemaining - 1 }))
    .filter(s => s.turnsRemaining > 0);
}

// Start the clock for the next move of a turn-by-turn game (once both players
// are in). Live games have no clock.
function nextDeadline(game: GameState, now: number): number | null {
  return game.mode === "async" && game.players.red ? now + ASYNC_TURN_MS : null;
}

function finish(game: GameState, winner: Side | "tie", reason: "timeout" | null = null) {
  game.status = "finished";
  game.winner = winner;
  game.winReason = reason;
  game.turnDeadline = null;
}

// Apply any turn-by-turn deadlines that have passed. A player's first time out
// skips their turn; the next one loses the game. Deadlines are checked whenever
// a game is loaded, so no background job is needed. Returns true if anything
// changed.
function applyTimeouts(game: GameState, now = Date.now()): boolean {
  let changed = false;
  while (
    game.mode === "async" &&
    game.status !== "finished" &&
    game.turnDeadline !== null &&
    now > game.turnDeadline
  ) {
    changed = true;
    const side = game.currentPlayer;
    game.moveCount += 1;
    game.lastTimeout = { side, moveCount: game.moveCount };
    game.timeouts[side] += 1;
    if (game.timeouts[side] > TIMEOUT_SKIPS_ALLOWED) {
      finish(game, other(side), "timeout");
      break;
    }
    game.shields = decrementShields(game.shields, side);
    game.currentPlayer = other(side);
    game.lastWord = null;
    game.lastWordPlayer = side;
    // The next player's clock started the moment the previous one ran out.
    game.turnDeadline += ASYNC_TURN_MS;
  }
  if (changed) game.lastUpdated = now;
  return changed;
}

// What clients are allowed to see: everything except the player tokens.
export function publicView(game: GameState, playerId: string | null = null) {
  const { players, ...rest } = game;
  return { ...rest, yourSide: sideOf(game, playerId), opponentJoined: Boolean(players.red) };
}

const gameKey = (id: string) => `game:${id}`;
const playerGamesKey = (playerId: string) => `player:${playerId}:games`;

const save = (game: GameState) => kv.set(gameKey(game.id), game);

async function load(id: unknown): Promise<GameState> {
  const raw = await kv.get(gameKey(requireGameId(id)));
  if (!raw) throw new GameError("Game not found", 404);
  const game = withDefaults(raw);
  if (applyTimeouts(game)) await save(game);
  return game;
}

// Load a game and check that `playerId` belongs to the side whose turn it is.
async function loadForTurn(id: unknown, playerId: unknown): Promise<{ game: GameState; side: Side; pid: string }> {
  const pid = requirePlayerId(playerId);
  const game = await load(id);
  const side = sideOf(game, pid);
  if (!side) throw new GameError("You're not a player in this game", 403);
  if (game.status === "finished") throw new GameError("This game has finished", 409);
  if (game.currentPlayer !== side) throw new GameError("It's not your turn", 409);
  return { game, side, pid };
}

async function rememberGame(playerId: string, gameId: string) {
  const ids: string[] = (await kv.get(playerGamesKey(playerId))) ?? [];
  const next = [gameId, ...ids.filter(id => id !== gameId)].slice(0, MAX_LISTED_GAMES);
  await kv.set(playerGamesKey(playerId), next);
}

// ---- Actions ------------------------------------------------------------------

export async function createGame(board: unknown, mode: unknown, playerId: unknown, name: unknown): Promise<string> {
  const pid = requirePlayerId(playerId);
  const gameMode: Mode = mode === "async" ? "async" : "live";
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  await save(newGameState(id, requireBoard(board), gameMode, pid, cleanName(name)));
  if (gameMode === "async") await rememberGame(pid, id);
  return id;
}

// Join a game, or rejoin one you're already in (the side comes from your
// player id, so reopening an invite link never swaps sides).
export async function joinGame(id: unknown, playerId: unknown, name: unknown) {
  const pid = requirePlayerId(playerId);
  const playerName = cleanName(name);
  const game = await load(id);
  let side = sideOf(game, pid);

  if (!side) {
    if (game.players.red) throw new GameError("This game already has two players", 409);
    side = "red";
    const now = Date.now();
    game.players.red = pid;
    game.names.red = playerName;
    if (game.status === "waiting") game.status = "playing";
    game.turnDeadline = nextDeadline(game, now);
    game.lastUpdated = now;
    await save(game);
    if (game.mode === "async") await rememberGame(pid, game.id);
  } else if (playerName && game.names[side] !== playerName) {
    game.names[side] = playerName;
    await save(game);
  }
  return publicView(game, pid);
}

export async function getGame(id: unknown) {
  return publicView(await load(id));
}

export async function playWord(
  id: unknown,
  playerId: unknown,
  board: unknown,
  gameOver: unknown,
  lastWord: unknown,
  shields: unknown,
) {
  const { game, side, pid } = await loadForTurn(id, playerId);
  const now = Date.now();
  const word = cleanWord(lastWord);

  game.board = requireBoard(board);
  game.shields = requireShields(shields);
  game.currentPlayer = other(side);
  game.lastUpdated = now;
  game.moveCount += 1;
  game.passCount = 0; // a real word breaks any skip streak
  game.lastWord = word;
  game.lastWordPlayer = side;
  if (word) game.words.push({ word, player: side });
  game.turnDeadline = nextDeadline(game, now);

  if (gameOver === true) finish(game, computeWinner(game.board));

  await save(game);
  return publicView(game, pid);
}

export async function skipTurn(id: unknown, playerId: unknown, shields: unknown) {
  const { game, side, pid } = await loadForTurn(id, playerId);
  const now = Date.now();

  game.shields = requireShields(shields);
  game.currentPlayer = other(side);
  game.lastUpdated = now;
  game.moveCount += 1;
  game.passCount += 1;
  game.lastWord = null;
  game.lastWordPlayer = side;
  game.turnDeadline = nextDeadline(game, now);

  // Two consecutive skips means neither player can move: end the game.
  if (game.passCount >= 2) finish(game, computeWinner(game.board));

  await save(game);
  return publicView(game, pid);
}

// Apply a power-up that changes the shared board/shields (reroll or shield).
// A power-up is a free action within the current player's turn: it advances the
// move counter (so the opponent notices) but does NOT change whose turn it is,
// reset the turn clock, or touch the skip streak.
export async function applyPowerup(id: unknown, playerId: unknown, board: unknown, shields: unknown, powerupType: unknown) {
  const { game, side, pid } = await loadForTurn(id, playerId);
  const type = powerupType === "reroll" || powerupType === "shield" ? powerupType : null;
  if (!type) throw new GameError("Unknown power-up", 400);

  game.board = requireBoard(board);
  game.shields = requireShields(shields);
  game.lastUpdated = Date.now();
  game.moveCount += 1;
  game.lastPowerup = { side, type, moveCount: game.moveCount };

  await save(game);
  return publicView(game, pid);
}

export async function requestRematch(id: unknown, playerId: unknown, board: unknown) {
  const pid = requirePlayerId(playerId);
  const game = await load(id);
  const side = sideOf(game, pid);
  if (!side) throw new GameError("You're not a player in this game", 403);
  if (game.status !== "finished") throw new GameError("This game hasn't finished yet", 409);

  game.rematch[side] = true;
  game.lastUpdated = Date.now();

  // Once both players have opted in, reset for a fresh game.
  if (game.rematch.blue && game.rematch.red) {
    game.board = requireBoard(board);
    game.currentPlayer = "blue";
    game.status = "playing";
    game.winner = undefined;
    game.winReason = null;
    game.lastWord = null;
    game.lastWordPlayer = null;
    game.words = [];
    game.passCount = 0;
    game.moveCount += 1;
    game.round += 1;
    game.rematch = { blue: false, red: false };
    game.shields = [];
    game.lastPowerup = null;
    game.timeouts = { blue: 0, red: 0 };
    game.lastTimeout = null;
    game.turnDeadline = nextDeadline(game, Date.now());
  }

  await save(game);
  return publicView(game, pid);
}

// Summaries of a player's turn-by-turn games for the home screen.
export async function listGames(playerId: unknown) {
  const pid = requirePlayerId(playerId);
  const ids: string[] = (await kv.get(playerGamesKey(pid))) ?? [];
  if (ids.length === 0) return [];

  const raws = await kv.mget(ids.map(gameKey));
  const games = raws.filter(Boolean).map(withDefaults);
  await Promise.all(games.filter(g => applyTimeouts(g)).map(save));

  return games
    .map(game => {
      const yourSide = sideOf(game, pid);
      if (!yourSide) return null;
      return {
        id: game.id,
        mode: game.mode,
        status: game.status,
        currentPlayer: game.currentPlayer,
        yourSide,
        opponentName: game.names[other(yourSide)],
        opponentJoined: Boolean(game.players.red),
        turnDeadline: game.turnDeadline,
        winner: game.winner ?? null,
        winReason: game.winReason,
        lastUpdated: game.lastUpdated,
        pieces: game.board.map(row => row.map((cell: any) => cell?.piece ?? null)),
      };
    })
    .filter(Boolean);
}
