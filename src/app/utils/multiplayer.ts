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

export async function updateGame(id: string, board: any[][], currentPlayer: string, gameOver: boolean, winner?: string) {
  try {
    const res = await fetch(`${BASE_URL}/game/move`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ id, board, currentPlayer, gameOver, winner }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.error ? null : data;
  } catch (e) {
    console.error('updateGame failed', e);
    return null;
  }
}
