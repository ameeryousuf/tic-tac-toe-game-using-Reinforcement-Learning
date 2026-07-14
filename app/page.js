import TicTacToeGame from "./components/TicTacToeGame";

export const metadata = {
  title: "Tic-Tac-Toe vs a Self-Trained Q-Learning Agent",
  description:
    "Play tic-tac-toe against an agent trained entirely through self-play reinforcement learning (Q-learning). All inference runs client-side in your browser — no backend, no API calls.",
  openGraph: {
    title: "Tic-Tac-Toe vs a Self-Trained Q-Learning Agent",
    description:
      "Challenge a reinforcement-learning agent trained via self-play. All inference happens client-side, directly in your browser.",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col items-center bg-zinc-950 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] bg-size-[24px_24px]">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-center gap-10 px-6 py-16 sm:py-24">
        <header className="flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
            Client-side inference · Q-learning
          </span>
          <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Play a self-trained tic-tac-toe agent
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            This agent learned to play entirely through self-play reinforcement
            learning — no hardcoded strategy. Every move below is a lookup
            against its trained Q-table, computed right here in your browser.
          </p>
        </header>

        <TicTacToeGame />
      </main>
    </div>
  );
}
