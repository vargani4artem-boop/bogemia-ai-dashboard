/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Typed Demo Dataset & Schema (MODE = 'demo')
 *
 * SECURITY NOTICE:
 * Contains strictly anonymized synthetic/benchmark telemetry for the GitHub Pages
 * architectural preview. Zero real API tokens, webhook URLs, or client PII.
 */

window.BOGEMIA_DASHBOARD_DATA = {
  meta: {
    version: '2026.12.14',
    mode: 'demo',
    exchangeRateUahPerUsd: 41.60,
    targetCplUsd: 8.50,
    burnoutFrequencyThreshold: 2.80,
    watchFrequencyThreshold: 2.30,
    pipelineTargetSlots: 30,
    lastSyncLabel: '14.12.2026, 09:30 (стенд)',
    liveEndpointDefault: 'https://dashboard-api.bogemia.ua/api/metrics.php'
  },

  periods: {
    today: {
      id: 'today',
      label: 'Сьогодні',
      rangeLabel: '14.12.2026 (00:00–09:30)',
      daysCount: 1,
      prevDelta: { spend: '+6.2%', leads: '+11.1%', cpl: '-4.4%', sales: '+16.7%', cr: '+2.4 в.п.', roas: '+1.8x' }
    },
    '7d': {
      id: '7d',
      label: '7 днів',
      rangeLabel: '08.12 – 14.12.2026',
      daysCount: 7,
      prevDelta: { spend: '+14.8%', leads: '+21.4%', cpl: '-5.5%', sales: '+25.0%', cr: '+1.5 в.п.', roas: '+2.4x' }
    },
    '14d': {
      id: '14d',
      label: '14 днів',
      rangeLabel: '01.12 – 14.12.2026',
      daysCount: 14,
      prevDelta: { spend: '+18.2%', leads: '+29.2%', cpl: '-8.5%', sales: '+32.3%', cr: '+1.9 в.п.', roas: '+3.1x' }
    },
    '30d': {
      id: '30d',
      label: '30 днів',
      rangeLabel: '15.11 – 14.12.2026',
      daysCount: 30,
      prevDelta: { spend: '+24.5%', leads: '+36.0%', cpl: '-8.4%', sales: '+39.1%', cr: '+2.1 в.п.', roas: '+3.8x' }
    },
    all: {
      id: 'all',
      label: 'Увесь період',
      rangeLabel: '01.10 – 14.12.2026 (75 днів)',
      daysCount: 75,
      prevDelta: { spend: 'Пілот → Хвиля №1', leads: 'Зростання попиту', cpl: '-14.2% після TOP-4', sales: 'Стабільний ріст', cr: 'Ціль > 40%', roas: 'Окупний канал' }
    }
  },

  landings: [
    {
      id: 'ferroli-titano-twin',
      name: 'Ferroli Titano Twin',
      subtitle: 'Плоскі Wi-Fi бойлери 30–100 л · TOP-4 оптимізація',
      domain: 'ferroli-twin.com.ua',
      url: 'https://ferroli-twin.com.ua/',
      wave: 'Пілот',
      waveGroup: 'pilot',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Meta', 'Google'],
      status: 'active',
      statusLabel: 'Активний · Масштабування',
      dailyBudgetUsd: 25,
      avgCheckUah: 17700,
      grossMarginPct: 24,
      aiAction: 'Масштабувати TOP-4 до $35/д',
      aiTone: 'positive',
      dataNote: 'Орієнтир пілоту: ~50% CR у продаж та зниження CPL до $6.04–$7.83 у TOP-4 містах.',
      metricsByPeriod: {
        today: { impressions: 5410, clicks: 164, spendUsd: 22, leads: 3, leadSplit: 'Квіз: 2 · Форма: 1', inWork: 1, invoices: 1, sales: 2, revenueUah: 35400 },
        '7d':  { impressions: 34800, clicks: 1020, spendUsd: 140, leads: 21, leadSplit: 'Квіз: 14 · Форма: 5 · Дзвінок: 2', inWork: 4, invoices: 6, sales: 11, revenueUah: 194700 },
        '14d': { impressions: 64200, clicks: 1840, spendUsd: 258, leads: 36, leadSplit: 'Квіз: 24 · Форма: 8 · Дзвінок: 4', inWork: 6, invoices: 11, sales: 18, revenueUah: 318600 },
        '30d': { impressions: 121500, clicks: 3410, spendUsd: 486, leads: 65, leadSplit: 'Квіз: 44 · Форма: 14 · Дзвінок: 7', inWork: 9, invoices: 16, sales: 32, revenueUah: 566400 },
        all:   { impressions: 176200, clicks: 4880, spendUsd: 694, leads: 91, leadSplit: 'Квіз: 62 · Форма: 20 · Дзвінок: 9', inWork: 11, invoices: 21, sales: 45, revenueUah: 796500 }
      },
      dailySeries: [
        { date: '01.12', spendUsd: 17, leads: 2, sales: 1 },
        { date: '02.12', spendUsd: 18, leads: 2, sales: 1 },
        { date: '03.12', spendUsd: 18, leads: 3, sales: 1 },
        { date: '04.12', spendUsd: 18, leads: 2, sales: 1 },
        { date: '05.12', spendUsd: 19, leads: 3, sales: 2 },
        { date: '06.12', spendUsd: 14, leads: 2, sales: 1 },
        { date: '07.12', spendUsd: 14, leads: 1, sales: 0 },
        { date: '08.12', spendUsd: 20, leads: 3, sales: 2 },
        { date: '09.12', spendUsd: 21, leads: 3, sales: 2 },
        { date: '10.12', spendUsd: 20, leads: 3, sales: 1 },
        { date: '11.12', spendUsd: 20, leads: 4, sales: 2 },
        { date: '12.12', spendUsd: 21, leads: 3, sales: 2 },
        { date: '13.12', spendUsd: 16, leads: 2, sales: 1 },
        { date: '14.12', spendUsd: 22, leads: 3, sales: 1 }
      ],
      creatives: [
        { name: 'Відео «Рулетка» (глибина 24,8 см у ніші)', channel: 'Meta (FB/IG)', frequency: 2.14, ctr: 3.42, leads: 16, cplUsd: 6.04, status: 'fresh', statusLabel: 'Свіжа звʼязка' },
        { name: 'Відео «Мало місця? Огляд із виставкового залу Bogemia»', channel: 'Meta (FB/IG)', frequency: 2.89, ctr: 2.38, leads: 11, cplUsd: 8.45, status: 'burnout', statusLabel: 'Вигорання · Замінити хук' },
        { name: 'Статика №1 «Ніша та ремонт» (4:5 + 9:16)', channel: 'Meta (FB/IG)', frequency: 2.45, ctr: 2.15, leads: 4, cplUsd: 7.83, status: 'watch', statusLabel: 'Контроль частоти' },
        { name: 'Пошукова група «Ferroli Titano Twin 50–100 л»', channel: 'Google Ads', frequency: 1.40, ctr: 6.85, leads: 5, cplUsd: 7.10, status: 'fresh', statusLabel: 'Високий намір' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Розподіл відповідей квізу: затребувані літражі (B2C)',
        primaryItems: [
          { label: '80 л (2–3 особи / ванна + умивальник)', share: 44, count: 16, note: 'Найбільша маржа в чеку' },
          { label: '50 л (1–2 особи / компактна ніша)', share: 31, count: 11, note: 'Лідер для новобудов' },
          { label: '100 л (сімʼя 3–4 особи)', share: 17, count: 6, note: 'Потрібен запас на складі' },
          { label: '30 л (кухня / санвузол)', share: 8, count: 3, note: 'Швидке рішення без торгу' }
        ],
        secondaryTitle: 'Сценарій монтажу та обмеження (з анкети сайту)',
        secondaryItems: [
          { label: 'У вузьку нішу або меблеву шафу', share: 47, count: 17 },
          { label: 'Навісний вертикальний монтаж', share: 28, count: 10 },
          { label: 'Навісний горизонтальний (труби зліва)', share: 19, count: 7 },
          { label: 'Легка стіна — потрібна порада', share: 6, count: 2 }
        ]
      },
      regionalSplit: [
        { label: 'TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км)', sharePct: 72, leads: 26, cplUsd: 6.04, crPct: 53.8, highlight: true },
        { label: 'Інші регіони України', sharePct: 28, leads: 10, cplUsd: 9.12, crPct: 40.0, highlight: false }
      ]
    },

    {
      id: 'drazice-okhe-one',
      name: 'Dražice OKHE ONE/E',
      subtitle: 'Плоский сухий керамічний ТЕН 50–100 л · виготовлено в Чехії',
      domain: 'drazice-one.com.ua',
      url: 'https://drazice-one.com.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Meta', 'Google'],
      status: 'launch',
      statusLabel: 'Запуск реклами',
      dailyBudgetUsd: 20,
      avgCheckUah: 27020,
      grossMarginPct: 25,
      aiAction: 'Тримати $20/д · Додати AD01 у Reels',
      aiTone: 'neutral',
      dataNote: 'Вебхук Make → Bitrix24 підключено; ABO тест AS1 TOP-4 ($12/д) + AS2 Україна ($8/д).',
      metricsByPeriod: {
        today: { impressions: 3250, clicks: 81, spendUsd: 13, leads: 2, leadSplit: 'Квіз: 1 · Форма: 1', inWork: 1, invoices: 1, sales: 1, revenueUah: 27020 },
        '7d':  { impressions: 21400, clicks: 525, spendUsd: 84, leads: 11, leadSplit: 'Квіз: 8 · Форма: 2 · Дзвінок: 1', inWork: 3, invoices: 3, sales: 5, revenueUah: 135100 },
        '14d': { impressions: 38100, clicks: 920, spendUsd: 148, leads: 19, leadSplit: 'Квіз: 13 · Форма: 4 · Дзвінок: 2', inWork: 5, invoices: 5, sales: 8, revenueUah: 216160 },
        '30d': { impressions: 54200, clicks: 1290, spendUsd: 212, leads: 26, leadSplit: 'Квіз: 18 · Форма: 5 · Дзвінок: 3', inWork: 6, invoices: 7, sales: 11, revenueUah: 297220 },
        all:   { impressions: 54200, clicks: 1290, spendUsd: 212, leads: 26, leadSplit: 'Квіз: 18 · Форма: 5 · Дзвінок: 3', inWork: 6, invoices: 7, sales: 11, revenueUah: 297220 }
      },
      dailySeries: [
        { date: '01.12', spendUsd: 9, leads: 1, sales: 0 },
        { date: '02.12', spendUsd: 10, leads: 1, sales: 1 },
        { date: '03.12', spendUsd: 10, leads: 1, sales: 0 },
        { date: '04.12', spendUsd: 10, leads: 2, sales: 1 },
        { date: '05.12', spendUsd: 11, leads: 2, sales: 1 },
        { date: '06.12', spendUsd: 8, leads: 1, sales: 0 },
        { date: '07.12', spendUsd: 6, leads: 0, sales: 0 },
        { date: '08.12', spendUsd: 11, leads: 2, sales: 1 },
        { date: '09.12', spendUsd: 12, leads: 2, sales: 1 },
        { date: '10.12', spendUsd: 12, leads: 1, sales: 1 },
        { date: '11.12', spendUsd: 13, leads: 2, sales: 1 },
        { date: '12.12', spendUsd: 13, leads: 1, sales: 0 },
        { date: '13.12', spendUsd: 10, leads: 1, sales: 0 },
        { date: '14.12', spendUsd: 13, leads: 2, sales: 1 }
      ],
      creatives: [
        { name: 'AD01 | Compact 33.5cm & Niche (23s)', channel: 'Meta (FB/IG)', frequency: 1.68, ctr: 2.74, leads: 9, cplUsd: 7.22, status: 'fresh', statusLabel: 'Лідер тесту' },
        { name: 'AD02 | Dry Ceramic TEN & 5Y Warranty', channel: 'Meta (FB/IG)', frequency: 1.92, ctr: 2.28, leads: 6, cplUsd: 8.35, status: 'fresh', statusLabel: 'Робочий' },
        { name: 'AD03 | Models & Prices 50-100L (23s)', channel: 'Meta (FB/IG)', frequency: 1.54, ctr: 2.19, leads: 2, cplUsd: 8.60, status: 'watch', statusLabel: 'Вище $8.50 · Контроль' },
        { name: 'Пошук «Dražice OKHE ONE/E купити»', channel: 'Google Ads', frequency: 1.20, ctr: 5.90, leads: 2, cplUsd: 7.50, status: 'fresh', statusLabel: 'Точний попит' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Запити з квізу за літражем Dražice OKHE ONE/E',
        primaryItems: [
          { label: 'OKHE ONE/E 80 л (27 020 грн)', share: 47, count: 9, note: 'Ключовий фокус на складах' },
          { label: 'OKHE ONE/E 100 л (29 190 грн)', share: 32, count: 6, note: 'Високий чек, сімʼї 3–4 особи' },
          { label: 'OKHE ONE/E 50 л (25 200 грн)', share: 21, count: 4, note: 'Компактне встановлення' }
        ],
        secondaryTitle: 'Мотивація та місце встановлення',
        secondaryItems: [
          { label: 'У нішу / шафу глибиною до 35 см', share: 53, count: 10 },
          { label: 'Заміна попереднього бойлера (сухий ТЕН)', share: 31, count: 6 },
          { label: 'Ванна кімната чи котельня в новобудові', share: 16, count: 3 }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км)', sharePct: 68, leads: 13, cplUsd: 6.92, crPct: 46.2, highlight: true },
        { label: 'AS2 · Інші регіони України', sharePct: 32, leads: 6, cplUsd: 9.67, crPct: 33.3, highlight: false }
      ]
    },

    {
      id: 'drazice-okce',
      name: 'Dražice OKCE 50–200',
      subtitle: 'Класичний круглий бестселер · сухий керамічний ТЕН · Чехія',
      domain: 'dzd-okce.com.ua',
      url: 'https://dzd-okce.com.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Meta', 'Google'],
      status: 'launch',
      statusLabel: 'Запуск реклами',
      dailyBudgetUsd: 20,
      avgCheckUah: 21800,
      grossMarginPct: 24,
      aiAction: 'Підсилити AD01 «Термос 42 мм»',
      aiTone: 'positive',
      dataNote: 'Meta Pixel DRAZICE OKCE та Make → Bitrix24 активні без дублів події Lead.',
      metricsByPeriod: {
        today: { impressions: 3580, clicks: 92, spendUsd: 14, leads: 2, leadSplit: 'Квіз: 1 · Дзвінок: 1', inWork: 1, invoices: 1, sales: 1, revenueUah: 21800 },
        '7d':  { impressions: 23100, clicks: 590, spendUsd: 89, leads: 13, leadSplit: 'Квіз: 9 · Форма: 3 · Дзвінок: 1', inWork: 3, invoices: 4, sales: 6, revenueUah: 130800 },
        '14d': { impressions: 41600, clicks: 1040, spendUsd: 156, leads: 21, leadSplit: 'Квіз: 14 · Форма: 5 · Дзвінок: 2', inWork: 5, invoices: 6, sales: 9, revenueUah: 196200 },
        '30d': { impressions: 60400, clicks: 1490, spendUsd: 224, leads: 29, leadSplit: 'Квіз: 19 · Форма: 7 · Дзвінок: 3', inWork: 7, invoices: 8, sales: 12, revenueUah: 261600 },
        all:   { impressions: 60400, clicks: 1490, spendUsd: 224, leads: 29, leadSplit: 'Квіз: 19 · Форма: 7 · Дзвінок: 3', inWork: 7, invoices: 8, sales: 12, revenueUah: 261600 }
      },
      dailySeries: [
        { date: '01.12', spendUsd: 10, leads: 1, sales: 0 },
        { date: '02.12', spendUsd: 10, leads: 1, sales: 1 },
        { date: '03.12', spendUsd: 11, leads: 2, sales: 1 },
        { date: '04.12', spendUsd: 11, leads: 1, sales: 0 },
        { date: '05.12', spendUsd: 11, leads: 2, sales: 1 },
        { date: '06.12', spendUsd: 7, leads: 1, sales: 0 },
        { date: '07.12', spendUsd: 7, leads: 0, sales: 0 },
        { date: '08.12', spendUsd: 12, leads: 2, sales: 1 },
        { date: '09.12', spendUsd: 13, leads: 2, sales: 1 },
        { date: '10.12', spendUsd: 13, leads: 2, sales: 1 },
        { date: '11.12', spendUsd: 14, leads: 2, sales: 1 },
        { date: '12.12', spendUsd: 13, leads: 2, sales: 1 },
        { date: '13.12', spendUsd: 10, leads: 1, sales: 0 },
        { date: '14.12', spendUsd: 14, leads: 2, sales: 1 }
      ],
      creatives: [
        { name: 'AD01 | Dry Ceramic TEN & 42mm Termos (21s)', channel: 'Meta (FB/IG)', frequency: 1.74, ctr: 2.86, leads: 10, cplUsd: 6.80, status: 'fresh', statusLabel: 'Найнижчий CPL' },
        { name: 'AD02 | Full Review & Quiz 45s (81s)', channel: 'Meta (FB/IG)', frequency: 1.88, ctr: 2.31, leads: 6, cplUsd: 8.15, status: 'fresh', statusLabel: 'Стабільний' },
        { name: 'AD03 | Models & Prices 50-200L (21s)', channel: 'Meta (FB/IG)', frequency: 1.62, ctr: 2.12, leads: 3, cplUsd: 8.40, status: 'watch', statusLabel: 'Тест цінової пропозиції' },
        { name: 'Пошук «Dražice OKCE 80/100/125»', channel: 'Google Ads', frequency: 1.25, ctr: 6.15, leads: 2, cplUsd: 6.95, status: 'fresh', statusLabel: 'Високий намір' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Розподіл за літражами Dražice OKCE (B2C-квіз)',
        primaryItems: [
          { label: 'OKCE 80 л (18 690 грн)', share: 38, count: 8, note: 'Масова модель для квартири' },
          { label: 'OKCE 100 л (20 440 грн)', share: 29, count: 6, note: 'Оптимум для ванни' },
          { label: 'OKCE 125 л (22 680 грн)', share: 19, count: 4, note: 'Приватні будинки' },
          { label: 'OKCE 160–200 л', share: 9, count: 2, note: 'Котельні на 4–6 осіб' },
          { label: 'OKCE 50 л (15 820 грн)', share: 5, count: 1, note: 'Базовий обʼєм' }
        ],
        secondaryTitle: 'Ключовий тригер вибору в заявці',
        secondaryItems: [
          { label: 'Сухий керамічний ТЕН (заміна без зливу)', share: 48, count: 10 },
          { label: 'Ізоляція 42 мм + режим OPTIMUM 55 °C', share: 33, count: 7 },
          { label: 'Заміна старого мокрого бойлера на 5+ років', share: 19, count: 4 }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км)', sharePct: 71, leads: 15, cplUsd: 6.65, crPct: 46.7, highlight: true },
        { label: 'AS2 · Інші регіони України', sharePct: 29, leads: 6, cplUsd: 9.38, crPct: 33.3, highlight: false }
      ]
    },

    {
      id: 'bogemia-b2b',
      name: 'B2B Партнерство Bogemia',
      subtitle: 'Фахівці з монтажу, проєктанти, дилери · демо-симуляція 4 кутів',
      domain: 'partners.bogemia.ua',
      url: 'https://partners.bogemia.ua/',
      wave: 'B2B-тест',
      waveGroup: 'b2b',
      category: 'b2b',
      categoryLabel: 'B2B · Партнери',
      channels: ['TikTok', 'Meta'],
      status: 'ready',
      statusLabel: 'Готовий до деплою',
      dailyBudgetUsd: 20,
      avgCheckUah: 44500,
      grossMarginPct: 22,
      aiAction: 'Увімкнути TikTok + Meta тест $20/д',
      aiTone: 'positive',
      dataNote: 'Збірка готова у bogemia_b2b (7 відеокреативів). У стенді показана тестова модель спліту 4 кутів атаки.',
      metricsByPeriod: {
        today: { impressions: 4120, clicks: 79, spendUsd: 11, leads: 2, leadSplit: 'Анкета: 2', inWork: 1, invoices: 1, sales: 1, revenueUah: 44500 },
        '7d':  { impressions: 26800, clicks: 510, spendUsd: 64, leads: 10, leadSplit: 'Анкета B2B: 8 · Дзвінок: 2', inWork: 3, invoices: 3, sales: 4, revenueUah: 178000 },
        '14d': { impressions: 48400, clicks: 930, spendUsd: 112, leads: 17, leadSplit: 'Анкета B2B: 14 · Дзвінок: 3', inWork: 5, invoices: 5, sales: 6, revenueUah: 267000 },
        '30d': { impressions: 69500, clicks: 1340, spendUsd: 164, leads: 24, leadSplit: 'Анкета B2B: 19 · Дзвінок: 5', inWork: 6, invoices: 7, sales: 9, revenueUah: 400500 },
        all:   { impressions: 69500, clicks: 1340, spendUsd: 164, leads: 24, leadSplit: 'Анкета B2B: 19 · Дзвінок: 5', inWork: 6, invoices: 7, sales: 9, revenueUah: 400500 }
      },
      dailySeries: [
        { date: '01.12', spendUsd: 7, leads: 1, sales: 0 },
        { date: '02.12', spendUsd: 8, leads: 1, sales: 0 },
        { date: '03.12', spendUsd: 8, leads: 1, sales: 1 },
        { date: '04.12', spendUsd: 8, leads: 2, sales: 1 },
        { date: '05.12', spendUsd: 8, leads: 1, sales: 0 },
        { date: '06.12', spendUsd: 6, leads: 1, sales: 0 },
        { date: '07.12', spendUsd: 5, leads: 0, sales: 0 },
        { date: '08.12', spendUsd: 9, leads: 2, sales: 1 },
        { date: '09.12', spendUsd: 9, leads: 1, sales: 1 },
        { date: '10.12', spendUsd: 9, leads: 2, sales: 1 },
        { date: '11.12', spendUsd: 9, leads: 1, sales: 0 },
        { date: '12.12', spendUsd: 9, leads: 2, sales: 1 },
        { date: '13.12', spendUsd: 6, leads: 0, sales: 0 },
        { date: '14.12', spendUsd: 11, leads: 2, sales: 0 }
      ],
      creatives: [
        { name: 'Кут А · Партнерський прайс і захист маржі (TikTok 9:16)', channel: 'TikTok', frequency: 1.45, ctr: 1.94, leads: 6, cplUsd: 5.67, status: 'fresh', statusLabel: 'Найкращий хук B2B' },
        { name: 'Кут Б · Доставка на обʼєкт і склад (IG Reels)', channel: 'Meta (FB/IG)', frequency: 1.62, ctr: 2.35, leads: 5, cplUsd: 6.40, status: 'fresh', statusLabel: 'Сильний у регіонах' },
        { name: 'Кут В · Замовлення на монтаж + сервіс (TikTok 9:16)', channel: 'TikTok', frequency: 1.58, ctr: 1.78, leads: 4, cplUsd: 7.25, status: 'fresh', statusLabel: 'Якісні майстри' },
        { name: 'Кут Г · Інженерний підбір ОВіК (FB Feed)', channel: 'Meta (FB/IG)', frequency: 1.39, ctr: 1.64, leads: 2, cplUsd: 8.50, status: 'watch', statusLabel: 'Вищий чек проєктів' }
      ],
      quizAnalytics: {
        type: 'b2b',
        primaryTitle: 'Аргументи співпраці, що спрацювали в B2B-анкеті (Крок 3)',
        primaryItems: [
          { label: 'Партнерський прайс і захист заробітку в кошторисі', share: 38, count: 6, note: 'Головний тригер для приватних бригад' },
          { label: 'Наявність, зберігання на складах і доставка на обʼєкт', share: 31, count: 5, note: 'Критично при затримці будівельних робіт' },
          { label: 'Отримання замовлень на монтаж або дропшипінг', share: 19, count: 3, note: 'Синергія з роздрібними лідами B2C' },
          { label: 'Інженерний підбір, комплектація і техдокументація', share: 12, count: 3, note: 'Запити від ОВіК-проєктантів' }
        ],
        secondaryTitle: 'Профіль залучених B2B-партнерів за роллю',
        secondaryItems: [
          { label: 'Фахівці з монтажу та інсталяції', share: 59, count: 10 },
          { label: 'Проєктанти та проєктно-монтажні компанії', share: 21, count: 4 },
          { label: 'Дилери та локальні магазини', share: 12, count: 2 },
          { label: 'Інтернет-магазини (дропшипінг)', share: 8, count: 1 }
        ]
      },
      regionalSplit: [
        { label: 'Кластери біля складів (Львів, Київ, Дніпро + області)', sharePct: 65, leads: 11, cplUsd: 6.18, crPct: 45.5, highlight: true },
        { label: 'Інші області України (Нова Пошта / попутний транспорт)', sharePct: 35, leads: 6, cplUsd: 7.33, crPct: 16.7, highlight: false }
      ]
    },

    {
      id: 'atmos-dc22s',
      name: 'Atmos DC 22 S',
      subtitle: 'Піролізний твердопаливний котел 22 кВт · інтервʼю 15.12',
      domain: 'atmos-dc22s.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Твердопаливні котли',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'У запуску · Слот #1',
      dailyBudgetUsd: 20,
      avgCheckUah: 92400,
      grossMarginPct: 23,
      aiAction: 'Провести інтервʼю 15.12 · Зібрати квіз',
      aiTone: 'neutral',
      dataNote: 'Перша серія твердопаливного конвеєра Хвилі №1. Трафік ще не ввімкнено; підготовлено матрицю квізу та креативів.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [
        { date: '08.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '09.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '10.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '11.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '12.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '13.12', spendUsd: 0, leads: 0, sales: 0 },
        { date: '14.12', spendUsd: 0, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'Сценарій #1 · Автономія на дровах до 12 годин (план зйомки)', channel: 'Meta (FB/IG)', frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Зйомка після 15.12' },
        { name: 'Сценарій #2 · Керамічна камера спалювання та ККД 90%', channel: 'Meta (FB/IG)', frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'У підготовці' },
        { name: 'Пошукові групи «Піролізний котел Atmos DC 22 S»', channel: 'Google Ads', frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Семантика готова' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Заплановані параметри підбору в квізі Atmos DC 22 S',
        primaryItems: [
          { label: 'Площа будинку 160–220 м² (Atmos DC 22 S)', share: 55, count: 0, note: 'Пріоритетний попит' },
          { label: 'Комплектація з буферною ємністю Dražice 800–1000 л', share: 30, count: 0, note: 'Апсейл +35% до чека' },
          { label: 'Альтернатива 18–25 кВт з переходом у консультацію', share: 15, count: 0, note: 'Передається менеджеру в Bitrix24' }
        ],
        secondaryTitle: 'Ключові заперечення для закриття на лендінгу',
        secondaryItems: [
          { label: 'Вимоги до вологості дров та димоходу', share: 45, count: 0 },
          { label: 'Термін служби керамічного вкладиша та запчастини', share: 35, count: 0 },
          { label: 'Розрахунок обвʼязки котельні з Ladomat', share: 20, count: 0 }
        ]
      },
      regionalSplit: [
        { label: 'Західний і Центральний кластери (приватна забудова)', sharePct: 62, leads: 0, cplUsd: 0, crPct: 0, highlight: true },
        { label: 'Решта підконтрольних областей України', sharePct: 38, leads: 0, cplUsd: 0, crPct: 0, highlight: false }
      ]
    },

    {
      id: 'drazice-okc-ntr',
      name: 'Dražice OKC NTR / BP',
      subtitle: 'Бойлери непрямого нагріву для котелень · Слот #2 Хвилі №1',
      domain: 'okc-ntr.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення та ГВП',
      channels: ['Meta', 'Google'],
      status: 'preparing',
      statusLabel: 'Хвиля №1 · Підготовка',
      dailyBudgetUsd: 20,
      avgCheckUah: 34200,
      grossMarginPct: 25,
      aiAction: 'Запустити після Atmos DC 22 S',
      aiTone: 'neutral',
      dataNote: 'Слот #2 Хвилі №1. Забезпечує високий середній чек та перехресний попит для котелень.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Теплообмінник 1,45 м² для газових і твердопаливних котлів', channel: 'Meta (FB/IG)', frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Черга Хвилі №1' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Очікувана структура запитів (125–300 л)',
        primaryItems: [
          { label: 'OKC 160–200 NTR (приватний будинок)', share: 52, count: 0, note: 'Фокус на котельні' },
          { label: 'OKC 250–300 NTR/HP (теплові насоси)', share: 31, count: 0, note: 'Висока маржинальність' },
          { label: 'OKC 100–125 NTR', share: 17, count: 0, note: 'Компактні котельні' }
        ],
        secondaryTitle: 'Джерело тепла в котельні',
        secondaryItems: [
          { label: 'Одноконтурний газовий котел', share: 48, count: 0 },
          { label: 'Твердопаливний котел + буфер', share: 32, count: 0 },
          { label: 'Тепловий насос', share: 20, count: 0 }
        ]
      },
      regionalSplit: []
    },

    {
      id: 'attack-kotly',
      name: 'Attack DPX / SLX',
      subtitle: 'Піролізні котли високого ККД · Слот #3 Хвилі №1',
      domain: 'attack.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Твердопаливні котли',
      channels: ['Meta', 'Google'],
      status: 'preparing',
      statusLabel: 'Хвиля №1 · Підготовка',
      dailyBudgetUsd: 20,
      avgCheckUah: 86500,
      grossMarginPct: 23,
      aiAction: 'Узгодити складські залишки',
      aiTone: 'neutral',
      dataNote: 'Слот #3 Хвилі №1. Перевірка попиту в приватному секторі та агро/комерційних обʼєктах.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Лінійка потужностей', primaryItems: [{ label: '20–25 кВт', share: 60, count: 0 }, { label: '35–45 кВт', share: 40, count: 0 }], secondaryTitle: 'Паливо', secondaryItems: [{ label: 'Дрова / брикети', share: 75, count: 0 }, { label: 'Комбіноване з пелетою', share: 25, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'drazice-nad-buffer',
      name: 'Dražice NAD / NADO',
      subtitle: 'Буферні (акумулюючі) ємності 500–1000 л · Слот #4 Хвилі №1',
      domain: 'buffer.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Буферні ємності',
      channels: ['Google', 'Meta'],
      status: 'preparing',
      statusLabel: 'Хвиля №1 · Підготовка',
      dailyBudgetUsd: 18,
      avgCheckUah: 39800,
      grossMarginPct: 24,
      aiAction: 'Крос-звʼязка з котлами Atmos',
      aiTone: 'neutral',
      dataNote: 'Слот #4 Хвилі №1. Скрізний підбір до твердопаливних котлів і теплових насосів.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Цільові обʼєми ємностей', primaryItems: [{ label: '500–750 л', share: 48, count: 0 }, { label: '800–1000 л', share: 52, count: 0 }], secondaryTitle: 'Конфігурація', secondaryItems: [{ label: 'Із внутрішнім баком ГВП (NADO)', share: 42, count: 0 }, { label: 'Класичний буфер NAD', share: 58, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'moratop-sirius',
      name: 'Mora-Top Electra / Sirius',
      subtitle: 'Електричні та газові котли · Слот #5 Хвилі №1',
      domain: 'moratop.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення',
      channels: ['Google', 'Meta'],
      status: 'preparing',
      statusLabel: 'Хвиля №1 · Підготовка',
      dailyBudgetUsd: 18,
      avgCheckUah: 28900,
      grossMarginPct: 24,
      aiAction: 'Підготувати прайс та фото зі складу',
      aiTone: 'neutral',
      dataNote: 'Слот #5 Хвилі №1. Замикає першу пʼятірку конвеєра піддоменів *.bogemia.ua.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Потужності в розробці', primaryItems: [{ label: '6–12 кВт (квартири та невеликі будинки)', share: 64, count: 0 }, { label: '15–24 кВт', share: 36, count: 0 }], secondaryTitle: 'Фазність', secondaryItems: [{ label: '380 В (3 фази)', share: 72, count: 0 }, { label: '230 В (1 фаза)', share: 28, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'drazice-okce-s',
      name: 'Dražice OKCE S (300–1000 л)',
      subtitle: 'Підлогові комерційні водонагрівачі · Слот #6 Хвилі №2',
      domain: 'okce-s.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2c',
      categoryLabel: 'B2C / Комерція · ГВП',
      channels: ['Google', 'Meta'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 20,
      avgCheckUah: 56400,
      grossMarginPct: 24,
      aiAction: 'Резерв під березень 2027',
      aiTone: 'neutral',
      dataNote: 'Слот конвеєра Хвилі №2 (архітектура на 20–30 лендінгів).',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Очікувані літражі', primaryItems: [{ label: '300–500 л', share: 65, count: 0 }, { label: '750–1000 л', share: 35, count: 0 }], secondaryTitle: 'Сфера застосування', secondaryItems: [{ label: 'Готелі / HoReCa / спортклуби', share: 70, count: 0 }, { label: 'Великі котеджі', share: 30, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'b2b-ovik-projects',
      name: 'B2B Проєктні бюро ОВіК',
      subtitle: 'Спецзамовлення з заводів ЄС та інжиніринг · Слот #7 Хвилі №2',
      domain: 'proekt.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2b',
      categoryLabel: 'B2B · Проєктанти',
      channels: ['Meta', 'Google'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 15,
      avgCheckUah: 118000,
      grossMarginPct: 21,
      aiAction: 'Масштабувати за підсумками Кута Г',
      aiTone: 'neutral',
      dataNote: 'Виділений піддомен під проєктно-монтажні компанії, якщо Кут Г покаже високий чек.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2b', primaryTitle: 'Ключовий аргумент для ОВіК', primaryItems: [{ label: 'Інженерний супровід і нестандартні позиції з ЄС', share: 60, count: 0 }, { label: 'Поетапна логістика під графік обʼєкта', share: 40, count: 0 }], secondaryTitle: 'Тип партнерів', secondaryItems: [{ label: 'Проєктно-монтажні компанії', share: 100, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'drazice-okcv-hor',
      name: 'Dražice OKCV (горизонтальні)',
      subtitle: 'Горизонтальні бойлери 125–200 л · Слот #8 Хвилі №2',
      domain: 'okcv.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Google', 'Meta'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 16,
      avgCheckUah: 24900,
      grossMarginPct: 24,
      aiAction: 'Заплановано в конвеєр 20–30 серій',
      aiTone: 'neutral',
      dataNote: 'Закриває нішевий попит горизонтального монтажу під стелею чи в технічних приміщеннях.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Очікувані літражі', primaryItems: [{ label: '125–160 л', share: 62, count: 0 }, { label: '180–200 л', share: 38, count: 0 }], secondaryTitle: 'Тип підключення', secondaryItems: [{ label: 'Комбінований із теплообмінником', share: 68, count: 0 }, { label: 'Електричний', share: 32, count: 0 }] },
      regionalSplit: []
    }
  ],

  funnelByPeriod: {
    today: { avgReactionMinutes: 11, slaTargetMinutes: 15 },
    '7d':  { avgReactionMinutes: 13, slaTargetMinutes: 15 },
    '14d': { avgReactionMinutes: 14, slaTargetMinutes: 15 },
    '30d': { avgReactionMinutes: 15, slaTargetMinutes: 15 },
    all:   { avgReactionMinutes: 16, slaTargetMinutes: 15 }
  },

  rejectionReasonsByPeriod: {
    today: [
      { reason: 'Порівнює ціну з маркетплейсами', count: 1, action: 'Посилити аргумент офіційної гарантії та складу' },
      { reason: 'Уточнює габарит ніші з фахівцем з монтажу', count: 1, action: 'Повторний дотик у Bitrix24 через 24 год' }
    ],
    '7d': [
      { reason: 'Немає потрібного літражу на найближчому складі', count: 6, action: 'Перерозподілити резерв 80 л між Львовом і Києвом' },
      { reason: 'Порівнює ціну з інтернет-магазинами', count: 5, action: 'Надсилати відео «Від складу до гарантії» у месенджер' },
      { reason: 'Не підійшов габарит або глибина ніші', count: 4, action: 'Пропонувати альтернативу Dražice OKHE ONE/E або Ferroli' },
      { reason: 'Не вийшов на звʼязок після 3 спроб менеджера', count: 3, action: 'Додати автоповідомлення у Viber після заявки' },
      { reason: 'Котельня ще на етапі чорнових робіт', count: 2, action: 'Фіксувати резерв або переводити в підігрів CRM' }
    ],
    '14d': [
      { reason: 'Немає потрібного літражу на найближчому складі', count: 11, action: 'Синхронізувати залишки 80/100 л у Львові, Києві та Дніпрі' },
      { reason: 'Порівнює ціну з маркетплейсами / інтернет-магазинами', count: 9, action: 'Надсилати відеоогляд із виставкового залу Bogemia і умови 5-денної доставки' },
      { reason: 'Не підійшов габарит або глибина ніші', count: 7, action: 'Крос-пропозиція між Ferroli 24,8 см та Dražice 33,5 см' },
      { reason: 'Не вийшов на звʼязок після 3 спроб', count: 5, action: 'Перевірити коректність обраного каналу (Viber / Telegram)' },
      { reason: 'Відклав покупку (ремонт / котельня не готова)', count: 4, action: 'Пропонувати B2B-зберігання на складі до дня монтажу' }
    ],
    '30d': [
      { reason: 'Немає потрібного літражу на найближчому складі', count: 19, action: 'Щоденна вигрузка залишків 3 складів у дашборд і Bitrix24' },
      { reason: 'Порівнює ціну з маркетплейсами / інтернет-магазинами', count: 16, action: 'Акцентувати гарантію 2–5 років та перевіреного фахівця з монтажу' },
      { reason: 'Не підійшов габарит або глибина ніші', count: 12, action: 'Нагадувати про квіз із розмірами ніші до дзвінка' },
      { reason: 'Не вийшов на звʼязок після 3 спроб', count: 9, action: 'Автоматичний сценарій дотиску у Viber/Telegram через 15 хв' },
      { reason: 'Відклав покупку (котельня не готова)', count: 7, action: 'Воронка відкладеного попиту на 14–30 днів у Bitrix24' }
    ],
    all: [
      { reason: 'Немає потрібного літражу на найближчому складі', count: 27, action: 'Передати пріоритет закупівлі 80 л і 100 л серій' },
      { reason: 'Порівнює ціну з маркетплейсами', count: 23, action: 'Використовувати аргумент «офіційний імпортер з 1998 року»' },
      { reason: 'Не підійшов габарит або глибина ніші', count: 16, action: 'Крос-підбір між лінійками Ferroli та Dražice' },
      { reason: 'Не вийшов на звʼязок після 3 спроб', count: 12, action: 'Знизити час першого контакту до < 10 хв' },
      { reason: 'Відклав покупку на наступний етап ремонту', count: 9, action: 'Тригерне повернення в Bitrix24' }
    ]
  },

  scalingLab: {
    verticalCurve: [
      { budget: '$20/д', frequency: 1.85, cpl: 6.80, cr: 49, note: 'Оптимальне навчання алгоритму без переплати в аукціоні' },
      { budget: '$30/д', frequency: 2.25, cpl: 7.45, cr: 46, note: 'Робоча зона масштабування для TOP-4 міст (Київ, Львів, Дніпро, Одеса)' },
      { budget: '$40/д', frequency: 2.75, cpl: 9.20, cr: 41, note: 'Межа частоти 2.8 — зʼявляється втома креативу' },
      { budget: '$50/д', frequency: 3.35, cpl: 11.90, cr: 34, note: 'Агресивний розгін одного лендінгу: CPL зростає на +75%' }
    ],
    horizontalBenchmark: {
      landingsCount: 18,
      dailyBudgetPerLandingUsd: 20,
      avgFrequency: 1.82,
      avgCplUsd: 7.35,
      avgCrPct: 44,
      note: 'Ізольований попит по кожній серії: власні оголошення не конкурують між собою в аукціоні Meta та Google, зберігаючи низький CPL і підтягуючи продажі в B2B.'
    },
    presets: [
      { id: 'current', label: 'Поточний старт (4 проєкти)', landings: 4, budget: 21, cpl: 7.25, cr: 44, checkUah: 21500, margin: 24 },
      { id: 'wave1', label: 'Хвиля №1 (10 серій × $20/д)', landings: 10, budget: 20, cpl: 7.40, cr: 43, checkUah: 23500, margin: 24 },
      { id: 'grid20', label: 'Цільова сітка (20 серій × $22/д)', landings: 20, budget: 22, cpl: 7.50, cr: 42, checkUah: 25000, margin: 24 },
      { id: 'vertical3', label: 'Агресивно 3 хіти × $50/д', landings: 3, budget: 50, cpl: 11.80, cr: 35, checkUah: 19500, margin: 24 }
    ]
  },

  executiveDigest: {
    growthPoints: [
      {
        title: 'Масштабувати Ferroli Titano Twin у TOP-4 містах до $35/день',
        metric: 'CPL $6.04 · CR 53.8%',
        detail: 'Фокус на Київ, Львів, Дніпро та Одесу (+25 км) дає найнижчу вартість залучення і найвищу конверсію в оплачений рахунок у Bitrix24.'
      },
      {
        title: 'Перенести фокус Хвилі №1 на лінійку Dražice 80–100 л із сухим ТЕНом',
        metric: '76% попиту квізу',
        detail: 'І на OKHE ONE/E, і на OKCE 50–200 три чверті заявок припадають на 80 та 100 л. Важливо тримати ці позиції в пріоритетному резерві на всіх 3 складах.'
      },
      {
        title: 'Запустити B2B-тест 4 кутів для фахівців із монтажу (TikTok + Meta)',
        metric: '7 відео · 4 кути атаки',
        detail: 'Анкета вже фіксує key_argument у CRM. За 10–14 днів тесту буде точно відомо, що конвертує краще: захист маржі в кошторисі чи логістика зі зберіганням на складі.'
      }
    ],
    attentionSignals: [
      {
        title: 'Вигорання відеокреативу «Мало місця?» на Ferroli Titano Twin',
        metric: 'Frequency 2.89 (> 2.80)',
        detail: 'Частота перетнула поріг 2.8, а CPL зріс до $8.45. Рекомендація: замінити перші 3 секунди хуку або перерозподілити показ на свіжий ролик «Рулетка».'
      },
      {
        title: 'Відмови через відсутність літражу на найближчому складі',
        metric: '11 угод за 14 днів',
        detail: 'Найчастіша причина втрати ліда в Bitrix24. Підключення залишків складів у Львові, Києві та Дніпрі до серверного агрегатора закриє цю прогалину.'
      }
    ]
  },

  bogemiaUaSync: [
    {
      name: 'Головна сторінка bogemia.ua (Pull-модель B2C → B2B)',
      url: 'bogemia.ua',
      stage: 'Оновлення структури',
      progress: 82,
      statusLabel: 'Узгодження макета',
      note: 'Інтеграція вітрини флагманських серій та 4 B2B-сегментів зі збереженням позиціювання прямого імпортера.'
    },
    {
      name: 'Серійна сторінка Ferroli Titano Twin (30–100 л)',
      url: 'bogemia.ua/ferroli-titano-twin',
      stage: 'Перенесення з пілоту',
      progress: 90,
      statusLabel: 'Готово до публікації',
      note: 'Перенесено квіз підбору, таблиці габаритів, 4 відеоогляди та 100% збереження чинних SEO-URL.'
    },
    {
      name: 'Серійні сторінки Dražice OKHE ONE/E та OKCE 50–200',
      url: 'bogemia.ua/drazice-okce-okhe',
      stage: 'Синхронізація контенту',
      progress: 65,
      statusLabel: 'У роботі',
      note: 'Оновлюються блоки сухого керамічного ТЕНа, фото з виставкового залу Bogemia та паспортна документація.'
    },
    {
      name: 'Розділ «B2B Партнерство» (фахівці з монтажу та ОВіК)',
      url: 'bogemia.ua/partners',
      stage: 'Після деплою partners.bogemia.ua',
      progress: 75,
      statusLabel: 'Очікує B2B-тесту',
      note: 'Найефективніші аргументи з тесту TikTok/Meta автоматично стануть основою постійної B2B-сторінки.'
    },
    {
      name: 'Розділ твердопаливних котлів Atmos DC 22 S',
      url: 'bogemia.ua/atmos-dc22s',
      stage: 'Старт Хвилі №1',
      progress: 35,
      statusLabel: 'Заплановано (15.12)',
      note: 'Збір технічних інсайтів та формування еталонної картки котла паралельно з лендінгом.'
    }
  ]
};
