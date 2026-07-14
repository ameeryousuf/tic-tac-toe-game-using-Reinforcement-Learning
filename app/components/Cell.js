"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MARK_STYLES = {
  X: "text-teal-400",
  O: "text-amber-400",
};

function Cell({ index, value, onClick, disabled, highlighted }) {
  const isEmpty = value === " ";

  return (
    <button
      type="button"
      onClick={() => onClick(index)}
      disabled={disabled || !isEmpty}
      aria-label={
        isEmpty ? `Empty cell, position ${index + 1}` : `${value}, position ${index + 1}`
      }
      className={`relative flex aspect-square items-center justify-center rounded-xl border text-4xl font-bold transition-colors sm:text-5xl ${
        highlighted
          ? "border-amber-400/60 bg-amber-400/10"
          : "border-white/5 bg-zinc-900"
      } ${
        isEmpty && !disabled
          ? "cursor-pointer hover:border-white/15 hover:bg-zinc-800 active:bg-zinc-700"
          : ""
      } ${!isEmpty || disabled ? "cursor-default" : ""}`}
    >
      <AnimatePresence>
        {!isEmpty && (
          <motion.span
            key={value}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className={MARK_STYLES[value]}
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default memo(Cell);
