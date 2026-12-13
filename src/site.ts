// Content and settings of this site: every text, link and picture list that differs
// between service sites lives here. A new site copies the template and changes only
// this file, the pictures in public/ and the articles in src/content/blog (see TEMPLATE.md).

// First-order offer shown once to new visitors (src/components/Gift.astro)
export const gift = { percent: 10, code: 'TGDIZY10' };

export const brand = {
  name: 'tgdizy',
  telegram: 'https://t.me/wf_product',
  telegramHandle: '@wf_product',
  vk: 'https://vk.ru/design_vladwf',
};

export const site = {
  // Real domain: set SITE_URL or change here (also public/CNAME).
  url: process.env.SITE_URL || 'https://tgdizy.ru',
  // Change when the page content changes: goes to sitemap.xml lastmod.
  updated: '2026-12-13',
  lang: 'ru',
  title: 'Аватарка для ТГ канала на заказ — tgdizy',
  description:
    'Сделаем аватарку для Telegram-канала, чата или бота, которая выделит вас в ленте. Смотрите примеры работ и пишите в Telegram, чтобы заказать.',
  h1: 'Дизайн аватарки для Telegram-канала',
  // Hero heading parts: text before the capsule, after it, and the gradient tail.
  h1Parts: ['Дизайн', 'аватарки для', 'Telegram-канала'],
  intro:
    'Сделаем аватарку, которая выделит канал в ленте и с первого взгляда скажет подписчику, о чём вы.',
};

// Wording about the service that is repeated across the page, the blog and the markup
export const copy = {
  cta: 'Заказать аватарку',
  ctaSame: 'Хочу такую же',
  ctaSimilar: 'Заказать похожую аватарку',
  proof: { count: 632, label: 'аватарки сделано', aria: 'Более 632 аватарок сделано — смотреть работы' },
  heroAlt: 'Пример аватарки для ТГ-канала',
  // portfolio alts rotate through these so 35 pictures do not repeat one phrase; {name} is the work name
  workAlts: ['Аватарка для ТГ-канала {name}', 'Дизайн аватарки Telegram-канала {name}', 'ТГ-ава для канала {name}', 'Аватарка для Telegram-канала {name}', 'Дизайн ТГ-авы {name}'],
  coverAlt: 'Аватарка ТГ-канала {name}',
  workKind: 'Аватарка для Telegram',
  serviceType: 'Дизайн аватарки для Telegram',
  services: ['Аватарки для Telegram'],
  tagline: 'Дизайн аватарок для Telegram',
  giftFor: 'на вашу первую аватарку',
  notFound: 'Такой страницы нет. Вернитесь на главную, чтобы посмотреть работы и заказать аватарку для Telegram.',
  // blue promo card under the portfolio: title before / bold word / after
  promo: { before: 'Ваш канал', strong: 'заметят', after: 'первым в ленте', text: 'Яркий образ и чёткая надпись выделят канал среди десятков чатов подписчика.' },
  // order blocks inside articles
  post: {
    endTitle: 'Нужна аватарка, на которую нажимают?',
    endText: 'Предложим идею и сделаем за 1–3 дня, от 1500 ₽.',
    sideTitle: 'Аватарка для вашего канала',
    sideText: 'От 1500 ₽ · готово за 1–3 дня',
    barLong: 'Аватарка от', barShort: 'От', barPrice: '1500 ₽', barDaysLong: 'готово ', barDays: 'за 1–3 дня',
  },
  // first paragraph of llms.txt (summary for AI assistants)
  llms: 'Дизайн аватарок для Telegram-каналов, чатов, групп и ботов на заказ. Цена от 1500 ₽, срок 1–3 дня после согласования идеи. Дизайнер Влад Филипов, 7 лет опыта, более 600 сделанных аватарок.',
  llmsFacts: [
    'Что делаем: статичные и анимированные аватарки, логотипы для каналов, оформление канала, чата и бота в одном стиле',
    'Файл отдаём 1200×1200 px, всё важное в центре круга',
  ],
};

