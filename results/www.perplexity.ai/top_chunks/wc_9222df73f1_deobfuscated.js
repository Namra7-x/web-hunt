import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { G as t, X as n, c as r, d as i } from "./vendors__v2-Dbxk2xdh.js";
import { ft as a, ut as o } from "./aether-core__v2-DApdHw0B.js";
import { $n as s, En as c, Fn as l, Gt as u, Ir as d, Jn as f, Kn as p, Or as m, Zn as h, di as g, na as _, or as v, sr as y, ua as b, vi as x } from "./platform-core__v2-Ccj1AmgY.js";
import { pi as S } from "./spa-metadata__v2-COJ6_W4T.js";
import { Ar as C, Jt as w, Yt as T, io as E, ro as D, v as O } from "./spa-shell__v2-BV-SRbib.js";
import { Z as k, k as A, v as j } from "./i18n__v2-DHFQNdjU.js";
import { in as M, nn as N, rn as P } from "./ask-input__v2-5aGRQ2Jb.js";
import { J as ee, Y as te, et as ne } from "./experimentation__v2-Crm2znto.js";
import { c as re } from "./sidebar-thread-hover-details__v2-guxZzHNd.js";
import { i as ie, n as ae } from "./voices__v2-bKj8MDTH.js";
import { t as F } from "./VoiceDebugLogger__v2-HWqrwCTd.js";
var I = `web.frontend.realtime.voice`;
var L = `oai-realtime-v2v-tool-call`;
var oe = 0.7;
var se = 1500;
var ce = 3000;
var R;
(function (e) {
  e.BrowserGetUrlContent = `get_full_page_content`;
  e.CloseBrowserTabs = `close_browser_tabs`;
  e.GroupOpenBrowserTabs = `group_open_browser_tabs`;
  e.OpenNewBrowserTab = `open_page`;
  e.SearchBrowser = `search_browser`;
  e.UngroupOpenBrowserTabs = `ungroup_open_browser_tabs`;
})(R ||= {});
var le;
(function (e) {
  e.ActiveTabs = `active_tabs`;
  e.BrowsingHistory = `browsing_history`;
})(le ||= {});
var ue = 3000;
var de = {
  open_page: `open_url`,
  close_browser_tabs: `close_tabs`,
  search_browser: `query_tabs`,
  search_web: `search_web`,
  search_video: `search_video`,
  query_video: `query_video`,
  terminate: `terminate`
};
function fe(e) {
  return de[e] ?? e;
}
var pe = a;
var z = ({
  name: e,
  result: t,
  track: n,
  entryMetadata: r,
  uuid: i,
  pplxSessionId: a,
  modelName: o,
  inputLength: s,
  outputLength: c,
  cometSurface: l,
  voiceReason: u,
  provider: d,
  voiceSessionId: h,
  durationMs: g,
  failureReason: _
}) => {
  let v = fe(e);
  if (t.result === `failed`) {
    m.warn(`[voice] Tool call failed`, {
      tool_name: v,
      errorReason: t.errorReason,
      entry_uuid: r?.entryUuid,
      uuid: i
    });
  }
  p(`ppl.${I}.tool_executed`, {
    output_length: c,
    tool_name: v,
    result: t.result,
    model: o,
    voice_reason: u,
    provider: d,
    duration_ms: g
  });
  if (g !== undefined) {
    f(`ppl.${I}.execute_tool`, {
      startTime: Date.now() - g,
      duration: g,
      success: t.result !== `failed`,
      toolName: v,
      provider: d
    });
  }
  n(pe({
    name: `voice mode tool executed`,
    data: {
      tool_name: v,
      result: t.result,
      entry_uuid: r?.entryUuid,
      uuid: i,
      pplx_session_id: a,
      model: o,
      input_length: s,
      output_length: c,
      comet_surface: l,
      voice_reason: u,
      provider: d,
      voice_session_id: h,
      duration_ms: g,
      failure_reason: _
    }
  }));
};
var B = class extends x {
  name = `VoiceSessionError`;
};
function me(e) {
  let t = null;
  let n = false;
  let r = false;
  let i = null;
  let a = null;
  let o = () => {
    let e = t?.getAudioTracks()[0];
    if (e) {
      try {
        e.enabled = !n && !r;
      } catch (e) {
        m.warn(`[realtime/core] Failed to sync mic track state:`, e);
      }
    }
  };
  return {
    async acquire({
      onTrackEnded: s,
      onDeviceChange: c
    }) {
      try {
        let l = n;
        this.release();
        let u = await navigator.mediaDevices.enumerateDevices();
        let d = u.some(e => e.kind === `audioinput` && e.label !== ``);
        t = await e(u);
        let f = t.getAudioTracks()[0];
        n = l || (f ? !f.enabled : false);
        r = false;
        i = s;
        f?.addEventListener(`ended`, i);
        a = c;
        navigator.mediaDevices.addEventListener(`devicechange`, a);
        o();
        return {
          stream: t,
          wasPreGranted: d
        };
      } catch (e) {
        let t = e instanceof Error ? e : Error(String(e));
        let n = `VOICE_SESSION_MIC_ACQUISITION_FAILED`;
        if (t.name === `NotAllowedError`) {
          n = `VOICE_SESSION_MIC_PERMISSION_DENIED`;
        } else if (t.name === `NotFoundError`) {
          n = `VOICE_SESSION_MIC_NOT_FOUND`;
        }
        throw new B(n, {
          message: t.message,
          cause: t
        });
      }
    },
    release() {
      if (a) {
        navigator.mediaDevices.removeEventListener(`devicechange`, a);
      }
      if (t) {
        t.getTracks().forEach(e => {
          try {
            if (i) {
              e.removeEventListener(`ended`, i);
            }
            e.stop();
          } catch (e) {
            m.warn(`[realtime/core] Failed to stop track:`, e);
          }
        });
      }
      i = null;
      a = null;
      t = null;
      n = false;
      r = false;
    },
    getStream() {
      return t;
    },
    isMuted() {
      return n;
    },
    setMuted(e) {
      n = e;
      o();
    },
    setSuppressed(e) {
      r = e;
      o();
    }
  };
}
function he() {
  return me(P);
}
var ge = `Answer skipped.`;
function _e() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
async function ve({
  entry: e,
  analyticsParams: t,
  reason: n,
  requestId: r
}) {
  let {
    data: i,
    error: a,
    response: o
  } = await N.POST(`/rest/realtime/create-entry`, n, {
    timeoutMs: v({
      productionMs: 5000
    }),
    numRetries: 1,
    body: {
      ...e,
      analytics_params: {
        ...t,
        timezone: _e()
      }
    },
    headers: {
      "content-type": `application/json`,
      ...(r ? {
        [s]: r
      } : {})
    }
  });
  if (a) {
    m.error(`Failed to create entry`, a);
    throw new y(`API_CLIENTS_ERROR`, {
      message: `Failed to create entry`,
      cause: a,
      status: o.status ?? 0
    });
  }
  return i;
}
function ye(e) {
  let t = [];
  let n = null;
  let r = 0;
  let i = Promise.resolve();
  let a = [];
  let o = n => {
    if (n.query.trim()) {
      if (!e.saveEntries) {
        let e = t.indexOf(n);
        if (e !== -1) {
          t.splice(e, 1);
        }
        return;
      }
      i = i.catch(e => {
        a.push(e);
      }).then(async () => {
        if (!(await ve({
          entry: {
            pplx_session_id: e.pplxSessionId,
            session_id: e.getUpstreamSessionId(),
            source: e.source,
            query: n.query,
            answer: n.answer || `Answer skipped.`,
            timestamp: Date.now(),
            tool_ids: [],
            model_name: e.getModelName(),
            usage: null,
            tool_call_usage: null,
            transcription_usage: null,
            web_results: [],
            response_id: `live_web_${e.pplxSessionId}_${n.turnNumber}`
          },
          analyticsParams: {
            is_voice_to_voice: true,
            voice_to_voice_query_count: n.turnNumber,
            language: e.language,
            platform: e.platform,
            voice_reason: e.reason
          },
          reason: e.reason
        }))) {
          throw Error(`Live entry creation returned no response`);
        }
        let r = t.indexOf(n);
        if (r !== -1) {
          t.splice(r, 1);
        }
        e.voiceEvents.emit(`entry_committed`, n);
      });
      i.catch(e => {
        m.error(`[openai-live] Failed to save voice entry`, e);
      });
    }
  };
  return {
    get entries() {
      return t;
    },
    appendUser(i) {
      if (n?.answer) {
        o(n);
        n = null;
      }
      if (!n) {
        r += 1;
        n = {
          pplxSessionId: e.pplxSessionId,
          sessionId: e.getUpstreamSessionId(),
          query: ``,
          answer: ``,
          language: e.language,
          modelName: e.getModelName(),
          turnNumber: r
        };
        t.push(n);
        e.voiceEvents.emit(`entry_created`, n);
      }
      n.query += i;
      e.voiceEvents.emit(`entry_updated`, t.indexOf(n), n);
    },
    appendAssistant(r) {
      if (n) {
        n.answer += r;
        e.voiceEvents.emit(`entry_updated`, t.indexOf(n), n);
      }
    },
    async flush() {
      n &&= (o(n), null);
      try {
        await i;
      } catch (e) {
        a.push(e);
      }
      if (a.length > 0) {
        throw a[0];
      }
    }
  };
}
var V = {
  type: `handled`
};
function be(e, t) {
  let n = t.getIdentity();
  if (n.sessionId && e.session.id !== n.sessionId) {
    t.fail(Error(`Live session ID does not match SDP response`));
    return;
  }
  let r = e.session.model ?? n.modelName;
  t.setStartedIdentity(e.session.id, r);
  t.state.createSession(e.session.id);
  t.state.setModelName(r);
  t.maybeReady();
}
function xe(e, t) {
  if (e.delta) {
    if (!t.isClosing() && !t.state.isUserSpeaking) {
      t.state.startUserSpeech();
    }
    t.entries.appendUser(e.delta);
  }
}
function Se(e, t) {
  if (e.delta) {
    if (!t.isClosing()) {
      t.state.endUserSpeech();
      t.state.startVoiceAssistantSpeech();
      t.state.receiveTranscriptDelta(e.delta);
    }
    t.entries.appendAssistant(e.delta);
  }
}
function Ce(e, t) {
  t.onSessionClosed(e.reason);
}
function we(e, t) {
  t.fail(Error(e.error.message ?? `OpenAI Live session error`));
}
function Te(e) {
  return {
    type: `ignored`,
    reason: `backend_owned`
  };
}
function Ee(e, t) {
  switch (e.type) {
    case `session.started`:
      be(e, t);
      return V;
    case `session.input_transcript.delta`:
      xe(e, t);
      return V;
    case `session.output_transcript.delta`:
      Se(e, t);
      return V;
    case `session.closed`:
      Ce(e, t);
      return V;
    case `error`:
      we(e, t);
      return V;
    case `response.event`:
      return Te(e);
    case `session.updated`:
    case `session.input_audio.muted`:
    case `session.input_audio.unmuted`:
    case `session.instructions.appended`:
    case `session.commentary.appended`:
      return {
        type: `ignored`,
        reason: `no_outgoing_command`
      };
    case `session.thinking.appended`:
      return V;
    case `session.usage.updated`:
      return {
        type: `ignored`,
        reason: `no_local_usage_consumer`
      };
    case `session.delegation.created`:
      return {
        type: `ignored`,
        reason: `backend_owned`
      };
    case `info`:
      return {
        type: `ignored`,
        reason: `no_local_notice_consumer`
      };
    case `session.output_audio.delta`:
      return {
        type: `ignored`,
        reason: `webrtc_media_track`
      };
    case `session.input_audio.append`:
    case `transport.dtmf.received`:
    case `transport.dtmf.send`:
    case `transport.ringing`:
    case `transport.answered`:
    case `transport.failed`:
      return {
        type: `ignored`,
        reason: `sideband_only`
      };
    case `unknown`:
      return {
        type: `ignored`,
        reason: `unknown`
      };
  }
}
var De = [`close_requested`, `expired`, `content`, `remote_hangup`, `connection_lost`];
function H(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function U(e) {
  return typeof e == `string` && e.trim().length > 0;
}
function W(e) {
  return typeof e == `number` && Number.isFinite(e) && e >= 0;
}
function Oe(e) {
  if (U(e)) {
    return De.find(t => t === e) || {
      type: `unrecognized`,
      value: e
    };
  } else {
    return null;
  }
}
function ke(e, t) {
  if (e.client_event_id != null && typeof e.client_event_id != `string`) {
    return null;
  } else {
    return {
      type: t,
      clientEventId: typeof e.client_event_id == `string` ? e.client_event_id : undefined
    };
  }
}
function Ae(e) {
  if (typeof e != `string`) {
    return null;
  }
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  if (!H(t) || !U(t.type)) {
    return null;
  }
  switch (t.type) {
    case `session.started`:
      {
        let e = t.session;
        if (!H(e) || !U(e.id) || e.model != null && typeof e.model != `string`) {
          return null;
        } else {
          return {
            type: `session.started`,
            session: {
              id: e.id,
              model: typeof e.model == `string` ? e.model : undefined
            }
          };
        }
      }
    case `session.closed`:
      {
        if (t.reason != null && !U(t.reason)) {
          return null;
        }
        let e = t.usage;
        if (e != null && (!H(e) || !W(e.seconds))) {
          return null;
        } else {
          return {
            type: `session.closed`,
            reason: Oe(t.reason),
            usageSeconds: H(e) && typeof e.seconds == `number` ? e.seconds : null
          };
        }
      }
    case `session.input_transcript.delta`:
    case `session.output_transcript.delta`:
      if (typeof t.delta != `string` || !W(t.start_ms) || !W(t.end_ms) || t.end_ms < t.start_ms) {
        return null;
      } else {
        return {
          type: t.type,
          delta: t.delta,
          startMs: t.start_ms,
          endMs: t.end_ms
        };
      }
    case `error`:
      {
        let e = t.error;
        if (!H(e) || e.message != null && typeof e.message != `string` || e.code != null && typeof e.code != `string` || e.client_event_id != null && typeof e.client_event_id != `string`) {
          return null;
        } else {
          return {
            type: `error`,
            error: {
              message: typeof e.message == `string` ? e.message : undefined,
              code: typeof e.code == `string` ? e.code : null,
              clientEventId: typeof e.client_event_id == `string` ? e.client_event_id : null
            }
          };
        }
      }
    case `response.event`:
      if (!H(t.event) || !U(t.event.type) || t.delegation_id != null && typeof t.delegation_id != `string`) {
        return null;
      } else {
        return {
          type: `response.event`,
          event: {
            type: t.event.type,
            payload: t.event
          },
          delegationId: typeof t.delegation_id == `string` ? t.delegation_id : undefined
        };
      }
    case `session.updated`:
    case `session.input_audio.muted`:
    case `session.input_audio.unmuted`:
    case `session.instructions.appended`:
    case `session.thinking.appended`:
    case `session.commentary.appended`:
      return ke(t, t.type);
    case `session.usage.updated`:
      if (!H(t.usage) || !W(t.usage.seconds)) {
        return null;
      } else {
        return {
          type: `session.usage.updated`,
          usageSeconds: t.usage.seconds
        };
      }
    case `info`:
    case `session.delegation.created`:
    case `session.input_audio.append`:
    case `session.output_audio.delta`:
    case `transport.dtmf.received`:
    case `transport.dtmf.send`:
    case `transport.ringing`:
    case `transport.answered`:
    case `transport.failed`:
      return {
        type: t.type,
        payload: t
      };
    default:
      return {
        type: `unknown`,
        eventType: t.type,
        payload: t
      };
  }
}
var je = `Delegated call hop`;
function Me(e) {
  switch (e.type) {
    case `session.delegation.created`:
      {
        let {
          delegation: t
        } = e.payload;
        let n = H(t) ? t.id : undefined;
        return {
          hop: `delegated`,
          delegation: typeof n == `string` ? n : undefined
        };
      }
    case `session.commentary.appended`:
      return {
        hop: `told`,
        speak: true
      };
    case `session.thinking.appended`:
      return {
        hop: `told`,
        speak: false
      };
    default:
      return null;
  }
}
var Ne = {
  prompt: {
    id: `teammate_oai_live_voice`,
    version: 2
  },
  model: `gpt-live-1`,
  delegator: {
    prompt: {
      id: `teammate_oai_live_delegator`,
      version: 2
    },
    model: `gpt-6-astra`,
    reasoningEffort: `low`
  }
};
var Pe = {
  prompt: {
    id: `computer_oai_live_voice`,
    version: 1
  },
  model: `gpt-live-1`,
  delegator: {
    prompt: {
      id: `computer_oai_live_delegator`,
      version: 1
    },
    model: `gpt-6-astra`,
    reasoningEffort: `low`
  }
};
var Fe = {
  prompt: {
    id: `default_oai_live_voice`,
    version: 3
  },
  model: `gpt-live-1`,
  delegator: {
    prompt: {
      id: `default_oai_live_delegator`,
      version: 3
    },
    model: `gpt-6.1-sol`,
    reasoningEffort: `low`
  }
};
function Ie({
  profile: e,
  execution: t,
  appTools: n
}) {
  let {
    variables: r,
    request: i
  } = Le(t);
  return {
    prompt: {
      ...e.prompt,
      ...(r && {
        variables: r
      })
    },
    voice: ae,
    ...(e.model === undefined ? {} : {
      llm_config: {
        model: e.model
      }
    }),
    delegator_spec: {
      type: `responses`,
      prompt: {
        ...e.delegator.prompt,
        ...(r && {
          variables: r
        })
      },
      llm_config: {
        model: e.delegator.model,
        reasoning_effort: e.delegator.reasoningEffort
      }
    },
    ...i,
    tools: n.tools.map(({
      name: e,
      version: t
    }) => ({
      name: e,
      version: t
    })),
    client_tools: []
  };
}
function Le(e) {
  switch (e.type) {
    case `client`:
      return {
        request: {}
      };
    case `server`:
      return {
        variables: Re(e),
        request: {
          execution: `server`,
          thread: {
            context_uuid: w(e)
          },
          ...ze(e)
        }
      };
  }
}
function Re(e) {
  switch (e.kind) {
    case `teammate`:
      {
        let {
          teammate: t
        } = e;
        let n = {
          teammate_name: t.name,
          teammate_role: t.role
        };
        if (t.workSummary !== undefined) {
          n.teammate_work_summary = t.workSummary;
        }
        return n;
      }
    case `computer`:
      return;
    default:
      return b(e);
  }
}
function ze(e) {
  switch (e.kind) {
    case `teammate`:
      {
        let t = ie(e.teammate.voice);
        if (t === undefined) {
          return {};
        } else {
          return {
            voice: t
          };
        }
      }
    case `computer`:
      return {};
    default:
      return b(e);
  }
}
var Be = a;
function Ve(e, t, n, r, i) {
  e(Be({
    name: `openai live session closed`,
    data: {
      close_origin: t,
      close_reason: n === null ? `unspecified` : typeof n == `string` ? n : `unrecognized`,
      comet_surface: r,
      voice_reason: i
    }
  }));
}
var He = a;
var Ue = a;
var We = [`button_click`, `modal_close`, `settings_change`];
function Ge(e) {
  if (e === `server_closed`) {
    return `server initiated`;
  } else if (We.includes(e)) {
    return `user initiated`;
  } else {
    return `backgrounded`;
  }
}
function Ke() {
  if (ee()) {
    return `comet_home`;
  }
}
function G(e, t) {
  e(He({
    name: `voice mode connection updated`,
    data: t
  }));
  switch (t.connection_status) {
    case `connected`:
      f(`ppl.${I}.connection.connected`, {
        startTime: Date.now() - t.time_to_voice_ready_ms,
        duration: t.time_to_voice_ready_ms,
        model_name: t.model_name,
        language: t.language,
        voice: t.voice,
        active_noise_reduction: t.active_noise_reduction,
        mic_pre_granted: t.mic_pre_granted,
        voice_reason: t.voice_reason,
        provider: t.provider
      });
      break;
    case `closed`:
    case `disconnected`:
      if (t.voice_session_duration_ms !== null) {
        f(`ppl.${I}.connection.closed`, {
          startTime: Date.now() - t.voice_session_duration_ms,
          duration: t.voice_session_duration_ms,
          voice_reason: t.voice_reason,
          provider: t.provider
        });
      }
      break;
    case `failed to connect`:
    case `rate limited`:
      if (t.error_code === `VOICE_SESSION_RATE_LIMITED`) {
        m.warn(`[realtime] Voice connection rate limited`, t.reason);
        p(`ppl.${I}.connection.rate_limited`, {
          voice_reason: t.voice_reason,
          provider: t.provider
        });
      } else {
        m.error(`[realtime] Voice connection failed`, t.reason);
        p(`ppl.${I}.connection.failed`, {
          error_code: t.error_code ?? `unknown`,
          voice_reason: t.voice_reason,
          provider: t.provider
        });
      }
  }
}
function qe(e, t, n, r, i) {
  let a = Ge(t);
  if (i) {
    if (i.error_code === `VOICE_SESSION_RATE_LIMITED`) {
      a = `session rate limited`;
    } else if (t === `error`) {
      a = `session error`;
    } else if (a === `backgrounded`) {
      a = `interrupted`;
    }
  }
  p(`ppl.${I}.voice.ended`, {
    reason: a,
    voice_reason: r,
    ...(i && {
      provider: i.provider
    })
  });
  e(Ue({
    name: i ? `stop voice mode` : `end voice mode`,
    data: {
      ...i,
      reason: a,
      comet_surface: n,
      voice_reason: r
    }
  }));
}
var Je = 1000;
function Ye(e) {
  if (e.type === `client`) {
    return e.reason;
  } else {
    return `server_closed`;
  }
}
var Xe = a;
function Ze(e) {
  if (e instanceof B) {
    return e;
  } else {
    return new B(`VOICE_SESSION_UNKNOWN_ERROR`, {
      message: e instanceof Error ? e.message : String(e),
      cause: e instanceof Error ? e : undefined
    });
  }
}
function Qe({
  config: e,
  sessionId: t,
  state: n,
  entries: r,
  microphone: i,
  analyzer: a,
  audio: o,
  disconnect: s,
  sendClose: c
}) {
  let l = ``;
  let u = ``;
  let d = false;
  let f = false;
  let h = false;
  let g = false;
  let _ = false;
  let v = null;
  let y;
  let b;
  let x;
  let S;
  let C;
  let w = false;
  let T = false;
  let E = () => ({
    provider: `openai_live`,
    pplx_session_id: t,
    voice_session_id: l || undefined
  });
  let D = (t, n) => {
    if (!w && C !== undefined) {
      w = true;
      if (S !== undefined) {
        G(e.track, {
          ...E(),
          connection_status: `disconnected`,
          voice_session_duration_ms: performance.now() - S,
          comet_surface: e.cometSurface,
          voice_reason: e.reason
        });
        S = undefined;
      }
      qe(e.track, t, e.cometSurface, e.reason, {
        ...E(),
        error_code: n
      });
    }
  };
  let O = t => {
    if (!g) {
      g = true;
      if (x !== undefined) {
        window.clearTimeout(x);
      }
      n.setAudioReady(false);
      n.endUserSpeech();
      n.endVoiceAssistantSpeech();
      a.stop();
      i.release();
      o.srcObject = null;
      if (n.canTransition(`disconnected`)) {
        n.transition(`disconnected`);
      }
      D(t);
      if (t !== `settings_change`) {
        e.cometBrowser?.voiceAssistantStop();
      }
    }
  };
  let k = async e => {
    if (!_) {
      _ = true;
      if (y !== undefined) {
        window.clearTimeout(y);
      }
      if (b !== undefined) {
        window.clearTimeout(b);
      }
      O(e);
      s();
      try {
        await r.flush();
      } catch (e) {
        n.setError(Ze(e));
      }
    }
  };
  let A = () => {
    if (d && f && !h && n.canTransition(`connected`)) {
      n.transition(`connected`);
      if (x !== undefined) {
        window.clearTimeout(x);
      }
      n.setAudioReady(true);
      S = performance.now();
      e.cometBrowser?.voiceAssistantNotifyConnected();
      G(e.track, {
        ...E(),
        connection_status: `connected`,
        model_name: u,
        language: e.language,
        voice: ae,
        active_noise_reduction: `none`,
        time_to_voice_ready_ms: S - (C ?? S),
        mic_pre_granted: T,
        comet_surface: e.cometSurface,
        voice_reason: e.reason
      });
    }
  };
  let j = t => {
    if (h) {
      return;
    }
    h = true;
    _ = true;
    n.abortController?.abort();
    if (x !== undefined) {
      window.clearTimeout(x);
    }
    if (b !== undefined) {
      window.clearTimeout(b);
    }
    let c = Ze(t);
    n.setError(c);
    n.setAudioReady(false);
    if (n.canTransition(`error`)) {
      n.transition(`error`);
    }
    a.stop();
    i.release();
    o.srcObject = null;
    s();
    r.flush().catch(e => {
      m.error(`[openai-live] Failed to save interrupted voice entry`, e);
    });
    if (S === undefined) {
      G(e.track, {
        ...E(),
        connection_status: c.code === `VOICE_SESSION_RATE_LIMITED` ? `rate limited` : `failed to connect`,
        error_code: c.code,
        elapsed_ms: performance.now() - (C ?? performance.now()),
        comet_surface: e.cometSurface,
        voice_reason: e.reason
      });
    }
    D(`error`, c.code);
    e.cometBrowser?.voiceAssistantStop();
  };
  let M = e => {
    if (!h && b === undefined) {
      b = window.setTimeout(() => {
        b = undefined;
        j(e);
      }, Je);
    }
  };
  return {
    get isClosing() {
      return h;
    },
    get isReleased() {
      return _;
    },
    getIdentity: () => ({
      sessionId: l,
      modelName: u
    }),
    beginConnection() {
      C = performance.now();
      p(`ppl.${I}.voice.started`, {
        voice_reason: e.reason,
        provider: `openai_live`
      });
      e.track(Xe({
        name: `start voice mode`,
        data: {
          provider: `openai_live`,
          pplx_session_id: t,
          comet_surface: e.cometSurface,
          voice_reason: e.reason
        }
      }));
      n.transition(`connecting`);
    },
    setMicPreGranted(e) {
      T = e;
    },
    setSessionCreated(e) {
      l = e.upstreamSessionId;
      u = e.modelName;
      n.createSession(l);
      n.setModelName(u);
    },
    setStartedIdentity(e, t) {
      l = e;
      u = t;
      f = true;
    },
    maybeReady: A,
    armReadyTimeout() {
      if (n.connectionState === `connecting`) {
        x = window.setTimeout(() => {
          j(Error(`OpenAI Live did not become ready`));
        }, 15000);
      }
    },
    onDataChannelOpen() {
      d = true;
      A();
    },
    onDataChannelClose() {
      d = false;
      if (!h) {
        M(new B(`VOICE_SESSION_DATA_CHANNEL_FAILED`, {
          message: `OpenAI Live data channel closed`
        }));
        return;
      }
      if (v) {
        k(Ye(v));
      }
    },
    onConnectionStateChange(e) {
      if (!h) {
        if (e === `failed` || e === `closed`) {
          M(new B(`VOICE_SESSION_CONNECTION_FAILED`, {
            message: `WebRTC connection ${e}`
          }));
        }
      }
    },
    onTrack(e) {
      if (!h) {
        a.setVoiceAssistantStream(e);
        o.srcObject = e;
        o.play().catch(e => {
          m.warn(`[openai-live] Audio autoplay blocked`, e);
        });
      }
    },
    onSessionClosed(t) {
      if (_) {
        return;
      }
      let r = v?.type === `client` ? `client_requested` : `server_initiated`;
      Ve(e.track, r, t, e.cometSurface, e.reason);
      v ??= {
        type: `server`,
        reason: t
      };
      if (!h) {
        h = true;
        if (n.canTransition(`disconnecting`)) {
          n.transition(`disconnecting`);
        }
      }
      k(Ye(v));
    },
    fail: j,
    destroy(e) {
      if (!h) {
        h = true;
        v = {
          type: `client`,
          reason: e
        };
        n.abortController?.abort();
        if (b !== undefined) {
          window.clearTimeout(b);
        }
        if (n.canTransition(`disconnecting`)) {
          n.transition(`disconnecting`);
        }
        O(e);
        if (!d || !f) {
          k(e);
          return;
        }
        try {
          c();
        } catch (t) {
          m.warn(`[openai-live] Failed to request graceful close`, t);
          k(e);
          return;
        }
        y = window.setTimeout(() => {
          m.warn(`[openai-live] Timed out waiting for session.closed`);
          k(e);
        }, 5000);
      }
    }
  };
}
function $e(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function et(e) {
  switch (e.type) {
    case `response.created`:
    case `response.completed`:
    case `response.failed`:
    case `response.incomplete`:
      if ($e(e.response) && typeof e.response.id == `string`) {
        return {
          type: e.type,
          response: {
            id: e.response.id
          }
        };
      } else {
        return null;
      }
    case `response.output_item.done`:
      {
        let t = e.item;
        if (!$e(t) || t.type !== `function_call` || typeof t.call_id != `string` || typeof t.name != `string` || typeof t.arguments != `string` || e.response_id !== undefined && typeof e.response_id != `string`) {
          return null;
        } else {
          return {
            type: e.type,
            response_id: e.response_id,
            item: {
              call_id: t.call_id,
              name: t.name,
              arguments: t.arguments
            }
          };
        }
      }
    default:
      return null;
  }
}
function tt(e) {
  return e.type === `response.event` && et(e.event.payload)?.type === `response.output_item.done`;
}
function nt({
  app: e,
  isWorkerTool: t,
  sessionId: n,
  send: r,
  onError: i,
  onExecuted: a,
  onActivity: o
}) {
  let s = new Map();
  let c = new Map();
  let u = false;
  let d = Promise.resolve();
  let f = `idle`;
  function p() {
    let e = [...s.values()];
    let t = e.some(e => [...e.calls.values()].includes(`pending`)) ? `working` : e.some(e => !e.completed || e.continued) ? `thinking` : `idle`;
    if (t !== f) {
      f = t;
      o(t);
    }
  }
  function m(e, t) {
    if (u) {
      return;
    }
    let n = l();
    if (t) {
      c.set(n, t);
    }
    r({
      ...e,
      event_id: n
    });
  }
  function h(e, t) {
    if (t.completed && !t.continued && t.calls.size && ![...t.calls.values()].some(e => e === `pending`)) {
      t.continued = true;
      m({
        type: `response.create`
      }, e);
    }
  }
  function g(e) {
    s.get(e)?.controller.abort();
    s.delete(e);
    for (let [t, n] of c) {
      if (n === e) {
        c.delete(t);
      }
    }
  }
  return {
    get thinkingStatus() {
      return f;
    },
    observe(r) {
      if (u) {
        return;
      }
      if (r.type === `error`) {
        let e = r.error.clientEventId && c.get(r.error.clientEventId);
        if (e) {
          g(e);
        }
        p();
        return;
      }
      if (r.type !== `response.event`) {
        return;
      }
      let o = et(r.event.payload);
      if (!o) {
        return;
      }
      if (o.type === `response.created`) {
        for (let [e, t] of s) {
          if (t.continued || t.completed && !t.calls.size) {
            g(e);
          }
        }
        if (!s.has(o.response.id)) {
          s.set(o.response.id, {
            delegationId: r.delegationId,
            calls: new Map(),
            completed: false,
            continued: false,
            controller: new AbortController()
          });
        }
        p();
        return;
      }
      if (o.type === `response.failed` || o.type === `response.incomplete`) {
        g(o.response.id);
        p();
        return;
      }
      if (o.type === `response.completed`) {
        let e = s.get(o.response.id);
        if (e) {
          e.completed = true;
          h(o.response.id, e);
          p();
        }
        return;
      }
      if (o.type !== `response.output_item.done`) {
        return;
      }
      let l = [...s.entries()].filter(([, e]) => !e.completed && (!r.delegationId || e.delegationId === r.delegationId));
      let f = o.response_id ?? (l.length === 1 ? l[0]?.[0] : undefined);
      let _ = f ? s.get(f) : undefined;
      if (!f || !_ || _.completed || _.calls.has(o.item.call_id)) {
        return;
      }
      let {
        call_id: v,
        name: y,
        arguments: b
      } = o.item;
      if (t(y)) {
        return;
      }
      let x = e.tools.find(e => e.name === y);
      _.calls.set(v, `pending`);
      p();
      d = d.then(async () => {
        let t = _.controller.signal;
        if (u || t.aborted) {
          return;
        }
        e.onActivity?.(y);
        let r = performance.now();
        let i = false;
        let o = (e, t, n) => {
          if (!i) {
            i = true;
            a({
              name: x?.name ?? `unknown`,
              callId: v,
              successful: e,
              inputLength: b.length,
              outputLength: t,
              durationMs: performance.now() - r,
              failureReason: n
            });
          }
        };
        let s = () => o(false, 0, `cancelled`);
        t.addEventListener(`abort`, s, {
          once: true
        });
        let c;
        let l = false;
        try {
          if (!x) {
            throw Error(`This tool is not available in this session.`);
          }
          let e = await x.execute(JSON.parse(b), t, n);
          c = JSON.stringify(e ?? null);
          l = true;
        } catch (e) {
          c = JSON.stringify({
            error: e instanceof Error ? e.message : `The action failed.`
          });
        } finally {
          t.removeEventListener(`abort`, s);
          e.onActivity?.(null);
        }
        o(l, c.length, l ? undefined : `tool_execution_failed`);
        if (!u && !t.aborted) {
          m({
            type: `response.item.create`,
            item: {
              type: `function_call_output`,
              call_id: v,
              output: c
            }
          }, f);
          _.calls.set(v, `sent`);
          h(f, _);
          p();
        }
      }).catch(e => {
        if (!u) {
          i(e instanceof Error ? e : Error(`Voice tool delivery failed`));
        }
      });
    },
    dispose() {
      u = true;
      e.onActivity?.(null);
      for (let e of s.keys()) {
        g(e);
      }
      p();
    }
  };
}
var rt = c();
var it = new Set([`SERVER_EXECUTION_DISABLED`, `SIDEBAND_UNAVAILABLE`]);
function at(e) {
  if (typeof e != `object` || !e || !(`detail` in e)) {
    return;
  }
  let {
    detail: t
  } = e;
  if (typeof t == `object` && t && `error_code` in t) {
    if (typeof t.error_code == `string`) {
      return t.error_code;
    } else {
      return undefined;
    }
  }
}
async function ot(e) {
  let {
    data: t,
    error: n,
    response: r
  } = await rt.POST(`/rest/multimodal/openai/live/v1/session`, `openai-live-sdp-exchange`, {
    timeoutMs: v({
      productionMs: 20000,
      clientSideMs: 20000
    }),
    numRetries: 0,
    body: e,
    headers: {
      "content-type": `application/json`
    }
  });
  if (n || !t) {
    let e = Number(r.status);
    let t = at(n);
    if (t && it.has(t)) {
      throw new B(`VOICE_SESSION_CALL_UNAVAILABLE`, {
        message: `OpenAI Live server execution unavailable (${t})`
      });
    }
    switch (e) {
      case 401:
        throw new B(`VOICE_SESSION_AUTH_ERROR`, {
          message: `OpenAI Live session requires authentication`
        });
      case 403:
        throw new B(`VOICE_SESSION_FORBIDDEN`, {
          message: `OpenAI Live is not enabled for this account`
        });
      case 429:
        throw new B(`VOICE_SESSION_RATE_LIMITED`, {
          message: `OpenAI Live session rate limit reached`
        });
      default:
        throw new B(`VOICE_SESSION_SDP_EXCHANGE_FAILED`, {
          message: `OpenAI Live session creation failed (${r.status}${t ? ` ${t}` : ``})`
        });
    }
  }
  return t;
}
function st(e) {
  let t = null;
  let n = null;
  let r = false;
  return {
    createConnection(n, r) {
      if (t) {
        this.disconnect();
      }
      t = new RTCPeerConnection(r);
      t.onconnectionstatechange = () => {
        if (t) {
          e.onConnectionStateChange(t.connectionState);
        }
      };
      t.ontrack = t => {
        let [n] = t.streams;
        if (n && e.onTrack) {
          e.onTrack(n);
        }
      };
      n.getTracks().forEach(e => {
        t?.addTrack(e, n);
      });
    },
    createDataChannel(r) {
      if (!t) {
        throw new B(`VOICE_SESSION_DATA_CHANNEL_FAILED`, {
          message: `[realtime/core] Cannot create data channel: peer connection not initialized`
        });
      }
      if (n) {
        n.close();
      }
      n = t.createDataChannel(r);
      n.onmessage = t => {
        e.onMessage(t);
      };
      n.onopen = () => {
        e.onDataChannelOpen?.();
      };
      n.onclose = () => {
        e.onDataChannelClose?.();
      };
      return n;
    },
    getPeerConnection() {
      if (!t) {
        throw new B(`VOICE_SESSION_PEER_CONNECTION_NOT_INITIALIZED`, {
          message: `[realtime/core] Peer connection not initialized`
        });
      }
      return t;
    },
    sendMessage(e) {
      if (r) {
        m.warn(`[realtime/core] Session aborted, skipping message send`);
        return;
      }
      if (!n) {
        m.warn(`[realtime/core] Data channel not ready, cannot send message`);
        return;
      }
      if (n.readyState !== `open`) {
        m.warn(`[realtime/core] Data channel not open (state: ${n.readyState}), cannot send message`);
        return;
      }
      try {
        n.send(JSON.stringify(e));
      } catch (e) {
        throw new B(`VOICE_SESSION_DATA_CHANNEL_FAILED`, {
          message: `[realtime/core] Failed to send data channel message`,
          cause: e instanceof Error ? e : undefined
        });
      }
    },
    disconnect() {
      n?.close();
      n = null;
      t?.close();
      t = null;
      r = false;
    },
    isAborted() {
      return r;
    },
    abort() {
      r = true;
    }
  };
}
async function ct(e, t) {
  if (t.aborted) {
    throw new DOMException(`Session stopped`, `AbortError`);
  }
  if (e.iceGatheringState !== `complete`) {
    await new Promise((n, r) => {
      let i = window.setTimeout(() => s(Error(`ICE gathering timed out`)), 10000);
      let a = () => {
        if (e.iceGatheringState === `complete`) {
          s();
        }
      };
      let o = () => s(new DOMException(`Session stopped`, `AbortError`));
      let s = s => {
        window.clearTimeout(i);
        e.removeEventListener(`icegatheringstatechange`, a);
        t.removeEventListener(`abort`, o);
        if (s) {
          r(s);
        } else {
          n();
        }
      };
      e.addEventListener(`icegatheringstatechange`, a);
      t.addEventListener(`abort`, o, {
        once: true
      });
      a();
    });
  }
}
function lt(e) {
  let t = st(e);
  return {
    async connect(e, n, r, i) {
      t.createConnection(e);
      t.createDataChannel(`oai-events`);
      let a = t.getPeerConnection();
      await a.setLocalDescription(await a.createOffer());
      await ct(a, r);
      let o = a.localDescription?.sdp;
      if (!o) {
        throw Error(`Live SDP offer is missing`);
      }
      let s = await ot({
        ...n,
        sdp: o
      });
      if (!r.aborted) {
        i({
          upstreamSessionId: s.upstream_session_id,
          modelName: s.model_name,
          workerTools: new Set(s.worker_tools)
        });
        await a.setRemoteDescription({
          type: `answer`,
          sdp: s.sdp
        });
      }
    },
    send: e => t.sendMessage(e),
    requestClose() {
      t.sendMessage({
        type: `session.close`
      });
    },
    disconnect() {
      t.disconnect();
    }
  };
}
function ut(e, t) {
  if (e.length === 0) {
    return t;
  }
  let n = /[.!?]$/.test(e);
  let r = /^[a-zA-Z]/.test(t);
  if (n && r) {
    return `${e} ${t}`;
  } else {
    return e + t;
  }
}
var dt = {
  idle: [`connecting`],
  connecting: [`connected`, `disconnected`, `error`],
  connected: [`disconnecting`, `error`],
  disconnecting: [`disconnected`, `error`],
  disconnected: [`connecting`, `idle`],
  error: [`connecting`, `disconnected`, `idle`]
};
function ft({
  voiceEvents: e,
  initialConnectionState: t = `idle`
}) {
  let n = t;
  let r = false;
  let i = false;
  let a = ``;
  let o = false;
  let s = false;
  let c = `idle`;
  let l = [];
  let u = null;
  let d = null;
  let f = null;
  let p = null;
  let h = null;
  let g = false;
  let _ = null;
  let v = null;
  return {
    get connectionState() {
      return n;
    },
    canTransition(e) {
      return dt[n]?.includes(e) ?? false;
    },
    transition(t) {
      if (dt[n]?.includes(t)) {
        n = t;
        e.emit(`connection_state_changed`, t);
        return true;
      } else {
        m.error(`Invalid voice state transition attempted: ${n} → ${t}`);
        return false;
      }
    },
    get isMuted() {
      return r;
    },
    setMuted(t) {
      if (r !== t) {
        r = t;
        e.emit(`muted_changed`, t);
      }
    },
    get isAudioReady() {
      return i;
    },
    setAudioReady(t) {
      if (i !== t) {
        i = t;
        e.emit(`audio_ready_changed`, t);
      }
    },
    get transcript() {
      return a;
    },
    get isUserSpeaking() {
      return o;
    },
    get isVoiceAssistantSpeaking() {
      return s;
    },
    get thinkingStatus() {
      return c;
    },
    get webResults() {
      return [...l];
    },
    get error() {
      return u;
    },
    get openaiSessionId() {
      return d;
    },
    get modelName() {
      return f;
    },
    get agentBaseUrl() {
      return p;
    },
    get browserTaskSecretHeaders() {
      return h;
    },
    get shouldClearTranscriptOnNextDelta() {
      return g;
    },
    get lastInputAudioItemId() {
      return _;
    },
    get abortController() {
      return v;
    },
    startUserSpeech() {
      let t = o;
      let n = s;
      let r = c;
      let i = l.length > 0;
      o = true;
      s = false;
      c = `idle`;
      g = true;
      l = [];
      if (!t) {
        e.emit(`user_speaking_changed`, true);
      }
      if (n) {
        e.emit(`voice_assistant_speaking_changed`, false);
      }
      if (r !== `idle`) {
        e.emit(`thinking_status_changed`, `idle`);
      }
      if (i) {
        e.emit(`web_results_changed`, []);
      }
    },
    endUserSpeech() {
      if (o) {
        o = false;
        e.emit(`user_speaking_changed`, false);
      }
    },
    startVoiceAssistantSpeech() {
      if (!s) {
        s = true;
        e.emit(`voice_assistant_speaking_changed`, true);
      }
    },
    endVoiceAssistantSpeech() {
      if (s) {
        s = false;
        e.emit(`voice_assistant_speaking_changed`, false);
      }
    },
    receiveTranscriptDelta(t) {
      if (g) {
        a = t;
        g = false;
      } else {
        a = ut(a, t);
      }
      e.emit(`voice_assistant_transcript_changed`, a);
    },
    startThinking(t) {
      if (c === `idle`) {
        c = t;
        e.emit(`thinking_status_changed`, t);
      }
    },
    completeThinking(t) {
      let n = c;
      c = `idle`;
      l = [...t];
      if (n !== `idle`) {
        e.emit(`thinking_status_changed`, `idle`);
      }
      e.emit(`web_results_changed`, l);
    },
    createSession(e) {
      d = e;
    },
    setModelName(e) {
      f = e;
    },
    setAgentBaseUrl(e) {
      p = e;
    },
    setBrowserTaskSecretHeaders(e) {
      h = e;
    },
    setError(t) {
      u = t;
      if (t) {
        m.error(`[realtime] Voice session error`, t);
        e.emit(`error`, t);
      }
    },
    setLastInputAudioItemId(e) {
      _ = e;
    },
    setAbortController(e) {
      v = e;
    },
    reset() {
      let t = n;
      let m = r;
      let y = i;
      let b = a !== ``;
      let x = o;
      let S = s;
      let C = c;
      let w = l.length > 0;
      n = `idle`;
      r = false;
      i = false;
      a = ``;
      o = false;
      s = false;
      c = `idle`;
      l = [];
      u = null;
      d = null;
      f = null;
      p = null;
      h = null;
      g = false;
      _ = null;
      v = null;
      if (t !== `idle`) {
        e.emit(`connection_state_changed`, `idle`);
      }
      if (m) {
        e.emit(`muted_changed`, false);
      }
      if (y) {
        e.emit(`audio_ready_changed`, false);
      }
      if (b) {
        e.emit(`voice_assistant_transcript_changed`, ``);
      }
      if (x) {
        e.emit(`user_speaking_changed`, false);
      }
      if (S) {
        e.emit(`voice_assistant_speaking_changed`, false);
      }
      if (C !== `idle`) {
        e.emit(`thinking_status_changed`, `idle`);
      }
      if (w) {
        e.emit(`web_results_changed`, []);
      }
    }
  };
}
function pt() {
  return i();
}
var mt = 4096;
var ht = 50;
function gt(e) {
  try {
    let t = new AudioContext();
    let n = t.createAnalyser();
    n.fftSize = mt;
    let r = t.createMediaStreamSource(e);
    r.connect(n);
    if (t.state === `suspended`) {
      t.resume().catch(() => {
        m.warn(`[realtime/v2/core] Failed to resume audio context`);
      });
    }
    return {
      audioContext: t,
      analyser: n,
      source: r
    };
  } catch {
    return null;
  }
}
function K(e) {
  if (e) {
    e.source.disconnect();
    e.analyser.disconnect();
    if (e.audioContext.state !== `closed`) {
      e.audioContext.close();
    }
  }
}
function _t(e, t) {
  e.getByteFrequencyData(t);
  let n = 0;
  for (let e = 0; e < t.length; e++) {
    n += t[e] ?? 0;
  }
  return n / t.length / 255 * 100;
}
function vt({
  voiceEvents: e
}) {
  let t = ht;
  let n = 0;
  let r = 0;
  let i = null;
  let a = false;
  let o = null;
  let s = null;
  let c = new Uint8Array(mt / 2);
  function l() {
    n = o?.analyser ? _t(o.analyser, c) : 0;
    r = s?.analyser ? _t(s.analyser, c) : 0;
    let t = r > 0;
    if (t !== a) {
      e.emit(`voice_assistant_speaking_changed`, t);
      a = t;
    }
    let i = r > 0 ? r : n;
    e.emit(`audio_level_changed`, i, n, r);
  }
  return {
    get level() {
      if (r > 0) {
        return r;
      } else {
        return n;
      }
    },
    get userLevel() {
      return n;
    },
    get voiceAssistantLevel() {
      return r;
    },
    setUserStream(e) {
      K(o);
      o = gt(e);
    },
    setVoiceAssistantStream(e) {
      K(s);
      s = gt(e);
    },
    start() {
      if (i !== null) {
        m.error(`[realtime/v2/core] Audio analyzer already started`);
        return;
      }
      i = setInterval(l, t);
    },
    stop() {
      if (i !== null) {
        clearInterval(i);
        i = null;
      }
      K(o);
      K(s);
      o = null;
      s = null;
      n = 0;
      r = 0;
      a = false;
    }
  };
}
function yt(e, t) {
  let n = l();
  let r = pt();
  let i = ft({
    voiceEvents: r
  });
  let a = he();
  let o = vt({
    voiceEvents: r
  });
  let s = new Audio();
  s.autoplay = true;
  let c = false;
  let u = ye({
    voiceEvents: r,
    pplxSessionId: n,
    getUpstreamSessionId: () => d.getIdentity().sessionId,
    getModelName: () => d.getIdentity().modelName,
    language: e.language,
    source: e.source,
    platform: e.platform,
    reason: e.reason,
    saveEntries: t.execution.type !== `server`
  });
  let d = Qe({
    config: e,
    sessionId: n,
    state: i,
    entries: u,
    microphone: a,
    analyzer: o,
    audio: s,
    disconnect: () => {
      v?.dispose();
      p.disconnect();
    },
    sendClose: () => p.requestClose()
  });
  let f = {
    state: i,
    entries: u,
    getIdentity: d.getIdentity,
    setStartedIdentity: d.setStartedIdentity,
    maybeReady: d.maybeReady,
    isClosing: () => d.isClosing,
    onSessionClosed: d.onSessionClosed,
    fail: d.fail
  };
  let p = lt({
    onMessage(e) {
      if (d.isReleased) {
        return;
      }
      let t = Ae(e.data);
      if (!t) {
        m.warn(`[openai-live] Invalid data-channel event`);
        return;
      }
      v?.observe(t);
      let r = g && Me(t);
      if (r) {
        m.info(je, {
          sid: n,
          context_uuid: w(g),
          ...r
        });
      }
      if (h && tt(t)) {
        m.debug(`[openai-live] function_call delivered to client under server execution`, {
          sessionId: n,
          eventType: t.event.type
        });
      }
      Ee(t, f);
    },
    onConnectionStateChange: d.onConnectionStateChange,
    onTrack: d.onTrack,
    onDataChannelOpen: d.onDataChannelOpen,
    onDataChannelClose: d.onDataChannelClose
  });
  let h = t.execution.type === `server`;
  let g = t.execution.type === `server` ? t.execution : null;
  let _ = new Set();
  let v = t.appTools.tools.length > 0 ? nt({
    app: t.appTools,
    isWorkerTool: e => _.has(e),
    sessionId: n,
    send: p.send,
    onError: d.fail,
    onActivity: e => r.emit(`thinking_status_changed`, e),
    onExecuted: ({
      name: t,
      callId: r,
      successful: i,
      inputLength: a,
      outputLength: o,
      durationMs: s,
      failureReason: c
    }) => z({
      name: t,
      result: i ? {
        result: `success`
      } : {
        result: `failed`,
        errorReason: c ?? `tool_execution_failed`
      },
      track: e.track,
      entryMetadata: null,
      uuid: r,
      pplxSessionId: n,
      modelName: d.getIdentity().modelName,
      inputLength: a,
      outputLength: o,
      voiceReason: e.reason,
      cometSurface: e.cometSurface,
      provider: `openai_live`,
      voiceSessionId: d.getIdentity().sessionId || undefined,
      durationMs: s,
      failureReason: c
    })
  }) : undefined;
  let y = {
    disconnectReason: `server_closed`,
    get id() {
      return n;
    },
    get connectionState() {
      return i.connectionState;
    },
    get entries() {
      return u.entries;
    },
    get transcript() {
      return i.transcript;
    },
    get isMuted() {
      return i.isMuted;
    },
    get isAudioOutputMuted() {
      return s.muted;
    },
    get isVoiceLocked() {
      return c;
    },
    get isUserSpeaking() {
      return i.isUserSpeaking;
    },
    get isVoiceAssistantSpeaking() {
      return i.isVoiceAssistantSpeaking;
    },
    get thinkingStatus() {
      return v?.thinkingStatus ?? i.thinkingStatus;
    },
    get isAudioReady() {
      return i.isAudioReady;
    },
    get error() {
      return i.error;
    },
    get webResults() {
      return i.webResults;
    },
    get audioLevel() {
      return o.level;
    },
    start() {
      if (i.connectionState !== `idle`) {
        return;
      }
      d.beginConnection();
      let r = new AbortController();
      i.setAbortController(r);
      (async () => {
        try {
          let {
            stream: i,
            wasPreGranted: s
          } = await a.acquire({
            onTrackEnded: () => y.destroy(`device_removed`),
            onDeviceChange: () => y.destroy(`device_change`)
          });
          if (r.signal.aborted) {
            a.release();
            return;
          }
          d.setMicPreGranted(s);
          o.setUserStream(i);
          o.start();
          await p.connect(i, {
            source: e.source,
            timezone: e.timezone,
            response_language: e.language,
            pplx_session_id: n,
            ...Ie(t)
          }, r.signal, e => {
            _ = e.workerTools;
            d.setSessionCreated(e);
          });
          if (r.signal.aborted) {
            return;
          }
          d.maybeReady();
          d.armReadyTimeout();
        } catch (e) {
          if (!r.signal.aborted) {
            d.fail(e);
          }
        }
      })();
    },
    destroy(e = `unmount`) {
      v?.dispose();
      d.destroy(e);
    },
    mute() {
      a.setMuted(true);
      i.setMuted(true);
    },
    unmute() {
      a.setMuted(false);
      i.setMuted(false);
    },
    toggleMute() {
      if (i.isMuted) {
        y.unmute();
      } else {
        y.mute();
      }
    },
    muteAudioOutput() {
      s.muted = true;
      r.emit(`audio_output_muted_changed`, true);
    },
    unmuteAudioOutput() {
      s.muted = false;
      r.emit(`audio_output_muted_changed`, false);
    },
    lockVoice() {
      if (!c) {
        c = true;
        a.setSuppressed(true);
        r.emit(`voice_locked_changed`, true);
      }
    },
    unlockVoice() {
      if (c) {
        c = false;
        a.setSuppressed(false);
        r.emit(`voice_locked_changed`, false);
      }
    },
    submitVoice() {
      y.unlockVoice();
    },
    toggleVoiceLock() {
      if (c) {
        y.unlockVoice();
      } else {
        y.lockVoice();
      }
    },
    async syncPageContext() {},
    syncComputerContext() {},
    on(e, t) {
      return r.on(e, t);
    }
  };
  return y;
}
var bt = `computer task context updated`;
var xt = 5000;
var St = 2000;
var Ct = 120;
var wt = 3;
var Tt = `[COMPUTER_CONTEXT]`;
var Et = `Current View: thread`;
var Dt = `Current View: home`;
var Ot = `Current View: landing page — the user can create new tasks or ask questions here`;
var kt = `Background task list (user is focused on a thread):`;
var At = `Current Thread`;
var jt = `Blocking Question`;
var Mt = `Thread Content:`;
var Nt = `Needs answer`;
var Pt = `
---
`;
function Ft({
  computerVoiceActions: e,
  sendContextText: t,
  intl: n
}) {
  let r = ``;
  return {
    invalidate() {
      r = ``;
    },
    sync() {
      let i = Kt(e);
      if (i === r) {
        return;
      }
      r = i;
      let a = e.getCurrentView();
      if (a.type === `thread` && a.threadSlug) {
        It(t, Lt(e, St, `background`, n));
        It(t, Rt(e, {
          threadSlug: a.threadSlug,
          threadId: a.threadId
        }));
      } else {
        It(t, Lt(e, xt, a.type === `landing` ? `landing` : `home`, n));
      }
    }
  };
}
function It(e, t) {
  e(`**Alert**: ${bt}\n${t}`);
}
function Lt(e, t, n, r) {
  let i = [Tt, {
    home: Dt,
    landing: Ot,
    background: kt
  }[n]];
  zt(i, e);
  Ht(i, e.getTasks(), t, r);
  return i.join(`
`);
}
function Rt(e, t) {
  let n = [Tt, Et];
  Bt(n, e, t.threadId);
  zt(n, e);
  Vt(n, e, xt - n.join(`
`).length);
  return n.join(`
`);
}
function zt(e, t) {
  let n = t.openAssetInfo;
  if (n) {
    e.push(`Open Asset: "${n.name}" (${n.type}, uuid: ${n.uuid})`);
  }
}
function Bt(e, t, n) {
  let r = n ? t.getTask(n) : undefined;
  if (r) {
    e.push(`${At}: "${r.title}" (id: ${r.contextUuid}) — Status: ${r.status ?? `unknown`}`);
    if (r.blockingQuestion) {
      e.push(`${jt}: "${r.blockingQuestion}"`);
    }
  }
}
function Vt(e, t, n) {
  let r = t.getThreadContent();
  if (!r) {
    return;
  }
  let i = n - 15 - 2;
  if (i <= 0) {
    return;
  }
  let a = r.split(Pt);
  let o = [];
  let s = 0;
  for (let e = a.length - 1; e >= 0; e--) {
    let t = a[e];
    let n = t.length + (o.length > 0 ? 5 : 0);
    if (s + n > i) {
      break;
    }
    o.unshift(t);
    s += n;
  }
  if (o.length === 0) {
    let t = a[a.length - 1];
    if (!t) {
      return;
    }
    e.push(``, Mt, qt(t, i));
    return;
  }
  let c = a.length - o.length;
  let l = c > 0 ? `[${c} earlier entr${c === 1 ? `y` : `ies`} omitted]${Pt}` : ``;
  e.push(``, Mt, l + o.join(Pt));
}
function Ht(e, t, n, r) {
  if (t.length === 0) {
    return;
  }
  let i = `Most recent ${t.length} task${t.length === 1 ? `` : `s`} (preview only — use computer_get_thread_details for full content):`;
  let a = t.map(e => ({
    prefix: Ut(e, r),
    suffix: e.blockingQuestion ? ` — ${Nt}: "${e.blockingQuestion}"` : ``,
    rawSummary: e.statusSummary ?? e.preview ?? ``
  }));
  let o = Gt(e, i, a, n);
  e.push(``, i);
  for (let {
    prefix: t,
    suffix: n,
    rawSummary: r
  } of a) {
    let i = r && o > 0 ? ` — preview: "${qt(r, o)}"` : ``;
    e.push(`${t}${i}${n}`);
  }
}
function Ut(e, t) {
  let n = (e.status ?? `unknown`).toUpperCase();
  let r = e.unread ? `[UNREAD]` : `[READ]`;
  let i = e.lastUpdated ? ` (${re(e.lastUpdated, new Date(), t, `narrow`)})` : ``;
  return `- [${n}] ${r} "${e.title}" (id: ${e.contextUuid})${i}${Wt(e)}`;
}
function Wt(e) {
  if (e.assets.length === 0) {
    return ``;
  }
  let t = e.assets.length;
  let n = e.assets.slice(0, wt).map(e => `"${e.filename || e.assetType}" (${e.assetType}, uuid: ${e.uuid})`).join(`, `);
  let r = t > wt ? ` +${t - wt} more` : ``;
  return ` [${t === 1 ? `Asset` : `Assets`}: ${n}${r}]`;
}
function Gt(e, t, n, r) {
  let i = n.filter(e => e.rawSummary.length > 0).length;
  if (i === 0) {
    return 0;
  }
  let a = n.reduce((e, t) => e + t.prefix.length + t.suffix.length + (t.rawSummary ? 15 : 0) + 1, 0);
  let o = r - (e.join(`
`).length + t.length + a);
  if (o <= 0) {
    return 0;
  } else {
    return Math.min(Math.floor(o / i), Ct);
  }
}
function Kt(e) {
  let t = e.getCurrentView();
  let n = e.getTasks().map(e => `${e.contextUuid}:${e.status}:${e.unread ? `u` : `r`}:${e.blockingQuestion ?? ``}:${e.assets.length}`).join(`,`);
  let r = e.openAssetInfo?.uuid ?? ``;
  return `${t.type}:${t.threadSlug ?? ``}:${e.threadContentUpdatedAt}:${r}:${n}`;
}
function qt(e, t) {
  if (e.length > t) {
    return `${e.slice(0, t)}…`;
  } else {
    return e;
  }
}
var Jt = a;
function Yt(e) {
  if (e instanceof B) {
    return e;
  } else {
    return new B(`VOICE_SESSION_UNKNOWN_ERROR`, {
      message: e instanceof Error ? e.message : String(e),
      cause: e instanceof Error ? e : undefined
    });
  }
}
function Xt({
  voiceState: e,
  destroySession: t,
  track: n,
  source: r,
  platform: i,
  cometSurface: a
}) {
  return {
    onTrackEnded: () => {
      if (e.connectionState === `connected`) {
        e.setError(new B(`VOICE_SESSION_DEVICE_REMOVED`, {
          message: `Microphone disconnected or permission revoked`
        }));
        t(`device_removed`);
        n(Jt({
          name: `voice mode device changed`,
          data: {
            source: r,
            platform: i,
            reason: `all audio devices removed or permission revoked`,
            comet_surface: a
          }
        }));
      }
    },
    onDeviceChange: () => {
      if (e.connectionState === `connected`) {
        e.setError(new B(`VOICE_SESSION_DEVICE_CHANGED`, {
          message: `Audio device changed`
        }));
        t(`device_change`);
        n(Jt({
          name: `voice mode device changed`,
          data: {
            source: r,
            platform: i,
            reason: `audio device changed`,
            comet_surface: a
          }
        }));
      }
    }
  };
}
var Zt = `active page changed`;
var Qt = `viewport content updated`;
var $t = `preliminary video context synced`;
var en = `user selection updated`;
var tn = `page_content_chunk`;
var nn = `viewport_content_chunk`;
var rn = `video_context_chunk`;
var an = `selection_content_chunk`;
var on = [Zt, tn];
var sn = [Qt, nn];
var cn = [rn, $t];
var ln = [en, an];
function un() {
  let e = {
    page: [],
    viewport: [],
    enriched: [],
    selection: []
  };
  let t = null;
  function n(e) {
    for (let t of sn) {
      if (e.includes(t)) {
        return `viewport`;
      }
    }
    for (let t of ln) {
      if (e.includes(t)) {
        return `selection`;
      }
    }
    for (let t of on) {
      if (e.includes(t)) {
        return `page`;
      }
    }
    for (let t of cn) {
      if (e.includes(t)) {
        return `enriched`;
      }
    }
    if (t && e.includes(t)) {
      return `enriched`;
    } else {
      return null;
    }
  }
  return {
    onItemCreated(t, r) {
      let i = n(r);
      if (i) {
        e[i].push(t);
        m.debug(`[realtime/contextItemRegistry] Tracked item`, {
          slot: i,
          serverItemId: t
        });
      }
    },
    consumePageSlotIds() {
      let t = e.page;
      e.page = [];
      return t;
    },
    consumeViewportSlotIds() {
      let t = e.viewport;
      e.viewport = [];
      return t;
    },
    consumeEnrichedSlotIds() {
      let t = e.enriched;
      e.enriched = [];
      return t;
    },
    consumeSelectionSlotIds() {
      let t = e.selection;
      e.selection = [];
      return t;
    },
    setEnrichedContentType(e) {
      t = e;
    }
  };
}
function dn(e) {
  let t = un();
  function n(t) {
    for (let n of t) {
      try {
        e({
          type: `conversation.item.delete`,
          item_id: n
        });
      } catch {
        m.debug(`[realtime/contextManager] Delete failed for item`, n);
      }
    }
  }
  return {
    onItemCreated(e, n) {
      t.onItemCreated(e, n);
    },
    replacePageContext() {
      n(t.consumePageSlotIds());
    },
    replaceViewportContext() {
      n(t.consumeViewportSlotIds());
    },
    replaceEnrichedContext() {
      n(t.consumeEnrichedSlotIds());
    },
    replaceSelectionContext() {
      n(t.consumeSelectionSlotIds());
    },
    cleanupAfterResponse() {
      n(t.consumeViewportSlotIds());
    },
    setEnrichedContentType(e) {
      t.setEnrichedContentType(e);
    }
  };
}
var fn = `... `;
var pn = e => {
  if (e.sent) {
    return false;
  }
  let t = !!e.query && !!(e.query.trim().length > 0);
  let n = !!e.answer && !!(e.answer.trim().length > 0);
  return t && !n;
};
var mn = (e, t, n) => {
  let r = [];
  for (let i = t; i < n; i++) {
    let t = e[i];
    if (t && pn(t)) {
      r.push(i);
    }
  }
  return r;
};
var hn = e => e.join(fn);
var gn = (e, t) => {
  t.forEach(t => {
    t.forEach(t => e.add(t));
  });
};
var _n = (e, t) => {
  let n = e[t];
  if (!n) {
    return null;
  }
  let r = mn(e, 0, t);
  let i = mn(e, t + 1, e.length);
  if (r.length === 0 && i.length === 0) {
    return {
      adjustedIndex: t,
      mergedCount: 0
    };
  }
  let a = [];
  r.forEach(t => {
    let n = e[t]?.query.trim();
    if (n) {
      a.push(n);
    }
  });
  a.push(n.query.trim());
  i.forEach(t => {
    let n = e[t]?.query.trim();
    if (n) {
      a.push(n);
    }
  });
  n.query = hn(a);
  let o = [...r, ...i].map(t => e[t]?.tool_ids).filter(e => e !== undefined);
  gn(n.tool_ids, o);
  let s = [...r, ...i].sort((e, t) => t - e);
  s.forEach(t => {
    e.splice(t, 1);
  });
  let c = e.indexOf(n);
  return {
    adjustedIndex: c >= 0 ? c : t,
    mergedCount: s.length
  };
};
var vn = e => {
  let t = e.filter(pn);
  if (t.length === 0) {
    return null;
  }
  let n = hn(t.map(e => e.query.trim()).filter(Boolean));
  let r = t[t.length - 1];
  if (!r) {
    return null;
  }
  r.query = n;
  r.answer = ge;
  let i = t.slice(0, -1);
  gn(r.tool_ids, i.map(e => e.tool_ids));
  i.map(t => e.indexOf(t)).filter(e => e >= 0).sort((e, t) => t - e).forEach(t => {
    e.splice(t, 1);
  });
  let a = e.indexOf(r);
  if (a >= 0) {
    return {
      entryIndex: a,
      entry: r
    };
  } else {
    return null;
  }
};
var yn = class extends x {
  name = `RealtimeVoiceError`;
};
var bn = a;
function xn(e) {
  return {
    pplxSessionId: e.pplxSessionId,
    sessionId: e.openaiSessionId,
    inputAudioItemId: e.inputAudioItemId,
    outputAudioItemId: ``,
    query: ``,
    answer: ``,
    usage: null,
    tool_ids: new Set(),
    language: e.language,
    modelName: e.modelName,
    turnNumber: e.turnNumber,
    turnLatencyMs: null,
    hasResponseDone: false,
    pendingToolCalls: []
  };
}
function Sn(e) {
  let {
    voiceEvents: t
  } = e;
  let n = [];
  let r = e.track;
  let i = [];
  let a = 0;
  let o = async t => {
    try {
      let n = await ve({
        entry: {
          pplx_session_id: t.pplxSessionId,
          session_id: t.sessionId,
          source: e.source,
          query: t.query,
          answer: t.answer || `Answer skipped.`,
          timestamp: Date.now(),
          tool_ids: [...t.tool_ids],
          model_name: e.getModelName(),
          usage: t.usage ?? null,
          tool_call_usage: t.tool_call_usage ?? null,
          transcription_usage: t.transcription_usage ?? null,
          web_results: i,
          response_id: t.responseId ?? null
        },
        analyticsParams: {
          is_voice_to_voice: true,
          voice_to_voice_query_count: a,
          language: t.language,
          platform: e.platform,
          voice_reason: e.reason
        },
        reason: e.reason,
        requestId: e.requestId
      });
      i = [];
      return n;
    } catch (e) {
      let n = new yn(`VOICE_ENTRY_SEND_FAILED`, {
        cause: e,
        details: {
          sessionId: t.sessionId
        }
      });
      m.error(n);
      throw e;
    }
  };
  let s = async i => {
    let a = n[i];
    if (!a || a.sent) {
      return;
    }
    a.sent = true;
    let s = {
      ...a
    };
    try {
      let c = await o(s);
      if (c && a.pendingToolCalls && a.pendingToolCalls.length > 0) {
        let e = {
          entryUuid: c.entry_uuid,
          createdAt: c.created_at,
          userId: c.user_id
        };
        a.pendingToolCalls.forEach(t => {
          z({
            name: t.name,
            result: t.result === `failed` ? {
              result: `failed`,
              errorReason: t.errorReason
            } : {
              result: `successful`
            },
            track: t.track,
            entryMetadata: e,
            uuid: t.uuid,
            pplxSessionId: t.pplxSessionId,
            modelName: t.modelName,
            inputLength: t.inputLength,
            outputLength: t.outputLength,
            cometSurface: t.cometSurface,
            voiceReason: t.voiceReason
          });
        });
        a.pendingToolCalls = [];
      }
      n.splice(i, 1);
      t.emit(`entry_committed`, s);
      r(bn({
        name: `voice mode entry`,
        data: {
          pplx_session_id: s.pplxSessionId,
          turn_number: s.turnNumber,
          query: s.query,
          answer: s.answer,
          total_tokens: s.usage?.total_tokens ?? null,
          input_tokens: s.usage?.input_tokens ?? null,
          output_tokens: s.usage?.output_tokens ?? null,
          cached_tokens: s.usage?.input_token_details?.cached_tokens ?? null,
          tool_count: s.tool_ids.size,
          tools_used: [...s.tool_ids],
          turn_latency_ms: s.turnLatencyMs ?? null,
          comet_surface: e.cometSurface,
          voice_reason: e.reason
        }
      }));
      p(`ppl.${I}.entry_created`, {});
    } catch (e) {
      m.error(`[entryStore] Failed to create entry`, {
        query: s.query,
        answer: s.answer,
        sessionId: s.sessionId,
        error: e
      });
    }
  };
  return {
    createEntry(r) {
      a++;
      let i = xn({
        pplxSessionId: e.pplxSessionId,
        openaiSessionId: e.getOpenAISessionId(),
        language: e.language,
        modelName: e.getModelName(),
        inputAudioItemId: r,
        turnNumber: a
      });
      n.push(i);
      t.emit(`entry_created`, i);
    },
    getEntries() {
      return n;
    },
    appendVoiceAssistantTranscript(e) {
      let t = n[n.length - 1];
      if (t) {
        t.answer = (t.answer || ``) + e;
      }
    },
    markResponseDone() {
      let e = n[n.length - 1];
      if (e) {
        e.hasResponseDone = true;
      }
    },
    setUsage(e) {
      let t = n[n.length - 1];
      if (t) {
        t.usage = e;
      }
    },
    async checkSendEntry(e) {
      let t = n[e];
      if (!t || t.sent) {
        return;
      }
      let r = t.query && t.query.trim().length > 0;
      let i = t.answer && t.answer.trim().length > 0;
      let a = t.usage !== null && t.usage !== undefined;
      let o = t.hasResponseDone === true;
      if (!i || !r || !a && !o) {
        return;
      }
      let c = _n(n, e);
      if (!c) {
        return;
      }
      let {
        adjustedIndex: l
      } = c;
      if (!a) {
        m.warn(`[entryStore] Sending entry without usage despite response.done`, {
          sessionId: t.sessionId,
          inputAudioItemId: t.inputAudioItemId,
          hasResponseDone: o
        });
        p(`ppl.${I}.entry_sent_without_usage`, {});
      }
      await s(l);
    },
    async flushPreviousEntry() {
      let e = vn(n);
      if (e) {
        await s(e.entryIndex);
      }
    },
    setWebResults(e) {
      i = e;
    },
    reset() {
      n.length = 0;
      i = [];
      a = 0;
    }
  };
}
var Cn = 2400;
function wn(e) {
  let t = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  let n = ``;
  for (let e = 0; e < t.length; e++) {
    n += String.fromCharCode(t[e] ?? 0);
  }
  return btoa(n);
}
function Tn() {
  let e = null;
  let t = null;
  let n = null;
  let r = false;
  let i = [];
  let a = e => {
    if (!r) {
      return;
    }
    let t = e.data;
    if (t?.length > 0) {
      i.push(t);
    }
  };
  let o = () => {
    r = false;
    t &&= (t.port.onmessage = null, t.disconnect(), null);
    n &&= (n.disconnect(), null);
    if (e && e.state !== `closed`) {
      e.close().catch(() => {});
      e = null;
    }
    i = [];
  };
  return {
    start(s) {
      if (!r) {
        i = [];
        e = new AudioContext({
          latencyHint: `interactive`
        });
        e.resume().catch(() => {});
        e.audioWorklet.addModule(`/audio-worklet.js`).then(() => {
          if (e) {
            t = new AudioWorkletNode(e, `pcm-worklet-processor`);
            t.port.onmessage = a;
            n = e.createMediaStreamSource(s);
            n.connect(t);
            t.connect(e.destination);
            r = true;
          }
        }).catch(e => {
          m.warn(`[realtime/core] Pre-connect buffer failed to start:`, e);
          o();
        });
      }
    },
    stop() {
      r = false;
    },
    flush(e) {
      let t = performance.now();
      r = false;
      if (i.length === 0) {
        o();
        return;
      }
      let n = i.reduce((e, t) => e + t.length, 0);
      let a = new Int16Array(n);
      let s = 0;
      for (let e of i) {
        a.set(e, s);
        s += e.length;
      }
      let c = 0;
      for (let t = 0; t < a.length; t += Cn) {
        let n = a.subarray(t, Math.min(t + Cn, a.length));
        e({
          event_id: `preconnect-${c}`,
          type: `input_audio_buffer.append`,
          audio: wn(n)
        });
        c++;
      }
      f(`ppl.${I}.preconnect_buffer.flush_duration`, {
        startTime: t + performance.timeOrigin,
        duration: performance.now() - t
      });
      o();
    },
    destroy() {
      o();
    }
  };
}
function En(e, t) {
  let n = 0;
  let r = false;
  let i = null;
  let a = () => {
    e({
      type: `session.update`,
      session: {
        type: `realtime`,
        audio: {
          input: {
            turn_detection: null
          }
        }
      }
    });
  };
  let o = () => {
    e({
      type: `input_audio_buffer.clear`
    });
    e({
      type: `session.update`,
      session: {
        type: `realtime`,
        audio: {
          input: {
            turn_detection: {
              type: `server_vad`,
              threshold: oe,
              ...(t?.() && {
                create_response: false
              })
            }
          }
        }
      }
    });
  };
  let s = () => {
    if (r) {
      r = false;
      if (i) {
        clearTimeout(i);
      }
      o();
    }
  };
  return {
    onTranscriptDelta() {
      if (!r && n === 0) {
        r = true;
        a();
        i = setTimeout(s, se);
      }
      if (r) {
        n++;
        if (n >= 30) {
          s();
        }
      }
    },
    destroy() {
      s();
    }
  };
}
var Dn = new Set([`session.created`, `input_audio_buffer.speech_started`, `input_audio_buffer.speech_stopped`, `input_audio_buffer.committed`, `conversation.item.added`, `conversation.item.done`, `conversation.item.input_audio_transcription.completed`, `response.created`, `output_audio_buffer.started`, `response.output_audio_transcript.delta`, `response.output_audio.done`, `response.output_audio_transcript.done`, `response.done`]);
function On(e) {
  try {
    let t = JSON.parse(e.data);
    if (!t.type || typeof t.type != `string`) {
      m.warn(`[realtime/eventParser] Message missing type field:`, t);
      return null;
    } else if (Dn.has(t.type)) {
      return t;
    } else {
      return null;
    }
  } catch {
    m.warn(`[realtime/eventParser] Failed to parse message:`, e.data);
    return null;
  }
}
async function kn({
  body: e,
  reason: t,
  requestId: n
}) {
  let {
    data: r,
    error: i,
    response: a
  } = await N.POST(`/rest/realtime/search-youtube`, t, {
    timeoutMs: v({
      productionMs: 5000
    }),
    numRetries: 1,
    body: e,
    headers: {
      "content-type": `application/json`,
      ...(n ? {
        [s]: n
      } : {})
    }
  });
  if (i) {
    m.error(`Failed to search video`, i);
    throw new y(`API_CLIENTS_ERROR`, {
      message: `Failed to search video`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
}
async function An({
  body: e,
  reason: t,
  requestId: n
}) {
  let {
    data: r,
    error: i,
    response: a
  } = await N.POST(`/rest/realtime/query-video`, t, {
    timeoutMs: v({
      productionMs: 30000
    }),
    numRetries: 1,
    body: e,
    headers: {
      "content-type": `application/json`,
      ...(n ? {
        [s]: n
      } : {})
    }
  });
  if (i) {
    m.error(`Failed to query video`, i);
    throw new y(`API_CLIENTS_ERROR`, {
      message: `Failed to query video`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
}
async function jn({
  body: e,
  reason: t,
  requestId: n
}) {
  let {
    data: r,
    error: i,
    response: a
  } = await N.POST(`/rest/realtime/search-web`, t, {
    timeoutMs: v({
      productionMs: 5000
    }),
    numRetries: 1,
    body: e,
    headers: {
      "content-type": `application/json`,
      ...(n ? {
        [s]: n
      } : {})
    }
  });
  if (i) {
    m.error(`Failed to search web`, i);
    throw new y(`API_CLIENTS_ERROR`, {
      message: `Failed to search web`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
}
async function Mn({
  body: e,
  reason: t,
  requestId: n
}) {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await N.POST(`/rest/realtime/v2/session`, t, {
      timeoutMs: v({
        productionMs: 10000,
        clientSideMs: 10000
      }),
      numRetries: 2,
      body: e,
      headers: {
        "content-type": `application/json`,
        ...(n ? {
          [s]: n
        } : {})
      }
    });
    if (i || !r) {
      let e = i?.detail;
      return {
        success: false,
        status: a.status,
        error: {
          message: a.statusText || `Failed to create realtime session v2`,
          code: typeof e?.error_code == `string` ? e.error_code : undefined
        }
      };
    }
    return {
      success: true,
      status: a.status,
      data: r
    };
  } catch (e) {
    m.error(`Failed to create realtime session v2`, e);
    return {
      success: false,
      status: undefined,
      error: {
        message: `Failed to create realtime session v2: ${e}`
      }
    };
  }
}
async function Nn({
  body: e,
  reason: t,
  requestId: n
}) {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await N.POST(`/rest/realtime/v2/computer/session`, t, {
      timeoutMs: v({
        productionMs: 10000,
        clientSideMs: 10000
      }),
      numRetries: 2,
      body: e,
      headers: {
        "content-type": `application/json`,
        ...(n ? {
          [s]: n
        } : {})
      }
    });
    if (i || !r) {
      return {
        success: false,
        status: a.status,
        error: {
          message: a.statusText || `Failed to create realtime computer session`
        }
      };
    } else {
      return {
        success: true,
        status: a.status,
        data: r
      };
    }
  } catch (e) {
    m.error(`Failed to create realtime computer session`, e);
    return {
      success: false,
      status: undefined,
      error: {
        message: `Failed to create realtime computer session: ${e}`
      }
    };
  }
}
async function Pn({
  reason: e
}) {
  try {
    let {
      error: t,
      response: n
    } = await N.POST(`/rest/realtime/v2/check-control-browser-eligibility`, e, {
      timeoutMs: v({
        productionMs: 5000
      }),
      numRetries: 0
    });
    if (t) {
      if (n.status >= 500) {
        m.error(`[realtime] Server error checking control browser eligibility`, n.status);
      }
      return {
        allowed: false,
        status: n.status,
        error: n.statusText
      };
    } else {
      return {
        allowed: true,
        status: n.status,
        error: null
      };
    }
  } catch (e) {
    m.error(`[realtime] Failed to check control browser eligibility`, e);
    return {
      allowed: false,
      status: 0,
      error: `Unable to verify eligibility`
    };
  }
}
var Fn = {
  chunkSize: ue,
  maxChunks: 3
};
function In(e, t = {}) {
  let {
    chunkSize: n,
    maxChunks: r
  } = {
    ...Fn,
    ...t
  };
  let i = [];
  for (let t = 0; t < e.length; t += n) {
    i.push(e.substring(t, t + n));
  }
  let a = i.length > r;
  return {
    chunks: a ? i.slice(0, r) : i,
    isTruncated: a,
    originalLength: e.length
  };
}
async function Ln({
  chunks: e,
  batchId: t,
  sendMessage: n,
  alertType: r,
  contentType: i
}) {
  for (let a = 0; a < e.length; a++) {
    await Promise.resolve();
    n({
      type: `conversation.item.create`,
      item: {
        type: `message`,
        role: `system`,
        content: [{
          type: `input_text`,
          text: [`**Alert**: ${r} batch update`, `- batch_id: ${t}`, `- type: ${i}`, `- chunk: ${a + 1} of ${e.length}`, `- content: ${e[a]}`].join(`
`)
        }]
      }
    });
  }
}
async function Rn({
  content: e,
  config: t = {},
  sendMessage: n,
  alertType: r,
  contentType: i,
  context: a = {}
}) {
  let {
    chunks: o,
    isTruncated: s,
    originalLength: c
  } = In(e, t);
  let u = l();
  let d = Object.entries(a).map(([e, t]) => `- ${e}: ${t}`);
  n({
    type: `conversation.item.create`,
    item: {
      type: `message`,
      role: `system`,
      content: [{
        type: `input_text`,
        text: [`**Alert**: ${r}`, ...d, `- batch_id: ${u}`, `- chunk_count: ${o.length}`, s ? `- note: content has been truncated` : ``].filter(Boolean).join(`
`)
      }]
    }
  });
  await Ln({
    chunks: o,
    batchId: u,
    sendMessage: n,
    alertType: r,
    contentType: i
  });
  return {
    batchId: u,
    chunkCount: o.length,
    isTruncated: s,
    originalLength: c
  };
}
async function q({
  content: e,
  config: t = {},
  sendMessage: n,
  callId: r,
  toolName: i
}) {
  let {
    chunks: a,
    isTruncated: o,
    originalLength: s
  } = In(e, t);
  let c = l();
  n({
    type: `conversation.item.create`,
    item: {
      type: `function_call_output`,
      call_id: r,
      output: JSON.stringify({
        type: `chunked_response`,
        batch_id: c,
        total_chunks: a.length,
        truncated: o,
        message: `Results are being sent in ${a.length} chunks. Process all chunks before responding.`
      })
    }
  });
  await Ln({
    chunks: a,
    batchId: c,
    sendMessage: n,
    alertType: i,
    contentType: `${i}_chunk`
  });
  return {
    batchId: c,
    chunkCount: a.length,
    isTruncated: o,
    originalLength: s
  };
}
var zn = (e, t) => {
  e({
    type: `conversation.item.create`,
    item: {
      type: `message`,
      role: `system`,
      content: [{
        type: `input_text`,
        text: t
      }]
    }
  });
};
var J = ({
  sendData: e,
  call_id: t,
  output: n
}) => {
  e({
    type: `conversation.item.create`,
    item: {
      type: `function_call_output`,
      call_id: t,
      output: JSON.stringify(n)
    }
  });
};
var Y = ({
  sendData: e,
  name: t,
  call_id: n
}) => {
  J({
    sendData: e,
    call_id: n,
    output: {
      result: `${t} tool call failed and we could not recover.`
    }
  });
};
function Bn(e) {
  let t = e.map(e => [`*result*`, `- name: ${e.name}`, `- url: ${e.url}`, `- summary: ${e.snippet || ``}`].join(`
`)).join(`

`);
  if (t) {
    return `**search results**\n${t}`;
  } else {
    return `**search results**
No results found`;
  }
}
function Vn(e) {
  if (e?.url && e?.meta_data?.title) {
    return `**video result**\n- title: ${e.meta_data.title}\n- url: ${e.url}`;
  } else {
    return `**video result**
No video found`;
  }
}
function Hn(e) {
  if (!e?.url || !e?.title) {
    return `**query video result**
No video found`;
  }
  let t = [`**query video result**`, `- title: ${e.title}`, `- url: ${e.url}`];
  if (e.summary) {
    t.push(`- summary: ${e.summary}`);
  }
  return t.join(`
`);
}
var Un = 50;
var Wn = 100;
var Gn = 30;
var X = (e, t) => e.length > t ? `${e.slice(0, t)}...` : e;
var Kn = e => {
  let t = e.getStore().getState();
  if (t.voiceAssistantActiveTab.tabId > 0) {
    return t.voiceAssistantActiveTab;
  } else {
    return t.sidecarSourceTab;
  }
};
var qn = ({
  cometBrowser: e,
  payload: t,
  callId: n,
  agentBaseUrl: r,
  browserTaskSecretHeaders: i,
  sendData: a,
  taskRegistry: o
}) => {
  let s = l();
  let c = `voice-${n}`;
  let u = Kn(e);
  let d = X(t.task, Un);
  o?.register(s, c, t.task);
  let f = false;
  let p = e => {
    if (f || o?.get(s)?.status === `cancelled`) {
      return;
    }
    f = true;
    o?.complete(s, e.success, e.message ?? ``);
    let n = e.success ? `BROWSER_TASK_DONE` : `BROWSER_TASK_FAILED`;
    let r = e.success ? `succeeded. Browser Control Agent Message: ${e.message}` : `failed. ${e.message || `Unknown error`}`;
    zn(a, `${n}: Task ID: "${s}" - Task Description: "${t.task}" - ${r}`);
    a({
      type: `response.create`
    });
  };
  e.submitTask({
    action: `startAgentFromPerplexity`,
    type: `START_AGENT`,
    extra_headers: JSON.stringify({
      "X-Realtime": `true`,
      "X-Realtime-Session-Id": n,
      skip_sidecar: true,
      ...(i ? {
        secret_headers: i
      } : {})
    }),
    base_url: r,
    entryId: c,
    uuid: s,
    task: t.task,
    start_url: t.start_url ?? ``,
    use_current_page: t.use_current_page ?? true,
    tab_id: u.tabId > 0 ? u.tabId : 0,
    vision: true,
    attachments: [],
    clarification_status: `PENDING`,
    capture_screenshot: true,
    animate: true
  }, e => {
    let t = e.action.action?.toLowerCase() ?? ``;
    if (!t) {
      return;
    }
    o?.addAction(s, t, e.action.text);
    let n = e.action.text ?? ``;
    let r = n ? ` "${X(n, Un)}"` : ``;
    zn(a, `BROWSER_TASK_PROGRESS [${s}] "${d}": ${t}${r}`);
  }).then(p).catch(e => {
    m.error(`[realtime] Browser task error:`, e);
    p({
      success: false,
      message: e instanceof Error ? e.message : `Unknown error`
    });
  });
};
var Jn = async ({
  cometBrowser: e,
  call_id: t,
  args: n,
  sendData: r,
  agentBaseUrl: i,
  browserTaskSecretHeaders: a,
  taskRegistry: o
}) => {
  if (!e) {
    throw Error(`[realtime] cometBrowser undefined`);
  }
  if (!i) {
    throw Error(`[realtime] agentBaseUrl is required for browser task execution`);
  }
  qn({
    cometBrowser: e,
    payload: JSON.parse(n) ?? {},
    callId: t,
    agentBaseUrl: i,
    browserTaskSecretHeaders: a,
    sendData: r,
    taskRegistry: o
  });
  J({
    sendData: r,
    call_id: t,
    output: `Task in progress.`
  });
};
var Yn = e => {
  let t = X(e.description, Wn);
  let n = e.actions.slice(-3).map(e => e.action).join(`->`);
  let r = e.result ? ` | ${X(e.result, Gn)}` : ``;
  return `[${e.status.toUpperCase()}] ${e.taskId}: "${t}" | ${n || `no actions`}${r}`;
};
var Xn = e => e.length === 0 ? `No browser tasks` : e.map(Yn).join(`
`);
var Zn = ({
  taskId: e,
  taskRegistry: t,
  cometBrowser: n
}) => {
  let r = t?.getActive() ?? [];
  let i = [];
  if (e) {
    let n = t?.get(e);
    i = n ? [n] : r.length === 1 ? r : [];
  } else {
    i = r;
  }
  for (let e of i) {
    n?.cleanupTasks(e.entryId, `query_stopped`);
    t?.cancel(e.taskId);
  }
  if (i.length > 0) {
    return `Cancelled ${i.length} task(s)`;
  } else if (e) {
    return `Task not found`;
  } else {
    return `No active tasks to cancel`;
  }
};
var Qn = (e, t) => {
  let n = Object.values(R);
  return !!e && n.includes(t);
};
var $n = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => {
  let r = t.pages.map(e => ({
    url: e.url,
    id: e.browser_tab_id
  }));
  return e.GetContent({
    pages: r,
    key: n
  });
};
var er = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => e.closeTabs({
  tabIds: (t?.tab_ids ?? []).map(e => parseInt(e))
}, n, L);
var tr = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => {
  let r = t.tab_groups[0] ?? {};
  return e.groupTabs({
    tabIds: (r?.tab_ids ?? []).map(e => parseInt(e)),
    title: r?.title ?? ``,
    collapsed: r?.collapsed ?? false,
    color: r?.color ?? `blue`
  }, n, L);
};
var nr = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => e.openTab({
  tabId: t?.tab_id,
  url: t?.url ?? ``,
  key: n,
  request_id: L
});
var rr = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => {
  let r = t?.search_scope ?? [];
  let i = t?.time_filter?.start;
  let a = t?.time_filter?.end;
  let o = i ? j(new Date(i)) : undefined;
  let s = a ? j(new Date(a)) : undefined;
  return e.SearchBrowser({
    key: n,
    request_id: ``,
    queries: t?.queries ?? [],
    start_time: o,
    end_time: s,
    sources: r.reduce((e, t) => {
      switch (t) {
        case le.ActiveTabs:
          e.push(`OPEN_TABS`);
          break;
        case le.BrowsingHistory:
          e.push(`HISTORY`);
          e.push(`RECENTLY_CLOSED_TABS`);
      }
      return e;
    }, []),
    history_max_results: t?.max_results ?? 100,
    open_tabs_max_results: t?.max_results ?? 100,
    closed_tabs_max_results: t?.max_results ?? 100
  });
};
var ir = async ({
  cometBrowser: e,
  payload: t,
  step_uuid: n
}) => e.ungroupTabs({
  groupIds: (t.group_ids ?? []).map(e => parseInt(e)),
  tabIds: (t.tab_ids ?? []).map(e => parseInt(e))
}, n, L);
var ar = async ({
  cometBrowser: e,
  name: t,
  call_id: n,
  args: r,
  sendData: i
}) => {
  if (!e) {
    throw Error(`[realtime] cometBrowser undefined`);
  }
  let a = h();
  let o = {
    cometBrowser: e,
    payload: JSON.parse(r) ?? {},
    step_uuid: n
  };
  let s = null;
  switch (t) {
    case R.BrowserGetUrlContent:
      s = await $n(o);
      break;
    case R.CloseBrowserTabs:
      s = await er(o);
      break;
    case R.GroupOpenBrowserTabs:
      s = await tr(o);
      break;
    case R.OpenNewBrowserTab:
      s = await nr(o);
      break;
    case R.SearchBrowser:
      s = await rr(o);
      break;
    case R.UngroupOpenBrowserTabs:
      s = await ir(o);
      break;
    default:
      m.warn(`[realtime] No support for tool:`, t);
  }
  J({
    sendData: i,
    call_id: n,
    output: s
  });
  a.addTiming(`ppl.${I}.tool_call`, {
    toolName: t
  });
};
var or = async ({
  sessionId: e,
  source: t,
  args: n,
  reason: r,
  requestId: i
}) => {
  let a = JSON.parse(n);
  if (!a.query || typeof a.query != `string`) {
    throw Error(`Invalid search_video arguments: missing query field`);
  }
  return await kn({
    body: {
      session_id: e,
      query: a.query,
      source: t
    },
    reason: r,
    requestId: i
  });
};
var sr = async ({
  sessionId: e,
  source: t,
  args: n,
  reason: r,
  requestId: i
}) => {
  let a = JSON.parse(n);
  if (!a.video_url || typeof a.video_url != `string`) {
    throw Error(`Invalid query_video arguments: missing video_url field`);
  }
  if (!a.query || typeof a.query != `string`) {
    throw Error(`Invalid query_video arguments: missing query field`);
  }
  return await An({
    body: {
      session_id: e,
      video_url: a.video_url,
      query: a.query,
      source: t
    },
    reason: r,
    requestId: i
  });
};
var cr = async ({
  sessionId: e,
  source: t,
  args: n,
  reason: r,
  requestId: i
}) => {
  let a = JSON.parse(n);
  let o;
  if (a.queries && Array.isArray(a.queries)) {
    o = a.queries;
  } else if (a.query && typeof a.query == `string`) {
    o = [a.query];
  } else {
    throw Error(`Invalid search_web arguments: missing query or queries field`);
  }
  return await jn({
    body: {
      session_id: e,
      source: t,
      queries: o
    },
    reason: r,
    requestId: i
  });
};
var lr = ue * 3;
function ur(e) {
  if (e.length <= lr) {
    return e;
  }
  let t = Math.floor(lr * 0.2);
  let n = lr - t;
  let r = e.length - t - n;
  let i = e.slice(0, t);
  let a = e.slice(e.length - n);
  return `${i}\n\n[... ${r.toLocaleString()} chars of middle content omitted ...]\n\n${a}`;
}
function dr(e) {
  return e.ctx.createTask(e.parsedArgs.task_description, e.parsedArgs.navigate_to_task ?? false);
}
function fr(e) {
  return e.ctx.navigate(e.parsedArgs);
}
async function pr(e) {
  let {
    parsedArgs: t,
    ctx: n
  } = e;
  let r = t.thread_ids;
  if (r.length === 0) {
    return `No thread IDs provided.`;
  } else {
    return (await Promise.all(r.map(async e => {
      let t = n.getTask(e);
      return `${t ? `## ${t.title} (${(t.status ?? `unknown`).toUpperCase()})` : `## Thread ${e}`}\n${ur(await n.getThreadContentById(e))}`;
    }))).join(`

---

`);
  }
}
async function mr(e) {
  let {
    parsedArgs: t,
    ctx: n
  } = e;
  let r = t.thread_id ?? n.getCurrentView().threadId;
  if (!r) {
    return `No task to respond to. Navigate to a task first or provide a thread_id.`;
  }
  let i = (await n.getBlockedFollowups(r))[0];
  if (!i) {
    return n.sendFollowup(t.message, r);
  }
  try {
    let {
      backend_uuid: e
    } = await _r(r, i, t.message);
    if (e) {
      n.reconnectStream(e);
    }
    return `Answer submitted. The task is resuming.`;
  } catch (e) {
    if (e instanceof hr) {
      return e.message;
    } else {
      m.error(`[voice-computer-tools] Failed to unblock task:`, e);
      return `Failed to respond to task due to an error.`;
    }
  }
}
var hr = class extends Error {};
function gr(e) {
  let t = e.trim().replaceAll(`’`, `'`);
  if (/\b(deny|denied|reject|rejected|no|not|don't|cancel)\b/i.test(t)) {
    return `denied`;
  }
  if (/^(?:(?:yes|yep|yeah|ok|okay)[,.! ]+\s*)?(?:yes|yep|yeah|ok|okay|approve(?: it)?|approved|confirm(?: it)?|proceed|go ahead|send it|do it)(?:,? please)?[.!]?$/i.test(t)) {
    return `approved`;
  }
  throw new hr(`This action needs an explicit approval or denial.`);
}
async function _r(e, t, n, r) {
  r?.throwIfAborted();
  let {
    data: i,
    error: a,
    response: o
  } = await C.POST(`/rest/entry/handle-user-answers`, `voice-respond-unblock`, {
    body: {
      result: {
        endpoint: t.responseEndpoint ?? `handle_asi_answers`,
        answer_submission_uuid: t.uuid,
        context_uuid: e,
        confirm_action_result: t.isConfirmAction ? {
          result: gr(n),
          reason: null
        } : null,
        answers: t.isConfirmAction ? null : [{
          question: t.question,
          answer: n
        }],
        questions_payload: t.questionsPayload ?? null,
        supported_block_use_cases: S
      }
    },
    signal: r,
    numRetries: 0
  });
  if (a || !i || i.status !== `completed`) {
    throw new y(`API_CLIENTS_ERROR`, {
      message: `Answer delivery was not confirmed. Do not retry unless the user asks.`,
      status: o.status
    });
  }
  return i;
}
async function vr(e) {
  let t = e.parsedArgs.thread_id ?? e.ctx.getCurrentView().threadId;
  if (t) {
    if (await e.ctx.cancelTask(t)) {
      return `Task cancelled.`;
    } else {
      return `Failed to cancel task.`;
    }
  } else {
    return `No task to cancel. Navigate to a task first or provide a thread_id.`;
  }
}
var Z = `[realtime] Session aborted during tool execution, skipping response`;
async function yr(e, t, n) {
  if (t.abortSignal.aborted) {
    return;
  }
  let {
    onWebResults: r,
    onTerminate: i,
    onToolComplete: a
  } = n ?? {};
  let o = Date.now();
  try {
    switch (e.name) {
      case `search_web`:
        {
          let n = await cr({
            sessionId: t.sessionId,
            source: t.source,
            args: e.args,
            reason: t.reason,
            requestId: t.requestId
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          let i = (n?.web_results ?? []).slice(0, 5);
          r?.(i);
          let s = Bn(i);
          await q({
            content: s,
            sendMessage: t.sendMessage,
            callId: e.callId,
            toolName: `search_web`
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, s.length);
          break;
        }
      case `search_video`:
        {
          let n = await or({
            sessionId: t.sessionId,
            source: t.source,
            args: e.args,
            reason: t.reason,
            requestId: t.requestId
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          let r = Vn(n);
          await q({
            content: r,
            sendMessage: t.sendMessage,
            callId: e.callId,
            toolName: `search_video`
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, r.length);
          break;
        }
      case `query_video`:
        {
          let n = await sr({
            sessionId: t.sessionId,
            source: t.source,
            args: e.args,
            reason: t.reason,
            requestId: t.requestId
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          let r = Hn(n);
          await q({
            content: r,
            sendMessage: t.sendMessage,
            callId: e.callId,
            toolName: `query_video`
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, r.length);
          break;
        }
      case `terminate`:
        a?.(e.name, {
          result: `successful`
        }, o, e.args.length, 0);
        i?.();
        break;
      case `control_browser_task`:
        {
          if (!t.cometBrowser) {
            Y({
              sendData: t.sendMessage,
              name: e.name,
              call_id: e.callId
            });
            a?.(e.name, {
              result: `failed`,
              errorReason: `CometBrowser not available`
            }, o, e.args.length, 0);
            break;
          }
          let n = await Pn({
            reason: t.reason
          });
          if (!n.allowed) {
            let r;
            r = n.status === 429 ? `Browser agent rate limit exceeded. User may have exceeded their subscription limits.` : n.status === 403 ? `You are not eligible to use browser control. A subscription is required.` : `Something went wrong with browser control and could not be executed.`;
            J({
              sendData: t.sendMessage,
              call_id: e.callId,
              output: r
            });
            a?.(e.name, {
              result: `failed`,
              errorReason: r
            }, o, e.args.length, r.length);
            break;
          }
          await Jn({
            cometBrowser: t.cometBrowser,
            call_id: e.callId,
            args: e.args,
            sendData: t.sendMessage,
            agentBaseUrl: t.agentBaseUrl,
            browserTaskSecretHeaders: t.browserTaskSecretHeaders,
            taskRegistry: t.taskRegistry
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, 0);
          break;
        }
      case `control_browser_task_status`:
        J({
          sendData: t.sendMessage,
          call_id: e.callId,
          output: Xn(t.taskRegistry?.getAll() ?? [])
        });
        a?.(e.name, {
          result: `successful`
        }, o, e.args.length, 0);
        break;
      case `control_browser_task_cancel`:
        {
          let {
            task_id: n
          } = JSON.parse(e.args || `{}`);
          J({
            sendData: t.sendMessage,
            call_id: e.callId,
            output: Zn({
              taskId: n,
              taskRegistry: t.taskRegistry,
              cometBrowser: t.cometBrowser
            })
          });
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, 0);
          break;
        }
      case `computer_create_task`:
      case `computer_get_thread_details`:
      case `computer_navigate`:
      case `computer_respond`:
      case `computer_cancel_task`:
        {
          if (!t.computerVoiceActions) {
            Y({
              sendData: t.sendMessage,
              name: e.name,
              call_id: e.callId
            });
            a?.(e.name, {
              result: `failed`,
              errorReason: `ComputerVoiceActions not available`
            }, o, e.args.length, 0);
            break;
          }
          let n = t.computerVoiceActions;
          let r = JSON.parse(e.args || `{}`);
          let i;
          switch (e.name) {
            case `computer_create_task`:
              i = dr({
                parsedArgs: r,
                ctx: n
              });
              break;
            case `computer_get_thread_details`:
              i = await pr({
                parsedArgs: r,
                ctx: n
              });
              break;
            case `computer_navigate`:
              i = fr({
                parsedArgs: r,
                ctx: n
              });
              break;
            case `computer_respond`:
              i = await mr({
                parsedArgs: r,
                ctx: n
              });
              break;
            case `computer_cancel_task`:
              i = await vr({
                parsedArgs: r,
                ctx: n
              });
              break;
            default:
              i = `Unknown computer tool.`;
          }
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          if (e.name === `computer_get_thread_details` && i.length > 3000) {
            await q({
              content: i,
              sendMessage: t.sendMessage,
              callId: e.callId,
              toolName: e.name
            });
          } else {
            J({
              sendData: t.sendMessage,
              call_id: e.callId,
              output: i
            });
          }
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, i.length);
          break;
        }
      default:
        if (Qn(t.cometBrowser ?? null, e.name)) {
          await ar({
            cometBrowser: t.cometBrowser ?? null,
            name: e.name,
            call_id: e.callId,
            args: e.args,
            sendData: t.sendMessage
          });
          if (t.abortSignal.aborted) {
            m.debug(Z);
            return;
          }
          a?.(e.name, {
            result: `successful`
          }, o, e.args.length, 0);
        } else {
          m.warn(`[tool-executor] Unknown tool:`, e.name);
          Y({
            sendData: t.sendMessage,
            name: e.name,
            call_id: e.callId
          });
          a?.(e.name, {
            result: `failed`,
            errorReason: `Unknown tool`
          }, o, e.args.length, 0);
        }
    }
  } catch (n) {
    let r = n instanceof Error ? n.message : String(n);
    m.error(new yn(`TOOL_CALL_FAILED`, {
      details: {
        name: e.name,
        callId: e.callId,
        sessionId: t.sessionId
      },
      cause: n
    }));
    if (!t.abortSignal.aborted) {
      Y({
        sendData: t.sendMessage,
        name: e.name,
        call_id: e.callId
      });
    }
    a?.(e.name, {
      result: `failed`,
      errorReason: r
    }, o, e.args.length, 0);
  }
}
function br(e) {
  return e.type === `function_call`;
}
function xr(e) {
  return e.type !== `function_call`;
}
var Sr = -1;
function Cr(e) {
  let {
    voiceState: t,
    getEntryStore: n,
    sessionMetrics: r,
    onTranscriptDelta: i
  } = e;
  let a = null;
  let o = false;
  return async s => {
    let c = On(s);
    if (c) {
      try {
        switch (c.type) {
          case `session.created`:
            {
              let e = c.session?.id;
              if (e) {
                t.createSession(e);
              }
              break;
            }
          case `conversation.item.added`:
            {
              let t = c.item;
              if (!t?.id || t.role !== `system`) {
                break;
              }
              let n = t.content?.[0]?.text ?? ``;
              if (n) {
                e.contextManager?.onItemCreated(t.id, n);
              }
              break;
            }
          case `input_audio_buffer.speech_started`:
            t.startUserSpeech();
            break;
          case `input_audio_buffer.speech_stopped`:
            a = performance.now();
            o = false;
            break;
          case `input_audio_buffer.committed`:
            {
              t.endUserSpeech();
              let e = c.item_id ?? ``;
              t.setLastInputAudioItemId(e);
              n()?.createEntry(e);
              r?.recordUserTurn();
              break;
            }
          case `conversation.item.done`:
            {
              let e = c.previous_item_id;
              if (!e) {
                break;
              }
              let t = n()?.getEntries() ?? [];
              let r = t.findIndex(t => t.inputAudioItemId === e || t.outputAudioItemId === e);
              if (r >= 0 && t[r] !== undefined) {
                t[r].outputAudioItemId = c.item?.id || ``;
              }
              break;
            }
          case `conversation.item.input_audio_transcription.completed`:
            {
              let e = c.item_id;
              let t = c.transcript || ``;
              let r = n()?.getEntries() ?? [];
              let i = r.findIndex(t => t.inputAudioItemId === e);
              if (i >= 0 && r[i] !== undefined) {
                let e = r[i];
                e.transcription_usage = c.usage;
                e.query = t;
              } else {
                p(`ppl.${I}.transcript_assign_failed`, {});
              }
              break;
            }
          case `response.created`:
            if (a !== null) {
              o = true;
            }
            break;
          case `output_audio_buffer.started`:
            if (o && a !== null) {
              let e = performance.now() - a;
              a = null;
              o = false;
              let t = n()?.getEntries() ?? [];
              let i;
              for (let n = t.length - 1; n >= 0; n--) {
                let r = t[n];
                if (r && r.turnLatencyMs == null) {
                  r.turnLatencyMs = e;
                  i = r;
                  break;
                }
              }
              let s = i ? [...i.tool_ids] : [];
              let c = i?.modelName ?? null;
              r?.recordTurnLatency(e, {
                tools: s,
                modelName: c
              });
            }
            break;
          case `response.output_audio_transcript.delta`:
            {
              let e = c.delta || ``;
              t.receiveTranscriptDelta(e);
              i?.();
              break;
            }
          case `response.done`:
            {
              let t = c.response;
              if (!t?.output?.length) {
                break;
              }
              let i = t.output.filter(br).filter(e => e.status === `completed`);
              await wr(i, e);
              let a = t.output[0];
              if (a && xr(a) && i.length === 0) {
                r?.recordAssistantTurn();
              }
              if (t.usage) {
                r?.recordUsage(t.usage);
              }
              let o = a?.id;
              if (o) {
                let e = n();
                let r = e?.getEntries() ?? [];
                let s = r.findIndex(e => e.outputAudioItemId === o);
                let c = s >= 0 ? r[s] : undefined;
                if (c) {
                  let n = t.usage;
                  c.answer = xr(a) && a.content?.[0]?.transcript || ``;
                  if (i.length > 0) {
                    c.tool_call_usage = n ?? null;
                  } else {
                    c.usage = n ?? null;
                    if (t.id) {
                      c.responseId = t.id;
                    }
                  }
                  c.hasResponseDone = true;
                  if (!n) {
                    m.warn(`[message-handler] response.done event has no usage data`, {
                      contentId: o,
                      responseStatus: t.status,
                      statusDetails: t.status_details
                    });
                    p(`ppl.${I}.response_done_missing_usage`, {
                      status: t.status
                    });
                  }
                  await e?.checkSendEntry(s);
                } else {
                  m.warn(`[message-handler] response.done cannot find entry by outputAudioItemId`, {
                    contentId: o,
                    availableEntries: r.map(e => ({
                      inputAudioItemId: e.inputAudioItemId,
                      outputAudioItemId: e.outputAudioItemId
                    }))
                  });
                  p(`ppl.${I}.response_done_entry_not_found`, {});
                }
              }
              e.contextManager?.cleanupAfterResponse();
              break;
            }
        }
      } catch (e) {
        m.warn(`[message-handler] Error processing event:`, c.type, e);
      }
    }
  };
}
async function wr(e, t) {
  for (let n of e) {
    await Tr({
      callId: n.call_id,
      name: n.name,
      args: n.arguments
    }, n.id, t);
  }
  if (e.length > 0 && !t.voiceState.abortController?.signal.aborted) {
    t.getSendMessage()?.({
      type: `response.create`
    });
  }
}
async function Tr(e, t, n) {
  let {
    voiceState: r,
    getEntryStore: i,
    getSendMessage: a,
    destroySession: o,
    toolConfig: s,
    sessionMetrics: c
  } = n;
  switch (e.name) {
    case `search_web`:
    case `search_video`:
      r.startThinking(`quick_search`);
      break;
    case `query_video`:
      r.startThinking(`querying_video`);
      break;
    case `computer_create_task`:
    case `computer_navigate`:
    case `computer_get_thread_details`:
    case `computer_respond`:
    case `computer_cancel_task`:
      r.startThinking(`quick_search`);
  }
  let l = r.abortController?.signal ?? new AbortController().signal;
  let u = a();
  let d = i()?.getEntries() ?? [];
  let p = t ? d.find(e => e.outputAudioItemId === t) : undefined;
  let h = {
    sessionId: r.openaiSessionId ?? ``,
    pplxSessionId: s.pplxSessionId,
    sendMessage: e => u?.(e),
    abortSignal: l,
    cometBrowser: s.cometBrowser,
    source: s.source,
    reason: s.reason,
    requestId: s.requestId,
    modelName: r.modelName ?? ``,
    track: s.track,
    agentBaseUrl: r.agentBaseUrl ?? undefined,
    browserTaskSecretHeaders: r.browserTaskSecretHeaders ?? undefined,
    taskRegistry: s.taskRegistry,
    computerVoiceActions: s.computerVoiceActions
  };
  try {
    await yr(e, h, {
      onWebResults: e => {
        i()?.setWebResults(e);
        r.completeThinking(e);
      },
      onTerminate: () => {
        o(`llm_terminate`);
      },
      onToolComplete: (e, t, n, i, a) => {
        let o = fe(e);
        let l = Date.now() - n;
        let u = t.result === `successful`;
        let d = r.modelName ?? ``;
        f(`ppl.${I}.execute_tool`, {
          startTime: n,
          duration: l,
          success: u,
          toolName: o
        });
        c?.recordToolCall({
          name: o,
          inputLength: i,
          outputLength: a,
          durationMs: l,
          success: u
        });
        p?.tool_ids.add(e);
        if (p?.entryUuid && p?.createdAt) {
          z({
            name: e,
            result: t,
            track: s.track,
            entryMetadata: {
              entryUuid: p.entryUuid,
              createdAt: p.createdAt,
              userId: p.userId ?? Sr
            },
            uuid: s.pplxSessionId,
            pplxSessionId: s.pplxSessionId,
            modelName: d,
            inputLength: i,
            outputLength: a,
            cometSurface: s.cometSurface,
            voiceReason: s.reason
          });
          return;
        }
        if (p) {
          p.pendingToolCalls ||= [];
          p.pendingToolCalls.push({
            name: e,
            ...t,
            track: s.track,
            uuid: s.pplxSessionId,
            pplxSessionId: s.pplxSessionId,
            modelName: d,
            inputLength: i,
            outputLength: a,
            cometSurface: s.cometSurface,
            voiceReason: s.reason
          });
          return;
        }
        let m = s.getCurrentEntryMetadata?.();
        if (m) {
          z({
            name: e,
            result: t,
            track: s.track,
            entryMetadata: m,
            uuid: s.pplxSessionId,
            pplxSessionId: s.pplxSessionId,
            modelName: d,
            inputLength: i,
            outputLength: a,
            cometSurface: s.cometSurface,
            voiceReason: s.reason
          });
        }
      }
    });
    if (r.thinkingStatus !== `idle`) {
      r.completeThinking([]);
    }
  } catch (e) {
    m.error(`[message-handler] Tool execution error:`, e);
    r.completeThinking([]);
  }
}
var Er = `youtube.com`;
var Dr = `youtu.be`;
function Or(e) {
  try {
    let t = new URL(e);
    let n = t.hostname.toLowerCase();
    if (n === Dr) {
      let e = t.pathname.split(`/`).filter(Boolean)[0];
      if (e) {
        return `https://www.youtube.com/watch?v=${e}`;
      } else {
        return null;
      }
    }
    if (n !== Er && !n.endsWith(`.${Er}`) || t.pathname !== `/watch`) {
      return null;
    }
    let r = t.searchParams.get(`v`);
    if (r) {
      return `https://www.youtube.com/watch?v=${r}`;
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
function kr(e) {
  return Or(e) !== null;
}
var Ar = {
  id: `default`,
  pageChangeFilter: `ALL`
};
var jr = {
  id: `youtube_watch`,
  pageChangeFilter: `VIEWPORT`,
  enrichedContext: {
    contentType: rn,
    alertType: $t,
    getCanonicalUrl: Or
  }
};
function Mr(e) {
  if (kr(e)) {
    return jr;
  } else {
    return Ar;
  }
}
var Nr = 2000;
var Pr = 2000;
function Q(e) {
  try {
    let t = new URL(e);
    t.hash = ``;
    return t.toString();
  } catch {
    return null;
  }
}
function Fr(e, t) {
  let n = Q(e.url) ?? e.url;
  let r = Q(t) ?? t;
  let i = e.text.trim();
  return `${n}::${r}::${i.length}::${i.slice(0, Pr)}`;
}
function Ir(e, t) {
  let n = e?.text?.trim();
  if (!e || !n) {
    return false;
  }
  let r = e.url ? Q(e.url) : null;
  let i = Q(t);
  if (r && i) {
    return r === i;
  } else {
    return e.url === t;
  }
}
function Lr({
  cometBrowser: e,
  sendMessage: t,
  contextManager: n
}) {
  let r = null;
  return {
    async syncSelection(i) {
      if (!e) {
        return;
      }
      let a = e.getStore().getState().actions.getUserSelection?.();
      if (!Ir(a, i) || !a) {
        r &&= (n?.replaceSelectionContext(), null);
        return;
      }
      let o = Fr(a, i);
      if (o === r) {
        return;
      }
      n?.replaceSelectionContext();
      let s = a.text.trim();
      let c = s.length > Nr;
      await Rn({
        content: c ? s.slice(0, Nr) : s,
        sendMessage: t,
        alertType: en,
        contentType: an,
        context: {
          selection_url: a.url,
          ...(c && {
            "selection truncated": true
          })
        }
      });
      r = o;
    }
  };
}
var Rr = `chrome://newtab/`;
var zr = 5;
function Br({
  tabId: e,
  url: t,
  pageContent: n
}) {
  let r = t === Rr;
  return {
    agentContext: !n.trim() && !r ? {
      tabId: -1,
      url: ``
    } : {
      tabId: e,
      url: t
    }
  };
}
function Vr(e) {
  if (e < 1000) {
    return `0-1k`;
  } else if (e < 3000) {
    return `1k-3k`;
  } else if (e < 6000) {
    return `3k-6k`;
  } else if (e < 9000) {
    return `6k-9k`;
  } else if (e < 25000) {
    return `9k-25k`;
  } else if (e < 100000) {
    return `25k-100k`;
  } else {
    return `100k+`;
  }
}
function Hr({
  cometBrowser: e,
  requestId: t,
  sendMessage: n,
  sessionMetrics: r,
  sessionId: i,
  source: a,
  reason: o,
  contextManager: s
}) {
  let c = null;
  let l = null;
  let u = null;
  let d = null;
  let f = [];
  let g = Lr({
    cometBrowser: e,
    sendMessage: n,
    contextManager: s
  });
  function _() {
    let e = d ? [...f, d] : f;
    if (e.length === 0) {
      return ``;
    } else {
      return e.map(e => {
        try {
          let t = new URL(e.url).hostname;
          if (e.title) {
            return `${t} (${e.title})`;
          } else {
            return t;
          }
        } catch {
          return e.url;
        }
      }).join(` -> `);
    }
  }
  async function v({
    tabId: i,
    url: a,
    filter: o,
    isViewport: l
  }) {
    let u = h();
    let g = await e.GetContent({
      pages: [{
        url: a,
        id: i
      }],
      key: t,
      filter: o
    });
    let v = g.contents?.[0]?.markdown ?? ``;
    let y = g.contents?.[0]?.title ?? ``;
    let b = l && !v.trim();
    if (b) {
      m.warn(`[realtime/pageContextSync] Empty viewport content, falling back to ALL`, {
        url: a
      });
      p(`ppl.${I}.page_context.viewport_fallback`);
      let n = await e.GetContent({
        pages: [{
          url: a,
          id: i
        }],
        key: t,
        filter: `ALL`
      });
      v = n.contents?.[0]?.markdown ?? v;
      y = n.contents?.[0]?.title ?? y;
    }
    if (!l && v.length === c) {
      m.debug(`[realtime/pageContextSync] Skipping duplicate page content`);
      return;
    }
    if (!l) {
      c = v.length;
    }
    let {
      agentContext: x
    } = Br({
      tabId: i,
      url: a,
      pageContent: v
    });
    let S = !x.url;
    if (l) {
      s?.replaceViewportContext();
    } else {
      if (d && !S && f[f.length - 1]?.url !== d.url) {
        f.push(d);
        if (f.length > zr) {
          f.shift();
        }
      }
      if (!S) {
        d = {
          url: a,
          title: y
        };
      }
      s?.replacePageContext();
    }
    let C = l ? `` : _();
    let w = await Rn({
      content: v,
      sendMessage: n,
      alertType: l ? Qt : Zt,
      contentType: l ? nn : tn,
      context: {
        "active tab id": x.tabId,
        url: x.url,
        ...(l && {
          note: `This content represents what's currently visible in the user's viewport`
        }),
        ...(C && {
          "navigation history": C
        })
      }
    });
    u.addTiming(`ppl.${I}.page_context_sync.duration`, {
      content_length: Vr(v.length),
      truncated: w.isTruncated,
      viewport_fallback: b
    });
    r?.recordPageContextSync({
      charLength: v.length,
      truncated: w.isTruncated
    });
  }
  async function y(e) {
    let r = Mr(e).enrichedContext;
    s?.setEnrichedContentType(r?.contentType ?? null);
    if (!r) {
      if (l || u) {
        s?.replaceEnrichedContext();
        l = null;
        u = null;
      }
      return;
    }
    let c = r.getCanonicalUrl(e);
    if (!c || c === l || c === u) {
      return;
    }
    s?.replaceEnrichedContext();
    u = c;
    let d = h();
    try {
      let e = await An({
        body: {
          session_id: i,
          video_url: c,
          query: ``,
          source: a
        },
        reason: o,
        requestId: t
      });
      let s = e?.summary ?? ``;
      if (!s) {
        u = null;
        return;
      }
      await Rn({
        content: s,
        sendMessage: n,
        alertType: r.alertType,
        contentType: r.contentType,
        context: {
          video_url: c,
          ...(e?.title ? {
            video_title: e.title
          } : {})
        }
      });
      d.addTiming(`ppl.${I}.youtube_context_sync.duration`, {
        content_length: Vr(s.length)
      });
      l = c;
    } catch (e) {
      m.error(`[realtime] Failed to sync enriched context:`, e);
    } finally {
      if (u === c) {
        u = null;
      }
    }
  }
  return {
    async sync(n, r, {
      trigger: i
    }) {
      if (!e || !t) {
        return;
      }
      let a = Mr(r);
      let o = i === `viewport`;
      await v({
        tabId: n,
        url: r,
        filter: o ? `VIEWPORT` : a.pageChangeFilter,
        isViewport: o
      });
      await g.syncSelection(r);
      if (!o) {
        await y(r);
      }
    }
  };
}
async function Ur(e, t, n, r) {
  let i = await e.createOffer();
  r?.addTiming(`${I}.sdp_offer_created`);
  if (n?.aborted) {
    m.debug(`[sdp-exchange] [realtime] Session aborted before setLocalDescription, skipping`);
    return {
      success: false,
      reason: `aborted`
    };
  }
  await e.setLocalDescription(i);
  r?.addTiming(`${I}.local_description_set`);
  if (!i.sdp) {
    throw new B(`VOICE_SESSION_SDP_EXCHANGE_FAILED`, {
      message: `SDP offer is missing`
    });
  }
  let a = {
    sdp: i.sdp,
    source: t.source,
    voice: t.voice,
    timezone: t.timezone,
    turn_detection_threshold: t.turnDetectionThreshold,
    response_language: t.language,
    client_payload_cache_key: t.clientPayloadCacheKey,
    input_audio_noise_reduction: t.inputAudioNoiseReduction,
    pplx_session_id: t.pplxSessionId
  };
  let o = await (t.reason === `voice-computer` ? Nn : Mn)({
    body: a,
    reason: `realtime-sdp-exchange`
  });
  r?.addTiming(`${I}.backend_session_created`);
  if (n?.aborted) {
    m.debug(`[sdp-exchange] Aborted after backend call`);
    return {
      success: false,
      reason: `aborted`
    };
  }
  if (!o.success) {
    if (o.status === 429) {
      m.warn(`[sdp-exchange] Rate limit exceeded`);
      return {
        success: false,
        reason: `rate_limited`,
        statusCode: 429
      };
    }
    if (o.status === 401) {
      m.warn(`[sdp-exchange] Authentication failed`);
      return {
        success: false,
        reason: `auth_error`,
        statusCode: 401,
        code: `VOICE_SESSION_AUTH_ERROR`,
        message: `Authentication failed`
      };
    }
    if (o.status === 403) {
      m.warn(`[sdp-exchange] Access denied`);
      return {
        success: false,
        reason: `auth_error`,
        statusCode: 403,
        code: o.error.code === `VIEWER_TIER_RESTRICTED` ? `VOICE_SESSION_VIEWER_TIER_RESTRICTED` : `VOICE_SESSION_FORBIDDEN`,
        message: `Access denied`
      };
    }
    let e = o.error.message;
    m.error(`[sdp-exchange] Session creation failed:`, e);
    return {
      success: false,
      reason: `error`,
      statusCode: o.status,
      message: e
    };
  }
  let s = o.data.sdp;
  if (!s) {
    throw new B(`VOICE_SESSION_SDP_EXCHANGE_FAILED`, {
      message: `Backend response missing SDP answer`
    });
  }
  let c = {
    type: `answer`,
    sdp: s
  };
  if (n?.aborted) {
    m.debug(`[sdp-exchange] Aborted before setRemoteDescription`);
    return {
      success: false,
      reason: `aborted`
    };
  } else {
    await e.setRemoteDescription(c);
    r?.addTiming(`${I}.remote_description_set`);
    return {
      success: true,
      sdpAnswer: s,
      modelName: o.data.model_name,
      agentBaseUrl: o.data.agent_base_url ?? undefined,
      browserTaskSecretHeaders: o.data.browser_task_secret_headers ?? undefined
    };
  }
}
async function Wr(e, t, n, r) {
  let i = await Ur(e, t, n, r);
  if (i.success) {
    return {
      modelName: i.modelName,
      agentBaseUrl: i.agentBaseUrl,
      browserTaskSecretHeaders: i.browserTaskSecretHeaders
    };
  }
  switch (i.reason) {
    case `aborted`:
      return null;
    case `rate_limited`:
      throw new B(`VOICE_SESSION_RATE_LIMITED`, {
        message: `Rate limit exceeded`,
        details: {
          statusCode: i.statusCode
        }
      });
    case `auth_error`:
      throw new B(i.code, {
        message: i.message,
        details: {
          statusCode: i.statusCode
        }
      });
    case `error`:
      throw new B(`VOICE_SESSION_SDP_EXCHANGE_FAILED`, {
        message: i.message ?? `SDP exchange failed`,
        details: {
          statusCode: i.statusCode
        }
      });
  }
}
var Gr = a;
function Kr(e) {
  let {
    track: t,
    pplxSessionId: n,
    cometSurface: r,
    voiceReason: i
  } = e;
  let a = [];
  let o = [];
  let s = [];
  let c = [];
  let l = null;
  let u = 0;
  let d = 0;
  return {
    recordToolCall(e) {
      a.push(e);
      p(`ppl.${I}.tool.output_length`, {
        value: e.outputLength,
        tool_name: e.name
      });
    },
    recordUserTurn() {
      u++;
    },
    recordAssistantTurn() {
      d++;
    },
    recordTurnLatency(e, t) {
      if (!Number.isFinite(e) || e < 0) {
        return;
      }
      c.push(e);
      if (t.modelName) {
        l = t.modelName;
      }
      let n = t.tools[0] ?? `none`;
      let r = t.tools.length >= 2 ? `2+` : String(t.tools.length);
      f(`ppl.${I}.turn_latency`, {
        startTime: Date.now() - e,
        duration: e,
        voice_reason: i,
        primary_tool: n,
        tool_count: r,
        model_name: t.modelName ?? `unknown`
      });
    },
    recordPageContextSync(e) {
      o.push(e);
      p(`ppl.${I}.page_context.sync`, {
        char_length: e.charLength,
        truncated: e.truncated
      });
    },
    recordUsage(e) {
      s.push(e);
    },
    flush() {
      let e = 0;
      let f = 0;
      let m = 0;
      let h = 0;
      let g = 0;
      let _ = 0;
      let v = 0;
      let y = 0;
      let b = 0;
      let x = 0;
      for (let e of o) {
        x += e.charLength;
      }
      let S = 0;
      for (let e of a) {
        S += e.outputLength;
      }
      for (let t of s) {
        e += t.total_tokens;
        f += t.input_tokens ?? 0;
        m += t.output_tokens ?? 0;
        h += t.input_token_details?.cached_tokens ?? 0;
        g += t.input_token_details?.text_tokens ?? 0;
        _ += t.input_token_details?.audio_tokens ?? 0;
        v += t.output_token_details?.text_tokens ?? 0;
        y += t.output_token_details?.audio_tokens ?? 0;
        b = Math.max(b, t.input_tokens ?? 0);
      }
      p(`ppl.${I}.session.user_turns`, {
        value: u,
        voice_reason: i
      });
      p(`ppl.${I}.session.assistant_turns`, {
        value: d,
        voice_reason: i
      });
      p(`ppl.${I}.session.tool_call_count`, {
        value: a.length,
        voice_reason: i
      });
      p(`ppl.${I}.session.total_tool_output_length`, {
        value: S,
        voice_reason: i
      });
      if (s.length > 0) {
        p(`ppl.${I}.session.total_tokens_consumed`, {
          value: e
        });
        p(`ppl.${I}.session.input_tokens_consumed`, {
          value: f
        });
        p(`ppl.${I}.session.output_tokens_consumed`, {
          value: m
        });
        p(`ppl.${I}.session.peak_input_tokens`, {
          value: b
        });
        p(`ppl.${I}.session.cached_tokens`, {
          value: h
        });
        p(`ppl.${I}.session.input_audio_tokens`, {
          value: _
        });
        p(`ppl.${I}.session.output_audio_tokens`, {
          value: y
        });
      }
      p(`ppl.${I}.session.page_context_syncs`, {
        value: o.length
      });
      p(`ppl.${I}.session.total_page_context_chars`, {
        value: x
      });
      let C = null;
      if (c.length > 0) {
        C = c.reduce((e, t) => e + t, 0) / c.length;
        p(`ppl.${I}.session.turn_latency_avg_ms`, {
          value: C,
          voice_reason: i,
          model_name: l ?? `unknown`
        });
      }
      t(Gr({
        name: `voice session summary`,
        data: {
          pplx_session_id: n,
          user_turns: u,
          assistant_turns: d,
          response_done_count: s.length,
          tool_call_count: a.length,
          total_tool_output_length: S,
          page_context_syncs: o.length,
          total_page_context_chars: x,
          total_tokens_consumed: e,
          input_tokens_consumed: f,
          output_tokens_consumed: m,
          peak_input_tokens: b,
          cached_tokens: h,
          input_text_tokens: g,
          input_audio_tokens: _,
          output_text_tokens: v,
          output_audio_tokens: y,
          turn_latency_avg_ms: C,
          comet_surface: r,
          voice_reason: i
        }
      }));
    }
  };
}
var qr = `The user just tapped the extended speaking button. In 1-2 short sentences, let them know what this means: you'll stay quiet and listen to everything they say without jumping in, and when they're done they can tap done for your response. Do not start with filler words like "sure", "got it", "okay", "absolutely" — just explain naturally and warmly.`;
var Jr = `The user just pressed done and extended speaking mode is now off. You are back to normal conversation mode. Process everything they said during extended speaking and respond naturally.`;
function Yr(e, t) {
  e({
    type: `conversation.item.create`,
    item: {
      type: `message`,
      role: `system`,
      content: [{
        type: `input_text`,
        text: t
      }]
    }
  });
}
function Xr(e) {
  Yr(e, qr);
  e({
    type: `response.create`
  });
}
function Zr(e) {
  Yr(e, Jr);
}
function Qr(e, {
  createResponse: t
}) {
  e({
    type: `session.update`,
    session: {
      type: `realtime`,
      audio: {
        input: {
          turn_detection: {
            type: `server_vad`,
            threshold: oe,
            create_response: t
          }
        }
      }
    }
  });
}
function $r() {
  let e = new Map();
  return {
    register(t, n, r) {
      e.set(t, {
        taskId: t,
        entryId: n,
        description: r,
        status: `running`,
        actions: []
      });
    },
    addAction(t, n, r) {
      let i = e.get(t);
      if (i) {
        i.actions.push({
          action: n,
          value: r,
          timestamp: Date.now()
        });
      }
    },
    complete(t, n, r) {
      let i = e.get(t);
      if (i) {
        i.status = n ? `completed` : `failed`;
        i.result = r;
      }
    },
    cancel(t) {
      let n = e.get(t);
      if (n) {
        n.status = `cancelled`;
      }
    },
    get: t => e.get(t),
    getActive: () => [...e.values()].filter(e => e.status === `running`),
    getAll: () => [...e.values()],
    clear: () => e.clear()
  };
}
function ei() {
  let e = Promise.resolve();
  let t = null;
  return {
    enqueue(n) {
      e = e.then(n).catch(e => {
        let n = e instanceof Error ? e : Error(String(e));
        t?.(n);
      });
    },
    setErrorHandler(e) {
      t = e;
    },
    onIdle() {
      return e;
    },
    flush() {
      e = Promise.resolve();
    }
  };
}
function ti(e) {
  let t = e.toLowerCase();
  if (t.includes(`airpod`) || t.includes(`headphone`) || t.includes(`earbud`) || t.includes(`headset`)) {
    return `near_field`;
  } else if (t.includes(`built-in`) || t.includes(`internal`) || t.includes(`macbook`) || t.includes(`laptop`) || t.includes(`usb`) || t.includes(`conference`) || t.includes(`desk`) || t.includes(`array`) || t.includes(`camera`)) {
    return `far_field`;
  } else {
    return null;
  }
}
var ni = a;
function ri(e) {
  let t = l();
  let n = l();
  let r = pt();
  let i = ei();
  let a = he();
  let o = vt({
    voiceEvents: r
  });
  let s = ft({
    voiceEvents: r
  });
  let c = new Audio();
  let u = e.track;
  c.autoplay = true;
  let d = null;
  let g = null;
  let _ = null;
  let v = null;
  let y = null;
  let b = null;
  let x = null;
  let S = null;
  let C = null;
  let w = null;
  let T = false;
  let E = false;
  let D = e => {
    F.logMessage(`outgoing`, e);
    d?.sendMessage(e);
  };
  let O = dn(D);
  i.setErrorHandler(t => {
    F.logError(t);
    s.abortController?.abort();
    s.setAbortController(null);
    a.release();
    o.stop();
    c.srcObject = null;
    d?.disconnect();
    d = null;
    x?.destroy();
    x = null;
    G(u, {
      connection_status: `failed to connect`,
      reason: t instanceof Error ? t.message : String(t),
      error_code: t instanceof B ? t.code : undefined,
      comet_surface: e.cometSurface,
      voice_reason: e.reason
    });
    s.setError(Yt(t));
    s.transition(`error`);
  });
  let k = {
    get id() {
      return t;
    },
    get connectionState() {
      return s.connectionState;
    },
    get entries() {
      return g?.getEntries() ?? [];
    },
    get transcript() {
      return s.transcript;
    },
    get isMuted() {
      return s.isMuted;
    },
    get isAudioOutputMuted() {
      return c.muted;
    },
    get isVoiceLocked() {
      return T;
    },
    get isUserSpeaking() {
      return s.isUserSpeaking;
    },
    get isVoiceAssistantSpeaking() {
      return s.isVoiceAssistantSpeaking;
    },
    get thinkingStatus() {
      return s.thinkingStatus;
    },
    get isAudioReady() {
      return s.isAudioReady;
    },
    get error() {
      return s.error;
    },
    get webResults() {
      return s.webResults;
    },
    get audioLevel() {
      return o.level;
    },
    start() {
      let l = Date.now();
      let f = h();
      p(`ppl.${I}.voice.started`, {
        voice_reason: e.reason
      });
      u(ni({
        name: `start voice mode`,
        data: {
          comet_surface: e.cometSurface,
          voice_reason: e.reason
        }
      }));
      if (s.connectionState === `idle`) {
        s.transition(`connecting`);
        F.startSession({
          sessionId: t,
          requestId: n,
          config: {
            source: e.source,
            voice: e.voice,
            language: e.language,
            timezone: e.timezone
          },
          userEmail: e.userEmail
        });
        i.enqueue(async () => {
          f.addTiming(`${I}.queue_started`);
          s.setAbortController(new AbortController());
          let i = Xt({
            voiceState: s,
            destroySession: e => k.destroy(e),
            track: u,
            source: e.source,
            platform: e.platform,
            cometSurface: e.cometSurface
          });
          let p = false;
          let h = a.acquire(i).then(({
            stream: e,
            wasPreGranted: t
          }) => {
            p = t;
            f.addTiming(`${I}.microphone_ready`, {
              mic_pre_granted: t
            });
            return e;
          });
          let E = ee() && e.cometBrowser && e.cometState ? ne({
            clientPayloadCacheKey: n,
            cometBrowser: e.cometBrowser,
            maxChars: 50000,
            includeSidecar: true,
            attachedTabs: [],
            reason: e.reason,
            cometState: e.cometState
          }).then(t => {
            f.addTiming(`${I}.comet_payload_ready`);
            F.setCometPayload({
              clientPayloadCacheKey: n,
              maxChars: 50000,
              includeSidecar: true,
              reason: e.reason,
              cometStateKeys: e.cometState ? Object.keys(e.cometState) : []
            });
            return t;
          }) : Promise.resolve();
          let [A] = await Promise.all([h, E]);
          f.addTiming(`${I}.parallel_setup_ready`, {
            mic_pre_granted: p
          });
          let j = ti(A.getAudioTracks()[0]?.label ?? ``);
          o.setUserStream(A);
          o.start();
          x = Tn();
          x.start(A);
          s.setAudioReady(true);
          f.addTiming(`${I}.audio_ready_buffered`, {
            mic_pre_granted: p
          });
          g = Sn({
            voiceEvents: r,
            pplxSessionId: t,
            getOpenAISessionId: () => s.openaiSessionId ?? `uuid_${n}`,
            language: e.language,
            getModelName: () => s.modelName,
            source: e.source,
            platform: e.platform,
            reason: e.reason,
            track: u,
            requestId: n,
            cometSurface: e.cometSurface
          });
          y = Kr({
            track: u,
            pplxSessionId: t,
            cometSurface: e.cometSurface,
            voiceReason: e.reason
          });
          S = $r();
          let M = Cr({
            voiceState: s,
            getEntryStore: () => g,
            getSendMessage: () => D,
            destroySession: e => k.destroy(e),
            toolConfig: {
              cometBrowser: e.cometBrowser,
              source: e.source,
              reason: e.reason,
              requestId: n,
              track: u,
              pplxSessionId: t,
              cometSurface: e.cometSurface,
              taskRegistry: S ?? undefined,
              computerVoiceActions: e.computerVoiceActions
            },
            sessionMetrics: y,
            onTranscriptDelta: () => b?.onTranscriptDelta(),
            contextManager: O
          });
          if (s.abortController?.signal.aborted) {
            a.release();
            x?.destroy();
            x = null;
            return;
          }
          d = st({
            onMessage: async e => {
              try {
                let t = JSON.parse(e.data);
                F.logMessage(`incoming`, t);
              } catch {
                F.logMessage(`incoming`, {
                  raw: e.data
                });
              }
              return M(e);
            },
            onConnectionStateChange: e => {
              F.logWebRTCState(e);
              if (e === `connected`) {
                f.addTiming(`${I}.ice_connected`, {
                  mic_pre_granted: p
                });
              }
              if (e === `failed` || e === `disconnected`) {
                s.setAudioReady(false);
                if (s.canTransition(`error`)) {
                  s.setError(new B(`VOICE_SESSION_CONNECTION_FAILED`, {
                    message: `WebRTC connection ${e}`
                  }));
                  s.transition(`error`);
                }
              }
            },
            onTrack: e => {
              o.setVoiceAssistantStream(e);
              c.srcObject = e;
              c.play().catch(e => {
                m.warn(`[realtime] Audio autoplay blocked:`, e);
              });
            },
            onDataChannelOpen: () => {
              w = Date.now();
              f.addTiming(`${I}.data_channel_open`, {
                mic_pre_granted: p
              });
              F.log(`webrtc`, `data_channel_open`, {
                timeToOpen: Date.now() - l
              });
              b = En(D, () => T);
              x &&= (x.stop(), x.flush(e => d?.sendMessage(e)), null);
              if (s.canTransition(`connected`)) {
                s.transition(`connected`);
              }
              v?.sync();
              G(u, {
                connection_status: `connected`,
                model_name: s.modelName ?? `unknown`,
                language: e.language,
                voice: e.voice,
                active_noise_reduction: j ?? `none`,
                time_to_voice_ready_ms: Date.now() - l,
                mic_pre_granted: p,
                comet_surface: e.cometSurface,
                voice_reason: e.reason
              });
            },
            onDataChannelClose: () => {
              let t = w ? Date.now() - w : null;
              F.log(`webrtc`, `data_channel_close`, {
                sessionDuration: t
              });
              G(u, {
                connection_status: `closed`,
                voice_session_duration_ms: t,
                comet_surface: e.cometSurface,
                voice_reason: e.reason
              });
              w = null;
            }
          });
          d.createConnection(A);
          d.createDataChannel(`oai-events`);
          let N = d.getPeerConnection();
          _ = Hr({
            cometBrowser: e.cometBrowser,
            requestId: n,
            sendMessage: D,
            sessionMetrics: y,
            sessionId: t,
            source: e.source,
            reason: e.reason,
            contextManager: O
          });
          if (e.computerVoiceActions) {
            v = Ft({
              computerVoiceActions: e.computerVoiceActions,
              sendContextText: e => D({
                type: `conversation.item.create`,
                item: {
                  type: `message`,
                  role: `system`,
                  content: [{
                    type: `input_text`,
                    text: e
                  }]
                }
              }),
              intl: e.intl
            });
          }
          let P = await Wr(N, {
            source: e.source,
            reason: e.reason,
            voice: e.voice,
            timezone: e.timezone,
            turnDetectionThreshold: oe,
            language: e.language,
            clientPayloadCacheKey: n,
            inputAudioNoiseReduction: j,
            pplxSessionId: t
          }, s.abortController?.signal ?? new AbortController().signal, f);
          if (P === null) {
            o.stop();
            a.release();
            d.disconnect();
            d = null;
            x?.destroy();
            x = null;
            v = null;
            s.reset();
            return;
          }
          f.addTiming(`${I}.sdp_answered`, {
            mic_pre_granted: p
          });
          C = Date.now();
          f.addTiming(`${I}.started`, {
            mic_pre_granted: p
          });
          s.setModelName(P.modelName ?? null);
          s.setAgentBaseUrl(P.agentBaseUrl ?? null);
          s.setBrowserTaskSecretHeaders(P.browserTaskSecretHeaders ?? null);
          e.cometBrowser?.voiceAssistantNotifyConnected();
        });
      }
    },
    destroy(t = `unmount`) {
      if (!E) {
        E = true;
        i.enqueue(async () => {
          F.endSession(t);
          if (s.canTransition(`disconnecting`)) {
            s.transition(`disconnecting`);
          }
          s.setAudioReady(false);
          g &&= (await g.flushPreviousEntry(), g.reset(), null);
          v = null;
          s.abortController?.abort();
          s.setAbortController(null);
          d?.abort();
          o.stop();
          a.release();
          c.srcObject = null;
          d?.disconnect();
          d = null;
          b?.destroy();
          b = null;
          x?.destroy();
          x = null;
          S?.clear();
          S = null;
          if (s.canTransition(`disconnected`)) {
            s.transition(`disconnected`);
          } else {
            s.reset();
          }
          if (t !== `settings_change`) {
            e.cometBrowser?.voiceAssistantStop();
          }
          if (C) {
            let n = Date.now() - C;
            qe(u, t, e.cometSurface, e.reason);
            f(`ppl.${I}.voice.stopped`, {
              startTime: C,
              duration: n,
              voice_reason: e.reason
            });
            y?.flush();
          }
          y = null;
          C = null;
        });
      }
    },
    mute() {
      a.setMuted(true);
      s.setMuted(true);
    },
    unmute() {
      a.setMuted(false);
      s.setMuted(false);
    },
    toggleMute() {
      let e = !s.isMuted;
      a.setMuted(e);
      s.setMuted(e);
    },
    muteAudioOutput() {
      c.muted = true;
      r.emit(`audio_output_muted_changed`, true);
    },
    unmuteAudioOutput() {
      c.muted = false;
      r.emit(`audio_output_muted_changed`, false);
    },
    lockVoice() {
      if (!T) {
        T = true;
        Xr(D);
        Qr(D, {
          createResponse: false
        });
        r.emit(`voice_locked_changed`, true);
      }
    },
    unlockVoice() {
      if (T) {
        T = false;
        Zr(D);
        Qr(D, {
          createResponse: true
        });
        r.emit(`voice_locked_changed`, false);
      }
    },
    submitVoice() {
      k.unlockVoice();
      D({
        type: `response.create`
      });
    },
    toggleVoiceLock() {
      if (T) {
        k.unlockVoice();
      } else {
        k.lockVoice();
      }
    },
    async syncPageContext(e, t, n) {
      await _?.sync(e, t, n);
    },
    syncComputerContext() {
      v?.sync();
    },
    on(e, t) {
      return r.on(e, t);
    }
  };
  return k;
}
function ii(e) {
  let {
    provider: t
  } = e;
  switch (t.type) {
    case `openai`:
      return ri(e);
    case `openai_live`:
      return yt(e, t.live);
    case `native`:
      return t.createNativeSession(e);
    default:
      throw Error(`Unknown voice provider: ${JSON.stringify(t)}`);
  }
}
function ai() {
  return {
    connectionState: `idle`,
    isAudioReady: false,
    isUserSpeaking: false,
    isVoiceAssistantSpeaking: false,
    voiceAssistantTranscript: ``,
    currentEntry: null,
    thinkingStatus: `idle`,
    isMuted: false,
    isAudioOutputMuted: false,
    isVoiceLocked: false,
    audioLevel: 0,
    userAudioLevel: 0,
    voiceAssistantAudioLevel: 0,
    webResults: [],
    hasCreatedEntry: false,
    error: null
  };
}
function oi(e, t) {
  let n = -1;
  let r = e => {
    if (!(e.turnNumber < n)) {
      n = e.turnNumber;
      t({
        currentEntry: {
          ...e
        }
      });
    }
  };
  let i = [e.on(`entry_created`, r), e.on(`entry_updated`, (e, t) => r(t)), e.on(`connection_state_changed`, e => t({
    connectionState: e
  })), e.on(`audio_ready_changed`, e => t({
    isAudioReady: e
  })), e.on(`user_speaking_changed`, e => t({
    isUserSpeaking: e
  })), e.on(`voice_assistant_speaking_changed`, e => t({
    isVoiceAssistantSpeaking: e
  })), e.on(`voice_assistant_transcript_changed`, e => t({
    voiceAssistantTranscript: e
  })), e.on(`thinking_status_changed`, e => t({
    thinkingStatus: e
  })), e.on(`muted_changed`, e => t({
    isMuted: e
  })), e.on(`audio_output_muted_changed`, e => t({
    isAudioOutputMuted: e
  })), e.on(`voice_locked_changed`, e => t({
    isVoiceLocked: e
  })), e.on(`audio_level_changed`, (e, n = 0, r = 0) => {
    t({
      audioLevel: e,
      userAudioLevel: n,
      voiceAssistantAudioLevel: r
    });
  }), e.on(`web_results_changed`, e => t({
    webResults: e
  })), e.on(`entry_committed`, () => t({
    hasCreatedEntry: true
  })), e.on(`error`, e => t({
    error: e
  }))];
  return () => {
    i.forEach(e => e());
  };
}
function si(e) {
  let t = ai();
  let n = null;
  let r = null;
  let i = false;
  let a = new Set();
  let o = e => {
    t = {
      ...t,
      ...e
    };
    a.forEach(e => e());
  };
  let s = t => {
    if (n !== null) {
      return;
    }
    let a = e(t);
    n = a;
    r = oi(a, e => {
      if (n === a) {
        if (e.connectionState === `disconnected` && a.disconnectReason && !i) {
          c(a.disconnectReason, true);
        } else {
          o(e);
        }
      }
    });
    o({
      ...ai(),
      connectionState: a.connectionState
    });
    a.start();
  };
  let c = (e, a = false) => {
    if (n === null || i) {
      return;
    }
    let s = n;
    i = true;
    try {
      s.destroy(e);
    } finally {
      r?.();
      r = null;
      n = null;
      i = false;
      o({
        ...ai(),
        connectionState: a ? `disconnected` : `idle`,
        error: a ? t.error : null,
        hasCreatedEntry: t.hasCreatedEntry
      });
    }
  };
  return {
    getSnapshot: () => t,
    getSession: () => n,
    subscribe(e) {
      a.add(e);
      return () => {
        a.delete(e);
      };
    },
    start: s,
    end: c,
    restart(e) {
      if (n === null) {
        return;
      }
      let r = t.isMuted;
      c(`settings_change`);
      s(e);
      if (r) {
        n?.mute();
      }
    }
  };
}
function ci() {
  return li.useStore();
}
var li = _(`RealtimeVoiceCoreContext`, () => {
  let e = si(ii);
  let n = t(() => ({
    ...e.getSnapshot(),
    actions: {
      startSession: e.start,
      endSession: e.end,
      restartSession: e.restart,
      mute: () => e.getSession()?.mute(),
      unmute: () => e.getSession()?.unmute(),
      toggleMute: () => e.getSession()?.toggleMute(),
      muteAudioOutput: () => e.getSession()?.muteAudioOutput(),
      unmuteAudioOutput: () => e.getSession()?.unmuteAudioOutput(),
      lockVoice: () => e.getSession()?.lockVoice(),
      unlockVoice: () => e.getSession()?.unlockVoice(),
      submitVoice: () => e.getSession()?.submitVoice(),
      toggleVoiceLock: () => e.getSession()?.toggleVoiceLock(),
      syncPageContext: (t, n, r) => e.getSession()?.syncPageContext(t, n, r) ?? Promise.resolve(),
      syncComputerContext: () => e.getSession()?.syncComputerContext()
    }
  }));
  e.subscribe(() => n.setState(e.getSnapshot()));
  return n;
});
var ui = li.Provider;
function di() {
  return li.useSelector(r(({
    audioLevel: e,
    userAudioLevel: t,
    voiceAssistantAudioLevel: n,
    ...r
  }) => r));
}
var $ = e(n(), 1);
function fi() {
  let e = ci();
  let t = (0, $.useRef)(0);
  (0, $.useEffect)(() => e.subscribe((e, n) => {
    if (e.audioLevel !== n.audioLevel) {
      t.current = e.audioLevel;
    }
  }), [e]);
  return t;
}
var pi = [{
  value: `en`,
  text: `English (English)`
}, {
  value: `yue`,
  text: `Cantonese (粵語)`
}, {
  value: `ca`,
  text: `Catalan (Català)`
}, {
  value: `zh`,
  text: `Chinese (中文)`
}, {
  value: `hr`,
  text: `Croatian (Hrvatski)`
}, {
  value: `cs`,
  text: `Czech (Čeština)`
}, {
  value: `da`,
  text: `Danish (Dansk)`
}, {
  value: `nl`,
  text: `Dutch (Nederlands)`
}, {
  value: `fi`,
  text: `Finnish (Suomi)`
}, {
  value: `fr`,
  text: `French (Français)`
}, {
  value: `de`,
  text: `Standard German (Deutsch)`
}, {
  value: `he`,
  text: `Hebrew (עברית)`
}, {
  value: `hi`,
  text: `Hindi (हिंदी)`
}, {
  value: `hu`,
  text: `Hungarian (Magyar)`
}, {
  value: `id`,
  text: `Indonesian (Bahasa Indonesia)`
}, {
  value: `it`,
  text: `Italian (Italiano)`
}, {
  value: `ja`,
  text: `Japanese (日本語)`
}, {
  value: `jv`,
  text: `Javanese (Basa Jawa)`
}, {
  value: `ko`,
  text: `Korean (한국어)`
}, {
  value: `ms`,
  text: `Malay (Melayu)`
}, {
  value: `zh-CN`,
  text: `Simplified Chinese (简体中文)`
}, {
  value: `zh-TW`,
  text: `Traditional Chinese (繁體中文)`
}, {
  value: `no`,
  text: `Norwegian (Norsk)`
}, {
  value: `pl`,
  text: `Polish (Polski)`
}, {
  value: `pt`,
  text: `Portuguese (Português)`
}, {
  value: `ru`,
  text: `Russian (Русский)`
}, {
  value: `sr`,
  text: `Serbian (Srpski)`
}, {
  value: `es`,
  text: `Spanish (Español)`
}, {
  value: `sv`,
  text: `Swedish (Svenska)`
}, {
  value: `tl`,
  text: `Tagalog (Tagalog)`
}, {
  value: `ta`,
  text: `Tamil (தமிழ்)`
}, {
  value: `te`,
  text: `Telugu (తెలుగు)`
}, {
  value: `tr`,
  text: `Turkish (Türkçe)`
}, {
  value: `uk`,
  text: `Ukrainian (Українська)`
}, {
  value: `ur`,
  text: `Urdu (اردو)`
}, {
  value: `vi`,
  text: `Vietnamese (Tiếng Việt)`
}];
var mi = `pplx.v2v.selectedLanguage`;
var hi = `pplx.v2v.selectedVoice`;
var gi = pi.map(e => ({
  type: `default`,
  ...e,
  value: e.value
}));
var _i = [{
  type: `default`,
  value: `echo`,
  text: `Gravo`
}, {
  type: `default`,
  value: `cedar`,
  text: `Kyrin`
}, {
  type: `default`,
  value: `ballad`,
  text: `Mylva`
}, {
  type: `default`,
  value: `shimmer`,
  text: `Nuvix`
}, {
  type: `default`,
  value: `verse`,
  text: `Rylth`
}, {
  type: `default`,
  value: `sage`,
  text: `Solva`
}, {
  type: `default`,
  value: `coral`,
  text: `Syla`
}, {
  type: `default`,
  value: `ash`,
  text: `Torma`
}, {
  type: `default`,
  value: `alloy`,
  text: `Tylis`
}, {
  type: `default`,
  value: `marin`,
  text: `Velox`
}];
var vi = {
  type: `default`,
  value: `en`,
  text: `English`
};
var yi = {
  type: `default`,
  value: `cedar`,
  text: `Kyrin`
};
var bi = () => {
  let e = vi;
  let t = yi;
  try {
    let t = d.getItem(mi);
    if (t) {
      let n = JSON.parse(t);
      if (n.value) {
        e = n;
      }
    }
  } catch (e) {
    m.error(`Error loading local language settings:`, e);
  }
  try {
    let e = d.getItem(hi);
    if (e) {
      let n = JSON.parse(e);
      if (n.value) {
        t = n;
      }
    }
  } catch (e) {
    m.error(`Error loading local voice settings:`, e);
  }
  return {
    language: e,
    voice: t
  };
};
var xi = () => {
  let [e, t] = u(mi, vi);
  let [n, r] = u(hi, yi);
  let i = (0, $.useMemo)(() => ({
    language: e,
    voice: n
  }), [e, n]);
  let a = (0, $.useCallback)(n => {
    if (n.value !== e.value) {
      t(n);
    }
  }, [e.value, t]);
  let o = (0, $.useCallback)(e => {
    if (e.value !== n.value) {
      r(e);
    }
  }, [n.value, r]);
  return (0, $.useMemo)(() => ({
    currentSettings: i,
    setLanguage: a,
    setVoice: o
  }), [i, a, o]);
};
var Si = e => {
  new Audio(e).play().catch(() => {});
};
var Ci = ({
  state: e,
  isMuted: t,
  thinkingStatus: n,
  $t: r
}) => {
  if (t && n !== `thinking` && n !== `working`) {
    return r({
      defaultMessage: `Muted`,
      id: `6621ba14e4`
    });
  }
  switch (e) {
    case `connecting`:
    case `buffering`:
      return r({
        defaultMessage: `Waking up...`,
        id: `544be2de55`
      });
    case `idle`:
      return r({
        defaultMessage: `Say something...`,
        id: `c92c9720e1`
      });
    case `searching`:
      return r(n === `thinking` ? {
        defaultMessage: `Thinking…`,
        id: `2a39d1f7c4`
      } : n === `working` ? {
        defaultMessage: `Working on it…`,
        id: `9a53fa8f2c`
      } : n === `querying_video` ? {
        defaultMessage: `Scanning video`,
        id: `497da38917`
      } : {
        defaultMessage: `Searching for information`,
        id: `306a6bce7f`
      });
    case `speaking`:
      return r({
        defaultMessage: `Speaking response`,
        id: `fbb66456d3`
      });
    case `listening`:
      return r({
        defaultMessage: `Listening to you`,
        id: `5eb6c718ff`
      });
    case `working`:
      return r({
        defaultMessage: `Processing`,
        id: `154b55dcd9`
      });
    default:
      return r({
        defaultMessage: `Voice Mode active`,
        id: `6fb60038e0`
      });
  }
};
var wi = ({
  voiceState: e,
  isMuted: t
}) => {
  switch (e) {
    case `idle`:
      if (t) {
        return `idle`;
      } else {
        return `ready`;
      }
    case `searching`:
    case `speaking`:
    case `listening`:
    case `connecting`:
      return e;
    default:
      return `idle`;
  }
};
function Ti({
  isMuted: e,
  toggleMute: t,
  isAudioReady: n,
  thinkingStatus: r,
  cometSurface: i
}) {
  let {
    track: a
  } = o();
  let s = (0, $.useCallback)(() => {
    t();
    if (e) {
      Si(`/static/sounds/rt-ready.wav`);
      let e = `microphone unmuted`;
      a(T({
        name: `voice mode interface action`,
        data: {
          action: e,
          comet_surface: i
        }
      }));
      p(`ppl.${I}.interface_action`, {
        action: e
      });
    } else {
      Si(`/static/sounds/rt-pause.wav`);
      let e = `microphone muted`;
      a(T({
        name: `voice mode interface action`,
        data: {
          action: e,
          comet_surface: i
        }
      }));
      p(`ppl.${I}.interface_action`, {
        action: e
      });
    }
  }, [e, t, a, i]);
  (0, $.useEffect)(() => {
    if (n) {
      Si(`/static/sounds/rt-ready.wav`);
    }
  }, [n]);
  (0, $.useEffect)(() => {
    if (r === `quick_search` || r === `querying_video`) {
      Si(`/static/sounds/rt-search.wav`);
    }
  }, [r]);
  return {
    handleMuteClick: s
  };
}
function Ei({
  isAudioReady: e,
  connectionState: t,
  thinkingStatus: n,
  isUserSpeaking: r,
  isVoiceAssistantSpeaking: i,
  isMuted: a,
  $t: o
}) {
  let s = E();
  let c = te();
  let [l, u] = (0, $.useState)(false);
  let d = (0, $.useRef)(null);
  let [f, p] = (0, $.useState)(false);
  let m = (0, $.useRef)(null);
  let [h, g] = (0, $.useState)(`connecting`);
  let _ = (0, $.useRef)(null);
  let [v, y] = (0, $.useState)(false);
  let b = (0, $.useRef)(null);
  let x = (0, $.useMemo)(() => Ci({
    state: h,
    isMuted: a,
    thinkingStatus: n,
    $t: o
  }), [h, a, n, o]);
  let S = n !== `idle`;
  let C = (0, $.useMemo)(() => e ? v ? `buffering` : S ? `searching` : i ? `speaking` : r ? `listening` : `idle` : `connecting`, [e, v, S, r, i]);
  (0, $.useEffect)(() => {
    if (h === C) {
      _.current &&= (clearTimeout(_.current), null);
      return;
    }
    if (h === `listening` && C === `idle` || h === `idle` && C === `listening`) {
      if (_.current) {
        clearTimeout(_.current);
      }
      _.current = setTimeout(() => {
        g(C);
        _.current = null;
      }, 500);
    } else {
      _.current &&= (clearTimeout(_.current), null);
      g(C);
    }
  }, [h, C]);
  (0, $.useEffect)(() => {
    if (c) {
      s.sendVoiceStatusToMobile({
        status: wi({
          voiceState: h,
          isMuted: a
        })
      });
    }
  }, [h, a, c, s]);
  (0, $.useEffect)(() => {
    if (r && !i) {
      d.current &&= (clearTimeout(d.current), null);
      u(true);
    } else if (!r && !i) {
      d.current ||= setTimeout(() => {
        u(false);
      }, 500);
    } else if (i) {
      d.current &&= (clearTimeout(d.current), null);
      u(true);
    }
  }, [r, i]);
  let w = (0, $.useRef)(S);
  (0, $.useEffect)(() => {
    if (S) {
      m.current &&= (clearTimeout(m.current), null);
      p(true);
    } else if (w.current && !S) {
      m.current ||= setTimeout(() => {
        p(false);
        m.current = null;
      }, 2000);
    }
    w.current = S;
  }, [S]);
  let T = (0, $.useRef)(i);
  (0, $.useEffect)(() => {
    let e = i && !T.current;
    T.current = i;
    if (e && f) {
      m.current &&= (clearTimeout(m.current), null);
      p(false);
    }
  }, [i, f]);
  (0, $.useEffect)(() => {
    if (e && t === `connecting`) {
      b.current ||= setTimeout(() => {
        y(true);
      }, ce);
    } else {
      b.current &&= (clearTimeout(b.current), null);
      y(false);
    }
  }, [e, t]);
  let D = (0, $.useMemo)(() => h === `idle` && !a && !l && !f, [h, a, l, f]);
  let O = (0, $.useMemo)(() => h === `connecting` || h === `buffering` || h === `searching` || f ? `transparent` : h === `speaking` ? `var(--accent-fg-primary)` : h === `listening` ? `oklch(var(--max-color))` : `transparent`, [h, f]);
  (0, $.useEffect)(() => () => {
    if (d.current) {
      clearTimeout(d.current);
    }
    if (m.current) {
      clearTimeout(m.current);
    }
    if (_.current) {
      clearTimeout(_.current);
    }
    if (b.current) {
      clearTimeout(b.current);
    }
  }, []);
  return {
    state: h,
    voiceStateDescription: x,
    isWaiting: D,
    backgroundColor: O,
    didJustFinishSearching: f
  };
}
function Di({
  cometSurface: e,
  sourcesCount: t
}) {
  let {
    track: n
  } = o();
  let [r, i] = (0, $.useState)(false);
  let [a, s] = (0, $.useState)(false);
  let [c, l] = (0, $.useState)(false);
  let u = (0, $.useCallback)(t => {
    n(T({
      name: `voice mode interface action`,
      data: {
        action: t,
        comet_surface: e
      }
    }));
    p(`ppl.${I}.interface_action`, {
      action: t
    });
  }, [n, e]);
  let d = (0, $.useCallback)(() => {
    s(true);
  }, []);
  let f = (0, $.useCallback)(() => {
    let e = r;
    let t = c;
    s(false);
    l(false);
    i(false);
    if (e) {
      u(`sources closed`);
    }
    if (t) {
      u(`settings closed`);
    }
  }, [r, c, u]);
  (0, $.useEffect)(() => {
    if (r && t === 0) {
      i(false);
      if (!c) {
        s(false);
      }
    }
  }, [r, t, c]);
  (0, $.useEffect)(() => {
    if (r && t === 0) {
      i(false);
    }
  }, [r, t]);
  return {
    detailViewOpen: a,
    settingsOpen: c,
    viewingSources: r,
    settingsMenuWidth: 400,
    handleOpenDetailView: d,
    handleCloseDetailView: f,
    handleOpenSettings: (0, $.useCallback)(() => {
      l(true);
      s(true);
      u(`settings opened`);
    }, [u]),
    handleOpenSources: (0, $.useCallback)(() => {
      i(true);
      s(true);
      u(`sources opened`);
    }, [u])
  };
}
function Oi({
  reason: e,
  provider: t,
  computerVoiceActions: n,
  autoStart: r = true
}) {
  let i = k();
  let a = M();
  let {
    session: s
  } = g();
  let {
    track: c
  } = o();
  let l = E();
  let u = D();
  let d = Ke();
  let f = (0, $.useCallback)(() => {
    let r = bi();
    return {
      voice: r.voice.value,
      language: r.language.value,
      timezone: A,
      source: a,
      reason: e,
      platform: `web`,
      cometBrowser: l,
      cometState: u,
      track: c,
      userEmail: s?.user?.email,
      cometSurface: d,
      computerVoiceActions: n,
      intl: i,
      provider: t
    };
  }, [e, a, l, u, c, s?.user?.email, d, t, n, i]);
  let {
    actions: p,
    connectionState: m,
    ...h
  } = di();
  let _ = m === `connecting`;
  let v = (0, $.useMemo)(() => ({
    ...p,
    startSession: () => p.startSession(f()),
    restartSession: () => p.restartSession(f())
  }), [p, f]);
  (0, $.useEffect)(() => {
    if (r) {
      v.startSession();
    }
    return () => {
      v.endSession(`unmount`);
    };
  }, []);
  (0, $.useEffect)(() => {
    let e = e => {
      let t = e.detail?.key;
      if (t === `pplx.v2v.selectedLanguage` || t === `pplx.v2v.selectedVoice`) {
        v.restartSession();
      }
    };
    window.addEventListener(`storage-change`, e);
    return () => {
      window.removeEventListener(`storage-change`, e);
    };
  }, [v]);
  return {
    actions: v,
    connectionState: m,
    isLoading: _,
    ...h
  };
}
function ki({
  reason: e,
  provider: t,
  computerVoiceActions: n,
  autoStart: r
}) {
  let {
    currentSettings: i
  } = xi();
  let {
    $t: a
  } = k();
  let {
    currentEntry: o,
    isLoading: s,
    isAudioReady: c,
    connectionState: l,
    thinkingStatus: u,
    isUserSpeaking: d,
    isVoiceAssistantSpeaking: f,
    isMuted: p,
    voiceAssistantTranscript: m,
    webResults: h,
    error: g,
    hasCreatedEntry: _,
    actions: v
  } = Oi({
    reason: e,
    provider: t,
    computerVoiceActions: n,
    autoStart: r
  });
  let y = l === `connected`;
  let b = v.toggleMute;
  let x = Ke();
  let S = fi();
  let C = Ei({
    isAudioReady: c,
    connectionState: l,
    thinkingStatus: u,
    isUserSpeaking: d,
    isVoiceAssistantSpeaking: f,
    isMuted: p,
    $t: a
  });
  let w = Di({
    cometSurface: x,
    sourcesCount: h.length
  });
  let {
    handleMuteClick: T
  } = Ti({
    isMuted: p,
    toggleMute: b,
    isAudioReady: c,
    thinkingStatus: u,
    cometSurface: x
  });
  let E = (0, $.useMemo)(() => [...new Set(h.map(e => e.url).filter(e => !!e))], [h]);
  let D = m.length > 0;
  let O = i.voice.value;
  let A = i.language.value;
  return (0, $.useMemo)(() => ({
    currentEntry: o,
    isLoading: s,
    isAudioReady: c,
    connectionState: l,
    isConnected: y,
    thinkingStatus: u,
    isUserSpeaking: d,
    isVoiceAssistantSpeaking: f,
    isMuted: p,
    voiceAssistantTranscript: m,
    webResults: h,
    error: g,
    hasCreatedEntry: _,
    actions: v,
    voiceState: C,
    viewState: w,
    sourcesStrings: E,
    hasTranscriptStarted: D,
    voice: O,
    language: A,
    handleMuteClick: T,
    amplitudeRef: S,
    $t: a
  }), [o, s, c, l, y, u, d, f, p, m, h, g, _, v, C, w, E, D, O, A, T, S, a]);
}
function Ai({
  actions: e,
  isConnected: t,
  isUserSpeaking: n
}) {
  let r = E();
  let {
    registerActiveSession: i
  } = O().getState();
  (0, $.useEffect)(() => t ? i() : undefined, [t, i]);
  (0, $.useEffect)(() => {
    if (n !== undefined) {
      r?.voiceAssistantUserSpeakingVADChanged(n);
    }
  }, [n, r]);
  (0, $.useEffect)(() => {
    if (r) {
      return r.subscribeVoiceAssistantStarted(() => {
        if (!t) {
          e.startSession();
        }
      });
    }
  }, [r, t, e]);
  (0, $.useEffect)(() => {
    if (r) {
      return r.subscribeVoiceAssistantStopped(() => {
        e.endSession(`external_command`);
      });
    }
  }, [r, e]);
  (0, $.useEffect)(() => {
    if (r) {
      return r.subscribeVoiceAssistantMuteMicRequested(() => {
        e.mute();
      });
    }
  }, [r, e]);
  (0, $.useEffect)(() => {
    if (r) {
      return r.subscribeVoiceAssistantUnmuteMicRequested(() => {
        e.unmute();
      });
    }
  }, [r, e]);
}
export { _i as a, ci as c, Ke as d, Pe as f, gi as i, _r as l, Ne as m, ki as n, ui as o, Fe as p, xi as r, di as s, Ai as t, cr as u };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/RealtimeVoiceSideEffects__v2-WqZ7pjof.js.map