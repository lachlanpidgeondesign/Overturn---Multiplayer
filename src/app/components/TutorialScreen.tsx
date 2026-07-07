import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import extraImage from "figma:asset/5a5efc4e50cdc8482cb684b79ff4895576e4f6c8.png";
import HugeiconsTap from "../imports/HugeiconsTap03";

interface TutorialScreenProps {
  onComplete: () => void;
  onSkip: () => void;
}

// Tutorial grid - 6x6 from requirements
const TUTORIAL_GRID = [
  ["S", "T", "A", "R", "E", "D"],
  ["P", "A", "T", "H", "S", "I"],
  ["E", "C", "H", "O", "E", "S"],
  ["L", "I", "N", "E", "S", "T"],
  ["L", "O", "V", "E", "R", "S"],
  ["S", "E", "E", "D", "E", "D"],
];

// Hand cursor component with tap/drag animations
function HandCursor({ 
  x, 
  y, 
  show, 
  isTapping = false,
  isDragging = false 
}: { 
  x: number; 
  y: number; 
  show: boolean;
  isTapping?: boolean;
  isDragging?: boolean;
}) {
  if (!show) return null;
  
  return (
    <motion.div
      className="absolute pointer-events-none z-50"
      style={{
        left: x,
        top: y,
        width: "32px",
        height: "32px",
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: 1, 
        scale: isTapping ? 0.85 : 1,
      }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ 
        opacity: { duration: 0.2 },
        scale: { duration: 0.15 }
      }}
    >
      <HugeiconsTap />
    </motion.div>
  );
}


// Mini grid cell for demonstrations
function DemoCell({ 
  letter, 
  piece, 
  highlight = false, 
  size = 50,
  isSelected = false,
  pulse = false,
  shake = false,
  redOutline = false,
  glow = false
}: { 
  letter: string; 
  piece: "blue" | "red" | null; 
  highlight?: boolean; 
  size?: number;
  isSelected?: boolean;
  pulse?: boolean;
  shake?: boolean;
  redOutline?: boolean;
  glow?: boolean;
}) {
  const bgColor = piece === "blue" ? "#e6edf7" : piece === "red" ? "#fce9ed" : "#ffffff";
  const letterColor = piece === "blue" ? "#004db3" : piece === "red" ? "#e01c44" : "#191919";
  
  return (
    <motion.div 
      className={`relative flex items-center justify-center cursor-default`}
      style={{
        width: size,
        height: size,
        backgroundColor: bgColor,
        border: redOutline ? '2px solid #e01c44' : `1px solid ${highlight ? '#926725' : '#e5e7eb'}`,
        borderRadius: '50%',
        boxShadow: glow ? '0 0 20px rgba(146, 103, 37, 0.6)' : 'none',
      }}
      animate={{ 
        scale: highlight ? 1.05 : pulse ? [1, 1.1, 1] : shake ? [1, 0.95, 1.05, 1] : 1,
        borderWidth: highlight ? 2 : 1,
        x: shake ? [0, -3, 3, -3, 3, 0] : 0
      }}
      transition={{ 
        duration: shake ? 0.4 : pulse ? 1.5 : 0.2,
        repeat: pulse ? Infinity : 0,
        repeatType: pulse ? "loop" : undefined
      }}
    >
      {piece && (
        <motion.div 
          className={`${piece === "blue" ? "bg-[#004db3]" : "bg-[#e01c44]"} rounded-full flex items-center justify-center`}
          style={{ 
            width: size * 0.7, 
            height: size * 0.7,
            boxShadow: piece === "blue" ? "0px 2px 0px 0px #002e6b" : "0px 2px 0px 0px #861129"
          }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, type: "spring" }}
        >
          <span className="text-white font-['Inter:Semi_Bold',sans-serif] font-semibold" style={{ fontSize: size * 0.36 }}>
            {letter}
          </span>
        </motion.div>
      )}
      {!piece && (
        <span 
          className="font-['Inter:Semi_Bold',sans-serif] font-semibold"
          style={{ fontSize: size * 0.4, color: letterColor }}
        >
          {letter}
        </span>
      )}
    </motion.div>
  );
}

// Connection line component for word path visualization
function ConnectionLine({ from, to, size, gap, color = "#004db3" }: { from: [number, number]; to: [number, number]; size: number; gap: number; color?: string }) {
  const [fromRow, fromCol] = from;
  const [toRow, toCol] = to;
  
  const x1 = fromCol * (size + gap) + size / 2;
  const y1 = fromRow * (size + gap) + size / 2;
  const x2 = toCol * (size + gap) + size / 2;
  const y2 = toRow * (size + gap) + size / 2;
  
  return (
    <motion.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth="12"
      strokeLinecap="square"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    />
  );
}

