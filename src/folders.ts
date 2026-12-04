export type FolderKey = "team" | "hire" | "process" | "contacts";
export type FolderItem = [label: string, title: string, href?: string, summary?: string, image?: string];
export type FolderData = { eyebrow: string; title: string; intro: string; items: FolderItem[]; footnote: string };

export const folders: Record<FolderKey, FolderData> = {
  team: {
    eyebrow: 'ПАПКА 01 / КЕЙСЫ',
    title: 'Кейсы',
    intro: 'Как я запускала и развивала продукты, собирала команды и проверяла новые направления',
    items: [
      ['EDTECH · PRODUCT & DELIVERY LEAD · 2025–2026', 'ВкусВилл × РЭУ и Росбиотех', './cases/vkusvill.html',
        'За два месяца с командой запустила MVP цифрового отбора в магистратуру РЭУ: Telegram-ботов с ИИ-помощником связали с CRM. После пилота ВкусВилл вернулся за полноценным веб-сервисом для двух вузов.',
        './assets/vkusvill/dashboard-reu.jpg'],
      ['EDTECH · GROWTH PRODUCT LEAD · 2025–2026', 'Вторая смена', './cases/vtoraya-smena.html',
        'Пересобрала продуктовую линейку и позиционирование компании для образовательных организаций, проверила 8 каналов привлечения. Тесты привели в воронку продаж пять проектов на 11 млн ₽. Помогла запустить кружки «Дети Цифры» — в пилоте участвовали 140+ детей.',
        './assets/vtoraya-smena/site-card.webp'],
      ['E-COMMERCE · PRODUCT & DELIVERY LEAD · 2025', 'GenEra', './cases/genera.html',
        'Создала B2B SaaS с нуля. Исследовала работу продавцов Wildberries, спроектировала пользовательские сценарии и запустила с командой сервис аналитики.',
        './assets/genera/table.png'],
      ['EDTECH · PRODUCT OWNER', 'Курс по Notion', './cases/itmo-course.html',
        'Создала курс по управлению проектами в Notion. Преподаватели учатся отслеживать прогресс нескольких студенческих команд между занятиями. ИТМО включил курс в программу для преподавателей, а ФТМИ приобрёл для своих дисциплин.',
        './assets/itmo-course/course-card.webp'],
      ['CONTECH · PRODUCT MANAGER · 2024–2025', 'Veresking', './cases/veresking.html',
        'Исследовала, почему платформа аренды спецтехники не давала ожидаемого результата. Предложила пивот — продавать владельцам техники продвижение их страниц, с которых арендаторы могут позвонить напрямую. Три компании оплатили пилот. Сегодня команда развивает это направление как отдельный маркетинговый сервис «ПрофСпейс».',
        './assets/veresking/bulldozer.webp'],
      ['TRAVELTECH · DELIVERY LEAD · 2026', 'Booking-сервис (NDA)', './cases/booking.html',
        'Управляла разработкой сервиса. Вместе с отельерами определила состав MVP и проработала сценарии бронирования. Когда интеграция задержалась, перенесла разработку панели модератора на более ранний этап, чтобы команда могла продолжать работу.',
        './assets/booking/interfaces.webp'],
      ['EDTECH · IT PROJECT MANAGER · 2022–2024', 'Репетиторская империя', './cases/repetitorskaya-imperiya.html',
        'Координировала разработку LMS. С командой запустила на платформе около 6 образовательных продуктов и внедрила систему геймификации. По данным Jira, время выпуска функций сократилось примерно вдвое. Отток учеников снизился на ≈20%.',
        './assets/repetitorskaya-imperiya/platform.webp'],
      ['ENERGYTECH · EDTECH · PRODUCT ANALYST & STRATEGY · 2024', 'Энерготехнохаб (NDA)', './cases/energotekhnohub.html',
        'Вместе с командой разработала трёхлетнюю стратегию развития программы поддержки стартапов в ТЭК. Провела 30 интервью, изучила 40 аналогов и предложила 10 новых точек входа для студентов и стартапов. Заказчик принял стратегию.',
        './assets/energotekhnohub/logo.svg']
    ],
    footnote: ''
  },
  hire: {
    eyebrow: 'ПАПКА 02 / БЭКГРАУНД',
    title: 'Мой опыт',
    intro: 'Запускаю и развиваю цифровые продукты, выстраиваю процессы и кросс-функциональные команды',
    items: [],
    footnote: ''
  },
  process: {
    eyebrow: 'ПАПКА 03 / РАБОТА СО МНОЙ',
    title: 'Как можем поработать?',
    intro: '',
    items: [],
    footnote: ''
  },
  contacts: {
    eyebrow: 'ПАПКА 04 / НА СВЯЗИ',
    title: 'Контакты',
    intro: 'Лучше написать мне в Telegram или на почту. Звонок могу пропустить.',
    items: [
      ['TELEGRAM', '@Gelassenheit_kt', 'https://t.me/Gelassenheit_kt'],
      ['ПОЧТА', 'toropitcyna.e@gmail.com', 'mailto:toropitcyna.e@gmail.com'],
      ['ТЕЛЕФОН', '+7 908 442-93-64', 'tel:+79084429364']
    ],
    footnote: ''
  }
};
