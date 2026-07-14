import random
import json
from collections import defaultdict


class TicTacToe:
    def __init__(self):
        self.reset()

    def reset(self):
        self.board = [' '] * 9
        self.current_player = 'X'
        return self.get_state()

    def get_state(self):
        return tuple(self.board)

    def available_actions(self):
        return [i for i, c in enumerate(self.board) if c == ' ']

    def make_move(self, action):
        self.board[action] = self.current_player
        winner = self.check_winner()
        self.current_player = 'O' if self.current_player == 'X' else 'X'
        return winner

    def check_winner(self):
        lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8),
                 (0, 3, 6), (1, 4, 7), (2, 5, 8),
                 (0, 4, 8), (2, 4, 6)]
        for a, b, c in lines:
            if self.board[a] != ' ' and self.board[a] == self.board[b] == self.board[c]:
                return self.board[a]
        if ' ' not in self.board:
            return 'draw'
        return None


class QLearningAgent:
    def __init__(self, alpha=0.3, epsilon=1.0, epsilon_min=0.05, epsilon_decay=0.9999):
        self.q_table = defaultdict(lambda: defaultdict(float))
        self.alpha = alpha
        self.epsilon = epsilon
        self.epsilon_min = epsilon_min
        self.epsilon_decay = epsilon_decay

    def choose_action(self, state, available_actions):
        if random.random() < self.epsilon:
            return random.choice(available_actions)
        q_values = self.q_table[state]
        return max(available_actions, key=lambda a: q_values[a])

    def update(self, state, action, reward):
        old_value = self.q_table[state][action]
        self.q_table[state][action] = old_value + self.alpha * (reward - old_value)

    def decay_epsilon(self):
        self.epsilon = max(self.epsilon_min, self.epsilon * self.epsilon_decay)


def train(episodes):
    game = TicTacToe()
    agent = QLearningAgent()
    draws = 0
    report_every = max(1, episodes // 20)

    for episode in range(1, episodes + 1):
        state = game.reset()
        history = []
        winner = None

        while winner is None:
            actions = game.available_actions()
            player = game.current_player
            action = agent.choose_action(state, actions)
            winner = game.make_move(action)
            history.append((state, action, player))
            state = game.get_state()

        if winner == 'draw':
            draws += 1

        for s, a, p in history:
            if winner == 'draw':
                reward = 0.5
            elif winner == p:
                reward = 1.0
            else:
                reward = -1.0
            agent.update(s, a, reward)

        agent.decay_epsilon()

        if episode % report_every == 0:
            draw_rate = draws / report_every
            print(f"episode {episode:>8} | epsilon {agent.epsilon:.3f} | draw rate {draw_rate:.2%}")
            draws = 0

    return agent


def save_q_table(agent, path):
    serializable = {
        ''.join(state): dict(actions)
        for state, actions in agent.q_table.items()
    }
    with open(path, 'w') as f:
        json.dump(serializable, f)


if __name__ == "__main__":
    EPISODES = 200000
    agent = train(EPISODES)
    save_q_table(agent, 'qtable.json')
    print(f"trained {EPISODES} episodes, saved qtable.json with {len(agent.q_table)} states")