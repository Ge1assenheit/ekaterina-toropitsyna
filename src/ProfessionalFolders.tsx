import './professional-folders.css';

const experience = [
  ['Запуск', 'От исследования потребности до проверки спроса и первой версии'],
  ['Рост', 'Проверяю, что помогает привлекать и удерживать пользователей'],
  ['ИИ и автоматизация', 'Внедряю ИИ, чтобы у команды было больше времени на клиентов и рост прибыли'],
  ['Управление разработкой', 'Собираю команду, выстраиваю процессы, веду приоритеты, бюджет и выпуск проекта'],
];

const workingSkills = [
  ['Документация', 'База знаний для 250 сотрудников, учебный навигатор для 500 студентов'],
  ['Организация событий', 'Запускала B2B event-агентство, организовывала ПИЩЁВКА3D и ProductCamp'],
  ['Комьюнити', 'Участвовала в проектировании сообщества на 500+ человек'],
  ['Публичные выступления', 'Выступала как спикер на «Дне молодёжи» и SkillUp'],
  ['Партнёрства и коллаборации', '1000+ контактов из разных отраслей. Генерирую минимум 10 идей коллабораций'],
  ['Коммуникация', 'Проходила курсы риторики по методике Станиславского у А. А. Черных'],
];

const practice = [
  ['ВкусВилл × вузы', 'Приём в магистратуры · цифровой сервис', './cases/vkusvill.html'],
  ['GenEra', 'B2B SaaS · запуск с нуля', './cases/genera.html'],
  ['Газпром нефть', 'Исследование · стратегия развития', './cases/energotekhnohub.html'],
  ['Сервис бронирования', 'TravelTech · запуск с нуля', './cases/booking.html'],
];

export function ExperienceFolder({ showFolder }: { showFolder: (folder: 'process' | 'contacts') => void }) {
  return <div className="profile-sheet">
    <div className="experience-facts" aria-label="Опыт в цифрах и направлениях">
      <div><strong>4+ года</strong><span>в цифровых продуктах</span></div>
      <div><strong>5+ запусков</strong><span>продуктов с нуля</span></div>
      <div><strong>B2B / B2C / B2G</strong><span>бизнес · люди · госсектор</span></div>
    </div>
    <h3 className="experience-section-title">Чем могу быть полезна</h3>
    <dl className="experience-list">{experience.map(([title, copy]) =>
      <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>
    )}</dl>
    <section className="experience-practice experience-section" aria-labelledby="practice-title">
      <h3 id="practice-title">Проектная практика <span>2024–2026</span></h3>
      <div className="experience-cases">{practice.map(([title, caption, href]) =>
        <a key={href} href={href} className="experience-case"><strong>{title}</strong><span>{caption}</span></a>
      )}</div>
      <p className="experience-practice-note">Также работала над цифровизацией приёмной кампании ГУАП и исследованием для ML-продукта ГК «Галактика», производителя молочных продуктов</p>
    </section>
    <section className="experience-career experience-section" aria-labelledby="career-title">
      <h3 id="career-title">Профессиональный путь</h3>
      <dl className="career-lines">
        <div><dt>2025–2026</dt><dd><strong><a href="./cases/vtoraya-smena.html" aria-label="Кейс «Вторая смена» / «Unify Lab»">«Вторая смена» / «Unify Lab»</a></strong><span className="career-role">Head of Product Growth</span><span className="career-summary">Переупаковка продуктовой линейки · поиск новых каналов привлечения</span></dd></div>
        <div><dt>2024–2025</dt><dd><strong><a href="./cases/veresking.html" aria-label="Кейс Veresking / Meta Time">Veresking / Meta Time</a></strong><span className="career-role">Product Manager</span><span className="career-summary">Поиск точек роста продукта · пивот</span></dd></div>
        <div><dt>2022–2024</dt><dd><strong><a href="./cases/repetitorskaya-imperiya.html" aria-label="Кейс «Репетиторская империя»">Репетиторская империя</a></strong><span className="career-role">Управление продуктом и IT-проектами</span><span className="career-summary">Развитие LMS · планирование разработки · руководство поддержкой</span></dd></div>
        <div><dt>Ранее</dt><dd className="career-earlier">
          <div><strong>Baskin Robbins</strong><span className="career-role">Региональный маркетинг и SMM</span></div>
          <div><strong>Репетитор по математике</strong><span className="career-role">Подготовка к ОГЭ и ЕГЭ</span></div>
        </dd></div>
      </dl>
    </section>
    <div className="experience-bottom-grid">
      <section className="experience-product" aria-labelledby="product-title">
        <h3 id="product-title">Мой продукт</h3>
        <a href="./cases/itmo-course.html" className="experience-case experience-bottom-card">
          <strong>Курс для ИТМО</strong>
          <span>Авторский курс по проектному управлению в Notion</span>
        </a>
      </section>
      <section className="experience-education" aria-labelledby="education-title">
        <h3 id="education-title">Образование</h3>
        <div className="experience-bottom-card education-card">
          <div><div className="education-heading"><a href="https://itmo.ru/ru/" target="_blank" rel="noopener noreferrer">ИТМО</a><span className="education-grade">Ср.балл 4,9</span></div><span className="education-degree">Магистр · Управление высокотехнологичным бизнесом</span></div>
          <div><div className="education-heading"><a href="https://guap.ru/" target="_blank" rel="noopener noreferrer">ГУАП</a><span className="education-grade">Ср.балл 5,0</span></div><span className="education-degree">Бакалавр · Инноватика и управление интеллектуальной собственностью</span></div>
        </div>
      </section>
    </div>
    <section className="experience-section" aria-labelledby="languages-title">
      <h3 id="languages-title">Языки</h3>
      <p>Русский — родной · Английский — B2</p>
    </section>
    <section className="experience-technology" aria-labelledby="technology-title">
      <h3 id="technology-title">Технологии и ИИ</h3>
      <div className="experience-technology-grid">
        <div><h4>Техническая база</h4><p>Прошла повышение квалификации по фронтенд-разработке: HTML, CSS и JavaScript. Знаю основы Python и SQL</p></div>
        <div><h4>На стыке бизнеса и разработки</h4><p>Веду продуктовую и техническую документацию, перевожу задачи между бизнесом и разработкой. Разбираюсь в API, базах данных и BI-инструментах</p></div>
      </div>
      <p className="experience-technology-note"><strong>Прототипирую с помощью ИИ</strong><span>Это портфолио — пример: придумала концепцию рабочего стола и собирала сайт с Codex по итерациям, проверяя решения на разных экранах</span></p>
    </section>
    <section className="experience-skills" aria-labelledby="skills-title">
      <h3 id="skills-title">Soft Skills</h3>
      <dl className="experience-skills-list">{workingSkills.map(([title, copy]) =>
        <div key={title}><dt>{title}</dt><dd>
          {title === 'Организация событий' ? <>Запускала B2B event-агентство, организовывала <a href="https://pischevka3d.ru/" target="_blank" rel="noopener noreferrer">ПИЩЁВКА3D</a> и <a href="https://productcamp.ru/" target="_blank" rel="noopener noreferrer">ProductCamp</a></>
            : title === 'Публичные выступления' ? <>Выступала как спикер на <a href="./docs/day-of-youth.pdf" target="_blank" rel="noopener noreferrer">«Дне молодёжи»</a> и <a href="https://t.me/skillup_aiesec" target="_blank" rel="noopener noreferrer">SkillUp</a></>
              : copy}
        </dd></div>
      )}</dl>
    </section>
    <div className="experience-actions">
      <button type="button" className="profile-action experience-contact" onClick={() => showFolder('contacts')}>Связаться со мной</button>
      <button type="button" className="experience-work-link" onClick={() => showFolder('process')}>Как можем поработать?</button>
    </div>
  </div>;
}

