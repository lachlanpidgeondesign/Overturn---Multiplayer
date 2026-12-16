import { Hono, type Context } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as game from "./game_logic.ts";

const app = new Hono();

app.use('*', logger(console.log));

app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Wrap a route so known game errors become clean JSON responses and anything
// unexpected is logged without leaking details to the client.
function route(fn: (c: Context, body: any) => Promise<unknown>) {
  return async (c: Context) => {
    try {
      const body = c.req.method === "POST" ? await c.req.json() : null;
      return c.json(await fn(c, body ?? {}));
    } catch (e) {
      if (e instanceof game.GameError) return c.json({ error: e.message }, e.status);
      if (e instanceof SyntaxError) return c.json({ error: "Invalid request" }, 400);
      console.error(e);
      return c.json({ error: "Server error" }, 500);
    }
  };
}

const P = "/make-server-8f22fd6d";

app.get(`${P}/health`, (c) => c.json({ status: "ok" }));

app.post(`${P}/game/create`, route(async (_c, b) => ({
  id: await game.createGame(b.board, b.mode, b.playerId, b.name),
})));

app.post(`${P}/game/join`, route((_c, b) => game.joinGame(b.id, b.playerId, b.name)));

app.get(`${P}/game/:id`, route((c) => game.getGame(c.req.param("id"))));

app.post(`${P}/game/move`, route((_c, b) =>
  game.playWord(b.id, b.playerId, b.board, b.gameOver, b.lastWord, b.shields)
));

app.post(`${P}/game/skip`, route((_c, b) => game.skipTurn(b.id, b.playerId, b.shields)));

app.post(`${P}/game/powerup`, route((_c, b) =>
  game.applyPowerup(b.id, b.playerId, b.board, b.shields, b.powerupType)
));

app.post(`${P}/game/rematch`, route((_c, b) => game.requestRematch(b.id, b.playerId, b.board)));

// POST so the secret player id stays out of URLs and request logs.
app.post(`${P}/games/mine`, route(async (_c, b) => ({ games: await game.listGames(b.playerId) })));

Deno.serve(app.fetch);
