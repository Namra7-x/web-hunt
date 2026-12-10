/**
 * webflow-local-pricing.js
 * Localized subscription pricing for claude.com pages. Written for the
 * Webflow pages and kept its name; nothing in it depends on Webflow
 * (docs/local-pricing.md).
 *
 * Contains:
 * - Country detection via the billing API (server-side GeoIP)
 * - Currency formatting via Intl.NumberFormat
 * - Tax-inclusive math for jurisdictions that require it
 * - Adaptive-pricing callout
 *
 * Markup contract (set by the components that render prices):
 *   <div data-plan="pro_annual" data-plan-field="amount_per_month">$17</div>
 *
 *   data-plan         — required. One of:
 *                         pro_monthly, pro_annual,
 *                         max_5x_monthly, max_20x_monthly,
 *                         team_monthly_per_seat, team_annual_per_seat,
 *                         team_nonprofit_monthly_per_seat,
 *                         team_premium_monthly_per_seat, team_premium_annual_per_seat,
 *                         free  (special-cased: reformats $0 to the response currency)
 *                       (Unknown values are silently ignored — server-rendered
 *                        text stays in place.)
 *
 *   data-plan-field   — optional. One of:
 *                         amount        (default — raw plan amount, e.g. "$200")
 *                         amount_total  (alias of amount)
 *                         amount_per_month (annual / 12 for year-interval plans)
 *
 * Placeholders (one or more, each in the tab or section that holds its prices):
 *   <div data-tax-included-note></div>          — populated when its tab or section
 *                                                  shows prices that include tax.
 *                                                  Names Team in a tab where every
 *                                                  data-plan starts with team_.
 *   <div data-adaptive-pricing-callout></div>   — populated when adaptive pricing
 *                                                  lets the user pay in local currency
 *                                                  (includes an FX-may-vary note).
 *
 *   <p data-disclaimer-tax-exclusive>…</p>      — paired footer disclaimers. The
 *   <p data-disclaimer-tax-inclusive>…</p>        script shows whichever matches
 *                                                 the prices in their tab or
 *                                                 section (showsTax).
 *                                                 Mark the tax-exclusive line
 *                                                 visible by default and the
 *                                                 tax-inclusive line hidden so the
 *                                                 USD fallback reads correctly if
 *                                                 the fetch fails.
 *
 * URL overrides (for QA):
 *   ?country=DE        — force a specific country. Some countries' local
 *                        prices preview on staging only
 *                        (docs/local-pricing.md § URL overrides).
 *
 * Behavior:
 *   - Anonymous: fetched with credentials: 'omit'. No cookies, no auth.
 *   - Server-rendered USD prices remain visible until the fetch resolves.
 *     If the fetch fails, USD stays. (No skeleton, no flash.)
 *   - For each price element, the FIRST $NN(.NN)? in the text is replaced
 *     with the localized price; surrounding text ("From ", "/seat", etc.)
 *     is preserved.
 *   - Tax math: when tax_display.show_included is true, a plan shows the API's
 *     amount_minor_incl_tax, or amount_minor × (1 + tax_rate_pct/100) if none.
 *   - Dynamic DOM: a MutationObserver re-applies the cached response when new
 *     pricing markers appear after the initial fetch (e.g. a React tab swap
 *     that remounts price cards). The first response is cached in module
 *     scope; no extra network requests.
 *
 * Dependencies: none.
 */

