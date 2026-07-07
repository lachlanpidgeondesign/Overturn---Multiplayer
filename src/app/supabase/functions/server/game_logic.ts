import * as kv from './kv_store.tsx';

export interface GameState {
  id: string;
  board: any[][];
  currentPlayer: "blue" | "red";
  status: "waiting" | "playing" | "finished";
  winner?: "blue" | "red" | "tie";
  lastUpdated: number;
}

export async function createGame(initialBoard: any[][]): Promise<string> {
  const id = crypto.randomUUID().slice(0, 8);
  const gameState: GameState = {
    id,
    board: initialBoard,
    currentPlayer: "blue",
    status: "waiting",
    lastUpdated: Date.now()
  };
  await kv.set(`game:${id}`, gameState);
  return id;
}

export async function joinGame(id: string): Promise<GameState | null> {
  const game = await kv.get(`game:${id}`);
  if (!game) return null;

  if (game.status === "waiting") {
    game.status = "playing";
    game.lastUpdated = Date.now();
    await kv.set(`game:${id}`, game);
  }
  return game;
}

export async function getGame(id: string): Promise<GameState | null> {
  return await kv.get(`game:${id}`);
}

export async function updateGame(
  id: string, 
  board: any[][], 
  currentPlayer: "blue" | "red", 
  gameOver: boolean, 
  winner?: string
): Promise<GameState | null> {
  const game = await kv.get(`game:${id}`);
  if (!game) return null;

  game.board = board;
  game.currentPlayer = currentPlayer;
  game.lastUpdated = Date.now();
  if (gameOver) {
    game.status = "finished";
    if (winner) game.winner = winner as any;
  }
  
  await kv.set(`game:${id}`, game);
  return game;
}
