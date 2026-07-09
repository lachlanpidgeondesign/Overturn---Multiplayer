import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as game from "./game_logic.ts";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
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

// Health check endpoint
app.get("/make-server-8f22fd6d/health", (c) => {
  return c.json({ status: "ok" });
});

// Game routes
app.post("/make-server-8f22fd6d/game/create", async (c) => {
  try {
    const { board } = await c.req.json();
    const id = await game.createGame(board);
    return c.json({ id });
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/join", async (c) => {
  try {
    const { id } = await c.req.json();
    const gameState = await game.joinGame(id);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.get("/make-server-8f22fd6d/game/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const gameState = await game.getGame(id);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/move", async (c) => {
  try {
    const { id, board, currentPlayer, gameOver, winner, lastWord, lastWordPlayer, shields } = await c.req.json();
    const gameState = await game.updateGame(id, board, currentPlayer, gameOver, winner, lastWord, lastWordPlayer, shields);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/skip", async (c) => {
  try {
    const { id, side, currentPlayer, shields } = await c.req.json();
    const gameState = await game.skipTurn(id, side, currentPlayer, shields);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/powerup", async (c) => {
  try {
    const { id, side, board, shields, powerupType } = await c.req.json();
    const gameState = await game.applyPowerup(id, side, board, shields, powerupType);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

app.post("/make-server-8f22fd6d/game/rematch", async (c) => {
  try {
    const { id, side, board } = await c.req.json();
    const gameState = await game.requestRematch(id, side, board);
    if (!gameState) return c.json({ error: "Game not found" }, 404);
    return c.json(gameState);
  } catch (e) {
    console.error(e);
    return c.json({ error: String(e) }, 500);
  }
});

Deno.serve(app.fetch);
