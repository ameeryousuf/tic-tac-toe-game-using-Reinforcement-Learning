"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EMPTY_BOARD, checkResult, pickAgentMove } from "../lib/gameLogic";
import Board from "./Board";
import TurnIndicator from "./TurnIndicator";
import StatusBanner from "./StatusBanner";
import SetupScreen from "./SetupScreen";

const AGENT_MOVE_DELAY_MS = 400;

export default function TicTacToeGame() {
  const qtableRef = useRef(null);
  const [qtableReady, setQtableReady] = useState(false);
  const [humanMark, setHumanMark] = useState(null);
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [currentTurn, setCurrentTurn] = useState("X");

  useEffect(() => {
    let cancelled = false;
    fetch("/qtable.json")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        qtableRef.current = data;
        setQtableReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        qtableRef.current = {};
        setQtableReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const agentMark = humanMark === "X" ? "O" : "X";
  const result = useMemo(() => checkResult(board), [board]);
  const gameOver = result.winner !== null || result.isDraw;

  const startGame = useCallback((mark) => {
    setHumanMark(mark);
    setBoard(EMPTY_BOARD);
    setCurrentTurn("X");
  }, []);

  const playAgain = useCallback(() => {
    setBoard(EMPTY_BOARD);
    setCurrentTurn("X");
  }, []);

  const changeSide = useCallback(() => {
    setHumanMark(null);
    setBoard(EMPTY_BOARD);
    setCurrentTurn("X");
  }, []);

  const handleCellClick = useCallback(
    (index) => {
      if (!humanMark || gameOver) return;
      if (currentTurn !== humanMark) return;
      if (board[index] !== " ") return;

      setBoard((prev) => {
        const next = [...prev];
        next[index] = humanMark;
        return next;
      });
      setCurrentTurn(agentMark);
    },
    [board, currentTurn, humanMark, agentMark, gameOver]
  );

  // Agent's turn: pick a move from the Q-table after a short delay.
  useEffect(() => {
    if (!humanMark || !qtableReady || gameOver) return;
    if (currentTurn !== agentMark) return;

    const timer = setTimeout(() => {
      const index = pickAgentMove(qtableRef.current, board);
      if (index === null) return;
      setBoard((prev) => {
        const next = [...prev];
        next[index] = agentMark;
        return next;
      });
      setCurrentTurn(humanMark);
    }, AGENT_MOVE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [currentTurn, board, humanMark, agentMark, qtableReady, gameOver]);

  const isHumanTurn = currentTurn === humanMark;
  const boardDisabled = !humanMark || gameOver || !isHumanTurn;

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      {!humanMark ? (
        <SetupScreen onChoose={startGame} ready={qtableReady} />
      ) : (
        <>
          <TurnIndicator
            isHumanTurn={isHumanTurn && !gameOver}
            humanMark={humanMark}
            agentMark={agentMark}
          />
          <Board
            board={board}
            onCellClick={handleCellClick}
            winLine={result.line}
            disabled={boardDisabled}
          />
          <StatusBanner
            winner={result.winner}
            isDraw={result.isDraw}
            humanMark={humanMark}
            agentMark={agentMark}
            onPlayAgain={playAgain}
            onChangeSide={changeSide}
          />
        </>
      )}
    </div>
  );
}
