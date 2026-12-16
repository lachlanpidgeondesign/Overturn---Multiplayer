import svgPaths from "../imports/svg-pry09u5p7l";
import imgImage1 from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";
import img1Bbbcbaa699841B180F25F5Cfedac4951 from "figma:asset/5a5efc4e50cdc8482cb684b79ff4895576e4f6c8.png";

interface EndGameScreenProps {
  blueWords: number;
  bluePieces: number;
  redWords: number;
  redPieces: number;
  onPlayAgain: () => void;
  onAdmirePuzzle: () => void;
  onHome?: () => void;
  isMultiplayer?: boolean;
  playerSide?: "blue" | "red";
  playedWords?: { word: string; player: "blue" | "red" }[];
  rematchRequested?: boolean;
  opponentWantsRematch?: boolean;
  // Set when the server decided the result, e.g. someone ran out of time.
  winner?: "blue" | "red" | "tie" | null;
  winReason?: "timeout" | null;
  opponentName?: string;
}

function Icon() {
  return (
    <div className="bg-[#fdeed8] content-stretch flex gap-[8px] items-center justify-center relative rounded-[99px] shrink-0 size-[128px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border-2 border-[#f8cd8b] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_3px_0px_0px_#f8cd8b]" />
      <div className="relative shrink-0 size-[64px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function PuzzleInfo() {
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Puzzle Info">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">Overturn</p>
      <div className="h-[16px] relative shrink-0 w-0">
        <div className="absolute inset-[-3.13%_-0.5px]" style={{ "--stroke-0": "rgba(102, 102, 102, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 17">
            <path d="M0.5 0.5V16.5" id="Vector 112" stroke="var(--stroke-0, #666666)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">{dateString}</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[4.167%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p1df04380} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p819fa00} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function GgProfile() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32px]" data-name="gg:profile">
      <Group />
    </div>
  );
}

interface PlayerCardProps {
  name: string;
  words: number;
  pieces: number;
  isBlue: boolean;
}

