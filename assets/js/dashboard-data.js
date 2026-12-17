/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Unified Client-Ready Live Telemetry Dataset (16.12.2026)
 *
 * VERIFIED LIVE DATA SOURCES (16.12.2026):
 * - Meta Ads Manager (B2C Бойлери): live audit 16.12.2026 across all 4 active campaigns
 * - Google Ads Landings Account 692-468-7094 (MCC 515-570-7962): active Search for
 *   Ferroli / Dražice ONE / Dražice OKCE (brand daytime 07:00–22:00 after 16.12 optimization;
 *   sessions verified in Ferroli GA4, cost pull + GA4 link in progress)
 * - Google Ads Main Account 715-232-7344 (Bogemia Новий, bogemia.ua): live audit 04–16.12.2026
 *   with +20% Ukrainian VAT toggle
 * - Google Analytics 4 (Ferroli titano twin, 566010424) & adm.tools leads_log/leads.jsonl:
 *   verified live 16.12.2026
 * - Bitrix24 CRM: early Ferroli pilot confirmed (2 paid sales / 4 inquiries = 50% CR);
 *   full live deals & loss reasons await adm.tools server connector with server-side auth.
 *
 * SECURITY NOTICE:
 * Strictly anonymized aggregated telemetry for GitHub Pages preview.
 * ZERO client PII, ZERO card numbers, ZERO personal emails, ZERO tokens/webhooks.
 */

