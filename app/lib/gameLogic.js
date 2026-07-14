export const EMPTY_BOARD = Object.freeze(Array(9).fill(" "));

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkResult(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] !== " " && board[a] === board[b] && board[b] === board[c]) {
      return { winner: board[a], line, isDraw: false };
    }
  }
  const isDraw = board.every((cell) => cell !== " ");
  return { winner: null, line: null, isDraw };
}

export function buildStateKey(board) {
  return board.join("");
}

function getEmptyIndices(board) {
  const indices = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === " ") indices.push(i);
  }
  return indices;
}

// Picks the agent's next move from the Q-table. Falls back to a random
// legal move if the state was never seen during self-play, or if none
// of the currently-legal actions have a recorded Q-value.
export function pickAgentMove(qtable, board) {
  const emptyIndices = getEmptyIndices(board);
  if (emptyIndices.length === 0) return null;

  const actionValues = qtable?.[buildStateKey(board)];
  let bestIndices = [];

  if (actionValues) {
    let bestQ = -Infinity;
    for (const idx of emptyIndices) {
      const q = actionValues[String(idx)];
      if (typeof q !== "number") continue;
      if (q > bestQ) {
        bestQ = q;
        bestIndices = [idx];
      } else if (q === bestQ) {
        bestIndices.push(idx);
      }
    }
  }

  const pool = bestIndices.length > 0 ? bestIndices : emptyIndices;
  return pool[Math.floor(Math.random() * pool.length)];
}
