"use client";

import { AnimatePresence, motion } from "framer-motion";

function getStatus({ winner, isDraw, humanMark, agentMark }) {
  if (winner === humanMark) {
    return { text: "You win.", tone: "text-teal-400" };
  }
  if (winner === agentMark) {
    return { text: "Agent wins.", tone: "text-amber-400" };
  }
  if (isDraw) {
    return { text: "Draw.", tone: "text-zinc-300" };
  }
  return null;
}

export default function StatusBanner({
  winner,
  isDraw,
  humanMark,
  agentMark,
  onPlayAgain,
  onChangeSide,
}) {
  const status = getStatus({ winner, isDraw, humanMark, agentMark });

  return (
    <div className="flex h-24 flex-col items-center justify-center gap-3" aria-live="polite">
      <AnimatePresence mode="wait">
        {status && (
          <motion.div
            key={status.text}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center gap-3"
          >
            <p className={`text-xl font-semibold ${status.tone}`}>{status.text}</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onPlayAgain}
                className="rounded-full bg-zinc-50 px-5 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
              >
                Play again
              </button>
              <button
                type="button"
                onClick={onChangeSide}
                className="rounded-full border border-white/10 px-5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                Change side
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
