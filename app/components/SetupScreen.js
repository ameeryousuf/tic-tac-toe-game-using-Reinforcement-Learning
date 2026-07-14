"use client";

import { motion } from "framer-motion";

export default function SetupScreen({ onChoose, ready }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center gap-4"
    >
      <p className="font-mono text-xs tracking-wide text-zinc-500 uppercase">
        {ready ? "Choose your mark" : "Loading trained agent..."}
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <button
          type="button"
          disabled={!ready}
          onClick={() => onChoose("X")}
          className="flex min-w-[220px] flex-col items-center gap-1 rounded-xl border border-white/5 bg-zinc-900 px-6 py-4 transition-colors hover:border-teal-400/40 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="text-2xl font-bold text-teal-400">X</span>
          <span className="text-sm font-medium text-zinc-200">Play as X</span>
          <span className="text-xs text-zinc-500">You go first</span>
        </button>
        <button
          type="button"
          disabled={!ready}
          onClick={() => onChoose("O")}
          className="flex min-w-[220px] flex-col items-center gap-1 rounded-xl border border-white/5 bg-zinc-900 px-6 py-4 transition-colors hover:border-amber-400/40 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="text-2xl font-bold text-amber-400">O</span>
          <span className="text-sm font-medium text-zinc-200">Play as O</span>
          <span className="text-xs text-zinc-500">Agent goes first</span>
        </button>
      </div>
    </motion.div>
  );
}
