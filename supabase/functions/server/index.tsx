import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

app.use('*', logger(console.log));

app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

app.get("/make-server-8f22fd6d/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-8f22fd6d/game/create", async (c) => {
  try {
    const { board } = await c.req.json();
    const id = crypto.randomUUID().slice(0, 8);
    const gameState = {
      id,
      board,
      currentPlayer: "blue",
      status: "waiting",
      lastUpdated: Date.now()
    };
    await kv.set(`game:${id}`, gameState);
    return c.json({ id });
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/join", async (c) => {
  try {
    const { id } = await c.req.json();
    const game = await kv.get(`game:${id}`);
    if (!game) return c.json({ error: "Game not found" }, 404);
    if (game.status === "waiting") {
      game.status = "playing";
      game.lastUpdated = Date.now();
      await kv.set(`game:${id}`, game);
    }
    return c.json(game);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.get("/make-server-8f22fd6d/game/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const game = await kv.get(`game:${id}`);
    if (!game) return c.json({ error: "Game not found" }, 404);
    return c.json(game);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/move", async (c) => {
  try {
    const { id, board, currentPlayer, gameOver, winner } = await c.req.json();
    const game = await kv.get(`game:${id}`);
    if (!game) return c.json({ error: "Game not found" }, 404);
    game.board = board;
    game.currentPlayer = currentPlayer;
    game.lastUpdated = Date.now();
    if (gameOver) {
      game.status = "finished";
      if (winner) game.winner = winner;
    }
    await kv.set(`game:${id}`, game);
    return c.json(game);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

Deno.serve(app.fetch);
