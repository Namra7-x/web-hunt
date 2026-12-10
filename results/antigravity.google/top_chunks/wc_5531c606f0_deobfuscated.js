var e = false;
function t(e) {
  try {
    if (e.matches(`:popover-open`)) {
      e.hidePopover?.();
    }
  } catch {}
  delete e.dataset.flyoutOpen;
}
function n(e, n, r) {
  let i = e.getBoundingClientRect();
  let a = n.getBoundingClientRect();
  if (i.width === 0 || a.width === 0) {
    t(r);
    return;
  }
  r.style.bottom = `auto`;
  r.style.right = `auto`;
  let o = r.classList.contains(`usage-flyout`);
  let s = r.getBoundingClientRect();
  let c = s.width || (o ? 226 : 125);
  let l = s.height || (o ? 156 : 96);
  let u = document.documentElement.clientWidth || window.innerWidth;
  let d = window.innerHeight;
  let f = u - 8;
  let p = document.querySelector(`.right-sidebar, .right-sidebar-container`);
  if (p) {
    let e = p.getBoundingClientRect();
    if (e.width > 0 && e.left > i.left) {
      f = Math.min(f, e.left - 8);
    }
  }
  let m = i.right + 6;
  let h = Math.max(8, Math.min(m, f - c));
  let g = o ? a.bottom + 4 - l : a.top;
  let _ = Math.max(8, Math.min(g, d - l - 8));
  r.style.left = `${Math.round(h)}px`;
  r.style.top = `${Math.round(_)}px`;
}
function r() {
  let e = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
  e.setAttribute(`viewBox`, `0 0 24 24`);
  e.setAttribute(`width`, `14`);
  e.setAttribute(`height`, `14`);
  e.setAttribute(`fill`, `none`);
  e.setAttribute(`stroke`, `currentColor`);
  e.setAttribute(`stroke-width`, `2.2`);
  e.setAttribute(`stroke-linecap`, `round`);
  e.setAttribute(`stroke-linejoin`, `round`);
  e.setAttribute(`class`, `check-icon lvl-check`);
  e.innerHTML = `<polyline points="20 6 9 17 4 12"></polyline>`;
  return e;
}
function i(e, n, r) {
  let i = e.getBoundingClientRect();
  let a = n.getBoundingClientRect();
  if (i.width === 0 || a.width === 0) {
    t(r);
    return;
  }
  r.style.bottom = `auto`;
  r.style.right = `auto`;
  let o = r.getBoundingClientRect();
  let s = o.width || 125;
  let c = o.height || 96;
  let l = document.documentElement.clientWidth || window.innerWidth;
  let u = window.innerHeight;
  let d = i.right + 6;
  let f = d + s <= l - 8 ? d : Math.max(8, i.left - s - 6);
  let p = Math.max(8, Math.min(a.top, u - c - 8));
  r.style.left = `${Math.round(f)}px`;
  r.style.top = `${Math.round(p)}px`;
}
function a() {
  document.querySelectorAll(`.model-selector-wrapper .model-flyout:not(.orchestrator-level-flyout)[data-flyout-open="true"]`).forEach(e => {
    let r = e.closest(`.model-item-row`);
    let i = e.closest(`.model-selector-menu`);
    if (!r || !i) {
      t(e);
    } else {
      n(i, r, e);
    }
  });
  document.querySelectorAll(`.model-selector-wrapper .orchestrator-level-flyout[data-flyout-open="true"]`).forEach(e => {
    let n = e.closest(`.orchestrator-planner-row`);
    let r = e.closest(`.orchestrator-flyout`);
    if (!n || !r || r.dataset.flyoutOpen !== `true`) {
      t(e);
    } else {
      i(r, n, e);
    }
  });
}
function o() {
  if (!e && !(typeof window > `u`)) {
    e = true;
    window.addEventListener(`scroll`, a, {
      capture: true,
      passive: true
    });
    window.addEventListener(`resize`, a, {
      passive: true
    });
    document.addEventListener(`pointerdown`, e => {
      let n = e.target;
      document.querySelectorAll(`.model-selector-wrapper .model-flyout[data-flyout-open="true"]`).forEach(e => {
        let r = e.closest(`.model-selector-wrapper`);
        if (!r || !n || !r.contains(n)) {
          t(e);
        }
      });
    }, {
      passive: true
    });
  }
}
function s() {
  o();
  let e = typeof HTMLElement < `u` && typeof HTMLElement.prototype.showPopover == `function`;
  document.querySelectorAll(`.model-selector-wrapper`).forEach(o => {
    let s = o;
    if (s.dataset.initialized === `true`) {
      return;
    }
    s.dataset.initialized = `true`;
    let c = s.querySelector(`.model-selector-menu`);
    let l = s.querySelectorAll(`.model-flyout`);
    let u = s.querySelectorAll(`.model-item-row > .model-flyout`);
    if (!e) {
      l.forEach(e => e.removeAttribute(`popover`));
    }
    let d = new WeakMap();
    let f = new WeakMap();
    let p = e => {
      let t = d.get(e);
      if (t !== undefined) {
        window.clearTimeout(t);
        d.delete(e);
      }
    };
    let m = e => {
      e.querySelectorAll(`.orchestrator-level-flyout`).forEach(e => {
        let n = e.closest(`.orchestrator-planner-row`);
        if (n) {
          p(n);
        }
        t(e);
      });
    };
    let h = e => {
      p(e);
      m(e);
      let n = e.querySelector(`:scope > .model-flyout`);
      if (n) {
        t(n);
      }
    };
    let g = r => {
      p(r);
      if (!r.classList.contains(`has-flyout`)) {
        return;
      }
      let i = r.querySelector(`:scope > .model-flyout`);
      if (i && c && (u.forEach(e => {
        if (e !== i) {
          m(e);
          t(e);
        }
      }), i.classList.remove(`collapsed`), e && i.hasAttribute(`popover`))) {
        let e = i.dataset.flyoutOpen === `true`;
        i.dataset.flyoutOpen = `true`;
        try {
          if (!i.matches(`:popover-open`)) {
            i.showPopover?.();
          }
        } catch {}
        if (!e) {
          f.set(r, performance.now());
        }
        n(c, r, i);
      }
    };
    let _ = e => {
      p(e);
      let t = window.setTimeout(() => {
        d.delete(e);
        h(e);
      }, 75);
      d.set(e, t);
    };
    let v = n => {
      p(n);
      let r = n.closest(`.model-item-row`);
      if (r) {
        p(r);
      }
      let a = n.closest(`.orchestrator-flyout`);
      if (!a) {
        return;
      }
      a.querySelectorAll(`.orchestrator-level-flyout`).forEach(e => {
        let r = e.closest(`.orchestrator-planner-row`);
        if (r && r !== n) {
          p(r);
        }
        if (r !== n) {
          t(e);
        }
      });
      let o = n.querySelector(`:scope > .orchestrator-level-flyout`);
      if (o && (o.classList.remove(`collapsed`), e && o.hasAttribute(`popover`))) {
        o.dataset.flyoutOpen = `true`;
        try {
          if (!o.matches(`:popover-open`)) {
            o.showPopover?.();
          }
        } catch {}
        i(a, n, o);
      }
    };
    let y = e => {
      p(e);
      let n = e.querySelector(`:scope > .orchestrator-level-flyout`);
      if (n) {
        t(n);
      }
    };
    let b = e => {
      p(e);
      let t = window.setTimeout(() => {
        d.delete(e);
        y(e);
      }, 75);
      d.set(e, t);
    };
    let x = o.querySelectorAll(`.model-option-btn:not(.usage-btn)`);
    let S = o.querySelectorAll(`.plan-segment-btn`);
    let C = o.querySelectorAll(`.model-item-row:not(.usage-row)`);
    let w = o.querySelector(`[data-locked-section]`);
    let T = o.querySelectorAll(`.model-locked-row`);
    let E = o.querySelector(`.usage-inner-divider`);
    let D = o.querySelector(`.usage-section-title.claude-gpt-title`);
    let O = o.querySelectorAll(`.usage-stat-item.claude-gpt-item`);
    let k = false;
    let A = (e, t = true) => {
      let n = e.closest(`.model-item-row`);
      let r = e.querySelector(`.model-name`);
      let i = n?.querySelector(`.model-thinking-level`);
      let a = e.getAttribute(`data-model-btn`) || ``;
      let s = r?.textContent?.trim() || ``;
      let c = i && i.style.display !== `none` && i.textContent?.trim() || ``;
      let l = c ? `${s} (${c})` : s;
      o.dispatchEvent(new CustomEvent(`model-change`, {
        bubbles: true,
        composed: true,
        detail: {
          modelId: a,
          name: s,
          lvl: c,
          fullLabel: l,
          userInitiated: t
        }
      }));
    };
    let j = (e, t) => {
      if (t) {
        k = true;
      }
      x.forEach(e => {
        e.classList.remove(`selected`);
        e.setAttribute(`aria-selected`, `false`);
        let t = e.closest(`.model-item-row`)?.classList.contains(`has-flyout`);
        let n = e.querySelector(`.model-btn-end`);
        if (n) {
          n.innerHTML = t ? `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="chevron-icon"><polyline points="9 18 15 12 9 6"></polyline></svg>` : ``;
        }
      });
      e.classList.add(`selected`);
      e.setAttribute(`aria-selected`, `true`);
      let n = e.querySelector(`.model-btn-end`);
      if (n) {
        n.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="check-icon selected-check"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      }
      A(e, t);
    };
    let M = (e, n, i, a = true, s = false) => {
      let c = n.querySelector(`.orchestrator-planner-btn`);
      if (!c) {
        return;
      }
      let l = c.getAttribute(`data-parent-model`) || ``;
      let u = c.getAttribute(`data-planner-name`) || c.querySelector(`.planner-option-name`)?.textContent?.trim() || ``;
      let d = n.querySelector(`[data-planner-level-display]`)?.textContent?.trim() || n.getAttribute(`data-planner-preview-level`) || n.getAttribute(`data-planner-default-level`) || ``;
      let f = i === undefined ? d : i;
      let p = f ? `${u} ${f}` : u;
      e.querySelectorAll(`.orchestrator-planner-row`).forEach(e => {
        let t = e.querySelector(`.orchestrator-planner-btn`);
        let i = e.querySelector(`[data-planner-level-display]`);
        let a = e.querySelectorAll(`.orchestrator-level-btn`);
        a.forEach(e => {
          e.classList.remove(`selected`);
          e.querySelector(`.lvl-check`)?.remove();
        });
        if (e === n) {
          t?.classList.add(`selected`);
          t?.setAttribute(`data-level-btn`, p);
          if (i) {
            i.textContent = f;
            a.forEach(e => {
              if (e.getAttribute(`data-orchestrator-level-btn`) === f) {
                e.classList.add(`selected`);
                e.appendChild(r());
              }
            });
          } else if (t && !t.querySelector(`.lvl-check`)) {
            t.appendChild(r());
          }
        } else {
          t?.classList.remove(`selected`);
          if (!e.classList.contains(`has-planner-levels`)) {
            t?.querySelector(`.lvl-check`)?.remove();
          }
          let n = e.getAttribute(`data-planner-preview-level`) || ``;
          if (i && n) {
            i.textContent = n;
          }
          let r = t?.getAttribute(`data-planner-name`) || ``;
          if (t && r) {
            t.setAttribute(`data-level-btn`, n ? `${r} ${n}` : r);
          }
        }
      });
      if (l) {
        let e = o.querySelector(`[data-level-display="${l}"]`);
        if (e) {
          e.textContent = p;
        }
      }
      if (a && l) {
        m(e);
        let n = e.querySelector(`:scope > .model-flyout`);
        if (n) {
          n.classList.add(`collapsed`);
          t(n);
        }
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
        let r = o.querySelector(`[data-model-btn="${l}"]`);
        if (r) {
          j(r, s);
          if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
          }
        }
      }
    };
    let N = e => {
      s.dataset.activePlan = e;
      S.forEach(t => {
        let n = t.getAttribute(`data-plan`) === e;
        t.classList.toggle(`active`, n);
        t.setAttribute(`aria-selected`, n ? `true` : `false`);
      });
      let n = false;
      let r = null;
      let i = null;
      C.forEach(a => {
        try {
          if (JSON.parse(a.getAttribute(`data-tiers`) || `{}`)[e]) {
            a.style.display = ``;
            let e = a.querySelector(`.model-option-btn`);
            if (!r && e) {
              r = e;
            }
            if (!i && e && a.dataset.defaultModel === `true`) {
              i = e;
            }
            if (e && e.classList.contains(`selected`)) {
              n = true;
            }
          } else {
            a.style.display = `none`;
            m(a);
            let e = a.querySelector(`:scope > .model-flyout`);
            if (e) {
              e.classList.add(`collapsed`);
              t(e);
            }
          }
        } catch {
          a.style.display = ``;
        }
        let o = a.querySelectorAll(`.orchestrator-planner-row[data-planner-tiers]`);
        if (o.length > 0) {
          let r = null;
          let i = false;
          o.forEach(t => {
            let n = t.querySelector(`.orchestrator-planner-btn`);
            try {
              let a = !!JSON.parse(t.getAttribute(`data-planner-tiers`) || `{}`)[e];
              t.style.display = a ? `` : `none`;
              if (n) {
                n.style.display = a ? `` : `none`;
              }
              if (a) {
                r ||= t;
                if (n?.classList.contains(`selected`)) {
                  i = true;
                }
              } else {
                y(t);
              }
            } catch {
              t.style.display = ``;
              if (n) {
                n.style.display = ``;
              }
            }
          });
          let s = a.querySelector(`.orchestrator-planner-label`);
          let c = a.querySelector(`.model-option-btn`);
          let l = a.querySelector(`.model-option-btn.selected`);
          if (r) {
            let e = !a.classList.contains(`has-flyout`);
            a.classList.add(`has-flyout`);
            if (s) {
              s.style.display = ``;
            }
            if (c && !c.classList.contains(`selected`)) {
              let e = c.querySelector(`.model-btn-end`);
              if (e && !e.querySelector(`.chevron-icon`)) {
                e.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="chevron-icon"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
              }
            }
            if (!i) {
              let e = r;
              let t = e.getAttribute(`data-planner-default-level`) || e.getAttribute(`data-planner-preview-level`) || ``;
              M(a, e, t, false);
            }
            if ((e || !i) && l && a.style.display !== `none` && k && n) {
              A(l, false);
            }
          } else {
            let e = a.classList.contains(`has-flyout`);
            m(a);
            let r = a.querySelector(`:scope > .model-flyout`);
            if (r) {
              r.classList.add(`collapsed`);
              t(r);
            }
            a.classList.remove(`has-flyout`);
            if (s) {
              s.style.display = `none`;
            }
            if (c && !c.classList.contains(`selected`)) {
              let e = c.querySelector(`.model-btn-end`);
              if (e) {
                e.innerHTML = ``;
              }
            }
            if (e && l && a.style.display !== `none` && k && n) {
              A(l, false);
            }
          }
        }
      });
      let o = i;
      let c = r;
      if (!k && o && !o.classList.contains(`selected`)) {
        j(o, false);
      } else if (!n && c) {
        j(c, false);
      }
      if (w) {
        let t = 0;
        T.forEach(n => {
          try {
            let r = JSON.parse(n.getAttribute(`data-locked-plans`) || `[]`);
            let i = Array.isArray(r) && r.includes(e);
            n.style.display = i ? `` : `none`;
            if (i) {
              t += 1;
            }
          } catch {
            n.style.display = `none`;
          }
        });
        w.style.display = t > 0 ? `` : `none`;
      }
      let l = e === `proPaid` || e === `ultra`;
      if (E) {
        E.style.display = l ? `` : `none`;
      }
      if (D) {
        D.style.display = l ? `` : `none`;
      }
      O.forEach(e => {
        e.style.display = l ? `` : `none`;
      });
      a();
    };
    S.forEach(e => {
      e.addEventListener(`click`, () => {
        let t = e.getAttribute(`data-plan`);
        if (t) {
          N(t);
        }
      });
    });
    x.forEach(e => {
      e.addEventListener(`click`, t => {
        j(e, t.isTrusted);
      });
    });
    o.querySelectorAll(`.thinking-flyout:not(.orchestrator-flyout):not(.orchestrator-level-flyout) > .flyout-option-btn`).forEach(e => {
      e.addEventListener(`click`, n => {
        n.stopPropagation();
        let i = e.getAttribute(`data-level-btn`);
        let a = e.getAttribute(`data-parent-model`);
        if (!i || !a) {
          return;
        }
        let s = o.querySelector(`[data-level-display="${a}"]`);
        if (s) {
          s.textContent = i;
        }
        let c = o.querySelector(`[data-flyout="${a}"]`);
        if (c) {
          c.querySelectorAll(`.flyout-option-btn`).forEach(e => {
            e.classList.remove(`selected`);
            let t = e.querySelector(`.lvl-check`);
            if (t) {
              t.remove();
            }
          });
          e.classList.add(`selected`);
          e.appendChild(r());
          c.classList.add(`collapsed`);
          t(c);
          if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
          }
        }
        let l = o.querySelector(`[data-model-btn="${a}"]`);
        if (l) {
          j(l, n.isTrusted);
          if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
          }
        }
      });
    });
    o.querySelectorAll(`.orchestrator-planner-row`).forEach(e => {
      let t = e.querySelector(`.orchestrator-planner-btn`);
      let n = e.querySelector(`:scope > .orchestrator-level-flyout`);
      let r = e.closest(`.model-item-row`);
      if (t && r) {
        t.addEventListener(`click`, t => {
          t.stopPropagation();
          M(r, e, undefined, true, t.isTrusted);
        });
        e.addEventListener(`mouseenter`, () => {
          v(e);
        });
        e.addEventListener(`mouseleave`, () => {
          if (n) {
            n.classList.remove(`collapsed`);
            b(e);
          }
        });
        if (n) {
          n.addEventListener(`mouseenter`, () => {
            p(e);
            p(r);
          });
          n.addEventListener(`mouseleave`, t => {
            let n = t.relatedTarget;
            if (!n || !e.contains(n)) {
              b(e);
            }
            if (!n || !r.contains(n)) {
              _(r);
            }
          });
        }
        e.querySelectorAll(`.orchestrator-level-btn`).forEach(t => {
          t.addEventListener(`click`, n => {
            n.stopPropagation();
            let i = t.getAttribute(`data-orchestrator-level-btn`);
            if (i) {
              M(r, e, i, true, n.isTrusted);
            }
          });
        });
      }
    });
    o.querySelectorAll(`.model-item-row`).forEach(e => {
      let t = e.querySelector(`:scope > .model-flyout`);
      e.addEventListener(`mouseenter`, () => {
        if (document.activeElement instanceof HTMLElement && o.contains(document.activeElement)) {
          document.activeElement.blur();
        }
        g(e);
      });
      e.addEventListener(`mouseleave`, () => {
        if (t) {
          t.classList.remove(`collapsed`);
          _(e);
        }
      });
      if (t) {
        t.addEventListener(`mouseenter`, () => {
          p(e);
        });
        t.addEventListener(`mouseleave`, () => {
          _(e);
        });
      }
    });
    let P = s.querySelector(`.usage-row`);
    let F = s.querySelector(`[data-usage-btn]`);
    if (P && F) {
      F.addEventListener(`click`, () => {
        let e = P.querySelector(`.usage-flyout`);
        if (!e) {
          return;
        }
        let t = e.dataset.flyoutOpen === `true`;
        let n = f.get(P) ?? 0;
        if (t && performance.now() - n > 250) {
          h(P);
        } else {
          g(P);
        }
      });
    }
  });
}
if (typeof document < `u`) {
  if (document.readyState === `loading`) {
    document.addEventListener(`DOMContentLoaded`, s);
  } else {
    s();
  }
  document.addEventListener(`astro:page-load`, s);
  window.addEventListener(`agy:page-ready`, s);
}