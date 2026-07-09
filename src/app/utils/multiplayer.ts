import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8f22fd6d`;

const authHeaders = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

export async function createGame(board: any[][]): Promise<{ id: string | null }> {
  try {
    const res = await fetch(`${BASE_URL}/game/create`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ board }),
    });
    if (!res.ok) return { id: null };
    const data = await res.json();
    return { id: data?.id ?? null };
  } catch (e) {
    console.error('createGame failed', e);
    return { id: null };
  }
}

export async function joinGame(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/game/join`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('joinGame failed', e);
    return null;
  }
}

export async function getGame(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/game/${id}`, {
      method: 'GET',
      headers: authHeaders,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('getGame failed', e);
    return null;
  }
}

export async function updateGame(
  id: string,
  board: any[][],
  currentPlayer: string,
  gameOver: boolean,
  winner?: string,
  lastWord?: string | null,
  lastWordPlayer?: string | null,
  shields?: any[],
) {
  try {
    const res = await fetch(`${BASE_URL}/game/move`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id, board, currentPlayer, gameOver, winner, lastWord, lastWordPlayer, shields }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('updateGame failed', e);
    return null;
  }
}

// Pass the turn to the opponent when no words can be found. Two consecutive
// skips end the game (handled server-side).
export async function skipTurn(id: string, side: string, currentPlayer: string, shields?: any[]) {
  try {
    const res = await fetch(`${BASE_URL}/game/skip`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id, side, currentPlayer, shields }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('skipTurn failed', e);
    return null;
  }
}

// Apply a board/shield-changing power-up (reroll or shield). Does not change
// whose turn it is; the server just relays the new board + shields plus a note
// so the opponent can be told which power-up was used.
export async function applyPowerup(
  id: string,
  side: string,
  board: any[][],
  shields: any[],
  powerupType: string,
) {
  try {
    const res = await fetch(`${BASE_URL}/game/powerup`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id, side, board, shields, powerupType }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('applyPowerup failed', e);
    return null;
  }
}

// Opt in to a rematch. The game only resets once both players have opted in.
// `board` is the fresh starting board used when the reset happens.
export async function requestRematch(id: string, side: string, board: any[][]) {
  try {
    const res = await fetch(`${BASE_URL}/game/rematch`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id, side, board }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('requestRematch failed', e);
    return null;
  }
}
