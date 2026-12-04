import { lazy, Suspense, useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatedAvatar } from './AnimatedAvatar';
import { folders, type FolderKey } from './folders';

import { ExperienceFolder, WorkFolder } from './ProfessionalFolders';

import { outfits, Wardrobe, WhiskyAlbum, type Outfit } from './PersonalFolders';

import { Notes, initialNotes } from './Notes';

import { Messenger } from './Messenger';

const SnakeGame = lazy(() => import('./SnakeGame'));

type Panel = FolderKey | 'wardrobe' | 'cat' | 'notes' | 'game' | 'messenger';

export function App() {
  const [drafts, setDrafts] = useState(initialNotes);
  const [dark, setDark] = useState(false);
  const [activeFolder, setActiveFolder] = useState<Panel | null>(null);
  const [messengerSeen, setMessengerSeen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.body.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1e201e' : '#f7f5f0');
  }, [dark]);

  const openFolder = useCallback((key: Panel, trigger: HTMLElement | null) => {
    lastTrigger.current = trigger;
    setActiveFolder(key);
  }, []);

  useEffect(() => {
    function openLinkedFolder() {
      const key = ({ '#cases': 'team', '#hire': 'hire' } as const)[window.location.hash as '#cases' | '#hire'];
      if (key) openFolder(key, document.querySelector<HTMLElement>(`[data-folder="${key}"]`));
    }
    openLinkedFolder();
    window.addEventListener('hashchange', openLinkedFolder);
    return () => window.removeEventListener('hashchange', openLinkedFolder);
  }, [openFolder]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeFolder || !dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    } else {
      dialog.scrollTop = 0;
      dialog.querySelector<HTMLButtonElement>('.dialog-close')?.focus({ preventScroll: true });
    }
  }, [activeFolder]);

  function handleShellClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as Element;
    const lamp = target.closest<HTMLButtonElement>('#theme-toggle');
    if (lamp) {
      setDark(value => !value);
      lamp.classList.remove('is-pulling');
      void lamp.offsetWidth;
      lamp.classList.add('is-pulling');
      return;
    }
    const button = target.closest<HTMLButtonElement>('[data-folder], [data-open]');
    const key = button?.dataset.folder ?? button?.dataset.open;
    if (button && key && key in folders) openFolder(key as FolderKey, button);
  }

  const [selected, setSelected] = useState(outfits[0]);
  const [outfitError, setOutfitError] = useState('');
  const latestChoice = useRef(0);
  async function chooseOutfit(look: Outfit) {
    const request = ++latestChoice.current;
    setOutfitError('');
    if (selected === look) return;
    const image = new Image();
    image.src = look.portrait;
    try {
      await image.decode();
      if (request === latestChoice.current) setSelected(look);
    } catch {
      if (request === latestChoice.current) setOutfitError('Не удалось загрузить наряд. Попробуйте выбрать его ещё раз.');
    }
  }

  const personal = activeFolder === 'wardrobe' || activeFolder === 'cat' || activeFolder === 'notes' || activeFolder === 'game' || activeFolder === 'messenger';
  const folder = activeFolder && !personal ? folders[activeFolder] : null;
  return <>