;(function () {
  'use strict'

  // Every page host calls the production billing API. It sends CORS headers
  // for claude.com and staging only, so on PR previews and localhost the
  // browser blocks the response and the page stays in USD
  // (docs/local-pricing.md § Environments, § CORS).
  const API_URL = 'https://claude.ai/api/billing/subscription_pricing'

  // Match the first $-prefixed price in an element's text.
  // Handles: "$0", "$17", "$200", "$1,200", "$1,200.50", "$10,000", etc.
  // Server-rendered USD always uses comma for thousands and period for
  // decimals, so we don't need the [.,] ambiguity.
  const PRICE_PATTERN = /\$\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?/

  // For year-interval plans, amount_minor is the total billed at signup
  // (verified via staging tests: DE pro_annual = 18000 minor → €180/yr →
  // ÷12 = €15/mo headline). If the API ever switches to returning the
  // per-month equivalent for annual plans instead, flip this to false.
  const ANNUAL_AMOUNT_IS_TOTAL = true

  // Intl's narrow symbol for these is a bare "$" in many languages, which reads
  // as US dollars. The signs are the ones claude.ai's sign-in page shows.
  const CURRENCY_SIGNS = {MXN: 'MX$', TWD: 'NT$'}

  // ---------- helpers ----------

  function getCountryOverride() {
    const params = new URLSearchParams(window.location.search)
    const v = (params.get('country') || '').toUpperCase().trim()
    return v || null
  }

  function buildApiUrl(country) {
    return country ? API_URL + '?country=' + encodeURIComponent(country) : API_URL
  }

  // Number of fraction digits Intl.NumberFormat uses for a given currency
  // (EUR=2, JPY=0, etc.). Cached per-currency.
  const minorUnitsCache = {}
  function getMinorUnits(currency) {
    if (currency in minorUnitsCache) return minorUnitsCache[currency]
    try {
      const fmt = new Intl.NumberFormat('en-US', {style: 'currency', currency: currency})
      minorUnitsCache[currency] = fmt.resolvedOptions().maximumFractionDigits
    } catch (e) {
      minorUnitsCache[currency] = 2
    }
    return minorUnitsCache[currency]
  }

  // Format a minor-unit amount as a currency string.
  // - roundToWhole: round to integer major units (used for amount_per_month,
  //   which is a marketing approximation — $17, not $16.67).
  // - When the amount is a whole number, drop the fractional part entirely
  //   ($200 not $200.00). When it has cents, show full precision (€23.80).
  function formatCurrency(amountMinor, currency, roundToWhole) {
    if (amountMinor == null || !currency) return null
    const minorUnits = getMinorUnits(currency)
    let major = amountMinor / Math.pow(10, minorUnits)
    if (roundToWhole) major = Math.round(major)
    const fractionDigits = roundToWhole ? 0 : minorUnits
    const isInteger = Math.abs(major - Math.round(major)) < 1e-9
    const options = {
      style: 'currency',
      currency: currency,
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: isInteger ? 0 : fractionDigits,
      maximumFractionDigits: fractionDigits,
    }
    let formatter
    try {
      formatter = new Intl.NumberFormat(undefined, options)
    } catch (e) {
      delete options.currencyDisplay
      formatter = new Intl.NumberFormat(undefined, options)
    }
    const sign = CURRENCY_SIGNS[currency]
    if (!sign || !formatter.formatToParts) return formatter.format(major)
    return formatter
      .formatToParts(major)
      .map(function (part) {
        return part.type === 'currency' ? sign : part.value
      })
      .join('')
  }

  // Apply tax inclusively when the API says we should, preferring its own total.
  // Round to the nearest minor unit so floating-point artifacts don't leak
  // into formatting (e.g. 3091 × 1.10 = 3400.1000000000004 → would render
  // as "A$34.00" instead of clean "A$34" without the round).
  function applyTaxIfNeeded(plan, taxDisplay) {
    if (taxDisplay && taxDisplay.show_included && plan.tax_rate_pct) {
      if (typeof plan.amount_minor_incl_tax === 'number') return plan.amount_minor_incl_tax
      return Math.round(plan.amount_minor * (1 + plan.tax_rate_pct / 100))
    }
    return plan.amount_minor
  }

  // Resolve the minor-unit amount to show for a given plan + field. A yearly
  // plan's amount_per_month comes from perMonthAmount instead.
  function resolveAmount(plan, field, taxDisplay) {
    if (!plan || plan.amount_minor == null) return null
    let amount = applyTaxIfNeeded(plan, taxDisplay)
    const isAnnual = plan.interval === 'year'

    if (field !== 'amount_per_month') {
      // 'amount', 'amount_total', or unset
      if (isAnnual && !ANNUAL_AMOUNT_IS_TOTAL) amount = Math.round(amount * 12)
    }

    return amount
  }

  // A yearly plan's price per month, in minor units, rounded up to a whole
  // unit of the currency as claude.ai does, so the two show the same number.
  // Tax goes on before dividing, and a taxed total within 2 minor units of a
  // multiple of 100 snaps to it, as in the billing API: SGD 330.28 + 9% GST
  // is 360.01 a year, which would otherwise show 31 a month, not 30.
  function perMonthAmount(plan, taxDisplay) {
    const unit = Math.pow(10, getMinorUnits(plan.currency))
    const taxed = applyTaxIfNeeded(plan, taxDisplay)
    const whole = Math.round(taxed / 100) * 100
    const snap = taxed !== plan.amount_minor && Math.abs(taxed - whole) <= 2
    const yearly = snap ? whole : taxed
    const monthly = ANNUAL_AMOUNT_IS_TOTAL ? yearly / 12 : yearly
    return Math.ceil(monthly / unit) * unit
  }

  // First non-zero tax rate found across the response's plans, used for the
  // inclusive-tax note. Tax rates are per-country in practice, so all plans
  // in a single response share the same rate; if that ever stops being true
  // the note will reflect only the first rate encountered.
  function firstTaxRate(response) {
    if (!response.plans) return null
    const keys = Object.keys(response.plans)
    for (let i = 0; i < keys.length; i++) {
      const p = response.plans[keys[i]]
      if (p && p.tax_rate_pct) return p.tax_rate_pct
    }
    return null
  }

  // ---------- DOM updates ----------

  function captureOriginalText(el) {
    if (!el.hasAttribute('data-original-text')) {
      el.setAttribute('data-original-text', el.textContent)
    }
  }

  function getOriginalText(el) {
    return el.getAttribute('data-original-text') || el.textContent
  }

  function updatePriceElement(el, response) {
    const planKey = el.getAttribute('data-plan')
    if (!planKey) return

    // The "free" plan isn't in the API response. Reformat the $0 to reflect
    // the response's currency so DE shows €0, JP shows ¥0, etc.
    if (planKey === 'free') {
      if (!response.currency) return
      const freeFormatted = formatCurrency(0, response.currency, true)
      if (!freeFormatted) return
      captureOriginalText(el)
      const freeOriginal = getOriginalText(el)
      el.textContent = PRICE_PATTERN.test(freeOriginal)
        ? freeOriginal.replace(PRICE_PATTERN, freeFormatted)
        : freeFormatted
      return
    }

    const plan = response.plans && response.plans[planKey]
    if (!plan) return // Unknown / unavailable plan → leave USD in place.

    const field = el.getAttribute('data-plan-field') || 'amount'
    const amount = resolveAmount(plan, field, response.tax_display)
    if (amount == null) return

    const roundToWhole = field === 'amount_per_month'
    const shownAmount =
      roundToWhole && plan.interval === 'year' ? perMonthAmount(plan, response.tax_display) : amount
    const formatted = formatCurrency(shownAmount, plan.currency, roundToWhole)
    if (!formatted) return

    captureOriginalText(el)
    const original = getOriginalText(el)

    if (PRICE_PATTERN.test(original)) {
      el.textContent = original.replace(PRICE_PATTERN, formatted)
    } else {
      el.textContent = formatted
    }
  }

  // Whether the prices beside a note or footnote were shown with tax. Looks in
  // the nearest tab or section around the node (else the page), so one whose
  // prices aren't localized, such as the API tab, keeps its pre-tax wording.
  function showsTax(node, response) {
    const td = response.tax_display
    if (!td || !td.show_included) return false
    const scope = node.closest('[role="tabpanel"], section') || document
    const prices = scope.querySelectorAll('[data-plan]')
    for (let i = 0; i < prices.length; i++) {
      const plan = response.plans && response.plans[prices[i].getAttribute('data-plan')]
      if (plan && plan.amount_minor != null && plan.tax_rate_pct) return true
    }
    return false
  }

  // Whether every data-plan price in the note's tab is a Team price. Such a tab
  // can also show a price with no data-plan, such as Enterprise's, which stays
  // before tax, so the note names Team instead of covering every price.
  function tabLocalizesOnlyTeam(node) {
    const tab = node.closest('[role="tabpanel"]')
    const prices = tab ? tab.querySelectorAll('[data-plan]') : []
    return (
      prices.length > 0 &&
      Array.prototype.every.call(prices, function (el) {
        return el.getAttribute('data-plan').indexOf('team_') === 0
      })
    )
  }

  // The note's wording in the page's language, from its attribute. A page cached
  // from before the attribute had a value gets English.
  function noteWording(node) {
    const english = {
      all: 'Prices include [rate]% [tax]',
      team: 'Team prices include [rate]% [tax]',
      taxes: {},
    }
    const value = node.getAttribute('data-tax-included-note')
    return value.charAt(0) === '{' ? JSON.parse(value) : english
  }

  function updateTaxIncludedNote(response) {
    const nodes = document.querySelectorAll('[data-tax-included-note]')
    if (!nodes.length) return

    const td = response.tax_display
    const rate = firstTaxRate(response)
    nodes.forEach(function (node) {
      if (td && td.tax_label && showsTax(node, response)) {
        const wording = noteWording(node)
        const note = tabLocalizesOnlyTeam(node) ? wording.team : wording.all
        node.textContent = note
          .replace('[rate]', rate.toLocaleString())
          .replace('[tax]', wording.taxes[td.tax_label] || td.tax_label)
        node.style.display = 'block'
      } else {
        node.textContent = ''
        node.style.display = 'none'
      }
    })
  }

  // Render the adaptive-pricing callout whenever adaptive_pricing.available is
  // true — a generic FX-may-vary disclosure that doesn't depend on which
  // currency the API populates. Stays hidden in markets where adaptive
  // pricing is off (no FX exposure to disclose).
  function updateAdaptiveCallout(response) {
    const nodes = document.querySelectorAll('[data-adaptive-pricing-callout]')
    if (!nodes.length) return

    const ap = response.adaptive_pricing
    const show = ap && ap.available

    nodes.forEach(function (node) {
      if (show) {
        node.textContent = 'Final amount may vary based on exchange rate at time of purchase.'
        node.style.display = 'block'
      } else {
        node.textContent = ''
        node.style.display = 'none'
      }
    })
  }

  // Swap the page-footer disclaimer between the tax-exclusive and tax-inclusive
  // variants based on showsTax. updateTaxIncludedNote checks it too, so the
  // two stay in sync: if the "Prices include X% VAT" note is showing, the
  // tax-inclusive disclaimer (without the "don't include applicable tax"
  // sentence) is the one visible.
  //
  // Default state in markup should be:
  //   [data-disclaimer-tax-exclusive]  visible
  //   [data-disclaimer-tax-inclusive]  hidden (display: none)
  // so the USD fallback remains accurate if the fetch fails.
  function updateTaxAwareDisclaimer(response) {
    document.querySelectorAll('[data-disclaimer-tax-exclusive]').forEach(function (node) {
      node.style.display = showsTax(node, response) ? 'none' : 'block'
    })
    document.querySelectorAll('[data-disclaimer-tax-inclusive]').forEach(function (node) {
      node.style.display = showsTax(node, response) ? 'block' : 'none'
    })
  }

  // Cached so a MutationObserver can re-apply when new pricing markers appear
  // in the DOM after the initial fetch (e.g. React tab swaps that remount
  // price cards). One fetch per page load, applied as many times as needed.
  let cachedResponse = null

  function applyResponse(response) {
    if (!response || typeof response !== 'object') return
    cachedResponse = response

    const elements = document.querySelectorAll('[data-plan]')
    for (let i = 0; i < elements.length; i++) {
      // Wrap each call so one bad plan can't block the rest of the page.
      try {
        updatePriceElement(elements[i], response)
      } catch (e) {
        console.warn('[local-pricing] update failed for element:', elements[i], e)
      }
    }

    updateTaxIncludedNote(response)
    updateTaxAwareDisclaimer(response)
    updateAdaptiveCallout(response)
  }

  // Re-localize the DOM whenever new pricing markers appear after the initial
  // fetch. Idempotent because updatePriceElement starts from
  // `data-original-text` (or captures it on first touch), so re-applying to
  // already-localized nodes is a no-op.
  //
  // Scoped to additions of [data-plan] or page-level placeholder attributes
  // — attribute mutations on existing nodes are ignored to keep the observer
  // cheap on pages with frequent unrelated DOM churn.
  const MARKER_SELECTOR =
    '[data-plan],[data-tax-included-note],[data-adaptive-pricing-callout],[data-disclaimer-tax-exclusive],[data-disclaimer-tax-inclusive]'

  function nodeHasMarker(node) {
    if (node.nodeType !== 1) return false
    if (node.matches && node.matches(MARKER_SELECTOR)) return true
    return !!(node.querySelector && node.querySelector(MARKER_SELECTOR))
  }

  function setupMutationObserver() {
    if (typeof MutationObserver === 'undefined') return
    const observer = new MutationObserver(function (mutations) {
      if (!cachedResponse) return
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes
        for (let j = 0; j < added.length; j++) {
          if (nodeHasMarker(added[j])) {
            applyResponse(cachedResponse)
            return
          }
        }
      }
    })
    observer.observe(document.body, {childList: true, subtree: true})
  }

  // ---------- entry ----------

  function fetchPricing(country) {
    return fetch(buildApiUrl(country), {
      method: 'GET',
      credentials: 'omit',
      headers: {Accept: 'application/json'},
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status)
      return r.json()
    })
  }

  // Bail out early if the page has nothing the script can act on, so a page
  // that loads the script without rendering a price burns no request to the
  // billing API.
  function pageHasPricingMarkers() {
    return !!document.querySelector(MARKER_SELECTOR)
  }

  function init() {
    if (!pageHasPricingMarkers()) return
    const country = getCountryOverride()
    fetchPricing(country)
      .then(function (response) {
        applyResponse(response)
        setupMutationObserver()
      })
      .catch(function (err) {
        console.warn('[local-pricing] fetch failed:', err)
      })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
