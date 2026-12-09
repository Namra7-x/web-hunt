// 0a. Optional encrypted preview gate (?pk=<key> or #pk=<key>; ?pk=off resets)
  try {
    var __pkKey = '__agy_pk_v1';
    var __pkSearch = new URLSearchParams(window.location.search || '');
    var __pkRawHash = (window.location.hash || '').replace(/^#/, '');
    var __pkHashParams =
      __pkRawHash.indexOf('pk=') !== -1
        ? new URLSearchParams(__pkRawHash)
        : null;
    var __pkIncoming =
      __pkSearch.get('pk') || (__pkHashParams && __pkHashParams.get('pk'));

    if (__pkIncoming) {
      if (
        __pkIncoming === 'off' ||
        __pkIncoming === 'reset' ||
        __pkIncoming === '0'
      ) {
        localStorage.removeItem(__pkKey);
      } else if (__pkIncoming.length >= 16 && __pkIncoming.length <= 64) {
        localStorage.setItem(
          __pkKey,
          JSON.stringify({
            k: __pkIncoming,
            exp: Date.now() + 14 * 86400 * 1000,
          })
        );
      }
      __pkSearch.delete('pk');
      var __nextSearch = __pkSearch.toString();
      var __nextHash = window.location.hash || '';
      if (__pkHashParams) {
        __pkHashParams.delete('pk');
        var __remHash = __pkHashParams.toString();
        __nextHash = __remHash ? '#' + __remHash : '';
      }
      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname +
          (__nextSearch ? '?' + __nextSearch : '') +
          __nextHash
      );
    }

    var __pkStoredRaw = localStorage.getItem(__pkKey);
    if (__pkStoredRaw) {
      var __pkParsed = JSON.parse(__pkStoredRaw);
      if (
        __pkParsed &&
        __pkParsed.k &&
        (!__pkParsed.exp || __pkParsed.exp > Date.now())
      ) {
        window.__agyActivePk = __pkParsed.k;
        var __pkPath = (window.location.pathname || '').replace(/\/+$/, '');
        if (
          __pkPath === '' ||
          __pkPath === '/pricing' ||
          __pkPath === '/use-cases/enterprise' ||
          __pkPath === '/docs/workspace' ||
          __pkPath === '/docs/enterprise'
        ) {
          document.documentElement.setAttribute('data-agy-pk-pending', 'true');
          window.setTimeout(function () {
            document.documentElement.removeAttribute('data-agy-pk-pending');
          }, 1500);
        }
      } else {
        localStorage.removeItem(__pkKey);
      }
    }
  } catch (_) {}

  // 0. Suppress benign Chromium View Transition abort / skip rejections during rapid clicks
  window.addEventListener('unhandledrejection', function (event) {
    if (
      event &&
      event.reason &&
      typeof event.reason.message === 'string' &&
      (event.reason.message.indexOf('Transition was aborted') !== -1 ||
        event.reason.message.indexOf('Transition was skipped') !== -1)
    ) {
      event.preventDefault();
    }
  });

  // 1. Canonical hostname redirect (www.antigravity.google -> antigravity.google)
  try {
    var host = (window.location && window.location.hostname) || '';
    if (host === 'www.antigravity.google') {
      var pathname = window.location.pathname || '/';
      var search = window.location.search || '';
      var hash = window.location.hash || '';
      window.location.replace(
        'https://antigravity.google' + pathname + search + hash
      );
    }
  } catch (_) {}

  // 2. Early slow-connection & Save-Data detection
  try {
    var __agyConn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    var __agySaveData = Boolean(__agyConn && __agyConn.saveData);
    var __agyHasRtt =
      !__agyConn || typeof __agyConn.rtt !== 'number' || __agyConn.rtt > 0;
    var __agyEffType = __agyConn && __agyConn.effectiveType;
    var __agyIsSlowEff =
      __agyHasRtt &&
      (__agyEffType === 'slow-2g' ||
        __agyEffType === '2g' ||
        __agyEffType === '3g');
    var __agyIsLowDownlink = Boolean(
      __agyHasRtt &&
        __agyConn &&
        !__agyEffType &&
        typeof __agyConn.downlink === 'number' &&
        __agyConn.downlink > 0 &&
        __agyConn.downlink < 1.5
    );
    var __agyIsSlow = __agySaveData || __agyIsSlowEff || __agyIsLowDownlink;
    var __agyTier = __agySaveData
      ? 'save-data'
      : __agyIsSlow
        ? 'slow'
        : 'fast';

    document.documentElement.setAttribute('data-connection', __agyTier);
    if (document.documentElement.dataset) {
      document.documentElement.dataset.connection = __agyTier;
    }

    window.__agyIsSlowConnection = function () {
      try {
        var c =
          navigator.connection ||
          navigator.mozConnection ||
          navigator.webkitConnection;
        if (c) {
          if (c.saveData) {
            document.documentElement.setAttribute(
              'data-connection',
              'save-data'
            );
            return true;
          }
          var hasRtt = typeof c.rtt !== 'number' || c.rtt > 0;
          if (
            hasRtt &&
            (c.effectiveType === 'slow-2g' ||
              c.effectiveType === '2g' ||
              c.effectiveType === '3g' ||
              (!c.effectiveType &&
                typeof c.downlink === 'number' &&
                c.downlink > 0 &&
                c.downlink < 1.5))
          ) {
            document.documentElement.setAttribute('data-connection', 'slow');
            return true;
          }
          document.documentElement.setAttribute('data-connection', 'fast');
          return false;
        }
      } catch (_) {}
      var attr = document.documentElement.getAttribute('data-connection');
      return attr === 'slow' || attr === 'save-data';
    };
  } catch (e) {
    window.__agyIsSlowConnection = function () {
      return false;
    };
  }

  // 2b. Early mobile/tablet OS detection (prevents FOUC on mobile handoff CTAs)
  try {
    var __agyUa = navigator.userAgent || '';
    var __agyUaData = navigator.userAgentData;
    var __agyIsGooglebook =
      Boolean(
        __agyUaData &&
          __agyUaData.platform === 'Android' &&
          __agyUaData.mobile === false
      ) || /googlebook|cros/i.test(__agyUa);
    var __agyIsIpadDesktop =
      !__agyIsGooglebook &&
      navigator.maxTouchPoints > 0 &&
      /macintosh/i.test(__agyUa);
    var __agyIsMobileDevice =
      !__agyIsGooglebook &&
      (Boolean(__agyUaData && __agyUaData.mobile === true) ||
        /Mobi|Android|iPhone|iPad|iPod/i.test(__agyUa) ||
        __agyIsIpadDesktop);
    if (__agyIsMobileDevice) {
      document.documentElement.setAttribute('data-mobile-device', 'true');
    }
  } catch (_) {}

  // 3. Sync ?hl= / ?lang= URL parameters to localStorage and set anti-FOUC masking
  try {
    var __agyNonDefault = [
      'en-GB',
      'en-CA',
      'hi',
      'ja',
      'ko',
      'zh-CN',
      'zh-TW',
      'id',
      'th',
      'de',
      'fr-FR',
      'it',
      'pl',
      'pt-BR',
      'es-ES',
      'es-MX'
    ];
    var __agyParams = new URLSearchParams(window.location.search);
    var __agyHl = __agyParams.get('hl') || __agyParams.get('lang');
    if (
      __agyHl &&
      (__agyHl === 'en-US' || __agyNonDefault.indexOf(__agyHl) !== -1)
    ) {
      window.localStorage.setItem('antigravity_locale', __agyHl);
    }
    var __agyLoc = window.localStorage.getItem('antigravity_locale');
    if (__agyLoc && __agyNonDefault.indexOf(__agyLoc) !== -1) {
      document.documentElement.lang = __agyLoc;
      document.documentElement.setAttribute('data-i18n-pending', 'true');
      window.__agyI18nTimer = window.setTimeout(function () {
        document.documentElement.removeAttribute('data-i18n-pending');
      }, 350);
    }
  } catch (e) {}

  // 4. Adaptive Speculation Rules: dynamically injected ONLY on fast connections
  try {
    if (
      typeof window.__agyIsSlowConnection === 'function' &&
      !window.__agyIsSlowConnection() &&
      'supports' in HTMLScriptElement &&
      HTMLScriptElement.supports('speculationrules')
    ) {
      var __agySpecScript = document.createElement('script');
      __agySpecScript.type = 'speculationrules';
      __agySpecScript.textContent = JSON.stringify({
        prefetch: [
          {
            where: {
              and: [
                { href_matches: '/*' },
                { not: { href_matches: '/api/*' } },
                { not: { selector_matches: '[download], [target=_blank]' } }
              ]
            },
            eagerness: 'moderate'
          }
        ],
        prerender: [
          {
            urls: ['/download/', '/pricing/', '/docs/getting-started/'],
            eagerness: 'conservative'
          }
        ]
      });
      (document.head || document.documentElement).appendChild(__agySpecScript);
    }
  } catch (e) {}