<div className="app-shell" id="home" onClick={handleShellClick}>
    <div className="paper-noise" aria-hidden="true"></div>
    <header className="topbar">
      <div className="window-dots" aria-hidden="true"><i></i><i></i><i></i></div>
      <span className="topbar-tags">product <b>|</b> discovery <b>|</b> delivery <b>|</b> ai</span>
      <span className="topbar-label">PORTFOLIO</span>
    </header>
    <button className="lamp" id="theme-toggle" type="button" aria-label={dark ? "Включить свет" : "Выключить свет"} aria-pressed={dark} title="Включить или выключить свет">
      <span className="lamp-cord"></span><span className="lamp-shade"></span><span className="lamp-bulb"></span>
      <svg className="lamp-rays" viewBox="0 0 120 90" fill="none" aria-hidden="true"><path d="M60 57v24M38 52 24 71M82 52 96 71M28 32 8 37M92 32l20 5M40 69l-6 12M80 69l6 12"/></svg>
    </button>
    <main className="hero" aria-label="Разделы портфолио">
      <section className="intro">
        <h1><img className="name-lettering" src="./assets/name-lettering.png" alt="Екатерина Торопицына" /></h1>
        <p className="intro-line">Запускаю и развиваю<br /> цифровые продукты</p>
      </section>
      <div className="portrait-stage" id="avatar-stage" aria-label="Рисованный аватар Екатерины">
        <svg className="red-orbit" viewBox="0 0 700 600" fill="none" aria-hidden="true"><path d="M11 493C95 356 336 175 522 93c98-44 166-18 119 55C567 263 349 450 184 511 24 545-19 535 11 493Z"/></svg>
        <AnimatedAvatar src={selected.portrait} className={selected.id === 'original' ? 'avatar-original' : undefined} alt="Рисованный портрет Екатерины в звёздных очках" />
      </div>
      <nav className="folders" aria-label="Рабочие разделы портфолио">
        <button className="folder folder-featured" type="button" data-folder="team"><svg viewBox="0 0 120 105" fill="none" aria-hidden="true"><path className="folder-outline" d="M8 30V20q0-7 7-7h33q6 0 11 9l5 7h41q8 0 8 8v54q0 8-8 8H15q-7 0-7-8Z"/><path className="folder-hatch" d="m85 96 20-15m-13 16 15-11m-7 10 9-7"/></svg><span className="folder-content"><FolderIcon kind="code" /><span className="folder-label">Кейсы</span></span></button>
        <button className="folder" type="button" data-folder="hire"><svg viewBox="0 0 120 105" fill="none" aria-hidden="true"><path className="folder-outline" d="M8 30V20q0-7 7-7h33q6 0 11 9l5 7h41q8 0 8 8v54q0 8-8 8H15q-7 0-7-8Z"/><path className="folder-hatch" d="m85 96 20-15m-13 16 15-11m-7 10 9-7"/></svg><span className="folder-content"><FolderIcon kind="person" /><span className="folder-label">Мой опыт</span></span></button>
        <button className="folder" type="button" data-folder="process"><svg viewBox="0 0 120 105" fill="none" aria-hidden="true"><path className="folder-outline" d="M8 30V20q0-7 7-7h33q6 0 11 9l5 7h41q8 0 8 8v54q0 8-8 8H15q-7 0-7-8Z"/><path className="folder-hatch" d="m85 96 20-15m-13 16 15-11m-7 10 9-7"/></svg><span className="folder-content"><FolderIcon kind="layers" /><span className="folder-label">Работа<br />со мной</span></span></button>
        <button className="folder folder-contacts" type="button" data-folder="contacts"><svg viewBox="0 0 120 105" fill="none" aria-hidden="true"><path className="folder-outline" d="M8 30V20q0-7 7-7h33q6 0 11 9l5 7h41q8 0 8 8v54q0 8-8 8H15q-7 0-7-8Z"/><path className="folder-hatch" d="m85 96 20-15m-13 16 15-11m-7 10 9-7"/></svg><span className="folder-content"><FolderIcon kind="mail" /><span className="folder-label">Контакты</span></span></button>
        <span className="folders-note" aria-hidden="true"><span>пообщаемся?</span><svg viewBox="0 0 130 55" fill="none"><path d="M124 47C88 18 46 8 8 18M24 6L8 18l21 5" /></svg></span>
      </nav>
      <img className="landscape-sketch mountain-sketch" src="./assets/sketch-mountains.png" alt="" aria-hidden="true" />
      <img className="landscape-sketch trees-sketch" src="./assets/sketch-trees.png" alt="" aria-hidden="true" />
    </main>
    <footer className="ground-line" aria-hidden="true"><span>＋</span><span>＋</span></footer>
    <div className="dock" aria-label="Личные разделы" role="group">
      <button type="button" aria-haspopup="dialog" aria-label="Выбрать новый аутфит" onClick={event => openFolder('wardrobe', event.currentTarget)} className="dock-item" title="Выбрать новый аутфит"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 7c-3 0-4-2-4-4 0-3 8-3 8 1 0 3-4 4-4 7v3L5 25c-3 2-1 6 2 6h26c4 0 5-4 2-6L20 14"/></svg></button>
      <button type="button" aria-haspopup="dialog" aria-label="Моя кошка" onClick={event => openFolder('cat', event.currentTarget)} className="dock-item dock-cat" title="Моя кошка"><img src="./assets/cat-face.png" alt="Лицо кошки Екатерины" /></button>
      <button type="button" className="dock-item" title="Игра — Змейка в поисках PMF" aria-label="Игра — Змейка в поисках PMF" aria-haspopup="dialog" onClick={event => openFolder('game', event.currentTarget)}>
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M12 11c-4 0-6 3-7 8l-2 8c-1 5 3 7 6 4l6-6h10l6 6c3 3 7 1 6-4l-2-8c-1-5-3-8-7-8-3 0-5 2-8 2s-5-2-8-2Z"/><path d="M12 16v7m-3.5-3.5h7"/><circle cx="26" cy="21" r="1.4"/><circle cx="30" cy="17" r="1.4"/></svg>
      </button>
      <button type="button" aria-label="Заметки" aria-haspopup="dialog" onClick={event => openFolder('notes', event.currentTarget)} className="dock-item" title="Заметки"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="7" y="7" width="26" height="29" rx="2"/><path d="M13 4v7m14-7v7M13 17h14m-14 6h14m-14 6h9"/></svg></button>
      <button type="button" className="dock-item" aria-label="Мессенджер" title="Мессенджер" aria-haspopup="dialog" onClick={event => openFolder('messenger', event.currentTarget)}>
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M10 7h20a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6H17l-9 6v-7a6 6 0 0 1-4-6V13a6 6 0 0 1 6-6Z"/><path d="M12 16h16m-16 6h10"/></svg>
      </button>
    </div>
  </div>
    <dialog className={activeFolder === 'cat' ? 'photo-preview' : activeFolder === 'notes' ? 'folder-dialog notes-window' : activeFolder === 'game' ? 'folder-dialog snake-window' : activeFolder === 'messenger' ? 'folder-dialog messenger-window' : 'folder-dialog'} id="folder-dialog" aria-labelledby="dialog-title" ref={dialogRef}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={() => { if (activeFolder === 'messenger') setMessengerSeen(true); setActiveFolder(null); lastTrigger.current?.focus(); }}>
      <div className="dialog-content">
        <button className="dialog-close" type="button" aria-label={activeFolder === 'cat' ? 'Закрыть предпросмотр' : activeFolder === 'notes' ? 'Закрыть заметки' : activeFolder === 'game' ? 'Закрыть игру' : activeFolder === 'messenger' ? 'Закрыть мессенджер' : 'Закрыть папку'} onClick={() => dialogRef.current?.close()}>
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m5 5 10 10M15 5 5 15" /></svg>
        </button>
        {!personal && <p className="dialog-eyebrow" id="dialog-eyebrow">{folder?.eyebrow}</p>}
        {activeFolder !== 'messenger' && <h2 id="dialog-title" hidden={activeFolder === 'cat'}>{activeFolder === 'wardrobe' ? 'Выбрать новый аутфит' : activeFolder === 'cat' ? 'Моя кошка' : activeFolder === 'notes' ? 'Заметки' : activeFolder === 'game' ? <>Змейка в поисках <span className="snake-title-term">product-market fit</span></> : folder?.title}</h2>}
        {activeFolder === 'messenger' ? <Messenger firstVisit={!messengerSeen} /> : activeFolder === 'wardrobe' ? <>
          <Wardrobe selected={selected} choose={chooseOutfit} />
          {outfitError && <p role="alert">{outfitError}</p>}
        </> : activeFolder === 'game' ? <Suspense fallback={<p role="status">Загрузка игры…</p>}><SnakeGame /></Suspense> : activeFolder === 'cat' ? <WhiskyAlbum /> : activeFolder === 'notes' ?
          <Notes drafts={drafts} change={(index, text) => setDrafts(current => current.map((note, i) => i === index ? text : note))} /> : <>
        {folder?.intro && <p className={activeFolder === 'hire' ? 'dialog-intro experience-intro' : 'dialog-intro'} id="dialog-intro">{folder.intro}</p>}
        {activeFolder === 'hire' ? <ExperienceFolder showFolder={setActiveFolder} />
          : activeFolder === 'process' ? <WorkFolder showFolder={setActiveFolder} /> : activeFolder === 'contacts' ? (
          <ul className="contact-directory">
            {folder?.items.map(([label, value, href]) => (
              <li key={label}>
                <a href={href}><small>{label}</small><span>{value}</span></a>
              </li>
            ))}
          </ul>
        ) : <div className={`dialog-items ${activeFolder === 'team' ? 'has-case-card' : ''}`} id="dialog-items">
          {folder?.items.map(([label, title, href, summary, image]) => {
            const content = <>
              {href === './cases/itmo-course.html' && image ? (
                <div className="dialog-item-preview itmo-cover" aria-hidden="true">
                  <span className="itmo-cover-logo" style={{ backgroundImage: `url("${image}")` }} />
                  <span className="itmo-cover-title">Цифровые инструменты преподавателя</span>
                </div>
              ) : href === './cases/energotekhnohub.html' && image ? (
                <div className="dialog-item-preview energy-cover">
                  <img src={image} alt="" />
                  <img src="./assets/energotekhnohub/gazprom-neft.png" alt="Газпром нефть" />
                </div>
              ) : image && <img className="dialog-item-preview" src={image} alt="" />}
              <small>{label}</small><strong>{title}</strong>
              {summary && <span className="dialog-item-summary">{summary}</span>}
            </>;
            return href
              ? <a className="dialog-item dialog-item-link" href={href} key={title}>{content}</a>
              : <div className="dialog-item" key={title}>{content}</div>;
          })}
        </div>}
        <p className="dialog-footnote" id="dialog-footnote" hidden={!folder?.footnote}>{folder?.footnote}</p>
        </>}
      </div>
    </dialog>
  </>;
}

function FolderIcon({ kind }: { kind: 'code' | 'person' | 'layers' | 'mail' }) {
  const paths = {
    code: <><path d="m11 10-6 6 6 6m10-12 6 6-6 6M19 7l-6 18" /></>,
    person: <><circle cx="16" cy="10" r="4"/><path d="M6 27v-2c0-6 4-9 10-9s10 3 10 9v2H6Z" /></>,
    layers: <><path d="m16 5 12 7-12 7-12-7 12-7ZM4 18l12 7 12-7M4 24l12 7 12-7" /></>,
    mail: <><rect x="4" y="7" width="24" height="18" rx="1.5"/><path d="m5 9 11 9L27 9" /></>
  };
  return <svg className="folder-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">{paths[kind]}</svg>;
}
