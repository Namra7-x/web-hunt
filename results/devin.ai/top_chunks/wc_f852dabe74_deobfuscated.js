import { n as e } from "./rolldown-runtime-C0FnF6B9.js";
function t(e) {
  return e.done_at == null;
}
function n(e, n) {
  if (!n || !e) {
    return false;
  } else {
    return e.some(e => e.user_id === n && t(e));
  }
}
function r(e, n) {
  return (e ?? []).some(e => e.user_id !== n && t(e) && e.can_write !== false);
}
function i(e) {
  return `query_id` in e;
}
function a(e) {
  return `devin_id` in e;
}
function o(e) {
  if (a(e)) {
    return e.devin_id;
  } else {
    return e.query_id;
  }
}
function s(e) {
  if (e != null && u.has(e)) {
    return e;
  } else {
    return null;
  }
}
function c(e, t) {
  if (e?.enum === `finished`) {
    return [`finished`, e];
  } else if (t?.type === `pause`) {
    return [`paused`, t];
  } else if (t?.type === `queued`) {
    return [`queued`, t];
  } else if ((t?.type === `checkpoint_restore_requested` || t?.type === `initializing_with_rollback`) && (t ? Date.parse(t.timestamp) : 0) > (e ? Date.parse(e.timestamp) : 0)) {
    return [`waiting`, t];
  } else if (t?.type === `checkpoint_restored` && (t ? Date.parse(t.timestamp) : 0) > (e ? Date.parse(e.timestamp) : 0)) {
    return [`restored`, t];
  } else if (e) {
    return [e.enum, e];
  } else {
    return [`initializing`, null];
  }
}
function l(e) {
  if (a(e)) {
    if (e.status === `error` || e.status === `exit`) {
      return [`crashed`, null];
    } else if (e.latest_approval_contents && e.latest_approval_contents.type === `actions_request` || e.latest_permission_contents && e.latest_permission_contents.type === `permission_request`) {
      return [`paused`, null];
    } else {
      return c(e.latest_status_contents, e.latest_loop_contents);
    }
  } else {
    return [`finished`, null];
  }
}
var ee;
var u;
function d() {
  return (d = e(() => {
    ee = [`new`, `running`, `claimed`, `resuming`];
    u = new Set(Object.keys({
      initializing: true,
      working: true,
      waiting: true,
      blocked: true,
      paused: true,
      queued: true,
      rolledBack: true,
      finished: true,
      resumed: true,
      resume_requested: true,
      resume_requested_frontend: true,
      suspend_requested: true,
      suspend_requested_frontend: true,
      restored: true,
      crashed: true,
      expired: true
    }));
  }))();
}
function te(e) {
  return e.map(e => e.text).join(``);
}
function f() {
  return (f = e(() => {}))();
}
function ne(e, t) {
  return t ?? e;
}
function p() {
  return (p = e(() => {}))();
}
function re(e, t) {
  return e.type === t;
}
function ie(e) {
  return m.has(e.type);
}
function ae(e) {
  return e !== undefined && h.has(e);
}
var m;
var oe;
var se;
var h;
function ce() {
  return (ce = e(() => {
    d();
    m = new Set([`user_message`, `initial_user_message`, `send_secrets`]);
    oe = new Set([`play`, `pause`, `stop`, `queued`, `initializing_with_rollback`, `checkpoint_restore_requested`, `checkpoint_restored`]);
    se = [`initial_user_message`, `user_message`, `send_secrets`, `pr_comment`, `pr_comment_group`, `checkpoint_restore_requested`];
    h = new Set(se);
  }))();
}
function le(e) {
  return `${_}${e}`;
}
function ue(e) {
  return e?.startsWith(_) ?? false;
}
function de(e) {
  return ue(e) && e?.slice(21) || null;
}
function fe(e) {
  return b.includes(e);
}
function pe(e) {
  return S.includes(e);
}
function me(e) {
  return v.includes(e);
}
function he(e) {
  return v.find(t => y[t] === e);
}
var g;
var _;
var v;
var y;
var b;
var x;
var S;
var C;
var w;
function T() {
  return (T = e(() => {
    g = `devin-2-5.devin-auto.devin-auto-fast.devin-fast-opus.devin_lite.devin-ultra.devin-fast-ultra.devin-free-for-teams.devin-swe-2-low.devin-swe-2-high.devin-swe-2-max.devin-swe-2-priority-low.devin-swe-2-priority-high.devin-swe-2-priority-max.devin-swe-2-lightning-low.devin-swe-2-lightning-high.devin-swe-2-lightning-max.devin-swe-2-flash-medium.devin-swe-2-flash-high.devin-swe-2-flash-max.devin-swe-2-flash-lightning-medium.devin-swe-2-flash-lightning-high.devin-swe-2-flash-lightning-max.devin-gpt-6-astra.devin-fable-5-1.devin-opus-5-5.devin-gpt-6-sol.devin-gpt-6-1-sol`.split(`.`);
    _ = `devin-internal-model:`;
    v = `normal.fast.fusion.fusion-fast.lite.ultra.fast-ultra.free-for-teams.swe-2-medium.swe-2-high.swe-2-max.swe-2-priority-medium.swe-2-priority-high.swe-2-priority-max.swe-2-lightning-medium.swe-2-lightning-high.swe-2-lightning-max.swe-2-flash-medium.swe-2-flash-high.swe-2-flash-max.swe-2-flash-lightning-medium.swe-2-flash-lightning-high.swe-2-flash-lightning-max.gpt-6-astra.gpt-5-6.fable-5-1.opus-5-5.gpt-6-sol.gpt-6-1-sol.frontend-dev`.split(`.`);
    y = {
      normal: `devin-2-5`,
      fast: `devin-fast-opus`,
      fusion: `devin-auto`,
      "fusion-fast": `devin-auto-fast`,
      lite: `devin_lite`,
      ultra: `devin-ultra`,
      "fast-ultra": `devin-fast-ultra`,
      "free-for-teams": `devin-free-for-teams`,
      "swe-2-medium": `devin-swe-2-low`,
      "swe-2-high": `devin-swe-2-high`,
      "swe-2-max": `devin-swe-2-max`,
      "swe-2-priority-medium": `devin-swe-2-priority-low`,
      "swe-2-priority-high": `devin-swe-2-priority-high`,
      "swe-2-priority-max": `devin-swe-2-priority-max`,
      "swe-2-lightning-medium": `devin-swe-2-lightning-low`,
      "swe-2-lightning-high": `devin-swe-2-lightning-high`,
      "swe-2-lightning-max": `devin-swe-2-lightning-max`,
      "swe-2-flash-medium": `devin-swe-2-flash-medium`,
      "swe-2-flash-high": `devin-swe-2-flash-high`,
      "swe-2-flash-max": `devin-swe-2-flash-max`,
      "swe-2-flash-lightning-medium": `devin-swe-2-flash-lightning-medium`,
      "swe-2-flash-lightning-high": `devin-swe-2-flash-lightning-high`,
      "swe-2-flash-lightning-max": `devin-swe-2-flash-lightning-max`,
      "gpt-6-astra": `devin-gpt-6-astra`,
      "gpt-5-6": `devin-gpt-5-6`,
      "fable-5-1": `devin-fable-5-1`,
      "opus-5-5": `devin-opus-5-5`,
      "gpt-6-sol": `devin-gpt-6-sol`,
      "gpt-6-1-sol": `devin-gpt-6-1-sol`,
      "frontend-dev": `devin-frontend-dev`
    };
    b = [`normal`, `fast`, `fusion`, `lite`, `ultra`, `fast-ultra`];
    x = [`swe-2-medium`, `swe-2-high`, `swe-2-max`, `swe-2-priority-medium`, `swe-2-priority-high`, `swe-2-priority-max`, `swe-2-flash-medium`, `swe-2-flash-high`, `swe-2-flash-max`, `swe-2-flash-lightning-medium`, `swe-2-flash-lightning-high`, `swe-2-flash-lightning-max`, `opus-5-5`, `gpt-6-1-sol`, `gpt-6-sol`, `gpt-5-6`, `gpt-6-astra`, `swe-2-lightning-medium`, `swe-2-lightning-high`, `swe-2-lightning-max`, `fable-5-1`];
    S = [...b, ...x];
    C = {
      "devin-2-5": `devin-fast-opus`
    };
    w = Object.fromEntries(Object.entries(C).map(([e, t]) => [t, e]));
  }))();
}
function ge(e) {
  if (e) {
    return k;
  } else {
    return A;
  }
}
function _e(e) {
  return {
    startOnLoad: false,
    theme: `base`,
    securityLevel: `antiscript`,
    themeVariables: ge(e),
    themeCSS: `.nodeLabel p, .edgeLabel p { color: inherit; }`,
    logLevel: 5
  };
}
function E(e) {
  let t = N[e.toLowerCase()] ?? e;
  let n = M.exec(t);
  if (!n) {
    return null;
  }
  let r = n[1];
  if (r.length <= 4) {
    r = r.split(``).map(e => e + e).join(``);
  }
  if (r.length === 8 && r.slice(6).toLowerCase() !== `ff`) {
    return null;
  }
  let i = e => {
    let t = parseInt(r.slice(e, e + 2), 16) / 255;
    if (t <= 0.03928) {
      return t / 12.92;
    } else {
      return ((t + 0.055) / 1.055) ** 2.4;
    }
  };
  return i(0) * 0.2126 + i(2) * 0.7152 + i(4) * 0.0722;
}
function D(e, t) {
  return (Math.max(e, t) + 0.05) / (Math.min(e, t) + 0.05);
}
function ve(e) {
  return e.split(`
`).map(e => {
    let t = j.exec(e);
    if (!t) {
      return e;
    }
    let n = t[0];
    let r = e.slice(n.length).trimEnd();
    let i = e.slice(n.length + r.length);
    let a = r.endsWith(`;`) ? r.slice(0, -1) : r;
    let o = r.endsWith(`;`) ? `;` : ``;
    let s = a.split(`,`).map(e => e.trim());
    let c;
    for (let t of s) {
      let n = t.indexOf(`:`);
      if (n === -1) {
        continue;
      }
      let r = t.slice(0, n).trim().toLowerCase();
      let i = t.slice(n + 1).trim();
      if (r === `color`) {
        return e;
      }
      if (r === `fill`) {
        c = i;
      }
    }
    if (c === undefined) {
      return e;
    }
    let l = E(c);
    if (l === null) {
      return e;
    } else {
      return `${n}${a},color:${D(l, I) >= D(l, L) ? P : F}${o}${i}`;
    }
  }).join(`
`);
}
var O;
var k;
var A;
var j;
var M;
var N;
var P;
var F;
var I;
var L;
function R() {
  return (R = e(() => {
    O = `ui-sans-serif, -apple-system, system-ui, Segoe UI, Helvetica`;
    k = {
      primaryColor: `#222`,
      primaryTextColor: `#fff`,
      primaryBorderColor: `#333`,
      lineColor: `#666`,
      mainBkg: `#111`,
      nodeBorder: `#222`,
      clusterBkg: `#161616`,
      clusterBorder: `#222`,
      textColor: `#ccc`,
      titleColor: `#fff`,
      labelTextColor: `#ccc`,
      activeBorderColor: `#333`,
      activeTextColor: `#fff`,
      altBackground: `#161616`,
      noteTextColor: `#ccc`,
      noteBkgColor: `#222`,
      noteBorderColor: `#333`,
      nodeBkg: `#111`,
      actorBkg: `#161616`,
      actorBorder: `#444`,
      signalColor: `#666`,
      signalTextColor: `#ccc`,
      classText: `#ccc`,
      labelBoxBkgColor: `#111`,
      labelBoxBorderColor: `#222`,
      fontFamily: O,
      fontSize: `16px`,
      edgeLabelBackground: `#161616`,
      tertiaryColor: `#333`
    };
    A = {
      primaryColor: `#eaeaea`,
      primaryTextColor: `#333`,
      primaryBorderColor: `#ccc`,
      lineColor: `#999`,
      mainBkg: `#ffffff`,
      nodeBorder: `#dddddd`,
      clusterBkg: `#f8f8f8`,
      clusterBorder: `#dddddd`,
      textColor: `#333`,
      titleColor: `#444`,
      labelTextColor: `#333`,
      activeBorderColor: `#aaaaaa`,
      activeTextColor: `#333`,
      altBackground: `#f8f8f8`,
      noteTextColor: `#333`,
      noteBkgColor: `#fff5ad`,
      noteBorderColor: `#e6d280`,
      nodeBkg: `#ffffff`,
      actorBkg: `#ffffff`,
      actorBorder: `#cccccc`,
      signalColor: `#999999`,
      signalTextColor: `#333333`,
      classText: `#333333`,
      labelBoxBkgColor: `#ffffff`,
      labelBoxBorderColor: `#dddddd`,
      fontFamily: O,
      fontSize: `16px`,
      edgeLabelBackground: `#ffffff`,
      tertiaryColor: `#dddddd`
    };
    j = /^\s*(?:style|classDef)\s+\S+\s+/;
    M = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
    N = {
      white: `#ffffff`,
      black: `#000000`,
      red: `#ff0000`,
      green: `#008000`,
      blue: `#0000ff`,
      yellow: `#ffff00`,
      orange: `#ffa500`,
      purple: `#800080`,
      pink: `#ffc0cb`,
      gray: `#808080`,
      grey: `#808080`,
      lightgray: `#d3d3d3`,
      lightgrey: `#d3d3d3`,
      lightblue: `#add8e6`,
      lightgreen: `#90ee90`,
      lightyellow: `#ffffe0`
    };
    P = `#111111`;
    F = `#f5f5f5`;
    I = E(P) ?? 0;
    L = E(F) ?? 1;
  }))();
}
var z;
var B;
var V;
var H;
var U;
var ye;
var W;
var G;
var K;
var be;
var xe;
var Se;
var Ce;
var we;
var Te;
var Ee;
var De;
var Oe;
var ke;
var Ae;
var je;
var Me;
var Ne;
var Pe;
var q;
function Fe() {
  return (Fe = e(() => {
    z = {
      rendered: `initial_user_message.user_message.generic_system_message.inbox_update.user_question_answered.devin_message.send_secrets.request_secret.network_access_request.session_access_requested.local_access_requested.handoff_requested.handoff_resolved.local_handoff_offered.local_handoff_resolved.suggest_save_secret.first_session_message.shell_process_started.multi_edit_result.multi_read_result.active_app_update.computer_use.search_file_commands.web_search.web_get_contents.page_content_read.slack_tool_use.teams_agentic_reply.work_item_linked.work_item_unlinked.slack_sync_update.teams_sync_update.google_chat_sync_update.wdw_tool_use.outpost_queue_update.one_line_thoughts.thought_summary.devin_thoughts.todo_update.code_report_end.code_scan_started.code_scan_batch_started.code_scan_finished.approve_deploy.enter_test_mode.pr_created.perforce_changelist_shelved.pr_take_over.pr_comment.review_findings_available.review_started.pr_close.pr_merge_conflict.ack_branch_push.bot_comment_ignored.bot_comment_ignored_group.check_run_completed.status_completed.git_status.git_push.git_view_pr.gh_pr_checks.git_pr_checks.git_ci_job_logs.git_update_pr.git_comment_on_pr.git_stack_incoming.knowledge_update.knowledge_agentic_update.knowledge_agentic_create.knowledge_agentic_delete.knowledge_suggestion_viewed.knowledge_suggestions_listed.knowledge_suggestions_dismissed.note_used.repo_note_auto_import.propose_subprojects.setup_steps_updated.setup_steps_updated_partial.mcp_auth_request.mcp_auth_success.mcp_auth_error.mcp_server_list_started.mcp_tool_list_started.mcp_tool_call_started.mcp_resource_read_started.scripted_tools_started.workflow_run_started.playbook_retrieved.playbook_triggered.playbook_agentic_update.session_agentic_suggestion.session_agentic_suggestion_accepted.skill_activated.skill_deactivated.skill_searched.skill_user_invoked.skills_listed.skills_reloaded.skill_pr_suggestion.environment_config_suggestion.code_scan_profile_suggestion.plushie_request.imessage_connect_prompt.repo_creation_prompt.slack_connect_prompt.repo_picker_prompt.setup_card_prompt.campaign_metric_card.code_scan_setup_form.bot_budget_proposal.options_prompt.mcp_form_requested.memory_drive_synced.stop.archive.devin_suspended.recording_started.recording_stopped.rules_injected.shared_file_injected.permission_request.wait_command_start.stop_command.voice_event.set_voice_mode.model_degradation.session_notice.chat_member_change.remote_provisioning_status.report_blocker.automation_scratch_update.memory_update.personal_plugin_update.set_devin_version.auto_route_decision.internal_debugging.subagent_started.subagent_tool_call.explore_tool_action.browser_preview.app_deployed.plan.session_recap.hook_execution`.split(`.`),
      fetch_only: `messages_in_queued.task_tracker_update.set_voice_mode.session_segmentation.session_analysis.knowledge_insights.skills_insights.shell_process_completed.shell_process_completed_background.editor_update.knowledge_generation_start.knowledge_generation_error.knowledge_suggestion.skill_pr_accepted.skill_pr_completed.skill_pr_error.environment_config_completed.environment_config_error.environment_config_dismissed.code_scan_profile_completed.code_scan_profile_error.code_scan_profile_dismissed.bot_budget_proposal_accepted.repo_creation_completed.bot_setup_confirmed.bot_setup_prompt.options_prompt_answered.setup_card_answered_in_chat.mcp_form_answered.code_scan_setup_form_submitted.code_scan_setup_form_dismissed.pr_stacked.network_access_updated.session_access_answered.desktop_status.outpost_operator_message.progress_update.permission_resolved.shell_interpretation_failed.ignored_gh_comment.repo_index_decision.context_growth_update.guardrail_check_started.guardrail_check_finished.guardrail_action.sidechain_request.sidechain_stopped.subagent_updated.subagent_finished.plan_accepted.workflow_run_completed.workflow_agent_update.session_settle_subscribed.child_session_settled.attachment_pinned.pinned_attachments_update.attachment_live_update.devin_message_revision.session_title_update`.split(`.`)
    };
    B = [`session_title_update`];
    V = `initial_user_message.user_message.devin_message.plan.plan_accepted.send_secrets.request_secret.network_access_request.session_access_requested.local_access_requested.handoff_requested.handoff_resolved.local_handoff_offered.local_handoff_resolved.local_access_state_changed.local_access_approval_mode_changed.suggest_save_secret.repo_setup_warning.pr_created.perforce_changelist_shelved.pr_take_over.pr_comment.review_findings_available.pr_merge_conflict.bot_comment_ignored.knowledge_agentic_update.knowledge_agentic_create.knowledge_agentic_delete.knowledge_suggestion.mcp_auth_request.mcp_auth_success.mcp_auth_error.playbook_agentic_update.session_agentic_suggestion.permission_request.git_stack_incoming.browser_preview.app_deployed.workflow_run_started.report_blocker.skill_pr_suggestion.environment_config_suggestion.code_scan_profile_suggestion.bot_budget_proposal.options_prompt.mcp_form_requested.plushie_request.imessage_connect_prompt.repo_creation_prompt.slack_connect_prompt.repo_picker_prompt.setup_card_prompt.campaign_metric_card.code_scan_setup_form.code_scan_setup_form_submitted.code_scan_setup_form_dismissed.memory_drive_synced.code_scan_started.code_scan_batch_started.code_scan_finished.first_session_message.suggest_testing_setup.save_secret_response.user_question_answered.session_recap.session_settle_subscribed.child_session_settled.voice_event`.split(`.`);
    H = [`pr_comment`, `bot_comment_ignored`];
    U = [`bot_comment_ignored`];
    ye = `initial_user_message.user_message.send_secrets.devin_message.plan.pr_created.pr_take_over.pr_comment.review_findings_available.git_stack_incoming.knowledge_update.knowledge_agentic_update.knowledge_agentic_create.knowledge_agentic_delete.knowledge_suggestion_viewed.knowledge_suggestions_listed.knowledge_suggestions_dismissed.playbook_agentic_update.bot_budget_proposal.options_prompt.mcp_form_requested.playbook_triggered.session_agentic_suggestion.permission_request.mcp_auth_request.mcp_auth_success.mcp_auth_error.request_secret.suggest_save_secret.network_access_request.session_access_requested.local_access_requested.handoff_requested.skill_pr_suggestion.skill_pr_completed.skill_pr_error.environment_config_suggestion.environment_config_completed.environment_config_error.environment_config_dismissed.code_scan_started.code_scan_batch_started.code_scan_finished.code_scan_profile_suggestion.code_scan_setup_form.memory_drive_synced.plushie_request.imessage_connect_prompt.repo_creation_prompt.slack_connect_prompt.repo_picker_prompt.setup_card_prompt.campaign_metric_card.first_session_message.devin_suspended.model_degradation.session_notice.chat_member_change.remote_provisioning_status.report_blocker.auto_route_decision.set_devin_version.wait_command_start.workflow_run_started.browser_preview.app_deployed.voice_event.set_voice_mode.user_question_answered`.split(`.`);
    W = [`auto_route_decision`, `remote_provisioning_status`, `mcp_auth_request`, `mcp_form_requested`];
    G = {
      create_tools: [`devin_session_create`, `create_session`],
      code_scan_tool: `devin_code_scan_manage`,
      code_scan_remediate_actions: [`remediate_finding`, `remediate_findings`],
      created_session_id: `(?:session_id=|Session ID: )(?:devin-)?([0-9a-f]{32})(?=\\s|$)`
    };
    K = {
      devin_automation_manage: `automation`,
      devin_knowledge_manage: `knowledge`,
      devin_playbook_manage: `playbook`,
      devin_schedule_manage: `schedule`,
      devin_mcp_server_manage: `mcp_server`,
      devin_knowledge: `knowledge`,
      devin_playbooks: `playbook`
    };
    be = `mcp_form_requested.user_message.initial_user_message.user_question_answered.voice_event.send_secrets.devin_message.session_notice.chat_member_change.permission_request.mcp_auth_request.request_secret.suggest_save_secret.network_access_request.session_access_requested.local_access_requested.handoff_requested.bot_budget_proposal.options_prompt.environment_config_suggestion.code_scan_setup_form.report_blocker.set_voice_mode.git_stack_incoming.mcp_auth_success.mcp_auth_error.plushie_request.code_scan_started.code_scan_batch_started.imessage_connect_prompt.repo_creation_prompt.slack_connect_prompt.repo_picker_prompt.setup_card_prompt.campaign_metric_card.code_scan_profile_suggestion`.split(`.`);
    xe = {
      devin_message: {
        ref: `original_event_id`,
        answers: [`user_question_answered`, `devin_message_revision`]
      },
      request_secret: {
        ref: `request_id`,
        answers: [`send_secrets`]
      },
      mcp_auth_request: {
        ref: `server`,
        answers: [`mcp_auth_success`, `mcp_auth_error`]
      },
      skill_pr_suggestion: {
        ref: `original_event_id`,
        answers: [`skill_pr_completed`]
      },
      knowledge_agentic_create: {
        ref: `original_event_id`,
        answers: [`knowledge_agentic_update_accepted`]
      },
      knowledge_agentic_update: {
        ref: `original_event_id`,
        answers: [`knowledge_agentic_update_accepted`]
      },
      knowledge_agentic_delete: {
        ref: `original_event_id`,
        answers: [`knowledge_agentic_delete_accepted`]
      },
      workflow_run_started: {
        ref: `shell_id`,
        answers: [`workflow_run_completed`]
      },
      plan: {
        ref: `accepted_event_id`,
        answers: [`plan_accepted`]
      },
      playbook_agentic_update: {
        ref: `original_event_id`,
        answers: [`playbook_agentic_update_accepted`]
      },
      session_agentic_suggestion: {
        ref: `original_event_id`,
        answers: [`session_agentic_suggestion_accepted`]
      },
      options_prompt: {
        ref: `original_event_id`,
        answers: [`options_prompt_answered`]
      },
      setup_card_prompt: {
        ref: `original_event_id`,
        answers: [`setup_card_answered_in_chat`]
      },
      mcp_form_requested: {
        ref: `original_event_id`,
        answers: [`mcp_form_answered`]
      },
      bot_budget_proposal: {
        ref: `original_event_id`,
        answers: [`bot_budget_proposal_accepted`]
      },
      repo_creation_prompt: {
        ref: `original_event_id`,
        answers: [`repo_creation_completed`]
      },
      environment_config_suggestion: {
        ref: `original_event_id`,
        answers: [`environment_config_completed`, `environment_config_error`, `environment_config_dismissed`]
      },
      code_scan_profile_suggestion: {
        ref: `original_event_id`,
        answers: [`code_scan_profile_completed`, `code_scan_profile_error`, `code_scan_profile_dismissed`]
      },
      code_scan_setup_form: {
        ref: `source_event_id`,
        answers: [`code_scan_setup_form_submitted`, `code_scan_setup_form_dismissed`]
      },
      network_access_request: {
        ref: `request_id`,
        answers: [`network_access_updated`]
      },
      session_access_requested: {
        ref: `request_id`,
        answers: [`session_access_answered`]
      },
      local_access_requested: {
        ref: `request_id`,
        answers: [`local_access_state_changed`, `local_access_approval_mode_changed`]
      },
      suggest_save_secret: {
        ref: `request_id`,
        answers: [`save_secret_response`]
      },
      handoff_requested: {
        ref: `request_id`,
        answers: [`handoff_resolved`]
      },
      permission_request: {
        ref: `request_id`,
        answers: [`permission_resolved`]
      }
    };
    Se = `initial_user_message.user_message.devin_message.plan.plan_accepted.send_secrets.request_secret.network_access_request.session_access_requested.local_access_requested.handoff_requested.handoff_resolved.local_handoff_offered.local_handoff_resolved.local_access_state_changed.local_access_approval_mode_changed.suggest_save_secret.pr_created.pr_take_over.pr_comment.review_findings_available.pr_merge_conflict.bot_comment_ignored.knowledge_agentic_update.knowledge_agentic_create.knowledge_agentic_delete.mcp_auth_request.mcp_auth_success.mcp_auth_error.playbook_agentic_update.session_agentic_suggestion.save_secret_response.user_question_answered.session_recap.pr_close.browser_preview.app_deployed.attachment_pinned.git_stack_incoming.session_segmentation.session_analysis.knowledge_insights.skills_insights.workflow_run_started.workflow_run_completed.set_voice_mode.code_scan_started.pr_stacked.environment_config_suggestion.environment_config_completed.environment_config_dismissed.skill_pr_completed.skill_user_invoked.devin_message_revision.sidechain_request.sidechain_stopped.subagent_updated`.split(`.`);
    Ce = [`messages_in_queued`, `initialized`, `declare_setup_level`, `suggest_setup_steps_changes`, `model_degradation`, `set_devin_version`, `auto_route_decision`, `slack_sync_update`, `teams_sync_update`, `session_title_update`, `google_chat_sync_update`, `outpost_queue_update`, `desktop_status`, `request_speed_update`, `todo_update`, `pinned_attachments_update`, `attachment_live_update`, `plugins_activated`, `acu_consumption_at_last_user_interaction`, `status_update`, `simple_activity_update`, `stop_eta_update`, `suggested_reply`, `one_line_thoughts`, `outpost_operator_message`];
    we = {
      initial_user_message: 120,
      user_message: 80,
      user_question_answered: 80,
      send_secrets: 72,
      devin_message: 120,
      plan: 140,
      pr_created: 74,
      pr_take_over: 94,
      request_secret: 78,
      suggest_save_secret: 100,
      network_access_request: 132,
      session_access_requested: 168,
      local_access_requested: 164,
      handoff_requested: 164,
      session_agentic_suggestion: 400,
      permission_request: 18,
      git_stack_incoming: 132,
      browser_preview: 46,
      app_deployed: 96,
      workflow_run_started: 69,
      report_blocker: 70,
      skill_pr_suggestion: 121,
      environment_config_suggestion: 153,
      code_scan_profile_suggestion: 231,
      bot_budget_proposal: 313,
      options_prompt: 280,
      plushie_request: 544,
      imessage_connect_prompt: 160,
      repo_creation_prompt: 300,
      slack_connect_prompt: 160,
      repo_picker_prompt: 359,
      setup_card_prompt: 359,
      campaign_metric_card: 272,
      code_scan_setup_form: 344,
      code_scan_started: 74,
      code_scan_batch_started: 74,
      code_scan_finished: 74,
      first_session_message: 96,
      voice_event: 80
    };
    Te = {
      initial_user_message: 340,
      user_message: 140,
      user_question_answered: 140,
      devin_message: 240,
      code_scan_started: 74,
      code_scan_batch_started: 74,
      code_scan_finished: 74,
      voice_event: 140
    };
    Ee = [`check_run_created`, `check_run_completed`, `live_chain_update`, `checkpoint_created`, `checkpoint_restored`, `ack_gh_comment`, `ack_gh_lint_failure`, `loaded_repo_setup_info`, `log_file_updated`, `shared_file_updated`, `automation_tools_updated`, `chatgpt_token_sharing_updated`, `session_geo_restricted`, `mcp_access_changed`, `mcp_form_requested`, `scratchpad_synced`, `skills_available`, `iteration_stats`, `is_typing`, `iteration_checkpoint`, `session_snapshot`, `repo_setup_initialized`, `repo_setup_status_changed`, `subagent_chain_head`, `queue_op`];
    De = [`simple_activity_update`, `stop_eta_update`, `suggested_reply`];
    Oe = [`plugins_activated`, `task_tracker_update`, `messages_in_queued`, `outpost_operator_message`, `status_update`, `attachment_live_update`, `initialized`, `session_title_update`, `declare_setup_level`, `suggest_setup_steps_changes`, `desktop_status`, `acu_consumption_at_last_user_interaction`];
    ke = `plugins_activated.session_title_update.initialized.session_recap.devin_message.devin_message_revision.user_message.initial_user_message.messages_in_queued.generic_system_message.devin_thoughts.one_line_thoughts.thought_summary.progress_update.plan.plan_accepted.todo_update.rules_injected.shared_file_injected.hook_execution.shell_process_started.shell_process_completed.shell_process_completed_background.terminal_update.terminal_close.shell_interpretation_failed.browser_action_started.browser_action_completed.active_app_update.editor_update.multi_edit_result.multi_read_result.search_file_commands.explore_tool_action.code_report_end.computer_use.browser_preview.app_deployed.attachment_pinned.pinned_attachments_update.attachment_live_update.web_search.web_get_contents.page_content_read.user_question_answered.eval_prompt.edit_eval_prompt.eval_command.send_secrets.eval_result.approve_deploy.approve_test_app.request_secret.suggest_save_secret.save_secret_response.network_access_request.session_access_requested.network_access_updated.session_access_answered.local_access_requested.handoff_requested.handoff_resolved.local_handoff_offered.local_handoff_resolved.local_access_state_changed.local_access_approval_mode_changed.enter_test_mode.enter_planning.exit_planning.actions_request.actions_approval.actions_rejection.approval_mode_set.set_devin_version.recording_started.recording_stopped.child_session_settled.subagent_tool_call.subagent_started.subagent_finished.session_settle_subscribed.slack_tool_use.teams_agentic_reply.inbox_update.work_item_linked.work_item_unlinked.move_to_code_channel.wait_command_start.stop_command.voice_event.set_voice_mode.model_degradation.session_notice.chat_member_change.remote_provisioning_status.report_blocker.outpost_queue_update.outpost_operator_message.first_session_message.pr_created.pr_take_over.git_push.git_view_pr.gh_pr_checks.git_pr_checks.git_ci_job_logs.git_update_pr.git_comment_on_pr.git_stack_incoming.perforce_changelist_shelved.pr_close.pr_comment.pr_comment_group.bot_comment_ignored.check_run_completed.status_completed.ack_branch_push.pr_merge_conflict.pr_dequeued.pr_stacked.git_status.retrigger_pr_comment.repo_index_decision.ignored_gh_comment.session_segmentation.session_analysis.desktop_status.structured_io_update.structured_output_update.context_growth_update.acu_consumption_at_last_user_interaction.note_used.note_used_group.knowledge_insights.repo_note_auto_import.knowledge_update.knowledge_generation_start.knowledge_generation_error.knowledge_agentic_update.knowledge_agentic_create.knowledge_agentic_update_accepted.knowledge_agentic_delete.knowledge_agentic_delete_accepted.knowledge_suggestion_viewed.knowledge_suggestions_listed.knowledge_suggestions_dismissed.mcp_tool_call_started.mcp_tool_call.mcp_resource_read_started.mcp_resource_read.mcp_auth_request.mcp_auth_success.mcp_auth_error.mcp_server_list_started.mcp_server_list.mcp_tool_list_started.mcp_tool_list.scripted_tools_started.scripted_tools.permission_request.permission_resolved.workflow_run_started.workflow_run_completed.workflow_agent_update.skill_activated.skill_searched.citation_snippet.citation_full_file.message_tldr.user_reaction.skill_deactivated.skill_user_invoked.skills_insights.skills_listed.skills_reloaded.skill_pr_suggestion.skill_pr_completed.skill_pr_error.setup_steps_updated.setup_steps_updated_partial.propose_subprojects.declare_setup_level.suggest_setup_steps_changes.repo_setup_note_updated.guardrail_check_started.guardrail_check_finished.guardrail_action.updated_master_plan.user_update_master_plan.new_master_plan_step.playbook_step_report.playbook_retrieved.playbook_triggered.playbook_agentic_update.playbook_agentic_update_accepted.bot_budget_proposal.bot_budget_proposal_accepted.repo_creation_completed.bot_setup_prompt.bot_setup_confirmed.options_prompt.options_prompt_answered.setup_card_answered_in_chat.mcp_form_requested.mcp_form_answered.plushie_request.imessage_connect_prompt.repo_creation_prompt.slack_connect_prompt.repo_picker_prompt.setup_card_prompt.campaign_metric_card.session_agentic_suggestion.session_agentic_suggestion_accepted.environment_config_suggestion.environment_config_completed.environment_config_error.environment_config_dismissed.code_scan_started.code_scan_batch_started.code_scan_finished.code_scan_profile_suggestion.code_scan_profile_completed.code_scan_profile_error.code_scan_profile_dismissed.code_scan_setup_form.code_scan_setup_form_submitted.code_scan_setup_form_dismissed.memory_drive_synced.status_update.simple_activity_update.stop_eta_update.suggested_reply.task_tracker_update.devin_suspended.stop.archive.pause.play.queued.initializing.initializing_with_rollback.slack_sync_update.teams_sync_update.google_chat_sync_update.automation_scratch_update.memory_update.personal_plugin_update.wdw_tool_use.review_findings_available.review_started.bot_comment_ignored_group.auto_route_decision.internal_debugging.sidechain_request.sidechain_stopped.subagent_updated.check_run_created.checkpoint_restore_requested.checkpoint_restored.repo_note_auto_import_group.request_speed_update`.split(`.`);
    Ae = [`session_settle_subscribed`];
    je = [`knowledge_insights`, `skills_insights`, `local_access_requested`, `local_access_state_changed`, `local_access_approval_mode_changed`, `attachment_pinned`, `pinned_attachments_update`];
    Me = [`live_chain_update`, `ack_gh_comment`, `ack_gh_lint_failure`, `loaded_repo_setup_info`, `log_file_updated`, `automation_tools_updated`, `chatgpt_token_sharing_updated`, `mcp_access_changed`, `iteration_checkpoint`, `session_snapshot`, `repo_setup_initialized`, `repo_setup_status_changed`, `subagent_chain_head`, `queue_op`];
    Ne = [`status_update`, `last_timestamp`, `pr_created`, `pr_take_over`, `pr_close`];
    Pe = {
      changes: [`multi_edit_result`],
      browser: [`active_app_update`, `computer_use`, `enter_test_mode`],
      citations: [`citation_snippet`, `citation_full_file`]
    };
    q = {
      display: z,
      thread_anchor_extras: B,
      summary: V,
      summary_group_collapsed: H,
      summary_session_grouped: U,
      top_level: ye,
      top_level_viewer_gated: W,
      session_start: G,
      manage_tools: K,
      bot_conversation: be,
      card_answers: xe,
      spine: Se,
      spine_latest: Ce,
      worklog_anchor_default_px: 26,
      worklog_cluster_px: 26,
      worklog_anchor_gap_px: 20,
      worklog_anchor_overrides_px: we,
      worklog_narrow_max_width_px: 480,
      worklog_narrow_anchor_overrides_px: Te,
      exclude_from_full_load: Ee,
      full_load_keep_last_only: De,
      replay_keep_last_only_extras: Oe,
      replay_event_types: ke,
      replay_state_only: Ae,
      replay_force_emit: je,
      exclude_from_live_stream: Me,
      multi_session_filter: Ne,
      workspace_tab_pages: Pe
    };
  }))();
}
function Ie(e, t) {
  let n = t !== undefined && t <= Q ? He[e] ?? X[e] : X[e];
  if (n === undefined) {
    return q.worklog_anchor_default_px;
  } else {
    return n + Z;
  }
}
function Le(e, t) {
  if (Be.has(e)) {
    return Ie(e, t);
  } else {
    return q.worklog_cluster_px;
  }
}
var J;
var Re;
var Y;
var ze;
var Be;
var Ve;
var X;
var He;
var Z;
var Q;
function $() {
  return ($ = e(() => {
    Fe();
    J = new Set(q.display.rendered);
    [...q.display.rendered, ...q.display.fetch_only];
    new Set(q.summary);
    new Set(q.spine);
    new Set(q.spine_latest);
    Re = new Set(q.summary_group_collapsed);
    Y = new Set(q.summary_session_grouped);
    ze = new Set(q.top_level_viewer_gated);
    Be = new Set(q.top_level.filter(e => J.has(e) && !Y.has(e) && !ze.has(e)));
    q.exclude_from_full_load;
    q.full_load_keep_last_only;
    new Set(q.exclude_from_live_stream);
    q.multi_session_filter;
    Ve = q.workspace_tab_pages;
    X = q.worklog_anchor_overrides_px;
    He = q.worklog_narrow_anchor_overrides_px;
    Z = q.worklog_anchor_gap_px;
    Q = q.worklog_narrow_max_width_px;
  }))();
}
export { re as A, d as B, me as C, h as D, m as E, te as F, s as G, n as H, ee as I, o as L, p as M, ne as N, ce as O, f as P, l as R, pe as S, oe as T, i as U, t as V, a as W, g as _, Ve as a, le as b, ve as c, x as d, w as f, b as g, C as h, Q as i, ae as j, ie as k, _e as l, y as m, Re as n, Le as o, v as p, Z as r, $ as s, J as t, R as u, he as v, fe as w, de as x, T as y, r as z };