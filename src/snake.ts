export const size = 8;
export const target = 5;
export const tickMs = 400;

export type Direction = 'up' | 'down' | 'left' | 'right';
type Phase = 'ready' | 'playing' | 'won' | 'lost';
export type Game = {
  phase: Phase;
  body: number[];
  direction: Direction;
  turn: Direction | null;
  food: number | null;
  score: number;
};
export type Action =
  | { type: 'start' | 'tick'; random: number }
  | { type: 'turn'; direction: Direction };

const startHead = Math.floor((size - 1) / 2) * (size + 1);
export const initial: Game = {
  phase: 'ready', body: [startHead, startHead - 1, startHead - 2], direction: 'right', turn: null, food: null, score: 0,
};
const opposite: Record<Direction, Direction> = { up: 'down', down: 'up', left: 'right', right: 'left' };

function spawn(body: number[], random: number) {
  const free = [];
  for (let cell = 0; cell < size * size; cell++) {
    if (!body.includes(cell)) free.push(cell);
  }
  return free[Math.floor(random * free.length)];
}

export function advance(game: Game, action: Action): Game {
  if (action.type === 'start') return { ...initial, phase: 'playing', food: spawn(initial.body, action.random) };
  if (game.phase !== 'playing') return game;
  if (action.type === 'turn') {
    if (game.turn || action.direction === game.direction || action.direction === opposite[game.direction]) return game;
    return { ...game, turn: action.direction };
  }

  const direction = game.turn ?? game.direction;
  const head = game.body[0];
  const x = head % size + Number(direction === 'right') - Number(direction === 'left');
  const y = Math.floor(head / size) + Number(direction === 'down') - Number(direction === 'up');
  const next = y * size + x;
  const grows = next === game.food;
  // On a normal step the tail vacates its cell before the head arrives.
  const remaining = grows ? game.body : game.body.slice(0, -1);
  if (x < 0 || x >= size || y < 0 || y >= size || remaining.includes(next)) return { ...game, phase: 'lost' };
  const body = [next, ...remaining];
  const score = game.score + Number(grows);
  const won = score === target;
  const food = won ? null : grows ? spawn(body, action.random) : game.food;
  return { phase: won ? 'won' : 'playing', body, food, score, direction, turn: null };
}
