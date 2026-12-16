import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8f22fd6d`;

const authHeaders = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

// "live" games are played in one sitting; "async" (turn by turn) games give
// each player a day per move and are listed under "Your games".
export type GameMode = "live" | "async";

// One row in the home screen's "Your games" list.
export interface GameSummary {
  id: string;
  mode: GameMode;
  status: "waiting" | "playing" | "finished";
  currentPlayer: "blue" | "red";
  yourSide: "blue" | "red";
  opponentName: string;
  opponentJoined: boolean;
  turnDeadline: number | null;
  winner: "blue" | "red" | "tie" | null;
  winReason: "timeout" | null;
  lastUpdated: number;
  pieces: ("blue" | "red" | null)[][];
}

// ---- Player identity --------------------------------------------------------
// There are no accounts: each browser gets a random secret id that the server
// uses to know which side you play. Clearing site data loses your games.

const PLAYER_ID_KEY = "overturn:playerId";
const PLAYER_NAME_KEY = "overturn:name";

export function getPlayerId(): string {
  let id = localStorage.getItem(PLAYER_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(PLAYER_ID_KEY, id);
  }
  return id;
}

export function getPlayerName(): string {
  return localStorage.getItem(PLAYER_NAME_KEY) ?? "";
}

export function setPlayerName(name: string) {
  localStorage.setItem(PLAYER_NAME_KEY, name.trim().slice(0, 20));
}

// ---- Requests -----------------------------------------------------------------

// Returns the parsed JSON (which may hold an `error`), or an error object if
// the request itself failed.
async function request(path: string, body?: unknown): Promise<any> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, body === undefined
      ? { method: 'GET', headers: authHeaders }
      : { method: 'POST', headers: authHeaders, body: JSON.stringify(body) });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data) return { error: data?.error ?? `Request failed (${res.status})` };
    return data;
  } catch (e) {
    console.error(`${path} failed`, e);
    return { error: "Couldn't reach the game server" };
  }
}

const orNull = (data: any) => {
  if (data?.error) {
    console.error(data.error);
    return null;
  }
  return data;
};

export async function createGame(board: any[][], mode: GameMode): Promise<{ id: string | null }> {
  const data = await request('/game/create', { board, mode, playerId: getPlayerId(), name: getPlayerName() });
  return { id: data?.id ?? null };
}

// Join (or rejoin) a game. Returns the game with `yourSide`, or `{ error }`.
export function joinGame(id: string) {
  return request('/game/join', { id, playerId: getPlayerId(), name: getPlayerName() });
}

export async function getGame(id: string) {
  return orNull(await request(`/game/${encodeURIComponent(id)}`));
}

// Play a word. The server works out whose turn is next.
export async function updateGame(id: string, board: any[][], gameOver: boolean, lastWord: string, shields: any[]) {
  return orNull(await request('/game/move', { id, playerId: getPlayerId(), board, gameOver, lastWord, shields }));
}

// Pass the turn to the opponent when no words can be found. Two consecutive
// skips end the game (handled server-side).
export async function skipTurn(id: string, shields: any[]) {
  return orNull(await request('/game/skip', { id, playerId: getPlayerId(), shields }));
}

// Apply a board/shield-changing power-up (reroll or shield). Does not change
// whose turn it is; the server just relays the new board + shields plus a note
// so the opponent can be told which power-up was used.
export async function applyPowerup(id: string, board: any[][], shields: any[], powerupType: string) {
  return orNull(await request('/game/powerup', { id, playerId: getPlayerId(), board, shields, powerupType }));
}

// Opt in to a rematch. The game only resets once both players have opted in.
// `board` is the fresh starting board used when the reset happens.
export async function requestRematch(id: string, board: any[][]) {
  return orNull(await request('/game/rematch', { id, playerId: getPlayerId(), board }));
}

export async function listMyGames(): Promise<GameSummary[] | null> {
  const data = orNull(await request('/games/mine', { playerId: getPlayerId() }));
  return data ? data.games : null;
}

// ---- Sharing ------------------------------------------------------------------

// Keeps the full app path (important for GitHub Pages, where the app is served
// from a sub-path like /Overturn---Multiplayer/).
export function inviteUrl(id: string): string {
  const basePath = window.location.pathname.replace(/index\.html?$/, "");
  return `${window.location.origin}${basePath}?gameId=${id}`;
}

// Copy text using the Clipboard API, falling back to execCommand for
// restrictive iframes. Returns false if both fail.
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy approach
  }
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textArea);
  }
}

// "18h 4m", "42m 10s", or "Time's up".
export function formatTimeLeft(ms: number): string {
  if (ms <= 0) return "Time's up";
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m ${seconds}s`;
}