const roadmap = [
  ['Бизнес-цель', 'Согласуем результат, ограничения и критерии успеха'],
  ['Исследование', 'Изучу пользователей, процессы и данные'],
  ['Проверка', 'Проверю решение в пилоте или эксперименте'],
  ['Реализация', 'Организую разработку и запущу решение'],
  ['Развитие', 'Оценим эффект и определим следующие шаги'],
];

const workFormats = [
  ['Найм', 'Присоединюсь к вашей команде и возьму ответственность за продукт или направление'],
  ['Проект', 'Согласуем задачу и результат. При необходимости подключу дизайнеров и разработчиков'],
  ['Сопровождение', 'Буду регулярно разбирать результаты и метрики, помогать выбирать следующие шаги'],
];

export function WorkFolder({ showFolder }: { showFolder: (folder: 'team' | 'hire' | 'contacts') => void }) {
  return <div className="profile-sheet">
    <h3>Как строится работа</h3>
    <ol className="work-roadmap" role="list">{roadmap.map(([title, copy]) =>
      <li key={title}><strong>{title}</strong><p>{copy}</p></li>
    )}</ol>
    <h3>Форматы сотрудничества</h3>
    <dl className="work-formats">{workFormats.map(([title, copy]) =>
      <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>
    )}</dl>
    <footer className="work-footer">
      <button type="button" className="profile-action experience-contact" onClick={() => showFolder('contacts')}>Связаться</button>
      <nav className="work-related" aria-label="Больше о моей работе">
        <button type="button" onClick={() => showFolder('team')}>
          <strong>Смотреть кейсы</strong>
          <span>От первой гипотезы до запуска</span>
        </button>
        <button type="button" onClick={() => showFolder('hire')}>
          <strong>Мой опыт</strong>
          <span>Какие продукты и команды я вела</span>
        </button>
      </nav>
    </footer>
  </div>;
}
