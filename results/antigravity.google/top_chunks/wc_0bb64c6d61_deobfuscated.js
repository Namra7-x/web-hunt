import { t as e } from "./preload-helper.DygEbaNj.js";
var t = `__agy_pk_v1`;
var n = new Set([`#set-up-pay-as-you-go`, `#configure-antigravity-settings`, `#monitor-spend`]);
var r = new Set([`#sign-in-with-a-workspace-account`, `#manage-your-plan-later`, `#start-building`]);
function i(e) {
  let t = atob(e);
  let n = t.length;
  let r = new Uint8Array(n);
  for (let e = 0; e < n; e++) {
    r[e] = t.charCodeAt(e);
  }
  return r;
}
async function a(n) {
  window.__agyPkPayloadPromise ||= (async () => {
    try {
      let {
        PREVIEW_GATE_B64: t
      } = await e(async () => {
        let {
          PREVIEW_GATE_B64: e
        } = await import(`./previewGateBlob.k8-bgLIj.js`);
        return {
          PREVIEW_GATE_B64: e
        };
      }, []);
      let r = i(t);
      if (r.byteLength < 29) {
        return null;
      }
      let a = new TextEncoder().encode(n);
      let o = await crypto.subtle.digest(`SHA-256`, a);
      let s = await crypto.subtle.importKey(`raw`, o, {
        name: `AES-GCM`
      }, false, [`decrypt`]);
      let c = r.slice(0, 12);
      let l = r.slice(12);
      let u = await crypto.subtle.decrypt({
        name: `AES-GCM`,
        iv: c
      }, s, l);
      let d = new Blob([u]).stream().pipeThrough(new DecompressionStream(`gzip`));
      return await new Response(d).json();
    } catch {
      try {
        localStorage.removeItem(t);
      } catch {}
      return null;
    }
  })();
  return window.__agyPkPayloadPromise;
}
function o(e, t) {
  if (document.getElementById(e)) {
    return;
  }
  let n = document.createElement(`style`);
  n.id = e;
  n.textContent = t;
  document.head.appendChild(n);
}
function s(e) {
  o(`agy-pk-home-css`, e.home.css);
  document.documentElement.setAttribute(`data-ws-variant`, `v2`);
  let t = document.querySelector(`[data-cta]`);
  if (t && !t.querySelector(`[data-ws-hero-callout]`)) {
    t.insertAdjacentHTML(`beforeend`, e.home.calloutHtml);
  }
}
function c(e) {
  e.querySelectorAll(`a[href^="/docs/enterprise/gemini-enterprise"], a[href^="/docs/enterprise/models"], a[href^="/docs/enterprise/security"], a[href^="/docs/enterprise/networking"], a[href^="/docs/enterprise/troubleshooting"], a[href^="/docs/enterprise/authentication"]`).forEach(e => {
    let t = e.getAttribute(`href`) || ``;
    if (t.startsWith(`/docs/enterprise/networking`)) {
      e.setAttribute(`href`, `/docs/enterprise#regional-endpoints-and-network-allowlists`);
    } else if (t.startsWith(`/docs/enterprise/security`)) {
      e.setAttribute(`href`, `/docs/enterprise#autonomous-tool-permissions-and-human-in-the-loop-controls`);
    } else if (t.startsWith(`/docs/enterprise/troubleshooting`)) {
      e.setAttribute(`href`, `/docs/enterprise#common-sign-in-and-license-issues`);
    } else if (t.startsWith(`/docs/enterprise/models`)) {
      e.setAttribute(`href`, `/docs/enterprise#supported-models-in-gemini-enterprise`);
    } else {
      let n = t.indexOf(`#`);
      let r = n === -1 ? `` : t.slice(n);
      e.setAttribute(`href`, `/docs/enterprise${r}`);
    }
  });
}
function l() {
  document.querySelectorAll(`main a.button[href*="console.cloud.google.com/gemini-enterprise"]`).forEach(e => {
    e.setAttribute(`href`, `/pricing/?tab=business`);
    e.removeAttribute(`target`);
    e.removeAttribute(`rel`);
  });
}
function u(e) {
  let t = document.querySelector(`[data-pricing-page]`);
  if (!t || t.querySelector(`.ws-v2-business-grid`) && t.dataset.pkUpgraded !== `true`) {
    return;
  }
  o(`agy-pk-pricing-css`, `${e.pricing.css}\n
    [data-pricing-page][data-pk-upgraded="true"] .pricing-jump-bar {
      display: none !important;
    }
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #subscription-plans:not([data-ws-v2-grid]) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      max-width: 1180px;
    }
    @media (max-width: 1024px) {
      [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #subscription-plans:not([data-ws-v2-grid]) {
        grid-template-columns: 1fr;
      }
    }
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #subscription-plans:not([data-ws-v2-grid]) > .pricing-card[data-tier="enterprise"],
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #pricing-fn-4,
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #pricing-fn-5,
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] #pricing-fn-6,
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] [data-ws-v2-grid],
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] [data-ws-v2-gcloud-callout],
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="individual"] .footnotes-list--v2-business {
      display: none !important;
    }
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="business"] #subscription-plans:not([data-ws-v2-grid]),
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="business"] #work-accounts,
    [data-pricing-page][data-pk-upgraded="true"][data-active-tab="business"] .footnotes-list:not(.footnotes-list--v2-business) {
      display: none !important;
    }
  `);
  document.documentElement.setAttribute(`data-ws-variant`, `v2`);
  let n = t.querySelector(`.heading-content`);
  let r = n?.querySelector(`.pricing-hero-subtitle`);
  if (t.dataset.pkUpgraded !== `true`) {
    t.dataset.pkUpgraded = `true`;
    if (e.pricing.scopeClass) {
      t.classList.add(e.pricing.scopeClass);
    }
    if (r && !r.dataset.pkOrigSubtitle) {
      r.dataset.pkOrigSubtitle = r.textContent || ``;
    }
    if (n && !n.querySelector(`#pricing-tabs`)) {
      n.insertAdjacentHTML(`beforeend`, e.pricing.tabsHtml);
    }
    let i = t.querySelector(`#subscription-plans`);
    if (i && !t.querySelector(`[data-ws-v2-grid]`)) {
      i.insertAdjacentHTML(`afterend`, `${e.pricing.v2GridHtml}${e.pricing.gcloudCalloutHtml}`);
      let n = t.querySelector(`[data-ws-v2-grid]`);
      if (n) {
        c(n);
      }
      let r = t.querySelector(`[data-ws-v2-gcloud-callout]`);
      if (r) {
        c(r);
      }
    }
    let a = t.querySelector(`.pricing-footnotes-section`);
    if (a && !a.querySelector(`.footnotes-list--v2-business`)) {
      a.insertAdjacentHTML(`beforeend`, e.pricing.v2FootnotesHtml);
      let t = a.querySelector(`.footnotes-list--v2-business`);
      if (t) {
        c(t);
      }
    }
    let o = t.querySelector(`#work-accounts a[href="/docs/workspace"]`);
    if (o) {
      o.setAttribute(`data-i18n-ignore`, ``);
      let t = o.querySelector(`.account-route-body`);
      if (t && e.pricing.wsAccountRouteBody) {
        t.textContent = e.pricing.wsAccountRouteBody;
      }
    }
  }
  let i = (n, i = false) => {
    t.setAttribute(`data-active-tab`, n);
    if (r && e.pricing.heroSubtitle) {
      if (n === `business`) {
        r.setAttribute(`data-i18n-ignore`, ``);
        r.textContent = e.pricing.heroSubtitle;
      } else if (r.dataset.pkOrigSubtitle) {
        r.removeAttribute(`data-i18n-ignore`);
        r.textContent = r.dataset.pkOrigSubtitle;
      }
    }
    t.querySelectorAll(`[data-pricing-tab]`).forEach(e => {
      let t = e.dataset.pricingTab === n;
      e.classList.toggle(`is-active`, t);
      e.setAttribute(`aria-selected`, String(t));
    });
    if (i) {
      let e = new URL(window.location.href);
      if (n === `business`) {
        e.searchParams.set(`tab`, `business`);
      } else {
        e.searchParams.delete(`tab`);
      }
      window.history.replaceState(window.history.state, ``, e.toString());
    }
  };
  let a = new URLSearchParams(window.location.search);
  let s = (window.location.hash || ``).toLowerCase();
  i(a.get(`tab`) === `business` || a.get(`tab`) === `enterprise` || a.get(`has`) === `workspace` || s === `#business` || s === `#business-plans` ? `business` : `individual`, false);
  t.querySelectorAll(`[data-pricing-tab]`).forEach(e => {
    if (e.dataset.pkBound !== `true`) {
      e.dataset.pkBound = `true`;
      e.addEventListener(`click`, () => {
        let t = e.dataset.pricingTab === `business` ? `business` : `individual`;
        i(t, true);
      });
    }
  });
}
function d(e) {
  o(`agy-pk-ws-css`, e.workspace.css);
  let t = document.querySelector(`.sl-markdown-content`);
  if (!t || t.dataset.pkUpgraded === `true`) {
    return;
  }
  let i = document.createElement(`div`);
  i.innerHTML = e.workspace.markdownOuterHtml;
  let a = i.firstElementChild;
  if (!a) {
    return;
  }
  a.dataset.pkUpgraded = `true`;
  a.setAttribute(`data-i18n-ignore`, ``);
  c(a);
  t.replaceWith(a);
  let s = document.querySelector(`starlight-toc nav[aria-labelledby="starlight__on-this-page"]`);
  if (s) {
    let t = document.createElement(`div`);
    t.innerHTML = e.workspace.desktopTocNavHtml;
    let n = t.firstElementChild;
    if (n) {
      n.setAttribute(`data-i18n-ignore`, ``);
      s.replaceWith(n);
    }
  }
  let l = a.querySelector(`starlight-tabs`);
  if (!l) {
    return;
  }
  let u = Array.from(l.querySelectorAll(`[role="tablist"] [role="tab"]`));
  let d = Array.from(l.querySelectorAll(`:scope > [role="tabpanel"]`));
  let f = e => {
    document.querySelectorAll(`starlight-toc a[href^="#"], mobile-starlight-toc a[href^="#"]`).forEach(t => {
      let i = t.getAttribute(`href`) || ``;
      let a = t.closest(`li`);
      if (a) {
        if (e === 0 && n.has(i) || e === 1 && r.has(i)) {
          a.style.display = `none`;
        } else if (n.has(i) || r.has(i)) {
          a.style.display = ``;
        }
      }
    });
  };
  let p = e => {
    u.forEach((t, n) => {
      let r = n === e;
      t.setAttribute(`aria-selected`, String(r));
      t.tabIndex = r ? 0 : -1;
    });
    d.forEach((t, n) => {
      if (n === e) {
        t.removeAttribute(`hidden`);
      } else {
        t.setAttribute(`hidden`, ``);
      }
    });
    f(e);
  };
  u.forEach((e, t) => {
    e.addEventListener(`click`, e => {
      e.preventDefault();
      p(t);
    });
  });
  let m = () => {
    let e = window.location.hash;
    if (!e || e.length < 2) {
      f(0);
      return;
    }
    let t = decodeURIComponent(e.slice(1));
    let n = document.getElementById(t);
    if (!n) {
      f(0);
      return;
    }
    let r = d.findIndex(e => e.contains(n));
    if (r === -1) {
      f(0);
    } else {
      p(r);
    }
    requestAnimationFrame(() => {
      n.scrollIntoView({
        block: `start`
      });
    });
  };
  m();
  window.addEventListener(`hashchange`, m);
}
function f(e) {
  let t = document.querySelector(`.sl-markdown-content`);
  if (!t || t.querySelector(`#compare-business-access-options`) && !t.querySelector(`[data-pk-enterprise-compare]`)) {
    return;
  }
  let n = t.querySelector(`.starlight-aside--tip`);
  if (n && n.dataset.pkUpgraded !== `true`) {
    n.dataset.pkUpgraded = `true`;
    n.setAttribute(`data-i18n-ignore`, ``);
    n.innerHTML = e.enterprise.tipInnerHtml;
  }
  if (e.enterprise.compareSectionHtml && !t.querySelector(`[data-pk-enterprise-compare]`)) {
    let r = n || t.querySelector(`h1`);
    if (r) {
      r.insertAdjacentHTML(`afterend`, e.enterprise.compareSectionHtml);
      let n = t.querySelector(`[data-pk-enterprise-compare]`);
      if (n) {
        c(n);
      }
    }
    if (window.location.hash === `#compare-business-access-options`) {
      requestAnimationFrame(() => {
        document.getElementById(`compare-business-access-options`)?.scrollIntoView({
          block: `start`
        });
      });
    }
  }
}
async function p() {
  let e = window.__agyActivePk;
  if (!e) {
    try {
      let n = localStorage.getItem(t);
      if (n) {
        let t = JSON.parse(n);
        if (t.k && (!t.exp || t.exp > Date.now())) {
          e = t.k;
        }
      }
    } catch {}
  }
  if (!e) {
    document.documentElement.removeAttribute(`data-agy-pk-pending`);
    return;
  }
  let n = window.location.pathname.replace(/\/+$/, ``) || ``;
  if (n !== `` && n !== `/pricing` && n !== `/use-cases/enterprise` && n !== `/docs/workspace` && n !== `/docs/enterprise`) {
    document.documentElement.removeAttribute(`data-agy-pk-pending`);
    return;
  }
  let r = await a(e);
  try {
    if (r) {
      if (n === ``) {
        s(r);
      } else if (n === `/pricing`) {
        u(r);
      } else if (n === `/use-cases/enterprise`) {
        l();
      } else if (n === `/docs/workspace`) {
        d(r);
      } else if (n === `/docs/enterprise`) {
        f(r);
      }
    }
  } finally {
    document.documentElement.removeAttribute(`data-agy-pk-pending`);
  }
}
var m = false;
async function h() {
  if (document.readyState === `loading`) {
    await new Promise(e => {
      document.addEventListener(`DOMContentLoaded`, () => e(), {
        once: true
      });
    });
  }
  await p();
  if (!m) {
    m = true;
    document.addEventListener(`astro:page-load`, () => {
      p();
    });
  }
}
export { h as initPreviewGate };