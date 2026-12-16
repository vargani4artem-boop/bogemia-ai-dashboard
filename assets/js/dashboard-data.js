/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Verified Cross-Project Snapshot Dataset (MODE = 'demo' / verified_snapshot)
 *
 * DATA SOURCES (consolidated from active Bogemia project workspaces):
 * - Meta Ads Manager (B2C Бойлери): verified snapshot 04.12.2026 – 14.12.2026
 *   (Meta session logged out on 16.12; Dec 15–16 spend updates upon re-login / Live API)
 * - Meta Events Manager & Billing: verified 14.12.2026 ($0.00 balance owed, 0 failed charges)
 * - Google Analytics 4 (Ferroli Titano Twin) & server backup logs (leads.jsonl): verified 16.12.2026
 * - Bitrix24 CRM: early Ferroli pilot confirmed (2 paid sales / 4 CRM inquiries = 50% CR);
 *   full ongoing CRM deals & loss reasons await adm.tools Live API deployment.
 *
 * SECURITY NOTICE:
 * Strictly anonymized aggregated telemetry for GitHub Pages.
 * ZERO client PII (no names, phones, addresses, IPs), ZERO card details,
 * ZERO real webhook URLs, FTP credentials, or API tokens.
 */

window.BOGEMIA_DASHBOARD_DATA = {
  meta: {
    version: '2026.12.16-real',
    mode: 'snapshot',
    crmLiveConnected: false,
    exchangeRateUahPerUsd: 41.60,
    targetCplUsd: 8.50,
    burnoutFrequencyThreshold: 2.80,
    watchFrequencyThreshold: 2.30,
    pipelineTargetSlots: 30,
    activeDailyBudgetUsd: 56,
    lastSyncLabel: 'Meta: 04–14.12 · GA4/логи: 16.12.2026',
    snapshotBanner: 'Завантажено фактичні дані з проєктних чатів (Meta B2C до 14.12, GA4 та серверні логи на 16.12, білінг чистий — $0 боргу). Витрати Meta за 15–16.12 та повний потік угод/відмов Bitrix24 підтягнуться після входу в Meta та підключення Live API на adm.tools.',
    liveEndpointDefault: 'https://dashboard-api.bogemia.ua/api/metrics.php'
  },

  periods: {
    today: {
      id: 'today',
      label: '11–14.12',
      rangeLabel: '11–14.12 · 3 B2C кампанії Meta',
      daysCount: 3,
      metaLeadsNote: 'Meta: 1 (OKHE) · GA4 дзвінки Ferroli: 7',
      crmPilotNote: 'Замовлення OKHE 27 020 ₴ у логу · Дзвінки 11–16.12 звірити в Bitrix24',
      cplNote: 'Включно з OKCE ($44.93 / 0 лідів — замінено AD02v2)',
      prevDelta: {
        spend: 'Активно $56/д (3 B2C)',
        leads: '1 форма + 7 дзвінків GA4',
        cpl: 'Тестова фаза Dražice',
        sales: 'Очікує Bitrix24 API',
        cr: 'Звірити 7 дзвінків у CRM',
        ctr: 'LPV 89.5% · CPC $0.28'
      }
    },
    '7d': {
      id: '7d',
      label: '04–10.12',
      rangeLabel: '04–10.12 · Пілот Ferroli (7 дн.)',
      daysCount: 7,
      metaLeadsNote: 'Meta: 7 · Піксель сайту: 16 · Дзвінки GA4: 17',
      crmPilotNote: 'Підтверджено 2 оплати з перших 4 звернень Bitrix24 (CR 50%)',
      cplNote: 'Активні 3 відео AS1: $7.83/лід · 10.12 після оптимізації: $6.04',
      prevDelta: {
        spend: 'Тільки Ferroli (до Dražice)',
        leads: '7 Meta · 16 піксель',
        cpl: 'AS1 3 відео: $7.83 / 10.12: $6.04',
        sales: 'Підтверджено в пілоті',
        cr: '100% дозвон (4 з 4)',
        ctr: 'LPV 91.4% · CPC $0.20'
      }
    },
    '14d': {
      id: '14d',
      label: '04–14.12',
      rangeLabel: 'Meta 04–14.12 · GA4/логи 16.12',
      daysCount: 11,
      metaLeadsNote: 'Meta: 8 · Пікселі сайтів: 17 · Дзвінки GA4 Ferroli: 24',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50% CR) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Вкл. тести OKCE/AS2 · Робочі відео Ferroli: $9.22–$10.55',
      prevDelta: {
        spend: 'Активно $56/д · Борг $0',
        leads: '17 піксель + 24 дзвінки',
        cpl: 'Вище цілі через тест OKCE',
        sales: 'Повна CRM очікує API',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: 'У 2.9x вище старого 0.73%'
      }
    },
    '30d': {
      id: '30d',
      label: '30 днів',
      rangeLabel: '17.11 – 16.12 (старт 04.12)',
      daysCount: 30,
      metaLeadsNote: 'Meta: 8 · Пікселі сайтів: 17 · Дзвінки GA4 Ferroli: 24',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50% CR) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Дані збігаються з 04–14.12 · Нові кампанії працюють 11 днів',
      prevDelta: {
        spend: 'Старт нових лендінгів 04.12',
        leads: '17 піксель + 24 дзвінки',
        cpl: 'Вище цілі через тест OKCE',
        sales: 'Повна CRM очікує API',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: 'У 2.9x вище старого 0.73%'
      }
    },
    all: {
      id: 'all',
      label: 'Увесь період',
      rangeLabel: 'Meta 04–14.12 · GA4 16.12 (12 серій)',
      daysCount: 13,
      metaLeadsNote: 'Meta: 8 · Пікселі сайтів: 17 · Дзвінки GA4 Ferroli: 24',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50% CR) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Історичний кабінет Dražice мав 0.73% CTR і $43.31 CPL',
      prevDelta: {
        spend: 'Оплачено $248.06 (3 списання)',
        leads: '17 піксель + 24 дзвінки',
        cpl: 'Проти $43.31 у старому кабінеті',
        sales: 'Повна CRM очікує API',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: '2.09% проти 0.73% раніше'
      }
    }
  },

  landings: [
    {
      id: 'ferroli-titano-twin',
      name: 'Ferroli Titano Twin',
      subtitle: 'Плоскі Wi-Fi бойлери 30–100 л · Cold $12/д + Ремаркетинг $4/д',
      domain: 'ferroli-twin.com.ua',
      url: 'https://ferroli-twin.com.ua/',
      wave: 'Пілот',
      waveGroup: 'pilot',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Meta', 'Google'],
      status: 'active',
      statusLabel: 'Активний · Cold + RM',
      dailyBudgetUsd: 16,
      avgCheckUah: 15500,
      grossMarginPct: 24,
      aiAction: 'Спліт AD03+AD04 ($8) / AD01 ($4) · Аудит Google CPC',
      aiTone: 'warn',
      dataNote: 'Meta 04–14.12: $154.91 (AS1 $113.00 / 6 лідів + пауза AS2 $41.91 / 1 лід). З 14.12 працює ремаркетинг RM1 $4/д (база 2 523 PageView). У GA4 (04–16.12): 1 261 сеанс, 24 кліки на телефон (Meta), 211 сеансів google/cpc з 0 лідів.',
      metricsByPeriod: {
        today: {
          impressions: 8059, clicks: 190, lpv: 175, spendUsd: 39.45,
          leads: 0, pixelLeads: 0, phoneClicks: 7,
          leadSplit: 'Meta: 0 · GA4 дзвінки (11–16.12): 7',
          crmPrimary: '7 дзвінків GA4', crmSub: '45 form_start · Звірити Bitrix24',
          revPrimary: 'RM1 $4/д (14.12)', revSub: 'GA4: 513 сеансів (131 Google)',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 27894, clicks: 590, lpv: 539, spendUsd: 115.46,
          leads: 7, pixelLeads: 16, phoneClicks: 17,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки: 17',
          crmPrimary: '2+ (пілот)', crmSub: '2 оплати з перших 4 угод (50%)',
          revPrimary: 'CR 50% (пілот)', revSub: '3 відео AS1: $7.83 · 10.12: $6.04',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        '14d': {
          impressions: 35953, clicks: 780, lpv: 714, spendUsd: 154.91,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки GA4: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Повна CRM очікує API',
          revPrimary: 'Пілот 50%', revSub: 'GA4: 1 261 сеанс · 4 форми в логу',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        '30d': {
          impressions: 35953, clicks: 780, lpv: 714, spendUsd: 154.91,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки GA4: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Повна CRM очікує API',
          revPrimary: 'Пілот 50%', revSub: 'GA4: 1 261 сеанс · 4 форми в логу',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        all: {
          impressions: 35953, clicks: 780, lpv: 714, spendUsd: 154.91,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки GA4: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Повна CRM очікує API',
          revPrimary: 'Пілот 50%', revSub: 'GA4: 1 261 сеанс · 4 форми в логу',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        }
      },
      dailySeriesNote: 'Контрольні вікна Meta Ads 04.12–14.12 (сумарно $154.91, 7 Meta-лідів; у Bitrix24 підтверджено 2 оплати за 04–06.12).',
      dailySeries: [
        { date: '04–06.12', spendUsd: 50.00, leads: 3, sales: 2 },
        { date: '07–08.12', spendUsd: 34.18, leads: 1, sales: 0 },
        { date: '09.12', spendUsd: 19.20, leads: 1, sales: 0 },
        { date: '10.12', spendUsd: 12.08, leads: 2, sales: 0 },
        { date: '11–12.12', spendUsd: 22.22, leads: 0, sales: 0 },
        { date: '13.12', spendUsd: 15.24, leads: 0, sales: 0 },
        { date: '14.12', spendUsd: 1.99, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'AD04_Video_Titano50 (50 л · 12 480 грн)', channel: 'Meta (AS1 TOP-4)', spendUsd: 18.43, frequency: 1.46, ctr: 2.76, leads: 2, cplUsd: 9.22, status: 'fresh', statusLabel: 'Лідер CPL · CPC $0.14' },
        { name: 'AD03_Video_Svitlo_WiFi (світло / Wi-Fi)', channel: 'Meta (AS1 TOP-4)', spendUsd: 21.09, frequency: 1.39, ctr: 2.59, leads: 2, cplUsd: 10.55, status: 'fresh', statusLabel: 'Стабільний · Топ-2' },
        { name: 'AD01_Video_MaloMiscia (ніша / мало місця)', channel: 'Meta (AS1 TOP-4)', spendUsd: 42.95, frequency: 1.31, ctr: 2.06, leads: 2, cplUsd: 21.48, status: 'watch', statusLabel: 'Перекіс бюджету · Винести окремо' },
        { name: 'AD02_Video_30sec (огляд 30 с)', channel: 'Meta (AS1 · Пауза)', spendUsd: 30.53, frequency: 1.36, ctr: 2.34, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено 10.12 · 0 лідів' },
        { name: 'RM_AD01 + RM_AD02 (Ремаркетинг $4/д)', channel: 'Meta (RM1 · 14.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Запущено 14.12 · Збір' },
        { name: 'Пошук google / cpc (211 сеансів у GA4)', channel: 'Google Ads (GA4)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: '58.3% eng. · 0 форм / 0 дзвінків' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Реальний лог форм сайту (з вечора 08.12 · анонімізовано, 4 заявки)',
        primaryItems: [
          { label: 'Ferroli Titano Twin 100 л (16 952 грн) — пряме замовлення', share: 25, count: 1, note: '09.12 · Накладений платіж Нова Пошта' },
          { label: 'Ferroli Titano Twin 50 л (12 480 грн) — квіз (1–2 особи)', share: 25, count: 1, note: '09.12 · Вертикальний монтаж, 230 В' },
          { label: 'Зворотний дзвінок із ролика AD04_Video_Titano50', share: 25, count: 1, note: '10.12 · Атрибуція Meta AS1' },
          { label: 'Ferroli Titano Twin 80 л (15 496 грн) — квіз (AD01)', share: 25, count: 1, note: '10.12 · Viber, 2–3 особи · У 11–16.12 нових форм у логу не було' }
        ],
        secondaryTitle: 'Канали трафіку та події в Google Analytics 4 (04–16.12 · 1 261 сеанс)',
        secondaryItems: [
          { label: 'Meta Paid Social — 927 сеансів (21 click_phone · 16 форм)', share: 74, count: 927, note: '100% дзвінків у 11–16.12 (7 кліків) прийшли саме з Meta' },
          { label: 'Google CPC (Пошук) — 211 сеансів (0 форм · 0 дзвінків!)', share: 17, count: 211, note: '45 с середній час, але 0 конверсій — потрібен аудит запитів' },
          { label: 'Direct + FB Referrals — 123 сеанси (3 click_phone · 5 форм)', share: 9, count: 123, note: 'Загалом у GA4: 144 form_start, 24 click_phone, 12 thank-you' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км · $12/д)', sharePct: 73, spendUsd: 113.00, leads: 6, cplUsd: 18.83, ctrPct: 2.34, crPct: 50.0, highlight: true },
        { label: 'AS2 · Інші регіони України (вимкнено 10.12)', sharePct: 27, spendUsd: 41.91, leads: 1, cplUsd: 41.91, ctrPct: 1.78, crPct: 0, highlight: false }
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
      channels: ['Meta'],
      status: 'launch',
      statusLabel: 'Запуск реклами · 11.12',
      dailyBudgetUsd: 20,
      avgCheckUah: 27020,
      grossMarginPct: 25,
      aiAction: 'Дати бюджет AD01/AD03 (CTR 3%) · Домен у Pixel',
      aiTone: 'warn',
      dataNote: 'Старт Meta 11.12 ($20/д ABO: AS1 $12 + AS2 $8). Найвищий CTR у кабінеті (2.27%, LPV 89%). Є 1 реальне пряме замовлення в логу (12.12: OKHE ONE/E 80 — 27 020 грн). AD02 (105с) забрав 80% бюджету ($38.73).',
      metricsByPeriod: {
        today: {
          impressions: 7844, clicks: 178, lpv: 159, spendUsd: 48.22,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Замовлення 80 л (12.12)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · Очікує Bitrix24 API',
          revPrimary: '27 020 ₴', revSub: 'Пряме замовлення 80 л (AS2)',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        },
        '7d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Ще не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 7844, clicks: 178, lpv: 159, spendUsd: 48.22,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Замовлення 80 л (12.12)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · Очікує Bitrix24 API',
          revPrimary: '27 020 ₴', revSub: 'Пряме замовлення 80 л (AS2)',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        },
        '30d': {
          impressions: 7844, clicks: 178, lpv: 159, spendUsd: 48.22,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Замовлення 80 л (12.12)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · Очікує Bitrix24 API',
          revPrimary: '27 020 ₴', revSub: 'Пряме замовлення 80 л (AS2)',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        },
        all: {
          impressions: 7844, clicks: 178, lpv: 159, spendUsd: 48.22,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Замовлення 80 л (12.12)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · Очікує Bitrix24 API',
          revPrimary: '27 020 ₴', revSub: 'Пряме замовлення 80 л (AS2)',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        }
      },
      dailySeriesNote: 'Перші ~72 години після старту Meta (11.12–14.12): $48.22 витрат, 178 кліків (2.27% CTR), 1 пряме замовлення OKHE ONE/E 80.',
      dailySeries: [
        { date: '11–12.12 (25г)', spendUsd: 22.07, leads: 1, sales: 0 },
        { date: '12–14.12', spendUsd: 26.15, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'AD02 | Dry Ceramic TEN & 5Y Warranty (105s)', channel: 'Meta (AS1+AS2)', spendUsd: 38.73, frequency: 1.35, ctr: 2.07, leads: 1, cplUsd: 38.73, status: 'watch', statusLabel: '80% бюджету · 1 лід (AS2 $15.93)' },
        { name: 'AD01 | Compact 33.5cm & Niche (23s)', channel: 'Meta (AS1+AS2)', spendUsd: 5.67, frequency: 1.20, ctr: 2.76, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Високий CTR · Недоотримує покази' },
        { name: 'AD03 | Models & Prices 50-100L (23s)', channel: 'Meta (AS1+AS2)', spendUsd: 3.82, frequency: 1.18, ctr: 3.00, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Топ CTR 3.00% · CPC $0.14' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Фактичні заявки в серверному логу (11–16.12 · анонімізовано)',
        primaryItems: [
          { label: 'Dražice OKHE ONE/E 80 л (27 020 грн) — пряме замовлення', share: 100, count: 1, note: '12.12 07:18 · Прийшло з AS2 / AD02 (105с) · 13–16.12 нових форм у логу 0' }
        ],
        secondaryTitle: 'Телеметрія Meta Pixel 1827550055192482 (на 14.12)',
        secondaryItems: [
          { label: 'Перегляди сторінки (PageView у Events Manager)', share: 100, count: 413, note: 'Подія активна · Потрібно підтвердити домен drazice-one.com.ua в allowlist' },
          { label: 'Дохідність переходу (LPV 159 з 178 Link Clicks)', share: 89, count: 159, note: 'Висока швидкість завантаження лендінгу ($0.30 за LPV)' },
          { label: 'Частка бюджету, яку забрав ролик AD02 (105с)', share: 80, count: 39, note: '$38.73 з $48.22 — короткі AD01/AD03 з CTR 2.76–3.00% не встигли набрати показів' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км · $12/д)', sharePct: 59, spendUsd: 28.26, leads: 0, cplUsd: 0, ctrPct: 2.40, crPct: 0, highlight: true },
        { label: 'AS2 · Інші регіони України ($8/д)', sharePct: 41, spendUsd: 19.96, leads: 1, cplUsd: 19.96, ctrPct: 2.13, crPct: 0, highlight: false }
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
      channels: ['Meta'],
      status: 'launch',
      statusLabel: 'Оптимізація · AD02v2',
      dailyBudgetUsd: 20,
      avgCheckUah: 20440,
      grossMarginPct: 24,
      aiAction: 'Контроль AD02v2 (33с) 72 год · Домен у Pixel',
      aiTone: 'warn',
      dataNote: 'Старт Meta 11.12 ($20/д ABO: AS1 $12 + AS2 $8). За 11–14.12 витрачено $44.93, 107 кліків (1.50% CTR), 0 реальних форм. 15–16.12 довгий AD02 (81с, $28.70, CPC $0.55) вимкнено й замінено на AD02v2 (33с/35с) в обох групах.',
      metricsByPeriod: {
        today: {
          impressions: 7144, clicks: 107, lpv: 91, spendUsd: 44.93,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 форм у логу (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02 (81с) пауза → AD02v2 (33с)',
          revPrimary: 'Тест 72 год', revSub: 'LPV 91 (85%) · CPC $0.42',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Ще не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 7144, clicks: 107, lpv: 91, spendUsd: 44.93,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 форм у логу (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02 (81с) пауза → AD02v2 (33с)',
          revPrimary: 'Тест 72 год', revSub: 'LPV 91 (85%) · CPC $0.42',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '30d': {
          impressions: 7144, clicks: 107, lpv: 91, spendUsd: 44.93,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 форм у логу (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02 (81с) пауза → AD02v2 (33с)',
          revPrimary: 'Тест 72 год', revSub: 'LPV 91 (85%) · CPC $0.42',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        all: {
          impressions: 7144, clicks: 107, lpv: 91, spendUsd: 44.93,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 форм у логу (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02 (81с) пауза → AD02v2 (33с)',
          revPrimary: 'Тест 72 год', revSub: 'LPV 91 (85%) · CPC $0.42',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        }
      },
      dailySeriesNote: 'Перші ~72 години Meta (11.12–14.12): $44.93, 107 кліків, 0 лідів. 15–16.12 запущено заміну AD02v2 (33с/35с) без зміни бюджету $20/д.',
      dailySeries: [
        { date: '11–12.12 (22г)', spendUsd: 16.64, leads: 0, sales: 0 },
        { date: '12–14.12', spendUsd: 28.29, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'AD01 | Dry Ceramic TEN & 42mm Termos (21s)', channel: 'Meta (AS1+AS2)', spendUsd: 9.14, frequency: 1.19, ctr: 2.09, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Найкращий CTR · AS2 CPC $0.16' },
        { name: 'AD03 | Models & Prices 50-200L (21s)', channel: 'Meta (AS1+AS2)', spendUsd: 7.09, frequency: 1.21, ctr: 2.01, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'CTR 2.01% · Мало показів' },
        { name: 'AD02 | Full Review & Quiz 45s (81s)', channel: 'Meta (Пауза 15–16.12)', spendUsd: 28.70, frequency: 1.15, ctr: 1.16, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено · 64% витрат, CPC $0.55' },
        { name: 'AD02v2 | Live Review Short (33s/35s)', channel: 'Meta (AS1+AS2 · 15–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Опубліковано 15–16.12 · Тест 72г' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Стан заявок і виконана оптимізація (11–16.12)',
        primaryItems: [
          { label: 'Частка бюджету, яку зʼїв старий AD02 (81с · вимкнено)', share: 64, count: 29, note: '$28.70 з $44.93 за найгіршим CTR 1.16% і CPC $0.55' },
          { label: 'Частка бюджету на коротких AD01 + AD03 (21с · CTR > 2%)', share: 36, count: 16, note: '$16.23 на два ролики з майже вдвічі вищим CTR (2.01–2.09%)' },
          { label: 'Реальні заявки в серверному логу після старту 11.12', share: 0, count: 0, note: 'Тільки 1 передпусковий тест 11.12; контролюємо 48–72 год після AD02v2' }
        ],
        secondaryTitle: 'Телеметрія Meta Pixel 1877587226793021 (на 14.12)',
        secondaryItems: [
          { label: 'Перегляди сторінки (PageView у Events Manager)', share: 100, count: 181, note: 'Активно · Потрібно підтвердити домен dzd-okce.com.ua в allowlist' },
          { label: 'Дохідність переходу (LPV 91 зі 107 Link Clicks)', share: 85, count: 91, note: 'Вартість LPV $0.49 (AS1 $0.54, AS2 $0.44)' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км · $12/д)', sharePct: 61, spendUsd: 27.40, leads: 0, cplUsd: 0, ctrPct: 1.52, crPct: 0, highlight: true },
        { label: 'AS2 · Інші регіони України ($8/д)', sharePct: 39, spendUsd: 17.53, leads: 0, cplUsd: 0, ctrPct: 1.47, crPct: 0, highlight: false }
      ]
    },

    {
      id: 'bogemia-b2b',
      name: 'B2B Партнерство Bogemia',
      subtitle: 'Фахівці з монтажу, проєктанти, дилери · Превʼю live (очікує деплою)',
      domain: 'bogemia-b2b-preview (превʼю)',
      url: 'https://vargani4artem-boop.github.io/bogemia-b2b-preview/',
      wave: 'B2B-тест',
      waveGroup: 'b2b',
      category: 'b2b',
      categoryLabel: 'B2B · Партнери',
      channels: ['TikTok', 'Meta'],
      status: 'ready',
      statusLabel: 'Превʼю готове · $0 витрат',
      dailyBudgetUsd: 20,
      avgCheckUah: 44500,
      grossMarginPct: 22,
      aiAction: 'Узгодити з Тетяною · Домен + Make + Пікселі',
      aiTone: 'positive',
      dataNote: 'Рекламний трафік ще НЕ запущено ($0 витрат, 0 лідів). Превʼю працює на GitHub Pages із 4 вкладками ролей і 5-кроковою анкетою (key_argument). Строго TikTok + Meta B2B (без Google Ads) після підключення бойового домену та пікселів.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0, leadSplit: 'Превʼю на узгодженні', crmPrimary: 'Не запущено', crmSub: 'Очікує домен і пікселі', revPrimary: 'План $20/д', revSub: 'TikTok + Meta B2B', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0, leadSplit: 'Превʼю на узгодженні', crmPrimary: 'Не запущено', crmSub: 'Очікує домен і пікселі', revPrimary: 'План $20/д', revSub: 'TikTok + Meta B2B', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0, leadSplit: 'Превʼю на узгодженні', crmPrimary: 'Не запущено', crmSub: 'Очікує домен і пікселі', revPrimary: 'План $20/д', revSub: 'TikTok + Meta B2B', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0, leadSplit: 'Превʼю на узгодженні', crmPrimary: 'Не запущено', crmSub: 'Очікує домен і пікселі', revPrimary: 'План $20/д', revSub: 'TikTok + Meta B2B', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0, leadSplit: 'Превʼю на узгодженні', crmPrimary: 'Не запущено', crmSub: 'Очікує домен і пікселі', revPrimary: 'План $20/д', revSub: 'TikTok + Meta B2B', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Кут А (angle_a_margin) · Захист маржі та авторитету', channel: 'TikTok + Meta B2B', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'План тесту · Тексти готові' },
        { name: 'Кут Б (angle_b_logistics) · Доставка на обʼєкт і зберігання', channel: 'TikTok + Meta B2B', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'План тесту · Тексти готові' },
        { name: 'Кут В (angle_c_orders_service) · Обʼєкти на монтаж + сервіс', channel: 'TikTok + Meta B2B', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'План тесту · Тексти готові' },
        { name: 'Кут Г (angle_d_designers) · Інженерний підбір ОВіК', channel: 'TikTok + Meta B2B', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'План тесту · Тексти готові' }
      ],
      quizAnalytics: {
        type: 'b2b',
        primaryTitle: 'Заплановані гіпотези B2B-анкети (Крок 3 · key_argument — дані після запуску)',
        primaryItems: [
          { label: 'Партнерські умови та захист заробітку в кошторисі (Кут А)', share: 25, count: 0, note: 'Рівний старт ABO 25% бюджету' },
          { label: 'Наявність, зберігання на 3 складах і доставка на обʼєкт (Кут Б)', share: 25, count: 0, note: 'Львів, Київ, Дніпро' },
          { label: 'Рекомендація замовлень на монтаж і сервісна підтримка (Кут В)', share: 25, count: 0, note: 'Синергія з B2C-заявками' },
          { label: 'Інженерний підбір, комплектація і документація ОВіК (Кут Г)', share: 25, count: 0, note: 'Проєктно-монтажні компанії' }
        ],
        secondaryTitle: 'Передпусковий чекліст B2B-тесту (без Google Ads)',
        secondaryItems: [
          { label: 'Превʼю лендінгу + 4 ролі + 5-крокова анкета', share: 100, count: 0, note: 'Готово на GitHub Pages' },
          { label: 'Бойовий домен partners.bogemia.ua + Make.com → Bitrix24', share: 20, count: 0, note: 'Очікує погодження Тетяни' },
          { label: 'Meta B2B Pixel (кабінет 1890771594769681) + TikTok Pixel', share: 10, count: 0, note: 'Вписати в tracking-config.js' }
        ]
      },
      regionalSplit: [
        { label: 'Складські хаби (Львівська, Київська, Дніпропетровська обл.)', sharePct: 60, spendUsd: 0, leads: 0, cplUsd: 0, ctrPct: 0, crPct: 0, highlight: true },
        { label: 'Інші підконтрольні області України', sharePct: 40, spendUsd: 0, leads: 0, cplUsd: 0, ctrPct: 0, crPct: 0, highlight: false }
      ]
    },

    {
      id: 'atmos-dc22s',
      name: 'Atmos DC 22 S',
      subtitle: 'Піролізний твердопаливний котел 22 кВт · Слот #1 Хвилі №1',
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
      aiAction: 'Провести інтервʼю · Зібрати квіз і відео',
      aiTone: 'neutral',
      dataNote: 'Перша серія твердопаливного конвеєра Хвилі №1. Трафік ще не ввімкнено; підготовлено структуру квізу та план зйомки.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', crmPrimary: 'Передзапуск', crmSub: 'Слот #1 Хвилі №1', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', crmPrimary: 'Передзапуск', crmSub: 'Слот #1 Хвилі №1', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', crmPrimary: 'Передзапуск', crmSub: 'Слот #1 Хвилі №1', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', crmPrimary: 'Передзапуск', crmSub: 'Слот #1 Хвилі №1', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Передзапуск', crmPrimary: 'Передзапуск', crmSub: 'Слот #1 Хвилі №1', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Сценарій #1 · Автономія на дровах до 12 годин (план зйомки)', channel: 'Meta (FB/IG)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'У підготовці' },
        { name: 'Сценарій #2 · Керамічна камера спалювання та ККД 90%', channel: 'Meta (FB/IG)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'У підготовці' },
        { name: 'Пошукові групи «Піролізний котел Atmos DC 22 S»', channel: 'Google Ads', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Семантика в плані' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Заплановані параметри підбору в квізі Atmos DC 22 S (прогноз)',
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
      regionalSplit: []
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
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Теплообмінник 1,45 м² для газових і твердопаливних котлів', channel: 'Meta (FB/IG)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Черга Хвилі №1' }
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
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #3', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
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
      dataNote: 'Слот #4 Хвилі №1. Наскрізний підбір до твердопаливних котлів і теплових насосів.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #4', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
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
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Слот #5', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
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
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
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
      channels: ['Meta', 'TikTok'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 15,
      avgCheckUah: 118000,
      grossMarginPct: 21,
      aiAction: 'Масштабувати за підсумками Кута Г',
      aiTone: 'neutral',
      dataNote: 'Виділений піддомен під проєктно-монтажні компанії, якщо Кут Г покаже високий чек.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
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
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Очікувані літражі', primaryItems: [{ label: '125–160 л', share: 62, count: 0 }, { label: '180–200 л', share: 38, count: 0 }], secondaryTitle: 'Тип підключення', secondaryItems: [{ label: 'Комбінований із теплообмінником', share: 68, count: 0 }, { label: 'Електричний', share: 32, count: 0 }] },
      regionalSplit: []
    }
  ],

  funnelByPeriod: {
    today: { crmStatusLabel: 'Очікує Bitrix24 API', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '7d':  { crmStatusLabel: 'Пілот: 100% дозвон (4/4) · CR 50%', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '14d': { crmStatusLabel: 'Пілот підтверджено · Очікує API', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '30d': { crmStatusLabel: 'Пілот підтверджено · Очікує API', avgReactionMinutes: null, slaTargetMinutes: 15 },
    all:   { crmStatusLabel: 'Пілот підтверджено · Очікує API', avgReactionMinutes: null, slaTargetMinutes: 15 }
  },

  /**
   * Real diagnostic findings & conversion friction points from all 5 project workspaces
   * (replaces synthetic Bitrix24 rejection reasons until Live API connects crm.deal.list).
   */
  diagnosticsAudit: [
    {
      reason: 'Google Пошук (Ferroli): 211 сеансів у GA4 — 0 лідів і 0 дзвінків',
      badge: '211 сеансів · 0 конв.',
      pct: 100,
      action: 'Терміново провести аудит пошукових запитів і мінус-слів із Максимом (висока залученість 58.3% і 45 с, але нуль звернень).'
    },
    {
      reason: 'Перекіс бюджету Meta на довгі/дорожчі відео (OKHE 80%, OKCE 64%, Ferroli AD01)',
      badge: '$110.38 витрат',
      pct: 84,
      action: 'OKCE AD02 (81с) уже замінено на AD02v2 (33с); для Ferroli та OKHE розділити бюджети, щоб короткі ролики (CTR 2.6–3.0%) отримували покази.'
    },
    {
      reason: 'Ferroli 11–16.12: 45 стартів форми і 7 кліків на телефон при 0 надісланих форм',
      badge: '45 form_start · 7 дзв.',
      pct: 72,
      action: 'Звірити вхідні дзвінки за 11–16.12 у Bitrix24 (100% з Meta) та завершити технічну перевірку 3 форм на мобільному.'
    },
    {
      reason: 'Непідтверджені домени в allowlist Meta Pixel (OKHE та OKCE)',
      badge: '2 сповіщення Meta',
      pct: 56,
      action: 'Підтвердити drazice-one.com.ua (Pixel 1827550055192482) та dzd-okce.com.ua (Pixel 1877587226793021) у Events Manager.'
    },
    {
      reason: 'Причини відмов та оплати Bitrix24 (з 08.12) очікують серверного Live API',
      badge: 'Очікує adm.tools',
      pct: 40,
      action: 'Після деплою api/metrics.php на adm.tools цей блок автоматично покаже реальні причини відмов із Bitrix24 без ручного зведення.'
    }
  ],

  scalingLab: {
    verticalCurve: [
      { budget: '$20/д', frequency: 1.85, cpl: 7.83, cr: 50, note: 'Реальний орієнтир пілоту Ferroli AS1 (3 активні відео: $7.83, день після оптимізації: $6.04)' },
      { budget: '$30/д', frequency: 2.25, cpl: 8.60, cr: 46, note: 'Модельна робоча зона для TOP-4 міст (Київ, Львів, Дніпро, Одеса)' },
      { budget: '$40/д', frequency: 2.75, cpl: 10.40, cr: 40, note: 'Межа частоти 2.8 — зростає втома креативу й вартість кліку' },
      { budget: '$50/д', frequency: 3.35, cpl: 13.20, cr: 33, note: 'Агресивний розгін одного лендінгу: перегрів аукціону на вузькій ніші' }
    ],
    horizontalBenchmark: {
      landingsCount: 18,
      dailyBudgetPerLandingUsd: 20,
      avgFrequency: 1.82,
      avgCplUsd: 8.20,
      avgCrPct: 44,
      note: 'Прогнозна модель горизонтальної сітки: кожна серія забирає гарячий попит у своїй ніші без самоконкуренції в аукціоні Meta/Google (поточний факт — 3 активні B2C-лендінги із бюджетом $56/д).'
    },
    presets: [
      { id: 'current', label: 'Факт зараз (3 B2C · $56/д)', landings: 3, budget: 19, cpl: 10.50, cr: 45, checkUah: 21000, margin: 24 },
      { id: 'wave1', label: 'Хвиля №1 (10 серій × $20/д)', landings: 10, budget: 20, cpl: 8.50, cr: 42, checkUah: 24500, margin: 24 },
      { id: 'grid20', label: 'Цільова сітка (20 серій × $20/д)', landings: 20, budget: 20, cpl: 8.20, cr: 40, checkUah: 26000, margin: 24 },
      { id: 'vertical3', label: 'Агресивно 3 хіти × $50/д', landings: 3, budget: 50, cpl: 13.20, cr: 34, checkUah: 20500, margin: 24 }
    ]
  },

  executiveDigest: {
    growthPoints: [
      {
        title: 'Запущено ремаркетинг Ferroli ($4/д) на теплу базу 2 523 переглядів',
        metric: 'RM1 · 14.12 · AD03 + AD04',
        detail: 'Кампанія дотискає відвідувачів ferroli-twin.com.ua (Site Visitors 30d без лідів) двома найкращими роликами з фактичним CPL $9.22 та $10.55.'
      },
      {
        title: 'CTR нових лендінгів у 2.9 раза вищий за історичний кабінет Bogemia',
        metric: '2.09% vs 0.73% · LPV 90.5%',
        detail: 'Dražice OKHE ONE/E тримає 2.27% CTR (до 3.00% на AD03 з CPC $0.14), Ferroli — 2.17%. Розділення бюджетів підсилить конверсію без збільшення денних витрат.'
      },
      {
        title: 'B2B-лендінг для фахівців із монтажу готовий до тесту 4 кутів атаки',
        metric: 'Превʼю live · TikTok + Meta',
        detail: 'Зібрано превʼю з 4 ролями та 5-кроковою анкетою (фіксація key_argument). Після погодження домену, Make та B2B-пікселів стартує тест $20/день.'
      }
    ],
    attentionSignals: [
      {
        title: 'Google Пошук на Ferroli: 211 сеансів у GA4 і 0 звернень (0 форм, 0 дзвінків)',
        metric: 'GA4 04–16.12 · 58.3% eng.',
        detail: 'Користувачі з google/cpc проводять у середньому 45 с на сторінці, але жодного разу не залишили заявку й не клікнули телефон — потрібен аудит запитів із Максимом.'
      },
      {
        title: 'Dražice OKCE: $44.93 без лідів → замінено довгий AD02 (81с) на AD02v2 (33с)',
        metric: '15–16.12 · Тест 72 год',
        detail: 'Ролик 81с зʼїв 64% витрат ($28.70) за CPC $0.55. Після запуску AD02v2 (33с/35с) даємо 48–72 год тесту; за 0 лідів переглядаємо офер.'
      },
      {
        title: 'Потрібен повторний вхід у Meta (зріз 15–16.12) + підключення Bitrix24 API',
        metric: 'Meta 14.12 · Білінг $0 боргу',
        detail: 'Білінг B2C Бойлери чистий (3 успішні оплати на $248.06, 0 збоїв). Для витрат Meta за 15–16.12 потрібен логін у FB, для повних продажів — деплой api/metrics.php.'
      }
    ]
  },

  bogemiaUaSync: [
    {
      name: 'Ferroli Titano Twin (пілотний B2C-лендінг + ПДВ + відео 9:16)',
      url: 'ferroli-twin.com.ua',
      stage: 'У бойовій рекламі з 04.12',
      progress: 100,
      statusLabel: 'Активний · Cold + RM',
      note: 'Статус «платник ПДВ» оновлено на всіх 5 сторінках, відео переведено в чистий 9:16, GA4 + GTM + Meta Pixel/CAPI працюють.'
    },
    {
      name: 'Dražice OKHE ONE/E (плоский сухий керамічний ТЕН)',
      url: 'drazice-one.com.ua',
      stage: 'У бойовій рекламі з 11.12',
      progress: 95,
      statusLabel: 'Активний · allowlist Pixel',
      note: 'Make → Bitrix24 і резервний лог працюють (1 замовлення 27 020 ₴). Залишилось підтвердити домен в allowlist Pixel та перерозподілити бюджет на AD01/AD03.'
    },
    {
      name: 'Dražice OKCE 50–200 (класичний круглий бестселер)',
      url: 'dzd-okce.com.ua',
      stage: 'Оптимізація креативу 15–16.12',
      progress: 95,
      statusLabel: 'Активний · AD02v2 тест',
      note: 'AD02 (81с) вимкнено й замінено на короткий AD02v2 (33с/35с) в обох групах. Залишилось підтвердити домен в allowlist Pixel.'
    },
    {
      name: 'B2B Партнерство (фахівці з монтажу, проєктанти, дилери)',
      url: 'bogemia-b2b-preview → partners.bogemia.ua',
      stage: 'Превʼю готове · Очікує деплою',
      progress: 85,
      statusLabel: 'На узгодженні Тетяни',
      note: 'Готовий адаптивний лендінг із 4 ролями та анкетою key_argument. Чекає домен, Make-вебхук та B2B-пікселі Meta + TikTok.'
    },
    {
      name: 'Основний сайт bogemia.ua + Хвиля №1 (Atmos DC 22 S)',
      url: 'bogemia.ua',
      stage: 'Паралельне оновлення',
      progress: 55,
      statusLabel: 'У роботі · SEO-URL 100%',
      note: 'Перенесення робочих блоків із пілоту на постійні серійні сторінки зі збереженням органічних URL та старт конвеєра Хвилі №1.'
    }
  ]
};