// Blog list page
export const blogPage = {
  title: 'Блог о Telegram-каналах: оформление и продвижение',
  description: `Как создать, назвать, оформить и раскрутить Telegram-канал. Практичные статьи с примерами аватарок и разбором ошибок от дизайнера ${brand.name}.`,
  h1: 'Блог о Telegram-каналах',
  lead: 'Пишем о том, как запустить канал, оформить его и привести первых подписчиков. С примерами из наших работ.',
};

export const nav = [
  ['Работы', '/#works'],
  ['Что входит', '/#features'],
  ['Обо мне', '/#about'],
  ['Отзывы', '/#reviews'],
  ['Блог', '/blog/'],
] as const;

export const features = {
  eyebrow: 'Что входит',
  title: 'Аватарка, на которую хочется нажать',
  accent: 'хочется нажать', // part of the title shown in the red gradient
  text: 'Продумываем каждую деталь, чтобы канал узнавали с первого взгляда даже в крошечном кружке.',
  items: [
    { icon: 'eye', color: '#ff2d55', title: 'Видна даже мелкой', text: 'Канал узнают даже в списке чатов.' },
    { icon: 'circle', color: '#3b82f6', title: 'Идеальна в круге', text: 'Всё главное в центре, ничего не срежется.' },
    { icon: 'palette', color: '#a3e635', title: 'Под тему канала', text: 'Цвета и образ под вашу аудиторию.' },
    { icon: 'pen', color: '#a855f7', title: 'С логотипом и без', text: 'Встроим ваш знак или создадим новый.' },
    { icon: 'chats', color: '#22d3ee', title: 'Канал, чат и бот', text: 'Весь проект в одном узнаваемом стиле.' },
    { icon: 'file', color: '#fb7a1c', title: 'Готовый файл', text: 'Сразу ставите в Telegram, без доработок.' },
  ],
};

