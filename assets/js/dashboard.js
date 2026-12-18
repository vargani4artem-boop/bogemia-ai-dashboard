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
    currency: 'USD',
    includeVat: true,
    segment: 'all',
    gadsGroup: 'all',
    search: '',
    channel: 'all',
    status: 'all',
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
      modeText.textContent = 'Актуальний звіт · 18.12.2026 (7 GA4 + Google 692/715 + Meta)';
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
    return window.BogemiaDataService.formatMoneyFromUsd(usd, state.currency, state.payload.meta.exchangeRateUahPerUsd);
  }

  function formatRevenue(uah) {
    return window.BogemiaDataService.formatMoneyFromUah(uah, state.currency, state.payload.meta.exchangeRateUahPerUsd);
  }

  function formatCpl(cplUsd) {
    return window.BogemiaDataService.formatCplFromUsd(cplUsd, state.currency, state.payload.meta.exchangeRateUahPerUsd);
  }

  /* ========================================================================
     3. MODULE 1: KPI CARDS
     ======================================================================== */
  function renderKpis() {
    var data = state.payload;
    var periodMeta = data.periods[state.period];
    var rate = data.meta.exchangeRateUahPerUsd;
    var targetCpl = data.meta.targetCplUsd;

    qs('#periodCaption').textContent = periodMeta.rangeLabel;
    qs('#rateChip').textContent = '1 $ = ' + rate.toFixed(2) + ' ₴';
    qs('#lastSyncLabel').textContent = 'Оновлено: ' + data.meta.lastSyncLabel;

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
      estGrossProfitUah: 0,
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
      totals.estGrossProfitUah += m.revenueUah * ((l.grossMarginPct || 24) / 100);
      totals.impressions += m.impressions;
      totals.clicks += m.clicks;
      totals.lpv += m.lpv;
      totals.inWork += m.inWork;
      totals.invoices += m.invoices;
    });

    var crmLive = Boolean(data.meta.crmLiveConnected) || state.dataSource === 'live';
    var avgCplUsd = totals.leads > 0 ? totals.spendUsd / totals.leads : 0;
    var ctrPct = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;
    var lpvRatePct = totals.clicks > 0 ? (totals.lpv / totals.clicks) * 100 : 0;
    var avgCpcUsd = totals.clicks > 0 ? totals.spendUsd / totals.clicks : 0;
    var crPct = totals.leads > 0 ? (totals.sales / totals.leads) * 100 : 0;
    var spendUah = totals.spendUsd * rate;
    var roas = spendUah > 0 ? totals.revenueUah / spendUah : 0;
    var drrPct = totals.revenueUah > 0 ? (spendUah / totals.revenueUah) * 100 : 0;
    var marginRoas = spendUah > 0 ? totals.estGrossProfitUah / spendUah : 0;
    var funnelMeta = (data.funnelByPeriod && data.funnelByPeriod[state.period]) || { crmStatusLabel: 'Очікує Bitrix24 API', avgReactionMinutes: null, slaTargetMinutes: 15 };
    var deltas = periodMeta.prevDelta || {};

    var altSpend = state.currency === 'USD'
      ? Math.round(spendUah).toLocaleString('uk-UA') + ' ₴ · Денний бюджет: $' + (data.meta.activeDailyBudgetUsd || 56) + '/д'
      : '$' + totals.spendUsd.toFixed(2) + ' у Meta B2C · Бюджет $' + (data.meta.activeDailyBudgetUsd || 56) + '/д';

    var cplDeltaLabel = avgCplUsd <= 0
      ? 'Немає лідів у вікні'
      : (avgCplUsd <= targetCpl
        ? 'У цілі < $' + targetCpl.toFixed(2)
        : (deltas.cpl || ('Вище цілі $' + targetCpl.toFixed(2))));
    var cplDeltaClass = (avgCplUsd > 0 && avgCplUsd <= targetCpl) ? 'kpi-delta--positive' : 'kpi-delta--warn';

    var card4, card5, card6;
    if (crmLive) {
      var altRevenue = state.currency === 'USD'
        ? Math.round(totals.revenueUah).toLocaleString('uk-UA') + ' ₴ у Bitrix24'
        : '$' + Math.round(totals.revenueUah / rate).toLocaleString('uk-UA') + ' еквівалент';
      card4 = {
        label: 'Продажі в Bitrix24',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="20 6 9 17 4 12"/></svg>',
        value: totals.sales + ' шт.',
        sub: formatRevenue(totals.revenueUah) + ' · ' + altRevenue,
        delta: deltas.sales || 'Оплачені угоди',
        deltaClass: 'kpi-delta--positive'
      };
      card5 = {
        label: 'Конверсія Лід → Продаж',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        value: crPct.toFixed(1) + '%',
        sub: funnelMeta.avgReactionMinutes ? 'Реакція менеджера: ' + funnelMeta.avgReactionMinutes + ' хв' : 'Синхронізовано з CRM',
        delta: deltas.cr || 'Висока якість',
        deltaClass: crPct >= 35 ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      };
      card6 = {
        label: 'ROAS / ДРР %',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
        value: roas.toFixed(1) + 'x',
        sub: 'ДРР ' + drrPct.toFixed(1) + '% · Маржа ' + marginRoas.toFixed(1) + 'x',
        delta: deltas.roas || 'Прибутково',
        deltaClass: 'kpi-delta--positive'
      };
    } else {
      var hasPilotSales = totals.sales > 0;
      card4 = {
        label: 'Підтверджені продажі CRM',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="20 6 9 17 4 12"/></svg>',
        value: hasPilotSales ? (totals.sales + '+ шт.') : (totals.loggedOrderUah > 0 ? '1 замовл.' : 'Очікує API'),
        sub: periodMeta.crmPilotNote || 'Повна CRM очікує Bitrix24 API на adm.tools',
        delta: deltas.sales || 'Очікує Bitrix24 API',
        deltaClass: hasPilotSales ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      };
      card5 = {
        label: 'Конверсія (пілот) та дзвінки',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        value: hasPilotSales ? '50.0%' : (totals.phoneClicks + ' дзв.'),
        sub: hasPilotSales
          ? 'Пілот Ferroli (2 з 4 угод) · Дзвінки GA4 + 692: ' + totals.phoneClicks
          : 'Дзвінки GA4 + Google 692 · Форм по пікселях: ' + totals.pixelLeads,
        delta: deltas.cr || 'Пілот Ferroli',
        deltaClass: hasPilotSales ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      };
      card6 = {
        label: 'CTR та дохідність (LPV)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
        value: ctrPct.toFixed(2) + '%',
        sub: totals.clicks.toLocaleString('uk-UA') + ' кліків · ' + totals.lpv.toLocaleString('uk-UA') + ' LPV (' + lpvRatePct.toFixed(1) + '%) · CPC ' + formatCpl(avgCpcUsd),
        delta: deltas.ctr || 'ROAS після Bitrix24 API',
        deltaClass: 'kpi-delta--positive'
      };
    }

    var cards = [
      {
        label: 'Витрати на рекламу (Meta)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
        value: formatSpend(totals.spendUsd),
        sub: altSpend,
        delta: deltas.spend || 'Активні кабінети',
        deltaClass: 'kpi-delta--neutral'
      },
      {
        label: 'Цільові ліди (Meta / Сайти)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        value: totals.leads.toLocaleString('uk-UA') + ' Meta',
        sub: periodMeta.metaLeadsNote || ('Пікселі: ' + totals.pixelLeads + ' · Дзвінки GA4: ' + totals.phoneClicks),
        delta: deltas.leads || 'B2C · Meta + GA4',
        deltaClass: totals.leads > 0 ? 'kpi-delta--positive' : 'kpi-delta--neutral'
      },
      {
        label: 'Середня ціна ліда (CPL Meta)',
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        value: avgCplUsd > 0 ? formatCpl(avgCplUsd) : '—',
        sub: periodMeta.cplNote || (state.currency === 'UAH' ? 'У кабінеті: $' + avgCplUsd.toFixed(2) : 'В еквіваленті: ' + Math.round(avgCplUsd * rate) + ' ₴'),
        delta: cplDeltaLabel,
        deltaClass: cplDeltaClass
      },
      card4,
      card5,
      card6
    ];

    qs('#kpiGrid').innerHTML = cards.map(function (c) {
      return (
        '<article class="kpi-card">' +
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

    renderFunnelAndRejections(totals, funnelMeta);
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
      vatBtn.textContent = state.includeVat ? '+20% ПДВ: Увімк.' : '+20% ПДВ: Вимк. (чисті)';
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
    if (segment === 'all') return true;
    if (segment === 'active_ads') return landing.status === 'active' || landing.status === 'launch';
    if (segment === 'b2c') return landing.category === 'b2c';
    if (segment === 'b2b') return landing.category === 'b2b';
    if (segment === 'wave1_prep') return landing.waveGroup === 'wave1' && (landing.status === 'preparing' || landing.status === 'launching');
    return true;
  }

  function updateSegmentCounts() {
    var landings = state.payload.landings;
    var segments = ['all', 'active_ads', 'b2c', 'b2b', 'wave1_prep'];
    segments.forEach(function (seg) {
      var cnt = landings.filter(function (l) { return matchesSegment(l, seg); }).length;
      var el = qs('[data-count-for="' + seg + '"]');
      if (el) el.textContent = String(cnt);
    });
    qs('#pipelineCapacityPill').textContent = landings.length + ' серій у конвеєрі · Пропускна здатність: ' + state.payload.meta.pipelineTargetSlots + '+';
  }

  function getFilteredAndSortedLandings() {
    var list = state.payload.landings.filter(function (l) {
      if (!matchesSegment(l, state.segment)) return false;
      if (state.channel !== 'all' && l.channels.indexOf(state.channel) === -1) return false;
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

      return (
        '<tr data-landing-id="' + escapeHtml(l.id) + '" tabindex="0">' +
          '<td>' +
            '<div class="cell-landing-name">' + escapeHtml(l.name) + '</div>' +
            '<div class="cell-landing-meta">' +
              '<a class="domain-link" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.domain) + '</a>' +
              '<span class="wave-tag">' + escapeHtml(l.wave) + '</span>' +
              '<span class="wave-tag">' + escapeHtml(l.category === 'b2b' ? 'B2B' : 'B2C') + '</span>' +
            '</div>' +
          '</td>' +
          '<td><span class="status-pill status-pill--' + escapeHtml(l.status) + '">' + escapeHtml(l.statusLabel) + '</span></td>' +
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
        '</tr>'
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
            '<div class="mlc-stat"><span>Ліди Meta / CPL</span><strong>' + (hasActivity ? m.leads + ' · ' + escapeHtml(formatCpl(m.cplUsd)) : (l.status === 'ready' ? 'Превʼю ($0)' : 'Передзапуск')) + '</strong></div>' +
            '<div class="mlc-stat"><span>Статус CRM / Логи</span><strong>' + escapeHtml(mobCrm) + '</strong></div>' +
            '<div class="mlc-stat"><span>Орієнтир / Замовл.</span><strong>' + escapeHtml(mobRev) + '</strong></div>' +
          '</div>' +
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
  function renderDailyComboSvg(series, currency, rate) {
    if (!series || series.length === 0) {
      return '<div class="drawer-note">Для цієї серії рекламний трафік ще не ввімкнено — поденний графік зʼявиться автоматично в день старту кампанії.</div>';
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
      return currency === 'UAH' ? d.spendUsd * rate : d.spendUsd;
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
      var spendVal = currency === 'UAH' ? d.spendUsd * rate : d.spendUsd;
      var y = padT + plotH - (spendVal / (maxSpend * 1.15)) * plotH;
      return cx.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');

    var dots = series.map(function (d, idx) {
      var cx = padL + idx * stepX + stepX / 2;
      var spendVal = currency === 'UAH' ? d.spendUsd * rate : d.spendUsd;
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
        renderDailyComboSvg(landing.dailySeries, state.currency, rate) +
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
     6. MODULE 4: BITRIX24 FUNNEL & REJECTION REASONS
     ======================================================================== */
  function renderFunnelAndRejections(totals, funnelMeta) {
    var crmLive = Boolean(state.payload.meta.crmLiveConnected) || state.dataSource === 'live';
    qs('#slaValue').textContent = crmLive && funnelMeta.avgReactionMinutes
      ? funnelMeta.avgReactionMinutes + ' хв'
      : (funnelMeta.crmStatusLabel || 'Очікує Bitrix24 API');

    var totalTouches = totals.pixelLeads + totals.phoneClicks;
    var stages;
    if (crmLive) {
      stages = [
        { name: '1. Покази реклами (Meta, TikTok, Google)', count: totals.impressions, countLabel: totals.impressions.toLocaleString('uk-UA'), note: 'Охоплення цільової аудиторії', green: false },
        { name: '2. Переходи на лендінги (CTR)', count: totals.clicks, countLabel: totals.clicks.toLocaleString('uk-UA'), note: totals.impressions > 0 ? 'CTR ' + ((totals.clicks / totals.impressions) * 100).toFixed(2) + '%' : '', green: false },
        { name: '3. Цільові заявки (Квіз + Форми + Дзвінки)', count: totals.leads, countLabel: totals.leads.toLocaleString('uk-UA'), note: totals.clicks > 0 ? 'CR лендінгів ' + ((totals.leads / totals.clicks) * 100).toFixed(2) + '%' : '', green: false },
        { name: '4. Взято в роботу в Bitrix24', count: Math.max(totals.leads - 2, totals.inWork + totals.invoices + totals.sales), countLabel: Math.max(totals.leads - 2, totals.inWork + totals.invoices + totals.sales).toLocaleString('uk-UA'), note: 'Синхронізовано з CRM', green: false },
        { name: '5. Виставлено рахунок / КП менеджером', count: totals.invoices + totals.sales, countLabel: (totals.invoices + totals.sales).toLocaleString('uk-UA'), note: totals.leads > 0 ? (((totals.invoices + totals.sales) / totals.leads) * 100).toFixed(1) + '% від заявок' : '', green: false },
        { name: '6. Успішний продаж (Оплачено в Bitrix24)', count: totals.sales, countLabel: totals.sales.toLocaleString('uk-UA'), note: totals.leads > 0 ? 'CR у продаж ' + ((totals.sales / totals.leads) * 100).toFixed(1) + '%' : '', green: true }
      ];
    } else {
      stages = [
        { name: '1. Покази реклами (Meta B2C Бойлери)', count: totals.impressions, countLabel: totals.impressions.toLocaleString('uk-UA'), note: 'Живий зріз Meta 16.12 (4 активні кампанії)', green: false },
        { name: '2. Кліки по посиланню (Link Clicks)', count: totals.clicks, countLabel: totals.clicks.toLocaleString('uk-UA'), note: totals.impressions > 0 ? 'CTR ' + ((totals.clicks / totals.impressions) * 100).toFixed(2) + '% (старий кабінет: 0.73%)' : '', green: false },
        { name: '3. Перегляди лендінгів (LPV)', count: totals.lpv, countLabel: totals.lpv.toLocaleString('uk-UA'), note: totals.clicks > 0 ? 'Дохідність кліку ' + ((totals.lpv / totals.clicks) * 100).toFixed(1) + '%' : '', green: false },
        { name: '4. Заявки та дзвінки (Пікселі + GA4 + 692)', count: totalTouches, countLabel: totalTouches.toLocaleString('uk-UA'), note: 'Форм по пікселях: ' + totals.pixelLeads + ' · Дзвінки GA4 + 692: ' + totals.phoneClicks, green: false },
        { name: '5. Ліди в атрибуції Meta Ads (Website Leads)', count: totals.leads, countLabel: totals.leads.toLocaleString('uk-UA'), note: totals.leads > 0 ? 'CPL ' + formatCpl(totals.spendUsd / totals.leads) : 'Очікуємо перших лідів у вікні', green: false },
        { name: '6. Підтверджені продажі в Bitrix24 (пілот)', count: Math.max(totals.sales, totals.loggedOrderUah > 0 ? 1 : 0), countLabel: totals.sales > 0 ? (totals.sales + '+ (пілот)') : (totals.loggedOrderUah > 0 ? '1 замовл. у логу' : 'Очікує API'), note: totals.sales > 0 ? '2 оплати з 4 угод Ferroli (50% CR) · Повна CRM через API' : 'Повний статус угод підтягнеться з Bitrix24 API', green: true }
      ];
    }

    var maxLog = Math.log10(Math.max(10, totals.impressions));
    qs('#funnelList').innerHTML = stages.map(function (st, idx) {
      var barPct = idx === 0 ? 100 : Math.max(6, Math.round((Math.log10(Math.max(2, st.count)) / maxLog) * 100));
      return (
        '<div class="funnel-row">' +
          '<div class="funnel-row-head">' +
            '<span class="funnel-stage-name">' + escapeHtml(st.name) + '</span>' +
            '<div class="funnel-stage-nums">' +
              '<span class="funnel-stage-rate">' + escapeHtml(st.note) + '</span>' +
              '<span class="funnel-stage-count">' + escapeHtml(st.countLabel) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill ' + (st.green ? 'progress-fill--green' : '') + '" style="width:' + barPct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    if (crmLive && state.payload.rejectionReasonsByPeriod && state.payload.rejectionReasonsByPeriod[state.period]) {
      var reasons = state.payload.rejectionReasonsByPeriod[state.period];
      var totalRejects = reasons.reduce(function (acc, r) { return acc + r.count; }, 0);
      qs('#rejectTotalLabel').textContent = 'Усього відмов: ' + totalRejects + ' угод';
      qs('#reasonsList').innerHTML = reasons.map(function (r) {
        var pct = totalRejects > 0 ? Math.round((r.count / totalRejects) * 100) : 0;
        return (
          '<div class="reason-item">' +
            '<div class="reason-top">' +
              '<span class="reason-title">' + escapeHtml(r.reason) + '</span>' +
              '<span class="reason-metrics">' + r.count + ' (' + pct + '%)</span>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            '<div class="reason-action">Дія: ' + escapeHtml(r.action) + '</div>' +
          '</div>'
        );
      }).join('');
    } else {
      var auditItems = state.payload.diagnosticsAudit || [];
      qs('#rejectTotalLabel').textContent = auditItems.length + ' фактичних сигналів (Bitrix24 API очікує підключення)';
      qs('#reasonsList').innerHTML = auditItems.map(function (item) {
        return (
          '<div class="reason-item">' +
            '<div class="reason-top">' +
              '<span class="reason-title">' + escapeHtml(item.reason) + '</span>' +
              '<span class="reason-metrics">' + escapeHtml(item.badge) + '</span>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + item.pct + '%"></div></div>' +
            '<div class="reason-action">Дія: ' + escapeHtml(item.action) + '</div>' +
          '</div>'
        );
      }).join('');
    }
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
        '<text x="' + (padL - 8) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="#6c736e" font-family="JetBrains Mono, monospace">$' + val + '</text>'
      );
    }).join('');

    var horizY = padT + plotH - (horizontal.avgCplUsd / maxCpl) * plotH;
    var horizLine =
      '<line x1="' + padL + '" y1="' + horizY.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + horizY.toFixed(1) + '" stroke="#166534" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<text x="' + (w - padR) + '" y="' + (horizY + 14).toFixed(1) + '" text-anchor="end" font-size="10" fill="#166534" font-family="JetBrains Mono, monospace">Сітка 18 серій: $' + horizontal.avgCplUsd.toFixed(2) + '</text>';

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
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 10).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#191d1a" font-family="JetBrains Mono, monospace">$' + p.pt.cpl.toFixed(2) + '</text>' +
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
    var rate = state.payload.meta.exchangeRateUahPerUsd;
    var landings = Number(qs('#slLandings').value);
    var budgetUsd = Number(qs('#slBudget').value);
    var cplUsd = Number(qs('#slCpl').value);
    var crPct = Number(qs('#slCr').value);
    var checkUah = Number(qs('#slCheck').value);
    var marginPct = Number(qs('#slMargin').value);

    var unitLabel = state.currency === 'UAH' ? '₴' : '$';
    qs('#lblBudget').textContent = 'Середній денний бюджет на 1 лендінг (' + unitLabel + '/день)';
    qs('#lblCpl').textContent = 'Прогнозний CPL (' + unitLabel + ' за заявку)';
    qs('#lblCheck').textContent = 'Середній чек замовлення (' + unitLabel + ')';

    qs('#outLandings').textContent = String(landings);
    qs('#outBudget').textContent = formatSpend(budgetUsd);
    qs('#outCpl').textContent = formatCpl(cplUsd);
    qs('#outCr').textContent = crPct + '%';
    qs('#outCheck').textContent = formatRevenue(checkUah);
    qs('#outMargin').textContent = marginPct + '%';

    qs('#calcWarning').hidden = budgetUsd <= 35;

    var monthlyBudgetUsd = landings * budgetUsd * 30;
    var monthlyBudgetUah = monthlyBudgetUsd * rate;
    var expectedLeads = Math.round(monthlyBudgetUsd / cplUsd);
    var expectedSales = Math.round(expectedLeads * (crPct / 100));
    var revenueUah = expectedSales * checkUah;
    var grossMarginUah = revenueUah * (marginPct / 100);
    var netContributionUah = grossMarginUah - monthlyBudgetUah;
    var roas = monthlyBudgetUah > 0 ? revenueUah / monthlyBudgetUah : 0;
    var marginRoas = monthlyBudgetUah > 0 ? grossMarginUah / monthlyBudgetUah : 0;

    qs('#calcResults').innerHTML =
      '<div class="calc-hero-metric">' +
        '<span>Прогноз чистого маркетингового внеску (Валова маржа − Реклама / міс)</span>' +
        '<strong>' + (netContributionUah >= 0 ? '+' : '') + escapeHtml(formatRevenue(netContributionUah)) + '</strong>' +
        '<small>Валова маржа: ' + escapeHtml(formatRevenue(grossMarginUah)) + ' · Окупність маржі: ' + marginRoas.toFixed(1) + 'x</small>' +
      '</div>' +
      '<div class="calc-subgrid">' +
        '<div class="calc-subitem"><span>Бюджет на рекламу / 30 днів</span><strong>' + escapeHtml(formatSpend(monthlyBudgetUsd)) + '</strong></div>' +
        '<div class="calc-subitem"><span>Цільових лідів / міс</span><strong>' + expectedLeads.toLocaleString('uk-UA') + ' шт.</strong></div>' +
        '<div class="calc-subitem"><span>Продажів у Bitrix24 / міс</span><strong>' + expectedSales.toLocaleString('uk-UA') + ' шт.</strong></div>' +
        '<div class="calc-subitem"><span>Прогнозний виторг / міс</span><strong>' + escapeHtml(window.BogemiaDataService.formatMoneyFromUah(revenueUah, state.currency, rate, true)) + '</strong></div>' +
        '<div class="calc-subitem"><span>ROAS за виторгом</span><strong>' + roas.toFixed(1) + 'x</strong></div>' +
        '<div class="calc-subitem"><span>Частка витрат у виторгу (ДРР)</span><strong>' + (revenueUah > 0 ? ((monthlyBudgetUah / revenueUah) * 100).toFixed(1) : '0.0') + '%</strong></div>' +
      '</div>';
  }

  /* ========================================================================
     8. MODULE 6: EXECUTIVE AI DIGEST & BOGEMIA.UA SYNC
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
      state.status = 'all';
      state.sortKey = 'default';
      qs('#matrixSearch').value = '';
      qs('#channelFilter').value = 'all';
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

    ['#slLandings', '#slBudget', '#slCpl', '#slCr', '#slCheck', '#slMargin'].forEach(function (id) {
      qs(id).addEventListener('input', function () {
        qsa('#calcPresets .preset-btn').forEach(function (b) { b.classList.remove('active'); });
        updateCalculator();
      });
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
      qs('#slMargin').value = preset.margin;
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
    loadAndRender();
  });
})();