function PlayerCard({ name, words, pieces, isBlue }: PlayerCardProps) {
  const bgColor = isBlue ? "bg-[#e6edf7]" : "bg-[#fce9ed]";
  const borderColor = isBlue ? "border-[#004db3]" : "border-[#e01c44]";
  const shadowColor = isBlue ? "shadow-[0px_2px_0px_0px_#004db3,0px_0px_8px_0px_rgba(0,77,179,0.15)]" : "shadow-[0px_2px_0px_0px_#e01c44]";
  const alignItems = isBlue ? "items-start" : "items-end";
  
  return (
    <div className={`basis-0 ${bgColor} grow min-h-px min-w-px relative rounded-[16px] shrink-0`} data-name="Text + Icon Container">
      <div aria-hidden="true" className={`absolute border ${borderColor} border-solid inset-0 pointer-events-none rounded-[16px] ${shadowColor}`} />
      <div className="flex flex-col justify-center size-full">
        <div className={`box-border content-stretch flex flex-col gap-[8px] ${alignItems} justify-center p-[12px] relative w-full`}>
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
            {isBlue ? (
              <GgProfile />
            ) : (
              <div className="pointer-events-none relative rounded-[31.219px] shrink-0 size-[32px]" data-name="1bbbcbaa-6998-41b1-80f2-5f5cfedac495 1">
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
    </div>
  );
}

function ResultsContainer({ blueWords, bluePieces, redWords, redPieces, isMultiplayer, playerSide, winner, winReason, opponentName: givenOpponentName }: Omit<EndGameScreenProps, 'onPlayAgain' | 'onAdmirePuzzle'>) {
  // Present results from the local player's perspective. In single-player the
  // player is always blue and the opponent is the AI ("Extra").
  const youAreBlue = !isMultiplayer || playerSide !== "red";
  const yourSide = youAreBlue ? "blue" : "red";
  const yourPieces = youAreBlue ? bluePieces : redPieces;
  const theirPieces = youAreBlue ? redPieces : bluePieces;
  const opponentName = isMultiplayer ? (givenOpponentName || "Opponent") : "Extra";
  const youWon = winner ? winner === yourSide : yourPieces > theirPieces;
  const tie = winner ? winner === "tie" : yourPieces === theirPieces;

  const mainMessage = winReason === "timeout"
    ? (youWon ? `${opponentName} ran out of time. You win!` : `You ran out of time. ${opponentName} wins.`)
    : youWon
    ? `You claimed ${yourPieces} pieces and beat ${opponentName}!`
    : tie
    ? `It's a tie! You both claimed ${yourPieces} pieces.`
    : `${opponentName} claimed ${theirPieces} pieces and won!`;

  const blueName = isMultiplayer ? (playerSide === "blue" ? "You" : opponentName) : "You";
  const redName = isMultiplayer ? (playerSide === "red" ? "You" : opponentName) : "Extra";

  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Results Container">
      <PuzzleInfo />
      <div className="flex flex-col gap-2 w-full">
        <p className="font-['Literata:Bold',sans-serif] font-bold leading-[34px] min-w-full relative shrink-0 text-[#191919] text-[24px] text-center">
          {mainMessage}
        </p>
      </div>
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
        <PlayerCard name={blueName} words={blueWords} pieces={bluePieces} isBlue={true} />
        <PlayerCard name={redName} words={redWords} pieces={redPieces} isBlue={false} />
      </div>
    </div>
  );
}

// A compact recap of every word each player claimed during the game.
function PlayedWordsRecap({ playedWords, isMultiplayer, playerSide, opponentName }: Pick<EndGameScreenProps, 'playedWords' | 'isMultiplayer' | 'playerSide' | 'opponentName'>) {
  if (!playedWords || playedWords.length === 0) return null;

  return (
    <div className="w-full rounded-[16px] p-3 bg-[#fcfcfc] border-2 border-[#f0e6d2]" data-name="Played Words Recap">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#666666] mb-2 text-center">
        Words played this game
      </p>
      <div className="flex flex-wrap gap-2 justify-center max-h-[140px] overflow-y-auto">
        {playedWords.map((entry, i) => {
          const isBlue = entry.player === "blue";
          const who = isMultiplayer
            ? (entry.player === playerSide ? "You" : (opponentName || "Opponent"))
            : (isBlue ? "You" : "Extra");
          return (
            <span
              key={`${entry.word}-${i}`}
              title={`${who} played ${entry.word}`}
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold border ${
                isBlue
                  ? "bg-[#e6edf7] text-[#004db3] border-[#004db3]/40"
                  : "bg-[#fce9ed] text-[#e01c44] border-[#e01c44]/40"
              }`}
            >
              {entry.word}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function ButtonsContainer({ onPlayAgain, onAdmirePuzzle, onHome, isMultiplayer, rematchRequested, opponentWantsRematch }: Pick<EndGameScreenProps, 'onPlayAgain' | 'onAdmirePuzzle' | 'onHome' | 'isMultiplayer' | 'rematchRequested' | 'opponentWantsRematch'>) {
  const waiting = Boolean(isMultiplayer && rematchRequested && !opponentWantsRematch);
  const opponentReady = Boolean(isMultiplayer && opponentWantsRematch);

  const playAgainLabel = waiting
    ? "Waiting for opponent…"
    : opponentReady && !rematchRequested
    ? "Accept rematch"
    : "Play again";

  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons Container">
      {isMultiplayer && (opponentReady || rematchRequested) && (
        <div
          className={`w-full rounded-[12px] px-4 py-2 text-center font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] ${
            opponentReady && !rematchRequested
              ? "bg-[#e6f7ea] text-[#1a7f37]"
              : "bg-[#fdeed8] text-[#926725]"
          }`}
        >
          {opponentReady && !rematchRequested
            ? "Your opponent wants a rematch!"
            : "Waiting for your opponent to accept…"}
        </div>
      )}
      <button 
        onClick={waiting ? undefined : onPlayAgain}
        disabled={waiting}
        className={`bg-[#926725] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-full transition-colors ${
          waiting ? "opacity-60 cursor-not-allowed" : "hover:bg-[#7a5620] cursor-pointer"
        }`}
        data-name="Play Button"
      >
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">{playAgainLabel}</p>
        </div>
      </button>
      <button 
        onClick={onAdmirePuzzle}
        className="bg-[#fcfcfc] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-full hover:bg-[#f5f5f5] transition-colors cursor-pointer" 
        data-name="Play Button"
      >
        <div aria-hidden="true" className="absolute border-2 border-[#fdeed8] border-solid inset-0 pointer-events-none rounded-[50px]" />
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">Admire puzzle</p>
        </div>
      </button>
      {onHome && (
        <button
          onClick={onHome}
          className="w-full py-2 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-[#926725] hover:underline cursor-pointer"
        >
          Back to home
        </button>
      )}
    </div>
  );
}

function EndGameResults(props: EndGameScreenProps) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full max-w-[390px]" data-name="End Game Results">
      <Icon />
      <ResultsContainer 
        blueWords={props.blueWords}
        bluePieces={props.bluePieces}
        redWords={props.redWords}
        redPieces={props.redPieces}
        isMultiplayer={props.isMultiplayer}
        playerSide={props.playerSide}
        winner={props.winner}
        winReason={props.winReason}
        opponentName={props.opponentName}
      />
      <PlayedWordsRecap
        playedWords={props.playedWords}
        isMultiplayer={props.isMultiplayer}
        playerSide={props.playerSide}
        opponentName={props.opponentName}
      />
      <ButtonsContainer 
        onPlayAgain={props.onPlayAgain}
        onAdmirePuzzle={props.onAdmirePuzzle}
        onHome={props.onHome}
        isMultiplayer={props.isMultiplayer}
        rematchRequested={props.rematchRequested}
        opponentWantsRematch={props.opponentWantsRematch}
      />
    </div>
  );
}

function EndGameResultsContainer(props: EndGameScreenProps) {
  return (
    <div className="relative shrink-0 w-full" data-name="End Game Results Container">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center pb-[16px] pt-0 px-[16px] relative w-full">
          <EndGameResults {...props} />
        </div>
      </div>
    </div>
  );
}

export default function EndGameScreen(props: EndGameScreenProps) {
  return (
    <div className="bg-[#fef7ec] box-border content-stretch flex flex-col items-center px-0 py-[24px] relative w-full min-h-screen overflow-y-auto" data-name="End game screen">
      <div className="w-full max-w-[390px]">
        <EndGameResultsContainer {...props} />
      </div>
    </div>
  );
}
