import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, ChevronRight, Hourglass, Link2, Zap, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import imgImage1 from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";
import NameDialog from "./NameDialog";
import {
  copyText,
  formatTimeLeft,
  getPlayerName,
  inviteUrl,
  listMyGames,
  setPlayerName,
  type GameSummary,
} from "../utils/multiplayer";

interface StartGameScreenProps {
  onPlayLive: () => void;
  onPlayTurnByTurn: () => void;
  onPlayComputer: () => void;
  onOpenGame: (id: string) => void;
}

const DAY_MS = 24 * 60 * 60 * 1000;

// ---- Hero board (desktop) -----------------------------------------------------

const HERO_LETTERS = ["WORDSA", "CLAIMT", "FLIPEN", "TURNOV", "BOARDE", "GRIDLY"];
const HERO_PIECES = ["bb..r.", ".b.rr.", "..bb..", "r.b...", "rr..b.", "......"];

function HeroBoard() {
  return (
    <div className="grid grid-cols-6 gap-3 w-full max-w-[380px] rounded-[24px] bg-[#fcfcfc] p-5 shadow-[0px_3px_0px_0px_rgba(97,69,24,0.2)]" aria-hidden="true">
      {HERO_LETTERS.flatMap((row, r) =>
        row.split("").map((letter, c) => {
          const piece = HERO_PIECES[r][c];
          if (piece === ".") {
            return (
              <div key={`${r}-${c}`} className="aspect-square rounded-full border-2 border-[#e5e7eb] bg-white flex items-center justify-center">
                <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-[#191919]">{letter}</span>
              </div>
            );
          }
          const blue = piece === "b";
          return (
            <div
              key={`${r}-${c}`}
              className={`aspect-square rounded-full border-2 border-[#e5e7eb] flex items-center justify-center ${blue ? "bg-[#e6edf7]" : "bg-[#fce9ed]"}`}
            >
              <div
                className={`w-[80%] h-[80%] rounded-full flex items-center justify-center ${blue ? "bg-[#004db3] shadow-[0px_2px_0px_0px_#002e6b]" : "bg-[#e01c44] shadow-[0px_2px_0px_0px_#861129]"}`}
              >
                <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] text-white">{letter}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ---- Mode cards -----------------------------------------------------------------

function ModeCard({ title, description, Icon, color, tint, onClick }: {
  title: string;
  description: string;
  Icon: LucideIcon;
  color: string;
  tint: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group w-full flex items-center gap-4 rounded-[16px] bg-[#fcfcfc] p-4 text-left border border-[#614518]/15 shadow-[0px_2px_0px_0px_rgba(97,69,24,0.25)] hover:bg-white active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
    >
      <div className="size-[48px] shrink-0 rounded-[12px] flex items-center justify-center" style={{ backgroundColor: tint, color }}>
        <Icon className="size-6" strokeWidth={2.25} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] leading-[22px] text-[#191919]">{title}</p>
        <p className="font-['Inter:Regular',sans-serif] text-[13px] leading-[18px] text-[#666666]">{description}</p>
      </div>
      <ChevronRight className="size-5 shrink-0 text-[#614518]/50 group-hover:text-[#614518] transition-colors" />
    </button>
  );
}

// ---- Your games -----------------------------------------------------------------

function MiniBoard({ pieces }: { pieces: GameSummary["pieces"] }) {
  return (
    <div className="grid grid-cols-6 gap-[2px] shrink-0 size-[46px] rounded-[8px] bg-[#fdeed8] p-[4px]" aria-hidden="true">
      {pieces.flat().map((piece, i) => (
        <div
          key={i}
          className={`rounded-full ${piece === "blue" ? "bg-[#004db3]" : piece === "red" ? "bg-[#e01c44]" : "bg-white"}`}
        />
      ))}
    </div>
  );
}

type Tone = "turn" | "wait" | "win" | "loss" | "draw";

const PILL_STYLES: Record<Tone, string> = {
  turn: "bg-[#004db3] text-white",
  wait: "bg-[#f0e6d2] text-[#614518]",
  win: "bg-[#e6f7ea] text-[#1a7f37]",
  loss: "bg-[#fce9ed] text-[#e01c44]",
  draw: "bg-[#f0f0f0] text-[#666666]",
};

function describeGame(game: GameSummary, now: number): { title: string; detail: string; pill: string | null; tone: Tone } {
  const opponent = game.opponentName || "Opponent";
  if (game.status === "finished") {
    const tone: Tone = game.winner === "tie" ? "draw" : game.winner === game.yourSide ? "win" : "loss";
    const pill = tone === "win" ? "You won" : tone === "loss" ? "You lost" : "Draw";
    const yours = game.pieces.flat().filter(p => p === game.yourSide).length;
    const theirs = game.pieces.flat().filter(p => p && p !== game.yourSide).length;
    const detail = game.winReason === "timeout"
      ? (tone === "win" ? `${opponent} ran out of time` : "You ran out of time")
      : `${yours}–${theirs}`;
    return { title: `vs ${opponent}`, detail, pill, tone };
  }
  if (!game.opponentJoined) {
    return { title: "Waiting for an opponent", detail: "Send the invite link to a friend", pill: null, tone: "wait" };
  }
  const timeLeft = game.turnDeadline ? `${formatTimeLeft(game.turnDeadline - now)} left` : "";
  const yourTurn = game.currentPlayer === game.yourSide;
  return { title: `vs ${opponent}`, detail: timeLeft, pill: yourTurn ? "Your turn" : "Their turn", tone: yourTurn ? "turn" : "wait" };
}

// Your-turn games first (soonest deadline first), then their turn, then open
// invites, then a few recently finished games.
function visibleGames(games: GameSummary[], now: number): GameSummary[] {
  const rank = (g: GameSummary) => (!g.opponentJoined ? 2 : g.currentPlayer === g.yourSide ? 0 : 1);
  const active = games
    .filter(g => g.status !== "finished" && (g.opponentJoined || now - g.lastUpdated < 7 * DAY_MS))
    .sort((a, b) => rank(a) - rank(b) || (a.turnDeadline ?? Infinity) - (b.turnDeadline ?? Infinity));
  const finished = games
    .filter(g => g.status === "finished" && now - g.lastUpdated < 3 * DAY_MS)
    .sort((a, b) => b.lastUpdated - a.lastUpdated)
    .slice(0, 3);
  return [...active, ...finished];
}

function YourGames({ games, now, onOpenGame }: { games: GameSummary[]; now: number; onOpenGame: (id: string) => void }) {
  const yourTurnCount = games.filter(g => g.status !== "finished" && g.opponentJoined && g.currentPlayer === g.yourSide).length;

  async function copyInvite(id: string) {
    const url = inviteUrl(id);
    if (await copyText(url)) toast.success("Invite link copied!");
    else window.prompt("Copy this link to invite your opponent:", url);
  }

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <h2 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] uppercase tracking-[0.06em] text-[#614518]">Your games</h2>
        {yourTurnCount > 0 && (
          <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#004db3]">
            {yourTurnCount} waiting on you
          </span>
        )}
      </div>
      <div className="rounded-[16px] bg-[#fcfcfc] border border-[#614518]/15 shadow-[0px_2px_0px_0px_rgba(97,69,24,0.25)] divide-y divide-[#f0e6d2] overflow-hidden">
        {games.map(game => {
          const { title, detail, pill, tone } = describeGame(game, now);
          return (
            <div key={game.id} className="flex items-center gap-2 pr-3">
              <button
                onClick={() => onOpenGame(game.id)}
                className="flex-1 min-w-0 flex items-center gap-3 p-3 text-left hover:bg-white transition-colors cursor-pointer"
              >
                <MiniBoard pieces={game.pieces} />
                <div className="flex-1 min-w-0">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] leading-[20px] text-[#191919] truncate">{title}</p>
                  <p className="font-['Inter:Regular',sans-serif] text-[13px] leading-[18px] text-[#666666] truncate">{detail}</p>
                </div>
                {pill && (
                  <span className={`shrink-0 rounded-full px-2.5 py-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] ${PILL_STYLES[tone]}`}>
                    {pill}
                  </span>
                )}
              </button>
              {!game.opponentJoined && game.status !== "finished" && (
                <button
                  onClick={() => copyInvite(game.id)}
                  className="shrink-0 flex items-center gap-1.5 rounded-full border-2 border-[#f0e6d2] px-3 py-1.5 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#614518] hover:bg-[#fdeed8] transition-colors cursor-pointer"
                >
                  <Link2 className="size-4" />
                  Copy link
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ---- Screen ---------------------------------------------------------------------

export default function StartGameScreen({ onPlayLive, onPlayTurnByTurn, onPlayComputer, onOpenGame }: StartGameScreenProps) {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [dialog, setDialog] = useState<"turnByTurn" | "rename" | null>(null);
  const [name, setName] = useState(getPlayerName);

  // Load the player's turn-by-turn games, and keep the list fresh while the
  // home screen is open.
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const list = await listMyGames();
      if (!cancelled && list) setGames(list);
    };
    load();
    const refresh = setInterval(load, 30_000);
    const tick = setInterval(() => setNow(Date.now()), 15_000);
    return () => {
      cancelled = true;
      clearInterval(refresh);
      clearInterval(tick);
    };
  }, []);

  const shownGames = visibleGames(games, now);

  function saveName(newName: string) {
    setPlayerName(newName);
    setName(newName);
  }

  return (
    <motion.div
      className="bg-[#f8cd8b] fixed inset-0 z-50 overflow-y-auto"
      data-name="Intro"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="min-h-full w-full max-w-[960px] mx-auto px-4 py-8 md:px-8 md:py-12 md:grid md:grid-cols-2 md:gap-12 md:items-center">
        {/* Brand + hero */}
        <div className="flex flex-col items-center md:items-start gap-4 md:gap-6 mb-8 md:mb-0">
          <div className="flex items-center gap-3 md:hidden">
            <img alt="" src={imgImage1} className="size-[56px] object-cover" />
          </div>
          <div className="hidden md:block w-full">
            <HeroBoard />
          </div>
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <h1 className="font-['Literata:ExtraBold',sans-serif] font-extrabold text-[36px] md:text-[44px] leading-[1.05] text-[#614518]">Overturn</h1>
            <p className="font-['Inter:Regular',sans-serif] text-[15px] leading-[20px] text-[#191919]">
              Drag letters to form words and claim the board
            </p>
          </div>
        </div>

        {/* Play + your games */}
        <div className="flex flex-col gap-6 w-full max-w-[440px] mx-auto md:mx-0">
          {shownGames.length > 0 && <YourGames games={shownGames} now={now} onOpenGame={onOpenGame} />}

          <section className="flex flex-col gap-2">
            <h2 className="px-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] uppercase tracking-[0.06em] text-[#614518]">Play</h2>
            <div className="flex flex-col gap-3">
              <ModeCard
                title="Live"
                description="Play a friend in real time"
                Icon={Zap}
                color="#004db3"
                tint="#e6edf7"
                onClick={onPlayLive}
              />
              <ModeCard
                title="Turn by turn"
                description="Take your time · 1 day per move"
                Icon={Hourglass}
                color="#e01c44"
                tint="#fce9ed"
                onClick={() => setDialog("turnByTurn")}
              />
              <ModeCard
                title="vs Computer"
                description="Practise against Extra, the bot"
                Icon={Bot}
                color="#614518"
                tint="#fdeed8"
                onClick={onPlayComputer}
              />
            </div>
          </section>

          {name && (
            <p className="text-center md:text-left px-1 font-['Inter:Regular',sans-serif] text-[13px] text-[#614518]">
              Playing as <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold">{name}</span>
              {" · "}
              <button onClick={() => setDialog("rename")} className="underline underline-offset-2 hover:text-[#191919] cursor-pointer">
                Change
              </button>
            </p>
          )}
        </div>
      </div>

      <AnimatePresence>
        {dialog === "turnByTurn" && (
          <NameDialog
            title="Turn by turn"
            description={
              <ul className="list-disc pl-5 flex flex-col gap-1">
                <li>You have <strong>1 day</strong> for each move.</li>
                <li>Run out of time once and your turn is skipped. Run out again and you lose.</li>
                <li>Play your first word now, then send the invite link to a friend.</li>
              </ul>
            }
            confirmLabel="Create game"
            onCancel={() => setDialog(null)}
            onConfirm={newName => {
              saveName(newName);
              setDialog(null);
              onPlayTurnByTurn();
            }}
          />
        )}
        {dialog === "rename" && (
          <NameDialog
            title="Change your name"
            confirmLabel="Save"
            onCancel={() => setDialog(null)}
            onConfirm={newName => {
              saveName(newName);
              setDialog(null);
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