window.BOGEMIA_DASHBOARD_DATA = {
  meta: {
    version: '2026.12.16-v5-ga4-unified',
    mode: 'snapshot',
    crmLiveConnected: false,
    exchangeRateUahPerUsd: 41.60,
    googleVatRate: 0.20,
    targetCplUsd: 8.50,
    burnoutFrequencyThreshold: 2.80,
    watchFrequencyThreshold: 2.30,
    pipelineTargetSlots: 30,
    activeDailyBudgetUsd: 56,
    lastSyncLabel: '16.12.2026 · Meta + Google + GA4 (421296013)',
    snapshotBanner: 'Єдиний звіт власника на 16.12.2026: живі дані Meta Ads (B2C Бойлери), Google Ads (715-232-7344 з +20% ПДВ + акаунт лендінгів 692-468-7094), єдиний GA4 Bogemia (421296013 на всіх 3 сайтах, звʼязаний із 692-468-7094) та логи leads.jsonl. Повні витрати 692-468-7094 підтягнуться одразу після прийняття запрошення в Google Ads (звіт GA4 із витратами — з 17.12).',
    liveEndpointDefault: 'https://dashboard-api.bogemia.ua/api/metrics.php'
  },

  periods: {
    today: {
      id: 'today',
      label: '16.12',
      rangeLabel: '16.12.2026 · Сьогодні (Meta Live + GA4 Ferroli)',
      daysCount: 1,
      gadsNote: 'GA4 (692-468-7094): 6 сеансів за 16.12 · Зріз 715-232-7344: за 04–16.12',
      ga4FerroliGoogleSessions: 6,
      ga4FerroliTotalSessions: 42,
      ga4FerroliFormStarts: 0,
      serverLogForms: 0,
      metaLeadsNote: 'Meta: 0 · GA4 Ferroli: 42 сеанси (34 Meta · 6 Google)',
      crmPilotNote: 'За 16.12 у логах 0 форм · Білінг Meta: $116.56 до $150',
      cplNote: 'Ремаркетинг Ferroli RM1: CTR 5.35%, CPC $0.11 ($2.51)',
      prevDelta: {
        spend: '4 кампанії Meta ($56/д)',
        leads: '42 сеанси GA4 Ferroli',
        cpl: '0 лідів за сьогодні',
        sales: 'Логи leads.jsonl: 0',
        cr: 'Звірити дзвінки в CRM',
        ctr: 'RM1 5.35% · LPV 89.5%'
      }
    },
    '7d': {
      id: '7d',
      label: '15–16.12',
      rangeLabel: '15.12 – 16.12.2026 · Останні 2 доби (вкл. RM1)',
      daysCount: 2,
      gadsNote: 'GA4 (692-468-7094): 46 сеансів за 14–16.12 · Зріз 715-232-7344: за 04–16.12',
      ga4FerroliGoogleSessions: 46,
      ga4FerroliTotalSessions: 228,
      ga4FerroliFormStarts: 16,
      serverLogForms: 0,
      metaLeadsNote: 'Meta: 0 · GA4 Ferroli (14–16.12): 228 сеансів, 3 дзв.',
      crmPilotNote: 'RM1 Ferroli ($5.49) дав 2 кліки на телефон у GA4 ($2.75/клік)',
      cplNote: 'Вимкнути OKHE AD02 у AS1 · Аудит OKCE ($91.99 / 0)',
      prevDelta: {
        spend: '$43.72 (15.12) + $38.96 (16.12)',
        leads: 'RM1 дав 2 click_phone',
        cpl: 'Оптимізація OKHE / OKCE',
        sales: 'Логи leads.jsonl: 0',
        cr: '3 дзвінки GA4 (14–16.12)',
        ctr: 'RM1 5.24% · LPV 88.6%'
      }
    },
    '14d': {
      id: '14d',
      label: '04–16.12',
      rangeLabel: '04.12 – 16.12.2026 · Повний зріз Meta + Google + GA4',
      daysCount: 13,
      gadsNote: 'GA4 (692-468-7094): 212 сеансів · Живий зріз 715-232-7344: 04–16.12',
      ga4FerroliGoogleSessions: 212,
      ga4FerroliTotalSessions: 1265,
      ga4FerroliFormStarts: 144,
      serverLogForms: 5,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 дзв.: 24 · Логи: 5',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50%) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Вкл. OKCE ($91.99 / 0) і OKHE AD02 · Ferroli AD04: $9.22',
      prevDelta: {
        spend: 'Оплачено $248.06 + $116.56 баланс',
        leads: '17 піксель + 24 дзв. GA4',
        cpl: 'Вище цілі через OKCE / AD02',
        sales: 'Логи: 5 форм · CRM пілот 2+',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: '1.96% проти 0.73% раніше'
      }
    },
    '30d': {
      id: '30d',
      label: '04–10.12',
      rangeLabel: '04.12 – 10.12.2026 · Перші 7 днів пілоту Ferroli',
      daysCount: 7,
      gadsNote: 'GA4 (692-468-7094): ~81 сеанс · Зріз 715-232-7344: за 04–16.12',
      ga4FerroliGoogleSessions: 81,
      ga4FerroliTotalSessions: 752,
      ga4FerroliFormStarts: 99,
      serverLogForms: 4,
      metaLeadsNote: 'Meta: 7 · Піксель: 16 · GA4 дзв.: 17 · Логи: 4',
      crmPilotNote: 'Підтверджено 2 оплати з перших 4 звернень Bitrix24 (CR 50%)',
      cplNote: 'Активні 3 відео AS1: $7.83/лід · 10.12: $6.04',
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
      rangeLabel: '04.12 – 16.12.2026 · Увесь період запуску (12 серій)',
      daysCount: 13,
      gadsNote: 'GA4 (692-468-7094): 212 сеансів · Живий зріз 715-232-7344: 04–16.12',
      ga4FerroliGoogleSessions: 212,
      ga4FerroliTotalSessions: 1265,
      ga4FerroliFormStarts: 144,
      serverLogForms: 5,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 дзв.: 24 · Логи: 5',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50%) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Проти $43.31 та 0.73% CTR у старій кампанії Dražice',
      prevDelta: {
        spend: 'Активно $56/д · 0 збоїв оплат',
        leads: '17 піксель + 24 дзв. GA4',
        cpl: 'Ferroli Cold $25.77 · RM1 $0.10',
        sales: 'Логи: 5 форм · CRM пілот 2+',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: '2.7x вище старого кабінету'
      }
    }
  },

  googleAdsAccount: {
    landingsAccountId: '692-468-7094',
    landingsMccId: '515-570-7962',
    mainAccountName: 'Bogemia Новий',
    mainAccountId: '715-232-7344',
    dateRange: '04.12 – 16.12.2026 (13 днів)',
    autoTagging: '692-468-7094 звʼязано з GA4 421296013 (16.12) · 715-232-7344: Так',
    totals: {
      costUahNet: 41773.63,
      impressions: 310273,
      clicks: 13241,
      ctrPct: 4.27,
      conversions: 34,
      costPerConvUahNet: 1228.00,
      convValueUah: 108129.00,
      draziceCostUahNet: 19927.64,
      draziceConv: 15
    },
    alerts: [
      'Акаунт нових лендінгів «Богемія — Бойлери» (692-468-7094, MCC 515-570-7962): 16.12 звʼязано з усіма 3 новими ресурсами GA4 Bogemia (421296013: Ferroli G-W3G9KWB7P2, Dražice ONE G-SJ2R46BE20, OKCE G-G8T2KYBTMT), у GA4 повні дані витрат підуть із 17.12. Для миттєвого зняття історії витрат 692-468-7094 залишилось прийняти інвайт «Тільки читання» на пошті.',
      'Основний акаунт 715-232-7344 (bogemia.ua): низький залишок передоплати (ризик зупинки пошуку й Shopping) + відхилене оголошення в DZD Search Models TEST 11.2026 (група OKHE 100 — битий URL на bogemia.ua).'
    ],
    campaigns: [
      {
        id: 'gads-692-landings',
        name: 'Акаунт 692-468-7094 (MCC 515-570-7962) · Нові лендінги',
        type: 'Пошук · Ferroli + Dražice ONE + OKCE · GA4 421296013 звʼязано',
        group: 'landings',
        accountTag: '692-468-7094',
        isLandingsAccount: true,
        status: 'active',
        statusLabel: 'Активний · Бренд 07–22',
        budgetUahNet: 0,
        costUahNet: 0,
        impressions: 0,
        clicks: 0,
        ctrPct: 0,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        verdict: 'GA4 421296013 звʼязано 16.12 · Прийняти інвайт 692 для витрат',
        tone: 'positive'
      },
      {
        name: 'DZD Search Models TEST 11.2026',
        type: 'Пошук · bogemia.ua (715-232-7344)',
        group: 'drazice',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна',
        budgetUahNet: 1600,
        costUahNet: 8959.98,
        impressions: 3270,
        clicks: 362,
        ctrPct: 11.07,
        conversions: 6,
        cpaUahNet: 1493.33,
        convValueUah: 53692,
        verdict: 'Виправити URL OKHE 100 · Додати 9 мінус-слів',
        tone: 'warn'
      },
      {
        name: 'Бренд Atmos CPA 800',
        type: 'Пошук · bogemia.ua (715-232-7344)',
        group: 'boilers',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна · Лідер',
        budgetUahNet: 1200,
        costUahNet: 5828.91,
        impressions: 2222,
        clicks: 200,
        ctrPct: 9.00,
        conversions: 10,
        cpaUahNet: 582.89,
        convValueUah: 0,
        verdict: 'Топ CPA · Прямий попит під atmos-dc.bogemia.ua',
        tone: 'positive'
      },
      {
        name: 'DG | Ремаркетинг | Переглянули товар',
        type: 'Demand Gen · bogemia.ua (715-232-7344)',
        group: 'boilers',
        accountTag: '715-232-7344',
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUahNet: 400,
        costUahNet: 5015.12,
        impressions: 54698,
        clicks: 3583,
        ctrPct: 6.55,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        verdict: 'Вчасно зупинено: 0 конверсій',
        tone: 'warn'
      },
      {
        name: 'SH | 0 | Фільтр загальних запитів',
        type: 'Shopping · bogemia.ua (715-232-7344)',
        group: 'boilers',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна',
        budgetUahNet: 1200,
        costUahNet: 4973.20,
        impressions: 112192,
        clicks: 2107,
        ctrPct: 1.88,
        conversions: 7,
        cpaUahNet: 710.46,
        convValueUah: 0,
        verdict: 'Стабільний CPA · Недорогий клік',
        tone: 'positive'
      },
      {
        name: 'b2c youtube DZD CPA 800',
        type: 'Demand Gen · Dražice (715-232-7344)',
        group: 'drazice',
        accountTag: '715-232-7344',
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUahNet: 1000,
        costUahNet: 4887.87,
        impressions: 95734,
        clicks: 5375,
        ctrPct: 5.61,
        conversions: 4,
        cpaUahNet: 1222.28,
        convValueUah: 0,
        verdict: '4 конверсії (призупинено)',
        tone: 'neutral'
      },
      {
        name: 'Search | Бойлери непрямого нагріву | Тест 12.2026',
        type: 'Пошук · bogemia.ua (715-232-7344)',
        group: 'boilers',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна',
        budgetUahNet: 700,
        costUahNet: 4500.25,
        impressions: 3921,
        clicks: 242,
        ctrPct: 6.17,
        conversions: 2,
        cpaUahNet: 2250.13,
        convValueUah: 0,
        verdict: 'Дорогий CPA · Під drazice-ntr.bogemia.ua',
        tone: 'warn'
      },
      {
        name: 'Ремаркетинг P-max Dražice',
        type: 'Performance Max · Dražice (715-232-7344)',
        group: 'drazice',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна',
        budgetUahNet: 2000,
        costUahNet: 2383.23,
        impressions: 10651,
        clicks: 684,
        ctrPct: 6.42,
        conversions: 1,
        cpaUahNet: 2383.23,
        convValueUah: 0,
        verdict: 'Високий CPA · Перевірити аудиторії',
        tone: 'warn'
      },
      {
        name: 'SH | DZD | Непрямий нагрів',
        type: 'Shopping · Dražice (715-232-7344)',
        group: 'drazice',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна · 90% викл.',
        budgetUahNet: 300,
        costUahNet: 2040.98,
        impressions: 10250,
        clicks: 222,
        ctrPct: 2.17,
        conversions: 2,
        cpaUahNet: 1020.49,
        convValueUah: 37415,
        verdict: 'Цінність 37 415 ₴ · 90% товарів викл.',
        tone: 'positive'
      },
      {
        name: 'SH | DZD | Електро',
        type: 'Shopping · Dražice (715-232-7344)',
        group: 'drazice',
        accountTag: '715-232-7344',
        status: 'active',
        statusLabel: 'Активна · Топ DZD',
        budgetUahNet: 300,
        costUahNet: 886.68,
        impressions: 4542,
        clicks: 133,
        ctrPct: 2.93,
        conversions: 2,
        cpaUahNet: 443.34,
        convValueUah: 17010,
        verdict: 'Найкращий CPA по Dražice · Масштабувати',
        tone: 'positive'
      },
      {
        name: 'Titano Twin — Пошук (2 кампанії · старий акаунт)',
        type: 'Пошук · ferroli-twin.com.ua (715-232-7344)',
        group: 'landings',
        accountTag: '715-232-7344',
        status: 'paused',
        statusLabel: 'На паузі (0 ₴)',
        budgetUahNet: 850,
        costUahNet: 0,
        impressions: 0,
        clicks: 0,
        ctrPct: 0,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        verdict: 'Не активні в 715-232-7344 · Трафік веде 692-468-7094',
        tone: 'neutral'
      }
    ]
  },

  landings: [
    {
      id: 'ferroli-titano-twin',
      name: 'Ferroli Titano Twin',
      subtitle: 'Плоскі Wi-Fi бойлери 30–100 л · Meta Cold + RM1 + Google 692-468-7094',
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
      aiAction: 'Спліт AD01 у Meta · Прийняти інвайт 692 (GA4 570650370 live)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: Cold $180.43 (7 лідів) + RM1 $5.49 (5.24% CTR, $0.10 CPC, 2 дзвінки GA4). Новий GA4 Bogemia (570650370 / G-W3G9KWB7P2) вже встановлено, Realtime працює і звʼязано з Google Ads 692-468-7094 (історія 04–16.12 — зі старого GA4 566010424).',
      metricsByPeriod: {
        today: {
          impressions: 1633, clicks: 42, lpv: 38, spendUsd: 8.29,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Cold $5.78 + RM1 $2.51 (5.35%)',
          crmPrimary: '42 сеанси GA4', crmSub: '34 Meta · 6 Google · 0 лог',
          revPrimary: 'RM1 $0.11 CPC', revSub: '692-468-7094: бренд 07–22',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4994, clicks: 139, lpv: 127, spendUsd: 23.50,
          leads: 0, pixelLeads: 0, phoneClicks: 3,
          leadSplit: 'Cold $18.01 + RM1 $5.49 (5.24%)',
          crmPrimary: '3 дзвінки GA4', crmSub: '2 з RM1 ($2.75/дзв.)',
          revPrimary: '228 сеансів GA4', revSub: '46 Google CPC (14–16.12)',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Лог: 4 форми',
          revPrimary: 'GA4: 1 265', revSub: 'Google 692: 212 сеансів',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        '30d': {
          impressions: 27894, clicks: 590, lpv: 539, spendUsd: 115.46,
          leads: 7, pixelLeads: 16, phoneClicks: 17,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 17',
          crmPrimary: '2+ (пілот)', crmSub: '2 оплати з 4 угод (50%)',
          revPrimary: 'CR 50% (пілот)', revSub: '3 відео AS1: $7.83',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        all: {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Лог: 4 форми',
          revPrimary: 'GA4: 1 265', revSub: 'Google 692: 212 сеансів',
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
        { name: 'Google CPC #24605407142 (117 сеансів · 692-468-7094)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'watch', statusLabel: '16.12: лишили бренд 07:00–22:00' },
        { name: 'Google CPC #24625199896 (63 сеанси · 692-468-7094)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Загальні запити · Вимкнено 16.12' },
        { name: 'Google CPC #24602266259 (21 сеанс · 692-468-7094)', channel: 'Google Ads (GA4 04–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Загальні запити · Вимкнено 16.12' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Канали й кампанії в Google Analytics 4 (04–16.12 · 1 265 сеансів, live)',
        primaryItems: [
          { label: 'Meta Cold Launch (876 сеансів · 127 form_start · 19 дзв. · 16 форм)', share: 69, count: 876, note: 'Головне джерело заявок і дзвінків на сайті' },
          { label: 'Google CPC 692-468-7094 (212 сеансів · 12 form_start · 0 лідів)', share: 17, count: 212, note: '16.12 дві небрендові вимкнено, лишився бренд 07–22; потрібна привʼязка до GA4' },
          { label: 'Direct / FB Referrals / Organic (123 сеанси · 3 дзв. · 5 форм)', share: 10, count: 123, note: 'Усього в GA4: 1 381 page_view, 12 /success.html, 144 form_start, 24 click_phone' },
          { label: 'Meta Remarketing Titano_Twin_Remarketing (54 сеанси · 2 дзвінки!)', share: 4, count: 54, note: 'Запущено 14.12 ($5.49) — 2 кліки по телефону ($2.75/клік) при 5.24% CTR' }
        ],
        secondaryTitle: 'Серверний лог leads_log/leads.jsonl (з 08.12 · анонімізовано, 4 заявки)',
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
      aiAction: 'Вимкнути AD02 в AS1 · Спліт AD01/AD03 (GA4 570639158 live)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: $87.91, 306 кліків (1.91% CTR), 272 LPV, 1 замовлення в leads.jsonl (12.12: 27 020 ₴). AD02 (1:45) зʼїв 75.5% ($66.40) і отримав «Нижче середнього» в AS1, тоді як AD03 дає 3.14% CTR і $0.13 CPC. Новий GA4 Bogemia (570639158 / G-SJ2R46BE20) вже працює в Realtime і звʼязаний із Google Ads 692-468-7094.',
      metricsByPeriod: {
        today: {
          impressions: 2272, clicks: 36, lpv: 31, spendUsd: 11.23,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '16.12: 0 форм · CTR 1.58%',
          crmPrimary: '0 за 16.12', crmSub: 'AD02 тягне бюджет у AS1',
          revPrimary: 'LPV 31 (86%)', revSub: 'CPC $0.31 · Потрібен спліт',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4641, clicks: 80, lpv: 69, spendUsd: 24.19,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '15–16.12: 0 форм · 69 LPV',
          crmPrimary: '0 за 15–16.12', crmSub: '4 дні без нових форм',
          revPrimary: 'CPC $0.30', revSub: 'AD02 AS1: нижче середнього',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15999, clicks: 306, lpv: 272, spendUsd: 87.91,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Лог 12.12 (80 л)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · 13–16.12: 0',
          revPrimary: '27 020 ₴', revSub: 'GA4 G-SJ2R46BE20 + 692 live',
          inWork: 1, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 27020
        },
        '30d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        all: {
          impressions: 15999, clicks: 306, lpv: 272, spendUsd: 87.91,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Лог 12.12 (80 л)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · 13–16.12: 0',
          revPrimary: '27 020 ₴', revSub: 'GA4 G-SJ2R46BE20 + 692 live',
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
        { name: 'Google Пошук (акаунт 692-468-7094 · +20% ПДВ)', channel: 'Google Ads (MCC 515-570-7962)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Поставити GA4 + підтягнути витрати API' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Фактичний розподіл бюджету Meta (11–16.12 · live)',
        primaryItems: [
          { label: 'Довгий AD02 (1:45 — $66.40 з $87.91)', share: 76, count: 66, note: 'В AS1 (TOP-4) спалив $38.85 без лідів і отримав «Нижче середнього» в Meta' },
          { label: 'Короткий AD01 23с ($15.24 · CTR 2.06%)', share: 17, count: 15, note: '58 кліків (49 LPV), стабільна ціна кліку $0.26' },
          { label: 'Короткий AD03 23с ($6.27 · CTR 3.14% · CPC $0.13!)', share: 7, count: 6, note: 'Найкращий CTR і найдешевший клік — майже не отримує показів' }
        ],
        secondaryTitle: 'Телеметрія Pixel 1827550055192482 (16.12), leads.jsonl та GA4',
        secondaryItems: [
          { label: 'PageView (CAPI + Browser Pixel · Match Quality 6.1/10)', share: 100, count: 762, note: 'Активно · Додати drazice-one.com.ua в allowlist Events Manager' },
          { label: 'Пряме замовлення Dražice OKHE ONE/E 80 (27 020 грн · 12.12)', share: 100, count: 1, note: 'Збіг 1-в-1 між leads.jsonl, Make → Bitrix24 та Meta Pixel' },
          { label: 'Єдиний GA4 Bogemia (570639158 / G-SJ2R46BE20) + звʼязка 692-468-7094', share: 100, count: 1, note: 'Встановлено 16.12 (click_phone / click_viber / generate_lead) · Realtime підтверджено!' }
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
      channels: ['Meta', 'Google'],
      status: 'launch',
      statusLabel: 'Стоп-контроль · $91.99 / 0',
      dailyBudgetUsd: 20,
      avgCheckUah: 20440,
      grossMarginPct: 24,
      aiAction: 'Критично: $91.99 / 0 · Пауза або офер (GA4 570652395 live)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: $91.99 (16.12: $19.44, CTR 1.07%, CPC $0.54), 209 кліків, 174 LPV, 0 реальних форм у leads.jsonl. Новий GA4 Bogemia (570652395 / G-G8T2KYBTMT) встановлено й звʼязано з Google Ads 692-468-7094 (16.12) — тепер бачитимемо дзвінки, Viber і пошук; по Meta вирішити паузу або перезбірку офера.',
      metricsByPeriod: {
        today: {
          impressions: 3354, clicks: 36, lpv: 33, spendUsd: 19.44,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '16.12: 0 форм · CTR 1.07%',
          crmPrimary: '0 за 16.12', crmSub: 'Найвища витрата дня ($19.44)',
          revPrimary: 'CPC $0.54', revSub: 'LPV 33 ($0.59) · Стоп-сигнал',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 5796, clicks: 71, lpv: 61, spendUsd: 34.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '15–16.12: $34.99 · 0 форм',
          crmPrimary: '0 за 15–16.12', crmSub: 'Після AD02v2 лідів 0',
          revPrimary: 'CTR 1.22%', revSub: 'LPV 61 ($0.57) · Перегляд',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15762, clicks: 209, lpv: 174, spendUsd: 91.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · Лог leads.jsonl: 0',
          crmPrimary: '0 заявок', crmSub: 'AD02v2 запущено 15–16.12',
          revPrimary: 'CPC $0.44', revSub: 'GA4 G-G8T2KYBTMT + 692 live',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '30d': {
          impressions: 0, clicks: 0, lpv: 0, spendUsd: 0,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Запущено 11.12',
          crmPrimary: 'Старт 11.12', crmSub: 'Не крутився в 04–10.12',
          revPrimary: '—', revSub: 'Запуск 11.12',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        all: {
          impressions: 15762, clicks: 209, lpv: 174, spendUsd: 91.99,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Meta: 0 · Лог leads.jsonl: 0',
          crmPrimary: '0 заявок', crmSub: 'AD02v2 запущено 15–16.12',
          revPrimary: 'CPC $0.44', revSub: 'GA4 G-G8T2KYBTMT + 692 live',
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
        { name: 'AD02v2 | Live Review Short (33s/35s)', channel: 'Meta (AS1+AS2 · 15–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'watch', statusLabel: '15–16.12: $34.99 разом · 0 лідів' },
        { name: 'Google Пошук (акаунт 692-468-7094 · +20% ПДВ)', channel: 'Google Ads (MCC 515-570-7962)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Поставити GA4 + підтягнути витрати API' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Динаміка витрат і діагностика OKCE (11–16.12 · live)',
        primaryItems: [
          { label: 'Сумарна витрата Meta без жодної форми ($91.99 · 209 кліків · 174 LPV)', share: 100, count: 92, note: '15.12 витрачено $15.55 (CTR 1.43%), 16.12 — $19.44 (CTR 1.07%, CPC $0.54)' },
          { label: 'Дохідність переходу (LPV 174 з 209 Link Clicks)', share: 83, count: 174, note: 'Вартість LPV $0.53 (найдорожчий трафік із 3 B2C-лендінгів)' }
        ],
        secondaryTitle: 'Технічний стан і дії по OKCE',
        secondaryItems: [
          { label: 'Pixel 1877587226793021 — підтвердити dzd-okce.com.ua в allowlist', share: 100, count: 1, note: 'PageView активний; 0 реальних Lead-подій після запуску 11.12' },
          { label: 'Єдиний GA4 Bogemia (570652395 / G-G8T2KYBTMT) + звʼязка 692-468-7094', share: 100, count: 1, note: 'Встановлено 16.12 (click_phone / click_viber / generate_lead) · Повні дані з 17.12' }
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
      domain: 'bogemia-b2b-preview',
      url: 'https://vargani4artem-boop.github.io/bogemia-b2b-preview/',
      wave: 'B2B-тест',
      waveGroup: 'b2b',
      category: 'b2b',
      categoryLabel: 'B2B · Партнери',
      channels: ['TikTok', 'Meta'],
      status: 'ready',
      statusLabel: 'Превʼю готове · $0',
      dailyBudgetUsd: 20,
      avgCheckUah: 44500,
      grossMarginPct: 22,
      aiAction: 'Домен + Make + TikTok & Meta B2B Pixels',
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
        primaryTitle: 'Заплановані гіпотези B2B-анкети (Крок 3 · key_argument)',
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
      regionalSplit: []
    },

    /* ---- WAVE 1 APPROVED SUBDOMAINS (4 confirmed by Tatiana!) ---- */
    {
      id: 'ferroli-rrt',
      name: 'Ferroli RRT',
      subtitle: 'Затверджена серія Хвилі №1 · піддомен ferroli-rrt.bogemia.ua',
      domain: 'ferroli-rrt.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'Хвиля №1 · Затверджено',
      dailyBudgetUsd: 20,
      avgCheckUah: 38500,
      grossMarginPct: 24,
      aiAction: 'Спринт розробки + підключення GA4 і 692-468-7094',
      aiTone: 'positive',
      dataNote: 'Затверджено Тетяною в першу хвилю піддоменів *.bogemia.ua (ferroli-rrt.bogemia.ua). Одразу планується з GA4, leads_log/leads.jsonl та Google Ads 692-468-7094.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #1 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #1 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #1 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #1 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #1 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Спринт Ferroli RRT · Відеоогляд + квіз підбору + GA4', channel: 'Meta + Google 692', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Затверджено у Хвилю №1' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'План структури підбору Ferroli RRT (Хвиля №1)',
        primaryItems: [
          { label: 'Підбір потужності й моделі під обʼєкт', share: 60, count: 0, note: 'Дані зʼявляться після запуску' },
          { label: 'Уточнення димоходу, обвʼязки та доставки зі складу', share: 40, count: 0, note: 'Фіксація UTM у leads.jsonl' }
        ],
        secondaryTitle: 'Технічний стандарт запуску',
        secondaryItems: [
          { label: 'Піддомен ferroli-rrt.bogemia.ua + SSL + leads.jsonl', share: 100, count: 0 },
          { label: 'GA4 + Meta Pixel + Google Ads 692-468-7094', share: 100, count: 0 }
        ]
      },
      regionalSplit: []
    },

    {
      id: 'atmos-dc',
      name: 'Atmos DC',
      subtitle: 'Піролізні твердопаливні котли · піддомен atmos-dc.bogemia.ua',
      domain: 'atmos-dc.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Твердопаливні котли',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'Хвиля №1 · Затверджено',
      dailyBudgetUsd: 20,
      avgCheckUah: 92400,
      grossMarginPct: 23,
      aiAction: 'Старт на базі попиту Google (10 конв. по 583 ₴)',
      aiTone: 'positive',
      dataNote: 'Затверджений піддомен Хвилі №1: atmos-dc.bogemia.ua. Попит уже підтверджено в Google Ads 715-232-7344: «Бренд Atmos CPA 800» дав 10 конверсій по 583 ₴ (без ПДВ) при CTR 9.00% — найкращий CPA в акаунті.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #2 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #2 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #2 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #2 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #2 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Сценарій #1 · Автономія на дровах до 12 годин (Atmos DC)', channel: 'Meta (FB/IG)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'У підготовці' },
        { name: 'Пошукові групи «Піролізний котел Atmos DC»', channel: 'Google 692-468-7094', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Орієнтир CPA 583 ₴ (без ПДВ)' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Заплановані параметри підбору в квізі Atmos DC',
        primaryItems: [
          { label: 'Площа будинку 160–220 м² (Atmos DC 22 S / 25 S)', share: 55, count: 0, note: 'Пріоритетний попит' },
          { label: 'Комплектація з буферною ємністю Dražice 800–1000 л', share: 30, count: 0, note: 'Апсейл комплексної котельні' },
          { label: 'Потужність 32–50 кВт для великих обʼєктів', share: 15, count: 0 }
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
      id: 'drazice-ntr',
      name: 'Dražice OKC NTR / BP',
      subtitle: 'Бойлери непрямого нагріву · піддомен drazice-ntr.bogemia.ua',
      domain: 'drazice-ntr.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення та ГВП',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'Хвиля №1 · Затверджено',
      dailyBudgetUsd: 20,
      avgCheckUah: 34200,
      grossMarginPct: 25,
      aiAction: 'Запустити в Хвилі №1 (попит підтверджено SH DZD)',
      aiTone: 'positive',
      dataNote: 'Затверджений піддомен Хвилі №1: drazice-ntr.bogemia.ua. Попит підтверджений у Google Ads 715-232-7344: SH | DZD | Непрямий нагрів дав 2 конв. (цінність 37 415 ₴), Search Непрямий нагрів — 2 конв.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #3 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #3 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #3 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #3 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #3 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Теплообмінник 1,45 м² для газових і твердопаливних котлів', channel: 'Meta + Google 692', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Затверджено у Хвилю №1' }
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
      id: 'drazice-combi',
      name: 'Dražice OKC (комбіновані)',
      subtitle: 'Комбіновані бойлери (ТЕН + теплообмінник) · drazice-combi.bogemia.ua',
      domain: 'drazice-combi.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Комбіновані ГВП',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'Хвиля №1 · Затверджено',
      dailyBudgetUsd: 20,
      avgCheckUah: 24500,
      grossMarginPct: 24,
      aiAction: 'Запустити drazice-combi.bogemia.ua + GA4',
      aiTone: 'positive',
      dataNote: 'Затверджений піддомен Хвилі №1: drazice-combi.bogemia.ua (комбіновані водонагрівачі Dražice з сухим керамічним ТЕНом та теплообмінником — зима від котла, літо від електромережі).',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #4 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #4 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #4 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #4 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Затверджено', crmPrimary: 'Хвиля №1', crmSub: 'Слот #4 · Затверджено', revPrimary: '—', revSub: 'План $20/д', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Взимку від котла, влітку від мережі · Сухий керамічний ТЕН', channel: 'Meta + Google 692', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'Затверджено у Хвилю №1' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Очікувані літражі Dražice OKC Combi',
        primaryItems: [
          { label: 'OKC 100–125 л (приватний будинок)', share: 54, count: 0 },
          { label: 'OKC 160–200 л (сімʼя 4+ особи)', share: 36, count: 0 },
          { label: 'OKC 80 л (компактна котельня)', share: 10, count: 0 }
        ],
        secondaryTitle: 'Тип підключення',
        secondaryItems: [
          { label: 'Вертикальний монтаж (1 м² теплообмінник)', share: 72, count: 0 },
          { label: 'Горизонтальний монтаж (OKCV)', share: 28, count: 0 }
        ]
      },
      regionalSplit: []
    },

    /* ---- WAVE 2 / BACKLOG SLOTS ---- */
    {
      id: 'attack-kotly',
      name: 'Attack DPX / SLX',
      subtitle: 'Піролізні котли високого ККД · Резерв Хвилі №2',
      domain: 'attack.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2c',
      categoryLabel: 'B2C · Твердопаливні котли',
      channels: ['Meta', 'Google'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 20,
      avgCheckUah: 86500,
      grossMarginPct: 23,
      aiAction: 'Узгодити складські залишки',
      aiTone: 'neutral',
      dataNote: 'Слот Хвилі №2. Перевірка попиту в приватному секторі та комерційних обʼєктах.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Лінійка потужностей', primaryItems: [{ label: '20–25 кВт', share: 60, count: 0 }, { label: '35–45 кВт', share: 40, count: 0 }], secondaryTitle: 'Паливо', secondaryItems: [{ label: 'Дрова / брикети', share: 75, count: 0 }, { label: 'Комбіноване з пелетою', share: 25, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'drazice-nad-buffer',
      name: 'Dražice NAD / NADO',
      subtitle: 'Буферні (акумулюючі) ємності 500–1000 л · Хвиля №2',
      domain: 'buffer.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2c',
      categoryLabel: 'B2C · Буферні ємності',
      channels: ['Google', 'Meta'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 18,
      avgCheckUah: 39800,
      grossMarginPct: 24,
      aiAction: 'Крос-звʼязка з котлами Atmos',
      aiTone: 'neutral',
      dataNote: 'Слот Хвилі №2. Наскрізний підбір до твердопаливних котлів і теплових насосів.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'Хвиля №2', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [],
      quizAnalytics: { type: 'b2c', primaryTitle: 'Цільові обʼєми ємностей', primaryItems: [{ label: '500–750 л', share: 48, count: 0 }, { label: '800–1000 л', share: 52, count: 0 }], secondaryTitle: 'Конфігурація', secondaryItems: [{ label: 'Із внутрішнім баком ГВП (NADO)', share: 42, count: 0 }, { label: 'Класичний буфер NAD', share: 58, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'moratop-sirius',
      name: 'Mora-Top Electra / Sirius',
      subtitle: 'Електричні та газові котли · Хвиля №2',
      domain: 'moratop.bogemia.ua',
      url: 'https://bogemia.ua/',
      wave: 'Хвиля №2',
      waveGroup: 'wave2',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення',
      channels: ['Google', 'Meta'],
      status: 'backlog',
      statusLabel: 'Хвиля №2 · Слот',
      dailyBudgetUsd: 18,
      avgCheckUah: 28900,
      grossMarginPct: 24,
      aiAction: 'Підготувати прайс та фото зі складу',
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
      quizAnalytics: { type: 'b2c', primaryTitle: 'Потужності в розробці', primaryItems: [{ label: '6–12 кВт', share: 64, count: 0 }, { label: '15–24 кВт', share: 36, count: 0 }], secondaryTitle: 'Фазність', secondaryItems: [{ label: '380 В (3 фази)', share: 72, count: 0 }, { label: '230 В (1 фаза)', share: 28, count: 0 }] },
      regionalSplit: []
    },

    {
      id: 'b2b-ovik-projects',
      name: 'B2B Проєктні бюро ОВіК',
      subtitle: 'Спецзамовлення з заводів ЄС та інжиніринг · Хвиля №2',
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
    }
  ],

  funnelByPeriod: {
    today: { crmStatusLabel: '16.12 · Логи leads.jsonl: 0', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '7d':  { crmStatusLabel: '15–16.12 · 3 дзв. GA4 (2 з RM1)', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '14d': { crmStatusLabel: 'Логи: 5 форм · Пілот CRM 2+', avgReactionMinutes: null, slaTargetMinutes: 15 },
    '30d': { crmStatusLabel: 'Пілот: 100% дозвон (4/4) · CR 50%', avgReactionMinutes: null, slaTargetMinutes: 15 },
    all:   { crmStatusLabel: 'Логи: 5 форм · Пілот CRM 2+', avgReactionMinutes: null, slaTargetMinutes: 15 }
  },

  diagnosticsAudit: [
    {
      reason: 'Прийняти інвайт у Google Ads 692-468-7094 (єдиний GA4 421296013 вже звʼязано 16.12!)',
      badge: '1 клік у пошті',
      pct: 100,
      action: 'Усі 3 нові GA4-ресурси (570650370, 570639158, 570652395) уже встановлені й звʼязані з 692-468-7094; залишилось прийняти запрошення на пошті, щоб одразу підтягнути історію витрат (+20% ПДВ).'
    },
    {
      reason: 'Dražice OKCE: $91.99 і 0 лідів (16.12 витрачено $19.44 за CTR 1.07% і CPC $0.54)',
      badge: '$91.99 · 0 заявок',
      pct: 92,
      action: 'Навіть після заміни AD02 → AD02v2 заявок немає, а клік здорожчав. Звірити вхідні дзвінки в Bitrix24 та погодити паузу або перезбірку офера.'
    },
    {
      reason: 'Dražice OKHE ONE/E: AD02 (1:45) зʼїв 75.5% бюджету ($66.40) і має «Нижче середнього» в AS1',
      badge: '$38.85 AS1 · 0 лідів',
      pct: 84,
      action: 'Вимкнути AD02 у групі TOP-4 (AS1) і дати окремі бюджети коротким відео AD03 (3.14% CTR, $0.13 CPC) та AD01 (2.06% CTR).'
    },
    {
      reason: 'Основний Google Ads 715-232-7344: низька передоплата + битий URL OKHE 100 + allowlist Pixel',
      badge: '3 техзадачі',
      pct: 64,
      action: 'Поповнити баланс 715-232-7344, виправити URL www.bogemia.ua/drazice/okhe-100 у DZD Search Models TEST та підтвердити 2 домени в allowlist Meta Pixel.'
    },
    {
      reason: 'Автозбір заявок із leads_log/leads.jsonl та переїзд на adm.tools із серверною авторизацією',
      badge: 'Наступний реліз',
      pct: 48,
      action: 'Серверний api/metrics.php на adm.tools одразу підтягне реальні заявки з leads.jsonl по всіх 3 сайтах (ще до API Bitrix24) і замінить клієнтський PIN на серверну авторизацію.'
    }
  ],

  scalingLab: {
    verticalCurve: [
      { budget: '$20/д', frequency: 1.85, cpl: 7.83, cr: 50, note: 'Модельний орієнтир за пілотом Ferroli AS1 (3 активні відео: $7.83)' },
      { budget: '$30/д', frequency: 2.25, cpl: 8.60, cr: 46, note: 'Теоретична зона для TOP-4 міст (Київ, Львів, Дніпро, Одеса)' },
      { budget: '$40/д', frequency: 2.75, cpl: 10.40, cr: 40, note: 'Межа частоти 2.8 — зростає втома креативу' },
      { budget: '$50/д', frequency: 3.35, cpl: 13.20, cr: 33, note: 'Агресивний розгін 1 лендінгу: перегрів аукціону' }
    ],
    horizontalBenchmark: {
      landingsCount: 18,
      dailyBudgetPerLandingUsd: 20,
      avgFrequency: 1.82,
      avgCplUsd: 8.20,
      avgCrPct: 44,
      note: 'Теоретична модель горизонтальної сітки (не є фінансовим прогнозом або гарантією).'
    },
    presets: [
      { id: 'current', label: 'Поточний старт (3 B2C · $56/д)', landings: 3, budget: 19, cpl: 10.50, cr: 45, checkUah: 21000, margin: 24 },
      { id: 'wave1', label: 'Модель Хвиля №1 (7 B2C × $20/д)', landings: 7, budget: 20, cpl: 8.50, cr: 42, checkUah: 24500, margin: 24 },
      { id: 'grid20', label: 'Модель сітки (15 серій × $20/д)', landings: 15, budget: 20, cpl: 8.20, cr: 40, checkUah: 26000, margin: 24 },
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
        title: 'Google Ads підтвердив високий попит на Atmos (583 ₴ без ПДВ) та SH Dražice Електро (443 ₴)',
        metric: '12 конверсій · Топ CPA',
        detail: 'У 715-232-7344 «Бренд Atmos CPA 800» дав 10 конв. по 583 ₴ (700 ₴ з ПДВ, CTR 9%), а SH Dražice Електро — 2 конв. по 443 ₴. Пряма база для старту atmos-dc.bogemia.ua та drazice-ntr.bogemia.ua.'
      },
      {
        title: 'Швидка перемога: спліт бюджету на AD03 в OKHE ONE/E (3.14% CTR, $0.13 CPC) + 4 піддомени Хвилі №1',
        metric: 'ferroli-rrt · atmos-dc · ntr · combi',
        detail: 'Вимкнення довгого AD02 (1:45) в AS1 перенаправить бюджет на AD01/AD03; затверджено 4 піддомени Хвилі №1 і готовий B2B-лендінг.'
      }
    ],
    attentionSignals: [
      {
        title: 'Єдиний GA4 Bogemia (421296013) запрацював на всіх 3 сайтах і звʼязаний із 692-468-7094',
        metric: '570650370 · 570639158 · 570652395',
        detail: 'Доступ «Читач» і Realtime на Ferroli та Dražice OKHE вже підтверджено, налаштовані click_phone / click_viber / generate_lead. Залишилось прийняти інвайт 692-468-7094 у пошті для зняття витрат.'
      },
      {
        title: 'Dražice OKCE: $91.99 витрат і 0 лідів (16.12 CTR 1.07%, CPC $0.54)',
        metric: '15–16.12: $34.99 / 0',
        detail: 'Найвища денна витрата 16.12 ($19.44) без жодної форми навіть після заміни AD02 на AD02v2 — узгодити паузу або перезбірку офера.'
      },
      {
        title: 'Google Ads 715-232-7344: низька передоплата + битий URL OKHE 100 + allowlist Pixel',
        metric: 'Терміново перевірити',
        detail: 'Поповнити передоплату 715-232-7344, виправити посилання www.bogemia.ua/drazice/okhe-100 та підтвердити 2 домени в Meta Pixel.'
      }
    ]
  },

  bogemiaUaSync: [
    {
      name: 'Ferroli Titano Twin (Meta Cold + RM1 + GA4 570650370 + 692-468-7094)',
      url: 'ferroli-twin.com.ua · G-W3G9KWB7P2',
      stage: 'У бойовій рекламі з 04.12',
      progress: 100,
      statusLabel: 'Live · GA4 + 692 звʼязано',
      note: 'Новий GA4 Bogemia (570650370) працює в Realtime і звʼязаний із 692-468-7094 (де 16.12 залишили бренд 07:00–22:00); старий GTM/566010424 зберігає історію 04–16.12.'
    },
    {
      name: 'Dražice OKHE ONE/E (Meta + GA4 570639158 + 692-468-7094)',
      url: 'drazice-one.com.ua · G-SJ2R46BE20',
      stage: 'GA4 працює · Очікує спліт AD01/AD03',
      progress: 96,
      statusLabel: 'Live · GA4 Realtime OK',
      note: 'Новий GA4 570639158 вже фіксує перегляди в Realtime і звʼязаний із 692-468-7094; залишилось вимкнути AD02 в AS1 та додати домен в allowlist Meta Pixel.'
    },
    {
      name: 'Dražice OKCE 50–200 (Meta + GA4 570652395 + 692-468-7094)',
      url: 'dzd-okce.com.ua · G-G8T2KYBTMT',
      stage: 'GA4 підключено · Стоп-контроль Meta',
      progress: 94,
      statusLabel: 'Live · GA4 + аудит Meta',
      note: 'Новий GA4 570652395 встановлено й звʼязано з 692-468-7094 (події click_phone/click_viber); по Meta ($91.99 / 0 лідів) узгодити паузу або перезбірку офера.'
    },
    {
      name: 'Затверджені 4 піддомени Хвилі №1 (ferroli-rrt, atmos-dc, drazice-ntr, drazice-combi)',
      url: '*.bogemia.ua',
      stage: 'Затверджено 15.12',
      progress: 35,
      statusLabel: 'Спринт Хвилі №1',
      note: 'Запускаються одразу з GA4, єдиним leads.jsonl, Meta Pixel та окремими кампаніями в Google Ads 692-468-7094.'
    },
    {
      name: 'B2B Партнерство + перенесення дашборду на adm.tools (серверна авторизація)',
      url: 'partners.bogemia.ua · dashboard.bogemia.ua',
      stage: 'Превʼю B2B готове · PHP-шлюз',
      progress: 80,
      statusLabel: 'Очікує деплою adm.tools',
      note: 'Серверний api/metrics.php підтягне leads.jsonl, Meta, Google 692+715 і Bitrix24 без зберігання PIN чи ключів у браузері.'
    }
  ]
};
