import svgPaths from "./svg-pry09u5p7l";
import imgImage1 from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";
import img1Bbbcbaa699841B180F25F5Cfedac4951 from "figma:asset/5a5efc4e50cdc8482cb684b79ff4895576e4f6c8.png";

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
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Puzzle Info">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">Reversi Royale</p>
      <div className="h-[16px] relative shrink-0 w-0">
        <div className="absolute inset-[-3.13%_-0.5px]" style={{ "--stroke-0": "rgba(102, 102, 102, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 17">
            <path d="M0.5 0.5V16.5" id="Vector 112" stroke="var(--stroke-0, #666666)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">7 Nov 2025</p>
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

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <GgProfile />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[15px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">You</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Words: x</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-0">
        <div className="absolute inset-[-2.5%_-0.5px]" style={{ "--stroke-0": "rgba(204, 204, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 21">
            <path d="M0.5 0.5V20.5" id="Vector 1" stroke="var(--stroke-0, #CCCCCC)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Pieces: x</p>
      </div>
    </div>
  );
}

function TextIconContainer() {
  return (
    <div className="basis-0 bg-[#e6edf7] grow min-h-px min-w-px relative rounded-[16px] shrink-0" data-name="Text + Icon Container">
      <div aria-hidden="true" className="absolute border border-[#004db3] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#004db3,0px_0px_8px_0px_rgba(0,77,179,0.15)]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start justify-center p-[12px] relative w-full">
          <Frame2 />
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="pointer-events-none relative rounded-[31.219px] shrink-0 size-[32px]" data-name="1bbbcbaa-6998-41b1-80f2-5f5cfedac495 1">
        <div aria-hidden="true" className="absolute inset-0 rounded-[31.219px]">
          <div className="absolute bg-[#ec778f] inset-0 rounded-[31.219px]" />
          <div className="absolute inset-0 overflow-hidden rounded-[31.219px]">
            <img alt="" className="absolute h-[150%] left-0 max-w-none top-[2.55%] w-full" src={img1Bbbcbaa699841B180F25F5Cfedac4951} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e01c44] border-solid inset-[-1px] rounded-[32.219px]" />
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[15px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">Extra</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Words: x</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-0">
        <div className="absolute inset-[-2.5%_-0.5px]" style={{ "--stroke-0": "rgba(204, 204, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 21">
            <path d="M0.5 0.5V20.5" id="Vector 1" stroke="var(--stroke-0, #CCCCCC)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Pieces: x</p>
      </div>
    </div>
  );
}

function TextIconContainer1() {
  return (
    <div className="basis-0 bg-[#fce9ed] grow min-h-px min-w-px relative rounded-[16px] shrink-0" data-name="Text + Icon Container">
      <div aria-hidden="true" className="absolute border border-[#e01c44] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#e01c44]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[12px] relative w-full">
          <Frame />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <TextIconContainer />
      <TextIconContainer1 />
    </div>
  );
}

function ResultsContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Results Container">
      <PuzzleInfo />
      <p className="font-['Literata:Bold',sans-serif] font-bold leading-[34px] min-w-full relative shrink-0 text-[#191919] text-[24px] text-center w-[min-content]">You scored x points and beat Extra!</p>
      <Frame4 />
    </div>
  );
}

function ButtonsContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons Container">
      <div className="bg-[#926725] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-[358px]" data-name="Play Button">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">Play again</p>
        </div>
      </div>
      <div className="bg-[#fcfcfc] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-[358px]" data-name="Play Button">
        <div aria-hidden="true" className="absolute border-2 border-[#fdeed8] border-solid inset-0 pointer-events-none rounded-[50px]" />
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">Admire puzzle</p>
        </div>
      </div>
    </div>
  );
}

function EndGameResults() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-[358px]" data-name="End Game Results">
      <Icon />
      <ResultsContainer />
      <ButtonsContainer />
    </div>
  );
}

function EndGameResultsContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="End Game Results Container">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center pb-[16px] pt-0 px-[16px] relative w-full">
          <EndGameResults />
        </div>
      </div>
    </div>
  );
}

function FeedbackCard() {
  return (
    <div className="bg-[#fcfcfc] relative rounded-[16px] shrink-0 w-full" data-name="Feedback Card">
      <div aria-hidden="true" className="absolute border-2 border-[#fdeed8] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#fdeed8]" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center p-[24px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#333333] text-[0px] text-[16px] text-center text-nowrap whitespace-pre">
            <span>{`Feedback or suggestions? `}</span>
            <span className="[text-underline-position:from-font] decoration-solid font-['Inter:Bold',sans-serif] font-bold underline">Let us know</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function FeedbackContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feedback Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[16px] py-0 relative w-full">
          <FeedbackCard />
        </div>
      </div>
    </div>
  );
}

export default function EndGameScreen() {
  return (
    <div className="bg-[#fef7ec] box-border content-stretch flex flex-col items-start px-0 py-[24px] relative size-full" data-name="End game screen">
      <EndGameResultsContainer />
      <FeedbackContainer />
    </div>
  );
}