const e = (e, t = new URL(import.meta.url).searchParams.get("worker_version")) => {
  e = new URL(e, import.meta.url);
  if (t) {
    e.searchParams.set("worker_version", t);
  }
  return e.href;
};
import { n as t, o as a, r as n, t as i } from "./a-_ZfL1eWf.js";
import { Dr as o, Er as r, Or as s, Sr as _, Tr as d, Yt as l, Zt as c, br as u, cr as T, dr as E, hi as p, hs as m, ia as S, kr as N, ps as A, xr as R } from "./octane-shell-shared-BLyF3aKZ.js";
import { t as g } from "./analytics-B1vF5pVm.js";
import { t as O } from "./a-Da36kSBc.js";
import { n as I, t as v } from "./a-B4_QPZDb.js";
import { n as f } from "./a-ChW-AX-J.js";
import { n as b, r as D } from "./a-CifXrQx9.js";
import { r as h, t as P } from "./a-ClnmwR__.js";
import { t as C } from "./a-BX3XXeij.js";
import { t as U } from "./a-De7GMxMN.js";
import { i as y } from "./a-C8zibOre.js";
import "./a-DMAVrf-g.js";
import { n as M } from "./a-B63XZ9dC.js";
import { t as w } from "./a-Dc8Oy-kU.js";
var L = new WeakSet();
var F = () => {
  if (L.has(document)) {
    return;
  }
  L.add(document);
  let e = {
    kind: "telemetry_runtime_ready",
    occurredAt: new Date().toISOString()
  };
  let t = O();
  T(() => g.track(e, {
    deferFlush: false,
    captured: t
  }));
};
var k = (e, t, a, n) => {
  let i;
  let o = false;
  let r = !t;
  let s = !a;
  let _ = !a;
  let d = new Set();
  let l = false;
  let c = c => {
    if (!l) {
      for (let i of c) {
        if (i.entryType !== "mark") {
          continue;
        }
        let l = i.detail;
        if (!l || typeof l != "object") {
          continue;
        }
        if (i.name === "web-mobile-lexical-composer" && n) {
          let e = I(l);
          if (!e || d.has(e)) {
            continue;
          }
          d.add(e);
          try {
            if (performance.getEntriesByName("web-mobile-lexical-composer-reported", "mark").some(t => I(t.detail) === e)) {
              continue;
            }
            performance.mark("web-mobile-lexical-composer-reported", {
              detail: {
                outcome: e
              }
            });
            n(e);
          } catch {}
          continue;
        }
        let c = i.name !== "web-mobile-initial-composer-runtime" || s ? i.name !== "web-mobile-initial-composer-dependencies" || _ ? undefined : "dependencies" : "runtime";
        if (c) {
          let e = l;
          if (Array.isArray(e) || Object.keys(e).length !== 1 || !["adopted", "context_changed", "runtime_failed", "aged_out", "stopped"].includes(e.outcome)) {
            continue;
          }
          if (c === "runtime") {
            s = true;
          } else {
            _ = true;
          }
          a?.({
            outcome: e.outcome,
            stage: c
          });
          continue;
        }
        if (i.name === "web-mobile-pre-behavior-submission" && !r) {
          let e = l;
          if (Object.keys(e).length !== 2 || !["adopted", "context_changed", "runtime_failed", "aged_out"].includes(e.outcome) || e.surface !== "home" && e.surface !== "conversation") {
            continue;
          }
          r = true;
          t?.({
            outcome: e.outcome,
            surface: e.surface
          });
        }
        if (i.name !== "web-mobile-startup-timeout" || o) {
          continue;
        }
        let u = l;
        if ((u.policy === "recover" || u.policy === "suppress") && ![u.authDialogOpen, u.clientComplete, u.nativeSubmitting, u.preBehaviorSubmitting, u.stylesheetSettled, u.submitTransition].some(e => typeof e != "boolean")) {
          o = true;
          e(u);
        }
      }
      if (o && r && s && _ && (!n || d.size === v.length)) {
        i?.disconnect();
      }
    }
  };
  try {
    if (globalThis.PerformanceObserver?.supportedEntryTypes.includes("mark")) {
      i = new PerformanceObserver(e => c(e.getEntries()));
      i.observe({
        type: "mark",
        buffered: true
      });
    }
    c(performance.getEntriesByName("web-mobile-startup-timeout", "mark"));
    if (t) {
      c(performance.getEntriesByName("web-mobile-pre-behavior-submission", "mark"));
    }
    if (a) {
      c(performance.getEntriesByName("web-mobile-initial-composer-runtime", "mark"));
      c(performance.getEntriesByName("web-mobile-initial-composer-dependencies", "mark"));
    }
    if (n) {
      c(performance.getEntriesByName("web-mobile-lexical-composer", "mark"));
    }
  } catch {
    i?.disconnect();
  }
  return () => {
    l = true;
    i?.disconnect();
  };
};
var G = new Map([{
  canonicalPath: "/images/",
  slug: "images",
  kind: "images"
}, {
  canonicalPath: "/finances/",
  gate: "lightweight_web_finances",
  slug: "finances",
  kind: "page"
}].flatMap(e => D(e.canonicalPath).map(t => [t, e])));
var V = new Set(["chatgpt.com", "chatgpt-staging.com"]);
var B = () => {
  let e = new URL(window.location.href);
  return {
    "connectivity.effective_type": r(),
    "context.mweb_source": x(e),
    "context.renderer": s(),
    "view.name": H(e)
  };
};
var Y = () => {
  let e = _(document.documentElement.dataset.workerVersionId);
  if (e && /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(e)) {
    return {
      worker_version_id: e
    };
  } else {
    return {};
  }
};
var x = e => e.searchParams.get("mweb_source") === "core_redirect" || V.has(e.hostname) ? "core_redirect" : "direct";
var H = e => {
  if (p(e.pathname) || e.pathname === "/unauth-mweb/translate-chat") {
    return "/";
  }
  if (U(e.pathname)) {
    return "/translate";
  }
  if (e.pathname === "/auth/login" || e.pathname === "/auth/login/") {
    return "/auth/login";
  }
  if (e.pathname === "/conversation") {
    return "/c/:conversationId";
  }
  if (e.pathname === "/privacy") {
    return "/privacy";
  }
  let t = C(e.pathname);
  if (t) {
    return t.pathname;
  }
  let a = function (e) {
    let t = G.get(e);
    if (t) {
      return t;
    }
    let a = b(e);
    if (!a) {
      return;
    }
    let n = G.get(a.pathname);
    if (n && n.kind !== "images") {
      return {
        ...n,
        locale: a.locale
      };
    } else {
      return undefined;
    }
  }(e.pathname);
  if (a) {
    if (a.kind === "images") {
      return "/images";
    } else {
      return a.canonicalPath;
    }
  }
  let n = h(e.pathname);
  if (n) {
    if (n.kind === "post") {
      return "/s/:postId";
    } else {
      return "/share/:shareId";
    }
  } else if (/^\/u?c\/[^/]+$/.test(e.pathname)) {
    return "/c/:conversationId";
  } else {
    return "not_found";
  }
};
var j = P.eventsStatscFlush;
var z = new Set(["chatgpt.com", "chatgpt-staging.com", "m.chatgpt.com", "m.chatgpt-staging.com"]);
var W = "web_mobile";
var q = new WeakSet();
var Z = 256;
var K = new Set(["appear_timeout", "ces_init_failed", "ces_track_failed", "dwell_interrupted", "geometry_reset_visible", "impression_timeout", "page_hidden_request_pending", "request_aborted", "request_failed", "request_http_error", "request_oversized", "request_rejected"]);
var J = {
  ...i,
  APP_MOUNTED: "page_load.app_mounted_duration_ms",
  APP_MOUNTED_AFTER_RESPONSE_START: "page_load.response_start_to_app_mounted_duration_ms",
  APP_STYLESHEET_RESPONSE_END: "page_load.app_stylesheet_response_end_duration_ms",
  COMPOSER_PRE_HYDRATION_SUBMIT_WAIT: "page_load.composer_pre_hydration_submit_wait_duration_ms",
  CLS: "web.vitals.cls",
  CRITICAL_CSS_CODE_UNITS: "page_load.critical_css_code_units",
  CSS_DECODED_BODY_SIZE: "page_load.css_decoded_body_size_bytes",
  CSS_RESOURCE_COUNT: "page_load.css_resource_count",
  CSS_TRANSFER_SIZE: "page_load.css_transfer_size_bytes",
  FCP: "web.vitals.fcp",
  FCP_AFTER_APP_STYLESHEET: "web.vitals.app_stylesheet_response_end_to_fcp_duration_ms",
  FCP_BEFORE_APP_STYLESHEET_COMPLETE: "web.vitals.fcp_before_app_stylesheet_complete",
  INP: "web.vitals.inp",
  INP_INPUT_DELAY: "web.vitals.inp_input_delay_ms",
  INP_PRESENTATION_DELAY: "web.vitals.inp_presentation_delay_ms",
  INP_PROCESSING_DURATION: "web.vitals.inp_processing_duration_ms",
  IDLE_UPGRADE_APP_MOUNTED: "conversation_idle_upgrade.app_mounted_duration_ms",
  IDLE_UPGRADE_FCP: "conversation_idle_upgrade.fcp_duration_ms",
  IDLE_UPGRADE_LCP: "conversation_idle_upgrade.lcp_duration_ms",
  IDLE_UPGRADE_TTFI: "conversation_idle_upgrade.ttfi_duration_ms",
  JS_DECODED_BODY_SIZE: "page_load.js_decoded_body_size_bytes",
  JS_RESOURCE_COUNT: "page_load.js_resource_count",
  JS_TRANSFER_SIZE: "page_load.js_transfer_size_bytes",
  LCP: "web.vitals.lcp",
  LCP_ELEMENT_RENDER_DELAY: "web.vitals.lcp_element_render_delay_ms",
  LCP_FCP_TO_LCP: "web.vitals.fcp_to_lcp_duration_ms",
  LCP_RESOURCE_LOAD_DELAY: "web.vitals.lcp_resource_load_delay_ms",
  LCP_RESOURCE_LOAD_DURATION: "web.vitals.lcp_resource_load_duration_ms",
  LONG_TASK_COUNT: "page_load.long_task_count",
  LONG_TASK_DURATION: "page_load.long_task_duration_ms",
  NAVIGATION_CONNECT_DURATION: "page_load.navigation_connect_duration_ms",
  NAVIGATION_DNS_DURATION: "page_load.navigation_dns_duration_ms",
  NAVIGATION_REDIRECT_DURATION: "page_load.navigation_redirect_duration_ms",
  NAVIGATION_REQUEST_DURATION: "page_load.navigation_request_duration_ms",
  NAVIGATION_RESPONSE_BODY_DURATION: "page_load.navigation_response_body_duration_ms",
  NAVIGATION_RESPONSE_END: "page_load.navigation_response_end_duration_ms",
  NAVIGATION_SERVICE_WORKER_CONTROLLED: "page_load.navigation_service_worker_controlled",
  NAVIGATION_SERVICE_WORKER_STARTUP_DURATION: "page_load.navigation_service_worker_startup_duration_ms",
  READINESS_CSS_DECODED_BODY_SIZE: "page_load.readiness_css_decoded_body_size_bytes",
  READINESS_CSS_RESOURCE_COUNT: "page_load.readiness_css_resource_count",
  READINESS_CSS_TRANSFER_SIZE: "page_load.readiness_css_transfer_size_bytes",
  READINESS_JS_DECODED_BODY_SIZE: "page_load.readiness_js_decoded_body_size_bytes",
  READINESS_JS_RESOURCE_COUNT: "page_load.readiness_js_resource_count",
  READINESS_JS_TRANSFER_SIZE: "page_load.readiness_js_transfer_size_bytes",
  STARTUP_FETCH_STARTED: "conversation_startup.fetch_started_duration_ms",
  STARTUP_FETCH_TO_RESPONSE: "conversation_startup.fetch_to_response_duration_ms",
  STARTUP_FIRST_CONTENT: "conversation_startup.first_content_duration_ms",
  STARTUP_RESPONSE_STARTED: "conversation_startup.response_started_duration_ms",
  STARTUP_RESPONSE_TO_FIRST_CONTENT: "conversation_startup.response_to_first_content_duration_ms",
  STARTUP_SENTINEL: "conversation_startup.sentinel_duration_ms",
  STARTUP_SENTINEL_READY: "conversation_startup.sentinel_ready_duration_ms",
  STARTUP_SENTINEL_TO_FETCH: "conversation_startup.sentinel_to_fetch_duration_ms",
  STREAM_DOM_APPLY_CALL_COUNT: "conversation_stream.dom_apply_call_count",
  STREAM_DOM_APPLY_DURATION: "conversation_stream.dom_apply_duration_ms",
  STREAM_DOM_HTML_CODE_UNITS: "conversation_stream.dom_html_code_units",
  STREAM_DOM_MUTATION_BATCH_COUNT: "conversation_stream.dom_mutation_batch_count",
  STREAM_DOM_MUTATION_NODE_COUNT: "conversation_stream.dom_mutation_node_count",
  STREAM_PRESENTATION_BACKLOG_MAX: "conversation_stream.presentation_backlog_max_ms",
  STREAM_PRESENTATION_CANCELED_UNIT_COUNT: "conversation_stream.presentation_canceled_unit_count",
  STREAM_PRESENTATION_COALESCED_TEMPLATE_COUNT: "conversation_stream.presentation_coalesced_template_count",
  STREAM_PRESENTATION_FRAME_BUDGET_VIOLATION_COUNT: "conversation_stream.presentation_frame_budget_violation_count",
  STREAM_PRESENTATION_FRAME_COUNT: "conversation_stream.presentation_frame_count",
  STREAM_PRESENTATION_FRAME_DURATION: "conversation_stream.presentation_frame_duration_ms",
  STREAM_PRESENTATION_FRAME_MAX_DURATION: "conversation_stream.presentation_frame_max_duration_ms",
  STREAM_PRESENTATION_LOAF_COUNT: "conversation_stream.presentation_loaf_count",
  STREAM_PRESENTATION_LOAF_DURATION: "conversation_stream.presentation_loaf_duration_ms",
  STREAM_PRESENTATION_QUEUE_MAX_DEPTH: "conversation_stream.presentation_queue_max_depth",
  STREAM_PRESENTATION_SETTLEMENT_COUNT: "conversation_stream.presentation_settlement_count",
  STREAM_PRESENTATION_SETTLEMENT_DURATION: "conversation_stream.presentation_settlement_duration_ms",
  STREAM_PRESENTATION_STALE_TARGET_COUNT: "conversation_stream.presentation_stale_target_count",
  STREAM_PRESENTATION_UNIT_ADMITTED_COUNT: "conversation_stream.presentation_unit_admitted_count",
  STREAM_PRESENTATION_UNIT_QUEUED_COUNT: "conversation_stream.presentation_unit_queued_count",
  STREAM_DOM_TARGET_CACHE_HIT_COUNT: "conversation_stream.dom_target_cache_hit_count",
  STREAM_DOM_TARGET_CACHE_MISS_COUNT: "conversation_stream.dom_target_cache_miss_count",
  STREAM_DOM_TARGET_SCAN_DURATION: "conversation_stream.dom_target_scan_duration_ms",
  STREAM_DOM_TEMPLATE_APPLY_DURATION: "conversation_stream.dom_template_apply_duration_ms",
  STREAM_DOM_TEMPLATE_COUNT: "conversation_stream.dom_template_count",
  STREAM_TOTAL_DURATION: "conversation_stream.client_total_duration_ms",
  FINAL_ASSISTANT_DIL_TALVT: "conversation.final_assistant.dil_talvt_ms",
  FINAL_ASSISTANT_MARKDOWN_TALVT: "conversation.final_assistant.markdown_talvt_ms",
  SUBRESOURCE_COUNT: "page_load.subresource_count",
  SUBRESOURCE_DURATION: "page_load.subresource_duration_ms",
  SUBRESOURCE_MAX_DURATION: "page_load.subresource_max_duration_ms",
  SUBRESOURCE_SERVICE_WORKER_COUNT: "page_load.subresource_service_worker_count",
  SUBRESOURCE_SERVICE_WORKER_STARTUP_DURATION: "page_load.subresource_service_worker_startup_duration_ms",
  FCP_AFTER_RESPONSE_END: "web.vitals.response_end_to_fcp_duration_ms",
  FCP_AFTER_RESPONSE_START: "web.vitals.response_start_to_fcp_duration_ms",
  SERVER_TIMING_CF_RTT: "page_load.server_timing_cf_rtt_duration_ms",
  SERVER_TIMING_EDGE: "page_load.server_timing_edge_duration_ms",
  SERVER_TIMING_PRERENDER: "page_load.server_timing_prerender_duration_ms",
  SERVER_TIMING_PRERENDER_ASSET: "page_load.server_timing_prerender_asset_duration_ms",
  SERVER_TIMING_PRERENDER_PREPARE: "page_load.server_timing_prerender_prepare_duration_ms",
  SERVER_TIMING_REWRITER_SETUP: "page_load.server_timing_rewriter_setup_duration_ms",
  SERVER_TIMING_STATSIG_AUTH: "page_load.server_timing_statsig_auth_duration_ms",
  SERVER_TIMING_STATSIG_INIT: "page_load.server_timing_statsig_init_duration_ms",
  SERVER_TIMING_STATSIG_RENDERER: "page_load.server_timing_statsig_renderer_duration_ms",
  SERVER_TIMING_STATSIG_ROUTE: "page_load.server_timing_statsig_route_duration_ms",
  SOFT_NAVIGATION_CLS: "web.vitals.soft_navigation.cls",
  SOFT_NAVIGATION_CLS_LARGEST_SHIFT: "web.vitals.soft_navigation.cls_largest_shift",
  SOFT_NAVIGATION_FCP: "web.vitals.soft_navigation.fcp",
  SOFT_NAVIGATION_INP: "web.vitals.soft_navigation.inp",
  SOFT_NAVIGATION_INP_INPUT_DELAY: "web.vitals.soft_navigation.inp_input_delay_ms",
  SOFT_NAVIGATION_INP_LONG_ANIMATION_FRAME_COUNT: "web.vitals.soft_navigation.inp_long_animation_frame_count",
  SOFT_NAVIGATION_INP_LONGEST_SCRIPT_DURATION: "web.vitals.soft_navigation.inp_longest_script_duration_ms",
  SOFT_NAVIGATION_INP_PAINT_DURATION: "web.vitals.soft_navigation.inp_paint_duration_ms",
  SOFT_NAVIGATION_INP_PRESENTATION_DELAY: "web.vitals.soft_navigation.inp_presentation_delay_ms",
  SOFT_NAVIGATION_INP_PROCESSING_DURATION: "web.vitals.soft_navigation.inp_processing_duration_ms",
  SOFT_NAVIGATION_INP_SCRIPT_DURATION: "web.vitals.soft_navigation.inp_script_duration_ms",
  SOFT_NAVIGATION_INP_STYLE_AND_LAYOUT_DURATION: "web.vitals.soft_navigation.inp_style_and_layout_duration_ms",
  SOFT_NAVIGATION_INP_UNATTRIBUTED_DURATION: "web.vitals.soft_navigation.inp_unattributed_duration_ms",
  SOFT_NAVIGATION_LCP: "web.vitals.soft_navigation.lcp",
  SOFT_NAVIGATION_LCP_ELEMENT_RENDER_DELAY: "web.vitals.soft_navigation.lcp_element_render_delay_ms",
  SOFT_NAVIGATION_LCP_FCP_TO_LCP: "web.vitals.soft_navigation.fcp_to_lcp_duration_ms",
  SOFT_NAVIGATION_LCP_RESOURCE_LOAD_DELAY: "web.vitals.soft_navigation.lcp_resource_load_delay_ms",
  SOFT_NAVIGATION_LCP_RESOURCE_LOAD_DURATION: "web.vitals.soft_navigation.lcp_resource_load_duration_ms",
  TTFB: "web.vitals.ttfb",
  TTFB_CACHE_DURATION: "web.vitals.ttfb_cache_duration_ms",
  TTFB_CONNECTION_DURATION: "web.vitals.ttfb_connection_duration_ms",
  TTFB_DNS_DURATION: "web.vitals.ttfb_dns_duration_ms",
  TTFB_REQUEST_DURATION: "web.vitals.ttfb_request_duration_ms",
  TTFB_TLS_DURATION: "web.vitals.ttfb_tls_duration_ms",
  TTFB_WAITING_DURATION: "web.vitals.ttfb_waiting_duration_ms",
  TTFI: "page_load.ttfi_duration_ms"
};
var X = e => K.has(e.tags.ads_stage ?? "") ? e.tags.ads_action === "impression" ? 0 : 1 : 2;
var Q = () => z.has(window.location.hostname) || M(window.location.hostname) ? j : undefined;
var $ = e => Number.isFinite(e) && e >= 0 && e <= 300000;
var ee = {
  cf_rtt: J.SERVER_TIMING_CF_RTT,
  edge: J.SERVER_TIMING_EDGE,
  prerender: J.SERVER_TIMING_PRERENDER,
  prerender_asset: J.SERVER_TIMING_PRERENDER_ASSET,
  prerender_prepare: J.SERVER_TIMING_PRERENDER_PREPARE,
  rewriter_setup: J.SERVER_TIMING_REWRITER_SETUP,
  statsig_auth: J.SERVER_TIMING_STATSIG_AUTH,
  statsig_init: J.SERVER_TIMING_STATSIG_INIT,
  statsig_renderer: J.SERVER_TIMING_STATSIG_RENDERER,
  statsig_route: J.SERVER_TIMING_STATSIG_ROUTE
};
var te = (e, t) => {
  let a = e.find(e => e.name === t)?.duration;
  if (a !== undefined && Number.isFinite(a) && a >= 0) {
    return a;
  } else {
    return undefined;
  }
};
var ae = (e, t) => e.find(e => e.name === t)?.description;
var ne = e => {
  let t = new URL(window.location.href).searchParams;
  return {
    "landing.ad_like": f(t) ? "true" : "false",
    "landing.click_id": d(t).length > 0 ? "true" : "false",
    "landing.locale_override": e ? "true" : "false",
    "landing.picture_v2": S(t).includes("picture_v2") ? "true" : "false"
  };
};
var ie = (e, t) => {
  try {
    return Object.keys(R()).length === 0 && navigator.sendBeacon(e, t);
  } catch {
    return false;
  }
};
var oe = async (e, t, a, n) => {
  try {
    let i = R();
    await fetch(e, {
      body: t,
      credentials: "include",
      headers: {
        ...o(),
        ...N(),
        ...n,
        ...u(),
        ...i
      },
      keepalive: a,
      method: "POST",
      mode: "cors"
    });
  } catch {}
};
var re = (e, t) => {
  let a = 0;
  let n = 0;
  let i = 0;
  for (let o of e) {
    let e = new URL(o.name);
    if (e.origin === window.location.origin && e.pathname.endsWith(t)) {
      a += o.decodedBodySize ?? 0;
      n += 1;
      i += o.transferSize ?? 0;
    }
  }
  return {
    decodedBodySize: a,
    resourceCount: n,
    transferSize: i
  };
};
var se = () => {
  let e = document.querySelector("[data-web-mobile-app-stylesheet]");
  if (e) {
    return performance.getEntriesByName(e.href, "resource").find(e => e instanceof PerformanceResourceTiming);
  }
};
var _e = e => e instanceof Element ? e.closest("[data-mobile-landing-heading]") ? "landing_heading" : e.closest("[data-mobile-composer]") ? "composer" : e.closest("[data-cookie-consent]") ? "cookie_consent" : e.closest("[data-sidebar]") ? "sidebar" : e.closest("[data-privacy-notice]") ? "privacy_notice" : e.closest("[data-login-button]") ? "login_button" : e.closest("img") ? "image" : "other" : "unknown";
var de = new WeakMap();
var le = e => {
  if (!(e instanceof Element)) {
    return "unknown";
  }
  if (e.closest("[data-mobile-composer-prompt]")) {
    return "composer_prompt";
  }
  if (e.closest("[data-composer-submit][data-stop-generating]")) {
    return "composer_stop";
  }
  if (e.closest("[data-composer-submit][data-mobile-auth-entry-action]")) {
    return "composer_login";
  }
  let t = e.closest("[data-composer-submit]");
  if (t) {
    return de.get(t) ?? "composer_submit";
  } else if (e.closest("[data-mobile-composer]")) {
    return "composer";
  } else if (e.closest("[data-sidebar-trigger], [data-sidebar]")) {
    return "sidebar";
  } else if (e.closest("[data-image-suggestions]")) {
    return "image_suggestions";
  } else if (e.closest("[data-assistant-ads-unit]") || y(e)) {
    return "assistant_ads";
  } else if (e.closest("[data-assistant-table], [data-video-source]")) {
    return "rich_content";
  } else if (e.closest("[data-mobile-landing-heading]")) {
    return "landing_heading";
  } else if (e.closest("[data-conversation-transcript]")) {
    return "transcript";
  } else {
    return "other";
  }
};
var ce = e => {
  switch (e) {
    case "assistant_ads":
    case "composer":
    case "composer_login":
    case "composer_prompt":
    case "composer_stop":
    case "composer_submit":
    case "image_suggestions":
    case "landing_heading":
    case "other":
    case "rich_content":
    case "sidebar":
    case "transcript":
    case "unknown":
      return e;
    default:
      return "unknown";
  }
};
var ue = (e, t, a, n) => {
  if (n && !m(n)) {
    return;
  }
  let i = P.eventsPerformance;
  fetch(i, {
    body: JSON.stringify(e.map(({
      event: e,
      occurredAt: a
    }) => e.kind === "web_vitals" || e.kind === "long_inp" || e.kind === "last_mutation" || e.kind === "page_load_ttfi" ? {
      ...e,
      anonymousId: t,
      occurredAt: a
    } : e)),
    credentials: "include",
    headers: {
      "content-type": "application/json",
      ...o(),
      ...N(),
      ...a
    },
    keepalive: true,
    method: "POST"
  }).catch(() => {});
};
var Te = async ({
  analyticsAnonymousId: o,
  idleConversationDocumentUpgrade: r = false,
  initialResourceRequestCutoffMs: s,
  localeOverride: _ = false,
  pageKind: d,
  pageSessionHeaders: u,
  setConversationControlPerformanceEventReporter: T,
  setConversationStartupMeasurementReporter: p,
  setPageLoadPerformanceMeasurementReporter: m,
  setPerformanceCollectionAbandoner: S,
  shellKind: N,
  takeInitialLongTaskMetrics: R
}) => {
  function g() {
    if (r || at || !et || !tt) {
      return;
    }
    at = true;
    let e = O();
    let t = e.filter(I);
    (function (e) {
      let t = re(e, ".js");
      Ye(J.JS_DECODED_BODY_SIZE, t.decodedBodySize, Se);
      Ye(J.JS_RESOURCE_COUNT, t.resourceCount, Se);
      Ye(J.JS_TRANSFER_SIZE, t.transferSize, Se);
    })(t);
    if (Je !== undefined && Xe !== undefined) {
      (function (e, t, a) {
        let n = e.filter(e => e.startTime <= a && e.responseEnd <= a);
        for (let e of ["initial", "deferred"]) {
          let a = n.filter(a => t.has(a) === (e === "initial"));
          let i = re(a, ".js");
          let o = re(a, ".css");
          let r = {
            ...Se,
            resource_phase: e,
            resource_readiness: "ttfi"
          };
          Ye(J.READINESS_JS_DECODED_BODY_SIZE, i.decodedBodySize, r);
          Ye(J.READINESS_JS_RESOURCE_COUNT, i.resourceCount, r);
          Ye(J.READINESS_JS_TRANSFER_SIZE, i.transferSize, r);
          Ye(J.READINESS_CSS_DECODED_BODY_SIZE, o.decodedBodySize, r);
          Ye(J.READINESS_CSS_RESOURCE_COUNT, o.resourceCount, r);
          Ye(J.READINESS_CSS_TRANSFER_SIZE, o.transferSize, r);
        }
      })(e, new Set(t), Math.max(Je, Xe));
    }
  }
  function O() {
    return performance.getEntriesByType("resource").filter(e => e instanceof PerformanceResourceTiming);
  }
  function I(e) {
    return e.startTime <= s || b !== undefined && new URL(e.name).pathname === b;
  }
  let v;
  let f = A();
  let b = (() => {
    let e = document.querySelector("script[data-html-setters-polyfill-src]")?.dataset.htmlSettersPolyfillSrc;
    if (e) {
      return new URL(e, document.baseURI).pathname;
    } else {
      return undefined;
    }
  })();
  let D = Q();
  if (!D || /\b(?:HeyTap|Oppo)Browser\//i.test(navigator.userAgent ?? "")) {
    R();
    T(() => {});
    p(() => {});
    m(() => {});
    S(() => {});
    return;
  }
  if (r) {
    try {
      let e = window.sessionStorage.getItem("lightweight-web-idle-conversation-upgrade-start.v1");
      window.sessionStorage.removeItem("lightweight-web-idle-conversation-upgrade-start.v1");
      if (e !== null) {
        let t = Number(e);
        if (Number.isFinite(t) && t > 0) {
          v = t;
        }
      }
    } catch {}
  }
  let h;
  let P;
  let U;
  let y;
  let M = r ? performance.getEntriesByName("web-mobile-idle-conversation-upgrade-start", "mark").slice(-1)[0] : undefined;
  let L = v ?? (M !== undefined && Number.isFinite(M.startTime) && M.startTime >= 0 ? performance.timeOrigin + M.startTime : undefined);
  let G = L === undefined ? undefined : performance.timeOrigin + performance.now() - L;
  let V = L !== undefined && Number.isFinite(L) && G !== undefined && Number.isFinite(G) && G >= 0 && G <= 60000 ? L - performance.timeOrigin : undefined;
  let x = r ? undefined : performance.getEntriesByType("navigation")[0];
  let j = x instanceof PerformanceNavigationTiming ? x : undefined;
  let z = E().initialEntryUrl || x?.name;
  let Te = z ? H(new URL(z)) : undefined;
  let Ee = j?.serverTiming ?? [];
  let pe = j ? Math.max(0, j.redirectEnd - j.redirectStart) : 0;
  let me = (e => {
    let t = e.find(({
      name: e
    }) => e === "prerender_fallback")?.description;
    if (t === "asset_non_ok" || t === "assets_binding_missing") {
      return t;
    } else {
      return "none";
    }
  })(Ee);
  let Se = {
    delivery: Ee.some(({
      name: e
    }) => e === "prerender") ? "prerendered" : "dynamic",
    delivery_reason: me,
    ...ne(_),
    page_kind: d,
    ...(N ? {
      shell_kind: N
    } : {})
  };
  let Ne = Y();
  let Ae = [];
  let Re = [];
  let ge = [];
  let Oe = [];
  let Ie = [];
  let ve = false;
  let fe = R().entries.filter(({
    startTime: e
  }) => V === undefined || e >= V);
  let be = false;
  let De = () => {};
  let he = () => {};
  let Pe = () => {};
  let Ce = false;
  let Ue = () => {};
  let ye = {};
  let Me = false;
  let we = false;
  let Le = 0;
  let Fe = false;
  let ke = 0;
  let Ge = e => {
    if (!be) {
      if (h !== undefined) {
        clearTimeout(h);
        h = undefined;
      }
      if (P !== undefined) {
        clearTimeout(P);
        P = undefined;
      }
      ve = false;
      if (Ae.length > 0 || Re.length > 0) {
        let t = new Map();
        for (let e of Ae) {
          let a = `${e.name}:${JSON.stringify(e.tags)}`;
          let n = t.get(a);
          if (n) {
            n.values.push(e.value);
          } else {
            t.set(a, {
              metric: e.name,
              namespace: W,
              tags: e.tags,
              values: [e.value]
            });
          }
        }
        Ae.length = 0;
        let a = Re.splice(0);
        let n = a.length;
        let i = {
          client_type: "web-mobile",
          counters: a,
          histograms: [...t.values()]
        };
        if (ge.length > 0) {
          let e = new TextEncoder().encode(JSON.stringify(i)).byteLength;
          ge.sort((e, t) => X(e) - X(t));
          let t = 0;
          while (ge.length > 0 && i.counters.length < Z && i.counters.length - n < 4) {
            let a = ge[0];
            if (!a) {
              break;
            }
            let n = new TextEncoder().encode(JSON.stringify(a)).byteLength + 1;
            if (t + n > 1536 || e + t + n > 49152) {
              break;
            }
            ge.shift();
            i.counters.push(a);
            t += n;
          }
        }
        if (Oe.length > 0) {
          let e = new TextEncoder().encode(JSON.stringify(i)).byteLength;
          let t = 0;
          while (Oe.length > 0) {
            let a = Oe.shift();
            let n = new TextEncoder().encode(JSON.stringify(a)).byteLength + 1;
            if (!(i.counters.length >= Z) && !(t + n > 2048) && !(e + t + n > 49152)) {
              i.counters.push(a);
              t += n;
            }
          }
        }
        ((e, t) => {
          let a = t ? 24576 : undefined;
          for (let {
            body: n,
            byteLength: i,
            keepaliveEligible: o
          } of ((e, t = 32768) => {
            let a = new TextEncoder();
            let n = `{"client_type":${JSON.stringify(e.client_type)},"counters":[`;
            let i = a.encode(n + "],\"histograms\":[]}").byteLength;
            let o = [];
            let r = {
              counters: [],
              histograms: []
            };
            let s = i;
            let _ = () => {
              if (r.counters.length || r.histograms.length) {
                o.push({
                  body: n + r.counters.join(",") + "],\"histograms\":[" + r.histograms.join(",") + "]}",
                  byteLength: s,
                  keepaliveEligible: s <= t
                });
                r = {
                  counters: [],
                  histograms: []
                };
                s = i;
              }
            };
            for (let n of ["counters", "histograms"]) {
              for (let i of e[n]) {
                let e = JSON.stringify(i) ?? "null";
                let o = a.encode(e).byteLength;
                let d = o + +!!r[n].length;
                if (r[n].length >= 256 || s + d > t) {
                  _();
                }
                let l = +!!r[n].length;
                r[n].push(e);
                s += o + l;
                if (s > t) {
                  _();
                }
              }
            }
            _();
            return o;
          })(e, a)) {
            if (t && o && Le + ke + i <= 24576) {
              let e = !Fe && ie(D, n);
              Fe = true;
              if (e) {
                Le += i;
              } else {
                ke += i;
                oe(D, n, true, u).then(() => {
                  ke -= i;
                });
              }
            } else if (!t && i <= 4096 && !we) {
              we = true;
              oe(D, n, true, u).then(() => {
                we = false;
              });
            } else {
              oe(D, n, false, u);
            }
          }
        })(i, e);
      }
      if (Ie.length > 0) {
        ue(Ie.splice(0), o, u, f);
      }
    }
  };
  S(() => {
    if (!be) {
      Ue();
      y?.dispose();
      Ge(true);
      be = true;
      U?.disconnect();
      fe.length = 0;
      De();
      he();
      Pe();
      ge.length = 0;
      Oe.length = 0;
      T(() => {});
      p(() => {});
      m(() => {});
    }
  });
  let Ve = e => {
    ve ||= e;
    if (P === undefined) {
      P = setTimeout(() => Ge(ve), 20);
    }
  };
  let Be = () => {
    if (document.visibilityState === "hidden") {
      Ve(true);
    } else if (h === undefined) {
      h = setTimeout(() => Ge(false), 5000);
    }
  };
  let Ye = (e, t, a = {}) => {
    if (!be && !!Number.isFinite(t) && (!(t < 0) || e === i.clientUnaccountedLatency || e === i.popToOriginRtt)) {
      if (Ae.length === Z) {
        Ge(document.visibilityState === "hidden");
      }
      Ae.push({
        name: e,
        tags: {
          ...B(),
          ...a
        },
        value: t
      });
      Be();
    }
  };
  let xe = (e, t, a = {}, n = true) => {
    if (!be && !!Number.isFinite(t) && !(t < 0)) {
      if (Re.length === Z) {
        Ge(document.visibilityState === "hidden");
      }
      Re.push({
        metric: e,
        namespace: W,
        tags: {
          ...(n ? B() : {}),
          ...a
        },
        value: t
      });
      Be();
    }
  };
  Pe = k(e => {
    xe("page_load.startup_timeout_count", 1, {
      ...Se,
      ...Ne,
      timeout_policy: e.policy,
      timeout_outcome: e.policy === "suppress" ? "suppressed" : "recovery_requested",
      client_complete: String(e.clientComplete),
      stylesheet_settled: String(e.stylesheetSettled),
      auth_dialog_open: String(e.authDialogOpen),
      native_submitting: String(e.nativeSubmitting),
      pre_behavior_submitting: String(e.preBehaviorSubmitting),
      submit_transition: String(e.submitTransition)
    });
  }, e => {
    xe("page_load.composer_pre_behavior_outcome_count", 1, {
      ...Se,
      ...Ne,
      submission_surface: e.surface,
      submission_outcome: e.outcome
    });
  }, e => {
    xe("page_load.composer_initial_runtime_outcome_count", 1, {
      ...Ne,
      submission_surface: "home",
      submission_stage: e.stage,
      submission_outcome: e.outcome
    });
  }, e => {
    xe("page_load.lexical_composer_outcome_count", 1, {
      lexical_outcome: e
    }, false);
  });
  let He = l(({
    name: e,
    payload: t,
    occurredAt: a
  }) => {
    if (!be) {
      if (Ie.length === Z) {
        Ge(document.visibilityState === "hidden");
      }
      Ie.push({
        event: {
          ...t,
          kind: e
        },
        occurredAt: a
      });
      Be();
    }
  });
  let je = (e, t) => He.track(e, {
    occurredAt: t
  });
  if (j) {
    let e = j.type === "back_forward" ? "back-forward" : j.type || "unknown";
    xe("page_load.navigation_type_count", 1, {
      ...Se,
      ...Ne,
      navigation_type: e
    });
    if (me !== "none") {
      xe("page_load.prerender_fallback_count", 1, Se);
    }
    Ye(J.NAVIGATION_REDIRECT_DURATION, pe, Se);
    Ye(J.NAVIGATION_DNS_DURATION, j.domainLookupEnd - j.domainLookupStart, Se);
    Ye(J.NAVIGATION_CONNECT_DURATION, j.connectEnd - j.connectStart, Se);
    Ye(J.NAVIGATION_REQUEST_DURATION, j.responseStart - j.requestStart, Se);
    if (j.responseEnd > 0) {
      Ye(J.NAVIGATION_RESPONSE_BODY_DURATION, j.responseEnd - j.responseStart, Se);
      Ye(J.NAVIGATION_RESPONSE_END, j.responseEnd, Se);
    }
    for (let {
      duration: e,
      name: t
    } of Ee) {
      let a = ee[t];
      if (a) {
        Ye(a, e, Se);
      }
    }
  }
  let ze = document.querySelectorAll?.("[data-web-mobile-critical-styles], [data-web-mobile-sidebar-critical-styles]") ?? [];
  if (ze.length > 0) {
    Ye(J.CRITICAL_CSS_CODE_UNITS, Array.from(ze).reduce((e, t) => e + (t.textContent?.length ?? 0), 0), Se);
  }
  a(e => {
    let {
      clientToPopRttMs: a,
      popToOriginRttMs: o
    } = e.metadata;
    let r = {
      ...e.metadata.tags,
      client_to_pop_rtt_bucket: n(a)
    };
    let s = [[i.apiStartDelay, e.apiStartDelayMs], [i.clientTtfvt, e.clientTtfvtMs], [i.clientToPopRtt, a], [i.popToOriginRtt, o], [i.clientUnaccountedLatency, t(e)]];
    for (let [e, t] of s) {
      if (t !== undefined) {
        Ye(e, t, r);
      }
    }
  });
  let We = {
    fetch_started: J.STARTUP_FETCH_STARTED,
    first_content: J.STARTUP_FIRST_CONTENT,
    response_started: J.STARTUP_RESPONSE_STARTED,
    sentinel_ready: J.STARTUP_SENTINEL_READY
  };
  let qe = {
    fetch_started: J.STARTUP_SENTINEL_TO_FETCH,
    first_content: J.STARTUP_RESPONSE_TO_FIRST_CONTENT,
    response_started: J.STARTUP_FETCH_TO_RESPONSE,
    sentinel_ready: J.STARTUP_SENTINEL
  };
  p(({
    durationMs: e,
    intervalDurationMs: t,
    phase: a,
    streamType: n
  }) => {
    let i = {
      stream_type: n
    };
    Ye(We[a], e, i);
    Ye(qe[a], t, i);
  });
  let Ze = (e, t, a, n) => {
    let i = a => Math.max(0, e[a] - (t?.[a] ?? 0));
    if (n !== undefined) {
      Ye(J.STREAM_TOTAL_DURATION, n, a);
    }
    if (i("templatesApplied") !== 0) {
      Ye(J.STREAM_DOM_APPLY_CALL_COUNT, i("applyCalls"), a);
      Ye(J.STREAM_DOM_APPLY_DURATION, i("applyDurationMs"), a);
      Ye(J.STREAM_DOM_HTML_CODE_UNITS, i("htmlCodeUnits"), a);
      Ye(J.STREAM_DOM_MUTATION_BATCH_COUNT, i("mutationBatches"), a);
      Ye(J.STREAM_DOM_MUTATION_NODE_COUNT, i("mutationNodes"), a);
      Ye(J.STREAM_PRESENTATION_BACKLOG_MAX, e.presentationMaxBacklogMs, a);
      Ye(J.STREAM_PRESENTATION_CANCELED_UNIT_COUNT, i("presentationCanceledUnitCount"), a);
      Ye(J.STREAM_PRESENTATION_COALESCED_TEMPLATE_COUNT, i("presentationCoalescedTemplateCount"), a);
      Ye(J.STREAM_PRESENTATION_FRAME_BUDGET_VIOLATION_COUNT, i("presentationFrameBudgetViolationCount"), a);
      Ye(J.STREAM_PRESENTATION_FRAME_COUNT, i("presentationFrameCount"), a);
      Ye(J.STREAM_PRESENTATION_FRAME_DURATION, i("presentationFrameDurationMs"), a);
      Ye(J.STREAM_PRESENTATION_FRAME_MAX_DURATION, e.presentationFrameMaxDurationMs, a);
      Ye(J.STREAM_PRESENTATION_LOAF_COUNT, i("presentationLongAnimationFrameCount"), a);
      Ye(J.STREAM_PRESENTATION_LOAF_DURATION, i("presentationLongAnimationFrameDurationMs"), a);
      Ye(J.STREAM_PRESENTATION_QUEUE_MAX_DEPTH, e.presentationMaxQueueDepth, a);
      Ye(J.STREAM_PRESENTATION_SETTLEMENT_COUNT, i("presentationSettlementCount"), a);
      Ye(J.STREAM_PRESENTATION_SETTLEMENT_DURATION, i("presentationSettlementDurationMs"), a);
      Ye(J.STREAM_PRESENTATION_STALE_TARGET_COUNT, i("presentationStaleTargetCount"), a);
      Ye(J.STREAM_PRESENTATION_UNIT_ADMITTED_COUNT, i("presentationUnitAdmittedCount"), a);
      Ye(J.STREAM_PRESENTATION_UNIT_QUEUED_COUNT, i("presentationUnitQueuedCount"), a);
      Ye(J.STREAM_DOM_TARGET_CACHE_HIT_COUNT, i("targetCacheHits"), a);
      Ye(J.STREAM_DOM_TARGET_CACHE_MISS_COUNT, i("targetCacheMisses"), a);
      Ye(J.STREAM_DOM_TARGET_SCAN_DURATION, i("targetScanDurationMs"), a);
      Ye(J.STREAM_DOM_TEMPLATE_APPLY_DURATION, i("applyTemplateDurationMs"), a);
      Ye(J.STREAM_DOM_TEMPLATE_COUNT, i("templatesApplied"), a);
    }
  };
  let Ke = new Map();
  T(e => {
    if (e.detail.kind === "response-started" && typeof e.detail.responseStatus == "number" && e.detail.responseStatus >= 100 && e.detail.responseStatus <= 599 && (e.detail.streamType === "followup" || e.detail.streamType === "initial")) {
      let t = Ke.get(e.detail.operationId);
      if (t) {
        t.streamType = e.detail.streamType;
      }
      xe("conversation_stream.update_response_count", 1, {
        response_status: String(e.detail.responseStatus),
        stream_type: e.detail.streamType
      });
      return;
    }
    if (e.detail.kind === "started") {
      if (!Ke.has(e.detail.operationId)) {
        Ke.set(e.detail.operationId, {
          observedAt: e.observedAt,
          snapshot: e.snapshot,
          streamType: e.detail.streamType
        });
      }
      return;
    }
    if (e.detail.kind === "censored" || e.detail.kind === "background-censored" || e.detail.kind === "stopped") {
      Ke.delete(e.detail.operationId);
      return;
    }
    let t = e.detail.kind === "terminal-received" || e.detail.kind === "background-terminal-received";
    let a = Ke.get(e.detail.operationId);
    if (a && (e.detail.kind === "message-stream-complete" || e.detail.transportOnly)) {
      a.end ??= {
        observedAt: e.observedAt,
        snapshot: e.snapshot
      };
    }
    let n = e.detail.kind === "failed" || e.detail.kind === "background-failed" || t && e.detail.terminalKind === "failed" ? "failed" : e.detail.kind === "complete" || e.detail.kind === "background-complete" || t && e.detail.terminalKind === "complete" ? "succeeded" : undefined;
    if (!n || e.detail.transportOnly) {
      return;
    }
    let i = a?.end ?? e;
    let o = i.snapshot;
    if (n === "succeeded" && e.finalAnswer) {
      let t = e.detail.streamType ?? a?.streamType;
      e.finalAnswer.then(e => {
        if (!e) {
          return;
        }
        let {
          renderer: a,
          durationMs: n
        } = e;
        Ye(a === "dil_v2" ? J.FINAL_ASSISTANT_DIL_TALVT : J.FINAL_ASSISTANT_MARKDOWN_TALVT, n, {
          stream_type: t === "initial" ? "initial" : "followup"
        });
      });
    }
    if (a) {
      if (o && a.snapshot) {
        Ze(o, a.snapshot, {
          outcome: n,
          stream_type: (e.detail.streamType ?? a.streamType) === "initial" ? "initial" : "followup"
        }, i.observedAt - a.observedAt);
      }
      Ke.delete(e.detail.operationId);
    }
  });
  U = typeof PerformanceObserver !== "undefined" && PerformanceObserver.supportedEntryTypes.includes("longtask") ? new PerformanceObserver(e => {
    if (!be) {
      for (let t of e.getEntries()) {
        if (!et || !tt) {
          fe.push({
            durationMs: t.duration,
            startTime: t.startTime
          });
        }
        y?.observeLongTask(t);
      }
    }
  }) : undefined;
  U?.observe({
    type: "longtask"
  });
  let Je;
  let Xe;
  let Qe = () => {
    U?.takeRecords().forEach(e => {
      fe.push({
        durationMs: e.duration,
        startTime: e.startTime
      });
      y?.observeLongTask(e);
    });
  };
  let $e = e => {
    let t = 0;
    let a = 0;
    for (let n of fe) {
      if (n.startTime <= e) {
        t++;
        a += n.durationMs;
      }
    }
    return {
      count: t,
      durationMs: a
    };
  };
  let et = false;
  let tt = false;
  let at = false;
  m(e => {
    if (e.kind === "bazaar_ads_diagnostic") {
      (e => {
        if (!be) {
          if (ge.length >= 32) {
            if (!K.has(e.ads_stage ?? "")) {
              return;
            }
            let t = ge.findIndex(e => !K.has(e.tags.ads_stage ?? ""));
            if (t < 0) {
              return;
            }
            ge.splice(t, 1);
          }
          ge.push({
            metric: "bazaar.ads_diagnostic_count",
            namespace: W,
            tags: {
              ...B(),
              ...e
            },
            value: 1
          });
        }
      })({
        ...Ne,
        ads_browser: e.browser,
        ads_geometry: `${e.root}_${e.bottomInset}`,
        ads_occlusion: e.occlusion,
        ads_overlay: e.overlay,
        ads_platform: e.platform,
        ads_stage: e.stage,
        ads_surface: e.surface,
        ads_viewport: e.viewport,
        ...(e.action ? {
          ads_action: e.action
        } : {}),
        ...(e.statusClass ? {
          ads_status_class: e.statusClass
        } : {}),
        ...(e.oversizeCause ? {
          ads_oversize_cause: e.oversizeCause
        } : {})
      });
      return;
    }
    if (e.kind === "app_mounted") {
      if (r) {
        if (V !== undefined) {
          Ye(J.IDLE_UPGRADE_APP_MOUNTED, e.durationMs - V, Se);
        }
        return;
      }
      let t = {
        ...Se,
        ...Ne
      };
      Ye(J.APP_MOUNTED, e.durationMs, t);
      if (j) {
        Ye(J.APP_MOUNTED_AFTER_RESPONSE_START, e.durationMs - j.responseStart, t);
      }
      return;
    }
    if (e.kind === "composer_pre_hydration_submit") {
      let t = {
        ...Se,
        submission_type: e.submissionType
      };
      xe("page_load.composer_pre_hydration_submit_count", 1, t);
      Ye(J.COMPOSER_PRE_HYDRATION_SUBMIT_WAIT, e.durationMs, t);
      return;
    }
    if (e.kind === "sidebar_hydration_failed") {
      xe("page_load.sidebar_hydration_failure_count", 1, Se);
      return;
    }
    if (e.kind === "sidebar_readiness_timed_out") {
      xe("page_load.sidebar_readiness_timeout_count", 1, Se);
      return;
    }
    if (e.kind === "last_mutation") {
      je({
        kind: "last_mutation",
        rawDurationMs: e.durationMs
      });
      return;
    }
    Qe();
    let t = $e(e.durationMs);
    if (r) {
      if (V !== undefined) {
        Ye(J.IDLE_UPGRADE_TTFI, e.durationMs - V, Se);
      }
      tt = true;
      if (et) {
        if (!y?.active) {
          U?.disconnect();
        }
        fe.length = 0;
      }
    } else {
      Ye(J.TTFI, e.durationMs, {
        ...Se,
        ...Ne
      });
      je({
        durationMs: e.durationMs,
        kind: "page_load_ttfi",
        longTaskDurationMs: t.durationMs,
        routeId: Te
      }, new Date(performance.timeOrigin + e.durationMs).toISOString());
      tt = true;
      Xe ??= e.durationMs;
      g();
      if (et) {
        if (!y?.active) {
          U?.disconnect();
        }
        fe.length = 0;
      }
    }
  });
  let nt = () => {
    if (be) {
      return;
    }
    et = true;
    Je = j && j.loadEventEnd > 0 ? j.loadEventEnd : performance.now();
    let e = window.__webMobileDeclarativePartialUpdates?.getPerformanceSnapshot();
    if (e && e.templatesApplied > 0) {
      Ze(e, undefined, {
        outcome: "succeeded",
        stream_type: "initial"
      }, j?.duration);
    }
    if (U) {
      Qe();
      let e = $e(performance.now());
      Ye(J.LONG_TASK_COUNT, e.count, Se);
      Ye(J.LONG_TASK_DURATION, e.durationMs, Se);
      if (tt) {
        if (!y?.active) {
          U.disconnect();
        }
        fe.length = 0;
      }
    }
    (function () {
      if (r) {
        return;
      }
      let e = O();
      let t = re(e, ".css");
      let a = (e => {
        let t = 0;
        let a = 0;
        let n = 0;
        let i = 0;
        for (let o of e) {
          t += o.duration;
          a = Math.max(a, o.duration);
          if (o.workerStart > 0) {
            n += 1;
            i += Math.max(0, o.fetchStart - o.workerStart);
          }
        }
        return {
          durationMs: t,
          maxDurationMs: a,
          resourceCount: e.length,
          serviceWorkerCount: n,
          serviceWorkerStartupDurationMs: i
        };
      })(e);
      Ye(J.CSS_DECODED_BODY_SIZE, t.decodedBodySize, Se);
      Ye(J.CSS_RESOURCE_COUNT, t.resourceCount, Se);
      Ye(J.CSS_TRANSFER_SIZE, t.transferSize, Se);
      Ye(J.SUBRESOURCE_COUNT, a.resourceCount, Se);
      Ye(J.SUBRESOURCE_DURATION, a.durationMs, Se);
      Ye(J.SUBRESOURCE_MAX_DURATION, a.maxDurationMs, Se);
      let n = se();
      if (n && n.responseEnd > 0) {
        Ye(J.APP_STYLESHEET_RESPONSE_END, n.responseEnd, Se);
      }
      Ye(J.SUBRESOURCE_SERVICE_WORKER_COUNT, a.serviceWorkerCount, Se);
      Ye(J.SUBRESOURCE_SERVICE_WORKER_STARTUP_DURATION, a.serviceWorkerStartupDurationMs, Se);
      if (j) {
        Ye(J.NAVIGATION_SERVICE_WORKER_CONTROLLED, +(j.workerStart > 0), Se);
        if (j.workerStart > 0) {
          Ye(J.NAVIGATION_SERVICE_WORKER_STARTUP_DURATION, Math.max(0, j.fetchStart - j.workerStart), Se);
        }
      }
    })();
    g();
  };
  if (document.readyState === "complete") {
    queueMicrotask(nt);
  } else {
    let e = () => setTimeout(nt, 0);
    window.addEventListener("load", e, {
      once: true
    });
    De = () => window.removeEventListener("load", e);
  }
  let it = () => {
    Ue();
    Ge(true);
  };
  let ot = () => {
    if (document.visibilityState === "hidden") {
      queueMicrotask(it);
    } else {
      Le = 0;
      Fe = false;
    }
  };
  let rt = e => {
    if (e.persisted) {
      Le = 0;
      Fe = false;
      ye = {};
      Me = false;
    }
  };
  let st = () => {
    Ce = true;
    it();
  };
  let _t = e => {
    let t = e.target instanceof Element ? e.target.closest("[data-composer-submit]") : null;
    if (t) {
      if (t.hasAttribute("data-stop-generating")) {
        de.set(t, "composer_stop");
      } else if (t.hasAttribute("data-mobile-auth-entry-action")) {
        de.set(t, "composer_login");
      } else {
        de.delete(t);
      }
    }
  };
  document.addEventListener("click", _t, {
    capture: true,
    passive: true
  });
  document.addEventListener("visibilitychange", ot);
  window.addEventListener("pagehide", st);
  window.addEventListener("pageshow", rt, true);
  he = () => {
    document.removeEventListener("click", _t, true);
    document.removeEventListener("visibilitychange", ot);
    window.removeEventListener("pagehide", st);
    window.removeEventListener("pageshow", rt, true);
  };
  let dt;
  let lt = (e, t) => {
    if (!be && !(Oe.length >= 4)) {
      Oe.push({
        metric: e,
        namespace: W,
        value: 1,
        tags: {
          ...Ne,
          ...t
        }
      });
    }
  };
  if (!be && !q.has(document)) {
    q.add(document);
    if (Math.random() < 0.01) {
      w(async () => {
        let {
          installConversationScrollDiagnostic: t
        } = await import(e("./conversation-scroll-diagnostic-DKXr8bpf.js"));
        return {
          installConversationScrollDiagnostic: t
        };
      }, [], import.meta.url).then(({
        installConversationScrollDiagnostic: e
      }) => {
        if (!be && !Ce) {
          y = e(e => lt("conversation_scroll.diagnostic_count", e), () => lt("conversation_scroll.collector_count", {}), () => {
            if (et && tt) {
              U?.disconnect();
            }
          });
          if (y.active && et && tt) {
            U?.observe({
              type: "longtask"
            });
          }
        }
      }).catch(() => {});
    }
  }
  if (!be) {
    F();
  }
  try {
    dt = await w(() => import(e("./web-vitals.attribution-OVhLREZo.js")), [], import.meta.url);
  } catch {
    return;
  }
  if (be) {
    return;
  }
  let {
    onCLS: ct,
    onFCP: ut,
    onINP: Tt,
    onLCP: Et,
    onTTFB: pt
  } = dt;
  let mt = (e = false) => {
    let {
      cls: t,
      fcp: a,
      lcp: n,
      ttfb: i
    } = ye;
    if (!Me && (!!e || t !== undefined && a !== undefined && n !== undefined && i !== undefined) && (!e || t !== undefined || a !== undefined || n !== undefined || i !== undefined)) {
      Me = true;
      je({
        ...(t === undefined ? {} : {
          cls: t
        }),
        ...(a === undefined ? {} : {
          fcp: a
        }),
        kind: "web_vitals",
        ...(n === undefined ? {} : {
          lcp: n
        }),
        ...(i === undefined ? {} : {
          ttfb: i
        })
      });
    }
  };
  Ue = () => mt(true);
  let St = (e, t, a = Se) => n => {
    Ye(e, n.value, a);
    ye[t] = n.value;
    mt();
  };
  ct(e => {
    let t = se();
    let a = e.attribution.largestShiftTime;
    let n = {
      ...Se,
      app_css_phase: t && t.responseEnd > 0 && a !== undefined ? a <= t.responseEnd ? "before_response_end" : "after_response_end" : "unknown",
      load_state: e.attribution.loadState ?? "unknown",
      target: ce(e.attribution.largestShiftTarget)
    };
    St(J.CLS, "cls", {
      ...n,
      ...Ne
    })(e);
  }, {
    generateTarget: le
  });
  ut(e => {
    if (r) {
      if (V !== undefined) {
        Ye(J.IDLE_UPGRADE_FCP, e.value - V, {
          ...Se,
          ...Ne
        });
        Ve(false);
      }
      return;
    }
    let t = {
      ...Se,
      load_state: e.attribution.loadState
    };
    St(J.FCP, "fcp", {
      ...t,
      ...Ne
    })(e);
    Ye(J.FCP_AFTER_RESPONSE_START, e.attribution.firstByteToFCP, t);
    if (j && j.responseEnd > 0) {
      Ye(J.FCP_AFTER_RESPONSE_END, e.value - j.responseEnd, t);
    }
    let a = se();
    if (a) {
      if (a.responseEnd > 0) {
        Ye(J.FCP_BEFORE_APP_STYLESHEET_COMPLETE, 0, t);
        Ye(J.FCP_AFTER_APP_STYLESHEET, e.value - a.responseEnd, t);
      }
    } else {
      Ye(J.FCP_BEFORE_APP_STYLESHEET_COMPLETE, 1, t);
    }
    Ve(false);
  });
  Tt(e => {
    if (e.attribution.interactionType === undefined || !$(e.value)) {
      return;
    }
    let t = {
      ...Se,
      interaction_type: e.attribution.interactionType,
      load_state: e.attribution.loadState,
      motion_preference: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduce" : "no_preference",
      target: ce(e.attribution.interactionTarget)
    };
    Ye(J.INP, e.value, {
      ...t,
      ...Ne
    });
    if (e.value >= 500) {
      je({
        kind: "long_inp",
        value: e.value
      });
    }
    if ([e.attribution.inputDelay, e.attribution.processingDuration, e.attribution.presentationDelay].every($)) {
      Ye(J.INP_INPUT_DELAY, e.attribution.inputDelay, {
        ...t,
        ...Ne
      });
      Ye(J.INP_PROCESSING_DURATION, e.attribution.processingDuration, {
        ...t,
        ...Ne
      });
      Ye(J.INP_PRESENTATION_DELAY, e.attribution.presentationDelay, {
        ...t,
        ...Ne
      });
    }
  }, {
    generateTarget: le,
    includeProcessedEventEntries: false
  });
  Et(e => {
    if (r) {
      if (V !== undefined) {
        Ye(J.IDLE_UPGRADE_LCP, e.value - V, {
          ...Se,
          ...Ne
        });
      }
      return;
    }
    let t = "text";
    if (e.attribution.url) {
      try {
        let a = new URL(e.attribution.url);
        t = a.protocol === "chrome-extension:" ? "browser_extension" : a.origin === window.location.origin ? "same_origin" : "cross_origin";
      } catch {
        t = "other";
      }
    }
    let a = {
      ...Se,
      resource_type: t,
      target: e.attribution.target ?? "unknown"
    };
    St(J.LCP, "lcp", {
      ...a,
      ...Ne
    })(e);
    Ye(J.LCP_RESOURCE_LOAD_DELAY, e.attribution.resourceLoadDelay, {
      ...a,
      ...Ne
    });
    Ye(J.LCP_RESOURCE_LOAD_DURATION, e.attribution.resourceLoadDuration, {
      ...a,
      ...Ne
    });
    Ye(J.LCP_ELEMENT_RENDER_DELAY, e.attribution.elementRenderDelay, {
      ...a,
      ...Ne
    });
    if (ye.fcp !== undefined && ye.lcp !== undefined) {
      Ye(J.LCP_FCP_TO_LCP, ye.lcp - ye.fcp, {
        ...a,
        ...Ne
      });
    }
  }, {
    generateTarget: _e
  });
  pt(e => {
    if (r || e.navigationType === "soft-navigation") {
      return;
    }
    let t = e.attribution.navigationEntry instanceof PerformanceNavigationTiming ? e.attribution.navigationEntry : j;
    let a = (t?.workerStart ?? 0) > 0;
    let n = (e => {
      let t = e?.nextHopProtocol?.toLowerCase();
      if (t === "h2") {
        return "h2";
      } else if (t === "h3" || t?.startsWith("h3-")) {
        return "h3";
      } else if (t === "http/1.0" || t === "http/1.1") {
        return "http1";
      } else {
        return "unknown";
      }
    })(t);
    let i = {
      ...Se,
      navigation_type: e.navigationType,
      service_worker_controlled: a ? "true" : "false",
      transport_protocol: n
    };
    St(J.TTFB, "ttfb", {
      ...i,
      ...Ne
    })(e);
    Ye(J.TTFB_WAITING_DURATION, e.attribution.waitingDuration, {
      ...i,
      ...Ne
    });
    Ye(J.TTFB_CACHE_DURATION, e.attribution.cacheDuration, {
      ...i,
      ...Ne
    });
    Ye(J.TTFB_DNS_DURATION, e.attribution.dnsDuration, {
      ...i,
      ...Ne
    });
    Ye(J.TTFB_CONNECTION_DURATION, e.attribution.connectionDuration, {
      ...i,
      ...Ne
    });
    Ye(J.TTFB_REQUEST_DURATION, e.attribution.requestDuration, {
      ...i,
      ...Ne
    });
    let o = t?.secureConnectionStart;
    let s = t?.connectEnd;
    let _ = o !== undefined && o > 0 && s !== undefined && s >= o ? s - o : undefined;
    if (_ !== undefined) {
      Ye(J.TTFB_TLS_DURATION, _, {
        ...i,
        ...Ne
      });
    }
    let d = ae(Ee, c.sampled) === "sampled";
    let l = ae(Ee, c.requestId);
    if (d && l && e.navigationType !== "back-forward-cache") {
      let i = ae(Ee, c.cfRay);
      let o = ae(Ee, c.edgeColo);
      let r = a ? Math.max(0, (t?.fetchStart ?? 0) - (t?.workerStart ?? 0)) : undefined;
      let s = te(Ee, "cf_rtt");
      let d = te(Ee, "edge");
      let u = te(Ee, "prerender");
      let T = te(Ee, "prerender_asset");
      let E = te(Ee, "prerender_prepare");
      let p = te(Ee, "rewriter_setup");
      let m = te(Ee, "statsig_auth");
      let S = te(Ee, "statsig_init");
      let N = te(Ee, "statsig_renderer");
      let A = te(Ee, "statsig_route");
      je({
        cacheDurationMs: e.attribution.cacheDuration,
        connectionDurationMs: e.attribution.connectionDuration,
        dnsDurationMs: e.attribution.dnsDuration,
        ...(i ? {
          documentCfRay: i
        } : {}),
        ...(o ? {
          documentEdgeColo: o
        } : {}),
        documentRequestId: l,
        kind: "ttfb_attribution",
        navigationType: e.navigationType,
        redirectDurationMs: pe,
        requestDurationMs: e.attribution.requestDuration,
        ...(s === undefined ? {} : {
          serverCfRttDurationMs: s
        }),
        ...(d === undefined ? {} : {
          serverEdgeDurationMs: d
        }),
        ...(T === undefined ? {} : {
          serverPrerenderAssetDurationMs: T
        }),
        ...(u === undefined ? {} : {
          serverPrerenderDurationMs: u
        }),
        ...(E === undefined ? {} : {
          serverPrerenderPrepareDurationMs: E
        }),
        ...(p === undefined ? {} : {
          serverRewriterSetupDurationMs: p
        }),
        ...(m === undefined ? {} : {
          serverStatsigAuthDurationMs: m
        }),
        ...(S === undefined ? {} : {
          serverStatsigInitDurationMs: S
        }),
        ...(N === undefined ? {} : {
          serverStatsigRendererDurationMs: N
        }),
        ...(A === undefined ? {} : {
          serverStatsigRouteDurationMs: A
        }),
        serviceWorkerControlled: a,
        ...(r === undefined ? {} : {
          serviceWorkerStartupDurationMs: r
        }),
        ...(_ === undefined ? {} : {
          tlsDurationMs: _
        }),
        transportProtocol: n,
        ttfbMs: e.value,
        waitingDurationMs: e.attribution.waitingDuration
      });
    }
  });
  if (document.visibilityState === "hidden") {
    queueMicrotask(it);
  }
  if (!r && globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint == "function") {
    let t = new Map();
    let a = e => {
      let t = H(new URL(e.navigationURL ?? window.location.href, window.location.href));
      return {
        ...Se,
        navigation_type: "soft-navigation",
        page_kind: t === "/" || C(t) !== undefined ? "home" : t === "/c/:conversationId" ? "conversation" : t === "/privacy" ? "privacy" : "not_found",
        soft_navigation_view: t,
        ...Ne
      };
    };
    ct(e => {
      if (e.navigationType !== "soft-navigation") {
        return;
      }
      let t = {
        ...a(e),
        load_state: e.attribution.loadState ?? "unknown",
        target: ce(e.attribution.largestShiftTarget)
      };
      Ye(J.SOFT_NAVIGATION_CLS, e.value, t);
      if (e.attribution.largestShiftValue !== undefined) {
        Ye(J.SOFT_NAVIGATION_CLS_LARGEST_SHIFT, e.attribution.largestShiftValue, t);
      }
    }, {
      generateTarget: le,
      reportSoftNavs: true
    });
    ut(e => {
      let n = e.attribution.navigationEntry;
      if (e.navigationType !== "soft-navigation" || n === undefined || n instanceof PerformanceNavigationTiming || !n.presentationTime && !n.paintTime || !Number.isFinite(e.value) || e.value < 0) {
        return;
      }
      let i = {
        ...a(e),
        load_state: e.attribution.loadState
      };
      xe("page_load.soft_navigation_count", 1, i);
      Ye(J.SOFT_NAVIGATION_FCP, e.value, i);
      t.set(e.navigationId, e.value);
      if (t.size > 32) {
        let e = t.keys().next().value;
        if (e !== undefined) {
          t.delete(e);
        }
      }
    }, {
      reportSoftNavs: true
    });
    Et(e => {
      if (e.navigationType !== "soft-navigation" || e.entries.length === 0 || e.attribution.lcpEntry === undefined) {
        return;
      }
      let n = "text";
      if (e.attribution.url) {
        try {
          let t = new URL(e.attribution.url);
          n = t.protocol === "chrome-extension:" ? "browser_extension" : t.origin === window.location.origin ? "same_origin" : "cross_origin";
        } catch {
          n = "other";
        }
      }
      let i = {
        ...a(e),
        resource_type: n,
        target: _e(e.attribution.lcpEntry.element)
      };
      Ye(J.SOFT_NAVIGATION_LCP, e.value, i);
      Ye(J.SOFT_NAVIGATION_LCP_RESOURCE_LOAD_DELAY, e.attribution.resourceLoadDelay, i);
      Ye(J.SOFT_NAVIGATION_LCP_RESOURCE_LOAD_DURATION, e.attribution.resourceLoadDuration, i);
      Ye(J.SOFT_NAVIGATION_LCP_ELEMENT_RENDER_DELAY, e.attribution.elementRenderDelay, i);
      let o = t.get(e.navigationId);
      if (o !== undefined) {
        Ye(J.SOFT_NAVIGATION_LCP_FCP_TO_LCP, e.value - o, i);
      }
    }, {
      generateTarget: _e,
      reportSoftNavs: true
    });
    try {
      let {
        onINP: t
      } = await w(async () => {
        let {
          onINP: t
        } = await import(e("./onINP-Bg96Zz63.js"));
        return {
          onINP: t
        };
      }, [], import.meta.url);
      if (!be) {
        t(e => {
          if (e.navigationType !== "soft-navigation" || e.entries.length === 0 || e.attribution.interactionType === undefined || !$(e.value)) {
            return;
          }
          let t = {
            ...a(e),
            interaction_type: e.attribution.interactionType,
            load_state: e.attribution.loadState,
            motion_preference: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduce" : "no_preference",
            target: ce(e.attribution.interactionTarget)
          };
          Ye(J.SOFT_NAVIGATION_INP, e.value, t);
          if ([e.attribution.inputDelay, e.attribution.processingDuration, e.attribution.presentationDelay].every($)) {
            Ye(J.SOFT_NAVIGATION_INP_INPUT_DELAY, e.attribution.inputDelay, t);
            Ye(J.SOFT_NAVIGATION_INP_PROCESSING_DURATION, e.attribution.processingDuration, t);
            Ye(J.SOFT_NAVIGATION_INP_PRESENTATION_DELAY, e.attribution.presentationDelay, t);
            if (globalThis.PerformanceObserver?.supportedEntryTypes?.includes("long-animation-frame")) {
              Ye(J.SOFT_NAVIGATION_INP_LONG_ANIMATION_FRAME_COUNT, e.attribution.longAnimationFrameEntries.length, t);
            }
            if (e.attribution.totalScriptDuration !== undefined) {
              Ye(J.SOFT_NAVIGATION_INP_SCRIPT_DURATION, e.attribution.totalScriptDuration, t);
            }
            if (e.attribution.totalStyleAndLayoutDuration !== undefined) {
              Ye(J.SOFT_NAVIGATION_INP_STYLE_AND_LAYOUT_DURATION, e.attribution.totalStyleAndLayoutDuration, t);
            }
            if (e.attribution.totalPaintDuration !== undefined) {
              Ye(J.SOFT_NAVIGATION_INP_PAINT_DURATION, e.attribution.totalPaintDuration, t);
            }
            if (e.attribution.totalUnattributedDuration !== undefined) {
              Ye(J.SOFT_NAVIGATION_INP_UNATTRIBUTED_DURATION, e.attribution.totalUnattributedDuration, t);
            }
            if (e.attribution.longestScript) {
              Ye(J.SOFT_NAVIGATION_INP_LONGEST_SCRIPT_DURATION, e.attribution.longestScript.intersectingDuration, {
                ...t,
                longest_script_subpart: e.attribution.longestScript.subpart
              });
            }
          }
        }, {
          generateTarget: le,
          includeProcessedEventEntries: false,
          reportSoftNavs: true
        });
      }
    } catch {}
  }
};
export { le as getClsInpTarget, Te as reportPerformanceMetrics };