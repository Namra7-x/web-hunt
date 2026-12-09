const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["https://pplx-next-static-public.perplexity.ai/_spa/assets/Credentials__v2-D2sj9qbl.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/vendors__v2-Dbxk2xdh.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/rolldown-runtime__v2-C0FnF6B9.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/vite__v2-CYtfOYgs.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-shell__v2-Dw8Ngwt2.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/aether-core__v2-UFCM0Zh5.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-core__v2-Ch2mF6Ku.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-icons__v2-BXKW9GaC.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/base-ui__v2-DCEcr3ES.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-metadata__v2-e8JgV8AV.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-components__v2-BQLQAdih.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/i18n__v2-BwL4A5jb.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-query__v2-Bq5rXfmq.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-stream__v2-BkotDJ-J.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/lexical__v2-wsOK3NPf.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/experimentation__v2-BrBJUvtX.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/openfeature__v2-hI7kQswW.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScopedSourceSetupModal__v2-DHUJ2nz3.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-host-shared__v2-yg1g7zz9.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/layout-sidebar__v2-CTnZFSr4.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/artifact-actions__v2-BGRmLk-j.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-thread-hover-details__v2-DS0-cxrv.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/Textarea__v2-Co5Wo9gw.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/RadioGroup__v2-DTLV0-rR.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmationModal__v2-BhYfaZNz.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmDisconnectModal__v2-3s3XIafn.js"]) => i.map(i => d[i]);
import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { G as t, V as n, X as r, q as i } from "./vendors__v2-Dbxk2xdh.js";
import { bn as a, ft as o, ut as s } from "./aether-core__v2-UFCM0Zh5.js";
import { Ar as c, At as l, Hr as u, Kr as d, Kt as f, Ln as p, On as m, Or as h, _i as g, aa as _, cr as v, fn as y, lr as b, ma as x, mi as S, mr as C, na as w, pr as T, qt as E, ua as D, ur as O, vn as k, yn as A, zr as j } from "./platform-core__v2-Ch2mF6Ku.js";
import { Ni as ee, ai as te, cn as ne, lo as M, mn as re, ro as ie, un as ae, yn as oe } from "./spa-metadata__v2-e8JgV8AV.js";
import { t as se } from "./vite__v2-CYtfOYgs.js";
import { E as ce, k as le, v as ue } from "./platform-components__v2-BQLQAdih.js";
import { $ as de, L as fe, X as pe, Z as N } from "./i18n__v2-BwL4A5jb.js";
import { i as P } from "./pplx-icons__v2-BXKW9GaC.js";
import { M as me, m as he } from "./experimentation__v2-BrBJUvtX.js";
import { E as ge, M as F, O as _e, T as ve, a as ye, c as I, f as be, s as L, y as xe } from "./react-query__v2-Bq5rXfmq.js";
var R = e(r(), 1);
function Se(e = {}, t = {}) {
  let n = new URL(window.location.href);
  for (let [t, r] of Object.entries(e)) {
    if (r === undefined) {
      n.searchParams.delete(t);
    } else {
      n.searchParams.set(t, r);
    }
  }
  we(Object.fromEntries(n.searchParams), t.mode ?? `replace`);
}
function Ce(e) {
  we(e, `replace`);
}
function we(e, t) {
  let n = new URL(window.location.href);
  let r = (e ? new URLSearchParams(e) : new URLSearchParams()).toString();
  if (r !== n.searchParams.toString()) {
    let e = `${n.pathname}${r ? `?${r}` : ``}${n.hash}`;
    if (t === `push`) {
      window.history.pushState({}, ``, e);
      return;
    }
    window.history.replaceState({}, ``, e);
  }
}
var z;
(function (e) {
  e.DEFAULT = `turbo`;
  e.PPLX_PRO_UPGRADED = `pplx_pro_upgraded`;
  e.PRO = `pplx_pro`;
  e.SONAR = `experimental`;
  e.GPT_4o = `gpt4o`;
  e.GPT_4_1 = `gpt41`;
  e.GPT_5_1 = `gpt51`;
  e.GPT_5_2 = `gpt52`;
  e.GPT_5_4 = `gpt54`;
  e.GPT_5_5 = `gpt55`;
  e.GPT_5_4_MINI = `gpt54mini`;
  e.GPT_5_3_CODEX = `gpt53codex`;
  e.CLAUDE_2 = `claude2`;
  e.GEMINI_2_5_PRO = `gemini25pro`;
  e.GEMINI_3_1_PRO = `gemini31pro_high`;
  e.GEMINI_3_0_FLASH = `gemini30flash`;
  e.GEMINI_3_0_FLASH_HIGH = `gemini30flash_high`;
  e.GROK = `grok`;
  e.PPLX_REASONING = `pplx_reasoning`;
  e.CLAUDE_3_7_SONNET_THINKING = `claude37sonnetthinking`;
  e.O4_MINI = `o4mini`;
  e.GPT_5_1_THINKING = `gpt51_thinking`;
  e.GPT_5_2_THINKING = `gpt52_thinking`;
  e.GPT_5_4_THINKING = `gpt54_thinking`;
  e.GPT_5_5_THINKING = `gpt55_thinking`;
  e.CLAUDE_4_0_OPUS = `claude40opus`;
  e.CLAUDE_4_1_OPUS = `claude41opus`;
  e.CLAUDE_4_0_OPUS_THINKING = `claude40opusthinking`;
  e.CLAUDE_4_1_OPUS_THINKING = `claude41opusthinking`;
  e.CLAUDE_4_6_OPUS = `claude46opus`;
  e.CLAUDE_4_6_OPUS_THINKING = `claude46opusthinking`;
  e.CLAUDE_4_7_OPUS = `claude47opus`;
  e.CLAUDE_4_6_SONNET = `claude46sonnet`;
  e.CLAUDE_4_6_SONNET_THINKING = `claude46sonnetthinking`;
  e.CLAUDE_5_5_SONNET = `claude55sonnet`;
  e.CLAUDE_5_5_SONNET_THINKING = `claude55sonnetthinking`;
  e.CLAUDE_5_5_HAIKU = `claude55haiku`;
  e.CLAUDE_5_5_HAIKU_THINKING = `claude55haikuthinking`;
  e.CLAUDE_4_5_HAIKU = `claude45haiku`;
  e.KIMI_K2_5_THINKING = `kimik25thinking`;
  e.GROK_4 = `grok4`;
  e.GROK_4_NON_THINKING = `grok4nonthinking`;
  e.GROK_4_1_REASONING = `grok41reasoning`;
  e.GROK_4_1_NON_REASONING = `grok41nonreasoning`;
  e.NANO_BANANA_PRO = `nanobananapro`;
  e.NANO_BANANA_2 = `nanobanana2`;
  e.SEEDREAM_5 = `seedream5`;
  e.GPT_IMAGE_1_5 = `gptimage15`;
  e.GPT_IMAGE_2 = `gptimage2`;
  e.GPT_IMAGE_2_5_FLARE = `gptimage25flare`;
  e.GPT_IMAGE_2_5_SUNBURST = `gptimage25sunburst`;
  e.GPT_IMAGE_2_6_FLARE = `gptimage26flare`;
  e.GPT_IMAGE_2_6_SUNBURST = `gptimage26sunburst`;
  e.SORA_2 = `sora2`;
  e.SORA_2_PRO = `sora2pro`;
  e.VEO_3_1 = `veo31`;
  e.VEO_3_1_FAST = `veo31fast`;
  e.SEEDANCE_2_0 = `seedance20`;
  e.SEEDANCE_2_5 = `seedance25`;
  e.MINIMAX_H3 = `minimaxh3`;
  e.PPLX_SONAR_INTERNAL_TESTING = `pplx_sonar_internal_testing`;
  e.PPLX_SONAR_INTERNAL_TESTING_V2 = `pplx_sonar_internal_testing_v2`;
  e.ALPHA = `pplx_alpha`;
  e.STUDY = `pplx_study`;
  e.AGENTIC_RESEARCH = `pplx_agentic_research`;
  e.BROWSER_AGENT = `comet_browser_agent`;
  e.BROWSER_AGENT_SONNET = `comet_browser_agent_sonnet`;
  e.BROWSER_AGENT_OPUS = `comet_browser_agent_opus`;
  e.ASI = `pplx_asi`;
  e.ASI_SONNET = `pplx_asi_sonnet`;
  e.ASI_SONNET_THINKING = `pplx_asi_sonnet_thinking`;
  e.ASI_GPT54 = `pplx_asi_gpt54`;
  e.ASI_OPUS = `pplx_asi_opus`;
  e.ASI_OPUS_THINKING = `pplx_asi_opus_thinking`;
  e.ASI_OPUS_FAST = `pplx_asi_opus_fast`;
  e.ASI_GPT_55 = `pplx_asi_gpt_55`;
  e.ASI_GPT_56_SOL = `pplx_asi_gpt_56_sol`;
  e.ASI_GPT_56_SOL_FAST = `pplx_asi_gpt_56_sol_fast`;
  e.ASI_GPT_56_TERRA = `pplx_asi_gpt_56_terra`;
  e.ASI_GPT_56_LUNA = `pplx_asi_gpt_56_luna`;
  e.ASI_GPT_6_1_SOL = `pplx_asi_gpt_6_1_sol`;
  e.ASI_ASTRA = `pplx_asi_astra`;
  e.ASI_ASTRA_FAST = `pplx_asi_astra_fast`;
  e.ASI_GROK_45 = `pplx_asi_grok_45`;
  e.ASI_GROK_46 = `pplx_asi_grok_46`;
  e.ASI_DEEPSEEK_V4_PRO = `pplx_asi_deepseek_v4_pro`;
  e.ASI_DEEPSEEK_V4_FLASH = `pplx_asi_deepseek_v4_flash`;
  e.ASI_DEEPSEEK_V4_FLASH_DUAL_SPARK_CLUSTER = `pplx_asi_deepseek_v4_flash_dual_spark_cluster`;
  e.ASI_DEEPSEEK_V4_1_FLASH_SPARK_CLUSTER = `pplx_asi_deepseek_v4_1_flash_spark_cluster`;
  e.ASI_FABLE_5 = `pplx_asi_fable_5`;
  e.ASI_GEMINI_3_8_FLASH = `pplx_asi_gemini_3_8_flash`;
  e.ASI_BETA = `pplx_asi_beta`;
  e.ASI_KIMI = `pplx_asi_kimi`;
  e.ASI_KIMI_K3 = `pplx_asi_kimi_k3`;
  e.ASI_QWEN = `pplx_asi_qwen`;
  e.ASI_COMPUTER_1 = `pplx_asi_computer_1`;
  e.ASI_GLM = `pplx_asi_glm`;
  e.ASI_GLM_5_3 = `pplx_asi_glm_5_3`;
  e.ASI_GLM_5_3_FLASH_DUAL_SPARK_CLUSTER = `pplx_asi_glm_5_3_flash_dual_spark_cluster`;
  e.ASI_GLM_PT_0728 = `pplx_asi_glm_pt_0728`;
  e.ASI_OPENROUTER = `pplx_asi_openrouter`;
  e.CLAUDE_CODE = `claudecode`;
  e.CODEX = `codex`;
})(z ||= {});
var B;
(function (e) {
  e.GPT_4 = `gpt4`;
  e.CLAUDE_3_OPUS = `claude3opus`;
  e.CLAUDE_3_5_HAIKU = `claude35haiku`;
  e.GEMINI = `gemini`;
  e.LLAMA_X_LARGE = `llama_x_large`;
  e.MISTRAL = `mistral`;
  e.GROK2 = `grok2`;
  e.COPILOT = `copilot`;
  e.O3_MINI = `o3mini`;
  e.CLAUDE_OMBRE_EAP = `claude_ombre_eap`;
  e.CLAUDE_LACE_EAP = `claude_lace_eap`;
  e.R1 = `r1`;
  e.GAMMA = `pplx_gamma`;
  e.O3 = `o3`;
  e.GEMINI_2_FLASH = `gemini2flash`;
  e.GPT_5 = `gpt5`;
  e.GPT_5_THINKING = `gpt5_thinking`;
  e.GPT5_PRO = `gpt5_pro`;
  e.O3_PRO = `o3pro`;
  e.O3_PRO_RESEARCH = `o3pro_research`;
  e.O3_PRO_LABS = `o3pro_labs`;
  e.TESTING_MODEL_C = `testing_model_c`;
  e.O3_RESEARCH = `o3_research`;
  e.CLAUDE40SONNET_RESEARCH = `claude40sonnet_research`;
  e.CLAUDE40SONNETTHINKING_RESEARCH = `claude40sonnetthinking_research`;
  e.CLAUDE40OPUS_RESEARCH = `claude40opus_research`;
  e.CLAUDE40OPUSTHINKING_RESEARCH = `claude40opusthinking_research`;
  e.O3_LABS = `o3_labs`;
  e.CLAUDE40SONNETTHINKING_LABS = `claude40sonnetthinking_labs`;
  e.CLAUDE40OPUSTHINKING_LABS = `claude40opusthinking_labs`;
  e.KIMI_K2_THINKING = `kimik2thinking`;
  e.CLAUDE_4_5_SONNET = `claude45sonnet`;
  e.CLAUDE_4_5_SONNET_THINKING = `claude45sonnetthinking`;
  e.CLAUDE_4_5_OPUS = `claude45opus`;
  e.CLAUDE_4_5_OPUS_THINKING = `claude45opusthinking`;
  e.GEMINI_3_0_PRO = `gemini30pro`;
  e.BETA = `pplx_beta`;
})(B ||= {});
var V;
(function (e) {
  e.SEARCH = `search`;
  e.RESEARCH = `research`;
  e.AGENTIC_RESEARCH = `agentic_research`;
  e.STUDY = `study`;
  e.BROWSER_AGENT = `browser_agent`;
  e.ASI = `asi`;
})(V ||= {});
function Te(e) {
  return Object.values(V).includes(e);
}
var Ee = [V.SEARCH, V.BROWSER_AGENT, V.ASI];
function De(e) {
  return Ee.includes(e);
}
function Oe(e) {
  switch (e) {
    case `SEARCH`:
      return V.SEARCH;
    case `RESEARCH`:
    case `STUDIO`:
      return V.RESEARCH;
    case `STUDY`:
      return V.STUDY;
    case `AGENTIC_RESEARCH`:
      return V.AGENTIC_RESEARCH;
    case `BROWSER_AGENT`:
      return V.BROWSER_AGENT;
    case `ASI`:
      return V.ASI;
    case `SEARCH_MODE_UNSPECIFIED`:
    case undefined:
      return V.SEARCH;
    default:
      c.error(`Unknown PerplexityMessage search mode: ${e}`);
      return V.SEARCH;
  }
}
var ke = [z.DEFAULT, z.PRO];
var Ae = e => ke.includes(e);
var je;
(function (e) {
  e.PRO = `pro`;
  e.MAX = `max`;
})(je ||= {});
var Me = {
  [z.DEFAULT]: V.SEARCH,
  [z.PPLX_PRO_UPGRADED]: V.SEARCH,
  [z.PRO]: V.SEARCH,
  [z.SONAR]: V.SEARCH,
  [z.CLAUDE_2]: V.SEARCH,
  [z.CLAUDE_4_6_SONNET]: V.SEARCH,
  [z.CLAUDE_4_6_SONNET_THINKING]: V.SEARCH,
  [z.CLAUDE_5_5_SONNET]: V.SEARCH,
  [z.CLAUDE_5_5_SONNET_THINKING]: V.SEARCH,
  [z.CLAUDE_5_5_HAIKU]: V.SEARCH,
  [z.CLAUDE_5_5_HAIKU_THINKING]: V.SEARCH,
  [z.CLAUDE_4_5_HAIKU]: V.SEARCH,
  [z.KIMI_K2_5_THINKING]: V.SEARCH,
  [z.GPT_4o]: V.SEARCH,
  [z.GPT_4_1]: V.SEARCH,
  [z.GPT_5_1]: V.SEARCH,
  [z.GPT_5_2]: V.SEARCH,
  [z.GPT_5_4]: V.SEARCH,
  [z.GPT_5_5]: V.SEARCH,
  [z.GPT_5_4_MINI]: V.SEARCH,
  [z.GPT_5_3_CODEX]: V.SEARCH,
  [z.GEMINI_2_5_PRO]: V.SEARCH,
  [z.GEMINI_3_1_PRO]: V.SEARCH,
  [z.GEMINI_3_0_FLASH]: V.SEARCH,
  [z.GEMINI_3_0_FLASH_HIGH]: V.SEARCH,
  [z.GROK]: V.SEARCH,
  [z.PPLX_REASONING]: V.SEARCH,
  [z.CLAUDE_3_7_SONNET_THINKING]: V.SEARCH,
  [z.CLAUDE_4_0_OPUS]: V.SEARCH,
  [z.CLAUDE_4_0_OPUS_THINKING]: V.SEARCH,
  [z.CLAUDE_4_1_OPUS]: V.SEARCH,
  [z.CLAUDE_4_1_OPUS_THINKING]: V.SEARCH,
  [z.CLAUDE_4_6_OPUS]: V.SEARCH,
  [z.CLAUDE_4_6_OPUS_THINKING]: V.SEARCH,
  [z.CLAUDE_4_7_OPUS]: V.SEARCH,
  [z.GROK_4]: V.SEARCH,
  [z.GROK_4_NON_THINKING]: V.SEARCH,
  [z.GROK_4_1_REASONING]: V.SEARCH,
  [z.GROK_4_1_NON_REASONING]: V.SEARCH,
  [z.GPT_5_1_THINKING]: V.SEARCH,
  [z.GPT_5_2_THINKING]: V.SEARCH,
  [z.GPT_5_4_THINKING]: V.SEARCH,
  [z.GPT_5_5_THINKING]: V.SEARCH,
  [z.NANO_BANANA_PRO]: V.SEARCH,
  [z.NANO_BANANA_2]: V.SEARCH,
  [z.SEEDREAM_5]: V.SEARCH,
  [z.GPT_IMAGE_1_5]: V.SEARCH,
  [z.GPT_IMAGE_2]: V.SEARCH,
  [z.GPT_IMAGE_2_5_FLARE]: V.SEARCH,
  [z.GPT_IMAGE_2_5_SUNBURST]: V.SEARCH,
  [z.GPT_IMAGE_2_6_FLARE]: V.SEARCH,
  [z.GPT_IMAGE_2_6_SUNBURST]: V.SEARCH,
  [z.SORA_2]: V.SEARCH,
  [z.SORA_2_PRO]: V.SEARCH,
  [z.VEO_3_1]: V.SEARCH,
  [z.VEO_3_1_FAST]: V.SEARCH,
  [z.SEEDANCE_2_0]: V.SEARCH,
  [z.SEEDANCE_2_5]: V.SEARCH,
  [z.MINIMAX_H3]: V.SEARCH,
  [z.PPLX_SONAR_INTERNAL_TESTING]: V.SEARCH,
  [z.PPLX_SONAR_INTERNAL_TESTING_V2]: V.SEARCH,
  [z.ALPHA]: V.RESEARCH,
  [z.O4_MINI]: V.RESEARCH,
  [z.STUDY]: V.STUDY,
  [z.AGENTIC_RESEARCH]: V.AGENTIC_RESEARCH,
  [z.BROWSER_AGENT]: V.BROWSER_AGENT,
  [z.BROWSER_AGENT_SONNET]: V.BROWSER_AGENT,
  [z.BROWSER_AGENT_OPUS]: V.BROWSER_AGENT,
  [z.CLAUDE_CODE]: V.SEARCH,
  [z.CODEX]: V.SEARCH,
  [B.TESTING_MODEL_C]: V.SEARCH,
  [B.GPT_5_THINKING]: V.SEARCH,
  [B.GPT_5]: V.SEARCH,
  [B.GPT5_PRO]: V.SEARCH,
  [B.GPT_4]: V.SEARCH,
  [B.CLAUDE_3_OPUS]: V.SEARCH,
  [B.CLAUDE_3_5_HAIKU]: V.SEARCH,
  [B.GEMINI]: V.SEARCH,
  [B.LLAMA_X_LARGE]: V.SEARCH,
  [B.MISTRAL]: V.SEARCH,
  [B.GROK2]: V.SEARCH,
  [B.COPILOT]: V.SEARCH,
  [B.O3_MINI]: V.SEARCH,
  [B.CLAUDE_OMBRE_EAP]: V.SEARCH,
  [B.CLAUDE_LACE_EAP]: V.SEARCH,
  [B.R1]: V.SEARCH,
  [B.GAMMA]: V.SEARCH,
  [B.O3]: V.SEARCH,
  [B.GEMINI_2_FLASH]: V.SEARCH,
  [B.O3_PRO]: V.SEARCH,
  [B.O3_PRO_RESEARCH]: V.RESEARCH,
  [B.O3_PRO_LABS]: V.RESEARCH,
  [B.O3_RESEARCH]: V.RESEARCH,
  [B.CLAUDE40SONNET_RESEARCH]: V.RESEARCH,
  [B.CLAUDE40SONNETTHINKING_RESEARCH]: V.RESEARCH,
  [B.CLAUDE40OPUS_RESEARCH]: V.RESEARCH,
  [B.CLAUDE40OPUSTHINKING_RESEARCH]: V.RESEARCH,
  [B.O3_LABS]: V.RESEARCH,
  [B.CLAUDE40SONNETTHINKING_LABS]: V.RESEARCH,
  [B.CLAUDE40OPUSTHINKING_LABS]: V.RESEARCH,
  [B.KIMI_K2_THINKING]: V.SEARCH,
  [B.CLAUDE_4_5_SONNET]: V.SEARCH,
  [B.CLAUDE_4_5_SONNET_THINKING]: V.SEARCH,
  [B.CLAUDE_4_5_OPUS]: V.SEARCH,
  [B.CLAUDE_4_5_OPUS_THINKING]: V.SEARCH,
  [B.GEMINI_3_0_PRO]: V.SEARCH,
  [B.BETA]: V.RESEARCH
};
var Ne = (e, t = V.SEARCH) => e ? M(e) ? V.ASI : Me[e] || t : t;
var H;
(function (e) {
  e.PERPLEXITY = `PERPLEXITY`;
  e.ANTHROPIC = `ANTHROPIC`;
  e.OPENAI = `OPENAI`;
  e.GOOGLE = `GOOGLE`;
  e.DEEPSEEK = `DEEPSEEK`;
  e.BYTEDANCE = `BYTEDANCE`;
  e.XAI = `XAI`;
  e.MOONSHOT_AI = `MOONSHOT_AI`;
  e.FIREWORKS = `FIREWORKS`;
  e.NVIDIA = `NVIDIA`;
  e.ZAI = `ZAI`;
})(H ||= {});
var Pe = {
  [H.PERPLEXITY]: P(`custom-perplexity-mark`),
  [H.ANTHROPIC]: P(`custom-brand-claude`),
  [H.OPENAI]: P(`custom-brand-openai`),
  [H.GOOGLE]: P(`custom-brand-gemini`),
  [H.DEEPSEEK]: P(`custom-brand-deepseek`),
  [H.BYTEDANCE]: P(`cpu`),
  [H.XAI]: P(`custom-brand-grok`),
  [H.MOONSHOT_AI]: P(`custom-brand-kimi`),
  [H.FIREWORKS]: P(`cpu`),
  [H.NVIDIA]: P(`custom-brand-nvidia`),
  [H.ZAI]: P(`custom-brand-zai`)
};
var Fe = {
  [z.CLAUDE_CODE]: P(`custom-brand-claude-code`),
  [z.ASI]: P(`custom-computer`),
  [z.ASI_OPENROUTER]: P(`custom-brand-openrouter`)
};
var Ie = (e, t) => Fe[e] || Le(t);
var Le = e => {
  let t = Object.values(H).find(t => t === e);
  if (t) {
    return Pe[t];
  } else {
    return P(`cpu`);
  }
};
var Re = {
  [V.SEARCH]: P(`search`),
  [V.RESEARCH]: P(`telescope`),
  [V.STUDY]: P(`book`),
  [V.AGENTIC_RESEARCH]: P(`gavel`),
  [V.BROWSER_AGENT]: P(`click`),
  [V.ASI]: P(`custom-computer`)
};
var ze = e => Re[e];
var Be = {
  ...Re,
  [V.SEARCH]: P(`search`)
};
var Ve = e => Be[e];
var He = {
  auto: {
    model: z.DEFAULT,
    mode: V.SEARCH
  },
  reasoning: {
    model: z.PPLX_REASONING,
    mode: V.SEARCH
  },
  deep_research: {
    model: z.ALPHA,
    mode: V.RESEARCH
  }
};
var Ue = e => typeof e == `string` && (M(e) || e in Me);
var We = Object.values(V);
var Ge = [V.SEARCH, V.BROWSER_AGENT, V.AGENTIC_RESEARCH, V.ASI];
function Ke(e) {
  return Ge.includes(e);
}
var qe = {
  [z.ASI_SONNET]: `Claude Sonnet 5`,
  [z.ASI_OPUS]: `Claude Opus 5`,
  [z.ASI_OPUS_FAST]: `Claude Opus 5`,
  [z.ASI_GPT_56_SOL]: `GPT-5.6 Sol`,
  [z.ASI_GPT_56_SOL_FAST]: `GPT-5.6 Sol`,
  [z.ASI_ASTRA]: `Astra`,
  [z.ASI_ASTRA_FAST]: `Astra`,
  [z.ASI_GROK_46]: `Grok 4.6`,
  [z.ASI_FABLE_5]: `Claude Fable 5`,
  [z.ASI_KIMI_K3]: `Kimi K3`,
  [z.CLAUDE_CODE]: `Claude Code`,
  [z.CODEX]: `Codex`,
  [z.GPT_5_3_CODEX]: `GPT-5.3 Codex`,
  [z.GPT_5_4_MINI]: `GPT-5.4 Mini`,
  [z.NANO_BANANA_PRO]: `Nano Banana Pro`,
  [z.NANO_BANANA_2]: `Nano Banana 2.1`,
  [z.SEEDREAM_5]: `Seedream 5 Pro`,
  [z.GPT_IMAGE_1_5]: `GPT Image 1.5`,
  [z.GPT_IMAGE_2]: `GPT Image 2`,
  [z.GPT_IMAGE_2_5_FLARE]: `GPT Image 2.5 Flare`,
  [z.GPT_IMAGE_2_5_SUNBURST]: `GPT Image 2.5 Sunburst`,
  [z.GPT_IMAGE_2_6_FLARE]: `GPT Image 2.6 Flare`,
  [z.GPT_IMAGE_2_6_SUNBURST]: `GPT Image 2.6 Sunburst`,
  [z.SORA_2]: `Sora 2`,
  [z.SORA_2_PRO]: `Sora 2 Pro`,
  [z.VEO_3_1]: `Veo 3.1`,
  [z.VEO_3_1_FAST]: `Veo 3.1 Fast`,
  [z.SEEDANCE_2_0]: `Seedance 2.0`,
  [z.SEEDANCE_2_5]: `Seedance 2.5`,
  [z.MINIMAX_H3]: `MiniMax H3`
};
var Je = e => qe[e];
var Ye = {
  [z.CLAUDE_CODE]: H.ANTHROPIC,
  [z.CODEX]: H.OPENAI,
  [z.GPT_5_3_CODEX]: H.OPENAI,
  [z.GPT_5_4_MINI]: H.OPENAI,
  [z.NANO_BANANA_PRO]: H.GOOGLE,
  [z.NANO_BANANA_2]: H.GOOGLE,
  [z.SEEDREAM_5]: H.BYTEDANCE,
  [z.GPT_IMAGE_1_5]: H.OPENAI,
  [z.GPT_IMAGE_2]: H.OPENAI,
  [z.GPT_IMAGE_2_5_FLARE]: H.OPENAI,
  [z.GPT_IMAGE_2_5_SUNBURST]: H.OPENAI,
  [z.GPT_IMAGE_2_6_FLARE]: H.OPENAI,
  [z.GPT_IMAGE_2_6_SUNBURST]: H.OPENAI,
  [z.SORA_2]: H.OPENAI,
  [z.SORA_2_PRO]: H.OPENAI,
  [z.VEO_3_1]: H.GOOGLE,
  [z.VEO_3_1_FAST]: H.GOOGLE,
  [z.SEEDANCE_2_0]: H.BYTEDANCE,
  [z.SEEDANCE_2_5]: H.BYTEDANCE
};
var Xe = e => Ye[e];
var Ze = (0, R.createContext)({
  inApp: false,
  preferredColorScheme: null,
  deviceId: null,
  appVersion: null,
  isIOS: false,
  isAndroid: false,
  client: null
});
Ze.displayName = `CanonicalPageContext`;
function Qe() {
  return (0, R.useContext)(Ze);
}
var $e = `rbac-revision-token:`;
var et = e => `${$e}${e}`;
function tt(e) {
  if (e) {
    return j.getItem(et(e)) ?? undefined;
  }
}
function nt(e, t) {
  if (e && t) {
    j.setItem(et(e), t);
  }
}
var rt = `AMEX_USER`;
var it = `COMET_USER`;
var at = `/rest/homepage-widgets/upsell`;
var ot = m();
var st = async ({
  reason: e,
  searchMode: t,
  location: n
}) => {
  try {
    let r = n => ot.GET(at, e, {
      timeoutMs: v(),
      headers: {
        "X-Search-Mode": t
      },
      params: {
        query: {
          location: n
        }
      }
    });
    let {
      data: i,
      error: a,
      response: o
    } = await r(n);
    let s = o.status;
    if (a && s === 422 && (n === `input` || n === `app_banner`)) {
      ({
        data: i,
        error: a,
        response: o
      } = await r(undefined));
    }
    if (a) {
      throw new b(`API_CLIENTS_ERROR`, {
        cause: a,
        status: o.status ?? 0
      });
    }
    return {
      upsell_information: i?.upsell_information ?? null,
      product_banner_information: i?.product_banner_information ?? null,
      input_upsell_information: i?.input_upsell_information ?? null
    };
  } catch (e) {
    c.error(`Error getting homepage upsells`, {
      error: e
    });
    return {
      upsell_information: null,
      product_banner_information: null,
      input_upsell_information: null
    };
  }
};
var ct = () => L.makeQueryKey(at, {});
var lt = {
  getKey: (e = {}) => L.makeQueryKey(at, e),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: lt.getKey(t),
    queryFn: () => st({
      reason: e,
      searchMode: t.searchMode ?? ``,
      location: t.location
    }),
    ...n
  })
};
var ut = async e => {
  try {
    let {
      data: t,
      error: n,
      response: r
    } = await me.GET(`/rest/sidebar/upsell/`, e, {
      timeoutMs: v()
    });
    if (n) {
      throw new b(`API_CLIENTS_ERROR`, {
        cause: n,
        status: r.status ?? 0
      });
    }
    return t?.upsell_information ?? null;
  } catch (e) {
    c.error(`Error getting sidebar upsell`, {
      error: e
    });
    return null;
  }
};
var dt = {
  getKey: e => L.makeQueryKey(`/rest/sidebar/upsell/`),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: dt.getKey(t),
    queryFn: () => ut(e),
    meta: {
      skipPersistence: true
    },
    ...n
  })
};
var ft = /(\[\d{1,3}\])/;
var pt = RegExp(`${ft.source}|(\\[\\d{1,3},\\s*\\{ts:\\d+\\}\\])`);
var mt = (e, t) => {
  if (!pt.test(e)) {
    return;
  }
  let n = e.match(/\[(\d{1,3})/);
  if (!n) {
    return;
  }
  let r = parseInt(n[1], 10) - 1;
  return t?.[r] ?? undefined;
};
function ht(e) {
  return e ?? `default`;
}
function gt(e, t) {
  if (e.startsWith(`http`)) {
    return e;
  } else if (t) {
    return `/discover/${t}/${e}`;
  } else {
    return te(`/page/${e}`);
  }
}
var _t = {
  [{
    ComputerTasks: `computer-tasks`
  }.ComputerTasks]: `/computer/tasks`
};
function vt(e) {
  if (e && typeof e == `object`) {
    return e.asiRouteOverride;
  }
}
function yt(e, t) {
  let n = vt(t);
  let r = (() => {
    if (e.mode === V.ASI) {
      if (n) {
        return _t[n];
      } else {
        return `/computer/tasks`;
      }
    }
    switch (e.mode) {
      case `article`:
        return `/page`;
      default:
        return `/search`;
    }
  })();
  let i = te(`${r}/${e.slug}`);
  return {
    title: e.title ?? ``,
    preview: e.answer_preview ?? null,
    threadCount: e.query_count,
    lastUpdated: fe(e.last_query_datetime),
    href: e.matched_entry_uuid ? `${i}#${e.matched_entry_uuid}` : i,
    rwToken: e.read_write_token,
    focus: e.search_focus ?? `internet`,
    entryUUID: e.uuid,
    contextUUID: e.context_uuid,
    copilot: e.mode === `copilot`,
    socialInfo: e.social_info,
    collectionUUID: e.collection?.uuid ?? null,
    authorImage: e.author_image ?? null,
    authorName: e.author_name ?? null,
    authorUsername: e.author_username ?? null,
    featuredImage: e?.featured_images?.[0]?.image ?? null,
    thumbnailImage: e?.featured_images?.[0]?.thumbnail ?? null,
    threadAccess: e.thread_access,
    collection: e.collection,
    mode: e.mode,
    expiry: e.expiry_time,
    source: e?.source ?? null,
    displayModel: e.display_model,
    slug: e.slug,
    threadStatus: e.thread_status,
    threadStatusSummary: e.thread_status_summary,
    threadStatusSummaryEnum: e.thread_status_summary_enum,
    latestElapsedTime: e.latest_elapsed_time,
    wakeAt: e.wake_at,
    crons: e.crons,
    workflowSnapshots: e.workflow_snapshots,
    subscribeEntryUuids: e.subscribe_entry_uuids?.slice() ?? null,
    assets: e.assets ? e.assets : null,
    attachments: e.attachments ?? null,
    unread: e.unread ?? false,
    isPinned: e.is_pinned ?? false
  };
}
var bt = (e, t) => ({
  title: e.title ?? ``,
  summary: e.summary ?? ``,
  description: e.description ?? ``,
  href: gt(e.slug, t),
  backendUUID: e.uuid,
  collectionUUID: e.collection?.uuid ?? null,
  authorImage: e.author_image ?? null,
  authorUsername: e.author_username ?? null,
  featuredImage: e?.featured_images?.[0]?.image ?? null,
  collection: e.collection,
  socialInfo: e.social_info,
  feedbackState: e.feedback_state,
  supportedFeedbacks: e.supported_feedbacks,
  accessLevel: e.access ?? e.thread_access,
  preview: e.description.replace(pt, ``),
  offset: e.hero_offset,
  entryUUID: e.uuid,
  rwToken: e.read_write_token,
  lastUpdated: e.last_query_datetime,
  threadAccess: e.access,
  thumbnailImage: e?.featured_images?.[0]?.thumbnail ?? null,
  contextUUID: e.context_uuid,
  webResults: e.web_results_preview,
  feedUUID: e.feed_uuid,
  datavizUrl: e.dataviz_url,
  datavizSignedUrl: e.dataviz_signed_url
});
var xt = {
  gpt4_limit: `gpt4Limit`,
  opus_limit: `opusLimit`,
  pages_limit: `pagesLimit`,
  upload_limit: `uploadLimit`,
  article_image_upload_limit: `articleImageUploadLimit`,
  max_files_per_user: `maxFilesPerUser`,
  max_files_per_repository: `maxFilesPerRepository`,
  default_image_generation_model: `defaultImageGenerationModel`,
  default_video_generation_model: `defaultVideoGenerationModel`,
  query_count: `queryCount`,
  query_count_copilot: `queryCountCopilot`,
  query_count_mobile: `queryCountMobile`,
  has_ai_profile: `hasAiProfile`,
  disable_training: `disableTraining`,
  advertising_tracking_opt_out: `advertisingTrackingOptOut`,
  is_sidebar_collapsed: `isSidebarCollapsed`,
  is_sidebar_pinned: `isSidebarPinned`,
  sidebar_hidden_hubs: `sidebarHiddenHubs`,
  subscription_tier: `subscriptionTier`,
  create_limit: `createLimit`,
  notif_status: `notifStatus`,
  email_status: `emailStatus`,
  allow_article_creation: `allowArticleCreation`,
  is_verified: `isVerified`,
  always_allow_browser_agent: `alwaysAllowBrowserAgent`,
  always_use_extended_context: `alwaysUseExtendedContext`,
  inline_visualizations_enabled: `inlineVisualizationsEnabled`,
  viewer_analytics_enabled: `viewerAnalyticsEnabled`,
  computer_queue_followups: `computerQueueFollowups`,
  computer_pr_attribution: `computerPrAttribution`,
  primary_teammate_context_uuid: `primaryTeammateContextUuid`,
  has_accepted_api_terms: `hasAcceptedApiTerms`,
  default_homepage_tab: `defaultHomepageTab`,
  release_phase: `releasePhase`
};
function St(e) {
  return e || {
    connectors: []
  };
}
var Ct = e => ({
  hasLoadedSettings: true,
  pagesLimit: e?.pages_limit ?? 0,
  uploadLimit: e?.upload_limit,
  defaultImageGenerationModel: ht(e?.default_image_generation_model),
  defaultVideoGenerationModel: e?.default_video_generation_model ?? `default`,
  articleImageUploadLimit: e?.article_image_upload_limit ?? 0,
  maxFilesPerUser: e?.max_files_per_user ?? 0,
  maxFilesPerRepository: e?.max_files_per_repository ?? 0,
  queryCount: e?.query_count ?? 0,
  queryCountCopilot: e?.query_count_copilot ?? 0,
  queryCountMobile: e?.query_count_mobile ?? 0,
  hasAiProfile: e?.has_ai_profile ?? false,
  disableTraining: e?.disable_training ?? false,
  advertisingTrackingOptOut: e?.advertising_tracking_opt_out,
  advertisingTrackingOptOutRevision: e?.advertising_tracking_opt_out_revision,
  isSidebarCollapsed: e?.is_sidebar_collapsed ?? false,
  isSidebarPinned: e?.is_sidebar_pinned ?? true,
  sidebarHiddenHubs: e?.sidebar_hidden_hubs ?? [],
  subscriptionTier: e?.subscription_tier ?? e?.subscription_tier ?? `null`,
  stripeStatus: e?.stripe_status ?? `none`,
  revenuecatStatus: e?.revenuecat_status ?? `none`,
  revenuecatSource: e?.revenuecat_source ?? `none`,
  createLimit: e?.create_limit ?? 0,
  notifStatus: e?.notif_status ?? `daily`,
  emailStatus: e?.email_status ?? `daily`,
  hasDataRetentionWarning: e?.has_data_retention_warning ?? false,
  allowArticleCreation: e?.allow_article_creation ?? false,
  isVerified: e?.is_verified ?? false,
  connectors: St(e?.connectors),
  connectorLimits: e?.connector_limits ?? {
    global_file_count: undefined,
    repo_type_limits: undefined,
    max_file_size_mb: undefined,
    max_attachment_file_size_mb: undefined,
    max_attachment_file_size_mb_by_source: undefined
  },
  alwaysAllowBrowserAgent: e?.always_allow_browser_agent ?? false,
  alwaysUseExtendedContext: e?.always_use_extended_context ?? false,
  inlineVisualizationsEnabled: e?.inline_visualizations_enabled ?? true,
  viewerAnalyticsEnabled: e?.viewer_analytics_enabled ?? true,
  computerQueueFollowups: e?.computer_queue_followups ?? false,
  computerPrAttribution: e?.computer_pr_attribution ?? true,
  primaryTeammateContextUuid: e?.primary_teammate_context_uuid ?? null,
  viewerAnalyticsControlAvailable: e?.viewer_analytics_control_available ?? false,
  viewerAnalyticsDisabledByOrganization: e?.viewer_analytics_disabled_by_organization ?? false,
  hasAcceptedApiTerms: e?.has_accepted_api_terms ?? false,
  defaultHomepageTab: e?.default_homepage_tab ?? null,
  effectiveDefaultAskInputMode: e?.effective_default_ask_input_mode ?? `search`,
  organizationDefaultAskInputMode: e?.organization_default_ask_input_mode ?? null,
  sources: e?.sources ?? {
    source_to_limit: {}
  },
  releasePhase: e?.release_phase ?? `beta`,
  earlyAccess: e?.early_access ?? {}
});
function wt(e, t) {
  if (e && e.place_widget_block && t.place_widget_block) {
    return {
      ...t,
      place_widget_block: {
        ...e.place_widget_block,
        review_summary: t.place_widget_block.review_summary
      }
    };
  } else {
    return t;
  }
}
var Tt = async ({
  skipConnectorPickerCredentials: e = true,
  headers: t,
  reason: n,
  previous: r
}) => {
  try {
    let {
      error: i,
      data: a,
      response: o
    } = await me.GET(`/rest/user/settings`, n, {
      params: {
        query: {
          skip_connector_picker_credentials: e
        }
      },
      timeoutMs: 1500,
      numRetries: 2,
      headers: t
    });
    if (i || !a) {
      throw new b(`API_CLIENTS_ERROR`, {
        message: `Failed to get user settings`,
        cause: i,
        status: o.status ?? 0
      });
    }
    let s = a;
    let c = Ct(s);
    if (s.early_access === undefined) {
      return Et(c, r);
    } else {
      return c;
    }
  } catch (e) {
    c.error(e);
    return Et(Ct({}), r);
  }
};
function Et(e, t) {
  if (t) {
    return {
      ...e,
      earlyAccess: t.earlyAccess
    };
  } else {
    return e;
  }
}
var Dt = `/rest/user/settings`;
var Ot = () => L.makeQueryKey(Dt);
var U = {
  getKey: e => L.makeQueryKey(Dt, e ?? {}),
  getOptions: ({
    headers: e,
    reason: t
  }, n, r) => {
    let i = U.getKey(n);
    return {
      queryKey: i,
      queryFn: ({
        client: r
      } = {}) => Tt({
        ...(n ?? {}),
        headers: e,
        reason: t,
        previous: r?.getQueryData(i)
      }),
      ...r
    };
  }
};
async function kt() {
  try {
    return (await (await fetch(`/cdn-cgi/trace`)).text()).split(`
`).reduce((e, t) => {
      let [n, r] = t.split(`=`);
      e[n] = r ?? ``;
      return e;
    }, {
      loc: `US`
    });
  } catch (e) {
    c.error(`Error getting Cloudflare trace`, e);
    return {
      loc: `US`
    };
  }
}
var At = {
  getKey: () => L.makeEphemeralQueryKey(`/cdn-cgi/trace`),
  getOptions: (e, t, n) => ({
    queryKey: At.getKey({}),
    queryFn: () => kt(),
    ...n
  })
};
var jt = At.getOptions({}, {}, {
  staleTime: 60000
});
function Mt() {
  let {
    data: e
  } = I(jt);
  return (0, R.useMemo)(() => e?.loc ?? `US`, [e]);
}
function Nt() {
  let {
    data: e
  } = I({
    ...jt,
    enabled: false
  });
  return e?.loc;
}
var Pt = (0, R.createContext)(undefined);
Pt.displayName = `ToastContext`;
var Ft = `useToastContext must be used within a ToastProvider`;
function W() {
  let e = (0, R.useContext)(Pt);
  x(e, Ft);
  return e;
}
var G;
(function (e) {
  e.MACOS = `macos`;
  e.WINDOWS = `windows`;
})(G ||= {});
var K;
(function (e) {
  e.NEW_THREAD = `NEW_THREAD`;
  e.STOP_GENERATING = `STOP_GENERATING`;
  e.TOGGLE_INCOGNITO = `TOGGLE_INCOGNITO`;
  e.TOGGLE_SIDEBAR = `TOGGLE_SIDEBAR`;
  e.SHOW_SHORTCUTS = `SHOW_SHORTCUTS`;
  e.FOCUS_ASK_INPUT = `FOCUS_ASK_INPUT`;
  e.TOGGLE_DICTATION = `TOGGLE_DICTATION`;
  e.TOGGLE_V2V = `TOGGLE_V2V`;
})(K ||= {});
var It = `keyboard-shortcuts`;
var Lt = {
  [K.NEW_THREAD]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.STOP_GENERATING]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.TOGGLE_INCOGNITO]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.TOGGLE_SIDEBAR]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.SHOW_SHORTCUTS]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.FOCUS_ASK_INPUT]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.TOGGLE_DICTATION]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  },
  [K.TOGGLE_V2V]: {
    [G.MACOS]: [],
    [G.WINDOWS]: []
  }
};
var Rt = {
  [K.STOP_GENERATING]: {
    type: K.STOP_GENERATING,
    label: pe({
      defaultMessage: `Stop Generating`,
      id: `ac101e2076`
    }),
    macos: [`Esc`],
    windows: [`Esc`],
    editable: false
  },
  [K.NEW_THREAD]: {
    type: K.NEW_THREAD,
    label: pe({
      defaultMessage: `New Session`,
      id: `eb3b1320bf`
    }),
    macos: [`⌘`, `K`],
    windows: [`Ctrl`, `I`],
    editable: true,
    global: true
  },
  [K.TOGGLE_INCOGNITO]: {
    type: K.TOGGLE_INCOGNITO,
    label: pe({
      defaultMessage: `Toggle Incognito`,
      id: `912a8a1890`
    }),
    macos: [`⌘`, `;`],
    windows: [`Ctrl`, `;`],
    editable: false
  },
  [K.TOGGLE_SIDEBAR]: {
    type: K.TOGGLE_SIDEBAR,
    label: pe({
      defaultMessage: `Toggle Sidebar`,
      id: `87cb377521`
    }),
    macos: [`⌘`, `.`],
    windows: [`Ctrl`, `.`],
    editable: false
  },
  [K.SHOW_SHORTCUTS]: {
    type: K.SHOW_SHORTCUTS,
    label: pe({
      defaultMessage: `Show Shortcuts`,
      id: `1a5ee274b1`
    }),
    macos: [`⌘`, `/`],
    windows: [`Ctrl`, `/`],
    editable: false
  },
  [K.FOCUS_ASK_INPUT]: {
    type: K.FOCUS_ASK_INPUT,
    label: pe({
      defaultMessage: `Focus Ask Input`,
      id: `83ab14a407`
    }),
    macos: [`⌘`, `J`],
    windows: [`Ctrl`, `J`],
    editable: false
  }
};
var zt = Object.values(Rt);
var {
  useSelector: Bt,
  Provider: Vt,
  Context: Ht
} = _(`NativeBridgeContext`, e => t(e));
var Ut = Vt;
var Wt = Bt;
var Gt = () => Wt(e => e.actions);
var Kt = () => (0, R.useContext)(Ht)?.(e => e.actions);
function qt(e, t, n) {
  if (!e.openLink) {
    window.open(t, `_blank`, `noopener,noreferrer`);
    return;
  }
  e.openLink(t, n).catch(e => {
    c.warn(`Failed to open link`, {
      intent: n,
      err: e
    });
  });
}
var Jt = () => Wt(e => e.managedFolders);
var Yt = () => Wt(e => e.localRemoteboxId ?? null);
var Xt = () => Wt(e => e.localRemoteboxConnection);
var Zt = () => Wt(e => e.localRemoteboxSignedOutBy);
var Qt = () => ({
  defaultGlobalShortcuts: zt,
  keyboardShortcutHandlers: {},
  authStatus: `loading`,
  isLocalBrowserAvailable: false,
  managedFolders: [],
  resolvedSlug: null,
  BridgeComponent: () => null,
  actions: {
    registerShortcut: () => n,
    publishIpcMessage: n,
    registerKeyboardShortcutHandler: n,
    subscribeToIpcMessage: () => () => n,
    setAuthStatus: () => {},
    openExternalURL: e => {
      window.open(e, `_blank`);
    },
    registerDeepLinkHandler: () => n
  }
});
var $t = /^[0-9a-f]{40}$/;
function en(e, t = false) {
  if (!t) {
    return null;
  }
  let n = new URLSearchParams(e);
  let r = n.get(`pplx_release`);
  if (n.get(`pplx_channel`) === `canary` && r && $t.test(r)) {
    return r;
  } else {
    return null;
  }
}
if (!(typeof window > `u`)) {
  en(window.location.search);
}
var tn = class extends Error {
  constructor() {
    super(`Failed to open popup window`);
  }
};
function nn(e = {}) {
  let {
    width: t = 800,
    height: n = 800
  } = e;
  return `width=${t},height=${n},left=${Math.round((window.screenX ?? 0) + (window.outerWidth - t) / 2)},top=${Math.round((window.screenY ?? 0) + (window.outerHeight - n) / 2)},popup=1`;
}
function rn(e) {
  let {
    url: t,
    name: n,
    options: r = nn(),
    pollIntervalMs: i = 500
  } = e;
  return new Promise((e, a) => {
    let o = window.open(t, n, r);
    if (!o) {
      a(new tn());
      return;
    }
    let s = setInterval(() => {
      if (o.closed) {
        clearInterval(s);
        e();
      }
    }, i);
  });
}
var an = `pplx:oauth-complete`;
var on = 500;
var sn = 300000;
var cn = sn;
var ln = [];
var q = class extends Error {
  errorCode;
  constructor(e) {
    super(`OAuth flow did not complete successfully`);
    this.errorCode = e;
    this.name = `OAuthIncompleteError`;
  }
};
function un() {
  j.removeItem(an, {
    global: true
  });
}
function dn(e) {
  j.setItem(an, JSON.stringify({
    type: `oauth-complete`,
    ...e
  }), {
    global: true
  });
}
function fn(e) {
  let t = mn(e);
  if (t !== undefined) {
    un();
  }
  return t;
}
function pn(e) {
  if (e.hostname !== `auth-complete`) {
    return false;
  }
  let t = e.searchParams.get(`success`);
  if (t !== `true` && t !== `false`) {
    return false;
  }
  let n = e.searchParams.get(`errorCode`) ?? undefined;
  let r = e.searchParams.get(`created`);
  dn({
    success: t === `true` && n === undefined,
    errorCode: n,
    connectionUuid: e.searchParams.get(`connectionUuid`) ?? undefined,
    sourceId: e.searchParams.get(`sourceId`) ?? undefined,
    ...(r === `true` || r === `false` ? {
      created: r === `true`
    } : {})
  });
  return true;
}
function mn(e) {
  let t = j.getItem(an, {
    global: true
  });
  if (t) {
    try {
      return hn(JSON.parse(t), e);
    } catch {
      return;
    }
  }
}
function hn(e, t) {
  if (typeof e != `object` || !e) {
    return;
  }
  let n = e;
  if (n.type === `oauth-complete` && typeof n.success == `boolean` && (!t || !n.sourceId || n.sourceId === t)) {
    return {
      success: n.success,
      ...(typeof n.created == `boolean` ? {
        created: n.created
      } : {}),
      sourceId: typeof n.sourceId == `string` ? n.sourceId : undefined,
      connectionUuid: typeof n.connectionUuid == `string` ? n.connectionUuid : undefined,
      autoClose: typeof n.autoClose == `boolean` ? n.autoClose : undefined,
      duplicateAccount: n.duplicateAccount === true,
      errorCode: typeof n.errorCode == `string` ? n.errorCode : undefined
    };
  }
}
function gn(e) {
  return e === undefined && true;
}
function _n(e, t) {
  if (!gn(e)) {
    return null;
  }
  let n = window.open(`about:blank`, `_blank`);
  if (n && t) {
    try {
      n.document.title = t;
      let e = n.document.createElement(`p`);
      e.textContent = t;
      e.style.cssText = `font: 15px system-ui, sans-serif; color: #666; text-align: center; margin-top: 40vh;`;
      n.document.body.append(e);
    } catch {}
  }
  return n;
}
function J(e) {
  try {
    e?.close();
  } catch {}
}
function vn(e, t) {
  if (t == null || t.closed) {
    return window.open(e, `_blank`);
  } else {
    t.location.href = e;
    return t;
  }
}
function yn(e, t) {
  try {
    return new URL(e, t);
  } catch {
    return;
  }
}
function bn(e) {
  let t = yn(e);
  if (t === undefined) {
    if (yn(e, window.location.href) === undefined) {
      return undefined;
    } else {
      return e;
    }
  } else if (t.protocol === `http:` || t.protocol === `https:`) {
    return t.href;
  } else {
    return undefined;
  }
}
function xn({
  url: e,
  openInNewTab: t,
  closeTabOnComplete: n = false,
  popupTimeoutErrorCode: r,
  openExternalUrl: i,
  preOpenedWindow: a,
  signal: o,
  onRedirect: s = e => ce(e, `Enabling connector`)
}) {
  if (o?.aborted) {
    J(a);
    return Promise.reject(new q());
  }
  let c = bn(e);
  if (c === undefined) {
    J(a);
    return Promise.reject(Error(`OAuth redirect URL must use HTTP or HTTPS`));
  }
  e = A(ue(c));
  if (!t || !gn(i)) {
    J(a);
  }
  if (i && t) {
    let t = i;
    un();
    return new Promise((n, r) => {
      let i;
      let a;
      let s = false;
      function c() {
        o?.removeEventListener(`abort`, p);
        window.removeEventListener(`focus`, d);
        if (i !== undefined) {
          clearInterval(i);
        }
        if (a !== undefined) {
          clearTimeout(a);
        }
      }
      function l(e) {
        if (!s) {
          s = true;
          c();
          e();
        }
      }
      function u() {
        let e = mn();
        return e !== undefined && (un(), l(() => n(e)), true);
      }
      function d() {
        if (!u() && !t.requiresOAuthCompletionSignal) {
          l(() => n({
            success: true
          }));
        }
      }
      function f(e) {
        l(() => r(e));
      }
      function p() {
        l(() => n({
          success: false
        }));
      }
      window.addEventListener(`focus`, d);
      o?.addEventListener(`abort`, p, {
        once: true
      });
      if (t.requiresOAuthCompletionSignal) {
        i = setInterval(u, on);
      }
      a = setTimeout(p, cn);
      try {
        Promise.resolve(t(e)).catch(f);
      } catch (e) {
        f(e);
      }
    });
  }
  if (t) {
    un();
    let t = vn(e, a);
    if (!t) {
      return Promise.reject(new tn());
    }
    let i = {};
    ln.push(i);
    return new Promise(e => {
      let a;
      let s;
      let c = false;
      let l = () => {
        o?.removeEventListener(`abort`, d);
        if (a !== undefined) {
          clearInterval(a);
        }
        if (s !== undefined) {
          clearTimeout(s);
        }
        window.removeEventListener(`message`, p);
        window.removeEventListener(`storage`, h);
        let e = ln.indexOf(i);
        if (e !== -1) {
          ln.splice(e, 1);
        }
      };
      let u = t => {
        if (!c) {
          c = true;
          l();
          e(t);
        }
      };
      let d = () => {
        J(t);
        u({
          success: false
        });
      };
      let f = e => {
        un();
        let r = e.autoClose ?? (!e.duplicateAccount && e.errorCode !== `session_mismatch`);
        if (n && r) {
          try {
            t.close();
          } catch {}
        }
        u(e);
      };
      let p = e => {
        if (e.source !== t || e.origin !== w({
          intent: `document`
        })) {
          return;
        }
        let n = hn(e.data);
        if (n !== undefined) {
          f(n);
        }
      };
      let m = () => {
        if (ln.at(-1) !== i) {
          return;
        }
        let e = mn();
        if (e !== undefined) {
          f(e);
        }
      };
      let h = e => {
        if (e.key === `pplx:oauth-complete` && e.newValue) {
          m();
        }
      };
      window.addEventListener(`message`, p);
      o?.addEventListener(`abort`, d, {
        once: true
      });
      window.addEventListener(`storage`, h);
      m();
      if (!c) {
        a = setInterval(() => {
          m();
        }, on);
        s = setTimeout(() => {
          u(r ? {
            success: false,
            errorCode: r
          } : {});
        }, sn);
      }
    });
  }
  s(e);
  return Promise.resolve({});
}
var Sn = 2400;
var Cn = 500;
var wn = 4;
var Tn = 600;
var En = new Set();
var Dn = new Map();
var On = new Map();
function kn(e) {
  let t = Dn.get(e) ?? On.get(e);
  if (t) {
    t();
    return true;
  } else {
    return false;
  }
}
var An = () => gn(undefined) && globalThis.navigator?.userActivation?.isActive === false;
function jn({
  key: e,
  cancelKey: t,
  sourceId: n,
  url: r,
  queryClient: i,
  popupOptions: a,
  requireOAuthSuccess: o = false,
  cancelOnClose: s = false,
  signal: c,
  preOpenedWindow: l,
  reportPopupBlocked: u = false
}) {
  if (c?.aborted) {
    J(l);
    return Promise.resolve({
      completed: false,
      cancelled: true
    });
  }
  let d = t ?? e;
  r = ue(r);
  for (let e of [...On.values()]) {
    e();
  }
  Dn.get(d)?.();
  let f = En.has(e);
  let p = () => {
    if (!o) {
      return;
    }
    let e = fn(n);
    if (e && (!f || e.success === true)) {
      return e;
    }
  };
  p();
  return new Promise(t => {
    let f = false;
    let m = null;
    let h;
    let g;
    let _ = false;
    let v = 0;
    let y;
    let b = e => {
      if (!f) {
        f = true;
        if (Dn.get(d) === x) {
          Dn.delete(d);
        }
        if (On.get(d) === x) {
          On.delete(d);
        }
        y?.(e.completed && e.oauthSuccess === true);
        t(e);
        clearInterval(h);
        if (g) {
          window.removeEventListener(`message`, g);
        }
        c?.removeEventListener(`abort`, S);
      }
    };
    let x = () => b({
      completed: false,
      cancelled: true
    });
    Dn.set(d, x);
    let S = () => {
      if (!f) {
        try {
          m?.close();
        } catch {}
        En.add(e);
        b({
          completed: false,
          cancelled: true
        });
      }
    };
    let C = async t => {
      if (f) {
        return;
      }
      clearInterval(h);
      let n = Date.now();
      await i.invalidateQueries({
        queryKey: U.getKey()
      }).catch(() => {});
      if (f) {
        return;
      }
      let {
        oauthSuccess: r,
        clearFailure: a,
        errorCode: o,
        completion: s
      } = t();
      if (a) {
        En.delete(e);
      }
      b({
        completed: true,
        instrumentation: {
          authPopupClosedAt: n
        },
        oauthSuccess: r,
        ...(o ? {
          errorCode: o
        } : {}),
        ...(r && (s?.connectionUuid !== undefined || s?.created !== undefined) ? {
          completion: s
        } : {})
      });
    };
    c?.addEventListener(`abort`, S, {
      once: true
    });
    if (c?.aborted) {
      S();
      return;
    }
    if (l?.closed) {
      b({
        completed: false,
        cancelled: true
      });
      return;
    }
    if (l) {
      l.location.href = r;
    }
    let T = l !== undefined;
    m = l ?? (T && An() ? null : window.open(r, `_blank`, a));
    if (!m) {
      b(T || u ? {
        completed: false,
        popupBlocked: true
      } : {
        completed: false
      });
      return;
    }
    let E = 0;
    let D = 0;
    let O = false;
    let k;
    let A;
    let j = false;
    let ee = false;
    g = e => {
      if (e.source !== m || e.origin !== w({
        intent: `document`
      })) {
        return;
      }
      let t = hn(e.data, n);
      if (t) {
        ee = true;
        j = true;
        O = t.success === true;
        k = t.errorCode;
        A = {
          connectionUuid: t.connectionUuid,
          created: t.created
        };
      }
    };
    window.addEventListener(`message`, g);
    h = setInterval(() => {
      E++;
      if (E > Sn) {
        b({
          completed: false
        });
        return;
      }
      if (_ && E > v + Tn) {
        return x();
      }
      let n = p();
      if (n) {
        j = true;
        O = n.success === true;
        k = n.errorCode;
        A = {
          connectionUuid: n.connectionUuid,
          created: n.created
        };
      }
      if (o && !j) {
        let n = false;
        try {
          n = s && m?.closed === true && document.hasFocus();
        } catch {}
        D = n ? D + 1 : 0;
        if (D >= wn && !_) {
          _ = true;
          v = E;
          En.add(e);
          c?.removeEventListener(`abort`, S);
          On.set(d, x);
          t({
            completed: false,
            cancelled: true,
            late: new Promise(e => y = e)
          });
        }
        return;
      }
      try {
        if (!j && !m?.closed) {
          return;
        }
      } catch {
        return;
      }
      C(() => ({
        oauthSuccess: O,
        errorCode: k,
        completion: A,
        clearFailure: ee || O
      }));
    }, Cn);
  });
}
var Mn = /^(?:[a-z0-9_]+_)?([0-9a-f]{32})$/;
var Nn = /^[0-9a-f]{32}$/;
function Pn(e) {
  if (/^connector_[0-9a-f]{32}$/.test(e)) {
    return e;
  } else {
    return Mn.exec(e)?.[1] ?? e;
  }
}
function Fn(e) {
  return Nn.test(e);
}
function In(e, t) {
  return (Mn.exec(e)?.[1] ?? e) === t;
}
function Ln(e) {
  if (e.source_scope === `global` && e.connector_link_id) {
    return e.connector_link_id;
  } else {
    return Mn.exec(e.id)?.[1] ?? e.id;
  }
}
function Rn(e, t) {
  return new Promise((n, r) => {
    if (t?.aborted) {
      return n(null);
    }
    let i = false;
    let a;
    let o = e => {
      if (!i) {
        i = true;
        t?.removeEventListener(`abort`, s);
        a?.();
        n(e);
      }
    };
    let s = () => o(null);
    t?.addEventListener(`abort`, s, {
      once: true
    });
    try {
      a = e(o);
      if (i) {
        a();
      }
    } catch (e) {
      t?.removeEventListener(`abort`, s);
      r(e);
    }
  });
}
var Y = () => L.makeQueryKey(`/rest/sources`);
var zn = () => L.makeQueryKey(`/rest/sources`, `installed`);
function Bn(e) {
  return typeof e == `object` && !!e && !Array.isArray(e) && `pages` in e && Array.isArray(e.pages);
}
function Vn(e) {
  return typeof e == `object` && !!e && `sources` in e && Array.isArray(e.sources);
}
function Hn(e) {
  return typeof e == `object` && !!e && `id` in e && typeof e.id == `string` && `display_name` in e && typeof e.display_name == `string` && `description` in e && typeof e.description == `string` && `type` in e && typeof e.type == `string`;
}
function Un(e, t) {
  let n = e.getQueryCache();
  let r = Y();
  let i = n.findAll({
    queryKey: r,
    exact: false
  }).filter(e => !e.state.isInvalidated).sort((e, t) => t.state.dataUpdatedAt - e.state.dataUpdatedAt);
  for (let e of i) {
    let n = e.state.data;
    if (n) {
      if (Array.isArray(n)) {
        let e = n.find(e => Hn(e) && e.id === t);
        if (e) {
          return e;
        }
      }
      if (Bn(n)) {
        for (let e of n.pages) {
          if (Vn(e)) {
            let n = e.sources.find(e => Hn(e) && e.id === t);
            if (n) {
              return n;
            }
          }
        }
      }
      if (Hn(n) && n.id === t) {
        return n;
      }
    }
  }
  for (let e of i) {
    let n = e.state.data;
    if (Array.isArray(n)) {
      let e = Gn(n.filter(Hn), t);
      if (e) {
        return e;
      }
    }
    if (n && Bn(n)) {
      for (let e of n.pages) {
        if (Vn(e)) {
          let n = Gn(e.sources, t);
          if (n) {
            return n;
          }
        }
      }
    }
  }
  return null;
}
async function Wn(e, t) {
  let n = e.getQueryCache().findAll({
    queryKey: Y()
  }).filter(e => e.state.isInvalidated && e.isActive()).sort((e, t) => t.state.dataUpdatedAt - e.state.dataUpdatedAt).find(({
    state: {
      data: e
    }
  }) => {
    let n = Array.isArray(e) ? e.filter(Hn) : Bn(e) ? e.pages.flatMap(e => Vn(e) ? e.sources : []) : [];
    return n.some(e => e.id === t) || !!Gn(n, t);
  });
  if (!n) {
    return null;
  }
  try {
    await Promise.resolve().then(() => e.refetchQueries({
      queryKey: n.queryKey,
      exact: true,
      type: `active`
    }, {
      cancelRefetch: false,
      throwOnError: true
    }));
  } catch {
    return null;
  }
  return Un(e, t);
}
function Gn(e, t) {
  for (let n of e) {
    if (!Hn(n)) {
      continue;
    }
    let e = n.family_info?.members?.find(e => Hn(e) && e.id === t);
    if (e) {
      return e;
    }
  }
}
function Kn(e) {
  return e.viewer_setup_state?.next_action ?? null;
}
function qn(e) {
  return Kn(e) !== null;
}
function Jn(e) {
  return Kn(e) === `none`;
}
var Yn = `__pipedream`;
var Xn = new Set([`plaid`, `health`, `medical_records`, `wearables`, `function_health`, `apple_healthkit`]);
function Zn(e) {
  if (e.endsWith(Yn)) {
    return `${e.slice(0, -11).trim().toLowerCase().replaceAll(`-`, `_`)}${Yn}`;
  } else {
    return e;
  }
}
function Qn(e) {
  let t = e.access;
  if (t == null) {
    return `none`;
  } else if (t === `usable`) {
    return `usable`;
  } else if (t === `denied_by_policy`) {
    return `denied_by_policy`;
  } else {
    return `disabled_by_org`;
  }
}
function $n(e) {
  let t = Qn(e);
  return t === `usable` || t === `none` && e.org_disabled !== true;
}
function er(e) {
  let t = Qn(e);
  return t !== `none` && t !== `usable`;
}
function tr(e) {
  let t = Qn(e);
  if (t === `disabled_by_org` || t !== `usable` && e.org_disabled === true) {
    return `disabled_by_org`;
  } else if (t === `denied_by_policy`) {
    return `denied_by_policy`;
  } else {
    return null;
  }
}
var nr = [`mcp`, `native_api`];
function rr(e) {
  let t = e.supported_exec_envs;
  if (t == null || t.length === 0) {
    return false;
  } else {
    return !t.some(e => nr.includes(e));
  }
}
function ir(e) {
  return e.is_user_selectable !== false && tr(e) === null;
}
function ar(e) {
  if (dr(e)) {
    return true;
  } else {
    return e.family_info?.members?.some(dr) === true;
  }
}
function or(e, t) {
  let n = Zn(e);
  return t.some(e => {
    let t = lr(e);
    return ir(e) && t?.target_connector_status === `CONNECTED` && t.legacy_source_ids.some(e => Zn(e) === n);
  });
}
function sr(e) {
  return Xn.has(e.id);
}
function cr(e) {
  return `user_connections` in e && !!e.user_connections?.length;
}
function lr(e) {
  if (`migration` in e) {
    return e.migration;
  } else {
    return undefined;
  }
}
function ur(e) {
  if (e.type !== `other` && e.type !== `remote_mcp` || sr(e) || cr(e)) {
    return false;
  } else {
    return e.auth_type === `none` || e.auth_scope === `system`;
  }
}
function dr(e) {
  if (er(e)) {
    return false;
  } else if (sr(e)) {
    return $n(e) && cr(e);
  } else if (qn(e)) {
    return ir(e) && Jn(e);
  } else if (e.auth_type === `none` || e.auth_scope === `system`) {
    return ir(e);
  } else if (e.type === `other` || e.type === `remote_mcp`) {
    return $n(e) && !!e.user_connections?.length;
  } else {
    return ir(e);
  }
}
var X = m();
async function fr(e, t) {
  let {
    data: n,
    response: r,
    error: i
  } = await X.GET(`/rest/sources/${encodeURIComponent(e)}`, t, {
    normalizedPath: `/rest/sources/{source_id}`
  });
  if (i || !n) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch source ${e}`,
      cause: i,
      status: r.status ?? 0
    });
  }
  return n;
}
var pr = {
  getKey: ({
    sourceId: e
  }) => L.makeQueryKey(`/rest/sources`, e),
  getOptions: ({
    reason: e
  }, {
    sourceId: t,
    bypassCache: n = false
  }, r) => ({
    queryKey: pr.getKey({
      sourceId: t
    }),
    queryFn: async r => {
      let i = n ? undefined : r?.client;
      let a = (i ? Un(i, t) ?? (await Wn(i, t)) : null) ?? (await fr(t, e));
      return {
        source: a,
        isAllowed: ir(a),
        isConnected: ar(a)
      };
    },
    ...r
  })
};
async function mr(e, t) {
  let {
    data: n,
    response: r,
    error: i
  } = await X.GET(`/rest/sources/resolve-link/{identifier}`, t, {
    params: {
      path: {
        identifier: e
      }
    }
  });
  if (i || !n) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to resolve connector link`,
      status: r.status ?? 0
    });
  }
  return n;
}
var hr = {
  getKey: ({
    identifier: e
  }) => L.makeQueryKey(`/rest/sources`, e, `resolve-link`),
  getOptions: ({
    reason: e
  }, {
    identifier: t
  }, n) => ({
    queryKey: hr.getKey({
      identifier: t
    }),
    queryFn: async () => {
      let n = await mr(t, e);
      return {
        source: n,
        isAllowed: ir(n),
        isConnected: ar(n)
      };
    },
    ...n
  })
};
async function gr({
  queryClient: e,
  sourceId: t,
  reason: n,
  bypassCache: r = false,
  resolveLink: i = false
}) {
  if (i) {
    return hr.getOptions({
      reason: n
    }, {
      identifier: t
    }).queryFn();
  } else {
    return pr.getOptions({
      reason: n
    }, {
      sourceId: t,
      bypassCache: r
    }).queryFn({
      client: e
    });
  }
}
var _r = m();
var vr = () => L.makeQueryKey(`/rest/plugins/discover`);
async function yr(e, t) {
  let {
    data: n,
    error: r,
    response: i
  } = await _r.GET(`/rest/plugins/discover`, e, {
    params: {
      query: {
        kind: t
      }
    }
  });
  if (r || !n) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch Plugins Discover`,
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
}
var br = {
  getKey: ({
    kind: e
  }) => [...vr(), {
    kind: e
  }],
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: br.getKey(t),
    queryFn: () => yr(e, t.kind),
    ...n
  })
};
var xr = o;
var Sr = o;
var Cr = o;
var wr = o;
var Tr = `connector oauth scopes saved`;
var Er = `connector oauth scope list toggled`;
var Dr = `connector oauth scopes bulk changed`;
var Or = `connector oauth scope toggled`;
var kr = o;
var Ar = o;
var jr = o;
var Mr = o;
var Nr = o;
var Pr = o;
var Fr = o;
var Ir = o;
var Lr = o;
var Rr = o;
var zr = o;
var Br = o;
var Vr = o;
var Hr = o;
var Ur = o;
var Wr = o;
var Gr = o;
var Kr = o;
function qr(e, t, n = true) {
  let {
    track: r
  } = s();
  let i = (0, R.useRef)(false);
  (0, R.useEffect)(() => {
    if (n && !i.current) {
      i.current = true;
      r(Nr({
        name: `connector modal step visited`,
        data: {
          connectorName: e,
          step: t
        }
      }));
    }
  }, [r, e, n, t]);
}
var Jr = o;
var Yr = o;
function Xr() {
  let {
    track: e
  } = s();
  return (0, R.useMemo)(() => ({
    trackAuthFlowStarted: ({
      connectorName: t,
      location: n,
      entryUUID: r
    }) => {
      e(Sr({
        name: `connector auth flow started`,
        data: {
          connectorName: t,
          location: n,
          entryUUID: r
        }
      }));
    },
    trackOAuthScopesSaved: t => {
      e(Rr({
        name: Tr,
        data: t
      }));
    },
    trackSetupMethodSelected: ({
      connectorName: t,
      ownerScope: n,
      authOptionId: r,
      setupMethod: i
    }) => {
      e(zr({
        name: `connector setup method selected`,
        data: {
          connectorName: t,
          ownerScope: n,
          authOptionId: r,
          setupMethod: i
        }
      }));
    },
    trackReauthPromptShown: ({
      connectorName: t,
      location: n
    }) => {
      e(Ir({
        name: `connector reauth prompt shown`,
        data: {
          connectorName: t,
          location: n
        }
      }));
    },
    trackReauthFlowStarted: ({
      connectorName: t,
      location: n
    }) => {
      e(Fr({
        name: `connector reauth flow started`,
        data: {
          connectorName: t,
          location: n
        }
      }));
    },
    trackStateUpdated: ({
      connectorName: t,
      state: n,
      location: r,
      connectionsUUID: i,
      orgId: a,
      sourceId: o
    }) => {
      e(wr({
        name: `connector state updated`,
        data: {
          connectorName: t,
          state: n,
          location: r,
          connectionsUUID: i,
          orgId: a,
          sourceId: o
        }
      }));
    },
    trackDisconnectSelected: t => {
      e(jr({
        name: `connector disconnect selected`,
        data: {
          connectorName: t
        }
      }));
    },
    trackToolsResyncSelected: ({
      connectorName: t
    }) => {
      e(Vr({
        name: `connector tools resync selected`,
        data: {
          connectorName: t
        }
      }));
    },
    trackSampleQuerySelected: ({
      connectorName: t,
      query: n,
      position: r
    }) => {
      e(Hr({
        name: `connector sample query selected`,
        data: {
          connectorName: t,
          query: n,
          position: r
        }
      }));
    },
    trackSkillSelected: ({
      skillUUID: t,
      action: n
    }) => {
      e(Ur({
        name: `connector skill selected`,
        data: {
          skillUUID: t,
          action: n
        }
      }));
    },
    trackConnectorLinkCopied: ({
      connectorName: t,
      sourceId: n,
      connectionStatus: r
    }) => {
      e(Mr({
        name: `connector link copied`,
        data: {
          connectorName: t,
          sourceId: n,
          connectionStatus: r
        }
      }));
    },
    trackThreadUpsellShown: t => {
      e(Br({
        name: `connector thread upsell shown`,
        data: {
          connectorName: t
        }
      }));
    },
    trackToolTypeFilterSelected: ({
      connectorName: t,
      toolType: n
    }) => {
      e(Wr({
        name: `connector tool type filter selected`,
        data: {
          connectorName: t,
          toolType: n
        }
      }));
    },
    trackPermissionsExpanded: t => {
      e(Jr({
        name: `connector permissions expanded`,
        data: t
      }));
    },
    trackPermissionsViewChanged: t => {
      e(Yr({
        name: `connector permissions view changed`,
        data: t
      }));
    },
    trackToolPermissionChanged: t => {
      e(Gr({
        name: `connector tool permission changed`,
        data: t
      }));
    },
    trackToolCategoryPermissionChanged: t => {
      e(Kr({
        name: `connector tool category permission changed`,
        data: t
      }));
    },
    trackProductEnabledChanged: t => {
      e(Ar({
        name: `connector product enabled changed`,
        data: t
      }));
    },
    trackProductSelected: t => {
      e(kr({
        name: `connector product selected`,
        data: t
      }));
    },
    trackFreeTurnAccessDecided: ({
      connectorName: t,
      decision: n,
      treatment: r
    }) => {
      e(Pr({
        name: `free turn connector access decided`,
        data: {
          connectorName: t,
          decision: n,
          treatment: r
        }
      }));
    }
  }), [e]);
}
function Zr(e, t) {
  e?.(Sr({
    name: `connector auth flow started`,
    data: t
  }));
}
function Qr(e, t) {
  e?.(Br({
    name: `connector thread upsell shown`,
    data: {
      connectorName: t
    }
  }));
}
function $r(e, t) {
  e?.(Lr({
    name: `connector migration banner dismissed`,
    data: t
  }));
}
var ei = e => e ? L.makeQueryKey(`/rest/enterprise/user/organization/sources`, e) : L.makeQueryKey(`/rest/enterprise/user/organization/sources`);
var ti = async ({
  reason: e,
  orgUuid: t,
  page: n,
  limit: r,
  search: i,
  sourceType: a,
  enabledFilter: o,
  category: s,
  providerFilter: c
}) => {
  let l = tt(t);
  let {
    data: u,
    error: d,
    response: p
  } = await f.GET(`/rest/enterprise/user/organization/sources`, e, {
    timeoutMs: v(),
    numRetries: 1,
    params: {
      query: {
        ...(n !== undefined && {
          page: n
        }),
        ...(r !== undefined && {
          limit: r
        }),
        ...(i !== undefined && i !== `` && {
          search: i
        }),
        ...(a !== undefined && {
          source_type: a
        }),
        ...(o !== undefined && {
          enabled: o
        }),
        ...(s !== undefined && {
          category: s
        }),
        ...(c !== undefined && {
          provider_filter: c
        }),
        ...(l !== undefined && {
          revision_token: l
        })
      }
    }
  });
  if (d) {
    throw new b(`API_CLIENTS_ERROR`, {
      cause: d,
      status: p.status ?? 0
    });
  }
  return u;
};
var ni = {
  getKey: ({
    page: e,
    limit: t,
    search: n,
    sourceType: r,
    enabledFilter: i,
    category: a,
    providerFilter: o,
    orgUuid: s
  }) => ei({
    page: e,
    limit: t,
    search: n,
    sourceType: r,
    enabled: i,
    category: a,
    providerFilter: o,
    orgUuid: s
  }),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: ni.getKey(t),
    queryFn: () => ti({
      ...t,
      reason: e
    }),
    ...n
  })
};
var ri = `/rest/sources/{source_id}/setup-config/{owner_scope}/{setup_config_id}`;
var ii = async ({
  reason: e,
  sourceId: t,
  ownerScope: n,
  setupConfigId: r
}) => {
  let {
    data: i,
    error: a,
    response: o
  } = await X.GET(ri, e, {
    params: {
      path: {
        source_id: t,
        owner_scope: n,
        setup_config_id: r
      }
    },
    timeoutMs: v()
  });
  if (a) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch setup for source ${t}`,
      status: o.status ?? 0
    });
  }
  return i;
};
function ai(e) {
  return L.makeEphemeralQueryKey(ri, e);
}
var oi = {
  getKey: ({
    sourceId: e,
    ownerScope: t,
    setupConfigId: n
  }) => L.makeEphemeralQueryKey(ri, e, t, n),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: oi.getKey(t),
    queryFn: () => ii({
      ...t,
      reason: e
    }),
    ...n
  })
};
function si(e) {
  return {
    ...(typeof e?.connection_uuid == `string` ? {
      connectionUuid: e.connection_uuid
    } : {}),
    ...(typeof e?.created == `boolean` ? {
      created: e.created
    } : {})
  };
}
var ci = `/rest/sources/{source_id}/setup-config`;
async function li(e, t) {
  await Promise.all([e.invalidateQueries({
    queryKey: ai(t)
  }), e.invalidateQueries({
    queryKey: Y(),
    exact: false
  }), e.invalidateQueries({
    queryKey: vr()
  }), e.invalidateQueries({
    queryKey: U.getKey({})
  }), e.invalidateQueries({
    queryKey: ei()
  })]);
}
function ui({
  sourceId: e,
  reason: t,
  onSaved: n,
  onClose: r,
  onError: i
}) {
  let a = F();
  let {
    trackOAuthScopesSaved: o
  } = Xr();
  return be({
    mutationFn: async ({
      ownerScope: n,
      setupConfigId: r,
      request: i
    }) => {
      let {
        data: a,
        error: o,
        response: s
      } = r == null ? await X.POST(ci, t, {
        params: {
          path: {
            source_id: e
          },
          query: {
            owner_scope: n
          }
        },
        body: i,
        timeoutMs: v()
      }) : await X.PUT(ri, t, {
        params: {
          path: {
            source_id: e,
            owner_scope: n,
            setup_config_id: r
          }
        },
        body: i,
        timeoutMs: v()
      });
      if (o) {
        throw new b(`API_CLIENTS_ERROR`, {
          message: `Failed to save setup for source ${e}`,
          cause: o,
          status: s.status ?? 0
        });
      }
      return a;
    },
    onSuccess: async (t, {
      authOption: i,
      ownerScope: s,
      request: c
    }) => {
      if (i.oauth_scope_selection?.enabled && c.oauth_scopes != null && (s === `individual` || s === `organization`)) {
        o({
          ownerScope: s,
          selectedScopeCount: c.oauth_scopes.length,
          availableScopeCount: i.oauth_scope_selection.options.length
        });
      }
      await li(a, e);
      let l = si(t);
      if (l.connectionUuid !== undefined || l.created !== undefined) {
        await n?.(i, l);
      } else {
        await n?.(i);
      }
      r();
    },
    onError: i
  });
}
function di({
  sourceId: e,
  reason: t,
  ownerScope: n,
  setupConfigId: r,
  enabled: i
}) {
  return I(oi.getOptions({
    reason: t
  }, {
    sourceId: e,
    ownerScope: n,
    setupConfigId: r
  }, {
    enabled: i && n != null && r != null
  }));
}
function fi({
  sourceId: e,
  reason: t,
  onDeleted: n,
  onError: r
}) {
  let i = F();
  return be({
    mutationFn: async ({
      ownerScope: n,
      setupConfigId: r
    }) => {
      let {
        data: i,
        error: a,
        response: o
      } = await X.DELETE(ri, t, {
        params: {
          path: {
            source_id: e,
            owner_scope: n,
            setup_config_id: r
          }
        },
        timeoutMs: v()
      });
      if (a) {
        throw new b(`API_CLIENTS_ERROR`, {
          message: `Failed to delete setup for source ${e}`,
          cause: a,
          status: o.status ?? 0
        });
      }
      return i;
    },
    onSuccess: async () => {
      await li(i, e);
      n();
    },
    onError: r
  });
}
var pi = 14;
var mi = 86400000;
var Z = de({
  blockingDismissLabel: {
    defaultMessage: `Skip`,
    id: `9168d4ec01`
  },
  blockingHeading: {
    defaultMessage: `Reconnect {sourceName} to continue`,
    id: `c908758d7d`
  },
  blockingSubheading: {
    defaultMessage: `You must update your {sourceName} connection to continue this task. Reconnect to restore access to the affected tools.`,
    id: `2cfc144ae4`
  },
  connectLabel: {
    defaultMessage: `Connect`,
    id: `5f91b51880`
  },
  crossSourceConnectHeading: {
    defaultMessage: `Connect {sourceName}`,
    id: `e2697246dc`
  },
  crossSourceConnectSubheading: {
    defaultMessage: `{days,plural,one{Connect within # day to switch to {sourceName}. Your current connection works until then.} other{Connect within # days to switch to {sourceName}. Your current connection works until then.}}`,
    id: `12dff79593`
  },
  crossSourceConnectSubheadingWithoutDeadline: {
    defaultMessage: `Connect to switch to {sourceName}. Your current connection works for now.`,
    id: `011759df8d`
  },
  crossSourceReminderHeading: {
    defaultMessage: `{days,plural,one{Connect {sourceName} within # day} other{Connect {sourceName} within # days}}`,
    id: `12b28e7f28`
  },
  crossSourceReminderHeadingWithoutDeadline: {
    defaultMessage: `Connect {sourceName} soon`,
    id: `de1c8de8e8`
  },
  crossSourceReminderSubheading: {
    defaultMessage: `Connect to avoid an interruption. After the deadline, affected tools will be unavailable until you connect.`,
    id: `b1ced2c3a3`
  },
  crossSourceReminderSubheadingWithoutDeadline: {
    defaultMessage: `Connect {sourceName} now to avoid an interruption. Affected tools will be unavailable until you connect.`,
    id: `153e65b007`
  },
  crossSourceHeading: {
    defaultMessage: `Update your {sourceName} connection`,
    id: `4758b6a07f`
  },
  crossSourceSubheading: {
    defaultMessage: `{days,plural,one{Reconnect within # day to switch to the new {sourceName} connection. Your current connection works until then.} other{Reconnect within # days to switch to the new {sourceName} connection. Your current connection works until then.}}`,
    id: `d548491206`
  },
  crossSourceSubheadingWithoutDeadline: {
    defaultMessage: `Reconnect to switch to the new {sourceName} connection. Your current tools still work for now.`,
    id: `fdacb5d41c`
  },
  dismissLabel: {
    defaultMessage: `Skip`,
    id: `864955debf`
  },
  reconnectLabel: {
    defaultMessage: `Reconnect`,
    id: `b8a4f6d3b5`
  },
  reminderHeading: {
    defaultMessage: `{days,plural,one{Reconnect {sourceName} within # day} other{Reconnect {sourceName} within # days}}`,
    id: `752e25c788`
  },
  reminderHeadingWithoutDeadline: {
    defaultMessage: `Reconnect {sourceName} soon`,
    id: `a8a0141a6e`
  },
  reminderSubheading: {
    defaultMessage: `Reconnect to avoid an interruption. After the deadline, affected tools will be unavailable until you reconnect.`,
    id: `bd55db7a2c`
  },
  reminderSubheadingWithoutDeadline: {
    defaultMessage: `Reconnect now to avoid an interruption. Affected {sourceName} tools will be unavailable until you reconnect.`,
    id: `d64a3bab80`
  },
  sameSourceHeading: {
    defaultMessage: `Reconnect {sourceName} to unlock new tools`,
    id: `d3e18a035f`
  },
  sameSourceSubheading: {
    defaultMessage: `{days,plural,one{We’ve added new capabilities. Reconnect within # day to access them. Your current connection works until then.} other{We’ve added new capabilities. Reconnect within # days to access them. Your current connection works until then.}}`,
    id: `8df020cb25`
  },
  sameSourceSubheadingWithoutDeadline: {
    defaultMessage: `We’ve added new {sourceName} capabilities. Reconnect to access them. Your current connection works for now.`,
    id: `08bfec5803`
  }
});
function hi(e, t, n) {
  if (e === `blocking`) {
    return [Z.blockingHeading, Z.blockingSubheading];
  } else if (t === `crossSourceConnect` && e === `reminder`) {
    return [n ? Z.crossSourceReminderHeading : Z.crossSourceReminderHeadingWithoutDeadline, n ? Z.crossSourceReminderSubheading : Z.crossSourceReminderSubheadingWithoutDeadline];
  } else if (t === `crossSourceConnect`) {
    return [Z.crossSourceConnectHeading, n ? Z.crossSourceConnectSubheading : Z.crossSourceConnectSubheadingWithoutDeadline];
  } else if (e === `reminder`) {
    return [n ? Z.reminderHeading : Z.reminderHeadingWithoutDeadline, n ? Z.reminderSubheading : Z.reminderSubheadingWithoutDeadline];
  } else if (t === `crossSource`) {
    return [Z.crossSourceHeading, n ? Z.crossSourceSubheading : Z.crossSourceSubheadingWithoutDeadline];
  } else {
    return [Z.sameSourceHeading, n ? Z.sameSourceSubheading : Z.sameSourceSubheadingWithoutDeadline];
  }
}
function gi(e) {
  return e.reconnect_deadline_at ?? e.legacy_deprecated_at;
}
function _i(e) {
  return e.reconnect_reminder_starts_at ?? e.reminder_starts_at;
}
function vi(e, t) {
  if (!e) {
    return null;
  }
  let n = new Date(e);
  if (Number.isNaN(n.getTime())) {
    return null;
  } else {
    return t.formatMessage({
      defaultMessage: `Reconnect by {date}.`,
      id: `d5025fb3ea`
    }, {
      date: t.formatDate(n, {
        dateStyle: `medium`,
        timeZone: `UTC`
      })
    });
  }
}
function yi(e, t) {
  return !t && e.is_same_source === false && e.target_connector_status !== `CONNECTED` && e.connected_legacy_source_id != null;
}
function bi(e) {
  return `user_connections` in e && !!e.user_connections?.length;
}
function xi(e, t) {
  return t === `soft_reauth` || e.is_same_source === true || e.requires_target_capabilities === true && e.connected_legacy_source_id == null;
}
function Si(e, t) {
  if (!e) {
    return null;
  }
  let n = new Date(e).getTime();
  if (Number.isNaN(n)) {
    return null;
  } else {
    return Math.max(1, Math.ceil((n - t) / mi));
  }
}
function Ci(e) {
  if (e === `blocking`) {
    return `unavailable`;
  } else {
    return `dismissed`;
  }
}
function wi(e, t, n, r, i = Date.now(), a = true) {
  let o = Pi(t, i) ?? `optional`;
  let s = t.target_connector_status === `CONNECTED` || r === `soft_reauth` && o === `blocking`;
  let c = s ? `optional` : o;
  let l = s ? null : Si(gi(t), i);
  let u = yi(t, a) ? `crossSourceConnect` : xi(t, r) ? `scopeExpansion` : `crossSource`;
  let d = u === `crossSourceConnect` && o === `blocking` ? `blocking` : c;
  let [f, p] = hi(d, u, l != null);
  let m = {
    sourceName: e,
    days: l
  };
  let h = c === `blocking`;
  return {
    heading: n.formatMessage(f, m),
    subheading: n.formatMessage(p, m),
    reconnectLabel: n.formatMessage(u === `crossSourceConnect` && d !== `blocking` ? Z.connectLabel : Z.reconnectLabel),
    dismissLabel: n.formatMessage(h ? Z.blockingDismissLabel : Z.dismissLabel),
    dismissOutcome: Ci(c),
    isBlocking: h
  };
}
function Ti(e) {
  return `migration` in e && e.migration != null;
}
function Ei(e) {
  return Ti(e) && e.id === e.migration.target_source_id;
}
function Di(e) {
  return e.requires_target_capabilities === true || e.is_same_source === true;
}
function Oi(e, t, n = Date.now()) {
  let r = ki(e, t);
  if (r && r.migration.target_connector_status !== `CONNECTED`) {
    if (r.migration.connected_legacy_source_id != null) {
      return r;
    }
    if (Di(r.migration)) {
      if (Fi(r, n) || Li(r, n)) {
        return r;
      } else {
        return undefined;
      }
    }
  }
}
function ki(e, t) {
  let n = Zn(e);
  return t.find(e => Ei(e) ? Zn(e.id) === n || e.migration.legacy_source_ids.some(e => Zn(e) === n) : false);
}
function Ai(e, t, n) {
  return (n === undefined || n === `connect`) && t.connected_legacy_source_id == null && Zn(e) === Zn(t.target_source_id);
}
function ji(e, t, n, r = true, i, a = Date.now()) {
  if (!r || !e) {
    return null;
  }
  let o = ki(e, t);
  let s = o?.migration.target_connector_status === `CONNECTED` ? Ai(e, o.migration, i) ? undefined : o : Oi(e, t, a);
  if (!s) {
    return null;
  }
  let c = wi(s.display_name, s.migration, n, i, a, bi(s));
  return {
    targetConnected: s.migration.target_connector_status === `CONNECTED`,
    title: c.heading,
    description: c.subheading,
    dismissLabel: c.dismissLabel,
    dismissOutcome: c.dismissOutcome,
    isBlocking: c.isBlocking,
    reconnectLabel: c.reconnectLabel,
    targetSourceId: s.migration.target_source_id,
    iconUrl: s.icon_url || undefined
  };
}
function Mi(e) {
  return Ei(e) && e.migration.target_connector_status === `OUTDATED`;
}
function Ni(e) {
  let t = gi(e);
  if (!t) {
    return null;
  }
  let n = new Date(t).getTime();
  if (Number.isNaN(n)) {
    return null;
  }
  let r = _i(e);
  let i = r ? new Date(r).getTime() : NaN;
  return {
    cutoff: n,
    reminderStartsAt: Number.isNaN(i) ? n - (e.reminder_window_days ?? pi) * mi : i
  };
}
function Pi(e, t = Date.now()) {
  if (e.reconnect_enforcement_state != null) {
    return e.reconnect_enforcement_state;
  }
  let n = Ni(e);
  if (n == null) {
    return null;
  } else if (t >= n.cutoff) {
    return `blocking`;
  } else if (t >= n.reminderStartsAt) {
    return `reminder`;
  } else {
    return `optional`;
  }
}
function Fi(e, t = Date.now()) {
  if (Mi(e)) {
    if (Di(e.migration)) {
      return (e.migration.required_capabilities?.length ?? 0) > 0 || (e.migration.capability_gated_tool_names?.length ?? 0) > 0;
    } else {
      return !gi(e.migration) || Pi(e.migration, t) !== `optional`;
    }
  } else {
    return false;
  }
}
function Ii(e, t = Date.now()) {
  return Fi(e, t) || Mi(e) && xi(e.migration);
}
function Li(e, t = Date.now()) {
  if (!Ei(e)) {
    return false;
  }
  let {
    migration: n
  } = e;
  if (n.target_connector_status === `CONNECTED` || n.target_connector_status !== `OUTDATED` && n.connected_legacy_source_id == null) {
    return false;
  } else {
    return Pi(n, t) === `blocking`;
  }
}
var Ri = [`https://mcp.datadoghq.com/v1/mcp`, `https://mcp.datadoghq.com/api/unstable/mcp-server/mcp`];
function zi(e, t = []) {
  if (e.auth_scope !== `individual` || !(`user_connections` in e)) {
    return dr(e);
  } else {
    return dr({
      ...e,
      user_connections: e.user_connections?.filter(n => n.has_required_scopes !== false && !t.some(t => t.name === e.id && t.connection_uuid === n.connection_uuid && !t.connected))
    });
  }
}
function Bi(e, t) {
  let n = e.viewer_setup_state?.effective_auth_option?.auth_scope ?? e.auth_scope;
  return t && n === `organization` && (e.access == null || e.access === `usable` || e.access === `disabled_by_org`);
}
function Vi(e) {
  if (Li(e)) {
    return true;
  } else if (Fi(e)) {
    return Di(e.migration) && Pi(e.migration) === `reminder` || !gi(e.migration);
  } else {
    return false;
  }
}
function Hi(e) {
  let t = e.setup_descriptor?.auth_options.find(e => e.auth_option_id === `oauth`);
  if (e.id !== `datadog` || e.viewer_setup_state?.next_action !== `configure` || e.viewer_setup_state.configurable_owner_scopes?.includes(`individual`) !== true || t?.auth_type !== `oauth` || !t.owner_scopes.includes(`individual`) || t.supports_dynamic_client_registration !== true) {
    return null;
  }
  let n = new Set(t.setup_requirements.find(e => e.key === `mcp_server_url`)?.options?.map(e => e.value));
  return Ri.find(e => n.has(e)) ?? null;
}
function Ui(e) {
  return Hi(e) !== null;
}
function Wi(e) {
  return e.viewer_setup_state?.configurable_owner_scopes?.includes(`individual`) === true && e.setup_descriptor?.auth_options.some(e => e.auth_type === `api_key` && e.owner_scopes.includes(`individual`)) === true;
}
async function Gi(e, t, n) {
  let {
    error: r,
    response: i
  } = await X.POST(`/rest/sources/{source_id}/setup-config`, t, {
    params: {
      path: {
        source_id: `datadog`
      },
      query: {
        owner_scope: `individual`
      }
    },
    body: {
      auth_option_id: `oauth`,
      config_values: {
        mcp_server_url: {
          type: `url`,
          value: n
        }
      },
      force_dynamic_client_registration: true
    },
    timeoutMs: v()
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to configure connector`,
      status: i.status
    });
  }
  await li(e, `datadog`);
}
function Ki(e, t, n, r = false) {
  return {
    queryKey: pr.getKey({
      sourceId: t
    }),
    queryFn: () => gr({
      queryClient: e,
      sourceId: t,
      reason: n,
      bypassCache: r
    }),
    retry: false,
    ...(r ? {
      staleTime: 0
    } : {})
  };
}
var qi = new WeakMap();
function Ji(e) {
  let t = e.getQueryCache().findAll({
    queryKey: Y()
  });
  let n = qi.get(e);
  if (n?.states.length === t.length && t.every((e, t) => e.state === n.states[t])) {
    return n.sources;
  }
  let r = new Map();
  [...t].sort((e, t) => e.state.dataUpdatedAt - t.state.dataUpdatedAt).forEach(({
    state: e
  }) => {
    let t = e.data;
    (Array.isArray(t) ? t : t?.pages?.flatMap(e => e.sources ?? []) ?? (t?.source ? [t.source] : t?.id ? [t] : [])).forEach(e => {
      r.set(e.id, e);
      e.family_info?.members?.forEach(e => r.set(e.id, e));
    });
  });
  let i = [...r.values()];
  qi.set(e, {
    states: t.map(e => e.state),
    sources: i
  });
  return i;
}
function Yi(e, t) {
  if (t.some(t => t.id === e)) {
    return;
  }
  let n = Zn(e);
  let r = t.filter(e => `migration` in e && e.migration?.legacy_source_ids.some(e => Zn(e) === n));
  return r.find(t => or(e, [t])) ?? r[0];
}
var Xi = Object.freeze({
  status: `loading`,
  connected: false,
  canDisconnect: false,
  reauth: false,
  reconnect: false,
  accounts: [],
  available: false,
  nextAction: null,
  error: null,
  disabledReason: null,
  pending: null,
  revision: 0
});
function Zi(e) {
  let t = i(() => ({
    records: {},
    ids: []
  }));
  let n = new Map();
  let r = new Map();
  let a = new Set();
  let o = new Map();
  let s = 0;
  let c = (e, r) => {
    let i = r.filter(e => e.trim().length > 0);
    if (i.length) {
      n.set(e, i);
    } else {
      n.delete(e);
    }
    let a = [...new Set([...n.values()].flat())].sort();
    let o = t.getState().ids;
    if (o.length !== a.length || !o.every((e, t) => e === a[t])) {
      t.setState({
        ids: a
      });
    }
  };
  let l = e => {
    if (!e.trim()) {
      return;
    }
    let n = r.get(e);
    t.setState(({
      records: t
    }) => ({
      records: {
        ...t,
        [e]: {
          ...(t[e] ?? Xi),
          pending: n?.action ?? null,
          ...(n ? {
            error: null
          } : {})
        }
      }
    }));
  };
  let u = (e, n) => {
    if (n.connected || n.status === `blocked` || n.status === `missing`) {
      a.delete(e);
    }
    let r = t.getState().records[e];
    let i = _e(r, {
      ...n,
      ...(a.has(e) && n.status !== `error` ? {
        status: `ready`,
        connected: true,
        available: true,
        nextAction: `none`
      } : {}),
      pending: r?.pending ?? null,
      revision: (r?.revision ?? 0) + (n.status === `missing` && r?.status !== `missing` && r?.connected ? 1 : 0),
      error: o.has(e) ? o.get(e) : n.error
    });
    if (i !== r) {
      t.setState(({
        records: t
      }) => ({
        records: {
          ...t,
          [e]: i
        }
      }));
    }
  };
  let d = (e, n, r) => {
    a.delete(e);
    t.setState(({
      records: t
    }) => {
      let i = t[e] ?? Xi;
      let a = i.accounts.filter(e => e !== n);
      return {
        records: {
          ...t,
          [e]: {
            ...i,
            accounts: a,
            canDisconnect: r ?? i.canDisconnect,
            connected: i.connected && a.length > 0,
            nextAction: a.length === 0 && i.nextAction === `none` ? `connect` : i.nextAction,
            revision: i.revision + 1
          }
        }
      };
    });
  };
  let f = (e, t) => {
    if (t && !e.signals.has(t)) {
      e.signals.add(t);
      t.addEventListener(`abort`, e.cancel, {
        once: true
      });
      if (t.aborted) {
        e.cancel();
      }
    }
    return e.result;
  };
  let p = (n, i) => {
    if (e?.aborted || n.options.signal?.aborted) {
      return Promise.resolve({
        status: `cancelled`
      });
    }
    let d = n.action === `connect` ? n.options : undefined;
    let p = !!d?.request?.url || !!d?.request?.mergeToken;
    if (!n.id.trim() && !p) {
      return Promise.resolve({
        status: `failed`,
        error: Error(`Missing connector ID`)
      });
    }
    if (d && (d.request && (d.owner || d.capability) || d.owner && (d.intent || d.capability) || d.capability && (n.id !== `slack_direct` || d.intent))) {
      return Promise.resolve({
        status: `blocked`
      });
    }
    let m = n.context.group ?? n.caller;
    let h = JSON.stringify([d?.request?.id, d?.request?.scope, d?.intent, d?.owner, d?.capability]);
    let g = r.get(n.id);
    if (g?.action === `connect` && n.action === `connect` && m !== undefined && g.group === m) {
      if (g.identity === h) {
        return f(g, n.options.signal);
      }
      g.cancel();
    }
    if (r.has(n.id) || n.action === `connect` && [...r.values()].some(e => e.action === `connect`)) {
      return Promise.resolve({
        status: `busy`
      });
    }
    let _ = s;
    let v = new AbortController();
    let y = Symbol();
    let b;
    let x = new Promise(e => {
      b = e;
    });
    let S = {
      id: n.id,
      action: n.action,
      controller: v,
      settle: b,
      result: x,
      group: m,
      identity: h,
      signals: new Set(),
      cancel: () => {
        v.abort();
        if (S.action === `connect`) {
          if (r.get(n.id) === S) {
            r.delete(n.id);
          }
          c(y, []);
          if (s === _) {
            l(n.id);
          }
          b({
            status: `cancelled`
          });
        }
      }
    };
    S.result = x.then(e => {
      if (e.status === `cancelled`) {
        v.abort();
      }
      if (r.get(n.id) === S) {
        if ((e.status === `failed` || e.status === `unverified` || e.status === `partial`) && e.error !== undefined) {
          o.set(n.id, e.error);
          if (n.id.trim()) {
            u(n.id, t.getState().records[n.id] ?? Xi);
          }
        }
        if (e.status === `connected` && e.authenticated && n.id.trim() && !v.signal.aborted && !t.getState().records[n.id]?.connected && t.getState().records[n.id]?.status !== `blocked`) {
          a.add(n.id);
          u(n.id, t.getState().records[n.id] ?? Xi);
        }
        if ((e.status === `disconnected` || e.status === `partial`) && a.delete(n.id)) {
          u(n.id, {
            ...(t.getState().records[n.id] ?? Xi),
            connected: false
          });
        }
      }
      return e;
    }).finally(() => {
      S.signals.forEach(e => e.removeEventListener(`abort`, S.cancel));
      if (r.get(n.id) === S) {
        r.delete(n.id);
      }
      c(y, []);
      if (s === _) {
        l(n.id);
      }
    });
    r.set(n.id, S);
    o.delete(n.id);
    c(y, [n.id]);
    l(n.id);
    f(S, n.options.signal);
    if (v.signal.aborted) {
      return S.result;
    }
    let C = {
      ...n,
      options: {
        ...n.options,
        signal: v.signal
      }
    };
    try {
      Promise.resolve(i(C)).then(b, e => b({
        status: `failed`,
        error: e
      }));
    } catch (e) {
      b({
        status: `failed`,
        error: e
      });
    }
    return S.result;
  };
  let m = () => {
    s++;
    r.forEach(({
      controller: e,
      settle: t
    }) => {
      e.abort();
      t({
        status: `cancelled`
      });
    });
    r.clear();
    a.clear();
    o.clear();
    t.setState({
      records: {}
    });
  };
  e?.addEventListener(`abort`, m, {
    once: true
  });
  return {
    store: t,
    observe: c,
    update: u,
    disconnected: d,
    execute: p,
    reset: m
  };
}
var Qi = new WeakMap();
function $i(e, t) {
  let n = Qi.get(e);
  if (!n) {
    n = new Map();
    Qi.set(e, n);
  }
  let r = n.get(t);
  if (!r) {
    r = Zi(typeof t == `string` ? undefined : t);
    n.set(t, r);
  }
  return r;
}
function ea() {
  let e = F();
  let {
    session: t,
    signal: n
  } = S();
  return $i(e, n ?? t?.user?.id ?? `anonymous`);
}
var ta = m();
var na = `/rest/computer/menu`;
var ra = 300000;
var ia = 600000;
async function aa({
  collectionUuid: e,
  cursor: t,
  limit: n = 100,
  query: r,
  sideChatAvailable: i = false,
  localBrowserAvailable: a = false,
  localBrowserInstallable: o = false
}, s, c) {
  let {
    data: l,
    error: u,
    response: d
  } = await ta.GET(na, s, {
    params: {
      query: {
        collection_uuid: e,
        cursor: t,
        limit: n,
        query: r,
        side_chat_available: i,
        fork_available: true,
        terminal_available: true,
        menu_pages_available: true,
        local_browser_available: a,
        local_browser_installable: o
      }
    },
    headers: c
  });
  if (u || !l) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch computer menu`,
      cause: u,
      status: d.status ?? 0
    });
  }
  return l;
}
var oa = () => L.makeQueryKey(na);
var sa = {
  getKey: ({
    limit: e = 100,
    collectionUuid: t,
    locale: n,
    query: r,
    sideChatAvailable: i = false,
    localBrowserAvailable: a = false,
    localBrowserInstallable: o = false
  }) => L.makeQueryKey(na, e, t, n, r, i, ...(a ? [a] : []), ...(o ? [`local-browser-installable`] : [])),
  getOptions: ({
    reason: e
  }, {
    collectionUuid: t,
    limit: n = 100,
    locale: r,
    query: i,
    sideChatAvailable: a = false,
    localBrowserAvailable: o = false,
    localBrowserInstallable: s = false
  }, {
    enabled: c = true,
    ...l
  } = {}) => {
    let u = r ? {
      "accept-language": r
    } : undefined;
    return {
      queryKey: sa.getKey({
        limit: n,
        collectionUuid: t,
        locale: r,
        query: i,
        sideChatAvailable: a,
        localBrowserAvailable: o,
        localBrowserInstallable: s
      }),
      queryFn: ({
        pageParam: r
      }) => aa({
        collectionUuid: t,
        cursor: r,
        limit: n,
        query: i,
        sideChatAvailable: a,
        localBrowserAvailable: o,
        localBrowserInstallable: s
      }, e, u),
      getNextPageParam: e => e.next_cursor ?? undefined,
      initialPageParam: null,
      enabled: c,
      staleTime: ra,
      gcTime: ia,
      ...l
    };
  }
};
var ca = [`guided-flow`, `business_review`, `setup`];
var la = `/rest/skills`;
var ua = () => L.makeQueryKey(`/rest/skills`);
var da = () => L.makeQueryKey(`/rest/skills/selectable`);
var fa = e => e.split(`?`)[0] ?? e;
var pa = (e, t, n) => L.makeQueryKey(`skill-file-entry`, fa(e), t, n);
async function ma(e) {
  await Promise.all([e.invalidateQueries({
    queryKey: U.getKey({})
  }), e.invalidateQueries({
    queryKey: vr()
  }), e.invalidateQueries({
    queryKey: Y()
  }), e.invalidateQueries({
    queryKey: ca
  }), e.invalidateQueries({
    queryKey: dt.getKey({})
  }), e.invalidateQueries({
    queryKey: ct()
  })]);
  await Promise.all([e.invalidateQueries({
    queryKey: ua()
  }), e.invalidateQueries({
    queryKey: da()
  }), e.invalidateQueries({
    queryKey: oa()
  })]);
}
var ha = `connector-insufficient-scopes`;
var ga = 8;
var _a = `vercel`;
var va = e => e instanceof q && e.errorCode === `insufficient_scopes`;
function ya() {
  let {
    openToast: e
  } = W();
  let {
    $t: t
  } = N();
  let {
    track: n
  } = s();
  return (0, R.useCallback)(({
    connectorName: r,
    retry: i
  }) => {
    let a = r === _a;
    let o = t(a ? {
      defaultMessage: `Vercel didn't give Perplexity access to a team.`,
      id: `3f28275dae`
    } : {
      defaultMessage: `Google didn't give Perplexity the access it needs.`,
      id: `4db15105aa`
    });
    let s = t(a ? {
      defaultMessage: `Connect again, choose your team, and select All projects.`,
      id: `2d2d79068a`
    } : {
      defaultMessage: `Connect again and tick every box on Google's screen.`,
      id: `c89d66e5b9`
    });
    if (!i) {
      e({
        message: o,
        messageLineClamp: 3,
        description: s,
        descriptionLineClamp: 3,
        variant: `error`,
        timeoutSeconds: ga,
        dedupKey: ha,
        ctaText: undefined,
        ctaOnClick: undefined,
        onClose: undefined
      });
      return;
    }
    let c = e({
      message: o,
      messageLineClamp: 3,
      description: s,
      descriptionLineClamp: 3,
      variant: `error`,
      timeoutSeconds: null,
      dedupKey: ha,
      onClose: ({
        reason: e
      }) => {
        i.signal?.removeEventListener(`abort`, l);
        if (e !== `cta`) {
          i.onDismiss?.();
        }
      },
      ctaText: t({
        defaultMessage: `Try again`,
        id: `d59401f920`
      }),
      ctaOnClick: () => {
        n(Cr({
          name: `connector auth retry selected`,
          data: {
            connectorName: r,
            surface: i.surface,
            reason: `insufficient_scopes`
          }
        }));
        i.run();
      }
    });
    let l = () => c.closeToast();
    if (i.signal?.aborted) {
      l();
    } else {
      i.signal?.addEventListener(`abort`, l, {
        once: true
      });
    }
  }, [t, e, n]);
}
var ba = 0;
var xa = t(e => ({
  lastEvent: null,
  emit: t => e({
    lastEvent: {
      ...t,
      id: ++ba
    }
  })
}));
var Sa = e => xa.getState().emit(e);
var Ca = {
  GCAL_CONNECT: `gcal_connect`,
  CONNECTOR_COMPLETE: `connector_complete`
};
var wa = `connector_error`;
var Ta = {
  UPSELL_CONNECTOR: `upsell-connector-channel`
};
var Ea = {
  GCAL: `gcal`,
  OUTLOOK: `outlook`,
  GOOGLE_DRIVE: `google_drive`,
  ONEDRIVE: `onedrive`,
  SHAREPOINT: `sharepoint`,
  DROPBOX: `dropbox`,
  BOX: `box`,
  NOTION: `notion`,
  FACTSET: `factset`
};
function Da(e, t) {
  let n = (0, R.useRef)(e);
  n.current = e;
  let {
    session: r
  } = S();
  let i = r?.user?.id ? `pplx.neoOnboardingGmail:${r.user.id}` : ``;
  let a = C();
  let o = y();
  let s = T();
  let l = F();
  let u = ea();
  let d = ya();
  let f = (0, R.useRef)(``);
  let p = (0, R.useRef)(undefined);
  let m = a?.get(`connector_auth`) === `complete`;
  let h = a?.get(wa);
  (0, R.useEffect)(() => {
    let e = new AbortController();
    p.current = e;
    return () => {
      e.abort();
      f.current = ``;
    };
  }, [t, s, u]);
  (0, R.useEffect)(() => {
    if (!t || s !== `/onboarding` || !i || !m || f.current === i) {
      return;
    }
    f.current = i;
    Sa({
      sourceId: `gcal`
    });
    let e = p.current?.signal;
    if (h === `insufficient_scopes`) {
      d({
        connectorName: `gcal`,
        retry: {
          surface: `modal`,
          signal: e,
          run: () => {
            if (!e?.aborted) {
              u.execute({
                action: `connect`,
                id: `gcal`,
                options: {
                  intent: `reauth`,
                  signal: e
                },
                context: {
                  entryPoint: `onboarding-handoff`,
                  instrumentation: {
                    location: `neo_onboarding`,
                    reason: `neo-onboarding-gmail`
                  }
                }
              }, e => e.action === `connect` ? n.current(e.id, e.options, e.context) : Promise.resolve({
                status: `blocked`
              }));
            }
          }
        }
      });
    }
    ma(l).catch(e => {
      c.error(`Failed to refresh connectors after onboarding consent`, e);
    });
    let r = D.getItem(i);
    if (r !== null) {
      o.replace(r ? `/onboarding?${r}` : `/onboarding`, `connectors-sdk`);
    }
  }, [l, t, h, i, s, m, o, u, d]);
  return (0, R.useCallback)((e = false) => !!i && (D.getItem(i) === null ? D.setItem(i, a?.toString() ?? ``) : e), [i, a]);
}
var Oa = {
  factset: `FACTSET`,
  crunchbase: `UNKNOWN`,
  google_drive: `GOOGLE_DRIVE`,
  gcal: `GCAL`,
  onedrive: `ONEDRIVE`,
  sharepoint: `SHAREPOINT`,
  wiley: `WILEY`,
  dropbox: `DROPBOX`,
  box: `BOX`,
  edgar: `UNKNOWN`,
  outlook: `OUTLOOK`,
  linear: `LINEAR`,
  linear_alt: `LINEAR_ALT`,
  notion_mcp: `NOTION_MCP`,
  slack: `SLACK`,
  github_mcp_direct: `GITHUB_MCP_DIRECT`,
  asana_mcp_direct: `ASANA_MCP_DIRECT`,
  asana_mcp_merge: `ASANA_MCP_MERGE`,
  atlassian_mcp_direct: `ATLASSIAN_MCP_DIRECT`,
  slack_direct: `SLACK_DIRECT`,
  jira_mcp_merge: `JIRA_MCP_MERGE`,
  confluence_mcp_merge: `CONFLUENCE_MCP_MERGE`,
  microsoft_teams_mcp_merge: `MICROSOFT_TEAMS_MCP_MERGE`,
  wiley_mcp_cashmere: `WILEY`,
  cbinsights_mcp_cashmere: `UNKNOWN`,
  pitchbook_mcp_cashmere: `UNKNOWN`,
  statista_mcp_cashmere: `UNKNOWN`,
  zoom: `ZOOM`,
  apple_healthkit: `APPLE_HEALTHKIT`,
  medical_records: `MEDICAL_RECORDS`,
  wearables: `WEARABLES`,
  plaid: `PLAID`,
  function_health: `FUNCTION_HEALTH`,
  openrouter: `UNKNOWN`,
  onepassword: `ONEPASSWORD`
};
function ka(e) {
  return Oa[e];
}
function Aa(e) {
  switch (e) {
    case `google_drive`:
    case `dropbox`:
    case `sharepoint`:
      return e;
    default:
      return `other_connectors`;
  }
}
function ja(e) {
  switch (e?.name) {
    case `google_drive`:
    case `onedrive`:
    case `sharepoint`:
    case `dropbox`:
      return e.picker_credentials?.client_id != null;
    case `box`:
      return e.picker_credentials?.api_key != null;
    default:
      return false;
  }
}
function Ma(e) {
  return e?.auth_type === `none` && e.auth_scope === `system` && e.source_scope === `global`;
}
var Na = `plaid`;
function Pa(e) {
  return e?.auth_type === `none`;
}
function Fa(e) {
  return e.id !== Na && !Pa(e);
}
function Ia(e) {
  return (e.auth_type === `oauth` || e.auth_type === `api_key`) && e.auth_scope !== `system` && e.is_premium !== true;
}
function La(e) {
  return e.icon_url?.trim() || e.family_info?.family_icon_url?.trim() || (oe(e.id) ? re(e.id) : null);
}
function Ra(e) {
  if (typeof e == `object` && e) {
    return e;
  } else {
    return null;
  }
}
function za(e) {
  return Ra(e)?.is_premium === true;
}
function Ba(e) {
  let t = Ra(e)?.family_info;
  if (Array.isArray(t?.members)) {
    return t.members;
  } else {
    return [];
  }
}
function Va(e) {
  return Ma(e) || Ha(e) || e?.auth_scope === `system` && ur(e) && ar(e);
}
function Ha(e) {
  return za(e) || Ba(e).some(za);
}
var Ua = `connector`;
function Wa(e, t) {
  let n = e.get(Ua);
  if (t.includes(n)) {
    return n;
  } else {
    return null;
  }
}
function Ga(e) {
  Se({
    [Ua]: e ?? undefined
  });
}
function Ka(e) {
  return [`health`, `medical_records`, `wearables`, `function_health`, `apple_healthkit`].includes(e);
}
function qa(e, t = false) {
  if ((e.viewer_setup_state?.effective_auth_option?.auth_scope ?? e.auth_scope) === `individual` && `user_connections` in e) {
    return (e.user_connections ?? []).filter(e => !t || e.has_required_scopes !== false).map(e => e.connection_uuid);
  } else {
    return [];
  }
}
function Ja(e, t) {
  if (e.status !== `active` && e.status !== `syncing`) {
    return false;
  }
  switch (t) {
    case `health`:
      return true;
    case `medical_records`:
      return e.provider_type === `medical_records`;
    case `wearables`:
      return e.provider_type === `wearables` && e.device_restriction !== `ios`;
    case `apple_healthkit`:
    case `function_health`:
      return e.id === t;
    default:
      return false;
  }
}
function Ya({
  id: e,
  source: t,
  settings: n,
  health: r,
  admin: i = false,
  alias: a = false
}) {
  let o = {
    status: `loading`,
    connected: false,
    canDisconnect: false,
    reauth: false,
    reconnect: false,
    accounts: [],
    available: false,
    nextAction: null,
    error: null,
    disabledReason: null
  };
  let s = t.error instanceof b && t.error.status === 404;
  let c = s ? undefined : t.data;
  if (t.error && (!s || a)) {
    return {
      ...o,
      status: `error`,
      error: t.error
    };
  }
  if (!c && !s) {
    return o;
  }
  if (c && a) {
    let t = ir(c);
    return {
      ...o,
      status: t ? `ready` : `blocked`,
      available: t,
      connected: or(e, [c]),
      disabledReason: tr(c),
      nextAction: `none`
    };
  }
  let l = n.error ? [] : n.data?.filter(t => t.name === e) ?? [];
  if (c) {
    o.canDisconnect = Fa(c) && qa(c).length > 0;
    o.accounts = qa(c, true).filter(e => !l.some(t => t.connection_uuid === e && !t.connected));
    o.reauth = Mi(c);
    o.reconnect = Vi(c);
    o.nextAction = Kn(c);
    o.disabledReason = tr(c) ?? (o.nextAction === `ask_admin` || o.nextAction === `contact_support` ? o.nextAction : o.nextAction === `configure` && !i && (!c.viewer_setup_state?.configurable_owner_scopes?.includes(`individual`) || !c.setup_descriptor?.auth_options.some(e => e.owner_scopes.includes(`individual`))) ? `ask_admin` : null);
    if (!$n(c)) {
      return {
        ...o,
        status: `blocked`
      };
    }
    o.connected = zi(c, l);
    o.status = `ready`;
    o.available = true;
    if (o.connected) {
      o.nextAction = `none`;
    } else if (o.nextAction === null || Ui(c) || o.nextAction === `configure` && Wi(c)) {
      o.nextAction = `connect`;
    }
    if (Kn(c) !== null || o.connected || qa(c).length > 0) {
      return o;
    }
  }
  let u = !r.error && (r.data?.some(t => Ja(t, e)) ?? false);
  if (!c || qa(c).length === 0) {
    o.accounts = [...new Set([...o.accounts, ...l.flatMap(e => e.connected && e.connection_uuid ? [e.connection_uuid] : [])])];
  }
  o.connected = l.some(e => e.connected) || u;
  if (o.connected) {
    return {
      ...o,
      status: `ready`,
      available: true,
      nextAction: `none`
    };
  }
  let d = n.pending || Ka(e) && r.pending;
  let f = n.error || (Ka(e) ? r.error : null);
  if (f) {
    return {
      ...o,
      status: `error`,
      error: f,
      nextAction: null
    };
  } else if (d) {
    return {
      ...o,
      status: `loading`,
      nextAction: null
    };
  } else {
    return {
      ...o,
      available: !!c || !!l.length || e === `health` && !!r.data,
      nextAction: c || l.length || e === `health` && r.data ? `connect` : null,
      status: c || l.length || e === `health` && r.data ? `ready` : `missing`
    };
  }
}
var Xa = `/rest/health-assistant/landing-page/activity-logs`;
var Za = `/rest/health-assistant/landing-page/biomarkers`;
var Qa = `/rest/health-assistant/landing-page/dashboard`;
var $a = `/rest/health-assistant/landing-page/fitness`;
var eo = `/rest/health-assistant/landing-page/insights`;
var to = `/rest/health-assistant/landing-page/explore-next`;
var no = `/rest/health-assistant/landing-page/explore-topic-suggestions`;
var ro = `/rest/connectors/medical_records/terms-of-service`;
var io = `/rest/connectors/medical_records/user-profile`;
var ao = `/rest/health-assistant/landing-page/onboarding-status`;
var oo = `/rest/health-assistant/provider-connections`;
var so = `/rest/health-assistant/provider-connections/search`;
var Q = m();
var co = {
  getKey: ({
    health_provider_type: e
  }) => {
    let t = Object.values({
      health_provider_type: e
    }).filter(String);
    if (t.length > 0) {
      return L.makeQueryKey(oo, ...t);
    } else {
      return L.makeQueryKey(oo);
    }
  },
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: co.getKey(r),
    queryFn: async () => {
      let {
        health_provider_type: i
      } = r;
      let a = {
        health_provider_type: i
      };
      let {
        data: o,
        error: s,
        response: c
      } = await Q.GET(oo, e, {
        timeoutMs: v(),
        numRetries: n,
        params: {
          query: a
        },
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (s) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: s,
          status: c.status ?? 0
        });
      }
      return o;
    },
    ...i
  })
};
var lo = () => L.makeQueryKey(oo);
var uo = e => async () => {
  let {
    data: t,
    error: n
  } = await Q.GET(oo, `verifyHealthConnectionStatus`, {
    timeoutMs: v(),
    params: {
      query: {
        health_provider_type: e
      }
    }
  });
  if (n) {
    throw n;
  }
  return t;
};
async function fo(e, t) {
  await e.invalidateQueries({
    predicate: L.predicateForKeys([oo])
  });
  let n = e.fetchQuery({
    queryKey: co.getKey({
      health_provider_type: `wearables`
    }),
    queryFn: uo(`wearables`),
    staleTime: 0
  });
  let r = t ? e.fetchQuery({
    queryKey: co.getKey({
      health_provider_type: `medical_records`
    }),
    queryFn: uo(`medical_records`),
    staleTime: 0
  }) : Promise.resolve(undefined);
  let [i, a] = await Promise.all([n, r]);
  return [...(i?.connections ?? []), ...(a?.connections ?? [])].some(e => e.status === `active` || e.status === `syncing`);
}
var po = 40;
var mo = ({
  searchQuery: e,
  limit: t,
  noLimit: n,
  catalogMode: r,
  excludeIneligible: i,
  groupByFamily: a,
  ...o
}) => {
  let s = n ? true : undefined;
  return {
    ...o,
    search: e && e.length >= 1 ? e : undefined,
    noLimit: s,
    limit: s ? undefined : t,
    catalogMode: r || undefined,
    excludeIneligible: i || undefined,
    groupByFamily: a || undefined
  };
};
var ho = {
  getKey: e => {
    let {
      search: t,
      limit: n,
      filterBy: r,
      noLimit: i,
      category: a,
      popular: o,
      custom: s,
      catalogMode: c,
      excludeIneligible: l,
      groupByFamily: u,
      productSurface: d,
      supportedExecEnvs: f
    } = mo(e);
    return L.makeQueryKey(`/rest/sources`, t, n, r, i, a, o, s, c, l, u, d, f);
  },
  getOptions: ({
    reason: e
  }, t, n) => {
    let r = {
      ...t,
      limit: t.limit ?? po
    };
    let {
      search: i,
      limit: a,
      filterBy: o,
      noLimit: s,
      category: c,
      popular: l,
      custom: u,
      catalogMode: d,
      excludeIneligible: f,
      groupByFamily: p,
      productSurface: m,
      supportedExecEnvs: h
    } = mo(r);
    return {
      queryKey: ho.getKey(r),
      queryFn: async ({
        pageParam: t
      }) => {
        let {
          data: n,
          response: r,
          error: g
        } = await X.GET(`/rest/sources`, e, {
          params: {
            query: {
              search: i,
              cursor: t ?? undefined,
              limit: a,
              filter_by: o,
              no_limit: s,
              category: c,
              popular: l,
              custom: u,
              use_catalog: d,
              exclude_ineligible: f,
              group_by_family: p,
              product_surface: m,
              supported_exec_envs: h?.join(`,`)
            }
          }
        });
        if (g || !n) {
          throw new b(`API_CLIENTS_ERROR`, {
            message: `Failed to fetch sources`,
            cause: g,
            status: r.status ?? 0
          });
        }
        return n;
      },
      getNextPageParam: e => e?.next_cursor ?? undefined,
      initialPageParam: null,
      placeholderData: ge,
      ...n
    };
  }
};
var go = e => e ? [`medical_records`, `wearables`] : [`wearables`];
var _o = e => go(e).map(e => L.makeQueryKey(oo, e));
function vo(e, t, n) {
  let r = U.getKey({
    skipConnectorPickerCredentials: true
  });
  return {
    queryKey: r,
    queryFn: () => Tt({
      reason: t,
      headers: n ? {
        "accept-language": n
      } : undefined,
      skipConnectorPickerCredentials: true,
      previous: e.getQueryData(r)
    }),
    meta: {
      skipPersistence: true
    }
  };
}
function yo(e, t, n) {
  let r = t => {
    let n = e.getQueryState(t);
    return {
      data: n?.data,
      pending: !n || n.status === `pending`,
      error: n?.error
    };
  };
  let i = Ji(e);
  let a = new Map(i.map(e => [e.id, e]));
  let o = r(U.getKey({
    skipConnectorPickerCredentials: true
  }));
  let s = _o(n).map(t => e.getQueryState(t));
  return e => {
    let n = a.get(e) ?? Yi(e, i);
    let c = r(pr.getKey({
      sourceId: n?.id ?? e
    }));
    return {
      admin: t,
      id: e,
      alias: !!n && n.id !== e,
      source: {
        ...c,
        data: n
      },
      settings: {
        ...o,
        data: o.data?.connectors.connectors
      },
      health: {
        data: s.some(e => e?.data) ? s.flatMap(e => e?.data?.connections ?? []) : undefined,
        pending: s.some(e => e?.status === `pending` && e.fetchStatus === `fetching`),
        error: s.find(e => e?.error)?.error
      }
    };
  };
}
function bo(e, t, n) {
  let r = yo(e, t, n);
  return e => Ya(r(e));
}
async function xo(e, t, n, r) {
  let i = `auth-popup-completion`;
  let a = Yi(t, Ji(e));
  await e.fetchQuery(Ki(e, a?.id ?? t, i, true)).catch(async t => {
    if (t instanceof b && t.status === 404) {
      await e.fetchInfiniteQuery(ho.getOptions({
        reason: i
      }, {
        noLimit: true
      })).catch(() => {});
    }
  });
  try {
    await e.fetchQuery({
      ...vo(e, i),
      staleTime: 0
    });
  } catch {}
  if (Ka(t)) {
    try {
      await fo(e, r);
    } catch {}
  }
  return bo(e, n, r)(t);
}
var So = `__merge-ah-script__${p()}`;
async function Co() {
  await l({
    id: So,
    src: `https://ah-cdn.merge.dev/initialize.js`
  });
}
async function wo(e, t) {
  let n = e?.linkToken;
  if (!n) {
    throw Error(`Link token is required`);
  }
  t?.throwIfAborted();
  await Co();
  t?.throwIfAborted();
  await new Promise(t => {
    window.AgentHandlerLink.initialize({
      ...e,
      linkToken: n,
      enable_telemetry: false,
      onReady: () => t()
    });
  });
  t?.throwIfAborted();
  window.AgentHandlerLink.openLink(e);
}
function To(e) {
  return (0, R.useCallback)(async () => {
    await wo(e);
  }, [e]);
}
var Eo = he(`is-health-assistant-enabled`);
var Do = ({
  defaultValue: e
}) => {
  let {
    variation: t,
    loading: n
  } = Eo({
    defaultValue: e
  });
  let r = Nt();
  return {
    variation: t && (r === undefined || r === `US`),
    loading: n
  };
};
var Oo = () => {
  let {
    session: e
  } = S();
  return e?.user?.org_role === `ADMIN`;
};
var ko = m();
var Ao = async ({
  connectionType: e,
  sourceId: t,
  reason: n,
  referrer: r,
  referrerId: i,
  autoClose: a,
  forceAccountSelection: o,
  oauthScopeIntent: s,
  entryPoint: l,
  reconnectAccountId: u,
  cardBinding: d
}) => {
  let f = t ?? e ?? `unknown`;
  try {
    let c = {};
    if (e) {
      c.connection_type = e;
    }
    if (t) {
      c.source_id = t;
    }
    if (r) {
      c.referrer = r;
    }
    if (i) {
      c.referrer_id = i;
    }
    if (a) {
      c.auto_close = a;
    }
    if (o) {
      c.force_account_selection = o;
    }
    if (s) {
      c.oauth_scope_intent = s;
    }
    if (l) {
      c.entry_point = l;
    }
    if (u) {
      c.reconnect_account_id = u;
    }
    if (d) {
      c.auth_context_uuid = d.authContextUuid;
      c.auth_submission_uuid = d.authSubmissionUuid;
    }
    let {
      data: p,
      error: m,
      response: h
    } = await ko.GET(`/rest/connections/connect`, n, {
      params: {
        query: c
      },
      timeoutMs: v()
    });
    if (m) {
      throw new b(`API_CLIENTS_ERROR`, {
        message: `Failed to get ${f} connection url`,
        cause: m,
        status: h.status ?? 0
      });
    }
    return p;
  } catch (a) {
    c.error(`Error fetching connection url`, a, {
      connectionType: e,
      sourceId: t,
      reason: n,
      referrer: r,
      referrerId: i,
      forceAccountSelection: o,
      oauthScopeIntent: s,
      entryPoint: l
    });
    throw a;
  }
};
var jo = async ({
  connectionType: e,
  sourceId: t,
  reason: n
}) => {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await ko.GET(`/rest/connections/oauth_callback_merge`, n, {
      params: {
        query: {
          connection_type: e,
          source_id: t,
          return_completion: true
        }
      },
      timeoutMs: v()
    });
    if (i) {
      throw new b(`API_CLIENTS_ERROR`, {
        message: `Failed to handle OAuth callback for ${t ?? e}`,
        cause: i,
        status: a.status ?? 0
      });
    }
    return r;
  } catch (n) {
    c.error(`Error handling OAuth callback for ${t ?? e}:`, n);
    throw n;
  }
};
var Mo = e => {
  try {
    let t = JSON.parse(e);
    if (typeof t == `string`) {
      return t;
    } else {
      return e;
    }
  } catch {
    return e;
  }
};
function No() {
  let e = F();
  let t = Oo();
  let {
    openToast: n
  } = W();
  let {
    $t: r
  } = N();
  let {
    variation: i
  } = Do({
    defaultValue: true
  });
  return (0, R.useCallback)(async (a, o, s = `connectors-sdk`) => {
    let c = o.request;
    if (o.signal?.aborted) {
      return {
        status: `cancelled`
      };
    }
    if (o.owner === `organization`) {
      try {
        if (!t || c) {
          J(o.preOpenedWindow);
          return {
            status: `blocked`
          };
        }
        let {
          source: n
        } = await e.fetchQuery(Ki(e, a, s, true));
        o.signal?.throwIfAborted();
        if (!Bi(n, t)) {
          J(o.preOpenedWindow);
          return {
            status: `blocked`
          };
        }
        let r = Kn(n);
        if (r && r !== `connect` && r !== `none`) {
          J(o.preOpenedWindow);
          return {
            status: `setup-required`,
            nextAction: r
          };
        }
        let i = await Ao({
          sourceId: a,
          reason: s,
          autoClose: true
        });
        o.signal?.throwIfAborted();
        if (!i.redirect_url && !i.token) {
          throw Error(`Missing organization authorization request`);
        }
        c = {
          id: `${a}:organization`,
          ...(i.redirect_url ? {
            url: i.redirect_url
          } : {
            mergeToken: i.token
          })
        };
      } catch (e) {
        J(o.preOpenedWindow);
        throw e;
      }
    }
    if (c?.mergeToken) {
      J(o.preOpenedWindow);
      return new Promise(e => {
        let t = false;
        let n = false;
        let r = n => {
          if (!t) {
            t = true;
            o.signal?.removeEventListener(`abort`, i);
            e(n);
          }
        };
        let i = () => r({
          status: `cancelled`
        });
        o.signal?.addEventListener(`abort`, i, {
          once: true
        });
        wo({
          linkToken: Mo(c.mergeToken),
          onSuccess: async () => {
            if (!t && !n && !o.signal?.aborted) {
              n = true;
              try {
                let e = o.owner === `organization` ? si(await jo({
                  sourceId: a,
                  reason: s
                })) : {};
                if (o.signal?.aborted) {
                  return i();
                }
                r({
                  status: `connected`,
                  authenticated: true,
                  completion: e
                });
              } catch (e) {
                r({
                  status: `failed`,
                  error: e
                });
              }
            }
          },
          onExit: i
        }, o.signal).catch(e => r({
          status: `failed`,
          error: e
        }));
      });
    }
    if (!c?.url) {
      return {
        status: `failed`,
        error: Error(`Missing authorization request`)
      };
    }
    let l = o.intent;
    let d = l !== `connect`;
    let f = false;
    let p = c.url;
    if (typeof p != `string`) {
      let e = p;
      let t = o.signal ?? new AbortController().signal;
      try {
        p = await new Promise((n, r) => {
          t.addEventListener(`abort`, () => r(t.reason), {
            once: true
          });
          e(t).then(n, r);
        });
      } catch (e) {
        J(o.preOpenedWindow);
        throw e;
      }
    }
    p = ue(p);
    let m = w({
      intent: `public-web`
    });
    let h = new URL(p, m);
    if (h.origin === m && h.pathname.startsWith(`/rest/`)) {
      h.searchParams.set(`auto_close`, `true`);
      if (l === `add-account`) {
        h.searchParams.set(`force_account_selection`, `true`);
      }
      p = k(h.toString(), u(), m);
      f = !d;
      d = true;
    }
    let {
      completed: g,
      cancelled: _,
      popupBlocked: v,
      instrumentation: y,
      oauthSuccess: b,
      errorCode: x,
      completion: S,
      late: C
    } = await jn({
      key: c.scope ? JSON.stringify([...c.scope, c.connectorId, c.id]) : c.id,
      cancelKey: c.id,
      sourceId: a || undefined,
      url: p,
      queryClient: e,
      popupOptions: nn(),
      requireOAuthSuccess: d,
      cancelOnClose: f,
      signal: o.signal,
      preOpenedWindow: o.preOpenedWindow,
      reportPopupBlocked: true
    });
    if (v) {
      n({
        message: r({
          defaultMessage: `Please allow popups to connect your account.`,
          id: `b9b88c5e37`
        }),
        variant: `error`,
        timeoutSeconds: 3
      });
    }
    if (_ || o.signal?.aborted) {
      return {
        status: `cancelled`,
        instrumentation: y,
        ...(C ? {
          late: C
        } : {})
      };
    }
    if (!g) {
      return {
        status: `failed`,
        error: x ? new q(x) : v ? new tn() : Error(`Authorization failed`),
        instrumentation: y
      };
    }
    if (b === true) {
      return {
        status: `connected`,
        authenticated: true,
        completion: S ?? {},
        instrumentation: y
      };
    }
    if (x) {
      return {
        status: `failed`,
        error: new q(x),
        instrumentation: y
      };
    }
    if (!d && a) {
      let n = await xo(e, a, t, i);
      if (o.signal?.aborted) {
        return {
          status: `cancelled`,
          instrumentation: y
        };
      }
      if (n.status === `blocked`) {
        return {
          status: `blocked`,
          instrumentation: y
        };
      }
      if (n.connected) {
        return {
          status: `connected`,
          authenticated: false,
          instrumentation: y
        };
      }
      if (n.nextAction && n.nextAction !== `connect` && n.nextAction !== `none`) {
        return {
          status: `setup-required`,
          nextAction: n.nextAction,
          instrumentation: y
        };
      }
      if (n.error) {
        return {
          status: `unverified`,
          error: n.error,
          instrumentation: y
        };
      }
    }
    return {
      status: `unverified`,
      error: new q(x),
      instrumentation: y
    };
  }, [r, t, i, n, e]);
}
var Po = class extends Error {
  constructor() {
    super(`Merge auth cancelled`);
    this.name = `MergeAuthCancelledError`;
  }
};
var Fo = class extends Error {
  constructor() {
    super(`Connector auth did not start`);
    this.name = `ConnectorAuthStartFailedError`;
  }
};
var Io = class extends Error {
  constructor() {
    super(`Connector access denied`);
    this.name = `ConnectorAuthAccessDeniedError`;
  }
};
var Lo = e => e instanceof Error && (e.name === `OAuthIncompleteError` || e.name === `MergeAuthCancelledError`);
function Ro({
  reason: e,
  startMergeAuth: t,
  cancellationBehavior: n = `throw`,
  showDirectSuccessToast: r = false,
  refreshAfterMergeAuth: i = true,
  refreshBehavior: a = `await`,
  onConnected: o,
  resolveRedirectUrl: s
}) {
  let l = F();
  let {
    openToast: d
  } = W();
  let {
    $t: f
  } = N();
  let p = ya();
  let m = (0, R.useCallback)(async () => {
    await ma(l);
  }, [l]);
  let h = (0, R.useCallback)(async (e, t) => {
    Sa({
      sourceId: e
    });
    let n = () => ma(l);
    if ((t ?? a) === `await`) {
      await n();
      return;
    }
    n().catch(e => {
      c.error(`Failed to refresh connector auth queries after successful auth`, e);
    });
  }, [l, a]);
  let _ = (0, R.useCallback)(e => {
    if (e.duplicateAccount) {
      d({
        message: f({
          defaultMessage: `This account is already connected. To add a different account, switch accounts on the provider's sign-in page and try again.`,
          id: `bad10f1014`
        }),
        variant: `warning`,
        timeoutSeconds: 5
      });
    }
  }, [f, d]);
  let v = (0, R.useCallback)(e => {
    if (n === `throw`) {
      throw e;
    }
    return false;
  }, [n]);
  let y = (0, R.useCallback)(async a => {
    let {
      connectionType: c,
      sourceId: l,
      referrer: m,
      referrerId: y,
      autoClose: b,
      openInNewTab: x = true,
      forceAccountSelection: S,
      entryPoint: C,
      reconnectAccountId: w,
      cardBinding: T,
      openExternalUrl: E,
      refreshBehavior: D
    } = a;
    let O = u();
    try {
      a.signal?.throwIfAborted();
      let n = await s?.(a);
      let p = n ? {
        redirect_url: n,
        token: undefined,
        sync_id: undefined
      } : await Ao({
        connectionType: c ?? undefined,
        sourceId: l,
        reason: e,
        referrer: m,
        referrerId: y,
        autoClose: b ?? (x || undefined),
        forceAccountSelection: S,
        entryPoint: C,
        reconnectAccountId: w,
        cardBinding: T,
        oauthScopeIntent: a.oauthScopeIntent
      });
      let {
        redirect_url: v,
        token: k,
        sync_id: A
      } = p;
      a.signal?.throwIfAborted();
      if (u() !== O) {
        J(a.preOpenedWindow);
        throw new q();
      }
      if (v) {
        let e = xn({
          url: v,
          openInNewTab: x,
          openExternalUrl: E,
          signal: a.signal,
          preOpenedWindow: a.preOpenedWindow,
          onRedirect: g
        });
        a.onAuthStarted?.();
        let t = await e;
        a.signal?.throwIfAborted();
        if (t.success !== true && x) {
          throw new q(t.errorCode);
        }
        _(t);
        if (x) {
          await h(l ?? a.connectorId, D);
          a.signal?.throwIfAborted();
          await o?.(a);
          return {
            status: `connected`,
            authenticated: true,
            completion: {
              syncId: A ?? undefined,
              ...(t.connectionUuid ? {
                connectionUuid: t.connectionUuid
              } : {}),
              ...(typeof t.created == `boolean` ? {
                created: t.created
              } : {})
            }
          };
        } else {
          return {
            status: `redirected`
          };
        }
      }
      if (k) {
        J(a.preOpenedWindow);
        if (!t) {
          throw Error(`Merge auth handler is required for token-based connector auth`);
        }
        a.onAuthStarted?.();
        let e = await new Promise((e, n) => {
          let r = () => n(new Po());
          let i = () => a.signal?.removeEventListener(`abort`, r);
          a.signal?.addEventListener(`abort`, r, {
            once: true
          });
          t({
            token: k,
            connectionType: c,
            sourceId: l,
            signal: a.signal,
            onSuccess: t => {
              i();
              e(t);
            },
            onError: e => {
              i();
              n(e);
            },
            onExit: () => {
              i();
              r();
            }
          });
        });
        if (i) {
          await h(l ?? a.connectorId, D);
        }
        a.signal?.throwIfAborted();
        await o?.(a);
        return {
          status: `connected`,
          authenticated: true,
          completion: {
            syncId: A ?? undefined,
            ...e
          }
        };
      }
      if (a.oauthScopeIntent) {
        throw new Fo();
      }
      J(a.preOpenedWindow);
      await h(l ?? a.connectorId, D);
      a.signal?.throwIfAborted();
      await o?.(a);
      if (r) {
        d({
          message: f({
            defaultMessage: `Connector installed successfully.`,
            id: `c84c607493`
          }),
          variant: `success`,
          timeoutSeconds: 3
        });
      }
      return {
        status: `connected`,
        authenticated: true,
        completion: {
          syncId: A ?? undefined,
          ...si(p)
        }
      };
    } catch (e) {
      if (a.signal?.aborted) {
        throw e;
      }
      if (e instanceof q && e.errorCode === `session_mismatch`) {
        d({
          message: f({
            defaultMessage: `You're signed in to a different Perplexity account. Switch back to the account that started this connection and try again.`,
            id: `362d91c705`
          }),
          variant: `error`,
          timeoutSeconds: 5
        });
      }
      if (va(e) && !a.suppressInsufficientScopesToast) {
        p({
          connectorName: a.sourceId ?? a.connectorId,
          retry: a.retry
        });
      }
      if (Lo(e)) {
        return v(e);
      }
      if (e instanceof tn) {
        d({
          message: f({
            defaultMessage: `Please allow popups to connect your account.`,
            id: `b9b88c5e37`
          }),
          variant: `error`,
          timeoutSeconds: 3
        });
        if (n === `throw`) {
          throw e;
        }
        return false;
      }
      if (!a.suppressGenericErrorToast) {
        d({
          message: f({
            defaultMessage: `Unable to start connection.`,
            id: `f45f95e1b3`
          }),
          variant: `error`,
          timeoutSeconds: 3
        });
      }
      if (n === `return-false`) {
        return false;
      }
      throw e;
    }
  }, [f, n, v, _, o, d, e, i, h, s, r, p, t]);
  return (0, R.useMemo)(() => ({
    connectWithConnectionUrl: y,
    notifyIfDuplicateAccount: _,
    refreshConnections: m
  }), [y, _, m]);
}
var zo = {
  box: `box`,
  dropbox: `dropbox`,
  gcal: `gcal`,
  google_drive: `google_drive`,
  onedrive: `onedrive`,
  outlook: `outlook`,
  sharepoint: `sharepoint`,
  zoom: `zoom`
};
var Bo = e => Object.hasOwn(zo, e);
var Vo = m();
async function Ho(e, {
  name: t,
  referrer: n,
  referrerId: r,
  redirectPath: i,
  redirectOrigin: a,
  unauthedRedirectPath: o,
  autoClose: s,
  forceAccountSelection: c,
  entryPoint: l,
  cardBinding: u
}) {
  let {
    data: d,
    error: f,
    response: p
  } = await Vo.GET(`/rest/connectors/${t}/connect`, e, {
    timeoutMs: v(),
    numRetries: 1,
    reason: e,
    params: {
      query: {
        referrer: n,
        referrer_id: r,
        redirect_path: i,
        redirect_origin: a,
        unauthed_redirect_path: o,
        auto_close: s,
        force_account_selection: c,
        entry_point: l,
        auth_context_uuid: u?.authContextUuid,
        auth_submission_uuid: u?.authSubmissionUuid
      }
    }
  });
  if (f) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to initiate OAuth flow`,
      cause: f,
      status: p.status ?? 0
    });
  }
  return d.redirect_url ?? null;
}
var Uo = {
  getKey: () => L.makeEphemeralQueryKey(`/rest/connectors/{connector_id}/connect`, `GET`),
  getOptions: ({
    reason: e
  }, t) => ({
    mutationKey: Uo.getKey(),
    mutationFn: t => Ho(e, t),
    ...t
  })
};
function Wo({
  reason: e,
  ...t
}) {
  let n = C();
  let r = n?.get(`referrer`);
  let i = n?.get(`referrerId`);
  let a = (0, R.useCallback)(async ({
    connectorId: t,
    sourceId: n,
    referrer: a,
    referrerId: o,
    redirectPath: s,
    redirectOrigin: c,
    unauthedRedirectPath: l,
    autoClose: u,
    openInNewTab: d = true,
    forceAccountSelection: f,
    entryPoint: p,
    cardBinding: m
  }) => {
    let h = n ?? t;
    if (!Bo(h)) {
      return;
    }
    let g = await Uo.getOptions({
      reason: e
    }).mutationFn({
      name: h,
      referrer: a ?? r ?? undefined,
      referrerId: o ?? i ?? undefined,
      redirectPath: s,
      redirectOrigin: c,
      unauthedRedirectPath: l,
      autoClose: u ?? (d || undefined),
      forceAccountSelection: f,
      entryPoint: p,
      cardBinding: m
    });
    if (!g) {
      throw Error(`Native OAuth connector ${h} returned no redirect URL`);
    }
    return g;
  }, [e, r, i]);
  let {
    connectWithConnectionUrl: o,
    notifyIfDuplicateAccount: s,
    refreshConnections: c
  } = Ro({
    reason: e,
    ...t,
    resolveRedirectUrl: a
  });
  return (0, R.useMemo)(() => ({
    connectWithConnectorAuth: o,
    notifyIfDuplicateAccount: s,
    refreshConnections: c
  }), [o, s, c]);
}
function Go() {
  return (0, R.useCallback)(e => {
    if (!e.signal?.aborted) {
      wo({
        linkToken: e.token,
        onSuccess: async () => {
          if (!e.signal?.aborted) {
            try {
              let t = await jo({
                reason: `merge_oauth_success`,
                connectionType: e.connectionType ?? undefined,
                sourceId: e.sourceId
              });
              if (e.signal?.aborted) {
                return;
              }
              let n = si(t);
              if (n.connectionUuid !== undefined || n.created !== undefined) {
                e.onSuccess?.(n);
              } else {
                e.onSuccess?.();
              }
            } catch (t) {
              if (!e.signal?.aborted) {
                e.onError?.(t);
              }
            }
          }
        },
        onExit: () => {
          if (!e.signal?.aborted) {
            e.onExit?.();
          }
        }
      }, e.signal).catch(t => {
        if (!e.signal?.aborted) {
          e.onError?.(t);
        }
      });
    }
  }, []);
}
function Ko() {
  if (typeof window > `u`) {
    return false;
  }
  let e = window;
  return !!e?.webkit?.messageHandlers?.pplx?.postMessage || !!e?.Android?.pplx?.postMessage;
}
function qo({
  type: e,
  data: t
}) {
  if (typeof window > `u`) {
    return false;
  }
  let n = window;
  let r = {
    type: e,
    data: t
  };
  if (n?.webkit?.messageHandlers?.pplx?.postMessage) {
    n.webkit.messageHandlers.pplx.postMessage(r);
    return true;
  } else if (n?.Android?.pplx?.postMessage) {
    n.Android.pplx.postMessage(r);
    return true;
  } else {
    return false;
  }
}
function Jo({
  query: e,
  isComputerTask: t = false
}) {
  return qo({
    type: t ? `pplx.ask_computer` : `pplx.ask`,
    data: {
      query: e
    }
  });
}
function Yo(e, t) {
  let n = e.split(`.`).map(Number);
  let r = t.split(`.`).map(Number);
  for (let e = 0; e < 3; e++) {
    let t = n[e];
    let i = r[e];
    if (t === undefined || i === undefined) {
      return 0;
    }
    if (t > i) {
      return 1;
    }
    if (t < i) {
      return -1;
    }
  }
  return 0;
}
function Xo(e, t, n) {
  try {
    if (!e || !t) {
      return false;
    }
    let r = n[t];
    return !r || Yo(e, r) >= 0;
  } catch (e) {
    c.error(`Error comparing canonical page semver`, {
      e
    });
    return false;
  }
}
var Zo = 300000;
function Qo() {
  return false;
}
function $o() {
  let {
    openExternalURL: e
  } = Gt();
  let {
    device: {
      isWindowsApp: t
    }
  } = le();
  let n = (0, R.useMemo)(() => Object.assign(async t => {
    if (!e) {
      throw Error(`Native OAuth opener is unavailable`);
    }
    await e(t);
  }, {
    requiresOAuthCompletionSignal: true
  }), [e]);
  if (t) {
    if (!e) {
      c.warn(`useExternalOAuthOpener: on Windows desktop app but openExternalURL is unavailable; OAuth will fall back to window.open`);
      return;
    }
    return n;
  }
}
function es() {
  let {
    client: e,
    inApp: t
  } = Qe();
  let n = t && e === `ios`;
  let r = (0, R.useRef)(undefined);
  let i = (0, R.useCallback)(() => {
    clearTimeout(r.current);
    r.current = undefined;
  }, []);
  (0, R.useEffect)(() => {
    if (!n) {
      return;
    }
    let e = e => {
      if (r.current !== undefined) {
        i();
        dn({
          success: (e instanceof CustomEvent ? e.detail : undefined)?.success === true
        });
      }
    };
    document.addEventListener(`pplx.oauth.complete`, e);
    return () => {
      document.removeEventListener(`pplx.oauth.complete`, e);
      i();
    };
  }, [i, n]);
  let a = (0, R.useMemo)(() => Object.assign(e => {
    i();
    r.current = setTimeout(i, Zo);
    if (!qo({
      type: `pplx.oauth`,
      data: {
        url: e
      }
    })) {
      i();
      throw Error(`Native OAuth bridge unavailable`);
    }
  }, {
    requiresOAuthCompletionSignal: true
  }), [i]);
  if (n) {
    return a;
  } else {
    return undefined;
  }
}
var ts = m();
var ns = `connect`;
var rs = de({
  CONNECTOR_ACCESS_DENIED: {
    defaultMessage: `You don't have access to {connector} — ask your workspace admin.`,
    id: `068dfafe17`
  }
});
var is = pe({
  defaultMessage: `Unable to start connection.`,
  id: `f18e0ea912`
});
var as = e => e != null && Object.hasOwn(rs, e);
var os = e => as(e) ? rs[e] : is;
var ss = async ({
  forceReauth: e,
  sourceId: t,
  reason: n
}) => {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await ts.POST(`/rest/connector-service/connectors/{source_id}/tools/{tool_name}/execute`, n, {
      timeoutMs: v(),
      numRetries: 1,
      params: {
        path: {
          source_id: t,
          tool_name: ns
        }
      },
      body: {
        interactive: false,
        user_initiated: false,
        parameters: e ? {
          force_reauth: true
        } : {}
      }
    });
    if (i) {
      throw new b(`API_CLIENTS_ERROR`, {
        message: `Failed to initiate connector-service OAuth flow`,
        cause: i,
        status: a.status ?? 0
      });
    }
    if (r) {
      return {
        authIntent: r.auth_intent ?? null,
        authUrl: r.auth_url ?? null,
        connectionStatus: typeof r.content == `object` && r.content !== null && `connection_status` in r.content && typeof r.content.connection_status == `string` ? r.content.connection_status : null,
        directOAuthUrl: r.direct_oauth_url ?? null,
        status: r.status,
        errorCode: r.error_code ?? null
      };
    } else {
      return null;
    }
  } catch (e) {
    c.error(`Error fetching connector-service OAuth redirect URL:`, e);
    return {
      authIntent: null,
      authUrl: null,
      connectionStatus: null,
      directOAuthUrl: null,
      status: `error`,
      errorCode: e instanceof b ? e.detail?.error_code ?? null : null
    };
  }
};
var cs = ({
  reason: e
}) => {
  let {
    $t: t
  } = N();
  let {
    openToast: n
  } = W();
  let r = F();
  let i = $o();
  let a = Qo();
  let [o, s] = (0, R.useState)(false);
  let c = (0, R.useCallback)(async ({
    forceReauth: o = false,
    sourceId: c,
    openInNewTab: l = true,
    closeTabOnComplete: u,
    preOpenedWindow: d,
    signal: f,
    onAuthStarted: p,
    onAuthenticated: m,
    cancellationBehavior: h
  }) => {
    s(true);
    try {
      return await us({
        forceReauth: o,
        sourceId: c,
        openInNewTab: l,
        closeTabOnComplete: u,
        preOpenedWindow: d,
        signal: f,
        onAuthStarted: p,
        onAuthenticated: m,
        cancellationBehavior: h,
        reason: e,
        queryClient: r,
        openToast: n,
        $t: t,
        openExternalUrl: i,
        shouldUseDirectOAuthUrl: a
      });
    } finally {
      s(false);
    }
  }, [e, t, n, r, i, a]);
  return (0, R.useMemo)(() => ({
    handleConnect: c,
    isConnecting: o
  }), [c, o]);
};
var ls = async ({
  forceReauth: e = false,
  sourceId: t,
  reason: n,
  queryClient: r,
  openToast: i,
  $t: a,
  shouldUseDirectOAuthUrl: o,
  requireDirectOAuthUrl: s = false,
  cancellationBehavior: c
}) => {
  let l = await ss({
    forceReauth: e,
    sourceId: t,
    reason: n
  });
  if (l?.status === `success`) {
    await ma(r);
    if (l.connectionStatus !== `already_connected` || !e) {
      if (l.connectionStatus === `already_connected`) {
        return {
          status: `connected`,
          authenticated: false
        };
      } else {
        return {
          status: `connected`,
          authenticated: true,
          completion: {}
        };
      }
    } else {
      i({
        message: a(is),
        variant: `error`,
        timeoutSeconds: 3
      });
      return null;
    }
  }
  let u = s || o && l?.directOAuthUrl ? l?.directOAuthUrl : l?.authUrl;
  if (!u || l?.status !== `auth_required`) {
    i({
      message: a(os(l?.errorCode), {
        connector: ae(t)
      }),
      variant: `error`,
      timeoutSeconds: 3
    });
    if (l?.errorCode === `CONNECTOR_ACCESS_DENIED` && c === `throw`) {
      throw new Io();
    }
    return null;
  }
  return {
    status: `auth_required`,
    authIntent: l.authIntent ?? (e ? `reauth` : `connect`),
    url: u
  };
};
var us = async ({
  forceReauth: e = false,
  sourceId: t,
  reason: n,
  queryClient: r,
  openToast: i,
  $t: a,
  openInNewTab: o = true,
  closeTabOnComplete: s,
  preOpenedWindow: c,
  openExternalUrl: l,
  shouldUseDirectOAuthUrl: u,
  signal: d,
  onAuthStarted: f,
  onAuthenticated: p,
  cancellationBehavior: m = `return-false`
}) => {
  d?.throwIfAborted();
  let h = await ls({
    forceReauth: e,
    sourceId: t,
    reason: n,
    queryClient: r,
    openToast: i,
    $t: a,
    shouldUseDirectOAuthUrl: u,
    cancellationBehavior: m
  }).catch(e => {
    J(c);
    throw e;
  });
  if (d?.aborted) {
    J(c);
    d.throwIfAborted();
  }
  if (h?.status !== `auth_required`) {
    J(c);
    if (h?.status === `connected` && h.authenticated) {
      p?.();
    }
    return h ?? false;
  }
  try {
    let e = xn({
      url: h.url,
      openInNewTab: o,
      closeTabOnComplete: s,
      openExternalUrl: l,
      preOpenedWindow: c,
      signal: d
    });
    f?.();
    let i = await e;
    d?.throwIfAborted();
    if (o) {
      await ma(r);
      d?.throwIfAborted();
    }
    if (i.handedOff && o) {
      let {
        source: e
      } = await gr({
        queryClient: r,
        sourceId: t,
        reason: n,
        bypassCache: true
      });
      d?.throwIfAborted();
      if (dr(e)) {
        return {
          status: `connected`,
          authenticated: false
        };
      }
    }
    if (i.success !== true && o) {
      if (m === `throw`) {
        throw new q(i.errorCode);
      }
      return false;
    }
    if (o) {
      p?.();
      return {
        status: `connected`,
        authenticated: true,
        completion: {
          ...(i.connectionUuid ? {
            connectionUuid: i.connectionUuid
          } : {}),
          ...(typeof i.created == `boolean` ? {
            created: i.created
          } : {})
        }
      };
    } else {
      return {
        status: `redirected`
      };
    }
  } catch (e) {
    if (e instanceof tn) {
      i({
        message: a({
          defaultMessage: `Please allow popups to connect your account.`,
          id: `b9b88c5e37`
        }),
        variant: `error`,
        timeoutSeconds: 3
      });
      if (m === `throw`) {
        throw e;
      }
      return false;
    }
    throw e;
  }
};
var ds = () => L.makeEphemeralQueryKey(`/rest/finance/plaid/connections`);
var fs = `pplx_source_activity`;
function ps(e) {
  return `skill:${e}`;
}
var ms = () => {
  let [e, t] = E(fs, []);
  let n = (0, R.useCallback)(e => {
    t(t => {
      let n = t.filter(t => t.sourceType !== e);
      return [{
        sourceType: e,
        lastUsedAt: Date.now()
      }, ...n].slice(0, 25);
    });
  }, [t]);
  return (0, R.useMemo)(() => ({
    activity: e,
    trackSourceActivity: n
  }), [e, n]);
};
var hs = Lo;
function gs({
  reason: e
}) {
  let {
    trackSourceActivity: t
  } = ms();
  let {
    track: n
  } = s();
  let {
    openToast: r
  } = W();
  let {
    $t: i
  } = N();
  let a = T();
  let o = Go();
  let c = y();
  let {
    openInBrowser: l
  } = Gt();
  let u = $o();
  let d = es();
  let f = F();
  let {
    handleConnect: p
  } = cs({
    reason: e
  });
  let {
    connectWithConnectorAuth: m,
    refreshConnections: h
  } = Wo({
    reason: e,
    startMergeAuth: o,
    showDirectSuccessToast: true,
    refreshAfterMergeAuth: true,
    onConnected: ({
      connectorId: e,
      sourceId: n
    }) => {
      if (!Bo(n ?? e)) {
        t(e);
      }
    }
  });
  let g = (0, R.useCallback)(async ({
    connectorId: o,
    connectionType: s,
    sourceId: l,
    options: g = {}
  }) => {
    let {
      analyticsLocation: _ = `modal`,
      referrer: v,
      referrerId: y,
      entryPoint: b,
      cardBinding: x,
      openInNewTab: S = true,
      forceAccountSelection: C,
      forceReauth: w,
      onRedirected: T,
      refreshBehavior: E,
      onAuthStarted: D,
      onAuthenticated: O,
      suppressGenericErrorToast: k,
      retry: A,
      signal: j,
      preOpenedWindow: ee
    } = g;
    j?.throwIfAborted();
    if (_ !== `computer_thread`) {
      n(Sr({
        name: `connector auth flow started`,
        data: {
          connectorName: oe(o) ? o : `custom`,
          location: _,
          sourceId: Pn(l ?? o)
        }
      }));
    }
    if (o === `medical_records` || o === `wearables`) {
      J(ee);
      let e = `/health?connect=${o}`;
      c.push(e);
      D?.();
      T?.();
      return {
        status: `redirected`
      };
    }
    if (w && !g.oauthScopeIntent) {
      let e = await p({
        sourceId: l ?? o,
        forceReauth: w,
        openInNewTab: S,
        preOpenedWindow: ee,
        signal: j,
        cancellationBehavior: `throw`,
        onAuthStarted: D
      });
      j?.throwIfAborted();
      if (!e) {
        throw new Fo();
      }
      if (e.status === `connected` && e.authenticated) {
        O?.(e.completion);
      } else if (e.status === `redirected`) {
        T?.();
      }
      return e;
    }
    if (s === `PLAID`) {
      try {
        let {
          redirect_url: n
        } = await Ao({
          sourceId: l ?? `plaid`,
          reason: e,
          entryPoint: b
        });
        j?.throwIfAborted();
        let r = xn({
          url: n ?? `/connect/finance/cfo?provider=plaid`,
          openInNewTab: S,
          openExternalUrl: u,
          signal: j,
          preOpenedWindow: ee
        });
        D?.();
        let i = await r;
        j?.throwIfAborted();
        if (i.success !== true && S) {
          throw new q();
        }
        if (S) {
          await Promise.all([h(), f.invalidateQueries({
            queryKey: ds()
          })]);
          j?.throwIfAborted();
          t(o);
          O?.();
          return {
            status: `connected`,
            authenticated: true,
            completion: {
              ...(i.connectionUuid ? {
                connectionUuid: i.connectionUuid
              } : {}),
              ...(typeof i.created == `boolean` ? {
                created: i.created
              } : {})
            }
          };
        } else {
          T?.();
          return {
            status: `redirected`
          };
        }
      } catch (e) {
        if (!(e instanceof q)) {
          if (e instanceof tn) {
            r({
              message: i({
                defaultMessage: `Please allow popups to connect your account.`,
                id: `b9b88c5e37`
              }),
              variant: `error`,
              timeoutSeconds: 3
            });
          }
        }
        throw e;
      }
    }
    let te = (l ?? o) === `gcal`;
    let ne = d !== undefined && ((l ?? o) === `carta_personal_finance` || (l ?? o) === `vezgo`);
    let M = await m({
      connectorId: o,
      connectionType: s,
      sourceId: l ?? (s ? undefined : o),
      referrer: v,
      referrerId: y,
      redirectPath: g.redirectPath ?? (te && v !== `onboarding` && a || undefined),
      unauthedRedirectPath: g.unauthedRedirectPath ?? (te && v !== `onboarding` && a || undefined),
      openInNewTab: S,
      forceAccountSelection: C,
      entryPoint: b,
      cardBinding: x,
      oauthScopeIntent: g.oauthScopeIntent,
      openExternalUrl: ne ? d : u,
      refreshBehavior: E,
      onAuthStarted: D,
      suppressGenericErrorToast: k,
      suppressInsufficientScopesToast: g.suppressInsufficientScopesToast,
      retry: A,
      signal: j,
      preOpenedWindow: ee
    });
    if (!M) {
      throw new Fo();
    }
    if (M.status === `redirected`) {
      T?.();
    } else if (M.authenticated) {
      O?.(M.completion);
    }
    return M;
  }, [i, p, a, e, c, r, f, h, n, t, l, d, u, m]);
  return (0, R.useMemo)(() => ({
    enableConnection: g
  }), [g]);
}
var _s = [];
var vs = new Set();
function ys(e) {
  let t = e.viewer_setup_state?.configurable_owner_scopes ?? _s;
  let n = e.viewer_setup_state?.effective_setup?.owner_scope;
  if (n && t.includes(n)) {
    return n;
  } else {
    return t[0] ?? null;
  }
}
function bs(e, t) {
  if (t) {
    return e.setup_descriptor?.auth_options.filter(e => e.owner_scopes.includes(t)) ?? [];
  } else {
    return [];
  }
}
function xs(e, t) {
  return `${e}:${t}`;
}
function Ss(e, t) {
  return t.flatMap(t => (e.setup_descriptor?.auth_options ?? []).filter(e => e.owner_scopes.includes(t)).map(e => ({
    key: xs(t, e.auth_option_id),
    ownerScope: t,
    authOption: e
  })));
}
function Cs(e) {
  let t = e.viewer_setup_state?.effective_setup;
  if (t?.owner_scope !== `individual`) {
    return false;
  }
  let n = e.setup_descriptor?.auth_options.find(e => e.auth_option_id === t.auth_option_id);
  return n?.auth_type === `api_key` && n.auth_scope === `individual`;
}
function ws(e, t) {
  let n = bs(e, t);
  let r = e.viewer_setup_state?.effective_setup?.auth_option_id;
  if (r && n.some(e => e.auth_option_id === r)) {
    return r;
  } else {
    return n[0]?.auth_option_id ?? null;
  }
}
function Ts(e, t, n, r, i, a = vs, o = false, s = []) {
  let c = {};
  let l = {};
  for (let i of e.setup_requirements) {
    if (a.has(i.key)) {
      continue;
    }
    let e = (t[i.key] ?? ``).trim();
    let o = n[i.key];
    let s = i.type === `secret` && o?.secret_value_set === true;
    if (i.required && !e && !s) {
      c[i.key] = r.requiredFieldError(i.display_name);
      continue;
    }
    if (e) {
      if (i.type === `json`) {
        try {
          let t = JSON.parse(e);
          if (typeof t != `object` || !t || Array.isArray(t)) {
            c[i.key] = r.jsonObjectFieldError(i.display_name);
            continue;
          }
          l[i.key] = {
            type: i.type,
            value: t
          };
        } catch {
          c[i.key] = r.invalidJsonFieldError(i.display_name);
        }
        continue;
      }
      l[i.key] = {
        type: i.type,
        value: e
      };
    }
  }
  if (Object.keys(c).length > 0) {
    return {
      errors: c,
      setupConfigId: null,
      request: null
    };
  } else {
    return {
      errors: c,
      setupConfigId: i ?? null,
      request: {
        ...(i ? {} : {
          auth_option_id: e.auth_option_id
        }),
        config_values: l,
        ...(e.oauth_scope_selection?.enabled ? {
          oauth_scopes: s.filter(t => e.oauth_scope_selection.options.some(e => e.name === t))
        } : {}),
        ...(o ? {
          force_dynamic_client_registration: true
        } : {})
      }
    };
  }
}
function Es(e) {
  return !!e.viewer_setup_state?.configurable_owner_scopes?.includes(`individual`) && !!e.setup_descriptor?.auth_options.some(e => e.owner_scopes.includes(`individual`));
}
function Ds(e) {
  if (`user_connections` in e) {
    return e.user_connections?.map(e => e.connection_uuid);
  } else {
    return undefined;
  }
}
function Os() {
  let {
    $t: e
  } = N();
  let {
    openToast: t
  } = W();
  return (0, R.useCallback)((n, r) => {
    let i = n?.connectionUuid;
    let a = i !== undefined && r?.includes(i) === false;
    if (n?.created !== false || a) {
      t({
        message: e({
          defaultMessage: `New account connected`,
          id: `e4fda539f4`
        }),
        variant: `success`,
        timeoutSeconds: 5
      });
    }
  }, [e, t]);
}
var ks = h(async () => {
  let {
    Credentials: e
  } = await se(async () => {
    let {
      Credentials: e
    } = await import(`./Credentials__v2-D2sj9qbl.js`);
    return {
      Credentials: e
    };
  }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]), import.meta.url);
  return {
    default: e
  };
});
var As = Object.values(ne).map(ka);
var js = {
  "slack-channels": `space_slack_channel_picker`,
  "slack-messages": `slack_automation_direct_message`
};
function Ms(e, t, n = false) {
  let r = Kn(e);
  if ((r === null || r === `none` || r === `connect`) && (t === `add-account` || t === `reauth` && !n) && Cs(e) && Wi(e)) {
    return `configure`;
  } else {
    return r;
  }
}
function Ns(e = false) {
  let t = F();
  let n = T();
  let {
    openModal: r
  } = a();
  let {
    openToast: i
  } = W();
  let {
    $t: o
  } = N();
  let s = No();
  let {
    enableConnection: l
  } = gs({
    reason: `connectors-sdk`
  });
  let u = $o();
  let d = Da((...e) => m(...e), e);
  let f = ya();
  let p = Os();
  let m = (0, R.useCallback)(async (e, a, m) => {
    if (a.signal?.aborted) {
      return {
        status: `cancelled`
      };
    }
    let h = a.intent;
    let g = (e, t) => {
      if ((h === `add-account` || h === `connect`) && e.status === `connected` && e.authenticated) {
        p(e.completion, t);
      }
      return e;
    };
    let _ = m.entryPoint === `onboarding-handoff` && e === `gcal`;
    let v = m.entryPoint === `callback` && e === `gcal`;
    let y = a.owner === `organization` || a.request?.url ? undefined : Ji(t).find(t => t.id === e);
    let x = y ? Ms(y, h, v) : null;
    let S = y !== undefined && (!$n(y) || Hi(y) === null) && !!x && x !== `connect` && x !== `none`;
    let C = () => _ || v || a.request?.mergeToken || S ? undefined : _n(u);
    let w = a.preOpenedWindow === undefined ? C() : a.preOpenedWindow;
    let T = async (t, n) => {
      if (a.signal?.aborted) {
        J(n);
        return {
          status: `cancelled`
        };
      }
      let r = new AbortController();
      let i;
      let o = new Promise(e => {
        i = e;
      });
      let s = () => {
        r.abort();
        i({
          status: `cancelled`
        });
      };
      a.signal?.addEventListener(`abort`, s, {
        once: true
      });
      try {
        let e = await t(n, r.signal);
        if (a.signal?.aborted) {
          return {
            status: `cancelled`
          };
        } else {
          return e;
        }
      } catch (n) {
        if (va(n) && !a.signal?.aborted) {
          r.abort();
          let n = true;
          f({
            connectorName: e,
            retry: {
              surface: `modal`,
              signal: a.signal,
              run: () => {
                if (n && !a.signal?.aborted) {
                  n = false;
                  i(T(t, C()));
                }
              },
              onDismiss: () => {
                n = false;
                i({
                  status: `cancelled`
                });
              }
            }
          });
          return await o;
        }
        if (n instanceof Io) {
          return {
            status: `blocked`
          };
        } else if (a.signal?.aborted || hs(n)) {
          return {
            status: `cancelled`
          };
        } else {
          return {
            status: `failed`,
            error: n
          };
        }
      } finally {
        r.abort();
        a.signal?.removeEventListener(`abort`, s);
      }
    };
    if (a.owner === `organization` || a.request?.url || a.request?.mergeToken) {
      let n = await T(async (n, r) => {
        let i = await s(e, {
          ...a,
          signal: r,
          preOpenedWindow: n
        }, m.instrumentation?.reason);
        if (`error` in i && va(i.error)) {
          throw i.error;
        }
        if (i.status === `connected`) {
          await ma(t);
        }
        return i;
      }, w);
      if (n.status === `failed` && !(n.error instanceof tn)) {
        i({
          message: o({
            defaultMessage: `Unable to start connection.`,
            id: `f45f95e1b3`
          }),
          variant: `error`,
          timeoutSeconds: 3
        });
      }
      return g(n);
    }
    let E = m.instrumentation?.reason ?? `connectors-sdk`;
    let D;
    try {
      ({
        source: D
      } = await t.fetchQuery(Ki(t, e, E, true)));
      a.signal?.throwIfAborted();
      let n = $n(D) ? Hi(D) : null;
      if (n !== null) {
        await Gi(t, E, n);
        a.signal?.throwIfAborted();
        ({
          source: D
        } = await t.fetchQuery(Ki(t, e, E, true)));
      }
    } catch (e) {
      J(w);
      if (a.signal?.aborted) {
        return {
          status: `cancelled`
        };
      } else {
        c.error(`[connectors-sdk] source lookup failed`, {
          phase: `initial`,
          status: e instanceof b ? e.status : undefined
        });
        i({
          message: o({
            defaultMessage: `Unable to start connection.`,
            id: `f45f95e1b3`
          }),
          variant: `error`,
          timeoutSeconds: 3
        });
        return {
          status: `failed`,
          error: e
        };
      }
    }
    if (a.signal?.aborted) {
      J(w);
      return {
        status: `cancelled`
      };
    }
    if (!$n(D)) {
      J(w);
      return {
        status: `blocked`
      };
    }
    let O = t.getQueryData(U.getKey({
      skipConnectorPickerCredentials: true
    })) ?? t.getQueryData(U.getKey());
    let k = zi(D, O?.connectors.connectors);
    let A = Vi(D) || dr(D) && !k;
    let j = A || v || !!a.capability || h !== undefined && h !== `connect`;
    if (k && !j) {
      J(w);
      return {
        status: `connected`,
        authenticated: false
      };
    }
    let ee = Cs(D);
    let te = h === `add-account` && ee;
    let ne = h === `reauth` && !v && ee;
    let M = Ms(D, h, v);
    if (M && M !== `connect` && M !== `none`) {
      J(w);
      if (M !== `configure` || !Wi(D)) {
        return {
          status: `setup-required`,
          nextAction: M
        };
      }
      let e = Ds(D);
      if (ne && (e?.length ?? 0) > 1) {
        return {
          status: `setup-required`,
          nextAction: `configure`
        };
      }
      let n = await Rn(e => r(ks, {
        source: D,
        reason: E,
        addAccount: te,
        onSaved: t => e(t ?? {}),
        onClose: () => e(null)
      }, {
        replace: false
      }).closeModal, a.signal);
      if (!n) {
        return {
          status: `cancelled`
        };
      }
      await ma(t);
      let i = {
        status: `connected`,
        authenticated: true,
        completion: n
      };
      if (te || ne) {
        return i;
      } else {
        return g(i, e);
      }
    }
    if (_ && !d(h === `reauth`)) {
      J(w);
      return {
        status: `cancelled`
      };
    }
    let re = As.find(e => e === D.connection_type) ?? (oe(e) ? ka(e) : null);
    let ae = Ds(D);
    return g(await T(async (t, r) => {
      let i = false;
      try {
        let o = await l({
          connectorId: e,
          sourceId: e,
          connectionType: re,
          options: {
            referrer: m.instrumentation?.referrer ?? (_ ? `onboarding` : n?.startsWith(`/computer`) ? `computer` : `ask`),
            entryPoint: m.instrumentation?.entryPoint ?? (v ? `deeplink` : _ || m.entryPoint === `onboarding` ? `onboarding` : undefined),
            redirectPath: v ? `${n ?? ie.index.href()}?connector_type=connector_complete` : a.redirectPath,
            unauthedRedirectPath: v ? `${ie.connector.href({
              path: {
                connectorId: `gcal`
              }
            })}?connector_type=connector_complete` : undefined,
            openInNewTab: !_ && !v,
            forceReauth: !_ && !v && (A || h === `reauth`),
            cardBinding: a.cardBinding,
            forceAccountSelection: h === `add-account`,
            oauthScopeIntent: a.capability ? js[a.capability] : undefined,
            signal: r,
            preOpenedWindow: t,
            analyticsLocation: m.instrumentation?.location === `onboarding` || m.instrumentation?.location === `connector_callback` ? `modal` : m.instrumentation?.location,
            suppressInsufficientScopesToast: true,
            onAuthStarted: () => {
              i = true;
            }
          }
        });
        if (r.aborted) {
          return {
            status: `cancelled`
          };
        } else {
          return o;
        }
      } finally {
        if (!i) {
          J(t);
        }
      }
    }, w), ae);
  }, [o, s, t, l, d, u, r, i, n, p, f]);
  return m;
}
var Ps = h(async () => {
  let {
    ConfirmationModal: e
  } = await se(async () => {
    let {
      ConfirmationModal: e
    } = await import(`./ConfirmationModal__v2-BhYfaZNz.js`);
    return {
      ConfirmationModal: e
    };
  }, __vite__mapDeps([24, 2, 1, 3, 5, 6, 7, 8, 4, 9, 10, 11, 12, 13, 14, 15, 16]), import.meta.url);
  return {
    default: e
  };
});
function Fs(e, t) {
  let n = e.family_info;
  if (n?.members) {
    e = {
      ...e,
      family_info: {
        ...n,
        members: n.members.map(e => Fs(e, t))
      }
    };
  }
  if (e.id !== t.connectorName || !(`user_connections` in e)) {
    return e;
  }
  let r = e.user_connections?.filter(e => e.connection_uuid !== t.connectionUUID);
  let i = e.viewer_setup_state;
  return {
    ...e,
    user_connections: r,
    ...(i?.connection_state.auth_scope === `individual` && r?.length === 0 ? {
      viewer_setup_state: {
        ...i,
        connection_state: {
          ...i.connection_state,
          has_connection: false
        },
        next_action: i.next_action === `none` ? `connect` : i.next_action
      }
    } : {})
  };
}
function Is(e, {
  connectorName: t,
  connectionUUID: n
}) {
  return e && {
    ...e,
    sources: e.sources.map(e => Fs(e, {
      connectorName: t,
      connectionUUID: n
    }))
  };
}
var Ls = 0;
var Rs = t(e => ({
  lastEvent: null,
  emitConnectorDisconnect: t => e({
    lastEvent: {
      ...t,
      id: ++Ls
    }
  })
}));
var zs = e => Rs.getState().emitConnectorDisconnect(e);
var Bs = async (e, {
  connectionUUID: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await ko.POST(`/rest/connections/{uuid}/update`, e, {
    params: {
      path: {
        uuid: t
      }
    },
    body: {
      disconnect: true
    }
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to disconnect connection`,
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var Vs = {
  getKey: () => L.makeEphemeralQueryKey(`/rest/connections/{uuid}/update`, `POST`),
  getOptions: ({
    reason: e
  }, t) => ({
    mutationKey: Vs.getKey(),
    mutationFn: t => Bs(e, t),
    ...t
  })
};
var Hs = async (e, {
  connectorName: t,
  connectionUUID: n
}) => {
  let {
    data: r,
    error: i,
    response: a
  } = await Vo.GET(`/rest/connectors/{connector_id}/disconnect`, e, {
    timeoutMs: v({
      productionMs: 500
    }),
    numRetries: 1,
    reason: e,
    params: {
      path: {
        connector_id: t
      },
      query: {
        connection_uuid: n
      }
    }
  });
  if (i) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to disconnect connector`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
};
var Us = {
  getKey: () => L.makeEphemeralQueryKey(`/rest/connectors/{connector_id}/disconnect`, `GET`),
  getOptions: ({
    reason: e
  }, t) => ({
    mutationKey: Us.getKey(),
    mutationFn: t => Hs(e, t),
    ...t
  })
};
var Ws = async (e, {
  connectionUUID: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await ko.POST(`/rest/connections/{uuid}/delete`, e, {
    params: {
      path: {
        uuid: t
      }
    }
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      message: `Failed to disconnect file connector and delete files`,
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var Gs = {
  getKey: () => L.makeEphemeralQueryKey(`/rest/connections/{uuid}/delete`, `POST`),
  getOptions: ({
    reason: e
  }, t) => ({
    mutationKey: Gs.getKey(),
    mutationFn: t => Ws(e, t),
    ...t
  })
};
function Ks({
  reason: e,
  onSuccess: t
}) {
  let n = F();
  let r = U.getKey();
  return be({
    mutationKey: Us.getKey(),
    mutationFn: async ({
      connectorName: t,
      connectionUUID: n,
      deleteFiles: r
    }) => n && !r ? await Vs.getOptions({
      reason: e
    }).mutationFn({
      connectionUUID: n
    }) : n && r ? await Gs.getOptions({
      reason: e
    }).mutationFn({
      connectionUUID: n
    }) : await Us.getOptions({
      reason: e
    }).mutationFn({
      connectorName: t
    }),
    onSuccess: (e, r) => {
      let {
        connectorName: i,
        connectionUUID: a
      } = r;
      n.setQueriesData({
        queryKey: Ot()
      }, e => e && {
        ...e,
        connectors: {
          ...e.connectors,
          connectors: e.connectors.connectors.map(e => e.name === i && (!a || e.connection_uuid === a) ? {
            ...e,
            connected: false
          } : e)
        }
      });
      n.setQueriesData({
        queryKey: Y(),
        exact: false
      }, e => {
        if (!e) {
          return e;
        }
        if (Array.isArray(e)) {
          return e.map(e => Fs(e, {
            connectorName: i,
            connectionUUID: a
          }));
        }
        if (`source` in e) {
          let t = Fs(e.source, {
            connectorName: i,
            connectionUUID: a
          });
          return {
            ...e,
            source: t,
            isConnected: ar(t)
          };
        }
        if (`pages` in e) {
          return {
            ...e,
            pages: e.pages.map(e => Is(e, {
              connectorName: i,
              connectionUUID: a
            }) ?? e)
          };
        } else {
          return e;
        }
      });
      zs({
        sourceId: i
      });
      Sa({
        sourceId: r.connectorName
      });
      t?.();
      n.invalidateQueries({
        queryKey: Y()
      });
      n.invalidateQueries({
        queryKey: ca
      });
      n.invalidateQueries({
        queryKey: vr()
      });
    },
    onSettled: async () => {
      await n.refetchQueries({
        queryKey: r
      });
    },
    onMutate: async () => {
      await n.cancelQueries({
        queryKey: Y()
      });
    }
  });
}
var qs = de({
  title: {
    defaultMessage: `Disconnect connector?`,
    id: `952dafdb8a`
  },
  fileBody: {
    defaultMessage: `Perplexity will lose access to this connector. You'll then choose whether to keep or delete the files Perplexity imported from it. Your original files in the connector are never affected.`,
    id: `b93e4d5d70`
  },
  nonFileBody: {
    defaultMessage: `Perplexity will lose access to this connector. You can reconnect it at any time.`,
    id: `aa41780416`
  },
  confirm: {
    defaultMessage: `Disconnect`,
    id: `0e0e4fec29`
  }
});
function Js(e) {
  let {
    $t: t
  } = N();
  return {
    title: t(qs.title),
    body: t(e ? qs.fileBody : qs.nonFileBody),
    confirmLabel: t(qs.confirm)
  };
}
var Ys = (e, t) => e.filter(e => e.name === t).map(e => e.connection_uuid).filter(e => e != null);
var Xs = e => !!e && !!(`provider` in e) && e.provider === `merge`;
var Zs = e => !!e && !!(`provider` in e) && e.provider === `pipedream`;
var Qs = e => `migration` in e && e.migration != null;
var $s = e => e == null || (!(`single_connection_only` in e) || !e.single_connection_only) && (!Xs(e) && !Zs(e) || !Qs(e));
var ec = e => $s(e) && !Xs(e) && !Zs(e);
var tc = (e, {
  pinnedConnectionUuid: t,
  defaultConnectionUuid: n
}) => (t ? e.find(e => e.connection_uuid === t) : undefined) || ((n ? e.find(e => e.connection_uuid === n) : undefined) ?? e[0]);
var nc = e => !ee.includes(e);
var rc = de({
  failed: {
    defaultMessage: `Failed to disconnect`,
    id: `5b0da14712`
  }
});
var ic = h(async () => await se(() => import(`./ConfirmDisconnectModal__v2-3s3XIafn.js`), __vite__mapDeps([25, 2, 1, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 4, 15, 16]), import.meta.url));
function ac(e) {
  let t = F();
  let n = Oo();
  let {
    openModal: r
  } = a();
  let {
    openToast: i
  } = W();
  let {
    $t: o
  } = N();
  let {
    mutateAsync: s
  } = Ks({
    reason: `connectors-sdk`
  });
  let {
    trackStateUpdated: l,
    trackDisconnectSelected: u
  } = Xr();
  let d = Js(false);
  return (0, R.useCallback)(async (a, {
    connectionId: p,
    signal: m,
    owner: h
  }, g) => {
    if (m?.aborted) {
      return {
        status: `cancelled`
      };
    }
    if (h === `organization` && (!n || p)) {
      return {
        status: `blocked`
      };
    }
    try {
      let {
        source: _
      } = await t.fetchQuery(Ki(t, a, g?.instrumentation?.reason ?? `connectors-sdk`, h === `organization`));
      if (m?.aborted) {
        return {
          status: `cancelled`
        };
      }
      if (!Fa(_) || h === `organization` && !Bi(_, n)) {
        return {
          status: `blocked`
        };
      }
      let y = h === `organization` ? [`organization`] : qa(_);
      if (p && !y.includes(p) || y.length === 0) {
        return {
          status: `blocked`
        };
      }
      let x = a;
      let S = oe(a) ? a : `custom`;
      u(S);
      let C = p ? [p] : y;
      let w = h !== `organization` && !nc(x);
      let T = C;
      let E = y;
      let D;
      let O = {
        status: `cancelled`
      };
      await Rn(n => {
        let u = r => D || (m?.aborted ? Promise.resolve() : (D = (async () => {
          let u = T;
          let d = await Promise.allSettled(u.map(async e => {
            if (h === `organization`) {
              let {
                error: e,
                response: t
              } = await f.POST(`/rest/enterprise/user/organization/sources/{source_id}/disconnect`, g?.instrumentation?.reason ?? `connectors-sdk`, {
                timeoutMs: v(),
                params: {
                  path: {
                    source_id: a
                  }
                }
              });
              if (e) {
                throw new b(`API_CLIENTS_ERROR`, {
                  cause: e,
                  status: t.status ?? 0
                });
              }
              return;
            }
            await s({
              connectorName: x,
              connectionUUID: e,
              ...(w && {
                deleteFiles: r
              })
            });
          }));
          T = u.filter((e, t) => d[t]?.status === `rejected`);
          u.forEach((t, n) => {
            if (d[n]?.status === `fulfilled`) {
              E = E.filter(e => e !== t);
              e(a, t, h !== `organization` && E.length > 0);
              l({
                connectorName: S,
                state: `disconnected`,
                location: g?.instrumentation?.location === `connector_page` || g?.instrumentation?.location === `connector_card` ? g.instrumentation?.location : `modal`,
                connectionsUUID: h === `organization` ? undefined : t
              });
            }
          });
          if (h === `organization` && d.some(e => e.status === `fulfilled`)) {
            await ma(t).catch(() => undefined);
          }
          let p = d.find(e => e.status === `rejected`);
          if (!p) {
            O = {
              status: `disconnected`
            };
            n(true);
            return;
          }
          O = {
            status: T.length === C.length ? `failed` : `partial`,
            error: p.reason
          };
          i({
            message: o(rc.failed),
            variant: `error`,
            timeoutSeconds: 5
          });
          c.error(`[connectors-sdk] disconnect failed`, {
            error: p.reason,
            failed: T.length
          });
          throw p.reason;
        })().finally(() => {
          D = undefined;
        }), D));
        if (w) {
          return r(ic, {
            connectorName: x,
            onDisconnect: () => u(false),
            onDisconnectAndDelete: () => u(true),
            onClose: () => n(true)
          }, {
            replace: false
          }).closeModal;
        } else {
          return r(Ps, {
            title: d.title,
            body: d.body,
            confirmLabel: d.confirmLabel,
            intent: `destructive`,
            onConfirm: () => u(false),
            onClose: () => n(true)
          }, {
            replace: false
          }).closeModal;
        }
      }, m);
      await D?.catch(() => undefined);
      return O;
    } catch (e) {
      if (m?.aborted) {
        return {
          status: `cancelled`
        };
      } else {
        i({
          message: o(rc.failed),
          variant: `error`,
          timeoutSeconds: 5
        });
        c.error(`[connectors-sdk] disconnect failed`, {
          error: e
        });
        return {
          status: `failed`,
          error: e
        };
      }
    }
  }, [o, n, t, d.body, d.confirmLabel, d.title, s, r, i, u, l, e]);
}
function oc(e, t = false) {
  let n = Ns(t);
  let r = ac(e.disconnected);
  let {
    trackStateUpdated: i
  } = Xr();
  return (0, R.useCallback)(async e => {
    if (e.action === `disconnect`) {
      return r(e.id, e.options, e.context);
    }
    let t = await n(e.id, e.options, e.context);
    let {
      location: a
    } = e.context.instrumentation ?? {};
    if (!e.options.signal?.aborted && t.status === `connected` && t.authenticated) {
      i({
        connectorName: oe(e.id) ? e.id : `custom`,
        sourceId: Pn(e.id),
        state: `connected`,
        location: a === `model_selector` || a === `neo_onboarding` || a === `onboarding` || a === `connector_callback` ? undefined : a ?? `modal`
      });
    }
    return t;
  }, [n, r, i]);
}
var sc = (0, R.createContext)(undefined);
sc.Provider;
function $() {
  return (0, R.useContext)(sc);
}
var cc = {
  getKey: ({
    type: e
  }) => {
    let t = Object.values(e ? {
      type: e
    } : {}).filter(String);
    if (t.length > 0) {
      return L.makeQueryKey(Za, ...t);
    } else {
      return L.makeQueryKey(Za);
    }
  },
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: cc.getKey(r),
    queryFn: async () => {
      let {
        type: i
      } = r;
      let a = i ? {
        type: i
      } : {};
      let {
        data: o,
        error: s,
        response: c
      } = await Q.GET(Za, e, {
        timeoutMs: v(),
        numRetries: n,
        params: {
          query: a
        },
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (s) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: s,
          status: c.status ?? 0
        });
      }
      return o;
    },
    ...i
  })
};
var lc = {
  getKey: ({
    period: e
  }) => {
    let t = Object.values(e ? {
      period: e
    } : {}).filter(String);
    if (t.length > 0) {
      return L.makeQueryKey(Qa, ...t);
    } else {
      return L.makeQueryKey(Qa);
    }
  },
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: lc.getKey(r),
    queryFn: async () => {
      let {
        period: i
      } = r;
      let a = i ? {
        period: i
      } : {};
      let {
        data: o,
        error: s,
        response: c
      } = await Q.GET(Qa, e, {
        timeoutMs: v(),
        numRetries: n,
        params: {
          query: a
        },
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (s) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: s,
          status: c.status ?? 0
        });
      }
      return o;
    },
    ...i
  })
};
var uc = {
  getKey: e => L.makeQueryKey(no),
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: uc.getKey(r),
    queryFn: async () => {
      let {
        data: r,
        error: i,
        response: a
      } = await Q.GET(no, e, {
        timeoutMs: v(),
        numRetries: n,
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (i) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: i,
          status: a.status ?? 0
        });
      }
      return r;
    },
    ...i
  })
};
var dc = {
  getKey: ({
    period: e
  }) => {
    let t = Object.values(e ? {
      period: e
    } : {}).filter(String);
    if (t.length > 0) {
      return L.makeQueryKey($a, ...t);
    } else {
      return L.makeQueryKey($a);
    }
  },
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: dc.getKey(r),
    queryFn: async () => {
      let {
        period: i
      } = r;
      let a = i ? {
        period: i
      } : {};
      let {
        data: o,
        error: s,
        response: c
      } = await Q.GET($a, e, {
        timeoutMs: v(),
        numRetries: n,
        params: {
          query: a
        },
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (s) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: s,
          status: c.status ?? 0
        });
      }
      return o;
    },
    ...i
  })
};
var fc = {
  getKey: e => L.makeQueryKey(eo),
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: fc.getKey(r),
    queryFn: async () => {
      let {
        data: r,
        error: i,
        response: a
      } = await Q.GET(eo, e, {
        timeoutMs: v(),
        numRetries: n,
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (i) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: i,
          status: a.status ?? 0
        });
      }
      return r;
    },
    ...i
  })
};
var pc = async (e, t) => {
  let {
    data: n,
    error: r,
    response: i
  } = await Q.GET(`/rest/health-assistant/landing-page/onboarding-status`, e, {
    timeoutMs: v()
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var mc = {
  getKey: e => L.makeQueryKey(ao),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: mc.getKey(t),
    queryFn: () => pc(e, t),
    ...n
  })
};
var hc = {
  getKey: ({
    health_provider_type: e,
    query: t,
    zipcode: n
  }) => {
    let r = Object.values({
      health_provider_type: e,
      query: t || null,
      zipcode: n || null
    }).filter(String);
    if (r.length > 0) {
      return L.makeQueryKey(so, ...r);
    } else {
      return L.makeQueryKey(so);
    }
  },
  getOptions: ({
    reason: e,
    headers: t,
    numRetries: n = 1
  }, r, i) => ({
    queryKey: hc.getKey(r),
    queryFn: async () => {
      let {
        health_provider_type: i,
        query: a,
        zipcode: o
      } = r;
      let s = {
        health_provider_type: i,
        query: a || null,
        zipcode: o || null
      };
      let {
        data: c,
        error: l,
        response: u
      } = await Q.GET(so, e, {
        timeoutMs: v(),
        numRetries: n,
        params: {
          query: s
        },
        ...(t && Object.keys(t).length > 0 ? {
          headers: t
        } : {})
      });
      if (l) {
        throw new b(`API_CLIENTS_ERROR`, {
          cause: l,
          status: u.status ?? 0
        });
      }
      return c;
    },
    ...i
  })
};
var gc = () => L.makeQueryKey(so);
var _c = async (e, {
  headers: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await Vo.GET(`/rest/connectors/medical_records/user-profile`, e, {
    timeoutMs: v(),
    ...(t ? {
      headers: t
    } : {})
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var vc = {
  getKey: e => L.makeQueryKey(io),
  getOptions: ({
    reason: e,
    headers: t
  }, n, r) => ({
    queryKey: vc.getKey(n),
    queryFn: () => _c(e, {
      headers: t
    }),
    ...r
  })
};
var yc = async (e, {
  headers: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await Vo.GET(`/rest/connectors/medical_records/terms-of-service`, e, {
    timeoutMs: v(),
    ...(t ? {
      headers: t
    } : {})
  });
  if (r) {
    throw new b(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var bc = {
  getKey: e => L.makeQueryKey(ro),
  getOptions: ({
    reason: e,
    headers: t
  }, n, r) => ({
    queryKey: bc.getKey(n),
    queryFn: () => yc(e, {
      headers: t
    }),
    ...r
  })
};
var xc = 30000;
async function Sc(e) {
  await Promise.all([L.makeQueryKey(Xa), cc.getKey({}), lc.getKey({}), dc.getKey({}), fc.getKey({}), L.makeQueryKey(to)].map(t => e.refetchQueries({
    queryKey: t
  })));
}
var Cc = (e = {}) => {
  let {
    enabled: t = true,
    numRetries: n = 1,
    type: r
  } = e;
  let i = $();
  let a = i ? {
    "X-Health-Auth-Token": i
  } : undefined;
  return I(cc.getOptions({
    reason: `use-health-biomarkers-query`,
    headers: a,
    numRetries: n
  }, {
    type: r
  }, {
    enabled: t,
    refetchInterval: xc
  }));
};
var wc = (e = {}) => {
  let {
    enabled: t = true,
    numRetries: n = 1,
    period: r
  } = e;
  let i = $();
  let a = i ? {
    "X-Health-Auth-Token": i
  } : undefined;
  return I(lc.getOptions({
    reason: `use-health-dashboard-query`,
    headers: a,
    numRetries: n
  }, {
    period: r
  }, {
    enabled: t,
    refetchInterval: xc,
    placeholderData: ge
  }));
};
var Tc = (e = {}) => {
  let {
    enabled: t = true,
    numRetries: n = 1,
    period: r
  } = e;
  let i = $();
  let a = i ? {
    "X-Health-Auth-Token": i
  } : undefined;
  return I(dc.getOptions({
    reason: `use-health-fitness-query`,
    headers: a,
    numRetries: n
  }, {
    period: r
  }, {
    enabled: t,
    refetchInterval: xc,
    placeholderData: ge
  }));
};
var Ec = (e = {}) => {
  let {
    enabled: t = true,
    numRetries: n = 1
  } = e;
  let r = $();
  let i = r ? {
    "X-Health-Auth-Token": r
  } : undefined;
  return I(fc.getOptions({
    reason: `use-health-insights-query`,
    headers: i,
    numRetries: n
  }, {}, {
    enabled: t,
    refetchInterval: xc
  }));
};
var Dc = (e = {}) => {
  let {
    enabled: t = true,
    numRetries: n = 1
  } = e;
  let r = $();
  let i = r ? {
    "X-Health-Auth-Token": r
  } : undefined;
  return I(uc.getOptions({
    reason: `use-health-explore-topic-suggestions-query`,
    headers: i,
    numRetries: n
  }, {}, {
    enabled: t,
    refetchInterval: 0
  }));
};
var Oc = 60000;
var kc = e => {
  let {
    enabled: t = true
  } = e ?? {};
  return I(mc.getOptions({
    reason: `use-health-onboarding-status-query`
  }, {}, {
    enabled: t,
    refetchInterval: e => e.state.data?.terra_has_complete_coverage === false && Oc
  }));
};
var Ac = e => {
  let {
    enabled: t = true
  } = e ?? {};
  let n = $();
  let r = n ? {
    "X-Health-Auth-Token": n
  } : undefined;
  let {
    variation: i
  } = Do({
    defaultValue: true
  });
  return I(bc.getOptions({
    reason: `use-medical-records-tos-query`,
    headers: r
  }, {}, {
    enabled: t && i
  }));
};
var jc = e => {
  let {
    enabled: t = true
  } = e ?? {};
  let n = $();
  let r = n ? {
    "X-Health-Auth-Token": n
  } : undefined;
  let {
    variation: i
  } = Do({
    defaultValue: true
  });
  return I(vc.getOptions({
    reason: `use-medical-records-profile-query`,
    headers: r
  }, {}, {
    enabled: t && i
  }));
};
var Mc = 20000;
var Nc = e => {
  let {
    enabled: t = true,
    numRetries: n = 1,
    health_provider_type: r,
    query: i,
    zipcode: a
  } = e;
  let o = $();
  let s = {
    ...(e.location ? {
      "x-loc-latitude": e.location.latitude.toString(),
      "x-loc-longitude": e.location.longitude.toString()
    } : {}),
    ...(o ? {
      "X-Health-Auth-Token": o
    } : {})
  };
  return I(hc.getOptions({
    reason: `use-search-health-providers-query`,
    headers: s,
    numRetries: n
  }, {
    health_provider_type: r,
    query: i,
    zipcode: a
  }, {
    enabled: t,
    refetchInterval: Mc
  }));
};
var Pc = (e = {}) => {
  let {
    variation: t
  } = Do({
    defaultValue: true
  });
  let n = e.health_provider_type === `medical_records`;
  return Nc({
    ...e,
    enabled: (e.enabled ?? true) && (!n || t)
  });
};
var Fc = e => {
  let {
    enabled: t = true,
    numRetries: n = 1,
    health_provider_type: r,
    poll: i = true
  } = e;
  let a = $();
  let o = a ? {
    "X-Health-Auth-Token": a
  } : undefined;
  return I(co.getOptions({
    reason: `use-list-provider-connections-query`,
    headers: o,
    numRetries: n
  }, {
    health_provider_type: r
  }, {
    enabled: t,
    refetchInterval: i ? Mc : false
  }));
};
function Ic(e) {
  let {
    health_provider_type: t,
    enabled: n = true,
    poll: r
  } = e ?? {};
  let {
    variation: i
  } = Do({
    defaultValue: true
  });
  let a = Fc({
    health_provider_type: `medical_records`,
    enabled: n && i && (!t || t === `medical_records`),
    poll: r
  });
  let o = Fc({
    health_provider_type: `wearables`,
    enabled: n && (!t || t === `wearables`),
    poll: r
  });
  let s = (0, R.useMemo)(() => [...(a.data?.connections ?? O), ...(o.data?.connections ?? O)], [a.data, o.data]);
  return {
    data: (0, R.useMemo)(() => a.data || o.data ? {
      connections: s
    } : undefined, [s, a.data, o.data]),
    isLoading: a.isLoading || o.isLoading,
    isError: a.isError || o.isError
  };
}
function Lc(e, t, n = true) {
  let r = F();
  let i = d();
  let a = Oo();
  let {
    locale: o
  } = N();
  let s = i && e.length > 0;
  let c = `connectors-sdk-state`;
  let l = Ji(r);
  I({
    ...vo(r, c, o),
    enabled: s
  });
  Ic({
    enabled: s && n && e.some(Ka),
    poll: false
  });
  let {
    variation: u
  } = Do({
    defaultValue: true
  });
  let f = xe({
    queries: e.map(e => ({
      ...Ki(r, e, c),
      enabled: i && !Yi(e, l)
    }))
  });
  let p = ho.getOptions({
    reason: c
  }, {
    noLimit: true
  });
  ye({
    ...p,
    enabled: i && (f.some(e => e.error instanceof b && e.error.status === 404) || r.getQueryData(p.queryKey) !== undefined && e.some(e => Yi(e, l))),
    retry: false,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false
  });
  (0, R.useLayoutEffect)(() => {
    let n = {
      admin: a,
      medical: u,
      ids: e,
      update: t
    };
    let i = zc(r);
    i.add(n);
    Bc(r, [n]);
    return () => void i.delete(n);
  }, [a, r, e, u, t]);
}
var Rc = new WeakMap();
function zc(e) {
  let t = Rc.get(e);
  if (t) {
    return t;
  }
  let n = new Set();
  let r = new Set([U.getKey({
    skipConnectorPickerCredentials: true
  }), ..._o(true)].map(ve));
  e.getQueryCache().subscribe(({
    type: t,
    query: i
  }) => {
    if (n.size && (t === `updated` || t === `removed`) && (Y().every((e, t) => i.queryKey[t] === e) || r.has(ve(i.queryKey)))) {
      Bc(e, n);
    }
  });
  Rc.set(e, n);
  return n;
}
function Bc(e, t) {
  let n = new Map();
  let r = new Map();
  [...t].forEach(({
    admin: t,
    medical: i,
    ids: a,
    update: o
  }) => {
    let s = `${t}:${i}`;
    let c = n.get(s) ?? yo(e, t, i);
    n.set(s, c);
    let l = r.get(o) ?? new Set();
    r.set(o, l);
    a.map(c).forEach(e => {
      if (!l.has(`${s}:${e.id}`)) {
        l.add(`${s}:${e.id}`);
        o(e.id, Ya(e));
      }
    });
  });
}
export { ko as $, U as $n, Sr as $t, bs as A, rn as An, Ve as Ar, ta as At, ms as B, Kt as Bn, di as Bt, $s as C, kn as Cn, He as Cr, Sa as Ct, Ds as D, pn as Dn, ze as Dr, pa as Dt, Ps as E, xn as En, Ne as Er, fa as Et, xs as F, Yt as Fn, Ke as Fr, Ii as Ft, Jo as G, It as Gn, Qr as Gt, ts as H, Rt as Hn, ni as Ht, Ss as I, Zt as In, Ce as Ir, Fi as It, Ko as J, Nt as Jn, Dr as Jt, Xo as K, W as Kn, Xr as Kt, hs as L, Jt as Ln, Se as Lr, ji as Lt, Es as M, Ut as Mn, Ue as Mr, Xi as Mt, ws as N, qt as Nn, De as Nr, vi as Nt, Os as O, _n as On, Je as Or, sa as Ot, ys as P, Xt as Pn, Oe as Pr, gi as Pt, Ao as Q, Ot as Qn, xr as Qt, gs as R, Gt as Rn, fi as Rt, tc as S, In as Sn, je as Sr, Ea as St, zs as T, J as Tn, Ie as Tr, da as Tt, es as U, G as Un, Zr as Ut, cs as V, Lt as Vn, ei as Vt, $o as W, K as Wn, $r as Wt, Bo as X, At as Xn, Er as Xt, Vo as Y, Mt as Yn, Tr as Yt, Ro as Z, Dt as Zn, Or as Zt, cc as _, zn as _n, Ze as _r, La as _t, Dc as a, pr as an, pt as ar, lo as at, Ys as b, Pn as bn, V as br, wa as bt, kc as c, tr as cn, dt as cr, ka as ct, Ac as d, ir as dn, st as dr, Ma as dt, vr as en, gt as er, Oo as et, Pc as f, ar as fn, ot as fr, ja as ft, mc as g, qn as gn, nt as gr, Ia as gt, gc as h, Kn as hn, tt as hr, Ha as ht, wc as i, hr as in, yt as ir, ho as it, Ts as j, Qt as jn, Te as jr, ea as jt, Cs as k, tn as kn, Xe as kr, oa as kt, Ic as l, rr as ln, ct as lr, Wa as lt, vc as m, or as mn, it as mr, Va as mt, Sc as n, _r as nn, xt as nr, Eo as nt, Tc as o, X as on, ft as or, Q as ot, bc as p, dr as pn, rt as pr, Pa as pt, qo as q, Pt as qn, qr as qt, Cc as r, gr as rn, bt as rr, To as rt, Ec as s, nr as sn, mt as sr, Xa as st, Lc as t, br as tn, wt as tr, Do as tt, jc as u, ur as un, lt as ur, Aa as ut, $ as v, Y as vn, Qe as vr, Ga as vt, ec as w, q as wn, Ae as wr, la as wt, Xs as x, Fn as xn, z as xr, Ca as xt, oc as y, Ln as yn, We as yr, Ta as yt, ps as z, Wt as zn, ui as zt };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/connectors-runtime__v2-7FIuXH3B.js.map