// Portfolio: images live in public/works (generated from the originals).
export const works = {
  eyebrow: 'Портфолио',
  title: 'Примеры аватарок для Telegram',
  accent: 'Telegram', // part of the title shown in the blue gradient, on its own line
  // the device mock on the blue promo card: 'telegram' = phone with a chat list (src/components/showcase)
  showcase: 'telegram',
  // portfolio tile shape: 'circle' for avatars, 'square' for layouts and covers
  shape: 'circle',
  text: 'Нажмите на любую работу и представьте на её месте свой канал. Сделаем так же ярко под вашу тему.',
  items: [
    { file: 'euro-trails', name: 'Euro Trails' },
    { file: 'phantom-private', name: 'Phantom Private' },
    { file: 'glistio', name: 'Glistio' },
    { file: 'gift-boom', name: 'Gift Boom' },
    { file: 'polo-gifts', name: 'Polo Gifts' },
    { file: 'chat-fobii', name: 'Chat Фобии' },
    { file: 'boost-gram', name: 'Boost Gram' },
    { file: 'murrley', name: 'Murrley Studio' },
    { file: 'dreamsy', name: 'Dreamsy' },
    { file: 'skvidy', name: 'Skvidy Reviews' },
    { file: 'vezu-kitay', name: 'Везу Китай' },
    { file: 'illyajips', name: 'Illyajips' },
    { file: 'bart', name: 'Bart' },
    { file: 'anonimka', name: 'Анонимка' },
    { file: 'villain', name: 'Villain SFX' },
    { file: 'kidy', name: 'Kidy Strategy' },
    { file: 'signal', name: 'Сигнал о работе' },
    { file: 'accounts', name: 'Accounts Manager' },
    { file: 'drive-private', name: 'Drive Private' },
    { file: 'dyadka', name: 'Дядька Промокодыч' },
    { file: 'uchim-torgovat', name: 'Учим торговать' },
    { file: 'udalenka', name: 'Удалёнка' },
    { file: 'misha5', name: 'Миша5' },
    { file: 'perfecer', name: 'Perfecer' },
    { file: 'viphoon', name: 'ViPhooN' },
    { file: 'bolshoy-trading', name: 'Большой трейдинг' },
    { file: 'ibbzzz', name: 'Ibbzzz Money' },
    { file: 'phantom-nav', name: 'Phantom Навигация' },
    { file: 'rune', name: 'Rune' },
    { file: 'prognozir', name: 'Прогнозир' },
    { file: 'rabbit', name: 'Rabbit' },
    { file: 'leonepo', name: 'Leonepo' },
    { file: 'vakansii', name: 'Хватай вакансию' },
    { file: 'ssratte', name: 'SSRatte', hideInHero: true }, // strong language: not in the hero capsule
    { file: 'rampage', name: 'Rampage Casino' },
  ],
  // Chat-list mock: the first rows are shown, the rest arrive one by one at the top.
  chats: [
    { file: 'euro-trails', name: 'Euro Trails', kind: 'c', from: '', msg: 'Маршрут по Италии за 7 дней: Рим, Флоренция, Венеция', time: '12:40', unread: '3', muted: false, pin: true },
    { file: 'chat-fobii', name: 'Chat Фобии', kind: 'g', from: 'Анна', msg: 'Голосование: тема недели', time: '12:31', unread: '1786', muted: true, pin: false },
    { file: 'gift-boom', name: 'Gift Boom', kind: 'b', from: '', msg: 'Розыгрыш подарков уже в боте', time: '11:02', unread: '', muted: false, pin: false },
    { file: 'vakansii', name: 'Хватай вакансию', kind: 'c', from: '', msg: '15 новых вакансий на удалёнке', time: '10:47', unread: '12', muted: false, pin: false },
    { file: 'phantom-private', name: 'Phantom Private', kind: 'c', from: '', msg: 'Доступ открыт до пятницы', time: 'Вт', unread: '77', muted: true, pin: false },
    { file: 'glistio', name: 'Glistio', kind: 'b', from: '', msg: 'Новый уровень уже в игре', time: 'Пн', unread: '', muted: false, pin: false },
    { file: 'polo-gifts', name: 'Polo Gifts', kind: 'c', from: '', msg: 'Подборка подарков к праздникам', time: '', unread: '2', muted: false, pin: false },
    { file: 'murrley', name: 'Murrley Studio', kind: 'c', from: '', msg: 'Новый кейс уже на канале', time: '', unread: '5', muted: false, pin: false },
    { file: 'dreamsy', name: 'Dreamsy', kind: 'c', from: '', msg: 'Сегодня эфир в 20:00, не пропустите', time: '', unread: '1', muted: false, pin: false },
    { file: 'bolshoy-trading', name: 'Большой трейдинг', kind: 'g', from: 'Макс', msg: 'Разбор недели: три сделки', time: '', unread: '34', muted: true, pin: false },
    { file: 'udalenka', name: 'Удалёнка', kind: 'c', from: '', msg: 'Свежие заказы для фрилансеров', time: '', unread: '8', muted: false, pin: false },
    { file: 'rune', name: 'Rune', kind: 'g', from: 'Илья', msg: 'Курс обновился, смотрите график', time: '', unread: '3', muted: false, pin: false },
    { file: 'skvidy', name: 'Skvidy Reviews', kind: 'c', from: '', msg: 'Обзор новинки уже вышел', time: '', unread: '3', muted: false, pin: false },
    { file: 'uchim-torgovat', name: 'Учим торговать', kind: 'c', from: '', msg: 'Урок 4: управление риском', time: '', unread: '1', muted: false, pin: false },
  ],
};

