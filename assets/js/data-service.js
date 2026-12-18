/**
 * Bogemia Data Adapter Layer (Demo <-> Live API)
 * Provides a strict boundary between UI presentation and telemetry sources.
 *
 * Unified Executive Currency: EUR (default), UAH, USD.
 * Meta (USD) and Google Ads (UAH, x1.20 incl. +20% VAT) convert cleanly to EUR
 * using the daily internal cross-rates from Bogemia's pricing platform.
 *
 * Zero PII and zero cost-of-goods / margin secrets are ever serialized here.
 */

window.BogemiaDataService = (function () {
  var STORAGE_MODE_KEY = 'bogemia_dash_data_mode';
  var STORAGE_ENDPOINT_KEY = 'bogemia_dash_live_endpoint';

  function getInitialMode() {
    try {
      var saved = localStorage.getItem(STORAGE_MODE_KEY);
      if (saved === 'live' || saved === 'demo') return saved;
    } catch (e) {}
    return 'demo';
  }

  function getEndpoint() {
    try {
      var saved = localStorage.getItem(STORAGE_ENDPOINT_KEY);
      if (saved && saved.indexOf('https://') === 0) return saved;
    } catch (e) {}
    return (window.BOGEMIA_DASHBOARD_DATA && window.BOGEMIA_DASHBOARD_DATA.meta.liveEndpointDefault) || 'https://dashboard-api.bogemia.ua/api/metrics.php';
  }

  var state = {
    mode: getInitialMode(),
    endpoint: getEndpoint()
  };

  function setConfig(nextMode, nextEndpoint) {
    if (nextMode === 'live' || nextMode === 'demo') {
      state.mode = nextMode;
      try { localStorage.setItem(STORAGE_MODE_KEY, nextMode); } catch (e) {}
    }
    if (typeof nextEndpoint === 'string' && nextEndpoint.trim().indexOf('https://') === 0) {
      state.endpoint = nextEndpoint.trim();
      try { localStorage.setItem(STORAGE_ENDPOINT_KEY, state.endpoint); } catch (e) {}
    }
  }

  function getConfig() {
    return {
      mode: state.mode,
      endpoint: state.endpoint
    };
  }

  async function loadDashboardState(periodId, token) {
    var demoPayload = window.BOGEMIA_DASHBOARD_DATA;
    if (state.mode === 'live') {
      try {
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var timerId = controller ? setTimeout(function () { controller.abort(); }, 6500) : null;
        var url = state.endpoint + '?period=' + encodeURIComponent(periodId);
        var headers = { 'Accept': 'application/json' };
        if (token) {
          headers['Authorization'] = 'Bearer ' + token;
        }
        var res = await fetch(url, {
          method: 'GET',
          headers: headers,
          signal: controller ? controller.signal : undefined
        });
        if (timerId) clearTimeout(timerId);
        if (!res.ok) {
          throw new Error('HTTP ' + res.status);
        }
        var json = await res.json();
        if (json && Array.isArray(json.landings)) {
          return {
            source: 'live',
            fallbackUsed: false,
            errorMessage: null,
            payload: json
          };
        }
        throw new Error('Invalid schema');
      } catch (err) {
        return {
          source: 'demo',
          fallbackUsed: true,
          errorMessage: 'Сервер Live API (' + state.endpoint + ') ще не підключений на цьому домені — активний безпечний резерв зведеного звіту.',
          payload: demoPayload
        };
      }
    }

    return {
      source: 'demo',
      fallbackUsed: false,
      errorMessage: null,
      payload: demoPayload
    };
  }

  function resolveRates(ratesOrUahPerUsd) {
    if (ratesOrUahPerUsd && typeof ratesOrUahPerUsd === 'object') {
      return {
        uahPerUsd: Number(ratesOrUahPerUsd.exchangeRateUahPerUsd) || 41.60,
        uahPerEur: Number(ratesOrUahPerUsd.exchangeRateUahPerEur) || 44.50
      };
    }
    var uahPerUsd = Number(ratesOrUahPerUsd) || 41.60;
    var uahPerEur = (window.BOGEMIA_DASHBOARD_DATA && window.BOGEMIA_DASHBOARD_DATA.meta && window.BOGEMIA_DASHBOARD_DATA.meta.exchangeRateUahPerEur) || 44.50;
    return { uahPerUsd: uahPerUsd, uahPerEur: uahPerEur };
  }

  function convertUahTo(amountUah, currency, ratesOrUahPerUsd) {
    var r = resolveRates(ratesOrUahPerUsd);
    if (currency === 'EUR') return amountUah / r.uahPerEur;
    if (currency === 'USD') return amountUah / r.uahPerUsd;
    return amountUah;
  }

  function convertUsdTo(amountUsd, currency, ratesOrUahPerUsd) {
    var r = resolveRates(ratesOrUahPerUsd);
    if (currency === 'EUR') return (amountUsd * r.uahPerUsd) / r.uahPerEur;
    if (currency === 'UAH') return amountUsd * r.uahPerUsd;
    return amountUsd;
  }

  function convertEurTo(amountEur, currency, ratesOrUahPerUsd) {
    var r = resolveRates(ratesOrUahPerUsd);
    if (currency === 'UAH') return amountEur * r.uahPerEur;
    if (currency === 'USD') return (amountEur * r.uahPerEur) / r.uahPerUsd;
    return amountEur;
  }

  function formatMoneyFromUsd(amountUsd, currency, ratesOrUahPerUsd, compact) {
    var val = convertUsdTo(amountUsd, currency, ratesOrUahPerUsd);
    return formatCurrencyValue(val, currency, compact);
  }

  function formatMoneyFromUah(amountUah, currency, ratesOrUahPerUsd, compact) {
    var val = convertUahTo(amountUah, currency, ratesOrUahPerUsd);
    return formatCurrencyValue(val, currency, compact);
  }

  function formatMoneyFromEur(amountEur, currency, ratesOrUahPerUsd, compact) {
    var val = convertEurTo(amountEur, currency, ratesOrUahPerUsd);
    return formatCurrencyValue(val, currency, compact);
  }

  function formatCurrencyValue(val, currency, compact) {
    var symbol = currency === 'UAH' ? '₴' : (currency === 'EUR' ? '€' : '$');
    if (compact && Math.abs(val) >= 1000000) {
      var mln = (val / 1000000).toFixed(2).replace('.', ',');
      if (currency === 'UAH') return mln + ' млн ₴';
      if (currency === 'EUR') return mln + ' млн €';
      return '$' + mln + 'M';
    }
    var isForeign = currency === 'USD' || currency === 'EUR';
    var hasDecimals = isForeign && Math.abs(val) < 1000 && Math.abs(val - Math.round(val)) > 0.005;
    var formatted = Math.round(val).toLocaleString('uk-UA');
    if (hasDecimals) {
      formatted = val.toFixed(2);
    }
    if (currency === 'UAH' || currency === 'EUR') {
      return formatted + ' ' + symbol;
    }
    return symbol + formatted;
  }

  function formatCplFromUsd(cplUsd, currency, ratesOrUahPerUsd) {
    if (!cplUsd || cplUsd <= 0) return '—';
    var val = convertUsdTo(cplUsd, currency, ratesOrUahPerUsd);
    if (currency === 'UAH') {
      return Math.round(val).toLocaleString('uk-UA') + ' ₴';
    }
    if (currency === 'EUR') {
      return val.toFixed(2) + ' €';
    }
    return '$' + val.toFixed(2);
  }

  return {
    getConfig: getConfig,
    setConfig: setConfig,
    loadDashboardState: loadDashboardState,
    convertUahTo: convertUahTo,
    convertUsdTo: convertUsdTo,
    convertEurTo: convertEurTo,
    formatMoneyFromUsd: formatMoneyFromUsd,
    formatMoneyFromUah: formatMoneyFromUah,
    formatMoneyFromEur: formatMoneyFromEur,
    formatCurrencyValue: formatCurrencyValue,
    formatCplFromUsd: formatCplFromUsd
  };
})();
