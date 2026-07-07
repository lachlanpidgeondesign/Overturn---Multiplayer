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

function ResultsContainer({ blueWords, bluePieces, redWords, redPieces }: Omit<EndGameScreenProps, 'onPlayAgain' | 'onAdmirePuzzle'>) {
  const blueScore = bluePieces;
  const redScore = redPieces;
  const userWon = blueScore > redScore;
  
  const mainMessage = userWon 
    ? `You claimed ${blueScore} pieces and beat Extra!`
    : blueScore === redScore 
    ? `It's a tie! You both claimed ${blueScore} pieces.`
    : `Extra claimed ${redScore} pieces and won!`;
  
  const detailMessage = `You claimed ${bluePieces} piece${bluePieces !== 1 ? 's' : ''}.`;
  
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Results Container">
      <PuzzleInfo />
      <div className="flex flex-col gap-2 w-full">
        <p className="font-['Literata:Bold',sans-serif] font-bold leading-[34px] min-w-full relative shrink-0 text-[#191919] text-[24px] text-center">
          {mainMessage}
        </p>
      </div>
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
        <PlayerCard name="You" words={blueWords} pieces={bluePieces} isBlue={true} />
        <PlayerCard name="Extra" words={redWords} pieces={redPieces} isBlue={false} />
      </div>
    </div>
  );
}

function ButtonsContainer({ onPlayAgain, onAdmirePuzzle }: Pick<EndGameScreenProps, 'onPlayAgain' | 'onAdmirePuzzle'>) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons Container">
      <button 
        onClick={onPlayAgain}
        className="bg-[#926725] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-full hover:bg-[#7a5620] transition-colors cursor-pointer" 
        data-name="Play Button"
      >
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">Play again</p>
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
      />
      <ButtonsContainer 
        onPlayAgain={props.onPlayAgain}
        onAdmirePuzzle={props.onAdmirePuzzle}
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