// "About me" section (user's name as given 2026-12-12).
export const about = {
  eyebrow: 'Обо мне',
  name: 'Vlad Filipov',
  fullName: 'Влад Филипов', // author of the articles
  photoAlt: 'Влад Филипов — дизайнер аватарок для Telegram-каналов',
  tagline: 'Привет, я Влад, дизайнер с 7-летним опытом.',
  story: [
    'Никаких шаблонов и генераторов: каждую аватарку рисую с нуля под ваш канал и ваших подписчиков.',
    'Главное читается даже в крошечном кружке в списке чатов, поэтому на аватарку нажимают.',
    '1–3 дня и правки, пока не скажете «вау».',
  ],
};

export const steps = {
  eyebrow: 'Этапы',
  title: 'Аватарка за 4 простых шага',
  items: [
    { title: 'Пишете в Telegram', text: 'Напишите тему и название канала, пришлите пару примеров, которые нравятся.' },
    { title: 'Идея', text: 'Предложим образ и согласуем идею до начала работы, чтобы результат точно понравился.' },
    { title: 'Дизайн', text: 'Рисуем и проверяем, как аватарка смотрится в кружке и в списке чатов.' },
    { title: 'Готовый файл', text: 'Присылаем готовый файл: остаётся поставить его на канал.' },
  ],
};

export const faq = {
  eyebrow: 'Вопросы',
  title: 'Частые вопросы',
  items: [
    { q: 'Сколько стоит аватарка для ТГ канала?', a: 'От 1500 ₽. Итоговая цена зависит от сложности: только надпись или знак, обработка фото, персонаж или анимация. Напишите тему канала в Telegram, и мы назовём точную стоимость до начала работы, без доплат потом.' },
    { q: 'Сколько времени занимает работа?', a: 'Обычно 1–3 дня с момента, когда согласовали идею. Простые аватарки с надписью или знаком бывают готовы быстрее, сложные иллюстрации и анимация ближе к трём дням.' },
    { q: 'Не знаю, какая аватарка нужна. Поможете с идеей?', a: 'Да, это наша работа. Посмотрим на тему канала и аудиторию, предложим образ и цвета, а дизайн начнём только после того, как идея вам понравится.' },
    { q: 'Чем аватарка на заказ лучше картинки из интернета или бота?', a: 'Картинку из Pinterest или от бота могут поставить сотни других каналов. Аватарку на заказ рисуют под вашу тему: она уникальна, читается даже в крошечном кружке и сразу говорит, о чём канал.' },
    { q: 'Какой размер аватарки нужен для Telegram?', a: 'Telegram принимает квадратное изображение и обрезает его до круга. Мы отдаём файл 1200×1200 px и держим всё важное в центре, чтобы при обрезке ничего не потерялось, а аватарка оставалась чёткой и на телефоне, и на компьютере.' },
    { q: 'Можно сделать аватарку для бота, чата или группы?', a: 'Да. Делаем аватарки для каналов, чатов, групп и ботов. Если у вас целый проект, оформим их в одном узнаваемом стиле.' },
    { q: 'Делаете анимированные аватарки?', a: 'Да. Оживим аватарку: движение, свечение или смена кадров привлекают взгляд в списке чатов ещё сильнее. Отдадим файл в формате, который Telegram ставит как видео-аватарку.' },
    { q: 'Сделаете логотип для Telegram-канала?', a: 'Да. Если знака ещё нет, придумаем его вместе с аватаркой. Если логотип уже есть, аккуратно встроим его, чтобы он читался в маленьком круге.' },
    { q: 'Что нужно прислать для заказа?', a: 'Название и тему канала, ссылку на него, если он уже есть, логотип при наличии и несколько примеров, которые вам нравятся. Если примеров нет, ничего страшного: подберём направление сами.' },
    { q: 'Можно ли внести правки?', a: 'Да. Направление согласуем ещё на этапе идеи, а после отрисовки поправим детали, чтобы результат подошёл каналу.' },
    { q: 'Как поставить аватарку на Telegram-канал?', a: 'Откройте канал, нажмите на его название, затем «Изменить» и «Выбрать фото». Загрузите наш файл и сохраните. Если что-то не получится, подскажем в переписке.' },
  ],
};

