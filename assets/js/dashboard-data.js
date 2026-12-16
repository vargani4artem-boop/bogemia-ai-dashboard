/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Verified Live Cross-Platform Snapshot (16.12.2026)
 *
 * VERIFIED LIVE DATA SOURCES (16.12.2026):
 * - Meta Ads Manager (B2C Бойлери): live audit 16.12.2026 across all 4 active campaigns
 *   (Ferroli Cold + Ferroli Remarketing + Dražice OKHE ONE/E + Dražice OKCE 50–200)
 * - Meta Billing & Events Manager: verified 16.12.2026 ($248.06 paid, $116.56 balance, 0 errors)
 * - Google Analytics 4 (Ferroli titano twin, Property 566010424): live audit 16.12.2026
 *   (1,265 sessions, 3 Google CPC campaign IDs, Remarketing phone clicks, events & pages)
 * - Server backup logs (leads.jsonl): verified live 16.12.2026
 * - Bitrix24 CRM: early Ferroli pilot confirmed (2 paid sales / 4 inquiries = 50% CR);
 *   full ongoing deals & loss reasons await adm.tools Live API deployment.
 *
 * SECURITY NOTICE:
 * Strictly anonymized aggregated telemetry for GitHub Pages.
 * ZERO client PII (no names, phones, addresses, IPs), ZERO card numbers,
 * ZERO real webhook URLs, FTP credentials, or API tokens.
 */