// Step 1: Welcome to Overturn
function Step1({ isActive }: { isActive: boolean }) {
  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-[#191919] mb-4">
          Welcome to Overturn
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#333333] max-w-md mx-auto leading-relaxed">
          Where words become your battlefield.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col items-center gap-4"
      >
        {/* Show 6x6 grid faded */}
        <div className="grid grid-cols-6 gap-2" style={{ opacity: 0.3 }}>
          {TUTORIAL_GRID.map((row, r) => 
            row.map((letter, c) => (
              <DemoCell key={`${r}-${c}`} letter={letter} piece={null} size={45} />
            ))
          )}
        </div>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#666666] text-center">
          A 6×6 grid of letters
        </p>
      </motion.div>

      {/* Introduce Extra */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="flex items-center gap-3 bg-[#fce9ed] rounded-2xl px-6 py-4 border border-[#e01c44]"
      >
        <motion.div 
          className="w-12 h-12 rounded-full bg-[#e01c44] overflow-hidden flex-shrink-0"
          animate={{ rotate: [0, -5, 5, -5, 5, 0] }}
          transition={{ duration: 2, delay: 1.6, repeat: Infinity, repeatDelay: 3 }}
        >
          <img src={extraImage} alt="Extra" className="w-full h-full object-cover" />
        </motion.div>
        <div>
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] md:text-[16px] text-[#191919]">
            Meet Extra
          </p>
          <p className="font-['Inter:Regular',sans-serif] text-[12px] md:text-[14px] text-[#666666]">
            Your computer opponent
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// Step 2: Forming Your First Word
function Step2({ isActive }: { isActive: boolean }) {
  const [animationStage, setAnimationStage] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  const [isTapping, setIsTapping] = useState(false);
  const cellSize = 70;
  const gap = 12;

  useEffect(() => {
    if (isActive && loopCount < 2) {
      setAnimationStage(0);
      
      const timers = [
        setTimeout(() => {
          setAnimationStage(1);
          setIsTapping(true);
        }, 1000), // Tap on S
        setTimeout(() => {
          setIsTapping(false);
        }, 1150), // Release tap
        setTimeout(() => setAnimationStage(2), 1500), // Drag to T
        setTimeout(() => setAnimationStage(3), 2000), // Drag to A
        setTimeout(() => setAnimationStage(4), 2500), // Drag to R
        setTimeout(() => setAnimationStage(5), 3000), // Complete, pieces turn blue
        setTimeout(() => {
          setLoopCount(prev => prev + 1);
        }, 4000),
      ];

      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [isActive, loopCount]);

  // Reset loop count when becoming inactive
  useEffect(() => {
    if (!isActive) {
      setLoopCount(0);
      setAnimationStage(0);
      setIsTapping(false);
    }
  }, [isActive]);

  const letters = ["S", "T", "A", "R"];
  
  // Hand positions - centered on each cell
  const getHandPosition = (index: number) => {
    const cellCenterX = index * (cellSize + gap) + cellSize / 2 - 16;
    const cellBottomY = cellSize / 2 + cellSize / 4 - 6; // Position between center and bottom
    return { x: cellCenterX, y: cellBottomY };
  };
  
  const currentHandPos = getHandPosition(Math.min(animationStage - 1, 3));

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-[#191919] mb-4">
          Forming Your First Word
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#333333] max-w-md mx-auto leading-relaxed">
          Drag to connect letters and form a word of four letters or more.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          {/* Connection lines */}
          {animationStage >= 2 && (
            <svg
              className="absolute top-0 left-0 pointer-events-none"
              style={{ width: '100%', height: '100%' }}
            >
              {animationStage >= 2 && <ConnectionLine from={[0, 0]} to={[0, 1]} size={cellSize} gap={gap} />}
              {animationStage >= 3 && <ConnectionLine from={[0, 1]} to={[0, 2]} size={cellSize} gap={gap} />}
              {animationStage >= 4 && <ConnectionLine from={[0, 2]} to={[0, 3]} size={cellSize} gap={gap} />}
            </svg>
          )}

          {/* Grid - showing only STAR */}
          <div className="grid grid-cols-4 gap-3 relative z-10">
            {letters.map((letter, i) => (
              <DemoCell 
                key={i} 
                letter={letter} 
                piece={animationStage >= 5 ? "blue" : null} 
                size={cellSize}
                highlight={animationStage > i && animationStage < 5}
                glow={animationStage === i + 1}
              />
            ))}
          </div>

          {/* Hand cursor */}
          {animationStage >= 1 && animationStage < 5 && (
            <motion.div
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: "32px",
                height: "32px",
                zIndex: 1000,
              }}
              initial={{
                x: getHandPosition(0).x,
                y: getHandPosition(0).y,
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                x: currentHandPos.x,
                y: currentHandPos.y,
                opacity: 1,
                scale: isTapping ? 0.85 : 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.8
              }}
              transition={{ 
                x: { duration: 0.4, ease: "easeInOut" },
                y: { duration: 0.4, ease: "easeInOut" },
                scale: { duration: 0.15 },
                opacity: { duration: 0.2 }
              }}
            >
              <HugeiconsTap />
            </motion.div>
          )}
        </div>

        {/* Fixed height container to prevent shifting */}
        <div className="h-[24px] flex items-center justify-center">
          {animationStage >= 5 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#004db3]"
            >
              ✓ "STAR" formed!
            </motion.p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Step 3: Building on Existing Words
function Step3({ isActive }: { isActive: boolean }) {
  const [animationStage, setAnimationStage] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  const [isTapping, setIsTapping] = useState(false);
  const cellSize = 55;
  const gap = 8;

  useEffect(() => {
    if (isActive && loopCount < 2) {
      setAnimationStage(0);
      
      const timers = [
        // Computer's SPAT move with hand animation
        setTimeout(() => {
          setAnimationStage(1);
          setIsTapping(true);
        }, 1200), // Tap on S for SPAT
        setTimeout(() => setIsTapping(false), 1400),
        setTimeout(() => setAnimationStage(2), 1800), // Drag to P
        setTimeout(() => setAnimationStage(3), 2200), // Drag to A
        setTimeout(() => setAnimationStage(4), 2600), // Drag to T
        setTimeout(() => setAnimationStage(5), 3000), // Submit SPAT - appears in red
        
        // Player's PATH move with hand animation
        setTimeout(() => {
          setAnimationStage(6);
          setIsTapping(true);
        }, 4200), // Start selecting PATH - tap on P
        setTimeout(() => setIsTapping(false), 4400),
        setTimeout(() => setAnimationStage(7), 4800), // Drag to A
        setTimeout(() => setAnimationStage(8), 5200), // Drag to T
        setTimeout(() => setAnimationStage(9), 5600), // Drag to H
        setTimeout(() => setAnimationStage(10), 6000), // Submit PATH - colors flip to blue!
        setTimeout(() => {
          setLoopCount(prev => prev + 1);
        }, 7200),
      ];

      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [isActive, loopCount]);

  useEffect(() => {
    if (!isActive) {
      setLoopCount(0);
      setAnimationStage(0);
      setIsTapping(false);
    }
  }, [isActive]);

  // STAR positions (blue from previous): S[0,0], T[0,1], A[0,2], R[0,3]
  // SPAT positions (red - computer move): S[0,0], P[1,0], A[1,1], T[1,2]
  // PATH positions (player move): P[1,0], A[1,1], T[1,2], H[1,3]
  const getPiece = (r: number, c: number): "blue" | "red" | null => {
    if (animationStage === 0) {
      // Initial state - STAR letters are blue (from step 2)
      if (r === 0 && c === 0) return "blue"; // S from STAR
      if (r === 0 && c === 1) return "blue"; // T from STAR
      if (r === 0 && c === 2) return "blue"; // A from STAR
      if (r === 0 && c === 3) return "blue"; // R from STAR
      return null;
    }
    
    // Stages 1-4: SPAT being selected (computer)
    // STAR pieces stay blue, no new pieces yet
    if (animationStage >= 1 && animationStage < 5) {
      if (r === 0 && c === 0) return "blue"; // S from STAR
      if (r === 0 && c === 1) return "blue"; // T from STAR
      if (r === 0 && c === 2) return "blue"; // A from STAR
      if (r === 0 && c === 3) return "blue"; // R from STAR
      return null;
    }
    
    // Stage 5-9: SPAT submitted - S flips from blue to red, new pieces appear in red
    if (animationStage >= 5 && animationStage < 10) {
      // STAR pieces (T, A, R stay blue, S flips to red)
      if (r === 0 && c === 1) return "blue"; // T from STAR
      if (r === 0 && c === 2) return "blue"; // A from STAR
      if (r === 0 && c === 3) return "blue"; // R from STAR
      // SPAT pieces in red (including flipped S)
      if (r === 0 && c === 0) return "red"; // S flipped to red
      if (r === 1 && c === 0) return "red"; // P from SPAT
      if (r === 1 && c === 1) return "red"; // A from SPAT
      if (r === 1 && c === 2) return "red"; // T from SPAT
      return null;
    }
    
    // Stage 10+: PATH submitted - P, A, T, H flip to blue, S stays red
    if (animationStage >= 10) {
      // STAR pieces
      if (r === 0 && c === 1) return "blue"; // T from STAR
      if (r === 0 && c === 2) return "blue"; // A from STAR
      if (r === 0 && c === 3) return "blue"; // R from STAR
      // S stays red (from SPAT)
      if (r === 0 && c === 0) return "red"; // S stays red
      // PATH pieces - flipped to blue
      if (r === 1 && c === 0) return "blue"; // P flipped
      if (r === 1 && c === 1) return "blue"; // A flipped
      if (r === 1 && c === 2) return "blue"; // T flipped
      if (r === 1 && c === 3) return "blue"; // H claimed
      return null;
    }
    
    return null;
  };

  const shouldGlow = (r: number, c: number): boolean => {
    // SPAT selection (computer)
    if (animationStage === 1 && r === 0 && c === 0) return true; // S
    if (animationStage === 2 && r === 1 && c === 0) return true; // P
    if (animationStage === 3 && r === 1 && c === 1) return true; // A
    if (animationStage === 4 && r === 1 && c === 2) return true; // T
    
    // PATH selection (player)
    if (animationStage === 6 && r === 1 && c === 0) return true; // P
    if (animationStage === 7 && r === 1 && c === 1) return true; // A
    if (animationStage === 8 && r === 1 && c === 2) return true; // T
    if (animationStage === 9 && r === 1 && c === 3) return true; // H
    return false;
  };
  
  const shouldHighlight = (r: number, c: number): boolean => {
    // SPAT highlight during selection
    if (animationStage >= 1 && animationStage < 5) {
      if (r === 0 && c === 0 && animationStage >= 1) return true; // S
      if (r === 1 && c === 0 && animationStage >= 2) return true; // P
      if (r === 1 && c === 1 && animationStage >= 3) return true; // A
      if (r === 1 && c === 2 && animationStage >= 4) return true; // T
    }
    
    // PATH highlight during selection
    if (animationStage >= 6 && animationStage < 10) {
      if (r === 1 && c === 0 && animationStage >= 6) return true; // P
      if (r === 1 && c === 1 && animationStage >= 7) return true; // A
      if (r === 1 && c === 2 && animationStage >= 8) return true; // T
      if (r === 1 && c === 3 && animationStage >= 9) return true; // H
    }
    return false;
  };

  // Hand positions - SPAT: S[0,0], P[1,0], A[1,1], T[1,2]
  //                   PATH: P[1,0], A[1,1], T[1,2], H[1,3]
  const getHandPosition = (row: number, col: number) => {
    const cellCenterX = col * (cellSize + gap) + cellSize / 2 - 16;
    const cellBottomY = row * (cellSize + gap) + cellSize / 2 + cellSize / 4 - 6; // Position between center and bottom
    return { x: cellCenterX, y: cellBottomY };
  };

  const getHandPosForStage = () => {
    // SPAT selection (computer)
    if (animationStage === 1) return getHandPosition(0, 0); // S
    if (animationStage === 2) return getHandPosition(1, 0); // P
    if (animationStage === 3) return getHandPosition(1, 1); // A
    if (animationStage === 4) return getHandPosition(1, 2); // T
    
    // PATH selection (player)
    if (animationStage === 6) return getHandPosition(1, 0); // P
    if (animationStage === 7) return getHandPosition(1, 1); // A
    if (animationStage === 8) return getHandPosition(1, 2); // T
    if (animationStage === 9) return getHandPosition(1, 3); // H
    
    return getHandPosition(1, 0); // Default
  };
  
  const currentHandPos = getHandPosForStage();

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-[#191919] mb-4">
          Building on Existing Words
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#333333] max-w-md mx-auto leading-relaxed">
          You must make a word using at least one existing letter — and one new one.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          {/* Connection lines */}
          {(animationStage >= 2 || animationStage >= 7) && (
            <svg
              className="absolute top-0 left-0 pointer-events-none"
              style={{ width: '100%', height: '100%' }}
            >
              {/* SPAT connections - RED */}
              {animationStage >= 2 && animationStage < 6 && <ConnectionLine from={[0, 0]} to={[1, 0]} size={cellSize} gap={gap} color="#e01c44" />}
              {animationStage >= 3 && animationStage < 6 && <ConnectionLine from={[1, 0]} to={[1, 1]} size={cellSize} gap={gap} color="#e01c44" />}
              {animationStage >= 4 && animationStage < 6 && <ConnectionLine from={[1, 1]} to={[1, 2]} size={cellSize} gap={gap} color="#e01c44" />}
              
              {/* PATH connections - BLUE */}
              {animationStage >= 7 && <ConnectionLine from={[1, 0]} to={[1, 1]} size={cellSize} gap={gap} color="#004db3" />}
              {animationStage >= 8 && <ConnectionLine from={[1, 1]} to={[1, 2]} size={cellSize} gap={gap} color="#004db3" />}
              {animationStage >= 9 && <ConnectionLine from={[1, 2]} to={[1, 3]} size={cellSize} gap={gap} color="#004db3" />}
            </svg>
          )}

          {/* First two rows */}
          <div className="grid grid-cols-6 gap-2 relative z-10">
            {TUTORIAL_GRID.slice(0, 2).map((row, r) => 
              row.map((letter, c) => (
                <DemoCell 
                  key={`${r}-${c}`} 
                  letter={letter} 
                  piece={getPiece(r, c)}
                  size={cellSize}
                  glow={shouldGlow(r, c)}
                  highlight={shouldHighlight(r, c)}
                />
              ))
            )}
          </div>

          {/* Hand cursor */}
          {((animationStage >= 1 && animationStage < 5) || (animationStage >= 6 && animationStage < 10)) && (
            <motion.div
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: "32px",
                height: "32px",
                zIndex: 1000,
              }}
              key={animationStage < 5 ? "spat" : "path"}
              initial={{
                x: (animationStage < 5 ? getHandPosition(0, 0) : getHandPosition(1, 0)).x,
                y: (animationStage < 5 ? getHandPosition(0, 0) : getHandPosition(1, 0)).y,
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                x: currentHandPos.x,
                y: currentHandPos.y,
                opacity: 1,
                scale: isTapping ? 0.85 : 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.8
              }}
              transition={{ 
                x: { duration: 0.3, ease: "easeInOut" },
                y: { duration: 0.3, ease: "easeInOut" },
                scale: { duration: 0.15 },
                opacity: { duration: 0.2 }
              }}
            >
              <HugeiconsTap />
            </motion.div>
          )}
        </div>

        {/* Fixed height container to prevent shifting */}
        <div className="h-[24px] flex items-center justify-center">
          {animationStage >= 6 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#004db3]"
            >
              ✓ "PATH" uses existing letters and adds new ones!
            </motion.p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Step 4: Invalid Words
function Step4({ isActive }: { isActive: boolean }) {
  const [animationStage, setAnimationStage] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [secondWordLetterIndex, setSecondWordLetterIndex] = useState(0);
  const cellSize = 60;
  const gap = 12;

  useEffect(() => {
    if (isActive) {
      setAnimationStage(0);
      setLetterIndex(0);
      setSecondWordLetterIndex(0);
      
      const timers = [
        // Both words animate at the same time
        setTimeout(() => setAnimationStage(1), 1000), // Show both words
        
        // STARS animation
        setTimeout(() => setLetterIndex(1), 1300), // S
        setTimeout(() => setLetterIndex(2), 1600), // T
        setTimeout(() => setLetterIndex(3), 1900), // A
        setTimeout(() => setLetterIndex(4), 2200), // R
        setTimeout(() => setLetterIndex(5), 2500), // S
        
        // STAR animation (same timing)
        setTimeout(() => setSecondWordLetterIndex(1), 1300), // S
        setTimeout(() => setSecondWordLetterIndex(2), 1600), // T
        setTimeout(() => setSecondWordLetterIndex(3), 1900), // A
        setTimeout(() => setSecondWordLetterIndex(4), 2200), // R
        
        // Show both errors at the same time
        setTimeout(() => setAnimationStage(2), 2800), // Show both errors
      ];

      return () => {
        timers.forEach(t => clearTimeout(t));
      };
    } else {
      // Reset when leaving the step
      setAnimationStage(0);
      setLetterIndex(0);
      setSecondWordLetterIndex(0);
    }
  }, [isActive]);

  const getHandPosition = (index: number, totalCells: number) => {
    const cellCenterX = index * (cellSize + gap) + cellSize / 2 - 16;
    const cellBottomY = cellSize / 2 + cellSize / 4 - 6;
    return { x: cellCenterX, y: cellBottomY };
  };

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-[#191919] mb-4">
          Invalid Words
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#333333] max-w-md mx-auto leading-relaxed">
          No plurals or repeated words allowed.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Show both examples stacked vertically - always visible */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col gap-8 items-center justify-center"
        >
            {/* Example 1: Plural - STARS */}
            <div className="flex flex-col items-center gap-3">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#666666]">
                Attempting "STARS"
              </p>
              <div className="relative">
                {/* Connection lines for STARS */}
                {animationStage >= 1 && letterIndex > 1 && (
                  <svg
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{ width: '100%', height: '100%', zIndex: 5 }}
                  >
                    {letterIndex >= 2 && <ConnectionLine from={[0, 0]} to={[0, 1]} size={cellSize} gap={gap} color="#004db3" />}
                    {letterIndex >= 3 && <ConnectionLine from={[0, 1]} to={[0, 2]} size={cellSize} gap={gap} color="#004db3" />}
                    {letterIndex >= 4 && <ConnectionLine from={[0, 2]} to={[0, 3]} size={cellSize} gap={gap} color="#004db3" />}
                    {letterIndex >= 5 && <ConnectionLine from={[0, 3]} to={[0, 4]} size={cellSize} gap={gap} color="#004db3" />}
                  </svg>
                )}
                
                <div className="grid grid-cols-5 gap-3 relative z-10">
                  {["S", "T", "A", "R", "S"].map((letter, i) => (
                    <DemoCell 
                      key={i}
                      letter={letter}
                      piece={animationStage >= 1 && i < 4 ? "red" : null} // S, T, A, R are red
                      size={cellSize}
                      shake={animationStage === 2}
                      redOutline={animationStage === 2}
                      highlight={letterIndex > i && letterIndex <= 5}
                    />
                  ))}
                </div>

                {/* Hand cursor for STARS */}
                {animationStage >= 1 && letterIndex > 0 && letterIndex <= 5 && (
                  <motion.div
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{
                      width: "32px",
                      height: "32px",
                      zIndex: 1000,
                    }}
                    initial={{
                      x: getHandPosition(0, 5).x,
                      y: getHandPosition(0, 5).y,
                      opacity: 0,
                      scale: 0.8
                    }}
                    animate={{
                      x: getHandPosition(letterIndex - 1, 5).x,
                      y: getHandPosition(letterIndex - 1, 5).y,
                      opacity: 1,
                      scale: 0.85,
                    }}
                    transition={{ 
                      x: { duration: 0.3, ease: "easeInOut" },
                      y: { duration: 0.3, ease: "easeInOut" },
                      scale: { duration: 0.15 },
                      opacity: { duration: 0.2 }
                    }}
                  >
                    <HugeiconsTap />
                  </motion.div>
                )}
              </div>
              {/* Fixed height for error message */}
              <div className="h-[24px] flex items-center justify-center">
                {animationStage === 2 && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#e01c44]"
                  >
                    ✗ No plurals allowed!
                  </motion.p>
                )}
              </div>
            </div>

            {/* Example 2: Repeated word - STAR */}
            <div className="flex flex-col items-center gap-3">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#666666]">
                Attempting "STAR" again
              </p>
              <div className="relative">
                {/* Connection lines for STAR */}
                {animationStage >= 1 && secondWordLetterIndex > 1 && (
                  <svg
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{ width: '100%', height: '100%', zIndex: 5 }}
                  >
                    {secondWordLetterIndex >= 2 && <ConnectionLine from={[0, 0]} to={[0, 1]} size={cellSize} gap={gap} color="#004db3" />}
                    {secondWordLetterIndex >= 3 && <ConnectionLine from={[0, 1]} to={[0, 2]} size={cellSize} gap={gap} color="#004db3" />}
                    {secondWordLetterIndex >= 4 && <ConnectionLine from={[0, 2]} to={[0, 3]} size={cellSize} gap={gap} color="#004db3" />}
                  </svg>
                )}

                <div className="grid grid-cols-4 gap-3 relative z-10">
                  {["S", "T", "A", "R"].map((letter, i) => (
                    <DemoCell 
                      key={i}
                      letter={letter}
                      piece={animationStage >= 1 ? "red" : null} // All letters are red
                      size={cellSize}
                      shake={animationStage === 2}
                      redOutline={animationStage === 2}
                      highlight={secondWordLetterIndex > i && secondWordLetterIndex <= 4}
                    />
                  ))}
                </div>

                {/* Hand cursor for STAR */}
                {animationStage >= 1 && secondWordLetterIndex > 0 && secondWordLetterIndex <= 4 && (
                  <motion.div
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{
                      width: "32px",
                      height: "32px",
                      zIndex: 1000,
                    }}
                    initial={{
                      x: getHandPosition(0, 4).x,
                      y: getHandPosition(0, 4).y,
                      opacity: 0,
                      scale: 0.8
                    }}
                    animate={{
                      x: getHandPosition(secondWordLetterIndex - 1, 4).x,
                      y: getHandPosition(secondWordLetterIndex - 1, 4).y,
                      opacity: 1,
                      scale: 0.85,
                    }}
                    transition={{ 
                      x: { duration: 0.3, ease: "easeInOut" },
                      y: { duration: 0.3, ease: "easeInOut" },
                      scale: { duration: 0.15 },
                      opacity: { duration: 0.2 }
                    }}
                  >
                    <HugeiconsTap />
                  </motion.div>
                )}
              </div>
              {/* Fixed height for error message */}
              <div className="h-[24px] flex items-center justify-center">
                {animationStage === 2 && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px] text-[#e01c44]"
                  >
                    ✗ Can't use same word twice!
                  </motion.p>
                )}
              </div>
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// Step 5: Playing the Game
function Step5({ isActive }: { isActive: boolean }) {
  const [gridState, setGridState] = useState<Array<Array<"blue" | "red" | null>>>(
    TUTORIAL_GRID.map(row => row.map(() => null))
  );
  const [moveIndex, setMoveIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0); // Which letter in the current word
  const [isAnimating, setIsAnimating] = useState(false);

  // Sequence of moves showing alternating plays - all words after STAR share at least one cell
  const moves = [
    // STAR (blue) - row 0, cols 0-3: S-T-A-R
    { word: "STAR", positions: [[0, 0], [0, 1], [0, 2], [0, 3]], color: "blue" as const },
    // TARE (red) - shares T, A, R from STAR: T-A-R-E
    { word: "TARE", positions: [[0, 1], [0, 2], [0, 3], [0, 4]], color: "red" as const },
    // SPAT (blue) - shares S from STAR: S-P-A-T
    { word: "SPAT", positions: [[0, 0], [1, 0], [1, 1], [1, 2]], color: "blue" as const },
    // PATH (red) - shares P, A, T from SPAT: P-A-T-H
    { word: "PATH", positions: [[1, 0], [1, 1], [1, 2], [1, 3]], color: "red" as const },
    // CHAT (blue) - shares A, T from PATH: C[2,1]-H[2,2]-A[1,1]-T[1,2]
    { word: "CHAT", positions: [[2, 1], [2, 2], [1, 1], [1, 2]], color: "blue" as const },
    // ECHO (red) - shares C, H from CHAT: E-C-H-O
    { word: "ECHO", positions: [[2, 0], [2, 1], [2, 2], [2, 3]], color: "red" as const },
  ];

  useEffect(() => {
    if (isActive) {
      // Reset
      setGridState(TUTORIAL_GRID.map(row => row.map(() => null)));
      setMoveIndex(0);
      setLetterIndex(0);
      setIsAnimating(false);

      // Animate moves with hand dragging
      const wordDelay = 2500; // Delay between complete words
      const letterDelay = 300; // Delay between letters during drag
      const timers: NodeJS.Timeout[] = [];
      
      let currentTime = 1000;
      
      moves.forEach((move, moveIdx) => {
        // Start animation for this word
        timers.push(setTimeout(() => {
          setMoveIndex(moveIdx + 1);
          setLetterIndex(0);
          setIsAnimating(true);
        }, currentTime));
        
        // Animate through each letter
        move.positions.forEach((_, letterIdx) => {
          timers.push(setTimeout(() => {
            setLetterIndex(letterIdx + 1);
          }, currentTime + (letterIdx + 1) * letterDelay));
        });
        
        // Complete the word - apply pieces to grid
        const wordCompleteTime = currentTime + move.positions.length * letterDelay + 200;
        timers.push(setTimeout(() => {
          setIsAnimating(false);
          setGridState(prev => {
            const newState = prev.map(row => [...row]);
            move.positions.forEach(([r, c]) => {
              newState[r][c] = move.color;
            });
            return newState;
          });
        }, wordCompleteTime));
        
        currentTime = wordCompleteTime + wordDelay;
      });

      // Reset and loop
      const resetTimer = setTimeout(() => {
        setGridState(TUTORIAL_GRID.map(row => row.map(() => null)));
        setMoveIndex(0);
        setLetterIndex(0);
        setIsAnimating(false);
      }, currentTime + 1500);

      const loopTimer = setInterval(() => {
        setGridState(TUTORIAL_GRID.map(row => row.map(() => null)));
        setMoveIndex(0);
        setLetterIndex(0);
        setIsAnimating(false);
        
        let loopTime = 1000;
        moves.forEach((move, moveIdx) => {
          setTimeout(() => {
            setMoveIndex(moveIdx + 1);
            setLetterIndex(0);
            setIsAnimating(true);
          }, loopTime);
          
          move.positions.forEach((_, letterIdx) => {
            setTimeout(() => {
              setLetterIndex(letterIdx + 1);
            }, loopTime + (letterIdx + 1) * letterDelay);
          });
          
          const wordCompleteTime = loopTime + move.positions.length * letterDelay + 200;
          setTimeout(() => {
            setIsAnimating(false);
            setGridState(prev => {
              const newState = prev.map(row => [...row]);
              move.positions.forEach(([r, c]) => {
                newState[r][c] = move.color;
              });
              return newState;
            });
          }, wordCompleteTime);
          
          loopTime = wordCompleteTime + wordDelay;
        });
      }, currentTime + 3000);

      return () => {
        timers.forEach(t => clearTimeout(t));
        clearTimeout(resetTimer);
        clearInterval(loopTimer);
      };
    } else {
      setMoveIndex(0);
      setLetterIndex(0);
      setIsAnimating(false);
    }
  }, [isActive]);

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-[#191919] mb-4">
          Playing the Game
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] text-[#333333] max-w-md mx-auto leading-relaxed">
          Keep making words! The game ends when no new words can be formed or the grid is full.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col items-center gap-4"
      >
        {/* Current word display - only show after animation completes */}
        <div className="h-[32px] flex items-center justify-center">
          {moveIndex > 0 && !isAnimating && (
            <motion.div
              key={moveIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`font-['Literata:Bold',sans-serif] font-bold text-[20px] md:text-[24px] ${
                moves[moveIndex - 1].color === "blue" ? "text-[#004db3]" : "text-[#e01c44]"
              }`}
            >
              {moves[moveIndex - 1].word}
            </motion.div>
          )}
        </div>

        <div className="relative">
          {/* Connection lines during animation */}
          {isAnimating && moveIndex > 0 && letterIndex > 1 && (
            <svg
              className="absolute top-0 left-0 pointer-events-none z-0"
              style={{ width: '100%', height: '100%' }}
            >
              {Array.from({ length: letterIndex - 1 }).map((_, i) => {
                const move = moves[moveIndex - 1];
                const from = move.positions[i];
                const to = move.positions[i + 1];
                return (
                  <ConnectionLine
                    key={i}
                    from={from as [number, number]}
                    to={to as [number, number]}
                    size={48}
                    gap={8}
                    color={move.color === "blue" ? "#004db3" : "#e01c44"}
                  />
                );
              })}
            </svg>
          )}

          <div className="grid grid-cols-6 gap-2 relative z-10">
            {TUTORIAL_GRID.map((row, r) => 
              row.map((letter, c) => {
                // Check if this cell should be highlighted during animation
                const isHighlighted = isAnimating && moveIndex > 0 && 
                  moves[moveIndex - 1].positions.slice(0, letterIndex).some(
                    ([pr, pc]) => pr === r && pc === c
                  );
                const isGlowing = isAnimating && moveIndex > 0 && letterIndex > 0 &&
                  moves[moveIndex - 1].positions[letterIndex - 1]?.[0] === r &&
                  moves[moveIndex - 1].positions[letterIndex - 1]?.[1] === c;
                
                return (
                  <DemoCell 
                    key={`${r}-${c}`} 
                    letter={letter} 
                    piece={gridState[r][c]}
                    size={48}
                    highlight={isHighlighted}
                    glow={isGlowing}
                  />
                );
              })
            )}
          </div>

          {/* Hand cursor during animation */}
          {isAnimating && moveIndex > 0 && letterIndex > 0 && (
            <motion.div
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: "32px",
                height: "32px",
                zIndex: 1000,
              }}
              initial={{
                x: moves[moveIndex - 1].positions[0][1] * (48 + 8) + 48 / 2 - 16,
                y: moves[moveIndex - 1].positions[0][0] * (48 + 8) + 48 / 2 + 48 / 4 - 6,
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                x: moves[moveIndex - 1].positions[letterIndex - 1][1] * (48 + 8) + 48 / 2 - 16,
                y: moves[moveIndex - 1].positions[letterIndex - 1][0] * (48 + 8) + 48 / 2 + 48 / 4 - 6,
                opacity: 1,
                scale: letterIndex === 1 ? 0.85 : 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.8
              }}
              transition={{ 
                x: { duration: 0.25, ease: "easeInOut" },
                y: { duration: 0.25, ease: "easeInOut" },
                scale: { duration: 0.15 },
                opacity: { duration: 0.2 }
              }}
            >
              <HugeiconsTap />
            </motion.div>
          )}
        </div>

        {moveIndex > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#004db3]" />
              <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px]">
                You
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#e01c44]" />
              <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] md:text-[14px]">
                Extra
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default function TutorialScreen({ onComplete, onSkip }: TutorialScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 5;
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to top when step changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#fcfcfc] z-50 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header with skip button */}
      <div className="flex justify-between items-center px-4 md:px-6 py-4 border-b border-[#e5e7eb] flex-shrink-0">
        <h1 className="font-['Literata:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-[#191919]">
          How to Play
        </h1>
        <button
          onClick={onSkip}
          className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] md:text-[14px] text-[#666666] hover:text-[#191919] transition-colors"
        >
          Skip Tutorial
        </button>
      </div>

      {/* Step content - scrollable */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="min-h-full flex items-start md:items-center justify-center p-4 md:py-8">
          <div className="w-full max-w-3xl">
            <AnimatePresence mode="wait">
              {currentStep === 0 && <Step1 key="step1" isActive={true} />}
              {currentStep === 1 && <Step2 key="step2" isActive={true} />}
              {currentStep === 2 && <Step3 key="step3" isActive={true} />}
              {currentStep === 3 && <Step4 key="step4" isActive={true} />}
              {currentStep === 4 && <Step5 key="step5" isActive={true} />}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Footer with navigation */}
      <div className="border-t border-[#e5e7eb] p-4 md:p-6 flex-shrink-0">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          {/* Back button */}
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] md:text-[14px] px-4 py-2 rounded-full transition-colors ${
              currentStep === 0
                ? 'text-[#cccccc] cursor-not-allowed'
                : 'text-[#666666] hover:text-[#191919] hover:bg-[#f5f5f5]'
            }`}
          >
            Back
          </button>

          {/* Step indicator */}
          <div className="flex gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentStep ? 'bg-[#926725]' : 'bg-[#e5e7eb]'
                }`}
              />
            ))}
          </div>

          {/* Next/Done button */}
          <button
            onClick={handleNext}
            className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] md:text-[14px] bg-[#926725] text-[#fcfcfc] px-6 py-2 rounded-full hover:bg-[#7a5620] transition-colors"
          >
            {currentStep === totalSteps - 1 ? "Got it! Let's play." : 'Next'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
