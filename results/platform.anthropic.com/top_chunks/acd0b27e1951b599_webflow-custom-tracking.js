/**
 * webflow-custom-tracking.js
 * Hosted here to provide custom tracking functionality for anthropic.com
 * pages published via Webflow reverse proxy.
 *
 * Contains:
 * - Universal sticky parameters (UTM tracking)
 * - Analytics event tracking (antalytics, through the shared Webflow loader)
 * - Cross-domain link wrapping
 *
 * Dependencies: window.antalyticsWebflow, installed by
 * https://claude.com/shared/webflow-antalytics.js (claude-com repo, injected
 * by webflow-privacy-banner.js). It may evaluate after this script, so the
 * stub below queues early calls.
 */

/* Universal Sticky Parameters // Keeps the campaign parameters a visitor arrived with and re-attaches them to links, under the visitor's consent */

(function () {
  'use strict';

  // The address parameters that are kept and re-attached, with the consent each waits for:
  // campaign tags need analytics consent, ad click ids need marketing consent as well. A name
  // that is not listed is never kept.
  const TRACKED_PARAMS = {
    utm_source: 'analytics',
    utm_medium: 'analytics',
    utm_campaign: 'analytics',
    utm_term: 'analytics',
    utm_content: 'analytics',
    utm_id: 'analytics',
    gclid: 'marketing',
    dclid: 'marketing',
    gbraid: 'marketing',
    wbraid: 'marketing',
    fbclid: 'marketing',
    msclkid: 'marketing',
    li_fat_id: 'marketing',
  };

  // Configuration
  const CONFIG = {
    storageKey: 'tracking_params',
    domainExcludePatterns: [
      /^mailto:/,
      /^tel:/,
      /^javascript:/,
      /^#/,
      /^sms:/,
      /\.pdf$/,
      /\.jpg$/,
      /\.png$/,
      /\.gif$/,
    ],
    maxObserverTime: 5000, // 5 seconds
    observerDebounceMs: 200,
    sessionLength: 30, // How long to persist parameters (in minutes)
    debug: false, // Set to true to enable console logging
  };

  // Debug logger
  const log = function (...args) {
    if (CONFIG.debug) {
      console.log('[Param Tracker]', ...args);
    }
  };

  // The visitor's choice at the time of the call, never cached. Same test as hasConsent in
  // claude.com/shared/webflow-antalytics.js (claude-com repo): only a value of exactly true
  // grants, and a missing answer, a malformed cookie or an error all mean no.
  function hasConsent(category) {
    try {
      if (navigator.globalPrivacyControl) return false;
      const saved = document.cookie.match(/(?:^|;\s*)anthropic-consent-preferences=([^;]+)/);
      if (saved) return JSON.parse(decodeURIComponent(saved[1]))[category] === true;
      const published = window.__anthropicEffectiveConsent;
      if (published && typeof published[category] === 'boolean')
        return published[category] === true;
      return false;
    } catch (e) {
      return false;
    }
  }

  // Whether there is an answer yet: Global Privacy Control, a saved consent cookie (readable or
  // not) or a choice the banner has published. Until there is, what an earlier page stored is
  // neither read nor removed, and no link is touched.
  function consentDecided() {
    try {
      if (navigator.globalPrivacyControl) return true;
      if (/(?:^|;\s*)anthropic-consent-preferences=/.test(document.cookie)) return true;
      const published = window.__anthropicEffectiveConsent;
      return typeof published === 'object' && published !== null;
    } catch (e) {
      return true;
    }
  }

  // The names of TRACKED_PARAMS the visitor allows right now.
  function allowedNames() {
    if (!hasConsent('analytics')) return [];
    const marketing = hasConsent('marketing');
    return Object.keys(TRACKED_PARAMS).filter(
      (name) => TRACKED_PARAMS[name] === 'analytics' || marketing,
    );
  }

  function onlyAllowed(params) {
    const kept = {};
    allowedNames().forEach((name) => {
      if (params && typeof params[name] === 'string' && params[name] !== '') {
        kept[name] = params[name];
      }
    });
    return kept;
  }

  function decodeQueryPart(text) {
    try {
      return decodeURIComponent(text.replace(/\+/g, ' '));
    } catch (e) {
      return text;
    }
  }

  // An href as the text before its query, the query's "name=value" pieces and the fragment, all
  // read between lead and trail. hasQuery tells "/a?" (one empty piece) from "/a" (no query).
  function splitHref(href) {
    // lead and trail are what a browser drops from both ends of an href before reading it: every
    // character up to and including the space (code 0x20)
    let start = 0;
    let end = href.length;
    while (start < end && href.charCodeAt(start) <= 0x20) start++;
    while (end > start && href.charCodeAt(end - 1) <= 0x20) end--;
    const url = href.slice(start, end);
    const fragmentAt = url.indexOf('#');
    const beforeFragment = fragmentAt === -1 ? url : url.slice(0, fragmentAt);
    const queryAt = beforeFragment.indexOf('?');
    return {
      lead: href.slice(0, start),
      url: url,
      beforeFragment: beforeFragment,
      path: queryAt === -1 ? beforeFragment : beforeFragment.slice(0, queryAt),
      hasQuery: queryAt !== -1,
      pieces: queryAt === -1 ? [] : beforeFragment.slice(queryAt + 1).split('&'),
      fragment: fragmentAt === -1 ? '' : url.slice(fragmentAt),
      trail: href.slice(end),
    };
  }

  function pieceName(piece) {
    const equalsAt = piece.indexOf('=');
    return decodeQueryPart(equalsAt === -1 ? piece : piece.slice(0, equalsAt));
  }

  function pieceValue(piece) {
    const equalsAt = piece.indexOf('=');
    return equalsAt === -1 ? '' : decodeQueryPart(piece.slice(equalsAt + 1));
  }

  // Whether `href` leads to this site or one of its subdomains. Not a URL: no.
  function isThisSite(href) {
    let host;
    try {
      host = new URL(href, window.location.href).hostname;
    } catch (e) {
      return false;
    }
    const currentHost = window.location.hostname;
    return host === currentHost || host.endsWith('.' + currentHost.split('.').slice(-2).join('.'));
  }

  // Utility Functions
  const utils = {
    // Debounce function to limit executions
    debounce: function (func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    // The allowed parameters in the current address
    getTrackingParams: function () {
      const urlParams = new URLSearchParams(window.location.search);
      const inAddress = {};
      Object.keys(TRACKED_PARAMS).forEach((name) => {
        const value = urlParams.get(name);
        if (value) inAddress[name] = value;
      });
      const params = onlyAllowed(inAddress);
      log('Extracted params:', params);
      return params;
    },

    // Store the allowed ones of these parameters, with an expiry
    storeTrackingParams: function (params) {
      const allowed = onlyAllowed(params);
      if (Object.keys(allowed).length > 0) {
        try {
          const data = {
            params: allowed,
            expiry: Date.now() + CONFIG.sessionLength * 60 * 1000,
          };
          sessionStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
          log('Stored params:', data);
        } catch (e) {
          log('Storage failed:', e);
        }
      }
    },

    // The stored parameters the visitor allows right now. What is stored but no longer allowed,
    // has expired or cannot be read is removed from storage, not just left out of the answer.
    // Before there is an answer about consent the entry is left as it is and nothing is returned.
    getStoredTrackingParams: function () {
      if (!consentDecided()) return {};

      try {
        const stored = sessionStorage.getItem(CONFIG.storageKey);
        if (!stored) return {};

        const data = JSON.parse(stored);
        const usable =
          data && typeof data.expiry === 'number' && Date.now() <= data.expiry && data.params;
        const params = usable ? onlyAllowed(data.params) : {};

        if (Object.keys(params).length === 0) {
          sessionStorage.removeItem(CONFIG.storageKey);
          return {};
        }
        if (Object.keys(params).length !== Object.keys(data.params).length) {
          sessionStorage.setItem(
            CONFIG.storageKey,
            JSON.stringify({ params: params, expiry: data.expiry }),
          );
        }

        log('Retrieved params:', params);
        return params;
      } catch (e) {
        log('Retrieval failed:', e);
        try {
          sessionStorage.removeItem(CONFIG.storageKey);
        } catch (e2) {
          // Storage is unavailable; there is nothing to remove
        }
        return {};
      }
    },

    // What adding `params` to `url` would give: { href, added }, or null when the link leaves
    // the site, is blank, is no URL or has nothing to add. New pieces go after "?" when there is no
    // query and after "&" when there is one, even an empty one, so removeParameters can undo it.
    appendParameters: function (url, params) {
      if (!url || typeof url !== 'string') return null;

      // Skip external domains (unless it's a subdomain)
      if (!isThisSite(url)) return null;

      const parts = splitHref(url);
      // A blank href leads to the current page, and a "?" would replace that page's query
      if (parts.url === '') return null;
      const present = parts.pieces.map(pieceName);
      const added = {};
      const addedPieces = [];
      Object.keys(params).forEach((name) => {
        if (present.includes(name)) return;
        let encoded;
        try {
          encoded = encodeURIComponent(params[name]);
        } catch (e) {
          return; // a value that cannot be encoded, such as half of a surrogate pair
        }
        added[name] = params[name];
        addedPieces.push(name + '=' + encoded);
      });
      if (addedPieces.length === 0) return null;

      return {
        href:
          parts.lead +
          parts.beforeFragment +
          (parts.hasQuery ? '&' : '?') +
          addedPieces.join('&') +
          parts.fragment +
          parts.trail,
        added: added,
      };
    },

    // `url` without the pieces of its query that have a name in `written` and one of the values
    // listed there for it. The "?" goes too when no piece is left and the path is not empty: a
    // link that had no query before appendParameters, or one the page wrote with only such pieces.
    removeParameters: function (url, written) {
      const parts = splitHref(url);
      const isOurs = (piece) => {
        const name = pieceName(piece);
        return (
          Object.prototype.hasOwnProperty.call(written, name) &&
          written[name].includes(pieceValue(piece))
        );
      };
      const kept = parts.pieces.filter((piece) => !isOurs(piece));
      if (kept.length === parts.pieces.length) return url;
      const query = kept.length === 0 && parts.path !== '' ? '' : '?' + kept.join('&');
      return parts.lead + parts.path + query + parts.fragment + parts.trail;
    },

    // Check if URL should be excluded
    shouldExcludeURL: function (url) {
      const read = splitHref(url).url;
      return CONFIG.domainExcludePatterns.some((pattern) => pattern.test(read));
    },
  };

  // Every name and value this script has written since the page loaded. A refusal takes them off
  // every link to this site, and the click ids also off links elsewhere, whichever link they are
  // on: a copy, a link that was out of the document, or one where the page wrote the same piece.
  const everWritten = {};

  function linksIn(root) {
    const inside = Array.from(root.querySelectorAll('a[href]'));
    return root.matches && root.matches('a[href]') ? [root].concat(inside) : inside;
  }

  // Adds the stored, allowed parameters to every link of this site that lacks them
  function updateLinks() {
    const storedParams = utils.getStoredTrackingParams();

    if (Object.keys(storedParams).length === 0) return;

    linksIn(document).forEach((link) => {
      const href = link.getAttribute('href');

      // Skip if URL should be excluded
      if (!href || utils.shouldExcludeURL(href)) return;

      const change = utils.appendParameters(href, storedParams);
      if (!change) return;

      link.setAttribute('href', change.href);
      Object.keys(change.added).forEach((name) => {
        everWritten[name] = everWritten[name] || [];
        if (!everWritten[name].includes(change.added[name])) {
          everWritten[name].push(change.added[name]);
        }
      });
      log('Updated link:', href, '→', change.href);
    });
  }

  // What this script has written and the visitor does not allow now, or null when there is none
  function writtenAndRefused() {
    const allowed = allowedNames();
    const refused = {};
    Object.keys(everWritten).forEach((name) => {
      if (!allowed.includes(name)) refused[name] = everWritten[name];
    });
    return Object.keys(refused).length > 0 ? refused : null;
  }

  // Takes back off the links in `root` what this script wrote and the visitor no longer allows.
  // A link to another site loses only click ids: one belongs to this visit and is never in a
  // page's own HTML, so it came from this visit, while a tag's value may be the page's own.
  function takeBackFromLinks(root, refused) {
    const refusedClickIds = {};
    Object.keys(refused).forEach((name) => {
      if (TRACKED_PARAMS[name] === 'marketing') refusedClickIds[name] = refused[name];
    });

    linksIn(root).forEach((link) => {
      const href = link.getAttribute('href');
      const cleaned = utils.removeParameters(href, isThisSite(href) ? refused : refusedClickIds);
      if (cleaned !== href) {
        link.setAttribute('href', cleaned);
        log('Restored link:', href, 'to', cleaned);
      }
    });
  }

  // After a refusal, links may still arrive that carry what was written earlier: a filtered list
  // putting its items back, or a copy of a link. This observer cleans them as they arrive, and
  // unlike the one below it is never disconnected.
  let returningLinksObserver;
  function watchForReturningLinks() {
    if (returningLinksObserver) return;
    returningLinksObserver = new MutationObserver((mutations) => {
      const refused = consentDecided() && writtenAndRefused();
      if (!refused) return;
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) takeBackFromLinks(node, refused);
        });
      });
    });
    returningLinksObserver.observe(document.body, { childList: true, subtree: true });
  }

  // Takes back what is no longer allowed, from storage and from every link in the document,
  // without storing or adding anything
  function takeBackEverywhere() {
    if (!consentDecided()) return;
    utils.getStoredTrackingParams();
    const refused = writtenAndRefused();
    if (!refused) return;
    takeBackFromLinks(document, refused);
    watchForReturningLinks();
  }

  // Brings storage and links in line with the visitor's choice as it is now. Runs at load, on
  // browser navigation, whenever the consent banner publishes a choice, and when the page comes
  // back from the back-forward cache.
  function sync() {
    if (!consentDecided()) return;

    if (allowedNames().length === 0) {
      try {
        sessionStorage.removeItem(CONFIG.storageKey);
      } catch (e) {
        log('Storage failed:', e);
      }
    } else {
      // Store new parameters if present
      const currentParams = utils.getTrackingParams();
      if (Object.keys(currentParams).length > 0) {
        utils.storeTrackingParams(currentParams);
      }
    }

    takeBackEverywhere();
    updateLinks();
  }

  // Optimized mutation observer
  let observer;
  function setupObserver() {
    // Debounced update function
    const debouncedUpdate = utils.debounce(updateLinks, CONFIG.observerDebounceMs);

    observer = new MutationObserver((mutations) => {
      // Check if any mutation contains new links
      const hasNewLinks = mutations.some((mutation) => {
        return Array.from(mutation.addedNodes).some(
          (node) => node.nodeType === 1 && (node.tagName === 'A' || node.querySelector('a')),
        );
      });

      if (hasNewLinks) {
        debouncedUpdate();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Disconnect observer after timeout to prevent memory leaks
    setTimeout(() => {
      if (observer) {
        observer.disconnect();
        observer = null;
        log('Observer disconnected');
      }
    }, CONFIG.maxObserverTime);
  }

  // Initialize function
  function init() {
    log('Initializing...');

    sync();

    // Setup mutation observer
    setupObserver();
  }

  // Event listeners
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Handle browser navigation
  window.addEventListener('popstate', init);

  // The consent banner fires this after publishing a choice, at load and on every save
  window.addEventListener('anthropic-consent-updated', sync);

  // A choice saved on another page or in another tab fires nothing here, so the page looks again
  // when it is restored from the back-forward cache and when its tab is shown again. The second
  // only takes back: storing again would restart the thirty minutes.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') takeBackEverywhere();
  });

  // Clean up on page unload (optional)
  window.addEventListener('beforeunload', () => {
    if (observer) {
      observer.disconnect();
    }
  });

  // Expose API for external use (optional). Every method obeys the visitor's choice.
  window.paramTracker = {
    getStoredParams: utils.getStoredTrackingParams,
    refreshLinks: updateLinks,
    addCustomParams: function (customParams) {
      const currentParams = utils.getStoredTrackingParams();
      const mergedParams = Object.assign({}, currentParams, customParams);
      utils.storeTrackingParams(mergedParams);
      updateLinks();
    },
    clearParams: function () {
      sessionStorage.removeItem(CONFIG.storageKey);
      log('Parameters cleared');
    },
  };
})();

