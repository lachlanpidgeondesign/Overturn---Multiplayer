import { useState, useEffect, useRef } from "react";
import svgPaths from "./imports/svg-2rxdtt6537";
import imgIcon from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";
import img1Bbbcbaa699841B180F25F5Cfedac4951 from "figma:asset/5a5efc4e50cdc8482cb684b79ff4895576e4f6c8.png";
import { motion, AnimatePresence } from "motion/react";
import EndGameScreen from "./components/EndGameScreen";
import StartGameScreen from "./components/StartGameScreen";
import TutorialScreen from "./components/TutorialScreen";
import NameDialog from "./components/NameDialog";
import { isValidWord } from "./utils/dictionary";
import { generateBoard, randomSeed, poolBoardCells } from "./utils/boardGenerator";
import { trackGameEnd, initializeConsent } from "./utils/analytics";
import {
  createGame,
  joinGame,
  getGame,
  updateGame,
  skipTurn,
  requestRematch,
  applyPowerup,
  inviteUrl,
  copyText,
  formatTimeLeft,
  getPlayerName,
  setPlayerName,
  type GameMode,
} from "./utils/multiplayer";
import {
  DEFAULT_POWERUP_CHARGES,
  POWERUP_LABELS,
  MAX_SHIELD_CELLS,
  SHIELD_DURATION,
  pickFriendlyLetter,
  isCellShielded,
  decrementShields,
  type PowerupType,
  type PowerupCharges,
  type Shield,
} from "./utils/powerups";
import { Lightbulb, Repeat, Shield as ShieldIcon } from "lucide-react";
import { toast, Toaster } from "sonner";

// Game types
type Player = "blue" | "red" | null;
type CellState = {
  letter: string;
  piece: Player;
};

const TUTORIAL_DONE_KEY = "overturn:tutorialDone";

// Power-up charges for turn-by-turn games are kept per game and round, so
// leaving and coming back doesn't refill them.
const chargesKey = (gameId: string, round: number) => `overturn:charges:${gameId}:${round}`;

function loadCharges(gameId: string, round: number): PowerupCharges {
  try {
    const saved = JSON.parse(localStorage.getItem(chargesKey(gameId, round)) ?? "null");
    if (saved && typeof saved.hint === "number") return saved;
  } catch {
    // ignore bad data and fall back to a full set
  }
  return { ...DEFAULT_POWERUP_CHARGES };
}

// Keep ?gameId= in the address bar so a refresh resumes the same game.
function setGameUrl(id: string | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("gameId", id);
  else url.searchParams.delete("gameId");
  window.history.replaceState(null, "", url);
}

// Live countdown for a turn-by-turn deadline.
function TurnClock({ deadline }: { deadline: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <>{formatTimeLeft(deadline - now)}</>;
}

function IcoChevronLeft() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ico-chevron-left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ico-chevron-left">
          <path clipRule="evenodd" d={svgPaths.p62c9900} fill="var(--fill-0, #191919)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PuzzleHeader({ onHowToPlay, onBack }: { onHowToPlay: () => void; onBack: () => void }) {
  return (
    <div className="bg-[#fdeed8] h-[44px] relative shrink-0 w-full" data-name="Puzzle Header">
      <div aria-hidden="true" className="absolute border-[#f8cd8b] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[44px] items-center justify-between px-[12px] py-[8px] relative w-full">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[116px]">
            <button onClick={onBack} aria-label="Back to home" className="p-1 -m-1 rounded-full hover:bg-[#f8cd8b]/50 transition-colors cursor-pointer">
              <IcoChevronLeft />
            </button>
          </div>
          <div className="relative shrink-0 size-[28px]" data-name="Icon">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgIcon} />
          </div>
          <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0 w-[116px]">
            <button 
              onClick={onHowToPlay}
              className="bg-[#fcfcfc] box-border content-stretch flex gap-[6px] h-[28px] items-center px-[10px] py-[6px] relative rounded-[99px] shrink-0 hover:bg-[#f5f5f5] transition-colors"
            >
              <div aria-hidden="true" className="absolute border border-[#f8cd8b] border-solid inset-0 pointer-events-none rounded-[99px]" />
              <div className="relative shrink-0 size-[16px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p1743e780} fill="#191919" />
                </svg>
              </div>
              <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-nowrap">
                <p className="leading-[18px] whitespace-pre">How to play</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GameCell({ 
  letter, 
  piece, 
  isSelected,
  isInSelectedPath,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  row,
  col,
  isAiSelected,
  isHintCell = false,
  isRerollTarget = false,
  isShielded = false,
  isShieldCandidate = false,
  revealDelay = 0,
}: { 
  letter: string; 
  piece: Player; 
  isSelected: boolean;
  isInSelectedPath: boolean;
  isAiSelected: boolean;
  onMouseDown: () => void;
  onMouseEnter: () => void;
  onMouseUp: () => void;
  onTouchStart: () => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
  row: number;
  col: number;
  isHintCell?: boolean;
  isRerollTarget?: boolean;
  isShielded?: boolean;
  isShieldCandidate?: boolean;
  revealDelay?: number;
}) {
  const bgColor = piece === "blue" ? "#e6edf7" : piece === "red" ? "#fce9ed" : "#ffffff";
  const letterTextColor = piece === "blue" ? "text-[#004db3]" : piece === "red" ? "text-[#e01c44]" : "text-[#191919]";

  // Highlight ring, in priority order: active word selection, AI selection,
  // then the various power-up affordances (shield placement, hint, reroll), and
  // finally a persistent subtle ring for cells that are already shielded.
  const ringClass = (isSelected || isInSelectedPath)
    ? "ring-2 ring-[#926725] ring-offset-2"
    : isAiSelected
      ? "ring-2 ring-[#d32f2f] ring-offset-2"
      : isShieldCandidate
        ? "ring-2 ring-[#f5a623] ring-offset-2"
        : isHintCell
          ? "ring-2 ring-[#2e7d32] ring-offset-2"
          : isRerollTarget
            ? "ring-2 ring-[#00897b] ring-offset-2"
            : isShielded
              ? "ring-2 ring-[#f5a623]/60 ring-offset-1"
              : "";
  
  return (
    <motion.div 
      className={`relative cursor-pointer select-none rounded-full ${ringClass}`}
      data-cell={`${row},${col}`}
      style={{
        backgroundColor: bgColor,
        aspectRatio: "1",
        touchAction: "none", // Prevents default touch behaviors like scrolling
        WebkitUserSelect: "none",
        userSelect: "none",
      }}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseUp={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      whileHover={{ scale: piece ? 1 : 1.05 }}
      transition={{ duration: 0.1 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformPerspective: 600 }}
        initial={{ opacity: 0, scale: 0.4, rotateX: -70 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ delay: revealDelay, duration: 0.35, ease: [0.34, 1.4, 0.64, 1] }}
      >
      <div className="absolute inset-0 border-2 border-[#e5e7eb] rounded-full overflow-hidden" data-cell={`${row},${col}`}>
        <div className="flex flex-col items-center justify-center size-full" data-cell={`${row},${col}`}>
          {piece && (
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              data-cell={`${row},${col}`}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.4, type: "spring" }}
            >
              <div 
                className={`${piece === "blue" ? "bg-[#004db3]" : "bg-[#e01c44]"} rounded-full flex items-center justify-center`}
                data-cell={`${row},${col}`}
                style={{ width: "80%", height: "80%", boxShadow: piece === "blue" ? "0px 2px 0px 0px #002e6b" : "0px 2px 0px 0px #861129" }}
              >
                <span className="text-white font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] md:text-[24px]" data-cell={`${row},${col}`}>
                  {letter}
                </span>
              </div>
            </motion.div>
          )}
          {!piece && (
            <span className={`${letterTextColor} font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] md:text-[28px]`} data-cell={`${row},${col}`}>
              {letter}
            </span>
          )}
        </div>
      </div>
      </motion.div>
      {isShielded && (
        <div
          className="absolute -top-1 -right-1 z-20 bg-[#f5a623] rounded-full p-[3px] shadow-sm pointer-events-none"
          data-cell={`${row},${col}`}
        >
          <ShieldIcon className="w-3 h-3 text-white" strokeWidth={2.5} />
        </div>
      )}
    </motion.div>
  );
}

