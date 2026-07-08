import { motion } from "motion/react";
import imgImage1 from "figma:asset/9a840c33ec02cc37afffaa4950a13c8dc1cd8ed2.png";

interface StartGameScreenProps {
  onStartGame: () => void;
  onPlayOnline: () => void;
  onPlayDaily: () => void;
}

function TextContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0 text-center text-nowrap whitespace-pre" data-name="Text Container">
      <p className="font-['Literata:ExtraBold',sans-serif] font-extrabold leading-[41px] relative shrink-0 text-[#614518] text-[40px]">Overturn</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#191919] text-[15px]">Drag letters to form words and claim the board</p>
    </div>
  );
}

function PuzzleStartContainer({ onStartGame, onPlayOnline, onPlayDaily }: StartGameScreenProps) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%]" data-name="Puzzle Start Container">
      <div className="relative shrink-0 size-[150px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <TextContainer />
      <div className="flex flex-col gap-4 items-center">
        <button 
          onClick={onPlayDaily}
          className="bg-[#614518] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-[160px] hover:bg-[#4d3612] transition-colors cursor-pointer" 
          data-name="System Button"
        >
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
            <p className="leading-[20px] whitespace-pre">Daily Challenge</p>
          </div>
        </button>
        <button 
          onClick={onStartGame}
          className="bg-[#191919] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-[160px] hover:bg-[#333333] transition-colors cursor-pointer" 
          data-name="System Button"
        >
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[15px] text-center text-nowrap">
            <p className="leading-[20px] whitespace-pre">Start Local Game</p>
          </div>
        </button>
        <button 
          onClick={onPlayOnline}
          className="bg-[#e6edf7] border-2 border-[#004db3] box-border content-stretch flex gap-[10px] items-center justify-center px-[24px] py-[10px] relative rounded-[50px] shrink-0 w-[160px] hover:bg-[#d0ddf0] transition-colors cursor-pointer" 
          data-name="System Button"
        >
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#004db3] text-[15px] text-center text-nowrap">
            <p className="leading-[20px] whitespace-pre">Play Online</p>
          </div>
        </button>
      </div>
    </div>
  );
}

export default function StartGameScreen({ onStartGame, onPlayOnline, onPlayDaily }: StartGameScreenProps) {
  return (
    <motion.div 
      className="bg-[#f8cd8b] fixed inset-0 z-50 flex items-center justify-center" 
      data-name="Intro"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <PuzzleStartContainer onStartGame={onStartGame} onPlayOnline={onPlayOnline} onPlayDaily={onPlayDaily} />
    </motion.div>
  );
}