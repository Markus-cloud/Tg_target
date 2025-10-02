export const translations = {
  // Navigation
  nav: {
    dashboard: "Панель",
    channelParsing: "Каналы",
    groupParsing: "Чаты",
    broadcasting: "Рассылка",
    audience: "Аудитория",
    toggleSidebar: "Переключить боковую панель"
  },

  // App
  app: {
    title: "TG Parser"
  },

  // Dashboard
  dashboard: {
    title: "Панель управления",
    subtitle: "Обзор вашей активности по парсингу и рассылкам",
    stats: {
      totalChannels: "Всего каналов",
      totalAudience: "Всего аудитории",
      broadcastsSent: "Отправлено рассылок",
      activeUsers: "Активных пользователей"
    }
  },

  // Channel Parsing
  channelParsing: {
    title: "Парсинг каналов",
    subtitle: "Поиск и парсинг Telegram каналов по ключевым словам",
    filters: "Фильтры каналов",
    keywords: "Ключевые слова",
    keywordsPlaceholder: "Введите ключевые слова для поиска...",
    city: "Город",
    selectCity: "Выберите город",
    minMembers: "Минимум участников",
    parseButton: "Парсить каналы",
    exportButton: "Экспорт",
    parsedResults: "Результаты парсинга",
    noChannels: "Каналы ещё не спарсены. Используйте фильтры выше для начала парсинга."
  },

  // Group Parsing
  groupParsing: {
    title: "Парсинг чатов",
    subtitle: "Поиск и парсинг Telegram чатов по ключевым словам",
    filters: "Фильтры чатов",
    keywords: "Ключевые слова",
    keywordsPlaceholder: "Введите ключевые слова для поиска...",
    city: "Город",
    selectCity: "Выберите город",
    minMembers: "Минимум участников",
    parseButton: "Парсить чаты",
    exportButton: "Экспорт",
    parsedResults: "Результаты парсинга",
    noGroups: "Чаты ещё не спарсены. Используйте фильтры выше для начала парсинга."
  },

  // Broadcasting
  broadcasting: {
    title: "Рассылка",
    subtitle: "Отправка сообщений пользователям или каналам",
    form: {
      title: "Сообщение для рассылки",
      targetType: "Тип получателя",
      channels: "Каналы",
      users: "Пользователи",
      uploadList: "Загрузить список получателей",
      uploadHelp: "Нажмите для загрузки .txt или .csv файла",
      message: "Сообщение",
      messagePlaceholder: "Введите ваше сообщение...",
      sendButton: "Отправить рассылку"
    }
  },

  // Audience Parsing
  audienceParsing: {
    title: "Парсинг аудитории",
    subtitle: "Парсинг активной аудитории из каналов на основе вовлеченности",
    form: {
      title: "Парсинг активной аудитории",
      channelList: "Список каналов",
      channelListPlaceholder: "Введите названия каналов (по одному в строке)...",
      engagement: "Критерии вовлеченности",
      usersWhoReact: "Пользователи которые реагируют (лайки)",
      usersWhoComment: "Пользователи которые комментируют",
      parseButton: "Парсить аудиторию",
      exportButton: "Экспорт"
    },
    parsedAudience: "Спарсенная аудитория",
    noAudience: "Аудитория ещё не спарсена. Настройте критерии и парсьте каналы."
  },

  // Activity Feed
  activity: {
    title: "Недавняя активность",
    noActivity: "Нет недавней активности"
  },

  // Subscription Banner
  subscription: {
    subscribed: "Вы подписаны! Полный доступ разблокирован.",
    notSubscribed: "Подпишитесь на наш Telegram канал чтобы разблокировать все функции",
    subscribeButton: "Подписаться сейчас"
  },

  // UI Components
  ui: {
    close: "Закрыть",
    previous: "Предыдущая",
    next: "Следующая",
    more: "Ещё",
    cancel: "Отмена",
    save: "Сохранить",
    delete: "Удалить",
    edit: "Редактировать",
    search: "Поиск"
  },

  // Not Found
  notFound: {
    title: "404 Страница не найдена",
    message: "Вы забыли добавить страницу в роутер?",
    goHome: "На главную"
  },

  // Categories
  categories: {
    business: "Бизнес",
    crypto: "Крипто",
    tech: "Технологии",
    news: "Новости",
    entertainment: "Развлечения",
    education: "Образование",
    sports: "Спорт",
    health: "Здоровье",
    finance: "Финансы",
    travel: "Путешествия",
    food: "Еда",
    fashion: "Мода",
    music: "Музыка",
    gaming: "Игры",
    lifestyle: "Стиль жизни",
    politics: "Политика",
    science: "Наука",
    art: "Искусство",
    other: "Другое"
  },

  // Cities
  cities: {
    moscow: "Москва",
    spb: "Санкт-Петербург",
    novosibirsk: "Новосибирск",
    ekb: "Екатеринбург",
    kazan: "Казань",
    nn: "Нижний Новгород",
    chelyabinsk: "Челябинск",
    samara: "Самара",
    omsk: "Омск",
    rostov: "Ростов-на-Дону",
    ufa: "Уфа",
    krasnoyarsk: "Красноярск",
    voronezh: "Воронеж",
    perm: "Пермь",
    volgograd: "Волгоград"
  }
} as const;

export type TranslationKey = typeof translations;