function ScoreCard({ player, pieces, name, isActive = false }: { player: "blue" | "red"; pieces: number; name: string; isActive?: boolean }) {
  const bgColor = player === "blue" ? "bg-[#e6edf7]" : "bg-[#fce9ed]";
  const borderColor = player === "blue" ? "border-[#004db3]" : "border-[#e01c44]";
  const shadowColor = player === "blue" ? "shadow-[0px_2px_0px_0px_#004db3,0px_0px_8px_0px_rgba(0,77,179,0.15)]" : "shadow-[0px_2px_0px_0px_#e01c44]";
  const alignmentClass = player === "blue" ? "items-start" : "items-end";

  return (
    <motion.div 
      className={`basis-0 ${bgColor} grow min-h-px min-w-px relative rounded-[16px] shrink-0 transition-all duration-300 ${isActive ? 'opacity-100 scale-105 z-10 ring-4 ring-offset-2 ring-offset-[#f8cd8b]' : 'opacity-60 scale-95 grayscale-[0.5]'}`}
      style={{
        "--tw-ring-color": player === "blue" ? "rgba(0, 77, 179, 0.4)" : "rgba(224, 28, 68, 0.4)"
      } as React.CSSProperties}
      layout
    >
      <div aria-hidden="true" className={`absolute border ${borderColor} border-solid inset-0 pointer-events-none rounded-[16px] ${shadowColor}`} />
      <div className="flex flex-col justify-center size-full">
        <div className={`box-border content-stretch flex flex-col gap-[8px] ${alignmentClass} justify-center p-[12px] relative w-full`}>
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
            {player === "blue" ? (
              <div className="overflow-clip relative shrink-0 size-[32px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                  <g>
                    <path clipRule="evenodd" d={svgPaths.p1df04380} fill="black" fillRule="evenodd" transform="scale(1.067)" />
                    <path clipRule="evenodd" d={svgPaths.p819fa00} fill="black" fillRule="evenodd" transform="scale(1.067)" />
                  </g>
                </svg>
              </div>
            ) : (
              <div className="pointer-events-none relative rounded-[31.219px] shrink-0 size-[32px]">
                <div aria-hidden="true" className="absolute inset-0 rounded-[31.219px]">
                  <div className="absolute bg-[#ec778f] inset-0 rounded-[31.219px]" />
                  <div className="absolute inset-0 overflow-hidden rounded-[31.219px]">
                    <img alt="" className="absolute h-[150%] left-0 max-w-none top-[2.55%] w-full" src={img1Bbbcbaa699841B180F25F5Cfedac4951} />
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-[#e01c44] border-solid inset-[-1px] rounded-[32.219px]" />
              </div>
            )}
            <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[15px] text-nowrap">
              <p className="leading-[20px] whitespace-pre">{name}</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
            <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
              <p className="leading-[18px] whitespace-pre">Pieces: {pieces}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PowerupButton({
  label,
  Icon,
  charges,
  active,
  disabled,
  onClick,
  color,
}: {
  label: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  charges: number;
  active: boolean;
  disabled: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center gap-1 rounded-[12px] py-2 px-1 border-2 transition-colors ${
        disabled
          ? "border-[#eeeeee] bg-[#f5f5f5] cursor-not-allowed"
          : active
            ? "bg-[#fdeed8] cursor-pointer"
            : "border-[#f0f0f0] bg-white hover:bg-[#faf6ef] cursor-pointer"
      }`}
      style={{
        color: disabled ? "#bbbbbb" : color,
        borderColor: active && !disabled ? color : undefined,
      }}
    >
      <Icon className="w-5 h-5" strokeWidth={2.25} />
      <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px]">{label}</span>
      <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[10px] opacity-80">
        {charges} left
      </span>
    </button>
  );
}

export default function App() {
  const [board, setBoard] = useState<CellState[][]>(() => poolBoardCells());
  // Bumped whenever a brand-new board is generated so the grid cells remount
  // and replay their reveal animation.
  const [boardRevealKey, setBoardRevealKey] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<"blue" | "red">("blue");
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showAdmirePuzzle, setShowAdmirePuzzle] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialCompleted, setTutorialCompleted] = useState(() => localStorage.getItem(TUTORIAL_DONE_KEY) === "1");

  // Multiplayer state
  const [isMultiplayer, setIsMultiplayer] = useState(false);
  const [multiplayerGameId, setMultiplayerGameId] = useState<string | null>(null);
  const [playerSide, setPlayerSide] = useState<"blue" | "red">("blue");
  const [opponentConnected, setOpponentConnected] = useState(false);
  // "live" games are played in one sitting; "async" (turn by turn) games give
  // each player a day per move and can be resumed from the home screen.
  const [onlineMode, setOnlineMode] = useState<GameMode>("live");
  const isAsync = isMultiplayer && onlineMode === "async";
  const [opponentName, setOpponentName] = useState("");
  const opponentLabel = opponentName || "Opponent";
  // When the current turn-by-turn move is due (null for live games).
  const [turnDeadline, setTurnDeadline] = useState<number | null>(null);
  // Set when the server decides the result, e.g. someone ran out of time.
  const [serverWinner, setServerWinner] = useState<"blue" | "red" | "tie" | null>(null);
  const [winReason, setWinReason] = useState<"timeout" | null>(null);
  // A turn-by-turn invite opened by someone who hasn't picked a name yet.
  const [pendingJoin, setPendingJoin] = useState<{ id: string; inviter: string } | null>(null);

  // Rematch coordination (multiplayer): both players must opt in to play again.
  const [rematchRequested, setRematchRequested] = useState(false);
  const [opponentWantsRematch, setOpponentWantsRematch] = useState(false);
  // Track the server's action counter and round so we only react to new,
  // unseen actions from the opponent instead of diffing the whole board.
  const lastMoveCountRef = useRef(0);
  const roundRef = useRef(0);

  // Check for game ID in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get("gameId");
    if (gameId && !gameStarted) {
      handleJoinGame(gameId);
    }
  }, []);

  // Poll for game updates
  useEffect(() => {
    if (!isMultiplayer || !multiplayerGameId) return;

    const interval = setInterval(async () => {
      try {
        const game = await getGame(multiplayerGameId);
        if (!game) return;

        const opponentSide = playerSide === "blue" ? "red" : "blue";
        const theirName = game.names?.[opponentSide] || "";
        const them = theirName || "Opponent";
        setOpponentName(theirName);
        setTurnDeadline(game.turnDeadline ?? null);

        // Opponent connected
        if (game.opponentJoined && !opponentConnected) {
          setOpponentConnected(true);
          toast.success(theirName ? `${theirName} joined the game!` : "Opponent connected!");
        }

        // Reflect the opponent's rematch opt-in on the end screen.
        if (game.rematch) {
          setOpponentWantsRematch(Boolean(game.rematch[opponentSide]));
        }

        // A rematch reset advances the round: start a fresh game for both.
        const serverRound = game.round ?? 0;
        if (serverRound > roundRef.current) {
          startFreshRound(game);
          toast.success("Rematch! New game starting.");
          return;
        }

        // Only react to actions we haven't applied yet.
        if (game.moveCount > lastMoveCountRef.current) {
          lastMoveCountRef.current = game.moveCount;
          applyServerState(game);

          const timeout = game.lastTimeout?.moveCount === game.moveCount ? game.lastTimeout : null;
          // Tell a power-up action apart from a word/skip using lastPowerup.
          const powerupAction = game.lastPowerup?.moveCount === game.moveCount ? game.lastPowerup : null;
          if (timeout) {
            const lost = game.status === "finished";
            if (timeout.side === playerSide) {
              if (lost) toast.error("You ran out of time and lost the game");
              else toast.error("You ran out of time, so your turn was skipped. Next time you'll lose.");
            } else {
              toast(lost ? `${them} ran out of time. You win!` : `${them} ran out of time, so their turn was skipped`);
            }
          } else if (powerupAction) {
            if (powerupAction.side === opponentSide) {
              const label = POWERUP_LABELS[powerupAction.type as PowerupType] ?? "a power-up";
              toast(`${them} used ${label}`);
            }
          } else if (game.lastWordPlayer === opponentSide) {
            if (game.lastWord) {
              toast(`${them} played "${game.lastWord}"`);
            } else {
              toast(`${them} skipped their turn`);
            }
          }
        }

        if (game.status === 'finished' && !gameOver) {
          setServerWinner(game.winner ?? null);
          setWinReason(game.winReason ?? null);
          setGameOver(true);
        }
      } catch (e) {
        console.error("Polling error", e);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isMultiplayer, multiplayerGameId, opponentConnected, gameOver, playerSide]);

  // Copy the shared parts of a server game onto the local board.
  function applyServerState(game: any) {
    setBoard(game.board);
    setCurrentPlayer(game.currentPlayer);
    setShields(Array.isArray(game.shields) ? game.shields : []);
    const words: { word: string; player: "blue" | "red" }[] = Array.isArray(game.words) ? game.words : [];
    setPlayedWords(words);
    setUsedWords(new Set(words.map(w => w.word)));
    if (game.lastWord) {
      setLastValidWord(game.lastWord);
      setLastValidWordPlayer(game.lastWordPlayer);
    }
    setTurnDeadline(game.turnDeadline ?? null);
  }

  // The server rejected an action (for example the turn had already timed
  // out), so reload its version of the game.
  async function resyncFromServer() {
    if (!multiplayerGameId) return;
    const game = await getGame(multiplayerGameId);
    if (!game) {
      toast.error("Couldn't reach the game server. Check your connection.");
      return;
    }
    toast.error("That move didn't go through, so the board has been refreshed");
    lastMoveCountRef.current = game.moveCount ?? lastMoveCountRef.current;
    applyServerState(game);
    if (game.status === "finished") {
      setServerWinner(game.winner ?? null);
      setWinReason(game.winReason ?? null);
      setGameOver(true);
    }
  }

  // Join a game from an invite link, or resume one you're already in. The
  // server recognises returning players, so you always get your own side back.
  async function handleJoinGame(id: string, name?: string) {
    try {
      // First-time visitors to a turn-by-turn invite pick a name before joining.
      if (name === undefined && !getPlayerName()) {
        const preview = await getGame(id);
        if (preview?.mode === "async" && !preview.opponentJoined) {
          setPendingJoin({ id, inviter: preview.names?.blue || "A friend" });
          return;
        }
      }
      if (name) setPlayerName(name);

      const game = await joinGame(id);
      if (!game || game.error) {
        toast.error(game?.error ?? "Game not found or expired");
        setGameUrl(null);
        return;
      }
      const side: "blue" | "red" = game.yourSide ?? "red";
      const opponentSide = side === "blue" ? "red" : "blue";
      const round = game.round ?? 0;

      resetPowerups();
      applyServerState(game);
      if (game.mode === "async") setPowerupCharges(loadCharges(id, round));
      setBoardRevealKey(k => k + 1);
      setIsMultiplayer(true);
      setOnlineMode(game.mode === "async" ? "async" : "live");
      setMultiplayerGameId(id);
      setPlayerSide(side);
      setOpponentName(game.names?.[opponentSide] ?? "");
      setOpponentConnected(Boolean(game.opponentJoined));
      lastMoveCountRef.current = game.moveCount ?? 0;
      roundRef.current = round;
      setSelectedCells([]);
      setCurrentWord("");
      setIsSelecting(false);
      setInvalidWordMessage(null);
      setAiSelectedCells([]);
      setAiIsThinking(false);
      setUserWordsPlayed([]);
      setRematchRequested(Boolean(game.rematch?.[side]));
      setOpponentWantsRematch(Boolean(game.rematch?.[opponentSide]));
      setServerWinner(game.status === "finished" ? game.winner ?? null : null);
      setWinReason(game.winReason ?? null);
      setGameOver(game.status === "finished");
      setShowAdmirePuzzle(false);
      setGameStarted(true);
      setGameUrl(id);
      if (game.mode !== "async") toast.success("Joined game!");
    } catch (e) {
      console.error(e);
      toast.error("Failed to join game");
    }
  }

  async function copyInviteLink(id = multiplayerGameId) {
    if (!id) return;
    const url = inviteUrl(id);
    if (await copyText(url)) toast.success("Invite link copied!");
    else window.prompt("Copy this link to invite your opponent:", url);
  }

  async function handleStartOnlineGame(mode: GameMode) {
    try {
      const newBoard = generateBoard({ seed: randomSeed() });
      const { id } = await createGame(newBoard, mode);
      if (!id) {
        toast.error("Failed to create game. Please try again.");
        return;
      }
      setBoard(newBoard);
      setBoardRevealKey(k => k + 1);
      setCurrentPlayer("blue");
      setIsMultiplayer(true);
      setOnlineMode(mode);
      setMultiplayerGameId(id);
      setPlayerSide("blue");
      setOpponentName("");
      setTurnDeadline(null);
      setServerWinner(null);
      setWinReason(null);
      setLastValidWord(null);
      setLastValidWordPlayer(null);
      lastMoveCountRef.current = 0;
      roundRef.current = 0;
      setPlayedWords([]);
      setUsedWords(new Set());
      resetPowerups();
      setGameStarted(true);
      setOpponentConnected(false);
      setGameUrl(id);

      const url = inviteUrl(id);
      if (await copyText(url)) {
        toast.success(mode === "async"
          ? "Game created and invite link copied. Play your first word whenever you like."
          : "Game created! Link copied — send it to a friend!");
      } else {
        window.prompt("Game created! Copy this link to invite your opponent:", url);
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to create game");
    }
  }

  const [selectedCells, setSelectedCells] = useState<[number, number][]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [currentWord, setCurrentWord] = useState("");
  const [lastValidWord, setLastValidWord] = useState<string | null>(null);
  const [lastValidWordPlayer, setLastValidWordPlayer] = useState<"blue" | "red" | null>(null);
  const [invalidWordMessage, setInvalidWordMessage] = useState<string | null>(null);
  const [usedWords, setUsedWords] = useState<Set<string>>(new Set());
  const [aiIsThinking, setAiIsThinking] = useState(false);
  const [aiSelectedCells, setAiSelectedCells] = useState<[number, number][]>([]);
  const [userWordsPlayed, setUserWordsPlayed] = useState<string[]>([]); // Track user's words for analytics
  // Ordered history of every word played this game, tagged by which side played
  // it, so both players can clearly see each other's entries.
  const [playedWords, setPlayedWords] = useState<{ word: string; player: "blue" | "red" }[]>([]);

  // ---- Power-ups -----------------------------------------------------------
  // Remaining uses of each power-up this game.
  const [powerupCharges, setPowerupCharges] = useState<PowerupCharges>({ ...DEFAULT_POWERUP_CHARGES });
  // Cells currently protected from being overturned, with per-shield timers.
  const [shields, setShields] = useState<Shield[]>([]);
  // Which power-up "mode" is active (waiting for the player to tap a cell), if any.
  const [activePowerup, setActivePowerup] = useState<PowerupType | null>(null);
  // Cells the player has tapped while placing a Shield (before confirming).
  const [shieldSelection, setShieldSelection] = useState<[number, number][]>([]);
  // Cells highlighted by the most recent Hint.
  const [hintCells, setHintCells] = useState<[number, number][]>([]);
  const lastTouchPosition = useRef<{ x: number; y: number } | null>(null);

  // The colour the local human controls. In single-player that is always blue;
  // in multiplayer it is whichever side this client joined as.
  const myColor: "blue" | "red" = isMultiplayer ? playerSide : "blue";

  // Reset all power-up state for a brand-new game/round.
  function resetPowerups() {
    setPowerupCharges({ ...DEFAULT_POWERUP_CHARGES });
    setShields([]);
    setActivePowerup(null);
    setShieldSelection([]);
    setHintCells([]);
  }

  // Initialize Google Analytics consent on app load
  useEffect(() => {
    initializeConsent();
  }, []);

  // Remember power-up charges for turn-by-turn games across visits.
  useEffect(() => {
    if (!isAsync || !multiplayerGameId) return;
    localStorage.setItem(chargesKey(multiplayerGameId, roundRef.current), JSON.stringify(powerupCharges));
  }, [isAsync, multiplayerGameId, powerupCharges]);

  // Set theme color for iOS Safari status bar based on current screen
  useEffect(() => {
    let color = '#fdeed8'; // Default: main game screen (puzzle header color)
    
    if (!gameStarted) {
      color = '#f8cd8b'; // Start screen
    } else if (showTutorial) {
      color = '#fcfcfc'; // Tutorial screen
    } else if (gameOver && !showAdmirePuzzle) {
      color = '#fef7ec'; // End game screen
    }
    
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', color);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = color;
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, [gameStarted, showTutorial, gameOver, showAdmirePuzzle]);

  // Show tutorial automatically when game starts for the first time
  useEffect(() => {
    if (gameStarted && !tutorialCompleted && !showTutorial) {
      setShowTutorial(true);
    }
  }, [gameStarted, tutorialCompleted, showTutorial]);

  // Restart game function
  function restartGame() {
    const newBoard = generateBoard({ seed: randomSeed() });
    setBoard(newBoard);
    setBoardRevealKey(k => k + 1);
    setCurrentPlayer("blue");
    setGameOver(false);
    setShowAdmirePuzzle(false);
    setGameStarted(false); // Go back to start screen
    setSelectedCells([]);
    setCurrentWord("");
    setLastValidWord(null);
    setLastValidWordPlayer(null);
    setInvalidWordMessage(null);
    setUsedWords(new Set());
    setUserWordsPlayed([]); // Reset words played for new game
    setPlayedWords([]);
    resetPowerups();

    // Reset multiplayer state
    setIsMultiplayer(false);
    setMultiplayerGameId(null);
    setOpponentConnected(false);
    setRematchRequested(false);
    setOpponentWantsRematch(false);
    setOnlineMode("live");
    setOpponentName("");
    setTurnDeadline(null);
    setServerWinner(null);
    setWinReason(null);
    lastMoveCountRef.current = 0;
    roundRef.current = 0;

    setGameUrl(null);
  }

  // Shared setup for a fresh single-player game on a freshly generated board.
  function beginLocalGame(seed: string) {
    setBoard(generateBoard({ seed }));
    setBoardRevealKey(k => k + 1);
    setCurrentPlayer("blue");
    setGameOver(false);
    setShowAdmirePuzzle(false);
    setSelectedCells([]);
    setCurrentWord("");
    setIsSelecting(false);
    setLastValidWord(null);
    setLastValidWordPlayer(null);
    setInvalidWordMessage(null);
    setUsedWords(new Set());
    setUserWordsPlayed([]);
    setPlayedWords([]);
    setAiSelectedCells([]);
    setAiIsThinking(false);
    resetPowerups();
    setIsMultiplayer(false);
    setMultiplayerGameId(null);
    setOpponentConnected(false);
    setRematchRequested(false);
    setOpponentWantsRematch(false);
    setOnlineMode("live");
    setOpponentName("");
    setTurnDeadline(null);
    setServerWinner(null);
    setWinReason(null);
    lastMoveCountRef.current = 0;
    roundRef.current = 0;
    setGameStarted(true);
  }

  // Start a game against the computer on a fresh, randomly generated board.
  function handleStartLocalGame() {
    beginLocalGame(randomSeed());
  }

  // Head back to the home screen. Turn-by-turn games are saved on the server,
  // but leaving a live or computer game part-way through abandons it.
  function handleBack() {
    const inProgress = !gameOver && (isMultiplayer ? !isAsync : playedWords.length > 0);
    if (inProgress && !window.confirm("Leave this game? You won't be able to come back to it.")) return;
    restartGame();
  }

  // Reset local state for a fresh multiplayer round after both players opt into
  // a rematch. Keeps the players connected in the same game.
  function startFreshRound(game: any) {
    roundRef.current = game.round ?? roundRef.current;
    lastMoveCountRef.current = game.moveCount ?? 0;
    setBoard(game.board);
    setBoardRevealKey(k => k + 1);
    setCurrentPlayer(game.currentPlayer ?? "blue");
    setTurnDeadline(game.turnDeadline ?? null);
    setServerWinner(null);
    setWinReason(null);
    setGameOver(false);
    setShowAdmirePuzzle(false);
    setSelectedCells([]);
    setCurrentWord("");
    setIsSelecting(false);
    setLastValidWord(null);
    setLastValidWordPlayer(null);
    setInvalidWordMessage(null);
    setUsedWords(new Set());
    setUserWordsPlayed([]);
    setPlayedWords([]);
    setRematchRequested(false);
    setOpponentWantsRematch(false);
    resetPowerups();
  }

  // Skip / pass the current turn when no words can be found.
  function handleSkip() {
    if (gameOver) return;
    // Abandon any in-progress selection or armed power-up.
    setSelectedCells([]);
    setCurrentWord("");
    setIsSelecting(false);
    setActivePowerup(null);
    setShieldSelection([]);

    if (isMultiplayer) {
      if (!multiplayerGameId || currentPlayer !== playerSide) return; // not your turn
      const nextPlayer = playerSide === "blue" ? "red" : "blue";
      // Skipping is a turn: count down the opponent's shields.
      const nextShields = decrementShields(shields, playerSide);
      setShields(nextShields);
      setCurrentPlayer(nextPlayer);
      setLastValidWord(null);
      toast("You skipped your turn");
      skipTurn(multiplayerGameId, nextShields)
        .then(state => {
          if (!state) { resyncFromServer(); return; }
          if (typeof state.moveCount === "number") lastMoveCountRef.current = state.moveCount;
          setTurnDeadline(state.turnDeadline ?? null);
          if (state.status === "finished") {
            const w = bluePieces > redPieces ? "player" : redPieces > bluePieces ? "ai" : "tie";
            trackGameEnd(bluePieces, redPieces, w, userWordsPlayed);
            setGameOver(true);
          }
        })
        .catch(e => console.error(e));
      return;
    }

    // Single-player: pass the turn to the AI.
    if (currentPlayer !== "blue") return;
    setLastValidWord(null);
    toast("You skipped your turn");
    setCurrentPlayer("red");
    setTimeout(() => aiTurn(board), 600);
  }

  // Play again. In multiplayer both players must opt in before the board resets.
  function handlePlayAgain() {
    if (isMultiplayer && multiplayerGameId) {
      const freshBoard = generateBoard({ seed: randomSeed() });
      setRematchRequested(true);
      requestRematch(multiplayerGameId, freshBoard)
        .then(state => {
          if (!state) {
            toast.error("Couldn't reach your opponent. Starting a new game.");
            restartGame();
            return;
          }
          // If the opponent had already opted in, the round advances now.
          if ((state.round ?? 0) > roundRef.current) {
            startFreshRound(state);
            toast.success("Rematch! New game starting.");
          }
        })
        .catch(() => restartGame());
      return;
    }
    restartGame();
  }

  // Check if two cells are adjacent (including diagonals)
  function areAdjacent(cell1: [number, number], cell2: [number, number]): boolean {
    const [r1, c1] = cell1;
    const [r2, c2] = cell2;
    return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1 && !(r1 === r2 && c1 === c2);
  }

  // ---- Power-up actions ----------------------------------------------------

  // True when it's the local player's turn and the game is live, so power-ups
  // may be used. Mirrors the Skip button's gating.
  const canUsePowerups = !gameOver && (
    isMultiplayer
      ? ((opponentConnected || isAsync) && currentPlayer === playerSide)
      : (currentPlayer === "blue" && !aiIsThinking && aiSelectedCells.length === 0)
  );

  // Cancel any in-progress power-up mode and discard a pending shield selection.
  function cancelPowerup() {
    setActivePowerup(null);
    setShieldSelection([]);
  }

  // Toggle a power-up mode. Hint fires immediately; Reroll and Shield arm a
  // tap-mode. Re-tapping the active mode cancels it.
  function activatePowerup(type: PowerupType) {
    if (!canUsePowerups) return;
    if (activePowerup === type) { cancelPowerup(); return; }
    if (powerupCharges[type] <= 0) return;
    // Abandon any in-progress word selection and stale hint.
    setSelectedCells([]);
    setCurrentWord("");
    setIsSelecting(false);
    setHintCells([]);
    if (type === "hint") {
      useHint();
      return;
    }
    setShieldSelection([]);
    setActivePowerup(type);
  }

  // Hint: reveal the shortest currently-playable word. Client-only; free action.
  function useHint() {
    if (powerupCharges.hint <= 0) return;
    const found = findHintWord(board);
    if (!found) {
      toast("No words available right now — try a Reroll or Skip");
      return;
    }
    setHintCells(found.cells);
    setPowerupCharges(prev => ({ ...prev, hint: prev.hint - 1 }));
    toast.success(`Hint: there's a ${found.word.length}-letter word here`);
    window.setTimeout(() => {
      setHintCells(prev => (prev === found.cells ? [] : prev));
    }, 4000);
  }

  // Find the shortest legal word the current player could play right now,
  // respecting the same rules as a real move.
  function findHintWord(currentBoard: CellState[][]): { word: string; cells: [number, number][] } | null {
    const hasClaimedPieces = currentBoard.some(row => row.some(cell => cell.piece !== null));
    const found: { word: string; cells: [number, number][] }[] = [];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        findWordsFromCell(r, c, currentBoard, [], "", found, hasClaimedPieces);
      }
    }
    const legal = found.filter(({ word, cells }) => {
      if (usedWords.has(word)) return false;
      if (!hasClaimedPieces) return true;
      const sharesClaimed = cells.some(([r, c]) => currentBoard[r][c].piece !== null);
      const hasEmpty = cells.some(([r, c]) => currentBoard[r][c].piece === null);
      return sharesClaimed && hasEmpty;
    });
    if (legal.length === 0) return null;
    legal.sort((a, b) => a.word.length - b.word.length);
    return legal[0];
  }

  // Reroll: replace one empty cell's letter with a friendlier one.
  function handleRerollTap(row: number, col: number) {
    if (powerupCharges.reroll <= 0) { cancelPowerup(); return; }
    const cell = board[row][col];
    if (cell.piece !== null) {
      toast("Reroll only works on empty (unclaimed) circles");
      return;
    }
    const newLetter = pickFriendlyLetter(cell.letter);
    const newBoard = board.map(r => r.map(c => ({ ...c })));
    newBoard[row][col].letter = newLetter;
    setBoard(newBoard);
    setPowerupCharges(prev => ({ ...prev, reroll: prev.reroll - 1 }));
    setActivePowerup(null);
    setHintCells([]);
    toast.success(`Rerolled to "${newLetter}"`);
    // Sync the new board to the opponent without ending the turn.
    if (isMultiplayer && multiplayerGameId) {
      applyPowerup(multiplayerGameId, newBoard, shields, "reroll")
        .then(state => {
          if (!state) { resyncFromServer(); return; }
          if (typeof state.moveCount === "number") lastMoveCountRef.current = state.moveCount;
        })
        .catch(e => console.error(e));
    }
  }

  // Shield: toggle one of your own cells in/out of the pending shield selection.
  function toggleShieldCell(row: number, col: number) {
    const cell = board[row][col];
    if (cell.piece !== myColor) {
      toast("Shield only protects your own circles");
      return;
    }
    if (isCellShielded(shields, row, col, myColor)) {
      toast("That circle is already shielded");
      return;
    }
    setShieldSelection(prev => {
      const exists = prev.some(([r, c]) => r === row && c === col);
      if (exists) return prev.filter(([r, c]) => !(r === row && c === col));
      if (prev.length >= MAX_SHIELD_CELLS) {
        toast(`You can shield up to ${MAX_SHIELD_CELLS} circles`);
        return prev;
      }
      return [...prev, [row, col]];
    });
  }

  // Confirm the pending shield selection: lock those cells for the opponent's
  // next couple of turns. Free action — does not end the turn.
  function confirmShield() {
    if (shieldSelection.length === 0) { cancelPowerup(); return; }
    if (powerupCharges.shield <= 0) { cancelPowerup(); return; }
    const newShields: Shield[] = [
      ...shields,
      ...shieldSelection.map(([row, col]) => ({ row, col, owner: myColor, turnsRemaining: SHIELD_DURATION })),
    ];
    const count = shieldSelection.length;
    setShields(newShields);
    setPowerupCharges(prev => ({ ...prev, shield: prev.shield - 1 }));
    setActivePowerup(null);
    setShieldSelection([]);
    toast.success(`Shielded ${count} circle${count > 1 ? "s" : ""}`);
    if (isMultiplayer && multiplayerGameId) {
      applyPowerup(multiplayerGameId, board, newShields, "shield")
        .then(state => {
          if (!state) { resyncFromServer(); return; }
          if (typeof state.moveCount === "number") lastMoveCountRef.current = state.moveCount;
        })
        .catch(e => console.error(e));
    }
  }

  // Handle cell selection
  function handleCellSelect(row: number, col: number) {
    // While a tap-based power-up is armed, taps drive the power-up instead of
    // starting a word.
    if (activePowerup === "reroll") { handleRerollTap(row, col); return; }
    if (activePowerup === "shield") { toggleShieldCell(row, col); return; }

    if (isMultiplayer) {
      if (currentPlayer !== playerSide) return;
    } else {
      if (currentPlayer !== "blue") return;
    }

    const newCell: [number, number] = [row, col];
    
    // Start new selection
    if (selectedCells.length === 0) {
      setHintCells([]);
      setSelectedCells([newCell]);
      setCurrentWord(board[row][col].letter);
      setIsSelecting(true);
    } 
    // Continue selection
    else {
      const lastCell = selectedCells[selectedCells.length - 1];
      
      // Check if backtracking
      if (selectedCells.length > 1 && 
          selectedCells[selectedCells.length - 2][0] === row && 
          selectedCells[selectedCells.length - 2][1] === col) {
        // Remove last cell (backtrack)
        const newSelected = selectedCells.slice(0, -1);
        setSelectedCells(newSelected);
        setCurrentWord(newSelected.map(([r, c]) => board[r][c].letter).join(""));
        return;
      }
      
      // Check if cell is already in path (can't cross own path)
      const alreadySelected = selectedCells.some(([r, c]) => r === row && c === col);
      if (alreadySelected) return;
      
      // Check if adjacent to last cell
      if (areAdjacent(lastCell, newCell)) {
        const newSelected = [...selectedCells, newCell];
        setSelectedCells(newSelected);
        setCurrentWord(newSelected.map(([r, c]) => board[r][c].letter).join(""));
      }
    }
  }

  // Handle selection end
  function handleSelectionEnd() {
    // Ignore while a power-up tap-mode is armed.
    if (activePowerup) return;
    const word = currentWord;
    
    // Check 1: Word must be at least 4 letters
    if (selectedCells.length < 4) {
      setInvalidWordMessage(`Words must be 4+ letters`);
      setTimeout(() => setInvalidWordMessage(null), 2000);
      setSelectedCells([]);
      setCurrentWord("");
      setIsSelecting(false);
      return;
    }
    
    // Check 2: Word cannot be used twice
    if (usedWords.has(word)) {
      setInvalidWordMessage(`"${word}" has already been played`);
      setTimeout(() => setInvalidWordMessage(null), 2000);
      setSelectedCells([]);
      setCurrentWord("");
      setIsSelecting(false);
      return;
    }
    
    // Check 3a: Check for plurals (word ends in S and base word is valid)
    if (!isValidWord(word)) {
      // Check if it's likely a plural
      if (word.endsWith('S') && word.length > 4) {
        const baseWord = word.slice(0, -1);
        if (isValidWord(baseWord)) {
          setInvalidWordMessage(`No plurals allowed`);
          setTimeout(() => setInvalidWordMessage(null), 2000);
          setSelectedCells([]);
          setCurrentWord("");
          setIsSelecting(false);
          return;
        }
      }
      
      // Check 3b: Word must be in dictionary
      setInvalidWordMessage(`"${word}" is not in our word list`);
      setTimeout(() => setInvalidWordMessage(null), 2000);
      setSelectedCells([]);
      setCurrentWord("");
      setIsSelecting(false);
      return;
    }
    
    // Check 4 & 5: After first word, must share claimed cell AND have empty cell
    const hasClaimedPieces = board.some(row => row.some(cell => cell.piece !== null));
    
    if (hasClaimedPieces) {
      const sharesClaimedCell = selectedCells.some(([r, c]) => board[r][c].piece !== null);
      const hasEmptyCell = selectedCells.some(([r, c]) => board[r][c].piece === null);
      
      if (!sharesClaimedCell) {
        setInvalidWordMessage(`Word must overturn at least one existing piece`);
        setTimeout(() => setInvalidWordMessage(null), 2000);
        setSelectedCells([]);
        setCurrentWord("");
        setIsSelecting(false);
        return;
      }
      
      if (!hasEmptyCell) {
        setInvalidWordMessage(`Word must include at least one empty cell`);
        setTimeout(() => setInvalidWordMessage(null), 2000);
        setSelectedCells([]);
        setCurrentWord("");
        setIsSelecting(false);
        return;
      }
    }
    
    // All checks passed - claim cells for player
    const newBoard = board.map(row => row.map(cell => ({ ...cell })));
    const activeColor = isMultiplayer ? playerSide : "blue";
    const opponentColor = activeColor === "blue" ? "red" : "blue";
    
    selectedCells.forEach(([r, c]) => {
      // A word may pass through the opponent's shielded cells, but it cannot
      // overturn them — they keep their owner until the shield expires.
      const protectedByOpponent =
        newBoard[r][c].piece === opponentColor && isCellShielded(shields, r, c, opponentColor);
      if (!protectedByOpponent) newBoard[r][c].piece = activeColor;
    });
    // This move counts down the opponent's shields.
    const nextShields = decrementShields(shields, activeColor);
    setShields(nextShields);
    setBoard(newBoard);
    setLastValidWord(word);
    setLastValidWordPlayer(activeColor);
    setInvalidWordMessage(null);
    
    // Add word to used words
    setUsedWords(prev => new Set(prev).add(word));
    
    // Track user's word for analytics
    setUserWordsPlayed(prev => [...prev, word]);

    // Record the word in the shared history so both players can see it.
    setPlayedWords(prev => [...prev, { word, player: activeColor }]);
    
    if (isMultiplayer && multiplayerGameId) {
      const nextPlayer = activeColor === "blue" ? "red" : "blue";
      // End the game as soon as the grid is completely filled.
      const boardFull = newBoard.every(r => r.every(cell => cell.piece !== null));
      if (boardFull) {
        const blue = newBoard.flat().filter(c => c.piece === "blue").length;
        const red = newBoard.flat().filter(c => c.piece === "red").length;
        const winner = blue > red ? "blue" : red > blue ? "red" : "tie";
        const analyticsWinner = winner === "tie" ? "tie" : winner === playerSide ? "player" : "ai";
        trackGameEnd(blue, red, analyticsWinner, userWordsPlayed);
        setGameOver(true);
      }
      setCurrentPlayer(nextPlayer);
      updateGame(multiplayerGameId, newBoard, boardFull, word, nextShields)
        .then(state => {
          if (!state) { resyncFromServer(); return; }
          if (typeof state.moveCount === "number") lastMoveCountRef.current = state.moveCount;
          setTurnDeadline(state.turnDeadline ?? null);
        })
        .catch(e => console.error(e));
      
      setSelectedCells([]);
      setCurrentWord("");
      setIsSelecting(false);
      return;
    }
    
    // Switch to AI turn
    setCurrentPlayer("red");
    
    // AI turn after short delay
    setTimeout(() => {
      aiTurn(newBoard);
    }, 600);
    
    setSelectedCells([]);
    setCurrentWord("");
    setIsSelecting(false);
  }

  // Simple AI that finds and plays a random valid word
  function aiTurn(currentBoard: CellState[][]) {
    // First check if the grid is full - if so, end the game immediately
    const allClaimed = currentBoard.every(row => row.every(cell => cell.piece !== null));
    if (allClaimed) {
      setTimeout(() => {
        checkGameEnd(currentBoard);
      }, 1000);
      return;
    }
    
    // Check if there are any claimed pieces
    const hasClaimedPieces = currentBoard.some(row => row.some(cell => cell.piece !== null));
    
    // Count empty cells - be more thorough when there are few left
    const emptyCells = currentBoard.flat().filter(cell => cell.piece === null).length;
    const shouldBeExhaustive = emptyCells <= 4; // Search all possibilities when close to game end
    
    // Find all possible words for AI - optimized for speed
    const availableWords: { word: string; cells: [number, number][] }[] = [];
    const seenWords = new Set<string>();
    
    // Search from every cell, but stop early if we find enough valid words (unless near end game)
    let validWordCount = 0;
    const targetValidWords = shouldBeExhaustive ? 1000 : 10; // More thorough search near end
    
    outerLoop: for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        // Try to build words from this starting position using DFS
        findWordsFromCell(r, c, currentBoard, [], "", availableWords, hasClaimedPieces);
        
        // Early termination: check if we have enough valid words
        if (availableWords.length > validWordCount) {
          // Quick filter to count valid words
          const newWords = availableWords.slice(validWordCount);
          const newValidWords = newWords.filter(({ word, cells }) => {
            if (usedWords.has(word) || seenWords.has(word)) return false;
            seenWords.add(word);
            
            if (!hasClaimedPieces) return true;
            
            const hasClaimedCell = cells.some(([r, c]) => currentBoard[r][c].piece !== null);
            const hasEmptyCell = cells.some(([r, c]) => currentBoard[r][c].piece === null);
            return hasClaimedCell && hasEmptyCell;
          });
          
          validWordCount += newValidWords.length;
          
          // Stop searching if we have enough valid options
          if (validWordCount >= targetValidWords) {
            break outerLoop;
          }
        }
      }
    }
    
    // Final filter for valid words
    let validWords = availableWords.filter(({ word, cells }) => {
      if (usedWords.has(word)) return false;
      
      if (!hasClaimedPieces) return true;
      
      const hasClaimedCell = cells.some(([r, c]) => currentBoard[r][c].piece !== null);
      const hasEmptyCell = cells.some(([r, c]) => currentBoard[r][c].piece === null);
      return hasClaimedCell && hasEmptyCell;
    });
    
    // Remove duplicates
    const uniqueWords = new Map<string, { word: string; cells: [number, number][] }>();
    validWords.forEach(item => {
      if (!uniqueWords.has(item.word)) {
        uniqueWords.set(item.word, item);
      }
    });
    validWords = Array.from(uniqueWords.values());
    
    if (validWords.length > 0) {
      // Pick a random word
      const chosen = validWords[Math.floor(Math.random() * validWords.length)];
      
      // Show AI thinking
      setAiIsThinking(true);
      setAiSelectedCells([]);
      
      // Animate AI selecting cells one by one
      setTimeout(() => {
        setAiIsThinking(false);
        const animateSelection = async () => {
          for (let i = 0; i < chosen.cells.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 250));
            setAiSelectedCells(chosen.cells.slice(0, i + 1));
          }
          
          // Wait a bit before claiming
          await new Promise(resolve => setTimeout(resolve, 400));
          
          // Claim cells (respecting any shields the human has placed).
          const newBoard = currentBoard.map(row => row.map(cell => ({ ...cell })));
          chosen.cells.forEach(([r, c]) => {
            const protectedByHuman =
              newBoard[r][c].piece === "blue" && isCellShielded(shields, r, c, "blue");
            if (!protectedByHuman) newBoard[r][c].piece = "red";
          });
          
          setBoard(newBoard);
          setLastValidWord(chosen.word);
          setLastValidWordPlayer("red");
          setUsedWords(prev => new Set(prev).add(chosen.word));
          setPlayedWords(prev => [...prev, { word: chosen.word, player: "red" }]);
          setShields(prev => decrementShields(prev, "red"));
          setAiSelectedCells([]);
          setCurrentPlayer("blue");
          
          // Check for game end after a delay so the user can see the AI's word
          setTimeout(() => {
            checkGameEnd(newBoard);
          }, 1500);
        };
        
        animateSelection();
      }, 800);
    } else {
      // No valid moves for AI - give player a chance to move
      setTimeout(() => {
        setCurrentPlayer("blue");
        // Check if player can move, if not end the game
        setTimeout(() => {
          // Check if player has any valid moves
          const playerHasMove = canPlayerMove(currentBoard);
          if (!playerHasMove) {
            // Neither player can move, end the game
            // Calculate scores
            const blueScore = currentBoard.flat().filter(cell => cell.piece === "blue").length;
            const redScore = currentBoard.flat().filter(cell => cell.piece === "red").length;
            const winner = blueScore > redScore ? "player" : redScore > blueScore ? "ai" : "tie";
            
            // Track game end in Google Analytics
            trackGameEnd(blueScore, redScore, winner, userWordsPlayed);
            
            setGameOver(true);
          }
          // If player has a move, let them continue playing
        }, 1000);
      }, 500);
    }
  }

  // DFS to find words from a cell
  function findWordsFromCell(
    row: number, 
    col: number, 
    board: CellState[][], 
    path: [number, number][], 
    word: string,
    results: { word: string; cells: [number, number][] }[],
    prioritizeValid: boolean = false
  ) {
    // Count empty cells to determine if we should be more exhaustive
    const emptyCells = board.flat().filter(cell => cell.piece === null).length;
    const maxResults = emptyCells <= 4 ? 500 : 100; // More thorough when close to end
    
    // Optimized limits for faster search
    if (path.length >= 8 || results.length >= maxResults) return;
    
    const newPath = [...path, [row, col] as [number, number]];
    const newWord = word + board[row][col].letter;
    
    // Check if valid word of 4+ letters
    if (newWord.length >= 4 && isValidWord(newWord)) {
      // Don't add duplicate words
      if (!results.some(r => r.word === newWord)) {
        results.push({ word: newWord, cells: newPath });
      }
    }
    
    // Continue searching adjacent cells
    if (newWord.length < 8) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          
          if (nr >= 0 && nr < 6 && nc >= 0 && nc < 6) {
            // Check if not already in path
            const inPath = newPath.some(([r, c]) => r === nr && c === nc);
            if (!inPath) {
              findWordsFromCell(nr, nc, board, newPath, newWord, results, prioritizeValid);
            }
          }
        }
      }
    }
  }

  // Check if a specific player can make a valid move
  function canPlayerMove(currentBoard: CellState[][]): boolean {
    const hasClaimedPieces = currentBoard.some(row => row.some(cell => cell.piece !== null));
    
    // Quick search for at least one valid move
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const words: { word: string; cells: [number, number][] }[] = [];
        findWordsFromCell(r, c, currentBoard, [], "", words, hasClaimedPieces);
        
        // Filter for words that haven't been used and follow the rules
        const validWords = words.filter(({ word, cells }) => {
          if (usedWords.has(word)) return false;
          
          if (!hasClaimedPieces) return true;
          
          const hasClaimedCell = cells.some(([r, c]) => currentBoard[r][c].piece !== null);
          const hasEmptyCell = cells.some(([r, c]) => currentBoard[r][c].piece === null);
          return hasClaimedCell && hasEmptyCell;
        });
        
        // If we find at least one valid word, player can move
        if (validWords.length > 0) {
          return true;
        }
      }
    }
    
    return false;
  }

  // Check if game should end
  function checkGameEnd(currentBoard: CellState[][]) {
    // Check if all cells claimed
    const allClaimed = currentBoard.every(row => row.every(cell => cell.piece !== null));
    
    if (allClaimed) {
      // Calculate scores
      const blueScore = currentBoard.flat().filter(cell => cell.piece === "blue").length;
      const redScore = currentBoard.flat().filter(cell => cell.piece === "red").length;
      const winner = blueScore > redScore ? "player" : redScore > blueScore ? "ai" : "tie";
      
      // Track game end in Google Analytics
      trackGameEnd(blueScore, redScore, winner, userWordsPlayed);
      
      setGameOver(true);
      return;
    }
    
    // Check if any valid words can be formed by anyone
    const anyPlayerCanMove = canPlayerMove(currentBoard);
    
    if (!anyPlayerCanMove) {
      // Calculate scores
      const blueScore = currentBoard.flat().filter(cell => cell.piece === "blue").length;
      const redScore = currentBoard.flat().filter(cell => cell.piece === "red").length;
      const winner = blueScore > redScore ? "player" : redScore > blueScore ? "ai" : "tie";
      
      // Track game end in Google Analytics
      trackGameEnd(blueScore, redScore, winner, userWordsPlayed);
      
      setGameOver(true);
    }
  }

  // Handle mouse/touch events for word selection
  const handleMouseDown = (row: number, col: number) => {
    handleCellSelect(row, col);
  };

  const handleMouseEnter = (row: number, col: number) => {
    if (isSelecting) {
      handleCellSelect(row, col);
    }
  };

  const handleMouseUp = () => {
    if (isSelecting) {
      handleSelectionEnd();
    }
  };

  const handleTouchStart = (row: number, col: number, e: React.TouchEvent) => {
    e.preventDefault(); // Prevent scrolling and browser navigation
    e.stopPropagation();
    handleCellSelect(row, col);
    lastTouchPosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isSelecting) return;
    
    const touch = e.touches[0];
    if (!touch) return;
    
    const currentX = touch.clientX;
    const currentY = touch.clientY;
    
    // If we have a last position, interpolate between points
    if (lastTouchPosition.current) {
      const lastX = lastTouchPosition.current.x;
      const lastY = lastTouchPosition.current.y;
      
      // Calculate distance moved
      const dx = currentX - lastX;
      const dy = currentY - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Interpolate along the path with small steps (every 5 pixels)
      const steps = Math.max(1, Math.ceil(distance / 5));
      
      for (let step = 0; step <= steps; step++) {
        const t = step / steps;
        const interpolatedX = lastX + dx * t;
        const interpolatedY = lastY + dy * t;
        
        // Find the cell at this interpolated position
        const element = document.elementFromPoint(interpolatedX, interpolatedY);
        if (!element) continue;
        
        // Traverse up the DOM tree to find the element with data-cell attribute
        let cellData = null;
        let cellElement: Element | null = null;
        let currentElement: Element | null = element;
        let maxDepth = 5;
        
        while (currentElement && maxDepth > 0) {
          cellData = currentElement.getAttribute('data-cell');
          if (cellData) {
            cellElement = currentElement;
            break;
          }
          currentElement = currentElement.parentElement;
          maxDepth--;
        }
        
        if (cellData && cellElement) {
          const [row, col] = cellData.split(',').map(Number);
          if (!isNaN(row) && !isNaN(col)) {
            // Get the bounding rect of the cell to find its center
            const rect = cellElement.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Calculate distance from interpolated point to center
            const dx = Math.abs(interpolatedX - centerX);
            const dy = Math.abs(interpolatedY - centerY);
            
            // Use rectangular hitbox that's taller than it is wide
            const cellRadius = rect.width / 2;
            const horizontalHitbox = cellRadius * 0.7;
            const verticalHitbox = cellRadius * 0.95;
            
            if (dx <= horizontalHitbox && dy <= verticalHitbox) {
              handleCellSelect(row, col);
              // Once we find a valid cell, we can stop interpolating
              break;
            }
          }
        }
      }
    }
    
    // Update last touch position
    lastTouchPosition.current = { x: currentX, y: currentY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault(); // Prevent ghost clicks
    e.stopPropagation();
    if (isSelecting) {
      handleSelectionEnd();
    }
  };

  const bluePieces = board.flat().filter(c => c.piece === "blue").length;
  const redPieces = board.flat().filter(c => c.piece === "red").length;

  // Whether the local player may skip right now (it's their turn and the game
  // is still going). In single-player the AI must not be mid-move.
  const canSkip = !gameOver && (
    isMultiplayer
      ? ((opponentConnected || isAsync) && currentPlayer === playerSide)
      : (currentPlayer === "blue" && !aiIsThinking && aiSelectedCells.length === 0)
  );

  // Show Start Game Screen when game hasn't started yet (Moved to AnimatePresence at the bottom)
  /* if (!gameStarted) ... */

  // Show End Game Screen when game is over
  if (gameOver && !showAdmirePuzzle) {
    return (
      <EndGameScreen
        blueWords={0}
        bluePieces={bluePieces}
        redWords={0}
        redPieces={redPieces}
        onPlayAgain={handlePlayAgain}
        onAdmirePuzzle={() => setShowAdmirePuzzle(true)}
        onHome={isMultiplayer ? restartGame : undefined}
        isMultiplayer={isMultiplayer}
        playerSide={playerSide}
        playedWords={playedWords}
        rematchRequested={rematchRequested}
        opponentWantsRematch={opponentWantsRematch}
        winner={serverWinner}
        winReason={winReason}
        opponentName={opponentName}
      />
    );
  }

  return (
    <div className="bg-[#fcfcfc] min-h-screen flex flex-col">
      <PuzzleHeader onHowToPlay={() => setShowTutorial(true)} onBack={handleBack} />
      
      {showAdmirePuzzle && (
        <div className="bg-[#fdeed8] p-4 border-b border-[#f8cd8b] text-center">
          <div className="max-w-[450px] mx-auto flex flex-col gap-3 items-center">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#191919]">Final Puzzle</p>
            <div className="flex gap-3">
              <button 
                onClick={handlePlayAgain}
                className="bg-[#926725] px-6 py-2 rounded-full text-[#fcfcfc] font-['Inter:Semi_Bold',sans-serif] font-semibold hover:bg-[#7a5620] transition-colors"
              >
                Play Again
              </button>
              <button 
                onClick={() => {
                  setShowAdmirePuzzle(false);
                  setGameOver(true);
                }}
                className="bg-[#fcfcfc] px-6 py-2 rounded-full text-[#191919] font-['Inter:Semi_Bold',sans-serif] font-semibold border-2 border-[#fdeed8] hover:bg-[#f5f5f5] transition-colors"
              >
                Back to Results
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-[450px] mx-auto flex flex-col gap-6">
          {/* Game Board */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-2">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] md:text-[20px] text-[#191919]">
                Drag to form words (4+ letters)
              </p>
              
              {/* Permanent word display area */}
              <div className="min-h-[40px] md:min-h-[48px] flex items-center justify-center">
                {aiSelectedCells.length > 0 ? (
                  <motion.p 
                    className="font-['Inter:Bold',sans-serif] font-bold text-[20px] md:text-[24px] text-[#d32f2f]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {aiSelectedCells.map(([r, c]) => board[r][c].letter).join('')}
                  </motion.p>
                ) : currentWord ? (
                  <motion.p 
                    className="font-['Inter:Bold',sans-serif] font-bold text-[20px] md:text-[24px] text-[#926725]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {currentWord}
                  </motion.p>
                ) : lastValidWord ? (
                  <motion.p 
                    className={`font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] ${lastValidWordPlayer === 'red' ? 'text-[#d32f2f]' : 'text-[#004db3]'}`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✓ {lastValidWord}
                  </motion.p>
                ) : null}
              </div>
            </div>

            <div className="relative w-full max-w-[450px] mx-auto">
              {/* Error message overlay - appears on top of the grid */}
              <AnimatePresence>
                {invalidWordMessage && (
                  <motion.div 
                    className="absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#191919] rounded-full shadow-lg"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-white whitespace-nowrap">
                      {invalidWordMessage}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Connection Lines - Behind the cells */}
              {selectedCells.length > 1 && (
                <svg 
                  className="absolute inset-0 pointer-events-none"
                  style={{ width: '100%', height: '100%', top: 0, left: 0, zIndex: 0 }}
                >
                  {selectedCells.map(([row, col], index) => {
                    if (index === selectedCells.length - 1) return null;
                    
                    const [nextRow, nextCol] = selectedCells[index + 1];
                    const gridElement = document.getElementById('game-grid');
                    const cell1 = document.getElementById(`cell-${row}-${col}`);
                    const cell2 = document.getElementById(`cell-${nextRow}-${nextCol}`);
                    
                    if (!gridElement || !cell1 || !cell2) return null;
                    
                    const gridRect = gridElement.getBoundingClientRect();
                    const rect1 = cell1.getBoundingClientRect();
                    const rect2 = cell2.getBoundingClientRect();
                    
                    // Get center points
                    const centerX1 = rect1.left + rect1.width / 2 - gridRect.left;
                    const centerY1 = rect1.top + rect1.height / 2 - gridRect.top;
                    const centerX2 = rect2.left + rect2.width / 2 - gridRect.left;
                    const centerY2 = rect2.top + rect2.height / 2 - gridRect.top;
                    
                    // Calculate radius (half of cell width)
                    const radius = rect1.width / 2;
                    
                    // Calculate direction vector
                    const dx = centerX2 - centerX1;
                    const dy = centerY2 - centerY1;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    // Calculate unit vector
                    const ux = dx / distance;
                    const uy = dy / distance;
                    
                    // Calculate edge points
                    const x1 = centerX1 + radius * ux;
                    const y1 = centerY1 + radius * uy;
                    const x2 = centerX2 - radius * ux;
                    const y2 = centerY2 - radius * uy;
                    
                    return (
                      <motion.line
                        key={`line-${index}`}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#004db3"
                        strokeWidth="12"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    );
                  })}
                </svg>
              )}
              
              <div 
                id="game-grid"
                className="grid gap-5 md:gap-6 w-full relative"
                style={{ 
                  gridTemplateColumns: "repeat(6, 1fr)", 
                  zIndex: 1,
                  touchAction: "none", // Prevents scrolling and pull-to-refresh
                }}
                onMouseLeave={handleMouseUp}
              >
                {board.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <div 
                      key={`${boardRevealKey}-${rowIndex}-${colIndex}`} 
                      data-cell={`${rowIndex},${colIndex}`} 
                      id={`cell-${rowIndex}-${colIndex}`}
                      className="relative"
                      style={{ touchAction: 'none' }}
                    >
                      <GameCell
                        letter={cell.letter}
                        piece={cell.piece}
                        isSelected={selectedCells.some(([r, c]) => r === rowIndex && c === colIndex)}
                        isInSelectedPath={selectedCells.some(([r, c]) => r === rowIndex && c === colIndex)}
                        isAiSelected={aiSelectedCells.some(([r, c]) => r === rowIndex && c === colIndex)}
                        isHintCell={hintCells.some(([r, c]) => r === rowIndex && c === colIndex)}
                        isRerollTarget={activePowerup === "reroll" && cell.piece === null}
                        isShielded={isCellShielded(shields, rowIndex, colIndex)}
                        isShieldCandidate={shieldSelection.some(([r, c]) => r === rowIndex && c === colIndex)}
                        onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                        onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                        onMouseUp={handleMouseUp}
                        onTouchStart={(e) => handleTouchStart(rowIndex, colIndex, e)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        row={rowIndex}
                        col={colIndex}
                        revealDelay={(rowIndex + colIndex) * 0.04}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Player Scores - Below Grid */}
          <div className="flex flex-col gap-4">
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
              <ScoreCard 
                player="blue" 
                pieces={bluePieces} 
                name={isMultiplayer && playerSide === "red" ? opponentLabel : "You"} 
                isActive={currentPlayer === "blue"}
              />
              <ScoreCard 
                player="red" 
                pieces={redPieces} 
                name={isMultiplayer && playerSide === "red" ? "You" : (isMultiplayer ? opponentLabel : "Extra")} 
                isActive={currentPlayer === "red"}
              />
            </div>
            
            <div className={`rounded-[16px] p-4 border-2 transition-colors duration-300 ${
              (isMultiplayer && !opponentConnected) 
                ? "bg-[#fdeed8] border-[#f8cd8b]" 
                : currentPlayer === "blue" 
                  ? "bg-[#e6edf7] border-[#004db3]/30" 
                  : "bg-[#fce9ed] border-[#e01c44]/30"
            }`}>
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] text-[#191919] text-center">
                {isMultiplayer ? (
                   !opponentConnected ? (
                      <span className="cursor-pointer" onClick={() => copyInviteLink()}>
                        {isAsync && currentPlayer === playerSide
                          ? "Your turn · play your first word, then tap here to copy the invite link"
                          : "Waiting for opponent... Tap to copy link"}
                      </span>
                   ) : (
                      <>
                        {currentPlayer === playerSide ? "Your turn" : `${opponentLabel}'s turn`}
                        {isAsync && turnDeadline && !gameOver && (
                          <span className="font-['Inter:Regular',sans-serif] font-normal text-[#666666]">
                            {" · "}<TurnClock deadline={turnDeadline} /> left
                          </span>
                        )}
                      </>
                   )
                ) : (
                   currentPlayer === "blue" ? "Your turn" : "Extra is thinking..."
                )}
              </p>
            </div>

            {/* Power-ups */}
            <div className="rounded-[16px] p-3 bg-[#fcfcfc] border-2 border-[#f0f0f0]">
              <div className="flex items-center justify-between mb-2">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#666666]">
                  Power-ups
                </p>
                {activePowerup && (
                  <button
                    onClick={cancelPowerup}
                    className="text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#926725] hover:underline"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {activePowerup === "reroll" && (
                <p className="text-[12px] text-[#00897b] font-['Inter:Semi_Bold',sans-serif] font-semibold mb-2 text-center">
                  Tap an empty circle to reroll its letter
                </p>
              )}
              {activePowerup === "shield" && (
                <div className="mb-2 flex flex-col gap-2">
                  <p className="text-[12px] text-[#b26a00] font-['Inter:Semi_Bold',sans-serif] font-semibold text-center">
                    Tap up to {MAX_SHIELD_CELLS} of your circles ({shieldSelection.length}/{MAX_SHIELD_CELLS})
                  </p>
                  <button
                    onClick={confirmShield}
                    disabled={shieldSelection.length === 0}
                    className={`w-full rounded-[12px] py-2 px-3 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] transition-colors ${
                      shieldSelection.length > 0
                        ? "bg-[#f5a623] text-white hover:bg-[#e0951a] cursor-pointer"
                        : "bg-[#f5f5f5] text-[#bbbbbb] cursor-not-allowed"
                    }`}
                  >
                    Confirm shield
                  </button>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                <PowerupButton
                  label="Hint"
                  Icon={Lightbulb}
                  charges={powerupCharges.hint}
                  active={false}
                  disabled={!canUsePowerups || powerupCharges.hint <= 0}
                  onClick={() => activatePowerup("hint")}
                  color="#2e7d32"
                />
                <PowerupButton
                  label="Reroll"
                  Icon={Repeat}
                  charges={powerupCharges.reroll}
                  active={activePowerup === "reroll"}
                  disabled={!canUsePowerups || powerupCharges.reroll <= 0 || !board.some(r => r.some(c => c.piece === null))}
                  onClick={() => activatePowerup("reroll")}
                  color="#00897b"
                />
                <PowerupButton
                  label="Shield"
                  Icon={ShieldIcon}
                  charges={powerupCharges.shield}
                  active={activePowerup === "shield"}
                  disabled={!canUsePowerups || powerupCharges.shield <= 0 || !board.some(r => r.some(c => c.piece === myColor))}
                  onClick={() => activatePowerup("shield")}
                  color="#f5a623"
                />
              </div>
            </div>

            {/* Skip turn — for when no words can be found */}
            <button
              onClick={handleSkip}
              disabled={!canSkip}
              className={`w-full rounded-[16px] py-3 px-4 border-2 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] transition-colors ${
                canSkip
                  ? "bg-[#fcfcfc] border-[#f8cd8b] text-[#926725] hover:bg-[#fdeed8] cursor-pointer"
                  : "bg-[#f5f5f5] border-[#eeeeee] text-[#bbbbbb] cursor-not-allowed"
              }`}
            >
              Can't find a word? Skip turn
            </button>

            {/* Words played — clearly shows both players' entries */}
            {playedWords.length > 0 && (
              <div className="rounded-[16px] p-3 bg-[#fcfcfc] border-2 border-[#f0f0f0]">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#666666] mb-2">
                  Words played
                </p>
                <div className="flex flex-wrap gap-2 max-h-[104px] overflow-y-auto">
                  {[...playedWords].reverse().map((entry, i) => {
                    const isBlue = entry.player === "blue";
                    const who = isMultiplayer
                      ? (entry.player === playerSide ? "You" : opponentLabel)
                      : (isBlue ? "You" : "Extra");
                    return (
                      <span
                        key={`${entry.word}-${playedWords.length - i}`}
                        title={`${who} played ${entry.word}`}
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold border ${
                          isBlue
                            ? "bg-[#e6edf7] text-[#004db3] border-[#004db3]/40"
                            : "bg-[#fce9ed] text-[#e01c44] border-[#e01c44]/40"
                        } ${i === 0 ? "ring-2 ring-offset-1 ring-[#926725]/40" : ""}`}
                      >
                        {entry.word}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Toaster position="top-center" />
      {/* Tutorial Modal */}
      <AnimatePresence>
        {showTutorial && (
          <TutorialScreen
            onComplete={() => {
              setShowTutorial(false);
              setTutorialCompleted(true);
              localStorage.setItem(TUTORIAL_DONE_KEY, "1");
            }}
            onSkip={() => {
              setShowTutorial(false);
              setTutorialCompleted(true);
              localStorage.setItem(TUTORIAL_DONE_KEY, "1");
            }}
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {!gameStarted && (
          <StartGameScreen
            onPlayLive={() => handleStartOnlineGame("live")}
            onPlayTurnByTurn={() => handleStartOnlineGame("async")}
            onPlayComputer={handleStartLocalGame}
            onOpenGame={id => handleJoinGame(id)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pendingJoin && (
          <NameDialog
            title={`${pendingJoin.inviter} invited you to a turn-by-turn game`}
            description={
              <ul className="list-disc pl-5 flex flex-col gap-1">
                <li>You have <strong>1 day</strong> for each move.</li>
                <li>Run out of time once and your turn is skipped. Run out again and you lose.</li>
                <li>Your games appear on the home screen of this browser.</li>
              </ul>
            }
            confirmLabel="Join game"
            onCancel={() => {
              setPendingJoin(null);
              setGameUrl(null);
            }}
            onConfirm={name => {
              const { id } = pendingJoin;
              setPendingJoin(null);
              handleJoinGame(id, name);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}