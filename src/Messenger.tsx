import './messenger.css';

export function Messenger({ firstVisit }: { firstVisit: boolean }) {
  return <>
    <header className="messenger-header">
      <img src="./assets/messenger/portrait.webp" alt="" width="48" height="48" />
      <div><h2 id="dialog-title">Екатерина Торопицына</h2><small>online</small></div>
    </header>
    <section className="messenger-thread" aria-label="Входящие сообщения" tabIndex={0} data-arriving={firstVisit}>
      <article className="messenger-bubble">
        <p>Привет! Кажется, ты решил исследовать весь мой цифровой мир 👀</p>
      </article>
      <article className="messenger-bubble">
        <p>За пределами портфолио я тоже постоянно что-нибудь придумываю и запускаю. Если хочется поболтать, побрейнштормить, предложить мне что-то или просто познакомиться - <a href="https://t.me/gelassenheit_kt" target="_blank" rel="noopener noreferrer">напиши мне в телеграм</a>.</p>
      </article>
      <div className="messenger-last">
        <article className="messenger-bubble">
          <p>А ещё у меня тут один эксперимент: я недавно начала снимать контент и развивать личный бренд.</p>
          <p>Но сейчас мне не хочется строить его только вокруг профессионального, хочу научиться вдохновлять и заставлять попробовать что-то новое.</p>
          <p>Блог в стадии MVP, но можно подсмотреть за процессом 🤍</p>
        </article>
        <div className="messenger-links">
          <a href="https://instagram.com/cathemaris" target="_blank" rel="noopener noreferrer" aria-describedby="instagram-note"><strong>Instagram*</strong> — подсмотреть эксперимент</a>
          <a href="https://t.me/cathemari" target="_blank" rel="noopener noreferrer"><strong>Telegram-канал</strong> — читать заметки</a>
        </div>
        <small id="instagram-note">*Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещённой на территории РФ.</small>
      </div>
    </section>
  </>;
}
