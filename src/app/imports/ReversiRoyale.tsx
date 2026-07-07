import svgPaths from "./svg-2rxdtt6537";
import imgIcon from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";
import img1Bbbcbaa699841B180F25F5Cfedac4951 from "figma:asset/5a5efc4e50cdc8482cb684b79ff4895576e4f6c8.png";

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

function LhContainer() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[116px]" data-name="LH Container">
      <IcoChevronLeft />
    </div>
  );
}

function HowToPlayButton() {
  return (
    <div className="bg-[#fcfcfc] box-border content-stretch flex gap-[6px] h-[28px] items-center px-[10px] py-[6px] relative rounded-[99px] shrink-0" data-name="How to play button">
      <div aria-hidden="true" className="absolute border border-[#f8cd8b] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="relative shrink-0 size-[16px]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(25, 25, 25, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p1743e780} fill="var(--fill-0, #191919)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-nowrap">
        <p className="leading-[18px] whitespace-pre">How to play</p>
      </div>
    </div>
  );
}

function RhContainer() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0 w-[116px]" data-name="RH Container">
      <HowToPlayButton />
    </div>
  );
}

function PuzzleHeader() {
  return (
    <div className="bg-[#fdeed8] h-[44px] relative shrink-0 w-full" data-name="Puzzle Header">
      <div aria-hidden="true" className="absolute border-[#f8cd8b] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[44px] items-center justify-between px-[12px] py-[8px] relative w-full">
          <LhContainer />
          <div className="relative shrink-0 size-[28px]" data-name="Icon">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgIcon} />
          </div>
          <RhContainer />
        </div>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="[grid-area:1_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">s</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="[grid-area:1_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">t</p>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="[grid-area:2_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">a</p>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="[grid-area:2_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">t</p>
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="[grid-area:3_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">p</p>
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="[grid-area:3_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">r</p>
      </div>
    </div>
  );
}

function Cell6() {
  return (
    <div className="[grid-area:4_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">l</p>
      </div>
    </div>
  );
}

function Cell7() {
  return (
    <div className="[grid-area:4_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Cell8() {
  return (
    <div className="[grid-area:5_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">m</p>
      </div>
    </div>
  );
}

function Cell9() {
  return (
    <div className="[grid-area:5_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Cell10() {
  return (
    <div className="[grid-area:6_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">d</p>
      </div>
    </div>
  );
}

function Cell11() {
  return (
    <div className="[grid-area:6_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">a</p>
      </div>
    </div>
  );
}

function Cell12() {
  return (
    <div className="[grid-area:7_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">z</p>
      </div>
    </div>
  );
}

function Cell13() {
  return (
    <div className="[grid-area:7_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">a</p>
      </div>
    </div>
  );
}

function Cell14() {
  return (
    <div className="[grid-area:8_/_1] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">a</p>
      </div>
    </div>
  );
}

function Cell15() {
  return (
    <div className="[grid-area:8_/_2] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">r</p>
      </div>
    </div>
  );
}

function Cell16() {
  return (
    <div className="[grid-area:1_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">o</p>
      </div>
    </div>
  );
}

function Cell17() {
  return (
    <div className="[grid-area:1_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">r</p>
      </div>
    </div>
  );
}

function Cell18() {
  return (
    <div className="[grid-area:1_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">y</p>
      </div>
    </div>
  );
}

function Cell19() {
  return (
    <div className="[grid-area:1_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">p</p>
      </div>
    </div>
  );
}

function Cell20() {
  return (
    <div className="[grid-area:1_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">w</p>
      </div>
    </div>
  );
}

function Cell21() {
  return (
    <div className="[grid-area:1_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">t</p>
      </div>
    </div>
  );
}

function Cell22() {
  return (
    <div className="[grid-area:2_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">c</p>
      </div>
    </div>
  );
}

function Cell23() {
  return (
    <div className="[grid-area:2_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">d</p>
      </div>
    </div>
  );
}

function Cell24() {
  return (
    <div className="[grid-area:2_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Cell25() {
  return (
    <div className="[grid-area:2_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">u</p>
      </div>
    </div>
  );
}

function Cell26() {
  return (
    <div className="[grid-area:2_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">g</p>
      </div>
    </div>
  );
}

function Cell27() {
  return (
    <div className="[grid-area:2_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">r</p>
      </div>
    </div>
  );
}

function Cell28() {
  return (
    <div className="[grid-area:3_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">o</p>
      </div>
    </div>
  );
}

function Option() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-center left-0 rounded-[99px] size-[36px] top-0" data-name="Option">
      <div aria-hidden="true" className="absolute border-[#f3ac3d] border-[3px] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center uppercase w-full">
        <p className="leading-[normal]">O</p>
      </div>
    </div>
  );
}

function OptionContainer() {
  return (
    <div className="overflow-clip relative shrink-0 size-[36px]" data-name="Option Container">
      <Option />
    </div>
  );
}

function Cell29() {
  return (
    <div className="[grid-area:3_/_4] aspect-[29.8333/29.8333] bg-[#fef7ec] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <OptionContainer />
    </div>
  );
}

function Cell30() {
  return (
    <div className="[grid-area:3_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">f</p>
      </div>
    </div>
  );
}

function Cell31() {
  return (
    <div className="[grid-area:3_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">z</p>
      </div>
    </div>
  );
}

function Cell32() {
  return (
    <div className="[grid-area:3_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">j</p>
      </div>
    </div>
  );
}

function Cell33() {
  return (
    <div className="[grid-area:3_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Option1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-center left-0 rounded-[99px] size-[36px] top-0" data-name="Option">
      <div aria-hidden="true" className="absolute border-[#f3ac3d] border-[3px] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center uppercase w-full">
        <p className="leading-[normal]">N</p>
      </div>
    </div>
  );
}

function OptionContainer1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[36px]" data-name="Option Container">
      <Option1 />
    </div>
  );
}

