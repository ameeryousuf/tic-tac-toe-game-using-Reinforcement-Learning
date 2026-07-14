"use client";

import { memo } from "react";
import Cell from "./Cell";

function Board({ board, onCellClick, winLine, disabled }) {
  return (
    <div
      role="grid"
      aria-label="Tic-tac-toe board"
      className="mx-auto grid w-full max-w-[360px] grid-cols-3 gap-2 sm:max-w-[420px] sm:gap-3"
    >
      {board.map((value, index) => (
        <Cell
          key={index}
          index={index}
          value={value}
          onClick={onCellClick}
          disabled={disabled}
          highlighted={winLine?.includes(index) ?? false}
        />
      ))}
    </div>
  );
}

export default memo(Board);
