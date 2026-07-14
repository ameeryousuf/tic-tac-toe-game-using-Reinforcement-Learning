"use client";

import { AnimatePresence, motion } from "framer-motion";

export default function TurnIndicator({ isHumanTurn, humanMark, agentMark }) {
  const label = isHumanTurn ? "Your move" : "Agent is thinking";
  const dotColor = isHumanTurn ? "bg-teal-400" : "bg-amber-400";

  return (
    <div className="flex h-8 items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={label}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2 rounded-full border border-white/5 bg-zinc-900 px-4 py-1.5 font-mono text-xs tracking-wide text-zinc-300 uppercase"
        >
          <motion.span
            className={`h-1.5 w-1.5 rounded-full ${dotColor}`}
            animate={isHumanTurn ? { opacity: 1 } : { opacity: [1, 0.3, 1] }}
            transition={
              isHumanTurn ? { duration: 0.2 } : { duration: 1, repeat: Infinity }
            }
          />
          {label}
          <span className="text-zinc-600">
            ({isHumanTurn ? humanMark : agentMark})
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
