import { t as e } from "./googleSymbolsPaths.DO5ZeG0Y.js";
import { n as t, t as n } from "./modelIcons.DnIHmmmT.js";
var r = {
  mentions: {
    id: `mentions`,
    before: `Which status codes can`,
    chipTag: `JS`,
    chipKind: `code`,
    chipName: `bookmarks.js`,
    after: `return?`,
    workedLabel: `Worked for 6s`,
    reply: `bookmarks.js returns 200 on GET /, 201 on POST /, 400 when url is missing, and 404 when an ID is not found.`
  },
  media: {
    id: `media`,
    before: `Match card spacing to`,
    chipTag: `PNG`,
    chipKind: `media`,
    chipName: `layout-spec.png`,
    after: `in layout.css`,
    workedLabel: `Worked for 5s`,
    reply: `Updated card padding and grid gap tokens in styles/layout.css to match layout-spec.png.`
  },
  folder: {
    id: `folder`,
    before: `Add input validation across`,
    chipTag: `DIR`,
    chipKind: `folder`,
    chipName: `src/routes`,
    after: `and run tests`,
    workedLabel: `Worked for 8s`,
    reply: `Added request validation checks in src/routes and verified all 14 unit tests pass.`
  }
};
var i = [`mentions`, `folder`, `media`];
var a = 8000;
var o = new WeakSet();
var s = e => typeof e == `object` && !!e && !Array.isArray(e);
var c = typeof window < `u` && window.CSS !== undefined && typeof window.CSS.supports == `function` && window.CSS.supports(`transition-behavior`, `allow-discrete`);
var l = (e, t) => {
  if (e) {
    if (t) {
      e.inert = false;
      if (c) {
        e.hidden = false;
      } else {
        e.style.display = `block`;
        requestAnimationFrame(() => {
          e.hidden = false;
        });
      }
    } else {
      e.inert = true;
      e.hidden = true;
      if (!c) {
        e.style.display = `none`;
      }
    }
  }
};
var u = (e, t = `enterprise`) => {
  let n = [];
  if (Array.isArray(e)) {
    n = e;
  } else if (s(e)) {
    if (Array.isArray(e.models)) {
      n = e.models;
    } else if (Array.isArray(e.data)) {
      n = e.data;
    } else if (Array.isArray(e.items)) {
      n = e.items;
    }
  }
  return n.map(e => {
    if (typeof e == `string`) {
      return e.trim();
    }
    if (s(e)) {
      if (e.hideFromModelsPage === true || t && s(e.tierAvailability) && e.tierAvailability[t] === false) {
        return ``;
      }
      let n = e.selectorName ?? e.displayName ?? e.name ?? e.label;
      if (typeof n == `string`) {
        return n.trim();
      }
    }
    return ``;
  }).filter(Boolean);
};
var d = (t, r) => {
  let i = document.createElement(`li`);
  i.className = `models-list-asset-item`;
  let a = document.createElement(`button`);
  a.type = `button`;
  a.className = `models-list-asset-option${r ? ` is-selected` : ``}`;
  a.setAttribute(`aria-pressed`, String(r));
  a.setAttribute(`data-model-option`, t);
  let o = document.createElement(`span`);
  o.className = `models-list-asset-option-main`;
  let s = n(t);
  if (s) {
    let e = document.createElement(`img`);
    e.className = `model-provider-icon icon no-zoom`;
    e.dataset.modelProviderIcon = s.provider;
    e.src = s.src;
    e.alt = ``;
    e.setAttribute(`aria-hidden`, `true`);
    e.draggable = false;
    e.width = 14;
    e.height = 14;
    e.style.cssText = `width:14px;height:14px;object-fit:contain;flex-shrink:0;user-select:none;`;
    o.appendChild(e);
  } else {
    let e = document.createElement(`span`);
    e.className = `model-provider-icon-spacer`;
    e.dataset.modelProviderIcon = ``;
    e.setAttribute(`aria-hidden`, `true`);
    e.style.cssText = `display:inline-block;width:14px;height:14px;flex-shrink:0;`;
    o.appendChild(e);
  }
  let c = document.createElement(`span`);
  c.className = `models-list-asset-option-name`;
  c.textContent = t;
  o.appendChild(c);
  let l = document.createElement(`span`);
  l.className = `models-list-asset-option-check`;
  l.setAttribute(`aria-hidden`, `true`);
  let u = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
  u.setAttribute(`viewBox`, `0 -960 960 960`);
  u.setAttribute(`fill`, `currentColor`);
  u.setAttribute(`aria-hidden`, `true`);
  let d = document.createElementNS(`http://www.w3.org/2000/svg`, `path`);
  d.setAttribute(`d`, e.check);
  u.appendChild(d);
  l.appendChild(u);
  a.append(o, l);
  i.appendChild(a);
  return i;
};
var f = async (e, t = `enterprise`) => {
  let n = new AbortController();
  let r = window.setTimeout(() => n.abort(), a);
  try {
    let r = await fetch(e, {
      headers: {
        Accept: `application/json`
      },
      signal: n.signal
    });
    if (r.ok) {
      return u(await r.json(), t);
    } else {
      return [];
    }
  } catch {
    return [];
  } finally {
    window.clearTimeout(r);
  }
};
function p() {
  document.querySelectorAll(`[data-models-list-asset]`).forEach(e => {
    if (o.has(e)) {
      return;
    }
    o.add(e);
    let n = e.querySelector(`[data-prompt-box]`);
    let a = e.querySelector(`[data-prompt-trigger]`);
    let s = e.querySelector(`[data-prompt-placeholder]`);
    let c = e.querySelector(`[data-prompt-preset]`);
    let u = e.querySelector(`[data-preset-before]`);
    let p = e.querySelector(`[data-preset-chip-tag]`);
    let m = e.querySelector(`[data-preset-chip-name]`);
    let h = e.querySelector(`[data-preset-after]`);
    let g = e.querySelector(`[data-add-context-btn]`);
    let _ = e.querySelector(`[data-context-menu]`);
    let v = e.querySelector(`[data-model-trigger]`);
    let y = e.querySelector(`[data-selected-model-label]`);
    let b = e.querySelector(`[data-selected-model-icon]`);
    let x = e.querySelector(`[data-models-dropdown]`);
    let S = e.querySelector(`[data-models-options]`);
    let C = e.querySelector(`[data-mic-btn]`);
    let w = e.querySelector(`[data-submit-btn]`);
    let T = e.querySelector(`[data-prompt-response]`);
    let E = e.querySelector(`[data-worked-status]`);
    let D = e.querySelector(`[data-response-model]`);
    let O = e.querySelector(`[data-response-text]`);
    let k = e.querySelector(`[data-reset-btn]`);
    let A = e.querySelector(`[data-clear-btn]`);
    let j = s?.textContent?.trim() || `Ask anything, @ for context`;
    let M = 0;
    let N = null;
    let P = null;
    let F = null;
    let I = null;
    let L = () => y?.textContent?.trim() || `Gemini 4 Neon`;
    let R = e => {
      l(x, e);
      v?.setAttribute(`aria-expanded`, String(e));
    };
    let z = e => {
      l(_, e);
      g?.setAttribute(`aria-expanded`, String(e));
    };
    let B = e => {
      if (A) {
        A.hidden = !e;
        A.inert = !e;
      }
    };
    let V = t => {
      N = t;
      e.classList.add(`is-composer-active`);
      B(true);
      if (s) {
        s.hidden = true;
      }
      if (c) {
        c.hidden = false;
      }
      if (u) {
        u.textContent = t.before;
      }
      if (p) {
        p.textContent = t.chipTag;
        p.setAttribute(`data-kind`, t.chipKind);
      }
      if (m) {
        m.textContent = t.chipName;
      }
      if (h) {
        h.textContent = t.after;
      }
    };
    let H = (n, r = true) => {
      if (y && y.textContent?.trim() !== n) {
        if (r) {
          y.classList.add(`is-swapping`);
          window.setTimeout(() => {
            y.textContent = n;
            y.classList.remove(`is-swapping`);
          }, 110);
        } else {
          y.textContent = n;
        }
      }
      t(b, n);
      e.querySelectorAll(`[data-model-option]`).forEach(e => {
        let t = e.getAttribute(`data-model-option`) === n;
        e.classList.toggle(`is-selected`, t);
        e.setAttribute(`aria-pressed`, String(t));
      });
      e.classList.add(`is-model-pulsing`);
      if (I) {
        window.clearTimeout(I);
      }
      I = window.setTimeout(() => {
        e.classList.remove(`is-model-pulsing`);
      }, 320);
      if (D) {
        D.textContent = n;
      }
      e.dispatchEvent(new CustomEvent(`models-asset:change`, {
        bubbles: true,
        detail: {
          model: n
        }
      }));
    };
    let U = e => {
      if (!S || !e.length) {
        return;
      }
      let t = L();
      let n = e.includes(t) ? t : e[0];
      let r = document.createDocumentFragment();
      e.forEach(e => {
        r.appendChild(d(e, e === n));
      });
      S.replaceChildren(r);
      H(n, false);
    };
    let W = () => {
      if (P) {
        window.clearTimeout(P);
      }
      if (F) {
        window.clearTimeout(F);
      }
      P = null;
      F = null;
      N = null;
      C?.classList.remove(`is-listening`);
      C?.setAttribute(`aria-pressed`, `false`);
      if (s) {
        s.textContent = j;
        s.hidden = false;
      }
      if (c) {
        c.hidden = true;
      }
      B(false);
      z(false);
      l(T, false);
      e.classList.remove(`has-response`, `is-composer-active`);
      R(true);
    };
    n?.addEventListener(`focusin`, t => {
      if (t.target?.closest(`[data-prompt-actions]`)) {
        e.classList.add(`is-composer-active`);
      }
    });
    a?.addEventListener(`click`, () => {
      R(false);
      z(false);
      let t = i[M % i.length];
      M += 1;
      V(r[t]);
      if (T && !T.hidden) {
        l(T, false);
        e.classList.remove(`has-response`);
      }
    });
    g?.addEventListener(`click`, () => {
      let e = _ ? _.hidden : false;
      if (e) {
        R(false);
      }
      z(e);
    });
    g?.addEventListener(`keydown`, e => {
      if (e.key === `Escape` && _ && !_.hidden) {
        e.preventDefault();
        z(false);
      }
    });
    _?.addEventListener(`click`, t => {
      let n = t.target?.closest(`[data-context-option]`);
      if (!n) {
        return;
      }
      let i = r[n.getAttribute(`data-context-option`) || `mentions`] || r.mentions;
      z(false);
      R(false);
      if (T && !T.hidden) {
        l(T, false);
        e.classList.remove(`has-response`);
      }
      V(i);
    });
    _?.addEventListener(`keydown`, e => {
      let t = Array.from(_.querySelectorAll(`[data-context-option]`));
      if (!t.length) {
        return;
      }
      let n = t.indexOf(document.activeElement);
      if (e.key === `ArrowDown`) {
        e.preventDefault();
        t[(n + 1) % t.length]?.focus();
      } else if (e.key === `ArrowUp`) {
        e.preventDefault();
        t[(n - 1 + t.length) % t.length]?.focus();
      } else if (e.key === `Escape`) {
        e.preventDefault();
        z(false);
        g?.focus();
      }
    });
    v?.addEventListener(`click`, () => {
      let e = x ? x.hidden : false;
      if (e) {
        z(false);
      }
      R(e);
    });
    v?.addEventListener(`keydown`, t => {
      if (t.key === `ArrowDown` || t.key === `ArrowUp`) {
        t.preventDefault();
        z(false);
        R(true);
        let n = Array.from(e.querySelectorAll(`[data-model-option]`));
        (t.key === `ArrowUp` ? n[n.length - 1] : n[0])?.focus();
      } else if (t.key === `Escape` && x && !x.hidden) {
        t.preventDefault();
        R(false);
      }
    });
    S?.addEventListener(`click`, t => {
      let n = t.target?.closest(`[data-model-option]`);
      if (!n) {
        return;
      }
      let r = n.getAttribute(`data-model-option`);
      if (r) {
        H(r);
        if (e.classList.contains(`is-composer-active`)) {
          window.setTimeout(() => {
            R(false);
          }, 140);
        }
      }
    });
    S?.addEventListener(`keydown`, t => {
      let n = Array.from(e.querySelectorAll(`[data-model-option]`));
      if (!n.length) {
        return;
      }
      let r = n.indexOf(document.activeElement);
      if (t.key === `ArrowDown`) {
        t.preventDefault();
        n[(r + 1) % n.length]?.focus();
      } else if (t.key === `ArrowUp`) {
        t.preventDefault();
        n[(r - 1 + n.length) % n.length]?.focus();
      } else if (t.key === `Home`) {
        t.preventDefault();
        n[0]?.focus();
      } else if (t.key === `End`) {
        t.preventDefault();
        n[n.length - 1]?.focus();
      } else if (t.key === `Escape`) {
        t.preventDefault();
        R(false);
        v?.focus();
      }
    });
    C?.addEventListener(`click`, () => {
      R(false);
      z(false);
      if (F) {
        window.clearTimeout(F);
        F = null;
        C.classList.remove(`is-listening`);
        C.setAttribute(`aria-pressed`, `false`);
        if (N) {
          V(N);
        } else {
          W();
        }
        return;
      }
      e.classList.add(`is-composer-active`);
      let t = i[M % i.length];
      M += 1;
      let n = r[t];
      C.classList.add(`is-listening`);
      C.setAttribute(`aria-pressed`, `true`);
      B(true);
      if (s) {
        s.hidden = false;
        s.textContent = `Listening...`;
      }
      if (c) {
        c.hidden = true;
      }
      F = window.setTimeout(() => {
        F = null;
        C.classList.remove(`is-listening`);
        C.setAttribute(`aria-pressed`, `false`);
        if (s) {
          s.textContent = j;
        }
        V(n);
      }, 520);
    });
    w?.addEventListener(`click`, () => {
      R(false);
      z(false);
      if (!N) {
        let e = i[M % i.length];
        M += 1;
        V(r[e]);
      }
      let t = N || r.mentions;
      e.classList.add(`has-response`);
      if (D) {
        D.textContent = L();
      }
      if (E) {
        E.textContent = `Working...`;
      }
      if (O) {
        O.classList.add(`is-working`);
        O.textContent = `Reading ${t.chipName}...`;
      }
      l(T, true);
      if (P) {
        window.clearTimeout(P);
      }
      P = window.setTimeout(() => {
        if (E) {
          E.textContent = t.workedLabel;
        }
        if (O) {
          O.classList.remove(`is-working`);
          O.textContent = t.reply;
        }
      }, 360);
    });
    k?.addEventListener(`click`, W);
    A?.addEventListener(`click`, W);
    e.addEventListener(`keydown`, t => {
      if (t.key === `Escape` && !t.defaultPrevented) {
        if (e.classList.contains(`is-composer-active`) || x && x.hidden) {
          t.preventDefault();
          W();
          v?.focus();
        }
      }
    });
    e.addEventListener(`pointerdown`, t => {
      let n = t.target;
      if (n) {
        if (!n.closest(`[data-prompt-box], [data-models-dropdown], [data-context-menu], [data-prompt-response]`)) {
          if (_ && !_.hidden) {
            z(false);
          } else if (x && !x.hidden && e.classList.contains(`is-composer-active`)) {
            R(false);
          } else {
            W();
          }
        }
      }
    });
    e.closest(`[data-accordion-section]`)?.addEventListener(`accordion:select`, () => {
      W();
    });
    let G = e.getAttribute(`data-models-plan`)?.trim() || `enterprise`;
    let K = e.getAttribute(`data-models-api`)?.trim();
    if (K) {
      f(K, G).then(e => {
        if (e.length > 0) {
          U(e);
        }
      });
    }
  });
}
if (typeof document < `u`) {
  if (document.readyState === `loading`) {
    document.addEventListener(`DOMContentLoaded`, p);
  } else {
    p();
  }
  document.addEventListener(`astro:page-load`, p);
  window.addEventListener(`agy:page-ready`, p);
}