window.BOGEMIA_DASHBOARD_DATA = {
  meta: {
    version: '2026.12.16-client-unified',
    mode: 'snapshot',
    crmLiveConnected: false,
    exchangeRateUahPerUsd: 41.60,
    targetCplUsd: 8.50,
    burnoutFrequencyThreshold: 2.80,
    watchFrequencyThreshold: 2.30,
    pipelineTargetSlots: 30,
    activeDailyBudgetUsd: 56,
    lastSyncLabel: '16.12.2026 · Meta + Google Ads + GA4',
    snapshotBanner: 'Єдиний звіт власника на 16.12.2026: обʼєднано живі дані Meta Ads (нові B2C-лендінги), Google Ads (основний акаунт Bogemia Новий 715-232-7344), Google Analytics 4 (Ferroli) та серверних журналів заявок. Повна автосинхронізація угод і причин відмов Bitrix24 активується після підключення серверного шлюзу adm.tools.',
    liveEndpointDefault: 'https://dashboard-api.bogemia.ua/api/metrics.php'
  },

  channelOverview: [
    {
      id: 'meta-b2c',
      tag: 'Meta Ads · Нові B2C-лендінги',
      title: 'Кабінет B2C Бойлери (4 активні кампанії)',
      spendUsd: 365.82,
      spendUah: null,
      primaryLabel: '8 лідів Meta · 1 460 кліків',
      metaLine: 'CTR 1.96% · LPV 89.7% · Активний бюджет $56/д',
      statusText: 'Білінг чистий ($116.56 до $150 · 0 збоїв)',
      tone: 'positive'
    },
    {
      id: 'google-main',
      tag: 'Google Ads · Основний сайт bogemia.ua',
      title: 'Акаунт Bogemia Новий (715-232-7344)',
      spendUsd: null,
      spendUah: 41773.63,
      primaryLabel: '34 конверсії · 13 241 клік',
      metaLine: 'CTR 4.27% · Ср. CPA 1 228 ₴ · Цінність 108 129 ₴',
      statusText: 'Увага: низька передоплата + битий URL OKHE 100',
      tone: 'warn'
    },
    {
      id: 'google-landings',
      tag: 'Google Пошук · Нові лендінги (GA4)',
      title: 'Ferroli GA4 + готові пакети на паузі',
      spendUsd: null,
      spendUah: 0,
      primaryLabel: '212 сеансів · 0 лідів / 0 дзв.',
      metaLine: '3 кампанії іншого акаунта на Ferroli · 12 form_start',
      statusText: 'У 715-232-7344 Titano Twin і OKHE V3 на паузі (0 ₴)',
      tone: 'warn'
    },
    {
      id: 'bitrix-crm',
      tag: 'Bitrix24 CRM · Продажі та дзвінки',
      title: 'Підтверджені результати та дзвінки GA4',
      spendUsd: null,
      spendUah: null,
      customValue: '2+ продажі · 24 дзв.',
      primaryLabel: 'Пілот Ferroli: 50% CR (2 з 4 угод)',
      metaLine: '1 замовлення OKHE (27 020 ₴) · RM1 дав 2 дзв. по $2.75',
      statusText: 'Повна CRM очікує підключення adm.tools API',
      tone: 'neutral'
    }
  ],

  googleAdsAccount: {
    accountName: 'Bogemia Новий',
    accountId: '715-232-7344',
    dateRange: '04.12 – 16.12.2026 (13 днів · без ПДВ 20%)',
    autoTagging: 'Увімкнено (gclid = Так)',
    totals: {
      costUah: 41773.63,
      impressions: 310273,
      clicks: 13241,
      ctrPct: 4.27,
      conversions: 34,
      costPerConvUah: 1228.00,
      convValueUah: 108129.00,
      draziceCostUah: 19927.64,
      draziceConv: 15
    },
    alerts: [
      'Низький залишок передоплати в акаунті 715-232-7344 — ризик зупинки пошуку й Shopping.',
      'Відхилене оголошення у DZD Search Models TEST 11.2026 (група OKHE 100 — битий URL на bogemia.ua).',
      '3 кампанії Google CPC на ferroli-twin.com.ua (24605407142, 24625199896, 24602266259 — 212 сеансів, 0 лідів) відсутні в 715-232-7344: вони працюють з іншого Google Ads акаунта, тому в GA4 витрати = 0 €.'
    ],
    campaigns: [
      {
        name: 'DZD Search Models TEST 11.2026',
        type: 'Пошук · bogemia.ua',
        group: 'drazice',
        status: 'active',
        statusLabel: 'Активна',
        budgetUah: 1600,
        costUah: 8959.98,
        impressions: 3270,
        clicks: 362,
        ctrPct: 11.07,
        conversions: 6,
        cpaUah: 1493.33,
        convValueUah: 53692,
        verdict: 'Виправити URL OKHE 100 · Додати 9 мінус-слів',
        tone: 'warn'
      },
      {
        name: 'Бренд Atmos CPA 800',
        type: 'Пошук · bogemia.ua',
        group: 'boilers',
        status: 'active',
        statusLabel: 'Активна · Лідер',
        budgetUah: 1200,
        costUah: 5828.91,
        impressions: 2222,
        clicks: 200,
        ctrPct: 9.00,
        conversions: 10,
        cpaUah: 582.89,
        convValueUah: 0,
        verdict: 'Топ CPA 583 ₴ · Підтверджує попит під лендінг Atmos',
        tone: 'positive'
      },
      {
        name: 'DG | Ремаркетинг | Переглянули товар',
        type: 'Demand Gen · bogemia.ua',
        group: 'boilers',
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUah: 400,
        costUah: 5015.12,
        impressions: 54698,
        clicks: 3583,
        ctrPct: 6.55,
        conversions: 0,
        cpaUah: 0,
        convValueUah: 0,
        verdict: 'Зупинено вчасно: 5 015 ₴ витрат і 0 конверсій',
        tone: 'warn'
      },
      {
        name: 'SH | 0 | Фільтр загальних запитів',
        type: 'Shopping · bogemia.ua',
        group: 'boilers',
        status: 'active',
        statusLabel: 'Активна',
        budgetUah: 1200,
        costUah: 4973.20,
        impressions: 112192,
        clicks: 2107,
        ctrPct: 1.88,
        conversions: 7,
        cpaUah: 710.46,
        convValueUah: 0,
        verdict: 'Стабільний CPA 710 ₴ · Недорогий клік 2.36 ₴',
        tone: 'positive'
      },
      {
        name: 'b2c youtube DZD CPA 800',
        type: 'Demand Gen · Dražice',
        group: 'drazice',
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUah: 1000,
        costUah: 4887.87,
        impressions: 95734,
        clicks: 5375,
        ctrPct: 5.61,
        conversions: 4,
        cpaUah: 1222.28,
        convValueUah: 0,
        verdict: '4 конверсії по 1 222 ₴ (призупинено)',
        tone: 'neutral'
      },
      {
        name: 'Search | Бойлери непрямого нагріву | Тест 12.2026',
        type: 'Пошук · bogemia.ua',
        group: 'boilers',
        status: 'active',
        statusLabel: 'Активна',
        budgetUah: 700,
        costUah: 4500.25,
        impressions: 3921,
        clicks: 242,
        ctrPct: 6.17,
        conversions: 2,
        cpaUah: 2250.13,
        convValueUah: 0,
        verdict: 'Дорогий CPA 2 250 ₴ · Орієнтир під слот OKC NTR',
        tone: 'warn'
      },
      {
        name: 'Ремаркетинг P-max Dražice',
        type: 'Performance Max · Dražice',
        group: 'drazice',
        status: 'active',
        statusLabel: 'Активна',
        budgetUah: 2000,
        costUah: 2383.23,
        impressions: 10651,
        clicks: 684,
        ctrPct: 6.42,
        conversions: 1,
        cpaUah: 2383.23,
        convValueUah: 0,
        verdict: 'Високий CPA 2 383 ₴ · Перевірити аудиторії',
        tone: 'warn'
      },
      {
        name: 'SH | DZD | Непрямий нагрів',
        type: 'Shopping · Dražice',
        group: 'drazice',
        status: 'active',
        statusLabel: 'Активна · 90% викл.',
        budgetUah: 300,
        costUah: 2040.98,
        impressions: 10250,
        clicks: 222,
        ctrPct: 2.17,
        conversions: 2,
        cpaUah: 1020.49,
        convValueUah: 37415,
        verdict: 'Цінність 37 415 ₴ · Перевірити виключені товари (90%)',
        tone: 'positive'
      },
      {
        name: 'SH | DZD | Електро',
        type: 'Shopping · Dražice',
        group: 'drazice',
        status: 'active',
        statusLabel: 'Активна · Топ DZD',
        budgetUah: 300,
        costUah: 886.68,
        impressions: 4542,
        clicks: 133,
        ctrPct: 2.93,
        conversions: 2,
        cpaUah: 443.34,
        convValueUah: 17010,
        verdict: 'Найкращий CPA по Dražice (443 ₴) · Масштабувати',
        tone: 'positive'
      },
      {
        name: 'Titano Twin — Пошук (Плоский + Бренд · 2 кампанії)',
        type: 'Пошук · ferroli-twin.com.ua',
        group: 'landings',
        status: 'paused',
        statusLabel: 'На паузі (0 ₴)',
        budgetUah: 850,
        costUah: 0,
        impressions: 0,
        clicks: 0,
        ctrPct: 0,
        conversions: 0,
        cpaUah: 0,
        convValueUah: 0,
        verdict: 'У 715-232-7344 не запущено; трафік на сайт йде з іншого акаунта',
        tone: 'neutral'
      }
    ]
  },

  periods: {
    today: {
      id: 'today',
      label: 'Сьогодні (16.12)',
      rangeLabel: '16.12.2026 · Живий зріз Meta (4 кампанії) + GA4 Ferroli',
      daysCount: 1,
      metaLeadsNote: 'Meta: 0 · GA4 Ferroli: 42 сеанси (34 Meta · 6 Google CPC)',
      crmPilotNote: 'За 16.12 нових форм у логах немає · Білінг: $116.56 до порога $150',
      cplNote: 'Ремаркетинг Ferroli: CTR 5.35%, CPC $0.11 ($2.51)',
      prevDelta: {
        spend: '4 кампанії активні ($56/д)',
        leads: '42 сеанси GA4 Ferroli',
        cpl: '0 лідів за сьогодні',
        sales: 'Очікує Bitrix24 API',
        cr: 'Звірити дзвінки в CRM',
        ctr: 'RM1 CTR 5.35% · LPV 89.5%'
      }
    },
    '7d': {
      id: '7d',
      label: '15–16.12',
      rangeLabel: '15.12 – 16.12.2026 · Останні 2 доби (вкл. ремаркетинг RM1)',
      daysCount: 2,
      metaLeadsNote: 'Meta: 0 · GA4 Ferroli (14–16.12): 228 сеансів, 16 form_start, 3 дзв.',
      crmPilotNote: 'RM1 Ferroli ($5.49) вже дав 2 кліки на телефон у GA4 ($2.75/клік)',
      cplNote: 'Потребує оптимізації OKHE AD02 та OKCE ($91.99 / 0 лідів)',
      prevDelta: {
        spend: '$43.72 (15.12) + $38.96 (16.12)',
        leads: 'RM1 дав 2 click_phone',
        cpl: 'Оптимізація OKHE / OKCE',
        sales: 'Очікує Bitrix24 API',
        cr: '3 дзвінки GA4 (14–16.12)',
        ctr: 'RM1 5.24% · LPV 88.6%'
      }
    },
    '14d': {
      id: '14d',
      label: '04–16.12',
      rangeLabel: '04.12 – 16.12.2026 · Повний живий зріз Meta + GA4 Ferroli',
      daysCount: 13,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 дзвінки Ferroli: 24 (2 з RM1)',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50% CR) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Вкл. OKCE ($91.99 / 0) і OKHE AD02 ($66.40) · Ferroli AD04: $9.22',
      prevDelta: {
        spend: 'Оплачено $248.06 + $116.56 баланс',
        leads: '17 піксель + 24 дзвінки GA4',
        cpl: 'Вище цілі через OKCE / AD02',
        sales: 'Повна CRM очікує API',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: '1.96% проти 0.73% раніше'
      }
    },
    '30d': {
      id: '30d',
      label: '04–10.12',
      rangeLabel: '04.12 – 10.12.2026 · Перші 7 днів пілоту Ferroli (до Dražice)',
      daysCount: 7,
      metaLeadsNote: 'Meta: 7 · Піксель сайту: 16 · GA4 дзвінки: 17',
      crmPilotNote: 'Підтверджено 2 оплати з перших 4 звернень Bitrix24 (CR 50%)',
      cplNote: 'Активні 3 відео AS1: $7.83/лід · 10.12 після оптимізації: $6.04',
      prevDelta: {
        spend: 'Тільки пілот Ferroli',
        leads: '7 Meta · 16 піксель',
        cpl: 'AS1 3 відео: $7.83 / 10.12: $6.04',
        sales: 'Підтверджено в пілоті',
        cr: '100% дозвон (4 з 4)',
        ctr: 'LPV 91.4% · CPC $0.20'
      }
    },
    all: {
      id: 'all',
      label: 'Увесь період',
      rangeLabel: '04.12 – 16.12.2026 · Meta Live + GA4 Ferroli + 12 серій',
      daysCount: 13,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 дзвінки Ferroli: 24 · Google CPC: 212 сеансів',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50% CR) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Проти $43.31 та 0.73% CTR у старій кампанії Dražice кабінету',
      prevDelta: {
        spend: 'Активно $56/д · 0 збоїв оплат',
        leads: '17 піксель + 24 дзвінки GA4',
        cpl: 'Ferroli Cold $25.77 · RM1 $0.10 CPC',
        sales: 'Повна CRM очікує API',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: '2.7x вище старого кабінету'
      }
    }
  },

  landings: [
    {
      id: 'ferroli-titano-twin',
      name: 'Ferroli Titano Twin',
      subtitle: 'Плоскі Wi-Fi бойлери 30–100 л · Meta Cold + RM1 + Google CPC (GA4)',
      domain: 'ferroli-twin.com.ua',
      url: 'https://ferroli-twin.com.ua/',
      wave: 'Пілот',
      waveGroup: 'pilot',
      category: 'b2c',
      categoryLabel: 'B2C · Бойлери',
      channels: ['Meta', 'Google'],
      status: 'active',
      statusLabel: 'Активний · Cold + RM1',
      dailyBudgetUsd: 16,
      avgCheckUah: 15500,
      grossMarginPct: 24,
      aiAction: 'Аудит 3 кампаній Google CPC (212 сеансів / 0 лідів) · Спліт AD01',
      aiTone: 'warn',
      dataNote: 'Живий зріз 16.12: Meta Cold $180.43 (7 лідів, 889 кліків, 2.13% CTR) + Ремаркетинг RM1 $5.49 (56 кліків, 5.24% CTR, $0.10 CPC, вже 2 click_phone у GA4!). У GA4 (04–16.12): 1 265 сеансів, 24 дзвінки, з яких 212 сеансів дали 3 кампанії Google CPC (12 form_start, 0 лідів, витрати Google у GA4 = 0 € через відсутність gclid-імпорту).',
      metricsByPeriod: {
        today: {
          impressions: 1633, clicks: 42, lpv: 38, spendUsd: 8.29,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Cold $5.78 (19 кл.) + RM1 $2.51 (23 кл.)',
          crmPrimary: '42 сеанси GA4', crmSub: '34 Meta · 6 Google CPC · 2 Direct',
          revPrimary: 'RM1 5.35% CTR', revSub: 'CPC RM1 $0.11 · 0 форм сьогодні',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4994, clicks: 139, lpv: 127, spendUsd: 23.50,
          leads: 0, pixelLeads: 0, phoneClicks: 3,
          leadSplit: 'Cold $18.01 + RM1 $5.49 (5.24% CTR)',
          crmPrimary: '3 дзвінки GA4', crmSub: '2 з RM1 ($2.75/дзв.) · 16 form_start',
          revPrimary: '228 сеансів GA4', revSub: '165 Meta + 46 Google CPC (14–16.12)',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки GA4: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Повна CRM очікує API',
          revPrimary: 'GA4: 1 265 сеансів', revSub: 'Google CPC: 212 сеансів (0 лідів)',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        '30d': {
          impressions: 27894, clicks: 590, lpv: 539, spendUsd: 115.46,
          leads: 7, pixelLeads: 16, phoneClicks: 17,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки: 17',
          crmPrimary: '2+ (пілот)', crmSub: '2 оплати з перших 4 угод (50%)',
          revPrimary: 'CR 50% (пілот)', revSub: '3 відео AS1: $7.83 · 10.12: $6.04',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        all: {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзвінки GA4: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Повна CRM очікує API',
          revPrimary: 'GA4: 1 265 сеансів', revSub: 'Google CPC: 212 сеансів (0 лідів)',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        }
      },
      dailySeriesNote: 'Фактичні зрізи Meta 04.12–16.12 (сумарно $185.92: Cold $180.43 + RM1 $5.49; 7 Meta-лідів; у Bitrix24 підтверджено 2 оплати за 04–06.12).',
      dailySeries: [
        { date: '04–06.12', spendUsd: 50.00, leads: 3, sales: 2 },
        { date: '07–09.12', spendUsd: 53.38, leads: 2, sales: 0 },
        { date: '10.12', spendUsd: 12.08, leads: 2, sales: 0 },
        { date: '11–13.12', spendUsd: 37.46, leads: 0, sales: 0 },
        { date: '14.12', spendUsd: 9.50, leads: 0, sales: 0 },
        { date: '15.12', spendUsd: 15.21, leads: 0, sales: 0 },
        { date: '16.12', spendUsd: 8.29, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'RM1 Ремаркетинг (AD03 + AD04 · $4/д з 14.12)', channel: 'Meta (RM1 · Live 16.12)', spendUsd: 5.49, frequency: 1.19, ctr: 5.24, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Топ CTR 5.24% · CPC $0.10 · 2 дзв. GA4' },
        { name: 'AD04_Video_Titano50 (50 л · 12 480 грн)', channel: 'Meta (AS1 · 04–14.12)', spendUsd: 18.43, frequency: 1.46, ctr: 2.76, leads: 2, cplUsd: 9.22, status: 'fresh', statusLabel: 'Лідер CPL · CPC $0.14' },
        { name: 'AD03_Video_Svitlo_WiFi (світло / Wi-Fi)', channel: 'Meta (AS1 · 04–14.12)', spendUsd: 21.09, frequency: 1.39, ctr: 2.59, leads: 2, cplUsd: 10.55, status: 'fresh', statusLabel: 'Стабільний · Топ-2' },
        { name: 'AD01_Video_MaloMiscia (ніша / мало місця)', channel: 'Meta (AS1 · 04–14.12)', spendUsd: 42.95, frequency: 1.31, ctr: 2.06, leads: 2, cplUsd: 21.48, status: 'watch', statusLabel: 'Перекіс бюджету · Винести окремо' },
        { name: 'AD02_Video_30sec (огляд 30 с)', channel: 'Meta (AS1 · Пауза 10.12)', spendUsd: 30.53, frequency: 1.36, ctr: 2.34, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено 10.12 · 0 лідів' },
        { name: 'Google CPC #24605407142 (117 сеансів · 61.5% eng.)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: '4 form_start · 0 лідів · 0 дзвінків' },
        { name: 'Google CPC #24625199896 (63 сеанси · 54.0% eng.)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: '5 form_start · 0 лідів · 0 дзвінків' },
        { name: 'Google CPC #24602266259 (21 сеанс · 42.9% eng.)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'watch', statusLabel: '2 form_start · 0 лідів · 0 дзвінків' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Канали й кампанії в Google Analytics 4 (04–16.12 · 1 265 сеансів, live)',
        primaryItems: [
          { label: 'Meta Cold Launch (876 сеансів · 127 form_start · 19 дзв. · 16 форм)', share: 69, count: 876, note: 'Головне джерело заявок і дзвінків на сайті' },
          { label: 'Google CPC — 3 кампанії ID 24605407142 / 24625199896 / 24602266259', share: 17, count: 212, note: '58.0% eng., 45с, 12 form_start, але 0 форм і 0 дзвінків! (gclid не імпортує вартість)' },
          { label: 'Direct / FB Referrals / Organic (123 сеанси · 3 дзв. · 5 форм)', share: 10, count: 123, note: 'Усього в GA4: 1 381 page_view, 12 /success.html, 144 form_start, 24 click_phone' },
          { label: 'Meta Remarketing Titano_Twin_Remarketing (54 сеанси · 2 дзвінки!)', share: 4, count: 54, note: 'Запущено 14.12 ($5.49) — вже 2 кліки по телефону ($2.75/клік) при 5.24% CTR' }
        ],
        secondaryTitle: 'Реальний лог форм сайту (з 08.12 · анонімізовано, 4 заявки)',
        secondaryItems: [
          { label: 'Ferroli Titano Twin 100 л (16 952 грн) — пряме замовлення', share: 25, count: 1, note: '09.12 · Нова Пошта (накладений платіж)' },
          { label: 'Ferroli Titano Twin 50 л (12 480 грн) — квіз (1–2 особи)', share: 25, count: 1, note: '09.12 · Вертикальний монтаж, 230 В' },
          { label: 'Зворотний дзвінок із ролика AD04_Video_Titano50', share: 25, count: 1, note: '10.12 · Атрибуція Meta AS1' },
          { label: 'Ferroli Titano Twin 80 л (15 496 грн) — квіз (AD01)', share: 25, count: 1, note: '10.12 · Viber, 2–3 особи · 11–16.12 нових форм у логу 0' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км · $12/д Cold)', sharePct: 73, spendUsd: 113.00, leads: 6, cplUsd: 18.83, ctrPct: 2.34, crPct: 50.0, highlight: true },
        { label: 'RM1 · Ремаркетинг Site Visitors 30d ($4/д з 14.12 · Live 16.12)', sharePct: 3, spendUsd: 5.49, leads: 0, cplUsd: 0, ctrPct: 5.24, crPct: 0, highlight: true },
        { label: 'AS2 · Інші регіони України (вимкнено 10.12)', sharePct: 24, spendUsd: 41.91, leads: 1, cplUsd: 41.91, ctrPct: 1.78, crPct: 0, highlight: false }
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
      statusLabel: 'Потребує правки AD02',
      dailyBudgetUsd: 20,
      avgCheckUah: 27020,
      grossMarginPct: 25,
      aiAction: 'Вимкнути AD02 в AS1 · Окремий бюджет на AD01 + AD03 (CTR 3.14%)',
      aiTone: 'warn',
      dataNote: 'Живий зріз Meta 16.12: $87.91, 15 999 показів, 306 кліків (1.91% CTR), 272 LPV (88.9%), 1 замовлення (12.12: 27 020 ₴). AD02 (1:45) зʼїв 75.5% бюджету ($66.40) і отримав у Meta оцінку «Нижче середнього» в AS1 ($38.85 / 0 лідів), тоді як короткий AD03 дає 3.14% CTR і $0.13 CPC! Google Ads V3 (200 грн/д) готовий на паузі.',
      metricsByPeriod: {
        today: {
          impressions: 2272, clicks: 36, lpv: 31, spendUsd: 11.23,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Сьогодні 16.12: 0 форм · CTR 1.58%',
          crmPrimary: '0 за 16.12', crmSub: 'AD02 тягне бюджет у AS1',
          revPrimary: 'LPV 31 (86%)', revSub: 'CPC $0.31 · Потрібен спліт',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4641, clicks: 80, lpv: 69, spendUsd: 24.19,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '15.12 ($12.96) + 16.12 ($11.23) · 0 форм',
          crmPrimary: '0 за 15–16.12', crmSub: '4 дні без нових форм після 12.12',
          revPrimary: 'LPV 69 (86%)', revSub: 'AD02 AS1: оцінка нижче середнього',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15999, clicks: 306, lpv: 272, spendUsd: 87.91,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Лог 12.12 (OKHE 80 л)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · 13–16.12 нових 0',
          revPrimary: '27 020 ₴', revSub: 'Google V3 (200 грн/д) на паузі',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        },
        '30d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Ще не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        all: {
          impressions: 15999, clicks: 306, lpv: 272, spendUsd: 87.91,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Лог 12.12 (OKHE 80 л)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · 13–16.12 нових 0',
          revPrimary: '27 020 ₴', revSub: 'Google V3 (200 грн/д) на паузі',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        }
      },
      dailySeriesNote: 'Жива динаміка Meta 11.12–16.12 ($87.91 витрат, 306 кліків, 1 пряме замовлення OKHE ONE/E 80 — 27 020 ₴).',
      dailySeries: [
        { date: '11–12.12', spendUsd: 22.07, leads: 1, sales: 0 },
        { date: '13–14.12', spendUsd: 41.65, leads: 0, sales: 0 },
        { date: '15.12', spendUsd: 12.96, leads: 0, sales: 0 },
        { date: '16.12', spendUsd: 11.23, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'AD03 | Models & Prices 50-100L (23s)', channel: 'Meta (AS1+AS2 · Live 16.12)', spendUsd: 6.27, frequency: 1.45, ctr: 3.14, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Топ CTR 3.14% · CPC $0.13 · Дати бюджет' },
        { name: 'AD01 | Compact 33.5cm & Niche (23s)', channel: 'Meta (AS1+AS2 · Live 16.12)', spendUsd: 15.24, frequency: 1.31, ctr: 2.06, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'CPC $0.26 · Винести в окрему групу' },
        { name: 'AD02 | Full Review 105s (AS2 Регіони)', channel: 'Meta (AS2 · Live 16.12)', spendUsd: 27.55, frequency: 1.33, ctr: 1.71, leads: 1, cplUsd: 27.55, status: 'watch', statusLabel: '1 замовлення (12.12) · Контроль' },
        { name: 'AD02 | Full Review 105s (AS1 TOP-4)', channel: 'Meta (AS1 · Live 16.12)', spendUsd: 38.85, frequency: 1.34, ctr: 1.73, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Нижче середнього (Meta) · Вимкнути' },
        { name: 'Google Ads V3 (2 кампанії, 66 ключів, 200 грн/д)', channel: 'Google Ads (715-232-7344)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Готово в Paused · Чекає команди' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Фактичні заявки та розподіл бюджету Meta (11–16.12 · live)',
        primaryItems: [
          { label: 'Частка бюджету, яку зʼїв довгий AD02 (1:45 — $66.40 з $87.91)', share: 76, count: 66, note: 'В AS1 (TOP-4) спалив $38.85 без лідів і отримав «Нижче середнього» в Meta' },
          { label: 'Частка бюджету на короткому AD01 23с ($15.24 · CTR 2.06%)', share: 17, count: 15, note: '58 кліків (49 LPV), стабільна ціна кліку $0.26' },
          { label: 'Частка бюджету на AD03 23с ($6.27 · CTR 3.14% · CPC $0.13!)', share: 7, count: 6, note: 'Найкращий CTR і найдешевший клік у кампанії — майже не отримує показів' }
        ],
        secondaryTitle: 'Телеметрія Pixel 1827550055192482 (16.12) і статус Google Ads',
        secondaryItems: [
          { label: 'PageView (CAPI + Browser Pixel · Match Quality 6.1/10)', share: 100, count: 762, note: 'Активно · Залишилось додати drazice-one.com.ua в allowlist Events Manager' },
          { label: 'Пряме замовлення Dražice OKHE ONE/E 80 (27 020 грн · 12.12)', share: 100, count: 1, note: 'Збіг 1-в-1 між сервером, Make → Bitrix24 та Meta Pixel (13–16.12: 0 форм)' },
          { label: 'Google Ads V3 (прогноз: 319 кліків/міс, ~5 353 грн з ПДВ)', share: 100, count: 66, note: 'Пакет готовий на паузі + 9 мінус-слів для DZD Search Models TEST' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (Київ, Львів, Дніпро, Одеса +25 км · $12/д)', sharePct: 60, spendUsd: 52.20, leads: 0, cplUsd: 0, ctrPct: 1.96, crPct: 0, highlight: true },
        { label: 'AS2 · Інші регіони України ($8/д)', sharePct: 40, spendUsd: 35.48, leads: 1, cplUsd: 35.48, ctrPct: 1.87, crPct: 0, highlight: false }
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
      statusLabel: 'Стоп-контроль · $91.99 / 0',
      dailyBudgetUsd: 20,
      avgCheckUah: 20440,
      grossMarginPct: 24,
      aiAction: 'Критично: $91.99 і 0 лідів (16.12: $19.44, CTR 1.07%) · Перевірити AD02v2 / пауза',
      aiTone: 'warn',
      dataNote: 'Живий зріз Meta 16.12: витрачено вже $91.99 (15.12: $15.55, 16.12: $19.44!), 15 762 покази, 209 кліків (1.33% CTR, 16.12 впав до 1.07%, CPC $0.54), 174 LPV, 0 реальних форм. Незважаючи на заміну AD02 (81с) → AD02v2 (33с/35с), заявок немає — потрібен терміновий розбір офера або пауза.',
      metricsByPeriod: {
        today: {
          impressions: 3354, clicks: 36, lpv: 33, spendUsd: 19.44,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '16.12: 0 форм · CTR 1.07% · CPC $0.54',
          crmPrimary: '0 за 16.12', crmSub: 'Найвища витрата дня ($19.44)',
          revPrimary: 'CPC $0.54', revSub: 'LPV 33 ($0.59/LPV) · Сигнал стоп',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 5796, clicks: 71, lpv: 61, spendUsd: 34.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '15.12 ($15.55) + 16.12 ($19.44) · 0 форм',
          crmPrimary: '0 за 15–16.12', crmSub: 'Після заміни на AD02v2 лідів 0',
          revPrimary: 'CTR 1.22%', revSub: 'LPV 61 ($0.57/LPV) · Перегляд',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15762, clicks: 209, lpv: 174, spendUsd: 91.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 реальних форм (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02v2 запущено 15–16.12',
          revPrimary: 'CPC $0.44', revSub: 'LPV 174 (83.3%) · Критичний аудит',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '30d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Ще не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        all: {
          impressions: 15762, clicks: 209, lpv: 174, spendUsd: 91.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · 0 реальних форм (11–16.12)',
          crmPrimary: '0 заявок', crmSub: 'AD02v2 запущено 15–16.12',
          revPrimary: 'CPC $0.44', revSub: 'LPV 174 (83.3%) · Критичний аудит',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        }
      },
      dailySeriesNote: 'Жива динаміка Meta 11.12–16.12 ($91.99 витрат, 209 кліків, 0 лідів — 16.12 CTR просів до 1.07% за CPC $0.54).',
      dailySeries: [
        { date: '11–12.12', spendUsd: 16.64, leads: 0, sales: 0 },
        { date: '13–14.12', spendUsd: 40.36, leads: 0, sales: 0 },
        { date: '15.12', spendUsd: 15.55, leads: 0, sales: 0 },
        { date: '16.12', spendUsd: 19.44, leads: 0, sales: 0 }
      ],
      creatives: [
        { name: 'AD01 | Dry Ceramic TEN & 42mm Termos (21s)', channel: 'Meta (AS1+AS2 · 11–14.12)', spendUsd: 9.14, frequency: 1.19, ctr: 2.09, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Найкращий CTR · AS2 CPC $0.16' },
        { name: 'AD03 | Models & Prices 50-200L (21s)', channel: 'Meta (AS1+AS2 · 11–14.12)', spendUsd: 7.09, frequency: 1.21, ctr: 2.01, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'CTR 2.01% · Мало показів' },
        { name: 'AD02 | Full Review & Quiz 45s (81s)', channel: 'Meta (Пауза 15–16.12)', spendUsd: 28.70, frequency: 1.15, ctr: 1.16, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено · 64% витрат (11–14.12)' },
        { name: 'AD02v2 | Live Review Short (33s/35s)', channel: 'Meta (AS1+AS2 · 15–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'watch', statusLabel: '15–16.12: $34.99 разом · 0 лідів' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Динаміка витрат і діагностика OKCE (11–16.12 · live)',
        primaryItems: [
          { label: 'Сумарна витрата без жодної форми ($91.99 · 209 кліків · 174 LPV)', share: 100, count: 92, note: '15.12 витрачено $15.55 (CTR 1.43%), 16.12 — $19.44 (CTR впав до 1.07%, CPC $0.54)' },
          { label: 'Дохідність переходу (LPV 174 з 209 Link Clicks)', share: 83, count: 174, note: 'Вартість LPV $0.53 (найдорожчий трафік із 3 B2C-лендінгів)' }
        ],
        secondaryTitle: 'Технічний стан і дії по OKCE',
        secondaryItems: [
          { label: 'Pixel 1877587226793021 — підтвердити dzd-okce.com.ua в allowlist', share: 100, count: 1, note: 'PageView активний; 0 реальних Lead-подій після запуску 11.12' },
          { label: 'Рекомендація: стоп або перезбірка офера + перевірка дзвінків Bitrix24', share: 100, count: 0, note: 'Окремий Google Ads під OKCE не запускався' }
        ]
      },
      regionalSplit: [
        { label: 'AS1 · TOP-4 міста (11–14.12 зріз · $12/д)', sharePct: 61, spendUsd: 27.40, leads: 0, cplUsd: 0, ctrPct: 1.52, crPct: 0, highlight: true },
        { label: 'AS2 · Інші регіони України (11–14.12 зріз · $8/д)', sharePct: 39, spendUsd: 17.53, leads: 0, cplUsd: 0, ctrPct: 1.47, crPct: 0, highlight: false }
      ]
    },

    {
      id: 'bogemia-b2b',
      name: 'B2B Партнерство Bogemia',
      subtitle: 'Фахівці з монтажу, проєктанти, дилери · Превʼю live (без Google Ads)',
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
      aiAction: 'Узгодити з Тетяною · Домен + Make + TikTok/Meta B2B Pixels',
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
      dataNote: 'Перша серія твердопаливного конвеєра Хвилі №1. Попит уже підтверджено в Google Ads 715-232-7344: «Бренд Atmos CPA 800» дав 10 конверсій по 583 ₴ при CTR 9.00% (найкращий CPA у всьому пошуку).',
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
      dataNote: 'Слот #2 Хвилі №1. Попит у Google Ads підтверджений: SH | DZD | Непрямий нагрів дав 2 конв. по 1 020 ₴ (цінність 37 415 ₴), а Search Непрямий нагрів — 2 конв. по 2 250 ₴.',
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
    today: { crmStatusLabel: '16.12 Live · Очікує Bitrix24 API', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '7d':  { crmStatusLabel: '15–16.12 · 3 дзв. GA4 (2 з RM1)', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '14d': { crmStatusLabel: 'Пілот підтверджено · Очікує API', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '30d': { crmStatusLabel: 'Пілот: 100% дозвон (4/4) · CR 50%', avgReactionMinutes: null, slaTargetMinutes: 15 },
    all:   { crmStatusLabel: 'Пілот підтверджено · Очікує API', avgReactionMinutes: null, slaTargetMinutes: 15 }
  },

  diagnosticsAudit: [
    {
      reason: 'Google Пошук на Ferroli (212 сеансів, 0 лідів) працює з іншого Google Ads акаунта',
      badge: '212 сеансів · 0 конв.',
      pct: 100,
      action: 'У Bogemia Новий (715-232-7344) кампанії Titano Twin на паузі (0 ₴), а ID 24605407142 / 24625199896 / 24602266259 там відсутні — запросити в Максима звіт витрат/запитів та привʼязати акаунт до GA4.'
    },
    {
      reason: 'Dražice OKCE: $91.99 і 0 лідів (16.12 витрачено $19.44 за CTR 1.07% і CPC $0.54)',
      badge: '$91.99 · 0 заявок',
      pct: 92,
      action: 'Навіть після заміни AD02 → AD02v2 заявок немає, а клік здорожчав. Звірити вхідні дзвінки в Bitrix24 та погодити з власником паузу або перезбірку офера.'
    },
    {
      reason: 'Dražice OKHE ONE/E: AD02 (1:45) зʼїв 75.5% бюджету ($66.40) і має оцінку «Нижче середнього» в AS1',
      badge: '$38.85 AS1 · 0 лідів',
      pct: 84,
      action: 'Вимкнути AD02 у групі TOP-4 (AS1) і дати окремі бюджети коротким відео AD03 (3.14% CTR, $0.13 CPC) та AD01 (2.06% CTR).'
    },
    {
      reason: 'Google Ads 715-232-7344: низька передоплата + битий URL OKHE 100 + домени Pixel allowlist',
      badge: '3 техзадачі',
      pct: 64,
      action: 'Поповнити баланс Google Ads, виправити URL www.bogemia.ua/drazice/okhe-100 у DZD Search Models TEST та підтвердити drazice-one.com.ua і dzd-okce.com.ua в allowlist Meta Pixel.'
    },
    {
      reason: 'Повні продажі, дзвінки та причини відмов Bitrix24 (з 08.12) очікують Live API',
      badge: 'Очікує adm.tools',
      pct: 42,
      action: 'Після деплою api/metrics.php на adm.tools блок автоматично покаже реальні угоди, ROAS і причини відмов Bitrix24 без ручного зведення.'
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
        title: 'Ремаркетинг Ferroli RM1 дав 5.24% CTR, $0.10 CPC і вже 2 дзвінки в GA4',
        metric: '$5.49 · $2.75 / дзвінок',
        detail: 'За 2 доби (15–16.12) ремаркетинг привів 56 кліків (54 сеанси в GA4) і 2 кліки по телефону при бюджеті $4/день — найефективніша звʼязка Meta.'
      },
      {
        title: 'Google Ads підтвердив високий попит на Atmos (583 ₴/конв.) та SH Dražice Електро (443 ₴)',
        metric: '12 конверсій · Топ CPA',
        detail: 'У 715-232-7344 «Бренд Atmos CPA 800» дав 10 конв. по 583 ₴ (CTR 9%), а Shopping Dražice Електро — 2 конв. по 443 ₴ (цінність 17 010 ₴). Це сильний аргумент для старту лендінгу Atmos у Хвилі №1.'
      },
      {
        title: 'Спліт бюджету на короткий AD03 у Dražice OKHE ONE/E (3.14% CTR, $0.13 CPC) + запуск B2B',
        metric: 'Вдвічі дешевший клік',
        detail: 'Вимкнення довгого AD02 (1:45) в AS1 перенаправить покази на AD01/AD03; паралельно готове превʼю B2B (TikTok + Meta) та пакет Google Ads OKHE V3.'
      }
    ],
    attentionSignals: [
      {
        title: 'Google Пошук на Ferroli (212 сеансів / 0 лідів) крутиться поза акаунтом 715-232-7344',
        metric: '3 кампанії · 0 € в GA4',
        detail: 'ID 24605407142, 24625199896 та 24602266259 не знайдені в Bogemia Новий (обидві Titano Twin на паузі). Потрібен аудит цих 3 кампаній у Максима.'
      },
      {
        title: 'Dražice OKCE: $91.99 витрат і 0 лідів (16.12 CTR 1.07%, CPC $0.54)',
        metric: '15–16.12: $34.99 / 0',
        detail: 'Найвища денна витрата 16.12 ($19.44) без жодної форми навіть після заміни AD02 на AD02v2 — потрібно узгодити паузу або перезбірку офера.'
      },
      {
        title: 'Google Ads 715-232-7344: низька передоплата + битий URL OKHE 100 + allowlist Pixel',
        metric: 'Терміново перевірити',
        detail: 'Поповнити передоплату Google Ads, полагодити посилання www.bogemia.ua/drazice/okhe-100 у DZD Search Models TEST та підтвердити 2 домени в Meta Pixel.'
      }
    ]
  },

  bogemiaUaSync: [
    {
      name: 'Ferroli Titano Twin (Meta Cold + RM1 + GA4 566010424 + Google CPC)',
      url: 'ferroli-twin.com.ua',
      stage: 'У бойовій рекламі з 04.12',
      progress: 100,
      statusLabel: 'Live · GA4 + Meta + RM1',
      note: 'GA4 показує 1 265 сеансів, 24 дзвінки і 3 кампанії Google CPC; потрібно увімкнути gclid-імпорт витрат у 715-232-7344 та перевірити запити Максима.'
    },
    {
      name: 'Dražice OKHE ONE/E (Meta 11.12 + Google Ads V3 на паузі)',
      url: 'drazice-one.com.ua',
      stage: 'Очікує спліт AD01/AD03',
      progress: 95,
      statusLabel: 'Live · allowlist Pixel',
      note: 'Pixel 1827550055192482: 762 PageView, 1 Lead (27 020 ₴). Готовий план вимкнення AD02 в AS1 та пакет Google Ads V3 (200 грн/д).'
    },
    {
      name: 'Dražice OKCE 50–200 (Meta 11.12 · стоп-контроль $91.99)',
      url: 'dzd-okce.com.ua',
      stage: 'Критичний аудит після AD02v2',
      progress: 90,
      statusLabel: 'Live · 0 лідів / пауза?',
      note: 'AD02v2 запущено 15–16.12, але CTR 16.12 просів до 1.07%. Потрібно підтвердити домен в allowlist і вирішити перезбірку або паузу.'
    },
    {
      name: 'B2B Партнерство (фахівці з монтажу, проєктанти, дилери)',
      url: 'bogemia-b2b-preview → partners.bogemia.ua',
      stage: 'Превʼю готове · Очікує деплою',
      progress: 85,
      statusLabel: 'На узгодженні Тетяни',
      note: 'Готовий адаптивний лендінг із 4 ролями та анкетою key_argument (без Google Ads). Чекає домен, Make-вебхук та B2B-пікселі Meta + TikTok.'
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
