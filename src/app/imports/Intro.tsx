import imgImage1 from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";

function TextContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0 text-center text-nowrap whitespace-pre" data-name="Text Container">
      <p className="font-['Literata:ExtraBold',sans-serif] font-extrabold leading-[41px] relative shrink-0 text-[#614518] text-[40px]">Reversi Royale</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#191919] text-[15px]">Classic Reversi with a word twise</p>
    </div>
  );
}

function PuzzleStartContainer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%]" data-name="Puzzle Start Container">
      <div className="relative shrink-0 size-[150px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <TextContainer />
      <div className="bg-[#191919] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-[129px]" data-name="System Button">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
          <p className="leading-[20px] whitespace-pre">Start game</p>
        </div>
      </div>
    </div>
  );
}

export default function Intro() {
  return (
    <div className="bg-[#f8cd8b] relative size-full" data-name="Intro">
      <PuzzleStartContainer />
    </div>
  );
}