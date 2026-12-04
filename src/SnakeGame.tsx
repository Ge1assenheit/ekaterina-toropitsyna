import { useEffect, useReducer, useRef, useState } from 'react';
import { advance, initial, size, target, tickMs, type Direction } from './snake';
import './snake.css';

const messages = [
  'Оказывается, людям это нужно!',
  'Мама — не твоя целевая аудитория.',
  'Ого, кто-то готов платить.',
  'Удержание важнее красивой Figma.',
  'Кажется, мы нащупали PMF!',
];
const keys: Record<string, Direction> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
};
const controls = [
  ['left', '←', 'Влево'], ['up', '↑', 'Вверх'], ['down', '↓', 'Вниз'], ['right', '→', 'Вправо'],
] as const;

export default function SnakeGame() {
  const [game, dispatch] = useReducer(advance, initial);
  const [toast, setToast] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const { phase, score } = game;

  useEffect(() => {
    const dialog = root.current?.closest('dialog');
    if (phase !== 'playing' || !dialog) return;
    root.current?.focus({ preventScroll: true });
    function onKey(event: KeyboardEvent) {
      const direction = keys[event.code];
      if (!direction || !dialog?.open || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      dispatch({ type: 'turn', direction });
    }
    const timer = window.setInterval(() => {
      if (dialog.open) dispatch({ type: 'tick', random: Math.random() });
    }, tickMs);
    dialog.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(timer);
      dialog.removeEventListener('keydown', onKey);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'won' || phase === 'lost') restart.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    setToast(messages[score - 1] ?? '');
    if (!score) return;
    const timer = window.setTimeout(() => setToast(''), 1800);
    return () => window.clearTimeout(timer);
  }, [score]);

  return <div className="snake-app" ref={root} tabIndex={-1}>
    <p className="snake-subtitle">{phase === 'ready' ? 'Собери 5 инсайтов, чтобы твой стартап нашёл свой рынок' : 'Собирай инсайты. Расти. Найди свой рынок.'}</p>
    {phase !== 'ready' && <div className="snake-status"><strong>Инсайты: {score}/{target}</strong><span aria-hidden="true">{Array.from({ length: target }, (_, i) => <i key={i} className={i < score ? 'filled' : ''} />)}</span></div>}
    <div className="snake-stage">
      <div className="snake-board" style={{ gridTemplate: `repeat(${size}, 1fr) / repeat(${size}, 1fr)` }}
        role="img" aria-label={`Поле змейки, ${size} на ${size} клеток`}>
        {Array.from({ length: size * size }, (_, i) => {
          const segment = game.body.indexOf(i);
          const kind = segment === 0 ? 'head' : segment > 0 ? 'body' : i === (phase === 'ready' ? initial.body[0] + 2 : game.food) ? 'food' : '';
          return <span key={i} data-kind={kind} />;
        })}
      </div>
      {phase !== 'playing' && <div className="snake-overlay">
        <div className="snake-card">
          {phase === 'ready' ? <p>Управляй змейкой с помощью стрелок на клавиатуре или клавиш WASD<span className="snake-touch-hint"><br />На телефоне нажимай стрелки под полем.</span></p> : phase === 'won' ? <>
            <span aria-hidden="true">🚀</span><h3>PMF НАЙДЕН!</h3>
            <p>5 инсайтов. 0 рублей выручки.</p><p>Пора привлекать инвестиции 💸</p>
          </> : <><h3>Стартап не выжил 💀</h3><p>До PMF оставалось совсем немного. Или нет.</p></>}
          <button ref={restart} type="button" className="snake-launch" onClick={() => dispatch({ type: 'start', random: Math.random() })}>
            {phase === 'ready' ? 'Запустить стартап →' : phase === 'won' ? 'Запустить новый стартап' : 'Сделать пивот ↻'}
          </button>
        </div>
      </div>}
    </div>
    {phase !== 'ready' && <>
    <div className="snake-toast" role="status">{toast}</div>
    <div className="snake-pad" role="group" aria-label="Управление змейкой">
      {controls.map(([direction, arrow, label]) => <button type="button" key={direction} aria-label={label}
        disabled={phase !== 'playing'} onClick={() => dispatch({ type: 'turn', direction })}>{arrow}</button>)}
    </div>
    </>}
  </div>;
}
