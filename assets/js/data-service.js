/**
 * Bogemia Data Adapter Layer (Demo <-> Live API)
 * Provides a strict boundary between UI presentation and telemetry sources.
 *
 * In MODE = 'demo' (GitHub Pages preview), loads window.BOGEMIA_DASHBOARD_DATA.
 * In MODE = 'live' (production on dashboard.bogemia.ua), queries the protected
 * adm.tools PHP aggregator endpoint using an operator session token.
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

  /**
   * Fetch dashboard telemetry for a given period ('today' | '7d' | '14d' | '30d' | 'all').
   * Falls back safely to demo dataset if Live API is unreachable on preview domain.
   */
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
          errorMessage: 'Сервер Live API (' + state.endpoint + ') ще не підключений на цьому домені — активний безпечний резерв Demo-даних.',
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

  function formatMoneyFromUsd(amountUsd, currency, exchangeRate, compact) {
    var val = currency === 'UAH' ? amountUsd * exchangeRate : amountUsd;
    return formatCurrencyValue(val, currency, compact);
  }

  function formatMoneyFromUah(amountUah, currency, exchangeRate, compact) {
    var val = currency === 'USD' ? amountUah / exchangeRate : amountUah;
    return formatCurrencyValue(val, currency, compact);
  }

  function formatCurrencyValue(val, currency, compact) {
    var symbol = currency === 'UAH' ? '₴' : '$';
    if (compact && Math.abs(val) >= 1000000) {
      var mln = (val / 1000000).toFixed(2).replace('.', ',');
      return currency === 'UAH' ? mln + ' млн ₴' : '$' + mln + 'M';
    }
    var hasDecimals = currency === 'USD' && Math.abs(val) < 100 && Math.abs(val - Math.round(val)) > 0.005;
    var formatted = Math.round(val).toLocaleString('uk-UA');
    if (hasDecimals) {
      formatted = val.toFixed(2).replace('.', ',');
    }
    return currency === 'UAH' ? formatted + ' ' + symbol : symbol + formatted;
  }

  function formatCplFromUsd(cplUsd, currency, exchangeRate) {
    if (!cplUsd || cplUsd <= 0) return '—';
    if (currency === 'UAH') {
      return Math.round(cplUsd * exchangeRate).toLocaleString('uk-UA') + ' ₴';
    }
    return '$' + cplUsd.toFixed(2);
  }

  return {
    getConfig: getConfig,
    setConfig: setConfig,
    loadDashboardState: loadDashboardState,
    formatMoneyFromUsd: formatMoneyFromUsd,
    formatMoneyFromUah: formatMoneyFromUah,
    formatCurrencyValue: formatCurrencyValue,
    formatCplFromUsd: formatCplFromUsd
  };
})();
