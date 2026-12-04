import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { folders } from './folders';
import './notes.css';

const entries = [
  { id: "tasks", addedAt: "2026-11-18T10:15:00+03:00", text: 'список дел:\n\n• сходить на конную тренировку\n• купить овощи\n• разговорный клуб по английскому\n• разобрать фотоплёнку\n• провести 5 интервью' },
  { id: "car", addedAt: "2026-11-12T19:40:00+03:00", text: 'я, кстати, могу помочь привезти автомобиль из Кореи, Японии и Китая. пишите в тг' },
  { id: "ai", addedAt: "2026-11-05T16:20:00+03:00", text: 'не забыть заснять серию роликов про идеи лёгкого, но креативного применения ИИ в жизни!!! 👹' },
  { id: "idea", addedAt: "2026-10-26T21:05:00+03:00", text: 'хорошая идея без реализации ничего не стоит\n\nно и реализация без понимания, зачем это людям, тоже' },
  {
    id: "launch",
    addedAt: "2026-10-22T18:30:00+03:00",
    text: `запуск / первые 100 пользователей

где искать:

✓ личные контакты — первые интервью, не масштабируется

? тг-посевы — проверить 3 небольших канала, сравнить стоимость целевого действия

? партнёрства — кажется, тут есть потенциал. подумать, что можем дать партнёрам взамен доступа к аудитории

✕ широкий таргет — пока рано, сольём бюджет

→ холодные сообщения — протестировать 2 оффера, НЕ рассылать всем одно и то же, разбить ЦА на сегменты

проверяем: узкий сегмент + конкретная боль

следующий шаг: собрать первые 100 целевых регистраций, поговорить с 10 пользователями, посмотреть, кто реально дошёл до нужного действия.

p.s. 100 регистраций ≠ 100 пользователей 🫠`,
  },
];
export const initialNotes = entries.map(note => note.text);
const telegram = folders.contacts.items.find(([label]) => label === 'TELEGRAM')?.[2];
const linkText = 'пишите в тг';

function noteTitle(text: string) {
  return text.trim().split('\n')[0] || 'Пустая заметка';
}

const options = { timeZone: 'Europe/Moscow' };
const dates = entries.map(({ addedAt }) => {
  const date = new Date(addedAt);
  return {
    month: date.toLocaleString('ru', { ...options, month: 'long' }),
    short: date.toLocaleDateString('ru', options),
    full: date.toLocaleDateString('ru', { ...options, dateStyle: 'long' }),
    time: date.toLocaleTimeString('ru', { ...options, timeStyle: 'short' }),
  };
});

function NoteText({ text, id, update }: { text: string; id: string; update: (value: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // The browser owns the caret and undo history while typing.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || document.activeElement === el) return;
    const start = id === 'car' && telegram ? text.indexOf(linkText) : -1;
    el.textContent = text;
    if (id === 'launch') {
      const fragment = document.createDocumentFragment();
      const lines = text.split('\n');
      lines.forEach((line, index) => {
        if (index) fragment.append('\n');
        const label = index === 0 ? line : line.match(/^(где искать:|проверяем:|следующий шаг:)/)?.[0];
        if (label) {
          const strong = document.createElement('strong');
          strong.textContent = label;
          fragment.append(strong, line.slice(label.length));
        } else {
          fragment.append(line);
        }
      });
      el.replaceChildren(fragment);
    }
    if (id === 'tasks') {
      const match = /^• (купить овощи)$/m.exec(text);
      if (match) {
        const offset = match.index + 2;
        const done = document.createElement('s');
        done.textContent = match[1];
        el.replaceChildren(text.slice(0, offset), done, text.slice(offset + match[1].length));
      }
    }
    if (start >= 0 && telegram) {
      const link = document.createElement('a');
      link.href = telegram;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.contentEditable = 'false';
      link.textContent = linkText;
      el.replaceChildren(text.slice(0, start), link, text.slice(start + linkText.length));
    }
  }, [text, id]);
  return <div ref={ref} className="notes-body" role="textbox" aria-multiline="true" aria-label="Текст заметки"
    contentEditable="plaintext-only" onInput={event => update(event.currentTarget.innerText)} />;
}

export function Notes({ drafts, change }: { drafts: string[]; change: (index: number, text: string) => void }) {
  const [index, setIndex] = useState(0);
  const [showList, setShowList] = useState(true);
  const listRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  function select(next: number) {
    setIndex(next);
    setShowList(false);
    if (sheetRef.current) sheetRef.current.scrollTop = 0;
    if (window.matchMedia('(max-width: 600px)').matches)
      requestAnimationFrame(() => sheetRef.current?.querySelector('button')?.focus());
  }
  return <div className="notes-layout" data-view={showList ? 'list' : 'sheet'}>
    <nav ref={listRef} aria-label="Список заметок" className="notes-list">
      {drafts.map((text, i) => {
        const lines = text.trim().split('\n').filter(Boolean);
        const title = noteTitle(text);
        const preview = lines[1] || (entries[i].id === 'car' ? 'Фотография' : title.split(' ').slice(4).join(' '));
        return <Fragment key={entries[i].id}>
          {dates[i].month !== dates[i - 1]?.month && <h3>{dates[i].month}</h3>}
          <button type="button" aria-current={index === i ? 'true' : undefined}
          onClick={() => select(i)}><strong>{title}</strong><small><time dateTime={entries[i].addedAt}>{dates[i].short}</time><span>{preview}</span></small></button>
        </Fragment>;
      })}
    </nav>
    <section ref={sheetRef} className="notes-sheet" aria-label="Содержимое заметки">
      <button className="notes-back" type="button" onClick={() => {
        setShowList(true);
        requestAnimationFrame(() => listRef.current?.querySelector<HTMLButtonElement>('[aria-current]')?.focus());
      }}>‹ Заметки</button>
      <time className="note-date" dateTime={entries[index].addedAt}>{dates[index].full} в {dates[index].time}</time>
      <NoteText key={index} text={drafts[index]} id={entries[index].id} update={text => change(index, text)} />
      {entries[index].id === 'car' && <img className="notes-car" src="./assets/notes/car.jpg" alt="Екатерина у автомобиля с включёнными фарами" />}
    </section>
  </div>;
}
