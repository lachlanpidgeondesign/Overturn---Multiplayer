import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8f22fd6d`;

export async function createGame(board: any[][]) {
  const res = await fetch(`${BASE_URL}/game/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`
    },
    body: JSON.stringify({ board })
  });
  return res.json();
}

export async function joinGame(id: string) {
  const res = await fetch(`${BASE_URL}/game/join`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`
    },
    body: JSON.stringify({ id })
  });
  return res.json();
}

export async function getGame(id: string) {
  const res = await fetch(`${BASE_URL}/game/${id}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${publicAnonKey}`
    }
  });
  return res.json();
}

export async function updateGame(id: string, board: any[][], currentPlayer: string, gameOver: boolean, winner?: string) {
  const res = await fetch(`${BASE_URL}/game/move`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`
    },
    body: JSON.stringify({ id, board, currentPlayer, gameOver, winner })
  });
  return res.json();
}