function Cell34() {
  return (
    <div className="[grid-area:4_/_3] aspect-[29.8333/29.8333] bg-[#fef7ec] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <OptionContainer1 />
    </div>
  );
}

function Piece() {
  return (
    <div className="absolute bg-[#e01c44] content-stretch flex flex-col gap-[8px] items-center justify-center left-[-0.13px] rounded-[99px] size-[36px] top-0" data-name="Piece">
      <div aria-hidden="true" className="absolute border border-[#861129] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_0px_0px_#861129]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-white uppercase w-full">
        <p className="leading-[normal]">O</p>
      </div>
    </div>
  );
}

function PieceContainer() {
  return (
    <div className="h-[38px] relative shrink-0 w-[36px]" data-name="Piece Container">
      <Piece />
    </div>
  );
}

function Cell35() {
  return (
    <div className="[grid-area:4_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <PieceContainer />
    </div>
  );
}

function Piece1() {
  return (
    <div className="absolute bg-[#004db3] content-stretch flex flex-col gap-[8px] items-center justify-center left-[-0.13px] rounded-[99px] size-[36px] top-0" data-name="Piece">
      <div aria-hidden="true" className="absolute border border-[#002e6b] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_0px_0px_#002e6b]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-white uppercase w-full">
        <p className="leading-[normal]">P</p>
      </div>
    </div>
  );
}

function PieceContainer1() {
  return (
    <div className="h-[38px] relative shrink-0 w-[36px]" data-name="Piece Container">
      <Piece1 />
    </div>
  );
}

function Cell36() {
  return (
    <div className="[grid-area:4_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <PieceContainer1 />
    </div>
  );
}

function Cell37() {
  return (
    <div className="[grid-area:4_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">z</p>
      </div>
    </div>
  );
}

function Cell38() {
  return (
    <div className="[grid-area:4_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">r</p>
      </div>
    </div>
  );
}

function Cell39() {
  return (
    <div className="[grid-area:4_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">n</p>
      </div>
    </div>
  );
}

function Cell40() {
  return (
    <div className="[grid-area:5_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">d</p>
      </div>
    </div>
  );
}

function Piece2() {
  return (
    <div className="absolute bg-[#004db3] content-stretch flex flex-col gap-[8px] items-center justify-center left-[-0.13px] rounded-[99px] size-[36px] top-0" data-name="Piece">
      <div aria-hidden="true" className="absolute border border-[#002e6b] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_0px_0px_#002e6b]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-white uppercase w-full">
        <p className="leading-[normal]">I</p>
      </div>
    </div>
  );
}

function PieceContainer2() {
  return (
    <div className="h-[38px] relative shrink-0 w-[36px]" data-name="Piece Container">
      <Piece2 />
    </div>
  );
}

function Cell41() {
  return (
    <div className="[grid-area:5_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <PieceContainer2 />
    </div>
  );
}

function Piece3() {
  return (
    <div className="absolute bg-[#e01c44] content-stretch flex flex-col gap-[8px] items-center justify-center left-[-0.13px] rounded-[99px] size-[36px] top-0" data-name="Piece">
      <div aria-hidden="true" className="absolute border border-[#861129] border-solid inset-0 pointer-events-none rounded-[99px] shadow-[0px_2px_0px_0px_#861129]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-white uppercase w-full">
        <p className="leading-[normal]">A</p>
      </div>
    </div>
  );
}

function PieceContainer3() {
  return (
    <div className="h-[38px] relative shrink-0 w-[36px]" data-name="Piece Container">
      <Piece3 />
    </div>
  );
}

