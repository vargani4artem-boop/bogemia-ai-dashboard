/**
 * Bogemia Executive Ads & Bitrix24 Sales Control Center
 * Main Interactive Controller
 */

(function () {
  'use strict';

  var AUTH_KEY = 'bogemia_dash_auth_v1';
  var AUTH_TOKEN_VAL = 'verified_2026';
  var VALID_PIN = '2026';

  var state = {
    period: '14d',
    currency: 'EUR',
    includeVat: true,
    segment: 'all',
    gadsGroup: 'all',
    search: '',
    channel: 'all',
    stepFilter: 'all',
    status: 'all',
    inlineChannelsExpanded: false,
    operatorRole: 'owner',
    executedActions: {},
    pendingVoiceAction: null,
    sortKey: 'default',
    sortDir: 'desc',
    activeLandingId: null,
    payload: null,
    dataSource: 'demo'
  };

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function qs(sel) { return document.querySelector(sel); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ========================================================================
     1. PIN ACCESS GATE
     ======================================================================== */
  function initPinGate() {
    var gate = qs('#pinGate');
    var form = qs('#pinForm');
    var input = qs('#pinInput');
    var err = qs('#pinError');
    var lockBtn = qs('#lockBtn');

    function isAuthorized() {
      try {
        return localStorage.getItem(AUTH_KEY) === AUTH_TOKEN_VAL;
      } catch (e) {
        return false;
      }
    }

    function unlock() {
      try {
        localStorage.setItem(AUTH_KEY, AUTH_TOKEN_VAL);
      } catch (e) {}
      document.body.classList.remove('is-locked');
      gate.hidden = true;
      err.textContent = '';
      input.value = '';
    }

    function lock() {
      try {
        localStorage.removeItem(AUTH_KEY);
      } catch (e) {}
      closeDrawer();
      closeArchModal();
      document.body.classList.add('is-locked');
      gate.hidden = false;
      input.value = '';
      err.textContent = '';
      setTimeout(function () { input.focus(); }, 60);
    }

    function attemptUnlock() {
      var val = (input.value || '').trim();
      if (val === VALID_PIN) {
        unlock();
      } else {
        err.textContent = 'Невірний код доступу. Перевірте 4 цифри та спробуйте ще раз.';
        input.value = '';
        input.focus();
      }
    }

    if (isAuthorized()) {
      unlock();
    } else {
      setTimeout(function () { if (input) input.focus(); }, 80);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      attemptUnlock();
    });

    input.addEventListener('input', function () {
      var clean = input.value.replace(/\D/g, '').slice(0, 4);
      if (input.value !== clean) input.value = clean;
      if (err.textContent) err.textContent = '';
      if (clean.length === 4 && clean === VALID_PIN) {
        attemptUnlock();
      }
    });

    qsa('.pin-key').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var digit = btn.getAttribute('data-digit');
        var action = btn.getAttribute('data-action');
        if (action === 'clear') {
          input.value = '';
          err.textContent = '';
          return;
        }
        if (action === 'back') {
          input.value = input.value.slice(0, -1);
          err.textContent = '';
          return;
        }
        if (digit !== null && input.value.length < 4) {
          input.value += digit;
          if (input.value.length === 4) {
            attemptUnlock();
          }
        }
      });
    });

    lockBtn.addEventListener('click', lock);
  }

  /* ========================================================================
     2. DATA LOADING & METRIC HELPERS
     ======================================================================== */
  async function loadAndRender() {
    var result = await window.BogemiaDataService.loadDashboardState(state.period, '');
    state.payload = result.payload;
    state.dataSource = result.source;

    var modeBadge = qs('#openArchBtn');
    var modeText = qs('#modeBadgeText');
    var noticeBar = qs('#liveNoticeBar');
    var noticeText = qs('#liveNoticeText');

    if (result.source === 'live') {
      modeBadge.classList.add('is-live');
      modeText.textContent = 'Режим: Live API (adm.tools)';
    } else {
      modeBadge.classList.remove('is-live');
      modeText.textContent = 'Актуальний звіт · 18.12.2026 (EUR · 7 GA4 · Google 692/715)';
    }

    var snapBanner = qs('#snapshotBanner');
    var snapBannerText = qs('#snapshotBannerText');
    if (snapBanner && snapBannerText) {
      if (result.source !== 'live' && state.payload && state.payload.meta && state.payload.meta.snapshotBanner) {
        snapBannerText.textContent = state.payload.meta.snapshotBanner;
        snapBanner.hidden = false;
      } else {
        snapBanner.hidden = true;
      }
    }

    if (result.fallbackUsed && result.errorMessage) {
      noticeText.textContent = result.errorMessage;
      noticeBar.hidden = false;
    } else {
      noticeBar.hidden = true;
    }

    renderAll();
  }

  function getLandingPeriodMetrics(landing) {
    var m = (landing.metricsByPeriod && landing.metricsByPeriod[state.period]) || {
      impressions: 0, clicks: 0, lpv: 0, spendUsd: 0, leads: 0, pixelLeads: 0, phoneClicks: 0,
      leadSplit: '', crmPrimary: '', crmSub: '', revPrimary: '', revSub: '',
      inWork: 0, invoices: 0, sales: 0, salesConfirmedMin: false, revenueUah: 0, loggedOrderUah: 0
    };
    var ctr = m.impressions > 0 ? (m.clicks / m.impressions) * 100 : 0;
    var cplUsd = m.leads > 0 ? m.spendUsd / m.leads : 0;
    var crPct = m.leads > 0 ? (m.sales / m.leads) * 100 : 0;
    return {
      impressions: m.impressions || 0,
      clicks: m.clicks || 0,
      lpv: m.lpv || 0,
      ctr: ctr,
      spendUsd: m.spendUsd || 0,
      leads: m.leads || 0,
      pixelLeads: m.pixelLeads || 0,
      phoneClicks: m.phoneClicks || 0,
      leadSplit: m.leadSplit || '',
      crmPrimary: m.crmPrimary || '',
      crmSub: m.crmSub || '',
      revPrimary: m.revPrimary || '',
      revSub: m.revSub || '',
      cplUsd: cplUsd,
      inWork: m.inWork || 0,
      invoices: m.invoices || 0,
      sales: m.sales || 0,
      salesConfirmedMin: Boolean(m.salesConfirmedMin),
      crPct: crPct,
      revenueUah: m.revenueUah || 0,
      loggedOrderUah: m.loggedOrderUah || 0
    };
  }

  function formatSpend(usd) {
    return window.BogemiaDataService.formatMoneyFromUsd(usd, state.currency, state.payload.meta);
  }

  function formatRevenue(uah) {
    return window.BogemiaDataService.formatMoneyFromUah(uah, state.currency, state.payload.meta);
  }

  function formatEur(eur) {
    return window.BogemiaDataService.formatMoneyFromEur(eur, state.currency, state.payload.meta);
  }

  function formatCpl(cplUsd) {
    return window.BogemiaDataService.formatCplFromUsd(cplUsd, state.currency, state.payload.meta);
  }

  /* ========================================================================
     3. MODULE 1: KPI CARDS (CLEAN EXECUTIVE VIEW IN UNIFIED EUR)
     ======================================================================== */
  function renderKpis() {
    var data = state.payload;
    var periodMeta = data.periods[state.period];
    var meta = data.meta;
    var rateUsd = meta.exchangeRateUahPerUsd || 41.60;
    var rateEur = meta.exchangeRateUahPerEur || 44.50;
    var targetCpl = meta.targetCplUsd || 8.50;
    var vatMult = getVatMultiplier();
    var vatLabel = state.includeVat ? 'з ПДВ' : 'без ПДВ';

    qs('#periodCaption').textContent = periodMeta.rangeLabel;
    qs('#rateChip').textContent = state.currency === 'USD'
      ? ('1 $ = ' + rateUsd.toFixed(2) + ' ₴')
      : ('1 € = ' + rateEur.toFixed(2) + ' ₴');
    qs('#lastSyncLabel').textContent = 'Оновлено: ' + meta.lastSyncLabel;

    var totals = {
      spendUsd: 0,
      leads: 0,
      pixelLeads: 0,
      phoneClicks: 0,
      b2cLeads: 0,
      b2bLeads: 0,
      sales: 0,
      salesConfirmedMin: false,
      revenueUah: 0,
      loggedOrderUah: 0,
      impressions: 0,
      clicks: 0,
      lpv: 0,
      inWork: 0,
      invoices: 0
    };

    data.landings.forEach(function (l) {
      var m = getLandingPeriodMetrics(l);
      totals.spendUsd += m.spendUsd;
      totals.leads += m.leads;
      totals.pixelLeads += m.pixelLeads;
      totals.phoneClicks += m.phoneClicks;
      if (l.category === 'b2b') totals.b2bLeads += m.leads;
      else totals.b2cLeads += m.leads;
      totals.sales += m.sales;
      if (m.salesConfirmedMin) totals.salesConfirmedMin = true;
      totals.revenueUah += m.revenueUah;
      totals.loggedOrderUah += m.loggedOrderUah;
      totals.impressions += m.impressions;
      totals.clicks += m.clicks;
      totals.lpv += m.lpv;
      totals.inWork += m.inWork;
      totals.invoices += m.invoices;
    });

    var gads = data.googleAdsAccount;
    var g692 = (gads && gads.landingsByPeriod && gads.landingsByPeriod[state.period]) || {
      costUahNet: 0, impressions: 0, clicks: 0, ctrPct: 0, avgCpcUahNet: 0, conversions: 0, cpaUahNet: 0
    };
    var g692CostUah = g692.costUahNet * vatMult;
    var metaSpendUah = totals.spendUsd * rateUsd;
    var combinedSpendUah = metaSpendUah + g692CostUah;

    var crmLive = Boolean(meta.crmLiveConnected) || state.dataSource === 'live';
    var avgCplUsd = totals.leads > 0 ? totals.spendUsd / totals.leads : 0;
    var ctrPct = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;
    var crPct = totals.leads > 0 ? (totals.sales / totals.leads) * 100 : 0;
    var roasRatio = combinedSpendUah > 0 ? totals.revenueUah / combinedSpendUah : 0;
    var drrPct = totals.revenueUah > 0 ? (combinedSpendUah / totals.revenueUah) * 100 : 0;
    var funnelMeta = (data.funnelByPeriod && data.funnelByPeriod[state.period]) || { crmStatusLabel: '15–30 хв · B2C 14 дн.', avgReactionMinutes: null, slaTargetMinutes: 15 };
    var deltas = periodMeta.prevDelta || {};

    var cplDeltaLabel = avgCplUsd <= 0
      ? 'Немає лідів у вікні'
      : (avgCplUsd <= targetCpl
        ? 'У межах цілі'
        : (deltas.cpl || 'Вище цілі'));
    var cplDeltaClass = (avgCplUsd > 0 && avgCplUsd <= targetCpl) ? 'kpi-delta--positive' : 'kpi-delta--warn';

    var card4, card5, card6;
    if (crmLive) {
      var paybackClass = roasRatio >= 5 ? 'kpi-delta--positive' : (roasRatio >= 3 ? 'kpi-delta--neutral' : 'kpi-delta--warn');
      card4 = {
        label: 'Продажі (РН · Купив)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="20 6 9 17 4 12"/></svg>',
        value: totals.sales + ' шт.',
        sub: 'ОП: ' + formatRevenue(totals.revenueUah) + ' · CR ' + crPct.toFixed(1) + '%',
        delta: 'За розхідними накладними',
        deltaClass: 'kpi-delta--positive'
      };
      card5 = {
        label: 'Окупність (ДРР · 1 € → ОП)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        value: '1 : ' + roasRatio.toFixed(1),
        sub: 'ДРР: ' + drrPct.toFixed(1) + '% витрат до ОП',
        delta: roasRatio >= 10 ? 'Топ (≥ 1:10)' : (roasRatio >= 5 ? 'Норма (1:5+)' : 'Критично (< 1:3)'),
        deltaClass: paybackClass,
        accent: true
      };
      card6 = {
        label: 'CTR (Meta / Google 692)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
        value: ctrPct.toFixed(2) + '% / ' + g692.ctrPct.toFixed(1) + '%',
        sub: totals.clicks.toLocaleString('uk-UA') + ' Meta · ' + g692.clicks.toLocaleString('uk-UA') + ' Google 692',
        delta: '5 каналів (IG/FB/G/YT/TT)',
        deltaClass: 'kpi-delta--positive'
      };
    } else {
      var hasPilotSales = totals.sales > 0;
      card4 = {
        label: 'Аванс / Продажі (РН)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="20 6 9 17 4 12"/></svg>',
        value: hasPilotSales ? (totals.sales + '+ РН') : (totals.loggedOrderUah > 0 ? '1 замовл.' : 'Очікує CRM'),
        sub: hasPilotSales
          ? ('Пілот Ferroli: 2 з 4 (50%)' + (totals.loggedOrderUah > 0 ? ' · OKHE: ' + formatRevenue(totals.loggedOrderUah) : ''))
          : (periodMeta.crmPilotNote || 'Чекаємо нову воронку Bitrix24'),
        delta: deltas.sales || 'Очікує Bitrix24 API',
        deltaClass: hasPilotSales ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      };
      card5 = {
        label: 'Окупність (ДРР · 1 € → ОП)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        value: 'Ціль 1 : 5+',
        sub: 'Норма ≤ 20% ДРР · Топ 1 : 10 · Межа 1 : 3',
        delta: 'Без собівартості · ОП з CRM',
        deltaClass: 'kpi-delta--positive',
        accent: true
      };
      card6 = {
        label: 'CTR (Meta / Google 692)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
        value: ctrPct.toFixed(2) + '% / ' + g692.ctrPct.toFixed(1) + '%',
        sub: totals.clicks.toLocaleString('uk-UA') + ' Meta · ' + g692.clicks.toLocaleString('uk-UA') + ' Google 692 кліків',
        delta: deltas.ctr || '2.7x вище старого кабінету',
        deltaClass: 'kpi-delta--positive'
      };
    }

    var cards = [
      {
        label: 'Витрати (Meta + Google 692)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
        value: formatRevenue(combinedSpendUah),
        sub: 'Meta: ' + formatSpend(totals.spendUsd) + ' + 692 (' + vatLabel + '): ' + formatRevenue(g692CostUah),
        delta: state.includeVat ? 'Google ×1.20 ПДВ (для 1С)' : 'Google без ПДВ (чисті)',
        deltaClass: 'kpi-delta--neutral',
        accent: true
      },
      {
        label: 'Вхідні заявки та дзвінки',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        value: totals.leads + ' Meta · ' + totals.phoneClicks + ' дзв.',
        sub: 'Пікселі: ' + totals.pixelLeads + ' · Логи leads.jsonl: ' + (periodMeta.serverLogForms || 0),
        delta: deltas.leads || '60% звернень — дзвінки',
        deltaClass: totals.leads > 0 ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      },
      {
        label: 'Ціна ліда (CPL Meta)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        value: avgCplUsd > 0 ? formatCpl(avgCplUsd) : '—',
        sub: periodMeta.cplNote || 'Контроль ліміту ціни заявки',
        delta: cplDeltaLabel,
        deltaClass: cplDeltaClass
      },
      card4,
      card5,
      card6
    ];

    qs('#kpiGrid').innerHTML = cards.map(function (c) {
      return (
        '<article class="kpi-card' + (c.accent ? ' kpi-card--accent' : '') + '">' +
          '<div class="kpi-top">' +
            '<span class="kpi-label">' + escapeHtml(c.label) + '</span>' +
            '<span class="kpi-icon" aria-hidden="true">' + c.icon + '</span>' +
          '</div>' +
          '<div class="kpi-value">' + escapeHtml(c.value) + '</div>' +
          '<div class="kpi-sub">' + escapeHtml(c.sub) + '</div>' +
          '<span class="kpi-delta ' + c.deltaClass + '">' + escapeHtml(c.delta) + '</span>' +
        '</article>'
      );
    }).join('');

    renderFunnelAndRejections(totals, funnelMeta, combinedSpendUah);
    renderChannelOverview(totals, periodMeta);
  }

  function getVatMultiplier() {
    var vatRate = (state.payload && state.payload.meta && state.payload.meta.googleVatRate) || 0.20;
    return state.includeVat ? (1 + vatRate) : 1.0;
  }

  function renderChannelOverview(totals, periodMeta) {
    var grid = qs('#channelOverviewGrid');
    var gads = state.payload.googleAdsAccount;
    if (!grid || !gads) return;

    var vatMult = getVatMultiplier();
    var vatLabel = state.includeVat ? 'з ПДВ 20%' : 'без ПДВ';
    var gCostUah = gads.totals.costUahNet * vatMult;
    var gCpaUah = gads.totals.costPerConvUahNet * vatMult;
    var g692 = (gads.landingsByPeriod && gads.landingsByPeriod[state.period]) || (gads.landingsByPeriod && gads.landingsByPeriod['14d']) || {
      costUahNet: 7507.63, impressions: 3494, clicks: 317, ctrPct: 9.07, avgCpcUahNet: 23.68, conversions: 1, cpaUahNet: 7507.63
    };
    var g692CostUah = g692.costUahNet * vatMult;
    var g692CpcUah = g692.avgCpcUahNet * vatMult;
    var g692BudgetUah = (gads.landingsActiveBudgetUahNet || 1250) * vatMult;
    var g692BalanceUah = gads.landingsPrepaidBalanceUah || 50990.84;
    var metaCtr = totals.impressions > 0 ? ((totals.clicks / totals.impressions) * 100).toFixed(2) : '0.00';
    var metaLpv = totals.clicks > 0 ? ((totals.lpv / totals.clicks) * 100).toFixed(1) : '0.0';
    var logForms = periodMeta.serverLogForms !== undefined ? periodMeta.serverLogForms : 5;
    var isSubPeriod = state.period === 'today' || state.period === '7d' || state.period === '30d';

    var items = [
      {
        tag: 'Meta Ads · Нові B2C-лендінги (' + periodMeta.label + ')',
        title: 'Кабінет B2C Бойлери (4 активні кампанії)',
        value: formatSpend(totals.spendUsd),
        primaryLabel: totals.leads + ' лідів Meta · ' + totals.clicks.toLocaleString('uk-UA') + ' кліків',
        metaLine: 'CTR ' + metaCtr + '% · LPV ' + metaLpv + '% · Бюджет $56/д',
        statusText: 'Білінг чистий ($116.56 до $150 · 0 збоїв)',
        tone: 'positive'
      },
      {
        tag: 'Google Ads · Нові лендінги (692 · ' + periodMeta.label + ')',
        title: 'Богемія — Бойлери (MCC 515-570-7962)',
        value: formatRevenue(g692CostUah),
        primaryLabel: g692.clicks.toLocaleString('uk-UA') + ' кліків · ' + g692.conversions + ' конв. (tel:)',
        metaLine: 'CTR ' + g692.ctrPct.toFixed(2) + '% · CPC ' + formatRevenue(g692CpcUah) + ' (' + vatLabel + ') · ' + formatRevenue(g692BudgetUah) + '/д',
        statusText: 'Баланс ' + formatRevenue(g692BalanceUah) + ' · 3 активні / 4 пауза (07–22)',
        tone: 'positive'
      },
      {
        tag: 'Google Ads · Основний сайт (715-232-7344)',
        title: 'Bogemia Новий · bogemia.ua (' + (isSubPeriod ? 'зріз 04–16.12' : '04–16.12') + ')',
        value: formatRevenue(gCostUah),
        primaryLabel: gads.totals.conversions + ' конверсій · ' + gads.totals.clicks.toLocaleString('uk-UA') + ' кліків',
        metaLine: 'CPA ' + formatRevenue(gCpaUah) + ' (' + vatLabel + ') · CTR ' + gads.totals.ctrPct.toFixed(2) + '%',
        statusText: 'Увага: низька передоплата + битий URL OKHE 100',
        tone: 'warn'
      },
      {
        tag: 'Логи leads.jsonl та Bitrix24 (' + periodMeta.label + ')',
        title: 'Реальні форми з сайтів + пілот CRM',
        value: (totals.sales > 0 ? (totals.sales + '+ продажі · ') : '') + logForms + ' форм у логах',
        primaryLabel: 'Дзвінки GA4 + 692: ' + totals.phoneClicks + ' · Піксель: ' + totals.pixelLeads,
        metaLine: totals.sales > 0 ? 'Пілот Ferroli: 50% CR (2/4) · OKHE: 27 020 ₴' : 'За ' + periodMeta.label + ' нових форм у leads.jsonl немає',
        statusText: 'Пряме читання leads.jsonl на adm.tools готове',
        tone: 'neutral'
      }
    ];

    grid.innerHTML = items.map(function (c) {
      return (
        '<article class="channel-card channel-card--' + escapeHtml(c.tone) + '">' +
          '<div>' +
            '<div class="channel-card-tag">' + escapeHtml(c.tag) + '</div>' +
            '<h3 class="channel-card-title">' + escapeHtml(c.title) + '</h3>' +
          '</div>' +
          '<div class="channel-card-value">' + escapeHtml(c.value) + '</div>' +
          '<div>' +
            '<div class="channel-card-primary">' + escapeHtml(c.primaryLabel) + '</div>' +
            '<div class="channel-card-meta">' + escapeHtml(c.metaLine) + '</div>' +
          '</div>' +
          '<span class="channel-card-status channel-card-status--' + escapeHtml(c.tone) + '">' + escapeHtml(c.statusText) + '</span>' +
        '</article>'
      );
    }).join('');
  }

  function getGadsCampaignMetrics(c) {
    if (c.metricsByPeriod && c.metricsByPeriod[state.period]) {
      return c.metricsByPeriod[state.period];
    }
    return c;
  }

  function renderGoogleAdsSection() {
    var gads = state.payload.googleAdsAccount;
    if (!gads) return;
    var t = gads.totals;
    var periodMeta = state.payload.periods[state.period] || state.payload.periods['14d'];
    var g692 = (gads.landingsByPeriod && gads.landingsByPeriod[state.period]) || (gads.landingsByPeriod && gads.landingsByPeriod['14d']) || {
      costUahNet: 7507.63, impressions: 3494, clicks: 317, ctrPct: 9.07, avgCpcUahNet: 23.68, conversions: 1, cpaUahNet: 7507.63
    };
    var vatMult = getVatMultiplier();
    var vatShort = state.includeVat ? 'з ПДВ' : 'без ПДВ';

    var vatBtn = qs('#vatToggleBtn');
    if (vatBtn) {
      vatBtn.classList.toggle('is-active', state.includeVat);
      vatBtn.setAttribute('aria-pressed', state.includeVat ? 'true' : 'false');
      vatBtn.textContent = state.includeVat ? '+20% ПДВ (×1.20): Увімк.' : '+20% ПДВ (×1.20): Вимк.';
    }
    var costHead = qs('#gadsCostColHead');
    if (costHead) costHead.textContent = 'Витрати (' + vatShort + ')';
    var cpaHead = qs('#gadsCpaColHead');
    if (cpaHead) cpaHead.textContent = 'CPA (' + vatShort + ')';

    var pill = qs('#gadsAccountPill');
    if (pill) pill.textContent = gads.landingsAccountId + ' (лендінги) + ' + gads.mainAccountId + ' (bogemia.ua)';
    var pBadge = qs('#gadsPeriodBadge');
    if (pBadge) pBadge.textContent = periodMeta.gadsNote || ('Зріз: ' + gads.dateRange);

    var strip = qs('#gadsSummaryStrip');
    if (strip) {
      strip.innerHTML =
        '<div class="gads-stat"><span>692-468-7094 (' + escapeHtml(periodMeta.label) + ' · ' + vatShort + ')</span><strong>' + escapeHtml(formatRevenue(g692.costUahNet * vatMult)) + '</strong></div>' +
        '<div class="gads-stat"><span>Кліки / CTR (692 · ' + escapeHtml(periodMeta.label) + ')</span><strong>' + g692.clicks.toLocaleString('uk-UA') + ' (' + g692.ctrPct.toFixed(2) + '%) · ' + g692.conversions + ' конв.</strong></div>' +
        '<div class="gads-stat"><span>Баланс 692 / Активні</span><strong>' + escapeHtml(formatRevenue(gads.landingsPrepaidBalanceUah || 50990.84)) + ' · ' + (gads.landingsActiveCount || 3) + ' з 7</strong></div>' +
        '<div class="gads-stat"><span>715-232-7344 (' + vatShort + ')</span><strong>' + escapeHtml(formatRevenue(t.costUahNet * vatMult)) + '</strong></div>' +
        '<div class="gads-stat"><span>Конверсії / CPA (715 · ' + vatShort + ')</span><strong>' + t.conversions + ' · ' + escapeHtml(formatRevenue(t.costPerConvUahNet * vatMult)) + '</strong></div>';
    }

    var filtered = (gads.campaigns || []).filter(function (c) {
      return state.gadsGroup === 'all' || c.group === state.gadsGroup;
    });

    var tbody = qs('#gadsBody');
    if (tbody) {
      tbody.innerHTML = filtered.map(function (c) {
        var cm = getGadsCampaignMetrics(c);
        var toneClass = c.tone === 'positive'
          ? 'ai-action-chip--positive'
          : (c.tone === 'warn' ? 'ai-action-chip--warn' : '');
        var pillClass = c.status === 'active' ? 'status-pill--active' : 'status-pill--preparing';
        var costVal = (cm.costUahNet || 0) * vatMult;
        var budgetVal = (c.budgetUahNet || 0) * vatMult;
        var cpaVal = (cm.cpaUahNet || 0) * vatMult;
        var cpaHtml = cm.cpaUahNet > 0
          ? '<span class="cpl-badge ' + (cm.cpaUahNet <= 1000 ? 'cpl-badge--ok' : 'cpl-badge--warn') + '">' + escapeHtml(formatRevenue(cpaVal)) + '</span>'
          : '<span class="cpl-badge cpl-badge--muted">—</span>';

        var clicksHtml = cm.clicks > 0
          ? '<span class="cell-primary">' + cm.clicks.toLocaleString('uk-UA') + '</span><span class="cell-sub">CTR ' + cm.ctrPct.toFixed(2) + '%</span>'
          : '<span class="cell-sub">—</span>';

        var budgetHtml = escapeHtml(formatRevenue(budgetVal));
        var spendHtml = cm.costUahNet > 0 ? escapeHtml(formatRevenue(costVal)) : '0';

        return (
          '<tr style="cursor:default;">' +
            '<td><div class="cell-landing-name">' + escapeHtml(c.name) + '</div><div class="cell-sub">' + escapeHtml(c.type) + '</div></td>' +
            '<td><span class="status-pill ' + pillClass + '">' + escapeHtml(c.statusLabel) + '</span></td>' +
            '<td class="num"><span class="cell-primary">' + budgetHtml + '</span></td>' +
            '<td class="num"><span class="cell-primary">' + spendHtml + '</span></td>' +
            '<td class="num">' + clicksHtml + '</td>' +
            '<td class="num"><span class="cell-primary">' + cm.conversions + '</span>' + (c.convValueUah > 0 ? '<span class="cell-sub">' + escapeHtml(formatRevenue(c.convValueUah)) + '</span>' : '') + '</td>' +
            '<td class="num">' + cpaHtml + '</td>' +
            '<td><span class="ai-action-chip ' + toneClass + '">' + escapeHtml(c.verdict) + '</span></td>' +
          '</tr>'
        );
      }).join('');
    }

    var mob = qs('#mobileGadsList');
    if (mob) {
      mob.innerHTML = filtered.map(function (c) {
        var cm = getGadsCampaignMetrics(c);
        var toneClass = c.tone === 'positive'
          ? 'ai-action-chip--positive'
          : (c.tone === 'warn' ? 'ai-action-chip--warn' : '');
        var pillClass = c.status === 'active' ? 'status-pill--active' : 'status-pill--preparing';
        var costVal = (cm.costUahNet || 0) * vatMult;
        var cpaVal = (cm.cpaUahNet || 0) * vatMult;
        return (
          '<article class="mobile-landing-card" style="cursor:default;">' +
            '<div class="mlc-top">' +
              '<div><h3 class="mlc-title">' + escapeHtml(c.name) + '</h3><div class="cell-sub">' + escapeHtml(c.type) + '</div></div>' +
              '<span class="status-pill ' + pillClass + '">' + escapeHtml(c.statusLabel) + '</span>' +
            '</div>' +
            '<div class="mlc-grid">' +
              '<div class="mlc-stat"><span>Витрати (' + escapeHtml(vatShort) + ')</span><strong>' + (cm.costUahNet > 0 ? escapeHtml(formatRevenue(costVal)) : '0') + '</strong></div>' +
              '<div class="mlc-stat"><span>Кліки / CTR</span><strong>' + (cm.clicks > 0 ? cm.clicks.toLocaleString('uk-UA') + ' (' + cm.ctrPct.toFixed(1) + '%)' : '—') + '</strong></div>' +
              '<div class="mlc-stat"><span>Конверсії</span><strong>' + cm.conversions + ' шт.</strong></div>' +
              '<div class="mlc-stat"><span>CPA (' + escapeHtml(vatShort) + ')</span><strong>' + (cm.cpaUahNet > 0 ? escapeHtml(formatRevenue(cpaVal)) : '—') + '</strong></div>' +
            '</div>' +
            '<div class="mlc-bottom"><span class="ai-action-chip ' + toneClass + '">' + escapeHtml(c.verdict) + '</span></div>' +
          '</article>'
        );
      }).join('');
    }

    var alertsBox = qs('#gadsAlertsBox');
    if (alertsBox && gads.alerts && gads.alerts.length) {
      alertsBox.innerHTML =
        '<p class="gads-alerts-title">Діагностика акаунтів Google Ads (' + escapeHtml(gads.autoTagging) + ')</p>' +
        '<ul class="gads-alerts-list">' +
          gads.alerts.map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; }).join('') +
        '</ul>';
    }
  }

  /* ========================================================================
     4. MODULE 2: LANDING REGISTRY MATRIX
     ======================================================================== */
  function matchesSegment(landing, segment) {
    var segs = landing.segments || [landing.category || 'b2c'];
    if (segment === 'all') return true;
    if (segment === 'active_ads') return landing.status === 'active' || landing.status === 'launch';
    if (segment === 'ready_live') return landing.status === 'launching' || landing.status === 'ready';
    if (segment === 'b2c') return segs.indexOf('b2c') !== -1;
    if (segment === 'b2b2c') return segs.indexOf('b2b2c') !== -1;
    if (segment === 'b2b') return segs.indexOf('b2b') !== -1;
    return true;
  }

  function updateSegmentCounts() {
    var landings = state.payload.landings;
    var segments = ['all', 'active_ads', 'ready_live', 'b2c', 'b2b2c', 'b2b'];
    segments.forEach(function (seg) {
      var cnt = landings.filter(function (l) { return matchesSegment(l, seg); }).length;
      var el = qs('[data-count-for="' + seg + '"]');
      if (el) el.textContent = String(cnt);
    });
    qs('#pipelineCapacityPill').textContent = landings.length + ' сторінок у системі · Масштаб до ' + state.payload.meta.pipelineTargetSlots + '+';
  }

  function getFilteredAndSortedLandings() {
    var list = state.payload.landings.filter(function (l) {
      if (!matchesSegment(l, state.segment)) return false;
      if (state.channel !== 'all' && l.channels.indexOf(state.channel) === -1) return false;
      if (state.stepFilter !== 'all') {
        var keys = l.marketingStepKeys || [];
        if (keys.indexOf(state.stepFilter) === -1) return false;
      }
      if (state.status !== 'all' && l.status !== state.status) return false;
      if (state.search) {
        var q = state.search.toLowerCase();
        var hay = (l.name + ' ' + l.subtitle + ' ' + l.domain + ' ' + l.wave + ' ' + l.categoryLabel).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sortKey !== 'default') {
      var dir = state.sortDir === 'asc' ? 1 : -1;
      list = list.slice().sort(function (a, b) {
        var ma = getLandingPeriodMetrics(a);
        var mb = getLandingPeriodMetrics(b);
        var va, vb;
        switch (state.sortKey) {
          case 'name': return a.name.localeCompare(b.name, 'uk') * dir;
          case 'status': return a.statusLabel.localeCompare(b.statusLabel, 'uk') * dir;
          case 'budget': va = a.dailyBudgetUsd; vb = b.dailyBudgetUsd; break;
          case 'spend': va = ma.spendUsd; vb = mb.spendUsd; break;
          case 'ctr': va = ma.ctr; vb = mb.ctr; break;
          case 'leads': va = ma.leads; vb = mb.leads; break;
          case 'cpl':
            va = ma.cplUsd > 0 ? ma.cplUsd : 99999;
            vb = mb.cplUsd > 0 ? mb.cplUsd : 99999;
            break;
          case 'sales': va = ma.sales || (ma.loggedOrderUah > 0 ? 1 : 0); vb = mb.sales || (mb.loggedOrderUah > 0 ? 1 : 0); break;
          case 'revenue': va = ma.revenueUah || ma.loggedOrderUah; vb = mb.revenueUah || mb.loggedOrderUah; break;
          default: return 0;
        }
        return (va - vb) * dir;
      });
    }
    return list;
  }

  function renderMatrix() {
    updateSegmentCounts();
    var list = getFilteredAndSortedLandings();
    var tbody = qs('#matrixBody');
    var mobileList = qs('#mobileMatrixList');
    var emptyEl = qs('#matrixEmpty');
    var targetCpl = state.payload.meta.targetCplUsd;

    qsa('#matrixTable th.sortable').forEach(function (th) {
      th.classList.toggle('sort-active', th.getAttribute('data-sort') === state.sortKey);
    });

    if (list.length === 0) {
      tbody.innerHTML = '';
      mobileList.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    tbody.innerHTML = list.map(function (l) {
      var m = getLandingPeriodMetrics(l);
      var hasActivity = m.spendUsd > 0 || m.leads > 0;

      var cplHtml = '<span class="cpl-badge cpl-badge--muted">—</span>';
      if (m.cplUsd > 0) {
        var cplClass = m.cplUsd <= targetCpl ? 'cpl-badge--ok' : 'cpl-badge--warn';
        cplHtml = '<span class="cpl-badge ' + cplClass + '">' + escapeHtml(formatCpl(m.cplUsd)) + '</span>';
      }

      var channelsHtml = l.channels.map(function (ch) {
        return '<span class="channel-chip">' + escapeHtml(ch) + '</span>';
      }).join('');

      var budgetLabel = (l.status === 'preparing' || l.status === 'backlog' || l.status === 'launching' || l.status === 'ready')
        ? 'План ' + formatSpend(l.dailyBudgetUsd)
        : formatSpend(l.dailyBudgetUsd);

      var aiToneClass = l.aiTone === 'positive'
        ? 'ai-action-chip--positive'
        : (l.aiTone === 'warn' ? 'ai-action-chip--warn' : '');

      var crmCellHtml;
      if (m.crmPrimary) {
        crmCellHtml = '<span class="cell-primary">' + escapeHtml(m.crmPrimary) + '</span><span class="cell-sub">' + escapeHtml(m.crmSub) + '</span>';
      } else if (hasActivity) {
        crmCellHtml = '<span class="cell-primary">' + m.sales + ' продажів</span><span class="cell-sub">У роботі: ' + m.inWork + ' · КП: ' + m.invoices + '</span>';
      } else {
        crmCellHtml = '<span class="cell-sub">' + escapeHtml(m.leadSplit || '—') + '</span>';
      }

      var revCellHtml;
      if (m.revenueUah > 0) {
        revCellHtml = '<span class="cell-primary">' + escapeHtml(formatRevenue(m.revenueUah)) + '</span><span class="cell-sub">CR ' + m.crPct.toFixed(1) + '%</span>';
      } else if (m.loggedOrderUah > 0) {
        revCellHtml = '<span class="cell-primary">' + escapeHtml(formatRevenue(m.loggedOrderUah)) + '</span><span class="cell-sub">' + escapeHtml(m.revSub || 'Замовлення в логу') + '</span>';
      } else if (m.revPrimary) {
        revCellHtml = '<span class="cell-primary">' + escapeHtml(m.revPrimary) + '</span><span class="cell-sub">' + escapeHtml(m.revSub) + '</span>';
      } else {
        revCellHtml = '<span class="cell-sub">—</span>';
      }

      var expandBtn = qs('#toggleInlineChannelsBtn');
      if (expandBtn) {
        expandBtn.setAttribute('aria-pressed', state.inlineChannelsExpanded ? 'true' : 'false');
        var sp = expandBtn.querySelector('span');
        if (sp) sp.textContent = state.inlineChannelsExpanded ? 'Згорнути канали' : 'Розгорнути канали';
      }

      var subRowsHtml = '';
      if (state.inlineChannelsExpanded && (hasActivity || (l.gadsPeriodTotals && l.gadsPeriodTotals[state.period]))) {
        var vatMult = getVatMultiplier();
        var vatShort = state.includeVat ? 'з ПДВ' : 'без ПДВ';
        var gp = (l.gadsPeriodTotals && l.gadsPeriodTotals[state.period]) || { costUahNet: 0, clicks: 0, ctrPct: 0, conv: 0 };
        var gCost = gp.costUahNet * vatMult;
        var gCpa = gp.conv > 0 ? formatRevenue(gCost / gp.conv) : '—';
        subRowsHtml +=
          '<tr class="channel-subrow">' +
            '<td><div class="subrow-indent"><strong>Instagram + Facebook (Meta)</strong><span class="cell-sub">Роздільний спліт IG/FB стартує з 4 нових сайтів</span></div></td>' +
            '<td><span class="cell-sub">' + escapeHtml(l.marketingStep || 'Крок 1') + '</span></td>' +
            '<td><span class="channel-chip">IG</span> <span class="channel-chip">FB</span></td>' +
            '<td class="num"><span class="cell-sub">' + escapeHtml(formatSpend(l.dailyBudgetUsd)) + '</span></td>' +
            '<td class="num"><strong>' + escapeHtml(formatSpend(m.spendUsd)) + '</strong></td>' +
            '<td class="num"><span>' + m.clicks.toLocaleString('uk-UA') + '</span><span class="cell-sub">CTR ' + m.ctr.toFixed(2) + '%</span></td>' +
            '<td class="num"><span>' + m.leads + ' Meta</span></td>' +
            '<td class="num"><span>' + (m.cplUsd > 0 ? escapeHtml(formatCpl(m.cplUsd)) : '—') + '</span></td>' +
            '<td class="num"><span class="cell-sub">Піксель: ' + m.pixelLeads + '</span></td>' +
            '<td class="num"><span class="cell-sub">LPV: ' + m.lpv + '</span></td>' +
            '<td><span class="cell-sub">Живі дані Meta</span></td>' +
          '</tr>' +
          '<tr class="channel-subrow">' +
            '<td><div class="subrow-indent"><strong>Google Пошук (692-468-7094)</strong><span class="cell-sub">Графік 07:00–22:00 · ' + vatShort + '</span></div></td>' +
            '<td><span class="cell-sub">Пошук · ' + escapeHtml(state.payload.periods[state.period].label) + '</span></td>' +
            '<td><span class="channel-chip">Google</span></td>' +
            '<td class="num"><span class="cell-sub">692 (акт.)</span></td>' +
            '<td class="num"><strong>' + (gp.costUahNet > 0 ? escapeHtml(formatRevenue(gCost)) : '0') + '</strong></td>' +
            '<td class="num"><span>' + (gp.clicks > 0 ? gp.clicks.toLocaleString('uk-UA') : '0') + '</span><span class="cell-sub">' + (gp.clicks > 0 ? ('CTR ' + gp.ctrPct.toFixed(1) + '%') : '—') + '</span></td>' +
            '<td class="num"><span>' + gp.conv + ' конв.</span></td>' +
            '<td class="num"><span>' + gCpa + '</span></td>' +
            '<td class="num"><span class="cell-sub">GA4 цілі OK</span></td>' +
            '<td class="num"><span class="cell-sub">×1.20 для 1С</span></td>' +
            '<td><span class="cell-sub">Живі дані 692</span></td>' +
          '</tr>';
      }

      return (
        '<tr data-landing-id="' + escapeHtml(l.id) + '" tabindex="0">' +
          '<td>' +
            '<div class="cell-landing-name">' + escapeHtml(l.name) + '</div>' +
            '<div class="cell-landing-meta">' +
              '<a class="domain-link" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.domain) + '</a>' +
              '<span class="wave-tag">' + escapeHtml(l.wave) + '</span>' +
              '<span class="wave-tag">' + escapeHtml((l.segments || [l.category]).map(function (s) { return s.toUpperCase(); }).join('/')) + '</span>' +
            '</div>' +
          '</td>' +
          '<td><span class="status-pill status-pill--' + escapeHtml(l.status) + '">' + escapeHtml(l.statusLabel) + '</span>' + (l.marketingStep ? '<span class="cell-sub">' + escapeHtml(l.marketingStep) + '</span>' : '') + '</td>' +
          '<td><div class="channels-stack">' + channelsHtml + '</div></td>' +
          '<td class="num"><span class="cell-primary">' + escapeHtml(budgetLabel) + '</span></td>' +
          '<td class="num"><span class="cell-primary">' + (hasActivity ? escapeHtml(formatSpend(m.spendUsd)) : '—') + '</span></td>' +
          '<td class="num">' +
            (hasActivity
              ? '<span class="cell-primary">' + m.clicks.toLocaleString('uk-UA') + '</span><span class="cell-sub">CTR ' + m.ctr.toFixed(2) + '%</span>'
              : '<span class="cell-sub">' + (l.status === 'ready' ? 'Очікує деплою' : 'Очікує старту') + '</span>') +
          '</td>' +
          '<td class="num col-wide-sub">' +
            (hasActivity
              ? '<span class="cell-primary">' + m.leads + ' Meta</span><span class="cell-sub">' + escapeHtml(m.leadSplit) + '</span>'
              : '<span class="cell-sub">—</span>') +
          '</td>' +
          '<td class="num">' + cplHtml + '</td>' +
          '<td class="num col-funnel-sub">' + crmCellHtml + '</td>' +
          '<td class="num">' + revCellHtml + '</td>' +
          '<td><span class="ai-action-chip ' + aiToneClass + '">' + escapeHtml(l.aiAction) + '</span></td>' +
        '</tr>' + subRowsHtml
      );
    }).join('');

    mobileList.innerHTML = list.map(function (l) {
      var m = getLandingPeriodMetrics(l);
      var hasActivity = m.spendUsd > 0 || m.leads > 0;
      var aiToneClass = l.aiTone === 'positive'
        ? 'ai-action-chip--positive'
        : (l.aiTone === 'warn' ? 'ai-action-chip--warn' : '');
      var mobCrm = m.crmPrimary || (hasActivity ? (m.sales + ' шт.') : '—');
      var mobRev = m.revenueUah > 0
        ? formatRevenue(m.revenueUah)
        : (m.loggedOrderUah > 0 ? formatRevenue(m.loggedOrderUah) : (m.revPrimary || '—'));
      var mobSubHtml = '';
      if (state.inlineChannelsExpanded && (hasActivity || (l.gadsPeriodTotals && l.gadsPeriodTotals[state.period]))) {
        var gpMob = (l.gadsPeriodTotals && l.gadsPeriodTotals[state.period]) || { costUahNet: 0, clicks: 0, ctrPct: 0, conv: 0 };
        var gCostMob = gpMob.costUahNet * getVatMultiplier();
        mobSubHtml =
          '<div class="mob-channel-sublist">' +
            '<div class="mob-ch-row"><span><strong>IG + FB (Meta)</strong></span><span class="mono">' + escapeHtml(formatSpend(m.spendUsd)) + ' · ' + m.clicks + ' кл. · ' + m.leads + ' лід.</span></div>' +
            '<div class="mob-ch-row"><span><strong>Google 692</strong></span><span class="mono">' + (gpMob.costUahNet > 0 ? escapeHtml(formatRevenue(gCostMob)) : '0') + ' · ' + gpMob.clicks + ' кл. · ' + gpMob.conv + ' конв.</span></div>' +
          '</div>';
      }
      return (
        '<article class="mobile-landing-card" data-landing-id="' + escapeHtml(l.id) + '">' +
          '<div class="mlc-top">' +
            '<div>' +
              '<h3 class="mlc-title">' + escapeHtml(l.name) + '</h3>' +
              '<div class="cell-landing-meta">' +
                '<a class="domain-link" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.domain) + '</a>' +
                '<span class="wave-tag">' + escapeHtml(l.wave) + '</span>' +
              '</div>' +
            '</div>' +
            '<span class="status-pill status-pill--' + escapeHtml(l.status) + '">' + escapeHtml(l.statusLabel) + '</span>' +
          '</div>' +
          '<div class="mlc-grid">' +
            '<div class="mlc-stat"><span>Витрачено / Бюджет</span><strong>' + (hasActivity ? escapeHtml(formatSpend(m.spendUsd)) : 'План ' + escapeHtml(formatSpend(l.dailyBudgetUsd)) + '/д') + '</strong></div>' +
            '<div class="mlc-stat"><span>Ліди Meta / CPL</span><strong>' + (hasActivity ? m.leads + ' · ' + escapeHtml(formatCpl(m.cplUsd)) : (l.status === 'ready' ? 'Превʼю (0 €)' : 'Готова до запуску')) + '</strong></div>' +
            '<div class="mlc-stat"><span>Статус CRM / Логи</span><strong>' + escapeHtml(mobCrm) + '</strong></div>' +
            '<div class="mlc-stat"><span>Орієнтир / Замовл.</span><strong>' + escapeHtml(mobRev) + '</strong></div>' +
          '</div>' +
          mobSubHtml +
          '<div class="mlc-bottom">' +
            '<span class="ai-action-chip ' + aiToneClass + '">' + escapeHtml(l.aiAction) + '</span>' +
            '<span class="mlc-open">Деталі &rarr;</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ========================================================================
     5. MODULE 3: DRILL-DOWN DRAWER
     ======================================================================== */
  function renderDailyComboSvg(series, currency, meta) {
    if (!series || series.length === 0) {
      return '<div class="drawer-note">Для цієї сторінки рекламний трафік ще не ввімкнено — поденний графік зʼявиться автоматично в день старту кампанії.</div>';
    }
    var w = 660;
    var h = 190;
    var padL = 36;
    var padR = 16;
    var padT = 18;
    var padB = 28;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    var maxSpend = Math.max.apply(null, series.map(function (d) {
      return window.BogemiaDataService.convertUsdTo(d.spendUsd, currency, meta);
    }).concat([10]));
    var maxLeads = Math.max.apply(null, series.map(function (d) { return d.leads; }).concat([4]));

    var stepX = plotW / series.length;
    var barW = Math.min(20, stepX * 0.48);

    var gridLines = [0, 0.5, 1].map(function (f) {
      var y = padT + plotH * (1 - f);
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e5e7eb" stroke-width="1"/>';
    }).join('');

    var barsAndLabels = series.map(function (d, idx) {
      var cx = padL + idx * stepX + stepX / 2;
      var leadH = (d.leads / maxLeads) * (plotH * 0.85);
      var leadY = padT + plotH - leadH;
      var saleH = (d.sales / maxLeads) * (plotH * 0.85);
      var saleY = padT + plotH - saleH;
      var labelShow = series.length <= 8 || idx % 2 === 0 || idx === series.length - 1;

      return (
        '<g class="chart-col" data-idx="' + idx + '">' +
          '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + leadY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(2, leadH).toFixed(1) + '" rx="3" fill="#d7ddd2"/>' +
          (d.sales > 0 ? '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + saleY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(2, saleH).toFixed(1) + '" rx="3" fill="#166534"/>' : '') +
          (labelShow ? '<text x="' + cx.toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="10" fill="#6c736e" font-family="JetBrains Mono, monospace">' + escapeHtml(d.date) + '</text>' : '') +
        '</g>'
      );
    }).join('');

    var linePoints = series.map(function (d, idx) {
      var cx = padL + idx * stepX + stepX / 2;
      var spendVal = window.BogemiaDataService.convertUsdTo(d.spendUsd, currency, meta);
      var y = padT + plotH - (spendVal / (maxSpend * 1.15)) * plotH;
      return cx.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');

    var dots = series.map(function (d, idx) {
      var cx = padL + idx * stepX + stepX / 2;
      var spendVal = window.BogemiaDataService.convertUsdTo(d.spendUsd, currency, meta);
      var y = padT + plotH - (spendVal / (maxSpend * 1.15)) * plotH;
      return '<circle cx="' + cx.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.2" fill="#191d1a" stroke="#ffffff" stroke-width="1.2"/>';
    }).join('');

    return (
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Поденна динаміка витрат, лідів і продажів">' +
        gridLines +
        barsAndLabels +
        '<polyline fill="none" stroke="#191d1a" stroke-width="2" points="' + linePoints + '"/>' +
        dots +
      '</svg>' +
      '<div class="chart-legend" style="margin-top:8px;">' +
        '<span class="leg-item"><i class="leg-line leg-line--dark"></i> Витрати (' + escapeHtml(currency) + ')</span>' +
        '<span class="leg-item"><span style="width:10px;height:10px;background:#d7ddd2;display:inline-block;border-radius:2px;"></span> Ліди (шт.)</span>' +
        '<span class="leg-item"><span style="width:10px;height:10px;background:#166534;display:inline-block;border-radius:2px;"></span> Продажі Bitrix24</span>' +
      '</div>'
    );
  }

  function openDrawer(landingId) {
    var landing = state.payload.landings.find(function (l) { return l.id === landingId; });
    if (!landing) return;
    state.activeLandingId = landingId;

    var m = getLandingPeriodMetrics(landing);
    var hasActivity = m.spendUsd > 0 || m.leads > 0;
    var rate = state.payload.meta.exchangeRateUahPerUsd;

    qs('#drawerBadges').innerHTML =
      '<span class="status-pill status-pill--' + escapeHtml(landing.status) + '">' + escapeHtml(landing.statusLabel) + '</span>' +
      (landing.marketingStep ? '<span class="wave-tag wave-tag--yellow">' + escapeHtml(landing.marketingStep) + '</span>' : '') +
      '<span class="wave-tag">' + escapeHtml(landing.wave) + '</span>' +
      '<span class="wave-tag">' + escapeHtml(landing.categoryLabel) + '</span>';

    qs('#drawerTitle').textContent = landing.name + ' — ' + landing.subtitle;
    var domainEl = qs('#drawerDomainLink');
    domainEl.textContent = landing.domain + ' ↗';
    domainEl.href = landing.url;
    qs('#drawerNote').textContent = landing.dataNote || '';

    var drawerCrmVal = m.crmPrimary || (hasActivity ? (m.sales + ' шт.') : '0');
    var drawerRevVal = m.revenueUah > 0
      ? formatRevenue(m.revenueUah)
      : (m.loggedOrderUah > 0 ? formatRevenue(m.loggedOrderUah) : (m.revPrimary || '—'));

    var kpisHtml =
      '<div class="drawer-kpi-grid">' +
        '<div class="drawer-kpi-box"><span>Витрати (' + escapeHtml(state.payload.periods[state.period].label) + ')</span><strong>' + (hasActivity ? escapeHtml(formatSpend(m.spendUsd)) : 'План ' + escapeHtml(formatSpend(landing.dailyBudgetUsd)) + '/д') + '</strong></div>' +
        '<div class="drawer-kpi-box"><span>Кліки / CTR (Meta)</span><strong>' + (hasActivity ? m.clicks.toLocaleString('uk-UA') + ' (' + m.ctr.toFixed(2) + '%)' : '0') + '</strong></div>' +
        '<div class="drawer-kpi-box"><span>Ліди Meta / CPL</span><strong>' + (hasActivity ? m.leads + ' · ' + (m.cplUsd > 0 ? escapeHtml(formatCpl(m.cplUsd)) : '—') : '0') + '</strong></div>' +
        '<div class="drawer-kpi-box"><span>Піксель / Дзвінки</span><strong>' + (hasActivity ? (m.pixelLeads + ' форм · ' + m.phoneClicks + ' дзв.') : '0') + '</strong></div>' +
        '<div class="drawer-kpi-box"><span>Статус CRM / Логи</span><strong>' + escapeHtml(drawerCrmVal) + '</strong></div>' +
        '<div class="drawer-kpi-box"><span>Орієнтир / Замовлення</span><strong>' + escapeHtml(drawerRevVal) + '</strong></div>' +
      '</div>';

    var aiBannerHtml =
      '<div class="drawer-ai-banner">' +
        '<span><strong>AI-рекомендація:</strong> ' + escapeHtml(landing.aiAction) + '</span>' +
        '<span class="mono">Бюджет: ' + escapeHtml(formatSpend(landing.dailyBudgetUsd)) + '/день</span>' +
      '</div>';

    var chartSectionHtml =
      '<section class="drawer-section">' +
        '<h3>Динаміка витрат і лідів за контрольними зрізами Meta</h3>' +
        (landing.dailySeriesNote ? '<p class="cell-sub" style="margin:-4px 0 10px;">' + escapeHtml(landing.dailySeriesNote) + '</p>' : '') +
        renderDailyComboSvg(landing.dailySeries, state.currency, state.payload.meta) +
      '</section>';

    var creativesRows = (landing.creatives && landing.creatives.length > 0)
      ? landing.creatives.map(function (c) {
          var freqClass = c.status === 'burnout' ? 'freq-pill--burnout' : (c.status === 'watch' ? 'freq-pill--watch' : 'freq-pill--fresh');
          return (
            '<tr>' +
              '<td><strong>' + escapeHtml(c.name) + '</strong></td>' +
              '<td>' + escapeHtml(c.channel) + '</td>' +
              '<td class="num mono">' + (c.spendUsd > 0 ? escapeHtml(formatSpend(c.spendUsd)) : '—') + '</td>' +
              '<td class="num"><span class="freq-pill ' + freqClass + '">' + (c.frequency > 0 ? c.frequency.toFixed(2) : '—') + '</span></td>' +
              '<td class="num mono">' + (c.ctr > 0 ? c.ctr.toFixed(2) + '%' : '—') + '</td>' +
              '<td class="num mono">' + (c.leads > 0 ? c.leads : '—') + '</td>' +
              '<td class="num mono">' + (c.cplUsd > 0 ? escapeHtml(formatCpl(c.cplUsd)) : '—') + '</td>' +
              '<td><span class="freq-pill ' + freqClass + '">' + escapeHtml(c.statusLabel) + '</span></td>' +
            '</tr>'
          );
        }).join('')
      : '<tr><td colspan="8" class="cell-sub">Список креативів буде додано після завершення підготовчого спринту.</td></tr>';

    var creativesSectionHtml =
      '<section class="drawer-section">' +
        '<h3>Креативи, витрати та контроль вигорання (поріг Frequency > ' + state.payload.meta.burnoutFrequencyThreshold.toFixed(1) + ')</h3>' +
        '<div class="drawer-table-wrap">' +
          '<table class="creatives-table">' +
            '<thead><tr><th>Відеоролик / хук</th><th>Канал</th><th class="num">Витрати</th><th class="num">Freq</th><th class="num">CTR</th><th class="num">Ліди</th><th class="num">CPL</th><th>Статус</th></tr></thead>' +
            '<tbody>' + creativesRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>';

    var qa = landing.quizAnalytics || { primaryTitle: 'Дані анкети', primaryItems: [], secondaryTitle: 'Сценарії', secondaryItems: [] };
    function renderBars(items) {
      return (items || []).map(function (it) {
        return (
          '<div>' +
            '<div class="bar-stat-top"><span>' + escapeHtml(it.label) + '</span><strong>' + it.share + '%' + (it.count > 0 ? ' (' + it.count + ')' : '') + '</strong></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + it.share + '%"></div></div>' +
            (it.note ? '<div class="bar-stat-note">' + escapeHtml(it.note) + '</div>' : '') +
          '</div>'
        );
      }).join('');
    }

    var quizSectionHtml =
      '<section class="drawer-section">' +
        '<h3>Аналітика відповідей квізу / B2B-анкети</h3>' +
        '<div class="quiz-two-col">' +
          '<div><p class="cell-sub" style="margin:0 0 8px;font-weight:600;color:#191d1a;">' + escapeHtml(qa.primaryTitle) + '</p><div class="bar-stat-list">' + renderBars(qa.primaryItems) + '</div></div>' +
          '<div><p class="cell-sub" style="margin:0 0 8px;font-weight:600;color:#191d1a;">' + escapeHtml(qa.secondaryTitle) + '</p><div class="bar-stat-list">' + renderBars(qa.secondaryItems) + '</div></div>' +
        '</div>' +
      '</section>';

    var regionsHtml = (landing.regionalSplit && landing.regionalSplit.length > 0)
      ? '<section class="drawer-section">' +
          '<h3>Регіональна ефективність (TOP-4 міста vs Решта України)</h3>' +
          '<div class="regions-grid">' +
            landing.regionalSplit.map(function (r) {
              return (
                '<div class="region-card ' + (r.highlight ? 'region-card--highlight' : '') + '">' +
                  '<h4>' + escapeHtml(r.label) + '</h4>' +
                  '<div class="region-stats">' +
                    '<span>Частка: <strong>' + r.sharePct + '%</strong>' + (r.spendUsd > 0 ? ' (' + escapeHtml(formatSpend(r.spendUsd)) + ')' : '') + '</span>' +
                    '<span>CTR: <strong>' + (r.ctrPct > 0 ? r.ctrPct.toFixed(2) + '%' : '—') + '</strong></span>' +
                    '<span>Ліди / CPL: <strong>' + (r.leads > 0 ? (r.leads + ' · ' + escapeHtml(formatCpl(r.cplUsd))) : '0') + '</strong></span>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    qs('#drawerBody').innerHTML = kpisHtml + aiBannerHtml + chartSectionHtml + creativesSectionHtml + quizSectionHtml + regionsHtml;

    qs('#drawerBackdrop').hidden = false;
    qs('#landingDrawer').hidden = false;
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    state.activeLandingId = null;
    qs('#landingDrawer').hidden = true;
    qs('#drawerBackdrop').hidden = true;
    document.body.classList.remove('drawer-open');
  }

  /* ========================================================================
     6. MODULE 4: 6-STAGE EXECUTIVE SALES FUNNEL & CRITICAL ALERTS
     ======================================================================== */
  function renderFunnelAndRejections(totals, funnelMeta, combinedSpendUah) {
    var crmLive = Boolean(state.payload.meta.crmLiveConnected) || state.dataSource === 'live';
    qs('#slaValue').textContent = crmLive && funnelMeta.avgReactionMinutes
      ? funnelMeta.avgReactionMinutes + ' хв'
      : (funnelMeta.crmStatusLabel || '15–30 хв · B2C 14 дн.');

    var totalTouches = totals.leads + totals.phoneClicks;
    var spendForStage = combinedSpendUah || (totals.spendUsd * (state.payload.meta.exchangeRateUahPerUsd || 41.60));
    var baseUnitUah = totalTouches > 0 ? (spendForStage / totalTouches) : 0;
    var costLead = baseUnitUah > 0 ? formatRevenue(baseUnitUah) : '—';
    var costContact = baseUnitUah > 0 ? formatRevenue(baseUnitUah / 0.80) : '—';
    var costCa = baseUnitUah > 0 ? formatRevenue(baseUnitUah / (0.80 * 0.80)) : '—';
    var costPotential = baseUnitUah > 0 ? formatRevenue(baseUnitUah / (0.80 * 0.80 * 0.50)) : '—';
    var costDeposit = baseUnitUah > 0 ? formatRevenue(baseUnitUah / (0.80 * 0.80 * 0.50 * 0.45)) : '—';
    var costCac = baseUnitUah > 0 ? formatRevenue(baseUnitUah / (0.80 * 0.80 * 0.50 * 0.33)) : '—';
    var pilotSales = totals.sales || 0;

    var stages = [
      {
        name: '1. Заявка (форми + дзвінки + месенджери)',
        countLabel: (totalTouches > 0 ? (totalTouches + ' зверн.') : '0') + ' · ' + costLead,
        note: 'Meta: ' + totals.leads + ' · Дзв. GA4+692: ' + totals.phoneClicks + ' · Факт ціна заявки',
        pct: 100,
        green: false
      },
      {
        name: '2. Сконтактував (живий діалог · норма ≥ 75–80%)',
        countLabel: (pilotSales > 0 ? '4 / 4 (пілот)' : 'Очікує Bitrix24') + ' · ~' + costContact,
        note: 'Орієнтир ціни контакту (при 80%) · Реалізація: очікуємо доступ Bitrix24',
        pct: pilotSales > 0 ? 84 : 78,
        green: false
      },
      {
        name: '3. ЦА (Кваліфікований · B2C / B2B2C / B2B)',
        countLabel: (pilotSales > 0 ? '100% ЦА (пілот)' : 'Очікує Bitrix24') + ' · ~' + costCa,
        note: 'Норма ≥ 80% (критика ≤ 60%) · Орієнтир ціни ЦА · Очікуємо доступ Bitrix24',
        pct: pilotSales > 0 ? 72 : 64,
        green: false
      },
      {
        name: '4. Потенційний (підбір + світлофор якості)',
        countLabel: 'Очікує Bitrix24 · ~' + costPotential,
        note: 'Норма ≥ 50% від ЦА · Орієнтир ціни потенційного · Очікуємо доступ Bitrix24',
        pct: pilotSales > 0 ? 56 : 48,
        green: false
      },
      {
        name: '5. Аванс / Гарантійний платіж (факт надходження)',
        countLabel: (totals.loggedOrderUah > 0 ? '1 замовл. (лог)' : 'Очікує Bitrix24') + ' · ~' + costDeposit,
        note: 'Випереджальний KPI · Очікуємо доступ Bitrix24 та єдиний термін',
        pct: pilotSales > 0 ? 40 : 32,
        green: false
      },
      {
        name: '6. Купив (проведена розхідна накладна — РН)',
        countLabel: (pilotSales > 0 ? (pilotSales + '+ РН') : 'Очікує Bitrix24') + ' · CAC ~' + costCac,
        note: 'Норма 33% (критика ≤ 20%) · Ціна клієнта CAC + повернення в CAPI (очікуємо доступ)',
        pct: pilotSales > 0 ? 28 : 18,
        green: true
      }
    ];

    qs('#funnelList').innerHTML = stages.map(function (st) {
      return (
        '<div class="funnel-row">' +
          '<div class="funnel-row-head">' +
            '<span class="funnel-stage-name">' + escapeHtml(st.name) + '</span>' +
            '<div class="funnel-stage-nums">' +
              '<span class="funnel-stage-rate">' + escapeHtml(st.note) + '</span>' +
              '<span class="funnel-stage-count">' + escapeHtml(st.countLabel) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill ' + (st.green ? 'progress-fill--green' : '') + '" style="width:' + st.pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    var extra = qs('#funnelExtraGrid');
    if (extra) {
      extra.innerHTML =
        '<div class="funnel-subbox">' +
          '<span class="funnel-subbox-title">Поділ після контакту (з січня)</span>' +
          '<div class="seg-split-row">' +
            '<span class="seg-chip"><strong>B2C</strong> Роздріб · цикл 14–30 дн.</span>' +
            '<span class="seg-chip"><strong>B2B2C</strong> Фахівці з монтажу · 10%</span>' +
            '<span class="seg-chip"><strong>B2B</strong> Опт / Дилери · 60 дн.</span>' +
          '</div>' +
        '</div>' +
        '<div class="funnel-subbox">' +
          '<span class="funnel-subbox-title">Світлофор потенційних (якість трафіку)</span>' +
          '<div class="tl-row">' +
            '<span class="tl-pill"><i class="tl-dot tl-dot--green"></i>Зелений · готовий</span>' +
            '<span class="tl-pill"><i class="tl-dot tl-dot--amber"></i>Жовтий · дожим УТП</span>' +
            '<span class="tl-pill"><i class="tl-dot tl-dot--red"></i>Червоний · аудит ЦА</span>' +
          '</div>' +
        '</div>';
    }

    var auditItems = state.payload.diagnosticsAudit || [];
    qs('#rejectTotalLabel').textContent = auditItems.length + ' правил контролю (причини браку залишаються в CRM)';
    qs('#reasonsList').innerHTML = auditItems.map(function (item) {
      var sevClass = item.severity === 'crit'
        ? 'alert-badge--crit'
        : (item.severity === 'warn' ? 'alert-badge--warn' : 'alert-badge--ok');
      var fillClass = item.severity === 'crit'
        ? 'progress-fill--crit'
        : (item.severity === 'ok' ? 'progress-fill--green' : '');
      return (
        '<div class="reason-item">' +
          '<div class="reason-top">' +
            '<span class="reason-title">' + escapeHtml(item.reason) + '</span>' +
            '<span class="alert-badge ' + sevClass + '">' + escapeHtml(item.badge) + '</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill ' + fillClass + '" style="width:' + item.pct + '%"></div></div>' +
          '<div class="reason-action">Дія: ' + escapeHtml(item.action) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ========================================================================
     7. MODULE 5: SCALING LAB & OWNER CALCULATOR
     ======================================================================== */
  function renderScalingLab() {
    var lab = state.payload.scalingLab;
    qs('#verticalStepsRow').innerHTML = lab.verticalCurve.map(function (step) {
      return (
        '<div class="mini-stat">' +
          '<span>' + escapeHtml(step.budget) + '</span>' +
          '<strong>' + escapeHtml(formatCpl(step.cpl)) + '</strong>' +
          '<small>Freq ' + step.frequency.toFixed(2) + ' · CR ' + step.cr + '%</small>' +
        '</div>'
      );
    }).join('');

    renderScalingSvgChart(lab.verticalCurve, lab.horizontalBenchmark);

    var presetsWrap = qs('#calcPresets');
    presetsWrap.innerHTML = lab.presets.map(function (p, i) {
      return '<button type="button" class="preset-btn ' + (i === 1 ? 'active' : '') + '" data-preset-id="' + escapeHtml(p.id) + '">' + escapeHtml(p.label) + '</button>';
    }).join('');

    updateCalculator();
  }

  function renderScalingSvgChart(curve, horizontal) {
    var w = 520;
    var h = 230;
    var padL = 44;
    var padR = 24;
    var padT = 22;
    var padB = 34;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var maxCpl = 15.5;

    var grid = [4, 7, 10, 14].map(function (val) {
      var y = padT + plotH - (val / maxCpl) * plotH;
      return (
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e5e7eb" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="#6c736e" font-family="JetBrains Mono, monospace">' + val + ' €</text>'
      );
    }).join('');

    var horizY = padT + plotH - (horizontal.avgCplUsd / maxCpl) * plotH;
    var horizLine =
      '<line x1="' + padL + '" y1="' + horizY.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + horizY.toFixed(1) + '" stroke="#166534" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<text x="' + (w - padR) + '" y="' + (horizY + 14).toFixed(1) + '" text-anchor="end" font-size="10" fill="#166534" font-family="JetBrains Mono, monospace">Сітка ' + horizontal.landingsCount + ' стор.: ' + horizontal.avgCplUsd.toFixed(2) + ' €</text>';

    var thresholdX = padL + (2 / 3) * plotW;
    var thresholdLine =
      '<line x1="' + thresholdX.toFixed(1) + '" y1="' + padT + '" x2="' + thresholdX.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<text x="' + (thresholdX - 6).toFixed(1) + '" y="' + (padT + 10) + '" text-anchor="end" font-size="10" fill="#92400e" font-family="JetBrains Mono, monospace">Поріг Freq 2.8</text>';

    var pts = curve.map(function (pt, idx) {
      var x = padL + (idx / (curve.length - 1)) * plotW;
      var y = padT + plotH - (pt.cpl / maxCpl) * plotH;
      return { x: x, y: y, pt: pt };
    });

    var poly = pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var nodes = pts.map(function (p) {
      return (
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="#191d1a" stroke="#ffffff" stroke-width="1.5"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 10).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#191d1a" font-family="JetBrains Mono, monospace">' + p.pt.cpl.toFixed(2) + ' €</text>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="10.5" fill="#555c57" font-family="JetBrains Mono, monospace">' + escapeHtml(p.pt.budget) + '</text>'
      );
    }).join('');

    qs('#scalingChartContainer').innerHTML =
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Порівняння вертикального і горизонтального масштабування">' +
        grid +
        horizLine +
        thresholdLine +
        '<polyline fill="none" stroke="#191d1a" stroke-width="2.5" points="' + poly + '"/>' +
        nodes +
      '</svg>';
  }

  function updateCalculator() {
    var meta = state.payload.meta;
    var rateEur = meta.exchangeRateUahPerEur || 44.50;
    var landings = Number(qs('#slLandings').value);
    var budgetEur = Number(qs('#slBudget').value);
    var cplEur = Number(qs('#slCpl').value);
    var crPct = Number(qs('#slCr').value);
    var checkUah = Number(qs('#slCheck').value);

    var unitLabel = state.currency === 'UAH' ? '₴' : (state.currency === 'USD' ? '$' : '€');
    qs('#lblBudget').textContent = 'Середній денний бюджет на 1 сторінку (' + unitLabel + '/день)';
    qs('#lblCpl').textContent = 'Планова ціна заявки CPL (' + unitLabel + ')';
    qs('#lblCheck').textContent = 'Середній чек замовлення (' + unitLabel + ')';

    qs('#outLandings').textContent = String(landings);
    qs('#outBudget').textContent = formatEur(budgetEur);
    qs('#outCpl').textContent = formatEur(cplEur);
    qs('#outCr').textContent = crPct + '%';
    qs('#outCheck').textContent = formatRevenue(checkUah);

    qs('#calcWarning').hidden = budgetEur <= 35;

    var monthlyBudgetEur = landings * budgetEur * 30;
    var monthlyBudgetUah = monthlyBudgetEur * rateEur;
    var expectedLeads = Math.round(monthlyBudgetEur / cplEur);
    var expectedSales = Math.round(expectedLeads * (crPct / 100));
    var revenueUah = expectedSales * checkUah;
    var roas = monthlyBudgetUah > 0 ? revenueUah / monthlyBudgetUah : 0;
    var drrPct = revenueUah > 0 ? (monthlyBudgetUah / revenueUah) * 100 : 0;
    var cacUah = expectedSales > 0 ? monthlyBudgetUah / expectedSales : 0;
    var verdictText = roas >= 10
      ? 'Цільовий топ (≥ 1 : 10 · ДРР ≤ 10%)'
      : (roas >= 5
        ? 'Робоча норма (1 : 5 – 1 : 9.9 · ДРР ≤ 20%)'
        : (roas >= 3
          ? 'На межі окупності (1 : 3 – 1 : 4.9)'
          : 'Критично нижче порогу 1 : 3 (ДРР > 33%)'));

    qs('#calcResults').innerHTML =
      '<div class="calc-hero-metric">' +
        '<span>Окупність реклами в ОП (1 € → X € в обсязі продажів · ДРР %)</span>' +
        '<strong>1 € → ' + roas.toFixed(1) + ' € · ДРР ' + drrPct.toFixed(1) + '%</strong>' +
        '<small>' + escapeHtml(verdictText) + ' · Собівартість не використовується</small>' +
      '</div>' +
      '<div class="calc-subgrid">' +
        '<div class="calc-subitem"><span>Бюджет на рекламу / 30 днів</span><strong>' + escapeHtml(formatEur(monthlyBudgetEur)) + '</strong></div>' +
        '<div class="calc-subitem"><span>Вхідних заявок / міс</span><strong>' + expectedLeads.toLocaleString('uk-UA') + ' шт.</strong></div>' +
        '<div class="calc-subitem"><span>Продажів (РН) / міс</span><strong>' + expectedSales.toLocaleString('uk-UA') + ' шт.</strong></div>' +
        '<div class="calc-subitem"><span>Прогнозний ОП (виторг) / міс</span><strong>' + escapeHtml(window.BogemiaDataService.formatMoneyFromUah(revenueUah, state.currency, meta, true)) + '</strong></div>' +
        '<div class="calc-subitem"><span>Ціна клієнта (CAC)</span><strong>' + (cacUah > 0 ? escapeHtml(formatRevenue(cacUah)) : '—') + '</strong></div>' +
        '<div class="calc-subitem"><span>Частка витрат до ОП (ДРР)</span><strong>' + drrPct.toFixed(1) + '%</strong></div>' +
      '</div>';
  }

  /* ========================================================================
     8. MODULE 5: COORDINATOR AUTOPILOT (2-LEVEL RBAC + ZERO-TOKEN VOICE)
     ======================================================================== */
  function renderAutopilot() {
    var grid = qs('#autopilotQueueGrid');
    var list = (state.payload && state.payload.autopilotQueue) || [];
    if (!grid || !list.length) return;

    var isCoordinator = state.operatorRole === 'coordinator';
    var doneCount = Object.keys(state.executedActions).length;
    var resetBtn = qs('#resetAutopilotBtn');
    if (resetBtn) resetBtn.hidden = doneCount === 0;

    grid.innerHTML = list.map(function (item) {
      var isDone = Boolean(state.executedActions[item.id]);
      var lockedByRole = isCoordinator && item.requiresOwner;
      var cardCls = isDone
        ? 'autopilot-card--done'
        : (item.severity === 'crit' ? 'autopilot-card--crit' : '');
      var badgeCls = isDone
        ? 'alert-badge--ok'
        : (item.severity === 'crit' ? 'alert-badge--crit' : (item.severity === 'warn' ? 'alert-badge--warn' : 'alert-badge--ok'));
      var badgeTxt = isDone
        ? 'Підтверджено'
        : (lockedByRole ? 'Лише Власник' : (item.severity === 'crit' ? 'КРИТИЧНО' : item.voiceCmd));
      var btnTxt = isDone
        ? item.doneLabel
        : (lockedByRole ? 'Заблоковано для Координатора' : item.btnLabel);

      return (
        '<article class="autopilot-card ' + cardCls + '">' +
          '<div>' +
            '<div class="autopilot-card-head">' +
              '<h3>' + escapeHtml(item.title) + '</h3>' +
              '<span class="alert-badge ' + badgeCls + '">' + escapeHtml(badgeTxt) + '</span>' +
            '</div>' +
            '<p>' + escapeHtml(item.detail) + '</p>' +
          '</div>' +
          '<div class="autopilot-card-foot">' +
            '<span class="autopilot-dep">' + escapeHtml(item.dependency) + '</span>' +
            '<button type="button" class="btn-auto-exec ' + (isDone ? 'btn-auto-exec--done' : '') + '" data-autopilot-id="' + escapeHtml(item.id) + '"' + (lockedByRole || isDone ? ' disabled' : '') + '>' + escapeHtml(btnTxt) + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function confirmAutopilotAction(actionId, viaVoice) {
    var list = (state.payload && state.payload.autopilotQueue) || [];
    var item = list.find(function (a) { return a.id === actionId; });
    if (!item) return false;
    if (state.operatorRole === 'coordinator' && item.requiresOwner) {
      var logEl = qs('#autopilotLogText');
      if (logEl) logEl.textContent = 'Відмова прав доступу: «' + item.title + '» доступно лише для ролі «Власник / Запуск» (Координатор не запускає нові кампанії).';
      return false;
    }
    state.executedActions[actionId] = true;
    var log = qs('#autopilotLogText');
    if (log) {
      log.textContent = (viaVoice ? '[Голос · 0 токенів] ' : '[Кнопка] ') + 'Підтверджено: «' + item.title + '». Статус: ' + item.dependency + '.';
    }
    renderAutopilot();
    return true;
  }

  /* ========================================================================
     9. MODULE 6: EXECUTIVE DIGEST, CLIENT ACCESS CHECKLIST & SYNC
     ======================================================================== */
  function renderDigestAndSync() {
    var d = state.payload.executiveDigest;
    qs('#digestGrowthList').innerHTML = d.growthPoints.map(function (item) {
      return (
        '<article class="digest-card digest-card--positive">' +
          '<div class="digest-card-head"><strong>' + escapeHtml(item.title) + '</strong><span class="digest-metric">' + escapeHtml(item.metric) + '</span></div>' +
          '<p>' + escapeHtml(item.detail) + '</p>' +
        '</article>'
      );
    }).join('');

    qs('#digestAttentionList').innerHTML = d.attentionSignals.map(function (item) {
      return (
        '<article class="digest-card digest-card--warn">' +
          '<div class="digest-card-head"><strong>' + escapeHtml(item.title) + '</strong><span class="digest-metric">' + escapeHtml(item.metric) + '</span></div>' +
          '<p>' + escapeHtml(item.detail) + '</p>' +
        '</article>'
      );
    }).join('');

    var accessWrap = qs('#accessChecklist');
    if (accessWrap && state.payload.clientAccessChecklist) {
      accessWrap.innerHTML = state.payload.clientAccessChecklist.map(function (a) {
        var pillCls = a.statusType === 'inwork' ? 'access-pill access-pill--inwork' : 'access-pill';
        return (
          '<div class="access-item">' +
            '<div class="access-item-top">' +
              '<strong>' + escapeHtml(a.title) + '</strong>' +
              '<span class="' + pillCls + '">' + escapeHtml(a.status) + '</span>' +
            '</div>' +
            '<p>' + escapeHtml(a.detail) + '</p>' +
          '</div>'
        );
      }).join('');
    }

    qs('#bogemiaSyncList').innerHTML = state.payload.bogemiaUaSync.map(function (s) {
      return (
        '<div class="sync-item">' +
          '<div class="sync-item-top">' +
            '<div><strong>' + escapeHtml(s.name) + '</strong><span class="sync-url">' + escapeHtml(s.url) + ' · ' + escapeHtml(s.statusLabel) + '</span></div>' +
            '<span class="sync-pct">' + s.progress + '%</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill ' + (s.progress >= 85 ? 'progress-fill--green' : '') + '" style="width:' + s.progress + '%"></div></div>' +
          '<p>' + escapeHtml(s.note) + '</p>' +
        '</div>'
      );
    }).join('');
  }

  /* ========================================================================
     10. ZERO-TOKEN MULTI-USER VOICE ENGINE (Web Speech API, uk-UA / ru-RU)
     ======================================================================== */
  var voiceRecognizer = null;
  var voiceListening = false;

  function setVoiceMessage(msg) {
    var el = qs('#voiceTranscript');
    if (el) el.textContent = msg;
  }

  function showVoiceConfirm(actionId, promptText) {
    state.pendingVoiceAction = actionId;
    var box = qs('#voiceConfirmBox');
    var txt = qs('#voiceConfirmText');
    if (txt) txt.textContent = promptText;
    if (box) box.hidden = false;
  }

  function clearVoiceConfirm() {
    state.pendingVoiceAction = null;
    var box = qs('#voiceConfirmBox');
    if (box) box.hidden = true;
  }

  function clickControl(selector) {
    var el = qs(selector);
    if (el) el.click();
  }

  function executeVoiceCommand(rawText) {
    var text = String(rawText || '').trim();
    if (!text) return;
    var q = text.toLowerCase();

    if (state.pendingVoiceAction) {
      if (/(?:^|[\s,!?.])(так|да|ок|добре|підтверд|подтверд|виконай|в\u044bполн)/i.test(q)) {
        var actId = state.pendingVoiceAction;
        clearVoiceConfirm();
        var ok = confirmAutopilotAction(actId, true);
        setVoiceMessage(ok
          ? 'Команду підтверджено голосом («' + text + '»). Реальне виконання API запрацює одразу після надання доступів на adm.tools.'
          : 'Дію заблоковано рівнем доступу поточної ролі.');
        return;
      }
      if (/(?:^|[\s,!?.])(ні|нет|скасу|отмен|стоп)/i.test(q)) {
        clearVoiceConfirm();
        setVoiceMessage('Команду скасовано («' + text + '»).');
        return;
      }
    }

    // Autopilot write commands (require explicit confirmation!)
    if (/(вимкн|пауз|зупин|отключ|останов)/i.test(q) && /(okce|окц|мета|meta)/i.test(q)) {
      var ap = qs('#sec-autopilot');
      if (ap) ap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setVoiceMessage('Розпізнано: «' + text + '» → підготовлено паузу Meta Dražice OKCE.');
      showVoiceConfirm('act-pause-okce', 'Підтвердити паузу Meta Dražice OKCE? Скажіть «Так» або натисніть:');
      return;
    }
    if (/(додай|піднім|добав|увелич|бюджет|10)/i.test(q) && /(ferroli|ферол|титано|тітано)/i.test(q)) {
      var ap2 = qs('#sec-autopilot');
      if (ap2) ap2.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setVoiceMessage('Розпізнано: «' + text + '» → підготовлено +10 €/д на Ferroli Titano Twin.');
      showVoiceConfirm('act-budget-ferroli', 'Підтвердити підняття бюджету Ferroli (20 → 30 €/д)?');
      return;
    }
    if (/(передай|протермін|просроч)/i.test(q) && /(лід|лид|менеджер)/i.test(q)) {
      var ap3 = qs('#sec-autopilot');
      if (ap3) ap3.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setVoiceMessage('Розпізнано: «' + text + '» → підготовлено передачу протермінованого B2C-ліда.');
      showVoiceConfirm('act-reassign-sla', 'Підтвердити передачу протермінованого ліда (>14 дн.)?');
      return;
    }
    if (/(запуст)/i.test(q) && /(atmos|атмос)/i.test(q)) {
      var ap4 = qs('#sec-autopilot');
      if (ap4) ap4.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (state.operatorRole === 'coordinator') {
        clearVoiceConfirm();
        setVoiceMessage('Заборонено для ролі «Координатор»: запуск нових кампаній доступний лише для ролі «Власник / Запуск».');
      } else {
        setVoiceMessage('Розпізнано: «' + text + '» → підготовлено запуск Atmos DC S.');
        showVoiceConfirm('act-launch-atmos', 'Підтвердити запуск нової кампанії Atmos DC S (IG / FB окремо)?');
      }
      return;
    }

    // Instant UI controls & navigation
    if (/(розгорн|раскрой|покаж)/i.test(q) && /канал/i.test(q)) {
      state.inlineChannelsExpanded = true;
      renderMatrix();
      var mEl = qs('#sec-matrix');
      if (mEl) mEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setVoiceMessage('Виконано: розгорнуто розбивку каналів (Instagram / Facebook / Google) прямо під сторінками.');
      return;
    }
    if (/(згорн|скрой|закр)/i.test(q) && /канал/i.test(q)) {
      state.inlineChannelsExpanded = false;
      renderMatrix();
      setVoiceMessage('Виконано: згорнуто підрядки каналів.');
      return;
    }
    if (/(гривн|uah|грн)/i.test(q)) {
      clickControl('#currencyToggle button[data-currency="UAH"]');
      setVoiceMessage('Виконано: валюту перемкнено на гривні (UAH ₴).');
      return;
    }
    if (/(євро|евро|eur)/i.test(q)) {
      clickControl('#currencyToggle button[data-currency="EUR"]');
      setVoiceMessage('Виконано: валюту перемкнено на євро (EUR €).');
      return;
    }
    if (/(долар|доллар|usd)/i.test(q)) {
      clickControl('#currencyToggle button[data-currency="USD"]');
      setVoiceMessage('Виконано: валюту перемкнено на долари (USD $).');
      return;
    }
    if (/(пдв|ндс|vat)/i.test(q)) {
      clickControl('#vatToggleBtn');
      setVoiceMessage('Виконано: перемкнено множник +20% ПДВ (×1.20) для Google Ads.');
      return;
    }
    if (/(b2b2c|фахівц|монтаж)/i.test(q)) {
      clickControl('#segmentTabs button[data-segment="b2b2c"]');
      setVoiceMessage('Виконано: показано сегмент B2B2C (фахівці з монтажу).');
      return;
    }
    if (/b2b|опт|дилер/i.test(q)) {
      clickControl('#segmentTabs button[data-segment="b2b"]');
      setVoiceMessage('Виконано: показано сегмент B2B (опт / дилери / проєктанти).');
      return;
    }
    if (/b2c|роздріб|розниц/i.test(q)) {
      clickControl('#segmentTabs button[data-segment="b2c"]');
      setVoiceMessage('Виконано: показано сегмент B2C (роздрібні сторінки).');
      return;
    }
    if (/(16 груд|16\.12|сьогодн|сегодн)/i.test(q)) {
      clickControl('#periodTabs button[data-period="today"]');
      setVoiceMessage('Виконано: обрано зріз за 16.12.');
      return;
    }
    if (/(15–16|15-16|дві доб|2 дн)/i.test(q)) {
      clickControl('#periodTabs button[data-period="7d"]');
      setVoiceMessage('Виконано: обрано період 15–16.12.');
      return;
    }
    if (/(17 груд|04–17|04-17|увесь|весь)/i.test(q)) {
      clickControl('#periodTabs button[data-period="all"]');
      setVoiceMessage('Виконано: обрано повний період 04–17.12.');
      return;
    }
    if (/(okce|окц)/i.test(q)) {
      openDrawer('drazice-okce');
      setVoiceMessage('Виконано: відкрито деталізацію Dražice OKCE 50–200.');
      return;
    }
    if (/(okhe|ван|one)/i.test(q)) {
      openDrawer('drazice-okhe-one');
      setVoiceMessage('Виконано: відкрито деталізацію Dražice OKHE ONE/E.');
      return;
    }
    if (/(ferroli|ферол|тітано|титано)/i.test(q)) {
      openDrawer('ferroli-titano-twin');
      setVoiceMessage('Виконано: відкрито деталізацію Ferroli Titano Twin.');
      return;
    }
    if (/(алерт|воронк|світлофор)/i.test(q)) {
      var fEl = qs('#sec-funnel');
      if (fEl) fEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setVoiceMessage('Виконано: перехід до 6-етапної воронки та критичних алертів.');
      return;
    }
    if (/(доступ|очіку|бітрікс|битрикс)/i.test(q)) {
      var dEl = qs('#sec-digest');
      if (dEl) dEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setVoiceMessage('Виконано: перехід до статусу підключень і доступів.');
      return;
    }
    if (/(скин|сброс|усі|все)/i.test(q)) {
      closeDrawer();
      clearVoiceConfirm();
      state.inlineChannelsExpanded = false;
      clickControl('#resetMatrixFilters');
      setVoiceMessage('Виконано: усі фільтри скинуто.');
      return;
    }

    setVoiceMessage('Розпізнано «' + text + '», але команду не знайдено. Спробуйте: «Розгорни канали», «Покажи OKCE», «Вимкни OKCE в Meta», «Валюта гривня», «Тільки B2B2C».');
  }

  function initVoiceControl() {
    var toggleBtn = qs('#voiceToggleBtn');
    var bar = qs('#voiceBar');
    var closeBtn = qs('#voiceCloseBtn');
    var listenBtn = qs('#voiceListenBtn');
    var listenText = qs('#voiceListenText');
    var langSel = qs('#voiceLangSelect');
    var textForm = qs('#voiceTextForm');
    var textInput = qs('#voiceTextInput');

    function setListeningUi(active) {
      voiceListening = active;
      if (toggleBtn) toggleBtn.classList.toggle('is-listening', active);
      if (listenBtn) listenBtn.classList.toggle('is-listening', active);
      if (listenText) listenText.textContent = active ? 'Слухаю... (натисніть щоб стоп)' : 'Натисніть і говоріть';
    }

    if (toggleBtn && bar) {
      toggleBtn.addEventListener('click', function () {
        var willOpen = bar.hidden;
        bar.hidden = !willOpen;
        toggleBtn.classList.toggle('is-open', willOpen);
      });
    }
    if (closeBtn && bar) {
      closeBtn.addEventListener('click', function () {
        bar.hidden = true;
        if (toggleBtn) toggleBtn.classList.remove('is-open');
        if (voiceRecognizer && voiceListening) {
          try { voiceRecognizer.stop(); } catch (e) {}
        }
      });
    }
    if (listenBtn) {
      listenBtn.addEventListener('click', function () {
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
          setVoiceMessage('Цей браузер не підтримує Web Speech API — скористайтеся текстовим полем або швидкими кнопками нижче (Chrome / Edge / Safari підтримують голос без токенів).');
          if (textInput) textInput.focus();
          return;
        }
        if (voiceListening && voiceRecognizer) {
          try { voiceRecognizer.stop(); } catch (e) {}
          return;
        }
        try {
          voiceRecognizer = new SR();
          voiceRecognizer.lang = (langSel && langSel.value) || 'uk-UA';
          voiceRecognizer.interimResults = false;
          voiceRecognizer.maxAlternatives = 1;
          voiceRecognizer.onstart = function () {
            setListeningUi(true);
            setVoiceMessage('Слухаю мікрофон (' + voiceRecognizer.lang + ', 0 токенів)... Говоріть команду.');
          };
          voiceRecognizer.onresult = function (ev) {
            var said = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
            if (textInput) textInput.value = said;
            executeVoiceCommand(said);
          };
          voiceRecognizer.onerror = function (ev) {
            setListeningUi(false);
            setVoiceMessage('Доступ до мікрофона недоступний (' + (ev.error || 'blocked') + ') — скористайтеся швидкими кнопками або полем команди.');
          };
          voiceRecognizer.onend = function () {
            setListeningUi(false);
          };
          voiceRecognizer.start();
        } catch (err) {
          setListeningUi(false);
          setVoiceMessage('Не вдалося запустити мікрофон — скористайтеся швидкими командами нижче.');
        }
      });
    }
    if (textForm && textInput) {
      textForm.addEventListener('submit', function (e) {
        e.preventDefault();
        executeVoiceCommand(textInput.value);
        textInput.value = '';
      });
    }
    var quickChips = qs('#voiceQuickChips');
    if (quickChips) {
      quickChips.addEventListener('click', function (e) {
        var chip = e.target.closest('.voice-chip');
        if (!chip) return;
        executeVoiceCommand(chip.getAttribute('data-cmd'));
      });
    }
    var yesBtn = qs('#voiceConfirmYes');
    if (yesBtn) {
      yesBtn.addEventListener('click', function () {
        executeVoiceCommand('так');
      });
    }
    var noBtn = qs('#voiceConfirmNo');
    if (noBtn) {
      noBtn.addEventListener('click', function () {
        executeVoiceCommand('ні');
      });
    }
  }

  /* ========================================================================
     9. ARCHITECTURE MODAL (DEMO <-> LIVE)
     ======================================================================== */
  function openArchModal() {
    var cfg = window.BogemiaDataService.getConfig();
    qsa('input[name="adapterMode"]').forEach(function (r) {
      r.checked = r.value === cfg.mode;
    });
    qs('#liveEndpointInput').value = cfg.endpoint;
    qs('#archModalBackdrop').hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeArchModal() {
    qs('#archModalBackdrop').hidden = true;
    document.body.classList.remove('modal-open');
  }

  function renderAll() {
    renderKpis();
    renderMatrix();
    renderGoogleAdsSection();
    renderAutopilot();
    renderScalingLab();
    renderDigestAndSync();
    if (state.activeLandingId) {
      openDrawer(state.activeLandingId);
    }
  }

  /* ========================================================================
     10. EVENT WIRING
     ======================================================================== */
  function bindEvents() {
    qsa('#periodTabs .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qsa('#periodTabs .seg-btn').forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.period = btn.getAttribute('data-period');
        loadAndRender();
      });
    });

    qsa('#currencyToggle .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qsa('#currencyToggle .seg-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.currency = btn.getAttribute('data-currency');
        renderAll();
      });
    });

    qsa('#segmentTabs .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qsa('#segmentTabs .pill-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.segment = btn.getAttribute('data-segment');
        renderMatrix();
      });
    });

    qsa('#gadsFilterTabs .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qsa('#gadsFilterTabs .pill-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.gadsGroup = btn.getAttribute('data-gads-group');
        renderGoogleAdsSection();
      });
    });

    var vatBtn = qs('#vatToggleBtn');
    if (vatBtn) {
      vatBtn.addEventListener('click', function () {
        state.includeVat = !state.includeVat;
        renderAll();
      });
    }

    var toggleLabBtn = qs('#toggleLabBtn');
    var labBody = qs('#labCollapsibleBody');
    if (toggleLabBtn && labBody) {
      toggleLabBtn.addEventListener('click', function () {
        var willShow = labBody.hidden;
        labBody.hidden = !willShow;
        toggleLabBtn.setAttribute('aria-expanded', willShow ? 'true' : 'false');
        var span = toggleLabBtn.querySelector('span');
        if (span) span.textContent = willShow ? 'Приховати теоретичний калькулятор' : 'Відкрити теоретичний калькулятор';
      });
    }

    var printBtn = qs('#printReportBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    qs('#matrixSearch').addEventListener('input', function (e) {
      state.search = e.target.value.trim();
      renderMatrix();
    });

    qs('#channelFilter').addEventListener('change', function (e) {
      state.channel = e.target.value;
      renderMatrix();
    });

    var stepFilterEl = qs('#stepFilter');
    if (stepFilterEl) {
      stepFilterEl.addEventListener('change', function (e) {
        state.stepFilter = e.target.value;
        renderMatrix();
      });
    }

    var inlineBtn = qs('#toggleInlineChannelsBtn');
    if (inlineBtn) {
      inlineBtn.addEventListener('click', function () {
        state.inlineChannelsExpanded = !state.inlineChannelsExpanded;
        renderMatrix();
      });
    }

    var customDateBtn = qs('#customDateBtn');
    var customDateBar = qs('#customDateBar');
    if (customDateBtn && customDateBar) {
      customDateBtn.addEventListener('click', function () {
        var willOpen = customDateBar.hidden;
        customDateBar.hidden = !willOpen;
        customDateBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }
    var applyDateBtn = qs('#applyCustomDateBtn');
    if (applyDateBtn) {
      applyDateBtn.addEventListener('click', function () {
        var f = (qs('#dateFromInput') && qs('#dateFromInput').value) || '2026-12-04';
        var t = (qs('#dateToInput') && qs('#dateToInput').value) || '2026-12-17';
        var mapped = 'all';
        if (f === '2026-12-16' && t === '2026-12-16') mapped = 'today';
        else if (f >= '2026-12-15' && t <= '2026-12-16') mapped = '7d';
        else if (t <= '2026-12-10') mapped = '30d';
        else if (t === '2026-12-16') mapped = '14d';
        clickControl('#periodTabs button[data-period="' + mapped + '"]');
        var note = qs('#customDateNote');
        if (note) {
          note.innerHTML = 'Обрано <strong>' + escapeHtml(f) + ' — ' + escapeHtml(t) + '</strong> (показано найближчий підтверджений зріз). <strong>Живий довільний запит:</strong> очікуємо переїзд на <code>adm.tools</code> + API-доступи.';
        }
      });
    }

    qsa('#roleToggle .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qsa('#roleToggle .seg-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.operatorRole = btn.getAttribute('data-role') || 'owner';
        renderAutopilot();
      });
    });

    var apGrid = qs('#autopilotQueueGrid');
    if (apGrid) {
      apGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-autopilot-id]');
        if (!btn || btn.disabled) return;
        confirmAutopilotAction(btn.getAttribute('data-autopilot-id'), false);
      });
    }

    var resetApBtn = qs('#resetAutopilotBtn');
    if (resetApBtn) {
      resetApBtn.addEventListener('click', function () {
        state.executedActions = {};
        var log = qs('#autopilotLogText');
        if (log) log.textContent = 'Симуляцію скинуто. Оберіть дію кнопкою або через «Голос · 0 ₴».';
        renderAutopilot();
      });
    }

    qs('#statusFilter').addEventListener('change', function (e) {
      state.status = e.target.value;
      renderMatrix();
    });

    qs('#sortSelect').addEventListener('change', function (e) {
      var val = e.target.value;
      if (val === 'default') {
        state.sortKey = 'default';
      } else {
        var parts = val.split('_');
        state.sortKey = parts[0];
        state.sortDir = parts[1] || 'desc';
      }
      renderMatrix();
    });

    qsa('#matrixTable th.sortable').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-sort');
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = key === 'cpl' || key === 'name' ? 'asc' : 'desc';
        }
        renderMatrix();
      });
    });

    qs('#resetMatrixFilters').addEventListener('click', function () {
      state.segment = 'all';
      state.search = '';
      state.channel = 'all';
      state.stepFilter = 'all';
      state.status = 'all';
      state.sortKey = 'default';
      qs('#matrixSearch').value = '';
      qs('#channelFilter').value = 'all';
      if (qs('#stepFilter')) qs('#stepFilter').value = 'all';
      qs('#statusFilter').value = 'all';
      qs('#sortSelect').value = 'default';
      qsa('#segmentTabs .pill-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-segment') === 'all');
      });
      renderMatrix();
    });

    function handleMatrixClick(e) {
      if (e.target.closest('a.domain-link')) return;
      var row = e.target.closest('[data-landing-id]');
      if (row) {
        openDrawer(row.getAttribute('data-landing-id'));
      }
    }
    qs('#matrixBody').addEventListener('click', handleMatrixClick);
    qs('#mobileMatrixList').addEventListener('click', handleMatrixClick);
    qs('#matrixBody').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var row = e.target.closest('[data-landing-id]');
        if (row) {
          e.preventDefault();
          openDrawer(row.getAttribute('data-landing-id'));
        }
      }
    });

    qs('#closeDrawerBtn').addEventListener('click', closeDrawer);
    qs('#drawerBackdrop').addEventListener('click', closeDrawer);

    qs('#openArchBtn').addEventListener('click', openArchModal);
    qs('#closeArchBtn').addEventListener('click', closeArchModal);
    qs('#archModalBackdrop').addEventListener('click', function (e) {
      if (e.target === qs('#archModalBackdrop')) closeArchModal();
    });

    qs('#saveAdapterBtn').addEventListener('click', function () {
      var selected = qs('input[name="adapterMode"]:checked');
      var mode = selected ? selected.value : 'demo';
      var endpoint = qs('#liveEndpointInput').value;
      window.BogemiaDataService.setConfig(mode, endpoint);
      closeArchModal();
      loadAndRender();
    });

    qs('#switchBackDemoBtn').addEventListener('click', function () {
      window.BogemiaDataService.setConfig('demo');
      loadAndRender();
    });

    ['#slLandings', '#slBudget', '#slCpl', '#slCr', '#slCheck'].forEach(function (id) {
      var el = qs(id);
      if (el) {
        el.addEventListener('input', function () {
          qsa('#calcPresets .preset-btn').forEach(function (b) { b.classList.remove('active'); });
          updateCalculator();
        });
      }
    });

    qs('#calcPresets').addEventListener('click', function (e) {
      var btn = e.target.closest('.preset-btn');
      if (!btn) return;
      var presetId = btn.getAttribute('data-preset-id');
      var preset = state.payload.scalingLab.presets.find(function (p) { return p.id === presetId; });
      if (!preset) return;
      qsa('#calcPresets .preset-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      qs('#slLandings').value = preset.landings;
      qs('#slBudget').value = preset.budget;
      qs('#slCpl').value = preset.cpl;
      qs('#slCr').value = preset.cr;
      qs('#slCheck').value = preset.checkUah;
      updateCalculator();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!qs('#landingDrawer').hidden) closeDrawer();
        if (!qs('#archModalBackdrop').hidden) closeArchModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPinGate();
    bindEvents();
    initVoiceControl();
    loadAndRender();
  });
})();