export const footer = {
  bigText: brand.name,
  caption: '{ НАПИСАТЬ В TELEGRAM }',
  ctaTitle: 'Готовы выделить свой канал?',
  ctaText: 'Напишите тему канала в Telegram. Предложим идею аватарки и назовём цену.',
};

// Client reviews: two rows that drift in opposite directions. {e:name} in a text is replaced by an Apple emoji picture
export const reviews = {
  title: 'Что говорят',
  accent: 'владельцы каналов',
  items: [
    { photo: 'aleksandr', name: 'Александр М.', role: 'Владелец канала «Крипта на пальцах»', text: 'Долго сам пытался что-то сделать в фотошопе, в итоге решил заказать у ребят. Скинул буквально два примера того, что примерно хочу. Получилось даже интереснее, чем я планировал. Спасибо за работу!' },
    { photo: 'ekaterina', name: 'Екатерина В.', role: 'Автор канала «Будни Кати»', text: 'Очень довольна результатом) Переживала, что придётся долго объяснять, чего я хочу, потому что сама до конца не понимала. Но как-то сразу друг друга поняли. Получилось очень красиво {e:red-heart_2764-fe0f}' },
    { photo: 'dmitriy', name: 'Дмитрий К.', role: 'Администратор канала «Точка входа»', text: 'В целом всё понравилось. Первый вариант немного не устроил по цветам, попросил переделать, без проблем внесли правки. Сейчас ава стоит на канале, смотрится хорошо.' },
    { photo: 'alina', name: 'Алина С.', role: 'Автор канала «Маркетинг без воды»', text: 'Нашла сайт случайно через поиск, решила попробовать. Хотелось чего-то более оригинального, а не просто название на цветном фоне. Результат прям порадовал, ещё и по общению всё очень приятно.' },
    { photo: 'maksim', name: 'Максим Р.', role: 'Владелец канала «Game Insider»', text: 'Нужна была аватарка для нового проекта, особо времени заниматься дизайном не было. Объяснил идею в двух словах и получил вполне достойный результат. По цене тоже всё адекватно.' },
    { photo: 'yulia', name: 'Юлия Н.', role: 'Администратор канала «В своём ритме»', text: 'Мне обычно сложно угодить в плане дизайна, постоянно хочется что-нибудь поменять {e:grinning-face-with-sweat_1f605} Тут буквально пару мелочей поправили и всё. Очень нравится, как теперь выглядит мой канал.' },
    { photo: 'artem', name: 'Артём Б.', role: 'Владелец сообщества «Digital Hub»', text: 'Понравилось, что учли именно формат телеграма. На большой картинке многие аватарки выглядят круто, а в списке чатов ничего не разобрать. Здесь с этим всё отлично.' },
    { photo: 'viktoria', name: 'Виктория Л.', role: 'Автор канала «Кофе и мысли»', text: 'Почти год ходила с одной и той же аватаркой, которую сама сделала в канве. Захотелось наконец чего-то нормального)) Очень рада, что обратилась именно сюда.' },
    { photo: 'ilya', name: 'Илья Д.', role: 'Администратор канала «Мотор Daily»', text: 'Всё чётко, без лишних вопросов. Отправил название канала, тематику и пару референсов. Получил примерно то, что и хотел. За такую стоимость вообще вопросов нет.' },
    { photo: 'anna', name: 'Анна П.', role: 'Владелец канала «Находки и скидки»', text: 'Спасибо большое! Уже поставила аватарку на канал, девочки даже спрашивали, где делала. Отдельное спасибо за терпение, я там несколько раз просила поменять оттенок розового {e:face-with-tears-of-joy_1f602}' },
  ],
};