/* Analytics tracking */

(function () {
  'use strict';

  // The loader's queue stub (contract shared with the claude-com repo's
  // webflow-antalytics.js): entries are ['track', name, props], ['page'] or
  // ['ready', fn], drained in order when the loader installs its methods.
  function antalyticsWebflow() {
    window.antalyticsWebflow = window.antalyticsWebflow || { q: [] };
    return window.antalyticsWebflow;
  }

  function track(event, properties) {
    var aw = antalyticsWebflow();
    if (typeof aw.track === 'function') aw.track(event, properties);
    else aw.q.push(['track', event, properties]);
  }

  function page() {
    var aw = antalyticsWebflow();
    if (typeof aw.page === 'function') aw.page();
    else aw.q.push(['page']);
  }

  // fn runs once the SDK has initialized (immediately if it already has),
  // which requires analytics consent; it never runs without it.
  function ready(fn) {
    var aw = antalyticsWebflow();
    if (typeof aw.ready === 'function') aw.ready(fn);
    else aw.q.push(['ready', fn]);
  }

  // Only the page view is queued at parse time (the loader holds it until
  // consent and SDK init, and beacons it if the visitor leaves first). Clicks,
  // forms and scroll depth are wired inside ready(): nothing interactive is
  // recorded before consent.
  function initTracking() {
    // Send custom Page Viewed event
    // Mirror payload changes in src/hooks/useSegment.ts:trackPageView, which
    // emits the same event for Next.js-served pages.
    track('anthropicdotcom.page.viewed', {
      page_title: document.title,
      page_url: window.location.href,
      page_path: window.location.pathname,
      referrer: document.referrer || 'direct',
      prefers_color_scheme: window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
    });

    // The generic page view (page_viewed), once per page load.
    page();

    ready(initInteractionTracking);
  }

  function initInteractionTracking() {
    // Track clicks on elements with data-cta attribute
    document.addEventListener('click', function (event) {
      const element = event.target;
      const ctaElement = element.closest('[data-cta]');
      if (ctaElement) {
        const ctaData = {
          cta: ctaElement.getAttribute('data-cta'),
          cta_copy: ctaElement.getAttribute('data-cta-copy'),
          cta_position: ctaElement.getAttribute('data-cta-position'),
        };
        Object.keys(ctaData).forEach((key) => {
          if (ctaData[key] === null || ctaData[key] === undefined) {
            delete ctaData[key];
          }
        });
        track('anthropicdotcom.cta.clicked', ctaData);
      }
    });

    // Track Iterable newsletter form submissions
    document.querySelectorAll('[data-form="iterable"]').forEach((form, index) => {
      // Ensure form wrapper exists
      const formWrapper = form.closest('.w-form');
      if (!formWrapper) return;

      // Flag to prevent duplicate tracking
      let isTracking = false;

      form.addEventListener('submit', function (e) {
        if (isTracking) return;
        isTracking = true;

        // Build consistent event properties. The email address is not sent:
        // the SDK's PII scrub and the relay drop it anyway.
        const baseProperties = {
          form_name: form.getAttribute('data-name') || 'newsletter',
          form_id: form.getAttribute('id') || `newsletter-form-${index}`,
          page_path: window.location.pathname,
          page_url: window.location.href,
          page_title: document.title,
          referrer: document.referrer || 'direct',
          timestamp: new Date().toISOString(),
        };

        // Monitor for Webflow's response
        let attempts = 0;
        const maxAttempts = 30; // 15 seconds maximum

        const checkFormState = setInterval(() => {
          attempts++;

          // Check for success state
          const successBlock = formWrapper.querySelector('.w-form-done');
          const errorBlock = formWrapper.querySelector('.w-form-fail');
          const successVisible =
            successBlock && window.getComputedStyle(successBlock).display === 'block';
          const errorVisible =
            errorBlock && window.getComputedStyle(errorBlock).display === 'block';

          if (successVisible) {
            // Track successful subscription
            track('anthropicdotcom.newsletter.subscribed', baseProperties);
            clearInterval(checkFormState);
            isTracking = false;

            // Optional: Clear form after success
            form.reset();
          } else if (errorVisible) {
            // Track error
            const errorText = errorBlock.textContent?.trim() || 'Unknown error';
            track('anthropicdotcom.newsletter.error', {
              ...baseProperties,
              error_message: errorText,
              error_type: errorText.toLowerCase().includes('already')
                ? 'duplicate_email'
                : 'submission_error',
            });
            clearInterval(checkFormState);
            isTracking = false;
          } else if (attempts >= maxAttempts) {
            // Timeout - track as error
            track('anthropicdotcom.newsletter.error', {
              ...baseProperties,
              error_message: 'Form submission timeout',
              error_type: 'timeout',
            });
            clearInterval(checkFormState);
            isTracking = false;
          }
        }, 500);
      });
    });

    // Track app download button clicks
    // Usage: Add data-app-download="platform" to download buttons (e.g., data-app-download="ios")
    document.addEventListener('click', function (event) {
      const downloadButton = event.target.closest('[data-app-download]');

      if (downloadButton) {
        // Get the platform from the button's data attribute value
        const buttonPlatform = downloadButton.getAttribute('data-app-download');

        // Detect user's platform
        const userAgent = navigator.userAgent.toLowerCase();
        let userPlatform = 'other';

        if (
          userAgent.includes('iphone') ||
          userAgent.includes('ipad') ||
          (userAgent.includes('mac') && 'ontouchend' in document)
        ) {
          userPlatform = 'ios';
        } else if (userAgent.includes('macintosh')) {
          userPlatform = 'mac';
        } else if (userAgent.includes('android')) {
          userPlatform = 'android';
        } else if (
          userAgent.includes('windows') ||
          userAgent.includes('win32') ||
          userAgent.includes('win64')
        ) {
          if (
            userAgent.includes('arm') ||
            userAgent.includes('aarch64') ||
            userAgent.includes('arm64')
          ) {
            userPlatform = 'win-arm64';
          } else {
            userPlatform = 'win-x64';
          }
        }

        // Track the event
        track('apps.download_button_clicked', {
          platform: buttonPlatform,
          userPlatform: userPlatform,
          source: 'download_page',
        });
      }
    });

    // Track scroll depth milestones (25/50/75/100% of the page).
    //
    // Mirrors the anthropicdotcom.scroll.depth_reached event fired by the
    // Next.js ScrollDepthTracking component (src/app/(site)/) — same name
    // + properties — so one event covers every anthropic.com page
    // regardless of which stack serves it. Runs once the SDK is ready, so
    // nothing fires before consent resolves; the initial check below
    // captures the visitor's current depth at that point (and pages
    // shorter than the viewport, which report only 100 — all content was
    // on screen).
    const scrollMilestones = [25, 50, 75, 100];
    const firedScrollMilestones = {};

    function trackScrollDepth(depth) {
      track('anthropicdotcom.scroll.depth_reached', {
        depth: depth,
        page_path: window.location.pathname,
        page_url: window.location.href,
        page_title: document.title,
      });
    }

    function checkScrollDepth() {
      const doc = document.documentElement;

      // "100% of the page" means the viewport has reached the TOP of the
      // page footer, not the last pixel of the document — the footer (nav
      // columns, legal links) is chrome, and counting it keeps genuine
      // full reads from ever registering 100. The LAST <footer> in
      // document order is the page footer (in-article <footer>s come
      // earlier). Pages without a visible footer fall back to the full
      // document height.
      const footers = document.getElementsByTagName('footer');
      const footerRect =
        footers.length > 0 ? footers[footers.length - 1].getBoundingClientRect() : undefined;
      // A zero-height rect means the footer is hidden — ignore it.
      const footerTop = footerRect && footerRect.height > 0 ? doc.scrollTop + footerRect.top : NaN;
      const contentEnd = footerTop > 0 ? Math.min(footerTop, doc.scrollHeight) : doc.scrollHeight;

      const scrollableHeight = contentEnd - doc.clientHeight;

      if (scrollableHeight <= 0) {
        // Not scrollable (or all content above the footer fits on screen).
        if (!firedScrollMilestones[100]) {
          firedScrollMilestones[100] = true;
          trackScrollDepth(100);
        }
        return;
      }

      // Float tolerance (same as the Next.js ScrollDepthTracking
      // component): zoom and fractional device pixels routinely report
      // scrollTop a fraction of a pixel short of the max at the physical
      // bottom, which would keep the 100 milestone from ever firing on
      // HiDPI viewports.
      const scrollPercentage = (doc.scrollTop / scrollableHeight) * 100 + 0.5;
      scrollMilestones.forEach((milestone) => {
        if (scrollPercentage >= milestone && !firedScrollMilestones[milestone]) {
          firedScrollMilestones[milestone] = true;
          trackScrollDepth(milestone);
        }
      });
    }

    // Throttle scroll checks to one per frame
    let scrollDepthTicking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (scrollDepthTicking) return;
        scrollDepthTicking = true;
        requestAnimationFrame(function () {
          checkScrollDepth();
          scrollDepthTicking = false;
        });
      },
      { passive: true },
    );

    // Initial check for depth already reached before analytics was ready
    checkScrollDepth();
  }

  /* Cross-Domain Link Script */

  /* Wraps claude.ai links with the visitor's anonymous ID so the visit
   * stitches to the claude.ai session (claude.ai's /redirect/{id}/ route
   * plants the ID there). Runs once the SDK is ready, so the ID is the
   * one the SDK sends on every event. */

  let observer;

  // The visitor's choice at the time of the call; the same test as hasConsent in the first block.
  function hasConsent(category) {
    try {
      if (navigator.globalPrivacyControl) return false;
      const saved = document.cookie.match(/(?:^|;\s*)anthropic-consent-preferences=([^;]+)/);
      if (saved) return JSON.parse(decodeURIComponent(saved[1]))[category] === true;
      const published = window.__anthropicEffectiveConsent;
      if (published && typeof published[category] === 'boolean')
        return published[category] === true;
      return false;
    } catch (e) {
      return false;
    }
  }

  // For each link wrapped here: the href found, the href written, and the /redirect/{id} put in.
  const wrappedLinks = new WeakMap();

  // Every /redirect/{id} written since the page loaded, so that a refusal can also take it out
  // of a copy of a wrapped link, or of one that was out of the document at the time.
  const everWrittenPrefixes = [];

  // The ID shape claude.ai's /redirect/ route accepts; anything else
  // cannot stitch, so no link is built for it.
  const VALID_ANONYMOUS_ID = /^[a-zA-Z0-9_.-]{1,128}$/;

  // Used verbatim, whatever its shape: the link must carry exactly the ID
  // the loader reports, which is the ID the SDK sends on every event.
  function getAnonymousId() {
    const aw = window.antalyticsWebflow;
    if (!aw || typeof aw.anonymousId !== 'function') return undefined;
    try {
      const id = aw.anonymousId();
      return typeof id === 'string' && VALID_ANONYMOUS_ID.test(id) ? id : undefined;
    } catch (error) {
      return undefined;
    }
  }

  // Consent is tested on every call: the observer below goes on calling this after a refusal.
  function wrapLinks(container = document) {
    if (!hasConsent('analytics')) return;

    const anonymousId = getAnonymousId();
    if (!anonymousId) return;

    container.querySelectorAll('a[href*="claude.ai"]:not([href*="/redirect/"])').forEach((link) => {
      try {
        const found = link.getAttribute('href');
        const url = new URL(found, window.location.href);
        if (url.hostname === 'claude.ai' || url.hostname.endsWith('.claude.ai')) {
          const originalPath = url.pathname === '/' ? '' : url.pathname;
          const prefix = `/redirect/${anonymousId}`;
          url.pathname = `${prefix}${originalPath}`;
          const written = url.toString();
          link.setAttribute('href', written);
          wrappedLinks.set(link, { found: found, written: written, prefix: prefix });
          if (!everWrittenPrefixes.includes(prefix)) everWrittenPrefixes.push(prefix);
        }
      } catch (error) {
        // Silent fail, leave link unchanged
      }
    });
  }

  // Takes the visitor's ID back out of the links in `root`. A link wrapped here that nothing else
  // has touched gets the href that was found; any other link loses only a /redirect/{id} that
  // this script has written.
  function unwrapLinks(root = document) {
    const inside = Array.from(root.querySelectorAll('a[href*="/redirect/"]'));
    const links =
      root.matches && root.matches('a[href*="/redirect/"]') ? [root].concat(inside) : inside;

    links.forEach((link) => {
      const record = wrappedLinks.get(link);
      wrappedLinks.delete(link);

      try {
        const href = link.getAttribute('href');
        if (record && href === record.written) {
          link.setAttribute('href', record.found);
          return;
        }
        const url = new URL(href, window.location.href);
        const prefix = everWrittenPrefixes.find(
          (written) => url.pathname === written || url.pathname.startsWith(written + '/'),
        );
        if (prefix) {
          url.pathname = url.pathname.slice(prefix.length) || '/';
          link.setAttribute('href', url.toString());
        }
      } catch (error) {
        // Silent fail, leave link unchanged
      }
    });
  }

  function startObserver() {
    if (observer) observer.disconnect();

    observer = new MutationObserver((mutations) => {
      const granted = hasConsent('analytics');
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            if (!granted) {
              // A copy of a wrapped link, or one put back into the document after a refusal
              unwrapLinks(node);
            } else if (node.tagName === 'A' && node.href && node.href.includes('claude.ai')) {
              wrapLinks(node.parentElement);
            } else if (node.querySelector) {
              const claudeLinks = node.querySelectorAll('a[href*="claude.ai"]');
              if (claudeLinks.length > 0) {
                wrapLinks(node);
              }
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  function initLinkWrapping() {
    ready(function () {
      wrapLinks();
      startObserver();
    });

    // The banner fires anthropic-consent-updated after publishing a choice, at load and on every
    // save. A choice saved on another page or in another tab fires nothing here, so the page looks
    // again when it is restored from the back-forward cache and when its tab is shown again.
    window.addEventListener('anthropic-consent-updated', followConsent);
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) followConsent();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') followConsent();
    });
  }

  function followConsent() {
    if (hasConsent('analytics')) {
      ready(function () {
        wrapLinks();
      });
    } else {
      unwrapLinks();
    }
  }

  function init() {
    initTracking();
    initLinkWrapping();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