function Cell42() {
  return (
    <div className="[grid-area:5_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <PieceContainer3 />
    </div>
  );
}

function Option2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-center left-0 rounded-[99px] size-[36px] top-0" data-name="Option">
      <div aria-hidden="true" className="absolute border-[#f3ac3d] border-[3px] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center uppercase w-full">
        <p className="leading-[normal]">L</p>
      </div>
    </div>
  );
}

function OptionContainer2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[36px]" data-name="Option Container">
      <Option2 />
    </div>
  );
}

function Cell43() {
  return (
    <div className="[grid-area:5_/_6] aspect-[29.8333/29.8333] bg-[#fef7ec] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <OptionContainer2 />
    </div>
  );
}

function Cell44() {
  return (
    <div className="[grid-area:5_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">u</p>
      </div>
    </div>
  );
}

function Cell45() {
  return (
    <div className="[grid-area:5_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">d</p>
      </div>
    </div>
  );
}

function Cell46() {
  return (
    <div className="[grid-area:6_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">i</p>
      </div>
    </div>
  );
}

function Cell47() {
  return (
    <div className="[grid-area:6_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">l</p>
      </div>
    </div>
  );
}

function Option3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-center left-0 rounded-[99px] size-[36px] top-0" data-name="Option">
      <div aria-hidden="true" className="absolute border-[#f3ac3d] border-[3px] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center uppercase w-full">
        <p className="leading-[normal]">Y</p>
      </div>
    </div>
  );
}

function OptionContainer3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[36px]" data-name="Option Container">
      <Option3 />
    </div>
  );
}

function Cell48() {
  return (
    <div className="[grid-area:6_/_5] aspect-[29.8333/29.8333] bg-[#fef7ec] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <OptionContainer3 />
    </div>
  );
}

function Cell49() {
  return (
    <div className="[grid-area:6_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Cell50() {
  return (
    <div className="[grid-area:6_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">x</p>
      </div>
    </div>
  );
}

function Cell51() {
  return (
    <div className="[grid-area:6_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">y</p>
      </div>
    </div>
  );
}

function Cell52() {
  return (
    <div className="[grid-area:7_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">b</p>
      </div>
    </div>
  );
}

function Cell53() {
  return (
    <div className="[grid-area:7_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">c</p>
      </div>
    </div>
  );
}

function Cell54() {
  return (
    <div className="[grid-area:7_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">d</p>
      </div>
    </div>
  );
}

function Cell55() {
  return (
    <div className="[grid-area:7_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">s</p>
      </div>
    </div>
  );
}

function Cell56() {
  return (
    <div className="[grid-area:7_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">f</p>
      </div>
    </div>
  );
}

function Cell57() {
  return (
    <div className="[grid-area:7_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">g</p>
      </div>
    </div>
  );
}

function Cell58() {
  return (
    <div className="[grid-area:8_/_3] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">t</p>
      </div>
    </div>
  );
}

function Cell59() {
  return (
    <div className="[grid-area:8_/_4] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">i</p>
      </div>
    </div>
  );
}

function Cell60() {
  return (
    <div className="[grid-area:8_/_5] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">c</p>
      </div>
    </div>
  );
}

function Cell61() {
  return (
    <div className="[grid-area:8_/_6] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">l</p>
      </div>
    </div>
  );
}

function Cell62() {
  return (
    <div className="[grid-area:8_/_7] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">e</p>
      </div>
    </div>
  );
}

function Cell63() {
  return (
    <div className="[grid-area:8_/_8] aspect-[29.8333/29.8333] bg-[#fcfcfc] content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#666666] border-[1.119px] border-solid inset-[-0.559px] pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[20px] text-center text-nowrap uppercase">
        <p className="leading-[normal] whitespace-pre">h</p>
      </div>
    </div>
  );
}

function GridContainer() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Grid Container">
      <div className="grid grid-cols-[repeat(8,_minmax(0px,_1fr))] grid-rows-[repeat(8,_minmax(0px,_1fr))] overflow-clip relative rounded-[inherit] size-full">
        <Cell />
        <Cell1 />
        <Cell2 />
        <Cell3 />
        <Cell4 />
        <Cell5 />
        <Cell6 />
        <Cell7 />
        <Cell8 />
        <Cell9 />
        <Cell10 />
        <Cell11 />
        <Cell12 />
        <Cell13 />
        <Cell14 />
        <Cell15 />
        <Cell16 />
        <Cell17 />
        <Cell18 />
        <Cell19 />
        <Cell20 />
        <Cell21 />
        <Cell22 />
        <Cell23 />
        <Cell24 />
        <Cell25 />
        <Cell26 />
        <Cell27 />
        <Cell28 />
        <Cell29 />
        <Cell30 />
        <Cell31 />
        <Cell32 />
        <Cell33 />
        <Cell34 />
        <Cell35 />
        <Cell36 />
        <Cell37 />
        <Cell38 />
        <Cell39 />
        <Cell40 />
        <Cell41 />
        <Cell42 />
        <Cell43 />
        <Cell44 />
        <Cell45 />
        <Cell46 />
        <Cell47 />
        <Cell48 />
        <Cell49 />
        <Cell50 />
        <Cell51 />
        <Cell52 />
        <Cell53 />
        <Cell54 />
        <Cell55 />
        <Cell56 />
        <Cell57 />
        <Cell58 />
        <Cell59 />
        <Cell60 />
        <Cell61 />
        <Cell62 />
        <Cell63 />
      </div>
      <div aria-hidden="true" className="absolute border-[#191919] border-[3px] border-solid inset-[-1.5px] pointer-events-none rounded-[5.5px] shadow-[0px_3px_0px_0px_#191919]" />
    </div>
  );
}

