import { r as e } from "./rolldown-runtime-DjuSH0wF.js";
import { $i as t, ho as r, hs as n, ms as i, ps as o, vs as a } from "./octane-shell-shared-BLyF3aKZ.js";
import { a as s } from "./a-DMAVrf-g.js";
var h = e({
  CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v2",
  FILE_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v4",
  IMAGE_PICKER_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v9",
  LEGACY_CONVERSATION_RETRY_STORAGE_KEY: () => "web-mobile-conversation-retry.v1",
  MODEL_FIRST_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v8",
  PRESERVED_DRAFT_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v3",
  RAW_FILE_FALLBACK_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v6",
  THINKING_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v5",
  WORK_CONVERSATION_RETRY_STORAGE_KEY: () => "lightweight-web-conversation-retry.v7",
  clearConversationRetryStorage: () => b,
  clearConversationRetryStorageForOperation: () => A,
  getConversationRetryActionPath: () => y,
  getConversationRetryForOperation: () => E,
  getConversationRetrySafeReloadPath: () => Y,
  getConversationRetrySafeRestorePath: () => w,
  hasPendingConversationRetryForCanonicalPath: () => V,
  isConversationRetryReloadNavigation: () => S,
  isCurrentConversationRetry: () => _,
  readConversationRetry: () => T,
  rememberConversationRetry: () => F,
  rememberConversationRetryId: () => D,
  rememberConversationRetrySeed: () => L
});
var c = 524288;
var g = 1800000;
var l = e => typeof e == "object" && !!e && !Array.isArray(e);
var d = (e, t) => /^\/u?c\/[^/]+$/.test(e) && (t === undefined || e.endsWith(`/${encodeURIComponent(t)}`));
var v = e => {
  try {
    let t = new URL(e, window.location.href);
    if (t.origin !== window.location.origin || t.hash || t.pathname.length + t.search.length > 8192) {
      return undefined;
    } else {
      return t.pathname + t.search;
    }
  } catch {
    return;
  }
};
var w = (e, t) => {
  let r = v(e);
  if (!r) {
    return;
  }
  let n = new URL(r, window.location.href);
  return O(s({
    ...(t && d(n.pathname, t) ? {
      conversationId: t
    } : {}),
    pathname: !t && d(n.pathname) ? "/" : n.pathname,
    searchParams: n.searchParams
  }));
};
var m = e => {
  try {
    let t = new URL(e, window.location.href);
    if (t.origin !== window.location.origin || t.pathname !== r("/conversation") || t.hash || t.pathname.length + t.search.length > 8192) {
      return undefined;
    } else {
      return t.pathname + t.search;
    }
  } catch {
    return;
  }
};
var y = e => {
  let t = m(e);
  if (t) {
    return O(t);
  } else {
    return undefined;
  }
};
var p = e => l(e) && typeof e.fileId == "string" && e.fileId.length > 0 && typeof e.height == "number" && Number.isFinite(e.height) && e.height >= 0 && typeof e.mimeType == "string" && e.mimeType.length > 0 && typeof e.name == "string" && e.name.length > 0 && typeof e.size == "number" && Number.isFinite(e.size) && e.size >= 0 && typeof e.width == "number" && Number.isFinite(e.width) && e.width >= 0;
var f = e => {
  if (!l(e)) {
    return false;
  }
  let t = u(e);
  return (!t || t.image_picker_skip === undefined && t.followups_v2_followup_source !== "image-picker-skip" && t.followups_v2_followup_source !== "image-picker") && i(e.owner) && (e.sessionRevision === undefined || e.sessionRevision === null || typeof e.sessionRevision == "string" && e.sessionRevision.length <= 128) && typeof e.conversationState == "string" && e.conversationState.length <= 262144 && (e.actionPath === undefined || typeof e.actionPath == "string" && m(e.actionPath) === e.actionPath) && (e.searchIntent === undefined || e.searchIntent === "auto" || e.searchIntent === "search") && (e.conversationId === undefined || typeof e.conversationId == "string" && e.conversationId.length > 0 && e.conversationId.length <= 256) && (e.operationId === undefined || typeof e.operationId == "string" && e.operationId.length > 0 && e.operationId.length <= 128) && (e.logicalSendId === undefined || typeof e.logicalSendId == "string" && /^[a-z\d-]{1,128}$/i.test(e.logicalSendId)) && (e.entityFollowupOrigin === undefined || e.entityFollowupOrigin === "entity_detail_sheet") && typeof e.createdAt == "number" && Number.isFinite(e.createdAt) && typeof e.prompt == "string" && e.prompt.length <= 131072 && (e.restorePath === undefined || typeof e.restorePath == "string" && v(e.restorePath) === e.restorePath) && (e.messageSubmissionSource === undefined || (e => e === "prompt_landing_send_button")(e.messageSubmissionSource)) && (e.messageMetadata === undefined || typeof e.messageMetadata == "string" && e.messageMetadata.length <= 8192) && (e.modelFirstLandingViewState === undefined || typeof e.modelFirstLandingViewState == "string" && e.modelFirstLandingViewState.length > 0 && new TextEncoder().encode(e.modelFirstLandingViewState).byteLength <= 262144) && e.fileAttachments === undefined && e.attachmentModel === undefined && e.fileAttachmentModel === undefined && e.thinkingModel === undefined && e.thinkingHint === undefined && e.thinkingEffort === undefined && e.workSelection === undefined && e.imagePickerAssetPointer === undefined && (e.preserveCurrentDraftOnReload === undefined || e.preserveCurrentDraftOnReload === true) && Array.isArray(e.imageAttachments) && e.imageAttachments.length <= 4 && e.imageAttachments.every(p);
};
var u = e => {
  if (typeof e.messageMetadata == "string") {
    try {
      let t = JSON.parse(e.messageMetadata);
      if (l(t)) {
        return t;
      } else {
        return undefined;
      }
    } catch {}
  }
};
var R = e => {
  try {
    window.sessionStorage.removeItem(e);
  } catch {}
};
var S = () => {
  let [e] = performance.getEntriesByType("navigation");
  return typeof PerformanceNavigationTiming !== "undefined" && e instanceof PerformanceNavigationTiming && e.type === "reload";
};
var I = () => {
  R("lightweight-web-conversation-retry.v1");
  R("web-mobile-conversation-retry.v1");
  (() => {
    try {
      if (document.cookie.split(";").some(e => e.trim().startsWith("oai-lw-conversation-retry-handoff="))) {
        document.cookie = "oai-lw-conversation-retry-handoff=; Max-Age=0; Path=/; SameSite=Lax" + (window.location.protocol === "https:" ? "; Secure" : "");
      }
    } catch {}
  })();
};
var b = () => {
  R("lightweight-web-conversation-retry.v2");
  R("lightweight-web-conversation-retry.v3");
  R("lightweight-web-conversation-retry.v4");
  R("lightweight-web-conversation-retry.v5");
  R("lightweight-web-conversation-retry.v6");
  R("lightweight-web-conversation-retry.v7");
  R("lightweight-web-conversation-retry.v8");
  R("lightweight-web-conversation-retry.v9");
  I();
};
var A = e => {
  let t = C();
  if (!!t && (t.operationId === undefined || t.operationId === e)) {
    b();
  }
};
var _ = e => n(e.owner);
var E = (e, t) => {
  try {
    if (!f(e) || e.operationId !== t || Date.now() - e.createdAt > g || JSON.stringify(e).length > c || !_(e)) {
      return undefined;
    } else {
      return e;
    }
  } catch {
    return;
  }
};
var O = e => {
  let t = new URL(e, window.location.href);
  t.searchParams.delete("lightweight_authenticated");
  return t.pathname + t.search;
};
var P = (e, n) => {
  let i = n?.persist !== false;
  if (i) {
    I();
  }
  if (_(e)) {
    if (f(e)) {
      try {
        let n = e.actionPath ?? r("/conversation");
        let o = {
          ...e,
          actionPath: O(e.searchIntent ? t(n, e.searchIntent) : n),
          restorePath: O(e.restorePath ?? w(window.location.href) ?? "/")
        };
        if (!f(o)) {
          return;
        }
        let a = JSON.stringify(o);
        if (a.length > c) {
          return;
        }
        if (!i) {
          return o;
        }
        try {
          let e = o.modelFirstLandingViewState ? "lightweight-web-conversation-retry.v8" : o.preserveCurrentDraftOnReload ? "lightweight-web-conversation-retry.v3" : "lightweight-web-conversation-retry.v2";
          for (let t of ["lightweight-web-conversation-retry.v2", "lightweight-web-conversation-retry.v3", "lightweight-web-conversation-retry.v4", "lightweight-web-conversation-retry.v5", "lightweight-web-conversation-retry.v6", "lightweight-web-conversation-retry.v7", "lightweight-web-conversation-retry.v8", "lightweight-web-conversation-retry.v9"]) {
            if (t !== e) {
              R(t);
            }
          }
          window.sessionStorage.setItem(e, a);
        } catch {}
        return o;
      } catch {}
    }
  } else if (i) {
    C();
  }
};
var C = () => {
  I();
  let e = [["lightweight-web-conversation-retry.v2", false], ["lightweight-web-conversation-retry.v3", true], ["lightweight-web-conversation-retry.v8", undefined]].flatMap(([e, t]) => {
    let r = ((e, t) => {
      let r;
      try {
        r = window.sessionStorage.getItem(e);
      } catch {
        return;
      }
      if (r) {
        try {
          let n = JSON.parse(r);
          if (r.length > c || !f(n) || t !== undefined && n.preserveCurrentDraftOnReload === true !== t || !!n.modelFirstLandingViewState != (e === "lightweight-web-conversation-retry.v8") || Date.now() - n.createdAt > g || a(document.cookie) !== n.owner.sessionEpoch) {
            R(e);
            return;
          }
          if (_(n)) {
            return n;
          } else {
            return undefined;
          }
        } catch {
          R(e);
          return;
        }
      }
    })(e, t);
    if (r) {
      return [{
        key: e,
        retry: r
      }];
    } else {
      return [];
    }
  });
  let t = e.reduce((e, t) => !e || t.retry.createdAt >= e.retry.createdAt ? t : e, undefined);
  for (let {
    key: r
  } of e) {
    if (r !== t?.key) {
      R(r);
    }
  }
  return t?.retry;
};
var T = () => {
  let e = C();
  if (e) {
    try {
      let t = e.restorePath ? w(e.restorePath, k(e)) : undefined;
      if (t && t !== e.restorePath) {
        return P({
          ...e,
          restorePath: t
        });
      } else {
        return e;
      }
    } catch {
      b();
      return;
    }
  }
};
var F = (e, t) => {
  let r = o();
  if (r) {
    return P({
      ...e,
      createdAt: Date.now(),
      owner: r
    }, t);
  }
  if (t?.persist !== false) {
    C();
  }
};
var N = (e, t) => e.length === t.length && e.every((e, r) => e.fileId === t[r]?.fileId);
var L = e => {
  let t = (e => {
    if (!l(e)) {
      return;
    }
    let t = {
      createdAt: 0,
      owner: o()
    };
    for (let r of ["actionPath", "attachmentModel", "fileAttachmentModel", "thinkingModel", "thinkingEffort", "thinkingHint", "searchIntent", "workSelection", "conversationId", "conversationState", "fileAttachments", "imagePickerAssetPointer", "imageAttachments", "messageMetadata", "modelFirstLandingViewState", "prompt", "restorePath"]) {
      if (e[r] !== undefined) {
        t[r] = e[r];
      }
    }
    if (!f(t)) {
      return;
    }
    let {
      createdAt: r,
      owner: n,
      ...i
    } = t;
    return i;
  })(e);
  if (!t) {
    return;
  }
  let r = T();
  let n = r?.preserveCurrentDraftOnReload === true && r.prompt === t.prompt && (r.conversationId == null || t.conversationId == null || r.conversationId === t.conversationId) && N(r.imageAttachments, t.imageAttachments) && r.modelFirstLandingViewState === t.modelFirstLandingViewState;
  if (r && r.conversationState === t.conversationState && r.prompt === t.prompt) {
    let e = t.actionPath ?? r.actionPath;
    let i = r.conversationId ?? t.conversationId;
    let o = r.restorePath ?? t.restorePath;
    P({
      ...(e ? {
        actionPath: e
      } : {}),
      ...(r.searchIntent ?? t.searchIntent ? {
        searchIntent: r.searchIntent ?? t.searchIntent
      } : {}),
      ...(i ? {
        conversationId: i
      } : {}),
      conversationState: t.conversationState,
      createdAt: r.createdAt,
      imageAttachments: N(r.imageAttachments, t.imageAttachments) ? r.imageAttachments : t.imageAttachments,
      ...(r.messageMetadata ?? t.messageMetadata ? {
        messageMetadata: r.messageMetadata ?? t.messageMetadata
      } : {}),
      ...(r.modelFirstLandingViewState ?? t.modelFirstLandingViewState ? {
        modelFirstLandingViewState: r.modelFirstLandingViewState ?? t.modelFirstLandingViewState
      } : {}),
      ...(r.logicalSendId ? {
        logicalSendId: r.logicalSendId
      } : {}),
      ...(r.entityFollowupOrigin ? {
        entityFollowupOrigin: r.entityFollowupOrigin
      } : {}),
      ...(r.messageSubmissionSource ? {
        messageSubmissionSource: r.messageSubmissionSource
      } : {}),
      owner: r.owner,
      ...(r.sessionRevision === undefined ? {} : {
        sessionRevision: r.sessionRevision
      }),
      ...(n ? {
        preserveCurrentDraftOnReload: true
      } : {}),
      prompt: t.prompt,
      ...(o ? {
        restorePath: o
      } : {})
    });
  } else {
    F({
      ...t,
      ...(n ? {
        preserveCurrentDraftOnReload: true
      } : {})
    });
  }
};
var k = e => {
  if (e.conversationId) {
    return e.conversationId;
  }
  try {
    let t = JSON.parse(e.conversationState);
    if (l(t) && typeof t.backendConversationId == "string" && t.backendConversationId.length > 0 && t.backendConversationId.length <= 256) {
      return t.backendConversationId;
    }
  } catch {}
};
var V = e => {
  if (!d(e)) {
    return false;
  }
  let t = T();
  let r = t?.actionPath ? k(t) : undefined;
  return r !== undefined && d(e, r);
};
var M = e => e === r("/conversation") || e === r("/conversation/recover") || e === r("/conversation/resume");
var Y = e => O((e => {
  let t = k(e);
  if (t) {
    let r = "/uc/" + encodeURIComponent(t);
    if (e.restorePath && d(new URL(e.restorePath, window.location.href).pathname, t)) {
      return w(e.restorePath, t) ?? r;
    } else {
      return r;
    }
  }
  if (!e.restorePath) {
    return "/";
  }
  let r = w(e.restorePath);
  if (r) {
    if (M(new URL(r, window.location.href).pathname)) {
      return "/";
    } else {
      return r;
    }
  } else {
    return "/";
  }
})(e));
var D = e => {
  if (!e || e.length > 256) {
    return;
  }
  let t = T();
  if (t) {
    P({
      ...t,
      conversationId: e
    });
  }
};
export { S as a, w as i, y as n, T as o, Y as r, F as s, h as t };