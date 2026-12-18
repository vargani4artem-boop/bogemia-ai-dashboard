/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Unified Client-Ready Live Telemetry Dataset (17.12.2026)
 *
 * VERIFIED LIVE DATA SOURCES (17.12.2026):
 * - Meta Ads Manager (B2C Бойлери): live audit 16.12.2026 across all 4 active campaigns
 * - Google Ads Landings Account 692-468-7094 (MCC 515-570-7962, «Богемія — Бойлери»):
 *   FULL live read-only audit 04–17.12.2026 across all 7 Search campaigns (3 active 07:00–22:00,
 *   4 paused generic campaigns), exact daily breakdown, billing (50 990.84 ₴ prepaid balance,
 *   9 009.16 ₴ gross incl. +20% VAT / 7 507.63 ₴ net), search terms & conversion goals
 * - Google Ads Main Account 715-232-7344 (Bogemia Новий, bogemia.ua): live audit 04–16.12.2026
 *   with +20% Ukrainian VAT toggle
 * - Unified GA4 Account Bogemia (421296013: Ferroli 570650370, Dražice ONE 570639158,
 *   Dražice OKCE 570652395) linked to 692-468-7094 + legacy Ferroli GA4 (566010424) &
 *   adm.tools leads_log/leads.jsonl
 * - Bitrix24 CRM: early Ferroli pilot confirmed (2 paid sales / 4 inquiries = 50% CR);
 *   full live deals & loss reasons await adm.tools server connector with server-side auth.
 *
 * SECURITY NOTICE:
 * Strictly anonymized aggregated telemetry for GitHub Pages preview.
 * ZERO client PII, ZERO card numbers, ZERO personal emails, ZERO tokens/webhooks.
 */

