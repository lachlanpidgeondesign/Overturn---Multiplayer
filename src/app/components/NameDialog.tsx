import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { getPlayerName } from "../utils/multiplayer";

interface NameDialogProps {
  title: string;
  description?: ReactNode;
  confirmLabel: string;
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

// A bottom sheet (centred dialog on desktop) that asks for the player's name,
// with optional explanatory text above the field.
export default function NameDialog({ title, description, confirmLabel, onConfirm, onCancel }: NameDialogProps) {
  const [name, setName] = useState(getPlayerName);
  const trimmed = name.trim();

  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-[#191919]/40 flex items-end md:items-center justify-center p-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.form
        className="w-full max-w-[400px] bg-[#fcfcfc] rounded-[20px] p-5 flex flex-col gap-4 shadow-[0px_3px_0px_0px_#f8cd8b]"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={e => e.stopPropagation()}
        onSubmit={e => {
          e.preventDefault();
          if (trimmed) onConfirm(trimmed);
        }}
      >
        <h2 className="font-['Literata:Bold',sans-serif] font-bold text-[22px] leading-[28px] text-[#191919]">{title}</h2>
        {description && (
          <div className="font-['Inter:Regular',sans-serif] text-[14px] leading-[20px] text-[#333333]">{description}</div>
        )}
        <label className="flex flex-col gap-1">
          <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px] text-[#666666]">Your name</span>
          <input
            autoFocus
            maxLength={20}
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="So your opponent knows who you are"
            className="rounded-[12px] border-2 border-[#f0e6d2] bg-white px-3 py-2.5 text-[15px] text-[#191919] outline-none focus:border-[#926725]"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-[50px] border-2 border-[#fdeed8] bg-[#fcfcfc] py-3 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-[#191919] hover:bg-[#f5f5f5] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!trimmed}
            className="flex-1 rounded-[50px] bg-[#614518] py-3 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-[#fcfcfc] hover:bg-[#4d3612] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {confirmLabel}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}