function WordSearchContainer() {
  return (
    <div className="absolute box-border content-stretch flex gap-[8px] h-[382px] items-center left-0 pb-[8px] pt-[16px] px-[16px] top-0 w-[390px]" data-name="Word Search Container">
      <GridContainer />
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
        <p className="leading-[18px] whitespace-pre">Words: 0</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-0">
        <div className="absolute inset-[-2.5%_-0.5px]" style={{ "--stroke-0": "rgba(204, 204, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 21">
            <path d="M0.5 0.5V20.5" id="Vector 1" stroke="var(--stroke-0, #CCCCCC)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Pieces: 2</p>
      </div>
    </div>
  );
}

function TextIconContainer() {
  return (
    <div className="basis-0 bg-[#e6edf7] grow min-h-px min-w-px relative rounded-[16px] shrink-0" data-name="Text + Icon Container">
      <div aria-hidden="true" className="absolute border-2 border-[#004db3] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#004db3,0px_0px_8px_0px_rgba(0,77,179,0.15)]" />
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
        <p className="leading-[18px] whitespace-pre">Words: 0</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-0">
        <div className="absolute inset-[-2.5%_-0.5px]" style={{ "--stroke-0": "rgba(204, 204, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 21">
            <path d="M0.5 0.5V20.5" id="Vector 1" stroke="var(--stroke-0, #CCCCCC)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#191919] text-[13px] text-center text-nowrap">
        <p className="leading-[18px] whitespace-pre">Pieces: 2</p>
      </div>
    </div>
  );
}

function TextIconContainer1() {
  return (
    <div className="basis-0 bg-[#fce9ed] grow min-h-px min-w-px relative rounded-[16px] shrink-0" data-name="Text + Icon Container">
      <div aria-hidden="true" className="absolute border border-[#fce9ed] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#ec778f]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[12px] relative w-full">
          <Frame />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function PlayerInfo() {
  return (
    <div className="absolute box-border content-stretch flex gap-[16px] items-center left-0 pb-[8px] pt-[12px] px-[16px] top-[382px] w-[390px]" data-name="Player Info">
      <TextIconContainer />
      <TextIconContainer1 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[486px] left-0 top-0 w-[390px]" data-name="Container 1">
      <WordSearchContainer />
      <PlayerInfo />
    </div>
  );
}

function WordContainer() {
  return (
    <div className="bg-neutral-100 relative rounded-[16px] shrink-0 w-full" data-name="Word Container">
      <div aria-hidden="true" className="absolute border-2 border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center px-[16px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">???</p>
        </div>
      </div>
    </div>
  );
}

function WordListContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Word List Container">
      {[...Array(7).keys()].map((_, i) => (
        <WordContainer key={i} />
      ))}
    </div>
  );
}

function WordListCard() {
  return (
    <div className="basis-0 bg-[#fcfcfc] grow min-h-px min-w-px relative rounded-[16px] shrink-0" data-name="Word List Card">
      <div aria-hidden="true" className="absolute border-2 border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_0px_0px_#fdeed8]" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center p-[16px] relative w-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#333333] text-[16px] text-center text-nowrap whitespace-pre">Newspaper Words</p>
          <WordListContainer />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute box-border content-stretch flex gap-[8px] items-center left-0 pb-[16px] pt-[8px] px-[16px] top-[486px] w-[390px]" data-name="Container 2">
      <WordListCard />
    </div>
  );
}

function Body() {
  return (
    <div className="h-[966px] relative shrink-0 w-[390px]" data-name="Body">
      <Container />
      <Container1 />
    </div>
  );
}

export default function ReversiRoyale() {
  return (
    <div className="bg-[#fcfcfc] content-stretch flex flex-col items-end relative size-full" data-name="Reversi Royale">
      <PuzzleHeader />
      <Body />
    </div>
  );
}