window.BOGEMIA_DASHBOARD_DATA = {
  meta: {
    version: '2026.12.18-v8-wave1-https-live',
    mode: 'snapshot',
    crmLiveConnected: false,
    exchangeRateUahPerUsd: 41.60,
    googleVatRate: 0.20,
    targetCplUsd: 8.50,
    burnoutFrequencyThreshold: 2.80,
    watchFrequencyThreshold: 2.30,
    pipelineTargetSlots: 30,
    activeDailyBudgetUsd: 56,
    lastSyncLabel: '18.12.2026 · Хвиля №1 HTTPS Live (7 GA4) + Google 692 (04–17.12)',
    snapshotBanner: 'Єдиний звіт власника на 18.12.2026: усі 4 нові лендінги Хвилі №1 (ferroli-rrt, atmos-dc, drazice-ntr, drazice-combi) виведено на бойовий HTTPS через Cloudflare із leads.jsonl, AW-18613676986 та 4 новими GA4 в єдиному акаунті Bogemia 421296013 (усього 7 сайтів звʼязано з 692-468-7094). Підсумки Google 692 за 04–17.12: 350 кліків, 10 321 ₴ з ПДВ (8 601 ₴ чист.), залишок 49 679 ₴; новий GA4 за 17.12 зафіксував 162 користувачі (5 дзвінків, 3 Viber).',
    liveEndpointDefault: 'https://dashboard-api.bogemia.ua/api/metrics.php'
  },

  periods: {
    today: {
      id: 'today',
      label: '16.12',
      rangeLabel: '16.12.2026 · Повна доба (Meta + Google 692 + GA4)',
      daysCount: 1,
      gadsNote: '692-468-7094: 16.12 (43 кліки · 1 119 ₴ чист.) · 715: 04–16.12',
      ga4FerroliGoogleSessions: 6,
      ga4FerroliTotalSessions: 42,
      ga4FerroliFormStarts: 0,
      serverLogForms: 0,
      metaLeadsNote: 'Meta: 0 · Google 692: 43 кліки (CTR 13.0%) · GA4: 42 с.',
      crmPilotNote: 'За 16.12 у логах 0 форм · Баланс 692: 50 991 ₴',
      cplNote: 'Ремаркетинг Ferroli RM1: CTR 5.35% · 692 бренд CTR 38.5%',
      prevDelta: {
        spend: 'Meta $56/д + Google 692: 1 250 ₴/д',
        leads: '42 с. GA4 · 43 кліки 692',
        cpl: '0 лідів за 16.12',
        sales: 'Логи leads.jsonl: 0',
        cr: 'Звірити дзвінки в CRM',
        ctr: 'RM1 5.35% · 692 13.03%'
      }
    },
    '7d': {
      id: '7d',
      label: '15–16.12',
      rangeLabel: '15.12 – 16.12.2026 · Останні 2 доби (вкл. RM1 і 692)',
      daysCount: 2,
      gadsNote: '692-468-7094: 15–16.12 (99 кліків · 1 конв. tel:) · 715: 04–16.12',
      ga4FerroliGoogleSessions: 46,
      ga4FerroliTotalSessions: 228,
      ga4FerroliFormStarts: 16,
      serverLogForms: 0,
      metaLeadsNote: 'Meta: 0 · Google 692: 1 дзвінок OKCE (tel:) · GA4: 3 дзв.',
      crmPilotNote: 'RM1 Ferroli дав 2 дзв. GA4 + 692 дав 1 дзв. OKCE (15.12)',
      cplNote: 'Вимкнути OKHE AD02 у AS1 · 692: 4 загальні на паузі',
      prevDelta: {
        spend: 'Meta $82.68 + Google 692: 2 342 ₴ чист.',
        leads: 'RM1: 2 дзв. · 692 OKCE: 1 tel:',
        cpl: 'Оптимізація OKHE / OKCE',
        sales: 'Логи leads.jsonl: 0',
        cr: '3 дзв. GA4 + 1 tel: (692)',
        ctr: 'RM1 5.24% · 692 9.14%'
      }
    },
    '14d': {
      id: '14d',
      label: '04–16.12',
      rangeLabel: '04.12 – 16.12.2026 · Повний зріз Meta + Google 692/715 + GA4',
      daysCount: 13,
      gadsNote: '692-468-7094: 04–17.12 (317 кліків · 1 конв.) · 715: 04–16.12',
      ga4FerroliGoogleSessions: 212,
      ga4FerroliTotalSessions: 1265,
      ga4FerroliFormStarts: 144,
      serverLogForms: 5,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 дзв.: 24 · 692: 1 tel:',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50%) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Вкл. OKCE ($91.99 / 0) і OKHE AD02 · Ferroli AD04: $9.22',
      prevDelta: {
        spend: 'Meta $365.82 + 692: 9 009 ₴ з ПДВ',
        leads: '17 піксель + 25 дзв. (GA4+692)',
        cpl: 'Вище цілі через OKCE / AD02',
        sales: 'Логи: 5 форм · CRM пілот 2+',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: 'Meta 1.96% · Google 692: 9.07%'
      }
    },
    '30d': {
      id: '30d',
      label: '04–10.12',
      rangeLabel: '04.12 – 10.12.2026 · Перші 7 днів пілоту Ferroli',
      daysCount: 7,
      gadsNote: '692-468-7094: 04–10.12 (73 кліки Ferroli · 1 810 ₴ чист.) · 715: 04–16.12',
      ga4FerroliGoogleSessions: 81,
      ga4FerroliTotalSessions: 752,
      ga4FerroliFormStarts: 99,
      serverLogForms: 4,
      metaLeadsNote: 'Meta: 7 · Піксель: 16 · GA4 дзв.: 17 · 692: 73 кліки',
      crmPilotNote: 'Підтверджено 2 оплати з перших 4 звернень Bitrix24 (CR 50%)',
      cplNote: 'Активні 3 відео AS1: $7.83/лід · 10.12: $6.04',
      prevDelta: {
        spend: 'Meta $115.46 + 692: 1 810 ₴ чист.',
        leads: '7 Meta · 16 піксель',
        cpl: 'AS1 3 відео: $7.83 / 10.12: $6.04',
        sales: 'Підтверджено в пілоті',
        cr: '100% дозвон (4 з 4)',
        ctr: 'Meta LPV 91.4% · 692 CTR 9.75%'
      }
    },
    all: {
      id: 'all',
      label: 'Увесь період',
      rangeLabel: '04.12 – 17.12.2026 · Повний зріз (вкл. 17.12 Google 692 + 7 GA4)',
      daysCount: 14,
      gadsNote: '692-468-7094: 04–17.12 (350 кліків · 17.12: +36 кл.) · 715: 04–16.12',
      ga4FerroliGoogleSessions: 212,
      ga4FerroliTotalSessions: 1265,
      ga4FerroliFormStarts: 144,
      serverLogForms: 5,
      metaLeadsNote: 'Meta: 8 · Пікселі: 17 · GA4 17.12: 162 корист., 5 дзв., 3 Viber',
      crmPilotNote: 'Пілот Ferroli: 2+ оплати (50%) + 1 замовлення OKHE (27 020 ₴)',
      cplNote: 'Проти $43.31 та 0.73% CTR у старій кампанії Dražice',
      prevDelta: {
        spend: 'Meta $56/д + 692: 10 321 ₴ з ПДВ · 49 679 ₴ бал.',
        leads: 'GA4 17.12: 5 дзв. + 3 Viber (3 сайти)',
        cpl: 'Ferroli Cold $25.77 · RM1 $0.10',
        sales: 'Логи: 5 форм · CRM пілот 2+',
        cr: 'Пілот Ferroli (2 з 4)',
        ctr: 'Meta 1.96% · Google 692: 9.37%'
      }
    }
  },

  googleAdsAccount: {
    landingsAccountName: 'Богемія — Бойлери (Ferroli & Dražice)',
    landingsAccountId: '692-468-7094',
    landingsMccId: '515-570-7962',
    landingsPrepaidBalanceUah: 49678.52,
    landingsTotalPaidUah: 60000.00,
    landingsActiveBudgetUahNet: 1250.00,
    landingsActiveCount: 3,
    landingsPausedCount: 4,
    mainAccountName: 'Bogemia Новий',
    mainAccountId: '715-232-7344',
    dateRange: '692: 04–17.12 · 715: 04–16.12.2026',
    autoTagging: '692-468-7094 (7 ресурсів GA4 + 9 цілей імпортовано · AW-18613676986) · 715-232-7344: Так',
    landingsByPeriod: {
      today: { costUahNet: 1119.13, impressions: 330,  clicks: 43,  ctrPct: 13.03, avgCpcUahNet: 26.03, conversions: 0, cpaUahNet: 0 },
      '7d':  { costUahNet: 2342.45, impressions: 1083, clicks: 99,  ctrPct: 9.14,  avgCpcUahNet: 23.66, conversions: 1, cpaUahNet: 2342.45 },
      '14d': { costUahNet: 7507.63, impressions: 3494, clicks: 317, ctrPct: 9.07,  avgCpcUahNet: 23.68, conversions: 1, cpaUahNet: 7507.63 },
      '30d': { costUahNet: 1809.71, impressions: 749,  clicks: 73,  ctrPct: 9.75,  avgCpcUahNet: 24.79, conversions: 0, cpaUahNet: 0 },
      all:   { costUahNet: 8601.23, impressions: 3736, clicks: 350, ctrPct: 9.37,  avgCpcUahNet: 24.57, conversions: 1, cpaUahNet: 8601.23 }
    },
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
      'Акаунт нових лендінгів 692-468-7094 (MCC 515-570-7962): 17.12 повна доба дала 36 кліків (CTR 14.34%, 1 151 ₴ чистими / 1 382 ₴ з ПДВ); за 04–17.12 сумарно 8 601 ₴ чистими (10 321 ₴ з ПДВ), залишок передоплати 49 679 ₴. До акаунта вже привʼязано всі 7 ресурсів GA4 Bogemia (421296013), вкл. 4 нові сайти Хвилі №1 (AW-18613676986); кампанії під Хвилю №1 готові до старту.',
      'Основний акаунт 715-232-7344 (bogemia.ua): низький залишок передоплати (ризик зупинки пошуку й Shopping) + відхилене оголошення в DZD Search Models TEST 11.2026 (група OKHE 100 — битий URL на bogemia.ua).'
    ],
    campaigns: [
      {
        id: 'gads-692-okce-buy',
        name: '[Dražice OKCE] Пошук | КУПИТИ і ЗАМОВИТИ',
        type: 'Пошук · dzd-okce.com.ua (692-468-7094 · 07–22)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'active',
        statusLabel: 'Активна · 07–22',
        budgetUahNet: 500,
        costUahNet: 1828.69,
        impressions: 868,
        clicks: 74,
        ctrPct: 8.53,
        conversions: 1,
        cpaUahNet: 1828.69,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 783.94,  impressions: 247,  clicks: 31,  ctrPct: 12.55, conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 1435.78, impressions: 670,  clicks: 58,  ctrPct: 8.66,  conversions: 1, cpaUahNet: 1435.78 },
          '14d': { costUahNet: 1828.69, impressions: 868,  clicks: 74,  ctrPct: 8.53,  conversions: 1, cpaUahNet: 1828.69 },
          '30d': { costUahNet: 0,       impressions: 0,    clicks: 0,   ctrPct: 0,     conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 2610.81, impressions: 1042, clicks: 100, ctrPct: 9.60,  conversions: 1, cpaUahNet: 2610.81 }
        },
        verdict: '17.12: 26 кл. (CTR 14.9%, 782 ₴) · GA4 17.12: 2 дзв., 1 Viber',
        tone: 'positive'
      },
      {
        id: 'gads-692-ferroli-brand',
        name: '[Ferroli] Titano Twin — Пошук | Модель і бренд',
        type: 'Пошук · ferroli-twin.com.ua (692-468-7094 · 07–22)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'active',
        statusLabel: 'Активна · 07–22',
        budgetUahNet: 300,
        costUahNet: 611.21,
        impressions: 202,
        clicks: 23,
        ctrPct: 11.39,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 271.48, impressions: 26,  clicks: 10, ctrPct: 38.46, conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 330.98, impressions: 47,  clicks: 12, ctrPct: 25.53, conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 611.21, impressions: 202, clicks: 23, ctrPct: 11.39, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 160.95, impressions: 48,  clicks: 7,  ctrPct: 14.58, conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 892.93, impressions: 236, clicks: 31, ctrPct: 13.14, conversions: 0, cpaUahNet: 0 }
        },
        verdict: '17.12: 8 кл. (CTR 23.5%, 282 ₴) · GA4 17.12: 2 дзв., 1 Viber',
        tone: 'positive'
      },
      {
        id: 'gads-692-one-buy',
        name: '[Dražice ONE] Пошук | КУПИТИ і ЗАМОВИТИ',
        type: 'Пошук · drazice-one.com.ua (692-468-7094 · 07–22)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'active',
        statusLabel: 'Активна · 07–22',
        budgetUahNet: 450,
        costUahNet: 286.31,
        impressions: 141,
        clicks: 11,
        ctrPct: 7.80,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 63.71,  impressions: 36,  clicks: 2,  ctrPct: 5.56, conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 286.31, impressions: 125, clicks: 11, ctrPct: 8.80, conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 286.31, impressions: 141, clicks: 11, ctrPct: 7.80, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 0,      impressions: 0,   clicks: 0,  ctrPct: 0,    conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 359.89, impressions: 180, clicks: 12, ctrPct: 6.67, conversions: 0, cpaUahNet: 0 }
        },
        verdict: '17.12: 2 кл. (87 ₴) · GA4 17.12: 55 корист., 1 дзв., 1 Viber',
        tone: 'neutral'
      },
      {
        id: 'gads-692-ferroli-flat',
        name: '[Ferroli] Titano Twin — Пошук | Плоский бойлер і Ціна',
        type: 'Пошук · ferroli-twin.com.ua (692-468-7094 · Загальні)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'paused',
        statusLabel: 'На паузі (16.12)',
        budgetUahNet: 100,
        costUahNet: 2318.45,
        impressions: 1334,
        clicks: 117,
        ctrPct: 8.77,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 0,       impressions: 13,   clicks: 0,   ctrPct: 0,    conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 124.24,  impressions: 150,  clicks: 11,  ctrPct: 7.33, conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 2318.45, impressions: 1334, clicks: 117, ctrPct: 8.77, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 1560.45, impressions: 662,  clicks: 63,  ctrPct: 9.52, conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 2274.63, impressions: 1329, clicks: 115, ctrPct: 8.65, conversions: 0, cpaUahNet: 0 }
        },
        verdict: 'Вчасно зупинено 16.12 · 115 загальних кліків без заявок',
        tone: 'warn'
      },
      {
        id: 'gads-692-ferroli-buy',
        name: '[Ferroli] Titano Twin — Пошук | КУПИТИ і ЗАМОВИТИ',
        type: 'Пошук · ferroli-twin.com.ua (692-468-7094 · Загальні)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'paused',
        statusLabel: 'На паузі (16.12)',
        budgetUahNet: 500,
        costUahNet: 2169.82,
        impressions: 784,
        clicks: 74,
        ctrPct: 9.44,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 0,       impressions: 8,   clicks: 0,  ctrPct: 0,    conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 116.84,  impressions: 49,  clicks: 4,  ctrPct: 8.16, conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 2169.82, impressions: 784, clicks: 74, ctrPct: 9.44, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 88.31,   impressions: 39,  clicks: 3,  ctrPct: 7.69, conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 2169.82, impressions: 784, clicks: 74, ctrPct: 9.44, conversions: 0, cpaUahNet: 0 }
        },
        verdict: 'Зупинено 16.12 · CPC 29.32 ₴ чист. (0 конверсій)',
        tone: 'warn'
      },
      {
        id: 'gads-692-okce-gen',
        name: '[Dražice OKCE] Пошук | Загальні й Ціна (ліміт)',
        type: 'Пошук · dzd-okce.com.ua (692-468-7094 · Загальні)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUahNet: 80,
        costUahNet: 172.72,
        impressions: 58,
        clicks: 11,
        ctrPct: 18.97,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 0,      impressions: 0,  clicks: 0,  ctrPct: 0,     conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 0,      impressions: 2,  clicks: 0,  ctrPct: 0,     conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 172.72, impressions: 58, clicks: 11, ctrPct: 18.97, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 0,      impressions: 0,  clicks: 0,  ctrPct: 0,     conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 172.72, impressions: 58, clicks: 11, ctrPct: 18.97, conversions: 0, cpaUahNet: 0 }
        },
        verdict: 'Зупинено · Фокус на «OKCE КУПИТИ і ЗАМОВИТИ»',
        tone: 'neutral'
      },
      {
        id: 'gads-692-one-gen',
        name: '[Dražice ONE] Пошук | Загальні й Ціна (ліміт)',
        type: 'Пошук · drazice-one.com.ua (692-468-7094 · Загальні)',
        group: 'landings',
        accountTag: '692-468-7094',
        is692: true,
        status: 'paused',
        statusLabel: 'На паузі',
        budgetUahNet: 80,
        costUahNet: 120.43,
        impressions: 107,
        clicks: 7,
        ctrPct: 6.54,
        conversions: 0,
        cpaUahNet: 0,
        convValueUah: 0,
        metricsByPeriod: {
          today: { costUahNet: 0,      impressions: 0,   clicks: 0, ctrPct: 0,    conversions: 0, cpaUahNet: 0 },
          '7d':  { costUahNet: 48.30,  impressions: 40,  clicks: 3, ctrPct: 7.50, conversions: 0, cpaUahNet: 0 },
          '14d': { costUahNet: 120.43, impressions: 107, clicks: 7, ctrPct: 6.54, conversions: 0, cpaUahNet: 0 },
          '30d': { costUahNet: 0,      impressions: 0,   clicks: 0, ctrPct: 0,    conversions: 0, cpaUahNet: 0 },
          all:   { costUahNet: 120.43, impressions: 107, clicks: 7, ctrPct: 6.54, conversions: 0, cpaUahNet: 0 }
        },
        verdict: 'Зупинено · Фокус на «ONE КУПИТИ і ЗАМОВИТИ»',
        tone: 'neutral'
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
      aiAction: 'Спліт AD01 у Meta · 692 бренд OK (GA4 цілі імпортовано)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: Cold $180.43 (7 лідів) + RM1 $5.49 (5.24% CTR, $0.10 CPC, 2 дзвінки GA4). Google Ads 692-468-7094 (live 17.12): 5 218 ₴ чистими (04–17.12, 217 кліків) — 4 488 ₴ спалили 2 загальні (на паузі), брендова дає 38.5% CTR за 16.12 і 75% (3 з 4) зранку 17.12. Цілі GA4 570650370 (generate_lead Primary + phone/viber Secondary) уже імпортовано в 692.',
      metricsByPeriod: {
        today: {
          impressions: 1633, clicks: 42, lpv: 38, spendUsd: 8.29,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: 'Cold $5.78 + RM1 $2.51 (5.35%)',
          crmPrimary: '42 сеанси GA4', crmSub: '34 Meta · 10 кліків 692',
          revPrimary: 'RM1 $0.11 CPC', revSub: '692: 271 ₴ · 10 кл. (38% CTR)',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4994, clicks: 139, lpv: 127, spendUsd: 23.50,
          leads: 0, pixelLeads: 0, phoneClicks: 3,
          leadSplit: 'Cold $18.01 + RM1 $5.49 (5.24%)',
          crmPrimary: '3 дзвінки GA4', crmSub: '2 з RM1 ($2.75/дзв.)',
          revPrimary: '228 сеансів GA4', revSub: '692: 572 ₴ чист. · 27 кл.',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Лог: 4 форми',
          revPrimary: 'GA4: 1 265', revSub: '692: 5 099 ₴ · 214 кл. (0 конв.)',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        '30d': {
          impressions: 27894, clicks: 590, lpv: 539, spendUsd: 115.46,
          leads: 7, pixelLeads: 16, phoneClicks: 17,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 17',
          crmPrimary: '2+ (пілот)', crmSub: '2 оплати з 4 угод (50%)',
          revPrimary: 'CR 50% (пілот)', revSub: '692: 1 810 ₴ · 73 кліки',
          inWork: 1, invoices: 1, sales: 2, salesConfirmedMin: true, revenueUah: 0
        },
        all: {
          impressions: 42897, clicks: 945, lpv: 864, spendUsd: 185.92,
          leads: 7, pixelLeads: 16, phoneClicks: 24,
          leadSplit: 'Meta: 7 · Піксель: 16 · Дзв.: 24',
          crmPrimary: '2+ (пілот)', crmSub: 'CR 50% (2/4) · Лог: 4 форми',
          revPrimary: 'GA4: 1 265', revSub: '692: 5 099 ₴ · 214 кл. (0 конв.)',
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
        { name: '[Ferroli] Пошук | Модель і бренд (692 · 300 ₴/д · 07–22)', channel: 'Google Ads 692 (04–17.12)', spendUsd: 14.69, frequency: 0, ctr: 11.39, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Активна · 611 ₴ чист. · 23 кліки (16.12: 38.5%)' },
        { name: '[Ferroli] Пошук | Плоский бойлер і Ціна (692 · Пауза)', channel: 'Google Ads 692 (04–16.12)', spendUsd: 55.73, frequency: 0, ctr: 8.77, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено 16.12 · 2 318 ₴ чист. · 117 кліків' },
        { name: '[Ferroli] Пошук | КУПИТИ і ЗАМОВИТИ (692 · Пауза)', channel: 'Google Ads 692 (10–16.12)', spendUsd: 52.16, frequency: 0, ctr: 9.44, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено 16.12 · 2 170 ₴ чист. · 74 кліки' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Канали й кампанії в Google Analytics 4 + Google Ads 692 (04–17.12)',
        primaryItems: [
          { label: 'Meta Cold Launch (876 сеансів · 127 form_start · 19 дзв. · 16 форм)', share: 69, count: 876, note: 'Головне джерело заявок і дзвінків на сайті' },
          { label: 'Google Ads 692-468-7094 (214 кліків / 212 сеансів GA4 · 5 099 ₴ чист.)', share: 17, count: 214, note: '4 488 ₴ спалили 2 загальні кампанії (на паузі); активна брендова 300 ₴/д (07–22)' },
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
      aiAction: 'Вимкнути AD02 в AS1 · Спліт AD01/AD03 · 692: 407 ₴ (18 кл.)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: $87.91, 306 кліків (1.91% CTR), 272 LPV, 1 замовлення в leads.jsonl (12.12: 27 020 ₴). Google Ads 692-468-7094 (live 17.12): 407 ₴ чистими (488 ₴ з ПДВ), 18 кліків (CTR 7.26%, 0 конв. — активна «КУПИТИ і ЗАМОВИТИ» 450 ₴/д 07–22, загальна на паузі). Новий GA4 570639158 звʼязаний із 692-468-7094.',
      metricsByPeriod: {
        today: {
          impressions: 2272, clicks: 36, lpv: 31, spendUsd: 11.23,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '16.12: 0 форм · CTR 1.58%',
          crmPrimary: '0 за 16.12', crmSub: 'AD02 тягне бюджет у AS1',
          revPrimary: 'LPV 31 (86%)', revSub: '692: 64 ₴ чист. · 2 кліки',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 4641, clicks: 80, lpv: 69, spendUsd: 24.19,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '15–16.12: 0 форм · 69 LPV',
          crmPrimary: '0 за 15–16.12', crmSub: '4 дні без нових форм',
          revPrimary: 'CPC $0.30', revSub: '692: 335 ₴ чист. · 14 кліків',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15999, clicks: 306, lpv: 272, spendUsd: 87.91,
          leads: 1, pixelLeads: 1, phoneClicks: 0,
          leadSplit: 'Meta: 1 · Лог 12.12 (80 л)',
          crmPrimary: '1 замовлення', crmSub: 'Лог 12.12 · 13–16.12: 0',
          revPrimary: '27 020 ₴', revSub: '692: 407 ₴ · 18 кл. · GA4 live',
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
          revPrimary: '27 020 ₴', revSub: '692: 407 ₴ · 18 кл. · GA4 live',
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
        { name: '[Dražice ONE] Пошук | КУПИТИ і ЗАМОВИТИ (692 · 450 ₴/д)', channel: 'Google Ads 692 (12–17.12)', spendUsd: 6.88, frequency: 0, ctr: 7.80, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Активна 07–22 · 286 ₴ чист. · 11 кліків' },
        { name: '[Dražice ONE] Пошук | Загальні й Ціна (692 · Пауза)', channel: 'Google Ads 692 (13–16.12)', spendUsd: 2.89, frequency: 0, ctr: 6.54, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено · 120 ₴ чист. · 7 кліків' }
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
      aiAction: 'Meta: пауза ($91.99/0) · 692 дав 1 дзвінок tel: (44 ₴)',
      aiTone: 'warn',
      dataNote: 'Meta 16.12: $91.99 (16.12: $19.44, CTR 1.07%, CPC $0.54), 209 кліків, 0 форм. Google Ads 692-468-7094 (live 17.12): 2 001 ₴ чистими (2 402 ₴ з ПДВ), 85 кліків (CTR 9.18%) і 1 жива конверсія (клік по телефону tel: 15.12 за брендовим запитом «Dražice бойлер» — 44 ₴). Новий GA4 570652395 звʼязаний із 692; по Meta погодити паузу або перезбірку офера.',
      metricsByPeriod: {
        today: {
          impressions: 3354, clicks: 36, lpv: 33, spendUsd: 19.44,
          leads: 0, pixelLeads: 0, phoneClicks: 0,
          leadSplit: '16.12: 0 форм · CTR 1.07%',
          crmPrimary: '0 за 16.12', crmSub: 'Meta $19.44 + 692: 784 ₴',
          revPrimary: '692: 31 клік', revSub: 'CTR 12.6% · Meta CPC $0.54',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '7d': {
          impressions: 5796, clicks: 71, lpv: 61, spendUsd: 34.99,
          leads: 0, pixelLeads: 0, phoneClicks: 1,
          leadSplit: 'Meta: 0 · Google 692: 1 tel:',
          crmPrimary: '1 дзвінок (692)', crmSub: '15.12 із пошуку · Meta 0',
          revPrimary: '692: 58 кліків', revSub: '1 436 ₴ чист. · Meta $34.99',
          inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0
        },
        '14d': {
          impressions: 15762, clicks: 209, lpv: 174, spendUsd: 91.99,
          leads: 0, pixelLeads: 0, phoneClicks: 1,
          leadSplit: 'Meta: 0 · Google 692: 1 tel:',
          crmPrimary: '1 дзвінок (692)', crmSub: '15.12 «Dražice бойлер» (44 ₴)',
          revPrimary: '692: 2 001 ₴', revSub: '85 кліків · Meta CPC $0.44',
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
          leads: 0, pixelLeads: 0, phoneClicks: 1,
          leadSplit: 'Meta: 0 · Google 692: 1 tel:',
          crmPrimary: '1 дзвінок (692)', crmSub: '15.12 «Dražice бойлер» (44 ₴)',
          revPrimary: '692: 2 001 ₴', revSub: '85 кліків · Meta CPC $0.44',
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
        { name: '[Dražice OKCE] Пошук | КУПИТИ і ЗАМОВИТИ (692 · 500 ₴/д)', channel: 'Google Ads 692 (12–17.12)', spendUsd: 43.96, frequency: 0, ctr: 8.53, leads: 1, cplUsd: 43.96, status: 'fresh', statusLabel: 'Активна 07–22 · 1 829 ₴ чист. · 1 конв. tel:' },
        { name: '[Dražice OKCE] Пошук | Загальні й Ціна (692 · Пауза)', channel: 'Google Ads 692 (13–16.12)', spendUsd: 4.15, frequency: 0, ctr: 18.97, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено · 173 ₴ чист. · 11 кліків' },
        { name: 'AD01 | Dry Ceramic TEN & 42mm Termos (21s)', channel: 'Meta (AS1+AS2 · 11–14.12)', spendUsd: 9.14, frequency: 1.19, ctr: 2.09, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'Найкращий CTR Meta · AS2 CPC $0.16' },
        { name: 'AD03 | Models & Prices 50-200L (21s)', channel: 'Meta (AS1+AS2 · 11–14.12)', spendUsd: 7.09, frequency: 1.21, ctr: 2.01, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'CTR 2.01% · Мало показів' },
        { name: 'AD02 | Full Review & Quiz 45s (81s)', channel: 'Meta (Пауза 15–16.12)', spendUsd: 28.70, frequency: 1.15, ctr: 1.16, leads: 0, cplUsd: 0, status: 'burnout', statusLabel: 'Вимкнено · 64% витрат (11–14.12)' },
        { name: 'AD02v2 | Live Review Short (33s/35s)', channel: 'Meta (AS1+AS2 · 15–16.12)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'watch', statusLabel: '15–16.12: $34.99 разом · 0 лідів' }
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

    /* ---- WAVE 1 LIVE HTTPS SUBDOMAINS (4 deployed via Cloudflare + GA4 421296013 + AW-18613676986!) ---- */
    {
      id: 'ferroli-rrt',
      name: 'Ferroli BLUEHELIX RRT H',
      subtitle: 'Конденсаційні газові котли 28–45 кВт · 54 215 – 72 205 ₴ · HTTPS Live',
      domain: 'ferroli-rrt.bogemia.ua',
      url: 'https://ferroli-rrt.bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Газові котли',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'HTTPS Live · GA4 OK',
      dailyBudgetUsd: 20,
      avgCheckUah: 63200,
      grossMarginPct: 24,
      aiAction: 'Запустити пошук у 692 та Meta (GA4 570800068 live)',
      aiTone: 'positive',
      dataNote: 'Виведено на бойовий HTTPS через Cloudflare (ferroli-rrt.bogemia.ua, HTTP 200). Підключено єдиний leads_log/leads.jsonl, тег Google Ads AW-18613676986 та GA4 Property 570800068 (G-8LXW5NM19B, Realtime працює, звʼязано з 692-468-7094). Готовий до запуску кампаній.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570800068 + AW OK', revPrimary: '54–72 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570800068 + AW OK', revPrimary: '54–72 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570800068 + AW OK', revPrimary: '54–72 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570800068 + AW OK', revPrimary: '54–72 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570800068 + AW OK', revPrimary: '54–72 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Пошук 692-468-7094 · Ferroli BLUEHELIX RRT H (28–45 кВт)', channel: 'Google 692 (AW-18613676986)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'HTTPS + GA4 570800068 готові' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'План структури підбору Ferroli RRT H (28–45 кВт)',
        primaryItems: [
          { label: 'Підбір потужності 28 / 34 / 45 кВт під площу будинку', share: 60, count: 0, note: 'Ціновий діапазон на лендінгу: 54 215 – 72 205 ₴' },
          { label: 'Звʼязка з бойлером непрямого нагріву (Dražice NTR) + димохід', share: 40, count: 0, note: 'Фіксація UTM у leads_log/leads.jsonl' }
        ],
        secondaryTitle: 'Технічна готовність запуску (перевірено 18.12)',
        secondaryItems: [
          { label: 'Cloudflare HTTPS ferroli-rrt.bogemia.ua + leads.jsonl', share: 100, count: 1, note: 'HTTP 200 перевірено наживо' },
          { label: 'GA4 570800068 (G-8LXW5NM19B) + AW-18613676986 + 692-468-7094', share: 100, count: 1, note: 'Realtime та збір подій активні' }
        ]
      },
      regionalSplit: []
    },

    {
      id: 'atmos-dc',
      name: 'Atmos DC S',
      subtitle: 'Піролізні дровʼяні котли 18–150 кВт (11 мод.) · 118–423 тис. ₴ · HTTPS Live',
      domain: 'atmos-dc.bogemia.ua',
      url: 'https://atmos-dc.bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Твердопаливні котли',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'HTTPS Live · GA4 OK',
      dailyBudgetUsd: 20,
      avgCheckUah: 145000,
      grossMarginPct: 23,
      aiAction: 'Пріоритет №1 для старту в 692 (Atmos CPA 583 ₴ · GA4 live)',
      aiTone: 'positive',
      dataNote: 'Виведено на бойовий HTTPS через Cloudflare (atmos-dc.bogemia.ua, HTTP 200, 11 моделей 18–150 кВт: 118 720 – 423 325 ₴). Підключено leads.jsonl, AW-18613676986 та GA4 Property 570772288 (G-Q8G16M54NW, Realtime працює, звʼязку з 692-468-7094 підтверджено 17.12). Попит доведений у 715-232-7344: 10 конв. по 583 ₴.',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570772288 + 692 OK', revPrimary: '119–423 тис. ₴', revSub: 'Топ пріоритет запуску', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570772288 + 692 OK', revPrimary: '119–423 тис. ₴', revSub: 'Топ пріоритет запуску', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570772288 + 692 OK', revPrimary: '119–423 тис. ₴', revSub: 'Топ пріоритет запуску', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570772288 + 692 OK', revPrimary: '119–423 тис. ₴', revSub: 'Топ пріоритет запуску', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570772288 + 692 OK', revPrimary: '119–423 тис. ₴', revSub: 'Топ пріоритет запуску', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Сценарій #1 · Автономія на дровах до 12 годин (Atmos DC S)', channel: 'Meta (FB/IG)', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'planned', statusLabel: 'У підготовці' },
        { name: 'Пошукові групи «Піролізний котел Atmos DC» (AW-18613676986)', channel: 'Google 692-468-7094', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'GA4 570772288 звʼязано · CPA 583 ₴' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Заплановані параметри підбору в квізі Atmos DC S',
        primaryItems: [
          { label: 'Площа будинку 160–220 м² (Atmos DC 22 S / 25 S)', share: 55, count: 0, note: 'Пріоритетний попит (118 720 – 423 325 ₴)' },
          { label: 'Комплектація з буферною ємністю Dražice 800–1000 л', share: 30, count: 0, note: 'Апсейл комплексної котельні' },
          { label: 'Потужність 32–150 кВт для великих обʼєктів', share: 15, count: 0 }
        ],
        secondaryTitle: 'Технічна готовність запуску (перевірено 18.12)',
        secondaryItems: [
          { label: 'Cloudflare HTTPS atmos-dc.bogemia.ua + leads.jsonl', share: 100, count: 1, note: 'HTTP 200 · 11 моделей на сторінці' },
          { label: 'GA4 570772288 (G-Q8G16M54NW) + AW-18613676986 + 692-468-7094', share: 100, count: 1, note: 'Realtime та звʼязка 692 підтверджені' }
        ]
      },
      regionalSplit: []
    },

    {
      id: 'drazice-ntr',
      name: 'Dražice OKC NTR / BP',
      subtitle: 'Підлогові бойлери непрямого нагріву 160–1000 л · 34–171 тис. ₴ · HTTPS Live',
      domain: 'drazice-ntr.bogemia.ua',
      url: 'https://drazice-ntr.bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Опалення та ГВП',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'HTTPS Live · GA4 OK',
      dailyBudgetUsd: 20,
      avgCheckUah: 52000,
      grossMarginPct: 25,
      aiAction: 'Запустити в 692 і Meta (попит SH DZD · GA4 570780062 live)',
      aiTone: 'positive',
      dataNote: 'Виведено на бойовий HTTPS через Cloudflare (drazice-ntr.bogemia.ua, HTTP 200, OKC NTR/BP, NTRR/BP, R/BP/S Клас B 160–1000 л: 33 915 – 170 590 ₴). Підключено leads.jsonl, AW-18613676986 та GA4 Property 570780062 (G-3LMLSPTG5X, Realtime активний, звʼязано з 692-468-7094).',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570780062 + AW OK', revPrimary: '34–171 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570780062 + AW OK', revPrimary: '34–171 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570780062 + AW OK', revPrimary: '34–171 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570780062 + AW OK', revPrimary: '34–171 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570780062 + AW OK', revPrimary: '34–171 тис. ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Теплообмінник 1,45 м² для котлів та ТН (OKC NTR/BP 160–1000 л)', channel: 'Meta + Google 692', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'HTTPS + GA4 570780062 готові' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Очікувана структура запитів (160–1000 л)',
        primaryItems: [
          { label: 'OKC 160–200 NTR/BP (приватний будинок)', share: 52, count: 0, note: 'Від 33 915 ₴ · Фокус на котельні' },
          { label: 'OKC 250–300 NTRR/BP (два теплообмінники / ТН)', share: 31, count: 0, note: 'Висока маржинальність' },
          { label: 'OKC 500–1000 R/BP/S (комерційні обʼєкти)', share: 17, count: 0, note: 'До 170 590 ₴' }
        ],
        secondaryTitle: 'Технічна готовність запуску (перевірено 18.12)',
        secondaryItems: [
          { label: 'Cloudflare HTTPS drazice-ntr.bogemia.ua + leads.jsonl', share: 100, count: 1, note: 'HTTP 200 перевірено наживо' },
          { label: 'GA4 570780062 (G-3LMLSPTG5X) + AW-18613676986 + 692-468-7094', share: 100, count: 1, note: 'Realtime та збір подій активні' }
        ]
      },
      regionalSplit: []
    },

    {
      id: 'drazice-combi',
      name: 'Dražice OKC (комбіновані)',
      subtitle: 'Навісні комбіновані бойлери OKC / 1 m² / 125 LC (80–200 л · від 18 095 ₴) · HTTPS Live',
      domain: 'drazice-combi.bogemia.ua',
      url: 'https://drazice-combi.bogemia.ua/',
      wave: 'Хвиля №1',
      waveGroup: 'wave1',
      category: 'b2c',
      categoryLabel: 'B2C · Комбіновані ГВП',
      channels: ['Meta', 'Google'],
      status: 'launching',
      statusLabel: 'HTTPS Live · GA4 OK',
      dailyBudgetUsd: 20,
      avgCheckUah: 24500,
      grossMarginPct: 24,
      aiAction: 'Запустити в 692 та Meta (GA4 570787587 + 692 live)',
      aiTone: 'positive',
      dataNote: 'Виведено на бойовий HTTPS через Cloudflare (drazice-combi.bogemia.ua, HTTP 200, навісні комбіновані Dražice OKC, OKC 1 m² та OKC 125 LC 80–200 л від 18 095 ₴). Підключено leads.jsonl, AW-18613676986 та GA4 Property 570787587 (G-NLK8M13S8R, Realtime працює, звʼязку з 692-468-7094 підтверджено 17.12).',
      metricsByPeriod: {
        today: { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570787587 + 692 OK', revPrimary: 'Від 18 095 ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '7d':  { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570787587 + 692 OK', revPrimary: 'Від 18 095 ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '14d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570787587 + 692 OK', revPrimary: 'Від 18 095 ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        '30d': { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570787587 + 692 OK', revPrimary: 'Від 18 095 ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 },
        all:   { impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, leadSplit: 'HTTPS Live 17.12', crmPrimary: 'HTTPS Live', crmSub: 'GA4 570787587 + 692 OK', revPrimary: 'Від 18 095 ₴', revSub: 'План $20/д · Очікує рекламу', inWork: 0, invoices: 0, sales: 0, revenueUah: 0 }
      },
      dailySeries: [],
      creatives: [
        { name: 'Взимку від котла, влітку від мережі · Сухий керамічний ТЕН (80–200 л)', channel: 'Meta + Google 692', spendUsd: 0, frequency: 0, ctr: 0, leads: 0, cplUsd: 0, status: 'fresh', statusLabel: 'HTTPS + GA4 570787587 готові' }
      ],
      quizAnalytics: {
        type: 'b2c',
        primaryTitle: 'Очікувані літражі Dražice OKC Combi (80–200 л)',
        primaryItems: [
          { label: 'OKC 100–125 л / OKC 125 LC (приватний будинок)', share: 54, count: 0, note: 'Лінійка від 18 095 ₴' },
          { label: 'OKC 160–200 л / OKC 1 m² (сімʼя 4+ особи)', share: 36, count: 0 },
          { label: 'OKC 80 л (компактна котельня)', share: 10, count: 0 }
        ],
        secondaryTitle: 'Технічна готовність запуску (перевірено 18.12)',
        secondaryItems: [
          { label: 'Cloudflare HTTPS drazice-combi.bogemia.ua + leads.jsonl', share: 100, count: 1, note: 'HTTP 200 перевірено наживо' },
          { label: 'GA4 570787587 (G-NLK8M13S8R) + AW-18613676986 + 692-468-7094', share: 100, count: 1, note: 'Realtime та звʼязка 692 підтверджені' }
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
      reason: 'Dražice OKCE: $91.99 у Meta без заявок (16.12 CTR 1.07%, CPC $0.54), але Google 692 вже дав 1 дзвінок tel:',
      badge: 'Meta $91.99 / 0',
      pct: 100,
      action: 'Пошук 692 привів 1 дзвінок за брендовим запитом «Dražice бойлер» (44 ₴) + 4 кліки зранку 17.12, а Meta OKCE спалив $91.99 без форм — зупинити або перезібрати Meta-офер і звірити дзвінки в Bitrix24.'
    },
    {
      reason: 'Dražice OKHE ONE/E: AD02 (1:45) зʼїв 75.5% бюджету ($66.40) і має «Нижче середнього» в AS1',
      badge: '$38.85 AS1 · 0 лідів',
      pct: 88,
      action: 'Вимкнути AD02 у групі TOP-4 (AS1) і дати окремі бюджети коротким відео AD03 (3.14% CTR, $0.13 CPC) та AD01 (2.06% CTR).'
    },
    {
      reason: 'Основний Google Ads 715-232-7344: низька передоплата + битий URL OKHE 100 + allowlist Pixel',
      badge: '3 техзадачі',
      pct: 72,
      action: 'Поповнити баланс 715-232-7344 (на відміну від 692, де баланс 50 991 ₴), виправити URL www.bogemia.ua/drazice/okhe-100 та підтвердити 2 домени в allowlist Meta Pixel.'
    },
    {
      reason: 'Google Ads 692-468-7094: усі 9 цілей GA4 імпортовано без задвоєння (очікують 1-шу живу заявку)',
      badge: 'Виконано 17.12',
      pct: 55,
      action: '3 × generate_lead стоять Основними (Primary), старі success.html і 6 × phone/viber — Додатковими при активній tel:. Статус перемкнеться в «Активно» автоматично (24–48 год після першої реальної заявки).'
    },
    {
      reason: 'Автозбір заявок із leads_log/leads.jsonl, інтеграція Bitrix24 і переїзд на adm.tools (серверна авторизація)',
      badge: 'Наступний реліз',
      pct: 45,
      action: 'Після узгодження структури CRM із керівником відділу продажів підключити api/metrics.php на adm.tools (leads.jsonl + Bitrix24 read-only + Meta + Google 692/715).'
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
        title: 'Усі 4 нові сайти Хвилі №1 виведено на HTTPS (Cloudflare) + GA4 421296013 + AW-18613676986',
        metric: '7 з 7 GA4 звʼязано з 692',
        detail: 'ferroli-rrt, atmos-dc, drazice-ntr та drazice-combi працюють на бойовому HTTPS (HTTP 200), передають події в GA4 і готові до запуску кампаній у 692-468-7094 (баланс 49 679 ₴; за 17.12 на 3 активних сайтах GA4 зафіксував 162 користувачі, 5 дзвінків і 3 Viber).'
      },
      {
        title: 'Швидкі перемоги: спліт AD03 в OKHE ONE/E (3.14% CTR, $0.13 CPC) + 4 піддомени Хвилі №1',
        metric: 'Atmos CPA 583 ₴ · 4 слоти',
        detail: 'У 715-232-7344 Atmos (10 конв. по 583 ₴) та SH Dražice Електро (443 ₴) підтверджують попит під atmos-dc, drazice-ntr, drazice-combi і ferroli-rrt.'
      }
    ],
    attentionSignals: [
      {
        title: 'Dražice OKCE у Meta: $91.99 витрат і 0 лідів (16.12 CTR 1.07%, CPC $0.54)',
        metric: '15–16.12: $34.99 / 0',
        detail: 'Найвища денна витрата 16.12 ($19.44) без жодної форми навіть після заміни AD02 на AD02v2 — узгодити паузу Meta (пошук 692 залишити) або перезбірку офера.'
      },
      {
        title: 'Dražice OKHE ONE/E у Meta: AD02 (1:45) зʼїв 75.5% бюджету і має «Нижче середнього» в AS1',
        metric: '$38.85 AS1 · 0 лідів',
        detail: 'Вимкнути AD02 у групі TOP-4 (AS1) та перерозподілити бюджет на короткі ролики AD03 (3.14% CTR, $0.13 CPC) і AD01 (2.06% CTR).'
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
      name: 'Ferroli Titano Twin (Meta Cold + RM1 + GA4 570650370 + Google 692)',
      url: 'ferroli-twin.com.ua · G-W3G9KWB7P2',
      stage: 'У бойовій рекламі з 04.12',
      progress: 100,
      statusLabel: 'Live · 692 + GA4 цілі OK',
      note: 'Google Ads 692 (5 218 ₴ чист. за 04–17.12): брендова 300 ₴/д 07–22 дала CTR 38.5% (16.12) і 75% зранку 17.12; GA4 generate_lead (Primary) + phone/viber імпортовано без задвоєння.'
    },
    {
      name: 'Dražice OKHE ONE/E (Meta + GA4 570639158 + Google 692)',
      url: 'drazice-one.com.ua · G-SJ2R46BE20',
      stage: '692 + GA4 цілі OK · Спліт AD01/AD03',
      progress: 96,
      statusLabel: 'Live · 692 + GA4 цілі OK',
      note: 'Google Ads 692 (407 ₴ чист., 18 кліків): «КУПИТИ і ЗАМОВИТИ» 450 ₴/д + GA4 generate_lead (Primary) імпортовано; по Meta вимкнути AD02 в AS1 та додати домен в allowlist Pixel.'
    },
    {
      name: 'Dražice OKCE 50–200 (Meta + GA4 570652395 + Google 692)',
      url: 'dzd-okce.com.ua · G-G8T2KYBTMT',
      stage: '692 + GA4 цілі OK · Стоп-контроль Meta',
      progress: 95,
      statusLabel: 'Live · 692 OK / аудит Meta',
      note: 'Google Ads 692 (2 135 ₴ чист. за 04–17.12, 89 кліків, 1 дзвінок tel: за 44 ₴) + GA4 generate_lead (Primary) імпортовано; по Meta ($91.99 / 0 лідів) узгодити паузу або офер.'
    },
    {
      name: '4 нові піддомени Хвилі №1 (ferroli-rrt, atmos-dc, drazice-ntr, drazice-combi)',
      url: '*.bogemia.ua · Cloudflare HTTPS + AW-18613676986',
      stage: 'Виведено на бойовий HTTPS 17.12',
      progress: 88,
      statusLabel: 'HTTPS Live · 4 GA4 + 692 OK',
      note: 'Усі 4 сайти відкриваються по HTTPS (HTTP 200), пишуть у єдиний leads.jsonl, мають 4 нові ресурси GA4 (570800068, 570772288, 570780062, 570787587) у 421296013 та звʼязані з 692-468-7094. Залишилось запустити рекламні кампанії.'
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
