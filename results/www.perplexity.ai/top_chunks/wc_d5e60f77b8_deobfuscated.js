import { o as e, r as t } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { A as n, X as r, Z as i } from "./vendors__v2-Dbxk2xdh.js";
import { Ei as a, Nr as o, cr as s, da as c, gn as l, hr as u, ia as d, jr as f, kn as p, kt as m, lr as h, ma as g, mr as _, ur as v } from "./platform-core__v2-B1MBSjRw.js";
import { _ as y, k as b } from "./platform-components__v2-zGA6ZXIW.js";
import { $ as x, Z as S } from "./i18n__v2-Dc-CMja3.js";
import { i as C } from "./pplx-icons__v2-DQc6bhyw.js";
import { E as ee, M as te, N as w, c as T, o as ne, s as E } from "./react-query__v2-CtoTtrsH.js";
import { C as re, b as ie, k as ae, y as oe } from "./pplx-stream__v2-BktkSgNB.js";
import { Y as se } from "./lexical__v2-BvozZh6N.js";
var ce = i();
var D = `^/(finance|app/finance)/?([^/]+)?(?:/([^/]+))?(?:/([^/]+))?/?$`;
var le = `^/finance/?([^/]+)?(?:/([^/]+))?(?:/([^/]+))?/?$`;
var ue = `^\\/search(?:\\/(?<new>new))?(?:\\/(?<uuid>.+))?$`;
var de = /^\/(?:search(?:\/(?<new>new))?|computer\/tasks|session)\/(?<uuid>(?<slug>(?!(?:new|onboarding-neo)\/?$)[^/]+))\/?$/;
function fe(e) {
  let t = de.exec(e)?.groups;
  if (t?.new) {
    return undefined;
  } else {
    return t?.slug;
  }
}
var O = e(r(), 1);
var pe = {
  tiny: `tiny`,
  small: `small`,
  regular: `regular`,
  large: `large`,
  xl: `xl`,
  none: `none`
};
var me;
(function (e) {
  e.RETRY_BUTTON = `retryButton`;
  e.PRO_PAGE = `proPage`;
  e.SHARE_DROPDOWN = `shareDropdown`;
  e.PRICING_TABLE = `pricingTable`;
  e.TRY_COPILOT = `tryCopilot`;
  e.TRY_RESEARCH = `tryResearch`;
  e.TRY_LABS = `tryLabs`;
  e.PRO_HOVER_CARD_BUTTON = `proHoverCardButton`;
  e.PRO_REASONING_SELECTOR = `proReasoningSelector`;
  e.LIBRARY_PAGE = `libraryPage`;
  e.SPACES_PAGE = `spacesPage`;
  e.SPACES_LANDING = `spacesLanding`;
  e.SPACES_TEMPLATES = `spacesTemplates`;
  e.DISCOVER_TOPICS = `discoverTopics`;
  e.COLLECTIONS = `collections`;
  e.SPACES = `spaces`;
  e.THREAD_SOCIAL = `threadSocial`;
  e.MOBILE_SIGNUP = `mobileSignup`;
  e.RELATED_QUERIES = `relatedQueries`;
  e.RELATED_QUERY_UPSELL = `relatedQueryUpsell`;
  e.DEEP_RESEARCH_RELATED_QUERY_UPSELL = `deepResearchRelatedQueryUpsell`;
  e.FILE_UPLOAD = `fileUpload`;
  e.SPACES_FILE_UPLOAD = `spacesFileUpload`;
  e.TRY_PRO = `tryPro`;
  e.VIEWER_SEAT_REQUEST = `viewerSeatRequest`;
  e.HOMEPAGE_FREE_PLAN_UPSELL = `homepageFreePlanUpsell`;
  e.LOGIN_BUTTON = `loginButton`;
  e.ADD_ACCOUNT = `addAccount`;
  e.SIGNUP_BUTTON = `signupButton`;
  e.LOGIN_BUTTON_HEADER = `loginButtonHeader`;
  e.SIGNUP_BUTTON_HEADER = `signupButtonHeader`;
  e.FLOATING_SIGNUP = `floatingSignup`;
  e.SIDEBAR_LOGIN_AD = `sidebarLoginAd`;
  e.SIDEBAR_PRO_UPSELL = `sidebarProUpsell`;
  e.SIDEBAR_TEAM_INVITE = `sidebarTeamInvite`;
  e.SIDE_TEXT_PRO_UPSELL = `sideTextProUpsell`;
  e.VISITOR_GATE = `visitorGate`;
  e.HARD_VISITOR_GATE = `hardVisitorGate`;
  e.HARD_PAYWALL_GATE = `hardPaywallGate`;
  e.LIMITED_FREE_TIER_RATE_LIMITED = `limitedFreeTierRateLimited`;
  e.LIMITED_FREE_TIER_RATE_LIMITED_INPUT_BANNER = `limitedFreeTierRateLimitedInputBanner`;
  e.FRAUD_BLOCKING_GATE = `fraudBlockingGate`;
  e.FRAUD_AUTHWALL_GATE = `fraudAuthwallGate`;
  e.SHARED_THREAD_LOGIN_GATE = `sharedThreadLoginGate`;
  e.SHARED_THREAD_INSTALL_GATE = `sharedThreadInstallGate`;
  e.REQUEST_ACCESS_LOGIN_GATE = `requestAccessLoginGate`;
  e.PPLX_APP_ACCESS_LOGIN_GATE = `pplxAppAccessLoginGate`;
  e.GENERATE_IMAGE = `generateImage`;
  e.PPLX_API_PAGE = `pplxApiPage`;
  e.FILES_PAGE = `filesPage`;
  e.PURCHASES_PAGE = `purchasesPage`;
  e.GOOGLE_ONETAP_HOME = `oneTapHome`;
  e.GOOGLE_ONETAP_THREAD = `oneTapThread`;
  e.GOOGLE_ONETAP_PAGE = `oneTapPage`;
  e.GOOGLE_ONETAP_DISCOVER = `oneTapDiscover`;
  e.GOOGLE_ONETAP_UNKNOWN = `oneTap`;
  e.ONBOARDING = `onboarding`;
  e.SUBSCRIPTION_PROMO_DESCRIPTION = `subscriptionPromoDescription`;
  e.PRO_TRIAL_END_HOMEPAGE_UPSELL = `proTrialEndHomepageUpsell`;
  e.NEXTAUTH_SIGNIN_PAGE = `nextauthSignInPage`;
  e.DISCOUNT_CODE_BANNER = `discountCodeBanner`;
  e.PARTNER_CODE = `partnerCode`;
  e.ARTICLE_NEW = `articleNew`;
  e.THREAD_TO_ARTICLE = `threadToArticle`;
  e.ORG_CREATE = `orgCreate`;
  e.ORG_PANEL = `orgPanel`;
  e.LOSS_AVERSION_MODAL = `lossAversionModal`;
  e.NEW_THREAD_BUTTON = `newThreadButton`;
  e.NEW_THREAD_SHORTCUT = `newThreadShortcut`;
  e.DISCOVER_BUTTON = `discoverButton`;
  e.THREAD_BOOKMARK_BUTTON = `threadBookmarkButton`;
  e.PAGE_BOOKMARK_BUTTON = `pageBookmarkButton`;
  e.DISCOVER_FEED_BOOKMARK_BUTTON = `discoverFeedBookmarkButton`;
  e.WELCOME_BACK = `welcomeBack`;
  e.LEFT_HAND_NAV = `leftHandNav`;
  e.SETTINGS = `settings`;
  e.SEARCH_MODE_EXHAUSTED_POPOVER = `searchModeExhaustedPopover`;
  e.PRO_FEATURE_LIMIT_BANNER = `proFeatureLimitBanner`;
  e.BUY_FROM_MERCHANT_BUTTON = `buyFromMerchantButton`;
  e.FINANCE_WATCHLIST = `financeWatchlist`;
  e.DOWNLOAD_COMET = `downloadComet`;
  e.GROW_COMET = `growComet`;
  e.GROW_COMET_AFFILIATE = `growCometAffiliate`;
  e.GROW_COMET_STUDENTS = `growCometStudents`;
  e.GROW_COMET_STUDENTS_COUNTRY = `growCometStudentsCountry`;
  e.PARTNER_COMET = `partnerComet`;
  e.COMET_ONBOARDING = `cometOnboarding`;
  e.WORKSPACE_ONBOARDING = `workspaceOnboarding`;
  e.PROMO_REDEMPTION = `promoRedemption`;
  e.CONNECTORS_PAGE = `connectorsPage`;
  e.CONNECTORS_UPSELL = `connectorsUpsell`;
  e.MARKETING_LANDING_PAGE = `marketingLandingPage`;
  e.FINANCE_TRANSCRIPT = `financeTranscript`;
  e.FINANCE_RESEARCH = `financeResearch`;
  e.LJJ_LANDING_PAGE = `ljjLandingPage`;
  e.VOICE_TO_VOICE_BUTTON = `voiceToVoiceButton`;
  e.REFERRAL_PAGE = `referralPage`;
  e.SOURCES_VIEW_MORE = `sourcesViewMore`;
  e.NEWS_VIEW_MORE = `newsViewMore`;
  e.SPORTS_WATCHLIST = `sportsWatchlist`;
  e.IMAGE_GENERATION_IN_THREAD = `imageGenerationInThread`;
  e.UNSPECIFIED_GENERALIZED_UPSELL = `unspecifiedGeneralizedUpsell`;
  e.MILESTONE_ACHIEVED = `milestoneAchieved`;
  e.STUDENT_LANDING_PAGE = `studentLandingPage`;
  e.STOCK_PITCH_LANDING_PAGE = `stockPitchLandingPage`;
  e.TASKS_PAGE = `tasksPage`;
  e.MAX_URL_PAYWALL = `maxUrlPaywall`;
  e.MODEL_SELECTOR = `modelSelector`;
  e.ADVANCED_MODELS_QUOTA_LOW = `advancedModelsQuotaLow`;
  e.DISCOVER_FEED_LIKE_BUTTON = `discoverFeedLikeButton`;
  e.DISCOVER_FEED_DISLIKE_BUTTON = `discoverFeedDislikeButton`;
  e.DISCOVER_FEED_TASK_WIDGET = `discoverFeedTaskWidget`;
  e.SIDEBAR_BOTTOM_POPOVER = `sidebarBottomPopover`;
  e.HOME_SIDEBAR = `homeSidebar`;
  e.UPGRADE_MODAL = `upgradeModal`;
  e.MAX_PAGE = `maxPage`;
  e.COMET_INVITE = `cometInvite`;
  e.LOGIN_FOR_COMET_AGENT_QUERIES_IN_THREAD = `loginForCometAgentQueriesInThread`;
  e.COMET_AGENT_QUERIES_RATE_LIMITED_IN_THREAD = `cometAgentQueriesRateLimitedInThread`;
  e.COMET_SIDECAR_RECURRING_NUDGE = `cometSidecarRecurringNudge`;
  e.COMET_SIDECAR_UPGRADE = `cometSidecarUpgrade`;
  e.MS_OFFICE_ADDIN_UPGRADE = `msOfficeAddinUpgrade`;
  e.PRO_UPGRADE_IN_SIDE_HOMEPAGE = `proUpgradeInSideHomepage`;
  e.HOME_PRO_UPGRADE_TOP_BADGE = `homeProUpgradeTopBadge`;
  e.VIDEO_GENERATION_IN_THREAD = `videoGenerationInThread`;
  e.RESEARCH_UPSELL_IN_THREAD = `researchUpsellInThread`;
  e.STUDENT_VERIFICATION_UPSELL = `studentVerificationUpsell`;
  e.STUDENT_REVERIFICATION_UPSELL = `studentReverificationUpsell`;
  e.STUDENT_VERIFICATION_PAGE = `studentVerificationPage`;
  e.STUDENT_VERIFICATION_PAYWALL = `studentVerificationPaywall`;
  e.TRY_ASSISTANT_BUTTON = `tryAssistantButton`;
  e.COMET_NTP = `cometNTP`;
  e.ENTERPRISE_BILLING_BANNER = `enterpriseBillingBanner`;
  e.ORG_CREDITS_PAGE_PAYWALL = `orgCreditsPagePaywall`;
  e.ENTERPRISE_MAX_UPSELL = `enterpriseMaxUpsell`;
  e.CANVAS_GENERATION_IN_THREAD = `canvasGenerationInThread`;
  e.BROWSER_AGENT_CONFIRMATION_IN_THREAD = `browserAgentConfirmationInThread`;
  e.CLASSROOM_UPLOAD = `classroomUpload`;
  e.CLASSROOM_SPACED_REPETITION = `classroomSpacedRepetition`;
  e.ENTERPRISE_UPSELL_URL_HANDLER = `enterpriseUpsellUrlHandler`;
  e.ORG_DELETED_UPSELL = `orgDeletedUpsell`;
  e.PREMIUM_SOURCE_TOOLTIP = `premiumSourceTooltip`;
  e.COMET_WEB_ONBOARDING_PRO_TRIAL = `cometWebOnboardingProTrial`;
  e.COMET_WEB_ONBOARDING_PRO_INTRO = `cometWebOnboardingProIntro`;
  e.COMET_WEB_ONBOARDING_PLANS = `cometWebOnboardingPlans`;
  e.THREAD_UPSELL_PAYMENT_MODAL = `threadUpsellPaymentModal`;
  e.TRY_MODEL_COUNCIL = `tryModelCouncil`;
  e.HEALTH_DASHBOARD = `healthDashboard`;
  e.HEALTH_ONBOARDING_WIDGET = `healthOnboardingWidget`;
  e.FINANCE_SINGULAR_AD_GATE = `financeSingularAdGate`;
  e.FINANCE_PORTFOLIO = `financePortfolio`;
  e.FINAL_PASS_WORKFLOW = `finalPassWorkflow`;
  e.COMPUTER_UPSELL_BANNER = `computerUpsellBanner`;
  e.TEAMMATE_ELIGIBILITY_UPSELL = `teammateEligibilityUpsell`;
  e.SIDEBAR_TEAMMATES = `sidebarTeammates`;
  e.COMPUTER_MAX_SIDE_CARD = `computerMaxSideCard`;
  e.COMPUTER_PRO_SIDE_CARD = `computerProSideCard`;
  e.PRO_ANNUAL_SWITCH_SIDEBAR = `proAnnualSwitchSidebar`;
  e.COMPUTER_MAX_SIDE_CARD_ENTERPRISE_ADMIN = `computerMaxSideCardEnterpriseAdmin`;
  e.COMPUTER_MAX_SIDE_CARD_ENTERPRISE_MEMBER = `computerMaxSideCardEnterpriseMember`;
  e.COMPUTER_NEW_TASK = `computerNewTask`;
  e.COMPUTER_SUBMIT_QUERY = `computerSubmitQuery`;
  e.COMPUTER_WORKFLOW = `computerWorkflow`;
  e.COMPUTER_AUTOMATIONS = `computerAutomations`;
  e.COMPUTER_ASK_INPUT = `computerAskInput`;
  e.COMPUTER_LANDING = `computerLanding`;
  e.COMPUTER_LANDING_PAGE_MOBILE_CTA = `computerLandingPageMobileCta`;
  e.COMPUTER_PAGE = `computerPage`;
  e.COMPUTER_CREDITS_UPSELL = `computerCreditsUpsell`;
  e.COMPUTER_SLACK_PAGE = `computerSlackPage`;
  e.COMPUTER_MEMORY_PAGE = `computerMemoryPage`;
  e.HOME_COMPUTER_BADGE = `homeComputerBadge`;
  e.CREDITS_PAGE_SUBTITLE_UPGRADE = `creditsPageSubtitleUpgrade`;
  e.CREDITS_BREAKDOWN_PLAN_TOOLTIP = `creditsBreakdownPlanTooltip`;
  e.CREDITS_BREAKDOWN_PURCHASED_TOOLTIP = `creditsBreakdownPurchasedTooltip`;
  e.CREDITS_PAGE_BONUS_EXPIRY_BANNER = `creditsPageBonusExpiryBanner`;
  e.CREDITS_PAGE_UPGRADE_BANNER = `creditsPageUpgradeBanner`;
  e.CREDITS_BADGE_POPOVER_UPGRADE = `creditsBadgePopoverUpgrade`;
  e.FREE_TURN_PREVIEW_EYEBROW_UPGRADE = `freeTurnPreviewEyebrowUpgrade`;
  e.COMPUTER_ASSET_START_TASK = `computerAssetStartTask`;
  e.MEMORIES_PAGE = `memoriesPage`;
  e.ADVANCED_SEARCH_CONTEXTUAL_UPSELL = `advancedSearchContextualUpsell`;
  e.HOME_MICROSOFT_PRODUCTS_CARD = `homeMicrosoftProductsCard`;
  e.HOME_PERSONAL_CFO_CARD = `homePersonalCfoCard`;
  e.COMET_SET_DEFAULT_BROWSER_IN_THREAD = `cometSetDefaultBrowserInThread`;
  e.CREATE_SHORTCUT_IN_THREAD = `createShortcutInThread`;
  e.WAIT_FOR_CANVAS_GENERATION_IN_THREAD = `waitForCanvasGenerationInThread`;
  e.VIRTUAL_TRY_ON_IN_THREAD = `virtualTryOnInThread`;
  e.CONTEXT_LENGTH_LIMIT_IN_THREAD = `contextLengthLimitInThread`;
  e.CONNECTOR_AUTH_IN_THREAD = `connectorAuthInThread`;
  e.SHARE_LOCATION_IN_THREAD = `shareLocationInThread`;
  e.DIFFICULT_QUERY_COMPUTER_IN_THREAD = `difficultQueryComputerInThread`;
  e.DIFFICULT_QUERY_COMPUTER_FREE_USER_IN_THREAD = `difficultQueryComputerFreeUserInThread`;
  e.DIFFICULT_QUERY_PRO_UPGRADE_IN_THREAD = `difficultQueryProUpgradeInThread`;
  e.COMPLEX_QUERY_COMPUTER_REWRITE_IN_THREAD = `complexQueryComputerRewriteInThread`;
  e.COMPLEX_QUERY_COMPUTER_MONETIZATION_IN_THREAD = `complexQueryComputerMonetizationInThread`;
  e.HEALTH_DASHBOARD_UPSELL_IN_THREAD = `healthDashboardUpsellInThread`;
  e.COMPUTER_CODE_CONTEXTUAL_MAX_ACTIVATION = `computerCodeContextualMaxActivation`;
  e.COMPUTER_EFFORT_MULTIAGENT_UPSELL = `computerEffortMultiagentUpsell`;
  e.CANVAS_CONTEXTUAL_ACTIVATION = `canvasContextualActivation`;
  e.CANVAS_CONTEXTUAL_ACTIVATION_SLIDES = `canvasContextualActivationSlides`;
  e.CANVAS_CONTEXTUAL_ACTIVATION_DOCUMENT = `canvasContextualActivationDocument`;
  e.CANVAS_CONTEXTUAL_ACTIVATION_GENERIC = `canvasContextualActivationGeneric`;
  e.CANVAS_MODEL_DEGRADATION = `canvasModelDegradation`;
  e.PREMIUM_SOURCES_COMPUTER = `premiumSourcesComputer`;
  e.DEEP_RESEARCH_COMPUTER = `deepResearchComputer`;
  e.AGENTIC_INTENT_COMPUTER = `agenticIntentComputer`;
  e.FINANCE_COMPUTER = `financeComputer`;
  e.PERSONAL_FINANCE_COMPUTER = `personalFinanceComputer`;
  e.PRODUCTIVITY_CONNECTORS_COMPUTER = `productivityConnectorsComputer`;
  e.SHOPPING_INTENT_DOWNLOAD_COMET = `shoppingIntentDownloadComet`;
  e.RESTAURANT_ATTRACTIONS_INTENT_DOWNLOAD_COMET = `restaurantAttractionsIntentDownloadComet`;
  e.COMET_DOWNLOAD_BANNER = `cometDownloadBanner`;
  e.COMET_ANDROID_BANNER = `cometAndroidBanner`;
  e.COMET_IOS_DOWNLOAD = `cometIosDownload`;
  e.PRO_REFERRAL_SIDE_CARD = `proReferralSideCard`;
  e.STUDENT_VERIFICATION_SIDE_CARD = `studentVerificationSideCard`;
  e.WINBACK_CHURNED_PRO = `winbackChurnedPro`;
  e.SLACK_MCP_CONNECTORS = `slackMcpConnectors`;
  e.ENTERPRISE_CONSULTING_SIDE = `enterpriseConsultingSide`;
  e.ENTERPRISE_PQL_COMPLIANCE = `enterprisePqlCompliance`;
  e.TALK_TO_SALES_HOMEPAGE_EXPANSION = `talkToSalesHomepageExpansion`;
  e.TALK_TO_SALES_HOMEPAGE_NET_NEW = `talkToSalesHomepageNetNew`;
  e.ENTERPRISE_COMET_ADMIN = `enterpriseCometAdmin`;
  e.ENTERPRISE_CONNECTOR_CONTROLS_ADMIN = `enterpriseConnectorControlsAdmin`;
  e.ENTERPRISE_COMET_DOWNLOAD = `enterpriseCometDownload`;
  e.PREMIUM_DATA_FOR_MAX = `premiumDataForMax`;
  e.TASKS_IN_SPACES = `tasksInSpaces`;
  e.ENTERPRISE_PRO_COMPUTER_SIDE = `enterpriseProComputerSide`;
  e.GDRIVE_DIRECT_API = `gdriveDirectApi`;
  e.USC_STUDY_HUB = `uscStudyHub`;
  e.ENTERPRISE_MEMORY_ADMIN = `enterpriseMemoryAdmin`;
  e.ENTERPRISE_MEMORY_ENABLE = `enterpriseMemoryEnable`;
  e.ENTERPRISE_MEMORY_TRY = `enterpriseMemoryTry`;
  e.ENTERPRISE_ONBOARDING_CONNECTORS = `enterpriseOnboardingConnectors`;
  e.SNOWFLAKE_SERVICE_ACCOUNT_CONNECTOR = `snowflakeServiceAccountConnector`;
  e.COMPUTER_THREAD_UNSUPPORTED_APP_VERSION = `computerThreadUnsupportedAppVersion`;
  e.COMET_NTP_STUDENT_VERIFICATION = `cometNtpStudentVerification`;
  e.COMET_NTP_MOBILE_DOWNLOAD = `cometNtpMobileDownload`;
  e.PRO_USER_PRO_SEARCH_LIMIT = `proUserProSearchLimit`;
  e.PRO_USER_FILE_UPLOAD_LIMIT = `proUserFileUploadLimit`;
  e.PRO_USER_RESEARCH_LIMIT = `proUserResearchLimit`;
  e.INPUT_BANNER_ADVANCED_PREVIEW = `inputBannerAdvancedPreview`;
  e.AGENTIC_RESEARCH_RELATED_QUERY = `agenticResearchRelatedQuery`;
  e.COMPUTER_RELATED_QUERY = `computerRelatedQuery`;
  e.TASTE_OF_PRO = `tasteOfPro`;
  e.PERSONA_COMPUTER_IN_THREAD = `personaComputerInThread`;
  e.HOMEPAGE_BOTTOM_CARD_COMPUTER_ONBOARDING = `homepageBottomCardComputerOnboarding`;
  e.HOMEPAGE_BOTTOM_CARD_COMPUTER_VIP_ADVISOR = `homepageBottomCardComputerVipAdvisor`;
  e.COMPUTER_DESKTOP_LANDING_PAGE = `computerDesktopLandingPage`;
  e.COMPUTER_IN_EXCEL_LANDING_PAGE = `computerInExcelLandingPage`;
  e.COMPUTER_FOR_WINDOWS_LANDING_PAGE = `computerForWindowsLandingPage`;
  e.ARTIFACTS_PAGE = `artifactsPage`;
  e.MEMORY_PAGE = `memoryPage`;
  e.SETTINGS_BANNER_COMPUTER_VIP_ADVISOR = `settingsBannerComputerVipAdvisor`;
  e.LOGGED_OUT_HOME_SEARCH_CARD = `loggedOutHomeSearchCard`;
  e.LOGGED_OUT_HOME_COMPUTER_MODAL = `loggedOutHomeComputerModal`;
  e.LOGGED_OUT_COMPUTER_DASHBOARD_PREVIEW = `loggedOutComputerDashboardPreview`;
})(me ||= {});
var he = new Set(Object.values(me));
function ge(e) {
  if (e && he.has(e)) {
    return e;
  }
}
var k;
(function (e) {
  e[e.OWNER_ONLY = 0] = `OWNER_ONLY`;
  e[e.PRIVATE_READ = 1] = `PRIVATE_READ`;
  e[e.PUBLIC_READ = 2] = `PUBLIC_READ`;
  e[e.PUBLIC_PUBLISHED = 3] = `PUBLIC_PUBLISHED`;
  e[e.ORG_READ = 4] = `ORG_READ`;
  e[e.COLLECTION_READ = 5] = `COLLECTION_READ`;
  e[e.SPECIFIC_PEOPLE_READ = 6] = `SPECIFIC_PEOPLE_READ`;
  e[e.ORG_WRITE = 7] = `ORG_WRITE`;
})(k ||= {});
var _e;
(function (e) {
  e.SEARCH_V2_NAVIGATE = `search_v2_navigate`;
  e.SEARCH_V3_NAVIGATE = `search_v3_navigate`;
  e.WEB_RESULTS = `web_results`;
  e.COMET = `comet`;
})(_e ||= {});
var A;
(function (e) {
  e[e.NONE = 0] = `NONE`;
  e[e.READER = 1] = `READER`;
  e[e.WRITER = 2] = `WRITER`;
  e[e.EDITOR = 5] = `EDITOR`;
  e[e.OWNER = 4] = `OWNER`;
  e[e.OWNER_DEFAULT_BOOKMARKS = 6] = `OWNER_DEFAULT_BOOKMARKS`;
  e[e.INVITED_READER = 11] = `INVITED_READER`;
  e[e.INVITED_WRITER = 12] = `INVITED_WRITER`;
})(A ||= {});
function ve() {
  return [A.INVITED_READER, A.INVITED_WRITER];
}
var j;
(function (e) {
  e.VIEW = `view`;
  e.EDIT = `edit`;
  e.OWN = `own`;
})(j ||= {});
var ye = [];
var be = [j.VIEW];
var xe = [j.VIEW, j.EDIT];
var Se = [j.VIEW, j.EDIT, j.OWN];
var Ce = {
  [A.NONE]: ye,
  [A.READER]: be,
  [A.WRITER]: xe,
  [A.EDITOR]: xe,
  [A.OWNER]: Se,
  [A.OWNER_DEFAULT_BOOKMARKS]: Se,
  [A.INVITED_READER]: be,
  [A.INVITED_WRITER]: be
};
function we(e) {
  return Ce[e] ?? ye;
}
function Te(e, t) {
  return we(e).includes(t);
}
function Ee(e) {
  return Te(e, j.OWN);
}
function De(e) {
  return e === A.OWNER_DEFAULT_BOOKMARKS;
}
function Oe(e) {
  return Te(e, j.EDIT);
}
function ke(e) {
  return Te(e, j.VIEW);
}
function Ae(e) {
  return ve().includes(e);
}
var je;
(function (e) {
  e.PageAccessNotAllowed = `pageAccessNotAllowed`;
  e.InvalidThread = `invalidThread`;
  e.ThreadExpired = `threadExpired`;
  e.ThreadStreamError = `threadStreamError`;
  e.CollectionAccessNotAllowed = `collectionAccessNotAllowed`;
  e.SpaceAccessNotAllowed = `spaceAccessNotAllowed`;
  e.InvalidCollection = `invalidCollection`;
  e.InvalidTask = `invalidTask`;
  e.InvalidAsset = `invalidAsset`;
  e.WebsiteAccessNotAllowed = `websiteAccessNotAllowed`;
  e.ThreadAccessNotAllowed = `threadAccessNotAllowed`;
  e.SubscriptionAlreadyActive = `subscriptionAlreadyActive`;
  e.UnableToGrantAccess = `unableToGrantAccess`;
  e.BusinessReviewStartError = `businessReviewStartError`;
  e.BusinessReviewNotAvailable = `businessReviewNotAvailable`;
})(je ||= {});
var Me = `ENTRY_EXPIRED`;
var Ne = `VIEW_THREAD_NOT_ALLOWED`;
var Pe = `SPACE_ACCESS_DENIED_FORMER_ORG_OWNER`;
var Fe = e => e === `VIEW_COLLECTION_NOT_ALLOWED` || e === `SPACE_ACCESS_DENIED_FORMER_ORG_OWNER`;
var Ie = e => e === `pplx_asi` || e === `pplx_local` || e?.startsWith(`pplx_asi_`) === true;
function Le(e) {
  let t = {};
  for (let n of Object.keys(e)) {
    t[n] = ze(n);
  }
  return t;
}
function Re(e, t) {
  return t;
}
function ze(e) {
  return {
    pattern: e,
    href: (...t) => {
      let n = t[0];
      let r = e;
      if (n?.path) {
        for (let [e, t] of Object.entries(n.path)) {
          r = r.replace(`:${e}`, encodeURIComponent(t));
        }
      }
      if (n?.search) {
        let e = new URLSearchParams();
        for (let [t, r] of Object.entries(n.search)) {
          if (r !== undefined) {
            if (Array.isArray(r)) {
              for (let n of r) {
                e.append(t, String(n));
              }
            } else {
              e.append(t, String(r));
            }
          }
        }
        let t = e.toString();
        if (t) {
          r += `?${t}`;
        }
      }
      return r;
    }
  };
}
function Be(e, t) {
  return t;
}
function Ve(e) {
  return Object.keys(e);
}
var He = [`/computer/skills/:slug`, `/computer/skills`, `/computer/workflows`, `/computer/memory`, `/computer/connectors`, `/computer/credentials-vault`];
var Ue = `^\\/computer\\/(?:skills\\/[^/]+|skills|workflows|memory|connectors|credentials-vault)\\/?$`;
var We = [`/plugins/categories/:categoryKey`, `/plugins/skills/:skillId`, `/plugins/connectors/:connectorId`, `/plugins/:pluginId`, `/plugins`];
var Ge = `^\\/plugins(?:\\/categories\\/[^/]+|\\/skills\\/[^/]+|\\/connectors\\/[^/]+|\\/[^/]+)?\\/?$`;
var M = Le({
  [ue]: true,
  "/account/api/files/:repositoryUuid": true,
  "/account/api/members": true,
  "/account/api/billing": true,
  "/account/api/files": true,
  "/account/api/limits": true,
  "/account/api/group": true,
  "/account/api/keys": true,
  "/account/api/playground/search": true,
  "/account/api": true,
  "/account/org/identity": true,
  "/account/org/devices": true,
  "/account/org/data-privacy": true,
  "/account/org/encryption": true,
  "/account/org/permissions": true,
  "/account/org/roles-permissions": true,
  "/account/org/roles-permissions/groups/:groupId": true,
  "/account/org/roles-permissions/:roleId": true,
  "/account/org/apps": true,
  "/account/org/connectors": true,
  "/account/org/credentials-vault": true,
  "/account/org/skills": true,
  "/account/org/plugins": true,
  "/account/org/plugins/skills/:skillId": true,
  "/account/org/plugins/:pluginId": true,
  "/account/org/enterprise-apis": true,
  "/account/org/computer": true,
  "/account/org/models": true,
  "/account/org/comet": true,
  "/account/org/comet-telemetry": true,
  "/account/org/updates": true,
  "/account/org/credits-usage": true,
  "/account/org/billing": true,
  "/account/org/credits-usage/cost-centers/:budgetRef": true,
  "/account/org/credits-usage/budgets/:budgetRef": true,
  "/account/org/credits-usage/:creditLimitId": true,
  "/account/org/analytics": true,
  "/account/org/members": true,
  "/account/org/details": true,
  "/account/org": true,
  "/account/pro-perks/:name": true,
  "/account/pro-perks": true,
  "/account/tasks/:taskId": true,
  "/account/tasks": true,
  "/account/site-instructions": true,
  "/account/preferences": true,
  "/account/personalize/memories": true,
  "/account/personalize": true,
  "/account/memory": true,
  "/account/computer": true,
  "/account/browser": true,
  "/account/integrations": true,
  "/account/devices": true,
  "/account/notifications": true,
  "/account/analytics": true,
  "/account/usage": true,
  "/account/credits": true,
  "/account/connectors": true,
  "/account/credentials-vault": true,
  "/account/themes": true,
  "/account/themes/:themeId": true,
  "/account/shortcuts": true,
  "/account/details": true,
  "/account": true,
  "/discover/:topic/:slug": true,
  "/discover/:topic": true,
  "/discover": true,
  "/spaces/:slug/:threadSlug": true,
  "/projects/:projectUuid/channel": true,
  "/projects/:projectUuid/sessions": true,
  "/projects/:projectUuid/artifacts": true,
  "/projects/:slug/:threadSlug": true,
  "/spaces/:slug": true,
  "/projects/:slug": true,
  "/teammate/new": true,
  "/teammate/:uuid": true,
  "/teammates": true,
  "/teammates/t/:templateId": true,
  "/explore/teammates/:slug": true,
  "/explore/security": true,
  "/explore": true,
  "/spaces": true,
  "/projects": true,
  "/multi/:projectUuid/:tab": true,
  "/multi/:projectUuid": true,
  "/multi": true,
  "/page/:slug": true,
  "/composer-sdk": true,
  "/health": true,
  "/account/health": true,
  "/onboarding-neo": true,
  "/defend/sources/:source_id": true,
  "/defend": true,
  "/session/:slug": true,
  "/computer/new": true,
  "/computer/t/:slug": true,
  "/computer/tasks/:slug": true,
  "/guided-flows/:flowId": true,
  "/computer/tasks": true,
  "/computer/automations/:automationId/runs/:runId": true,
  "/computer/automations/:automationId": true,
  "/computer/automations": true,
  "/automations": true,
  "/computer/landing/:slug": true,
  "/computer/landing": true,
  "/computer/gallery/:slug": true,
  "/computer/gallery": true,
  "/computer/live/:slug?": true,
  "/computer/artifacts": true,
  "/artifacts": true,
  "/computer/skills/:slug": true,
  "/computer/skills": true,
  "/plugins/categories/:categoryKey": true,
  "/plugins/skills/:skillId": true,
  "/plugins/connectors/:connectorId": true,
  "/plugins/:pluginId": true,
  "/plugins": true,
  "/computer/workflows": true,
  "/computer/memory": true,
  "/computer/connectors": true,
  "/computer/credentials-vault": true,
  "/computer/a/:slug": true,
  "/computer": true,
  "/b/home": true,
  "/b/zen": true,
  "/b/cloud-picker": true,
  "/chrome/new-tab": true,
  "/perplexify_me": true,
  "/academic": true,
  "/library": true,
  "/patents": true,
  [le]: true,
  "/cfo/:tab?": true,
  "/__blank__": true,
  "/__internal__/wizard": true,
  "/__internal__/workflow/teammate": true,
  "/__internal__/workflow/agents": true,
  "/__internal__/workflow/assets": true,
  "/__internal__/workflow/widgets": true,
  "/__internal__/workflow/icons": true,
  "/__internal__/workflow": true,
  "/": true
});
var Ke = Ve(M);
var qe = {
  index: M[`/plugins`],
  plugin: M[`/plugins/:pluginId`],
  skill: M[`/plugins/skills/:skillId`],
  connector: M[`/plugins/connectors/:connectorId`],
  category: M[`/plugins/categories/:categoryKey`]
};
var Je = `https://frontend-cdn.perplexity.ai/_agi_assets`;
var Ye = `https://frontend-cdn.perplexity.ai/_min-version-refresh/min-version-refresh.json`;
function N(e) {
  return `${Je}/${e}`;
}
var Xe = {
  default: {
    termsOfService: `https://www.perplexity.ai/hub/legal/terms-of-service`,
    enterpriseTermsOfService: `https://www.perplexity.ai/hub/legal/enterprise-terms-of-service`,
    privacyPolicy: `https://www.perplexity.ai/hub/legal/privacy-policy`
  },
  "ja-JP": {
    termsOfService: `https://www.perplexity.ai/ja/hub/legal/terms-of-service`,
    privacyPolicy: `https://www.perplexity.ai/ja/hub/legal/privacy-policy`
  }
};
var Ze = 40000;
var Qe = 2000;
var $e = 8000;
var et = 1000;
var tt = 1500;
var nt = 1048576;
var rt = N(`og/perplexity-default-v1.jpg`);
var it = `2.18`;
var at = `default`;
var ot = `windowsapp`;
var st = `android`;
var ct = `autodetect`;
var lt = [`audio/midi`, `audio/x-midi`, `application/zip`, `application/x-tar`, `application/x-bzip`, `application/vnd.rar`];
var ut = `.bash,.bat,.c,.coffee,.conf,.config,.cpp,.cs,.css,.csv,.cxx,.dart,.diff,.doc,.docx,.fish,.go,.h,.hpp,.htm,.html,.in,.ini,.ipynb,.java,.js,.json,.jsx,.ksh,.kt,.kts,.latex,.less,.log,.lua,.m,.markdown,.md,.pdf,.php,.pl,.pm,.pptx,.py,.r,.R,.rb,.rmd,.rs,.scala,.sh,.sql,.swift,.t,.tex,.text,.toml,.ts,.tsx,.txt,.xlsx,.xml,.yaml,.yml,.zsh`.split(`,`);
var dt = [`.jpeg`, `.jpg`, `.jpe`, `.jp2`, `.png`, `.gif`, `.bmp`, `.tiff`, `.tif`, `.svg`, `.webp`, `.ico`, `.avif`, `.heic`, `.heif`];
var ft = [`.mp3`, `.wav`, `.ogg`, `.flac`, `.mp4`, `.mpeg`, `.mov`, `.mpg`, `.webm`];
var pt = [...ut, ...dt, ...ft];
pt.join(`,`);
var mt = `1f4c1`;
var ht = k.PRIVATE_READ;
var gt = k.PRIVATE_READ;
var _t = `utm_source`;
var vt = `login-source`;
var yt = `login-new`;
var bt = `qfill`;
var xt = `qskills`;
var St = `qsources`;
var Ct = `qsources_refresh`;
var wt = `qsource_suggestions`;
var Tt = `qmode`;
var Et = `qmodel`;
var Dt = `model_id`;
var Ot = `qattach`;
var kt = `qattach_name`;
var At = `qremix`;
var jt = `qrquuid`;
var Mt = `fromComputerUpsell`;
var Nt = `pplx.tracked_singular_user_subscribed_paying`;
var Pt = `/static/images/data-connectors/factset/factset-avatar.svg`;
var Ft = `FactSet`;
var It = `/static/images/data-connectors/crunchbase/crunchbase-avatar.svg`;
var Lt = `Crunchbase`;
var Rt = `/static/images/data-connectors/finance-portfolio/finance-portfolio-avatar.svg`;
var zt = `Plaid`;
var Bt = `/static/images/data-connectors/google/google-drive-avatar.svg`;
var Vt = `/static/images/data-connectors/google/gmail-avatar.svg`;
var Ht = `Gmail`;
var Ut = `Google Drive`;
var Wt = `/static/images/data-connectors/google/gcal-gmail-avatar.svg`;
var Gt = `Gmail with Calendar`;
var Kt = `Microsoft`;
var qt = `/static/images/data-connectors/microsoft/onedrive-avatar.svg`;
var Jt = `OneDrive`;
var Yt = `/static/images/data-connectors/microsoft/sharepoint-avatar.svg`;
var Xt = `SharePoint`;
var Zt = `/static/images/data-connectors/microsoft/word-avatar.svg`;
var Qt = `/static/images/data-connectors/microsoft/powerpoint-avatar.svg`;
var $t = `/static/images/data-connectors/dropbox/dropbox-avatar.svg`;
var en = `Dropbox`;
var tn = `/static/images/data-connectors/box/box-avatar.svg`;
var nn = `/static/images/data-connectors/notion/notion-avatar.svg`;
var rn = `Notion`;
var an = `/static/images/data-connectors/linear/linear-avatar.svg`;
var on = `Linear`;
var sn = `/static/images/data-connectors/slack/slack-avatar.svg`;
var cn = `Slack (deprecated)`;
var ln = `Slack`;
var un = `/static/images/data-connectors/github/github-avatar.svg`;
var dn = `GitHub`;
var fn = `/static/images/data-connectors/asana/asana-avatar.svg`;
var pn = `Asana`;
var mn = `/static/images/data-connectors/atlassian/atlassian-avatar.svg`;
var hn = `Atlassian`;
var gn = `/static/images/data-connectors/jira/jira-avatar.svg`;
var _n = `Jira`;
var vn = `/static/images/data-connectors/confluence/confluence-avatar.svg`;
var yn = `Confluence`;
var bn = `/static/images/data-connectors/microsoft/teams-avatar.svg`;
var xn = `Microsoft Teams`;
var Sn = `submit-query`;
var Cn = `search-model-change`;
var wn = `source-selection-change`;
var Tn = `windows-app`;
var En = Tn;
var Dn = `If4YwAeizGHdB3eOhX2JxYcjeCgy0N9c`;
`${Tn}`;
var On = `https://get.microsoft.com/installer/download/9P9XG917PWCJ`;
var kn = `ms-windows-store://pdp/?productid=9P9XG917PWCJ`;
var An = {
  silenceThreshold: 30,
  silenceDuration: 5000
};
var jn = `answer_modes.media_items.inline_entity_cards.place_widgets.finance_widgets.news_widgets.search_result_widgets.phone_call_widgets.inline_images.inline_assets.placeholder_cards.diff_blocks.entity_group_v2.refinement_filters.canvas_mode.maps_preview.answer_tabs.preserve_latex.in_context_suggestions.pending_followups.inline_claims.unified_assets.workflow_steps.workflow_widgets.navigation_results.background_agents`.split(`.`);
var Mn = `asset_diff_assets`;
var Nn = `ask_user_question_empty_options`;
var Pn = `ask_user_question_delta`;
var Fn = `write_delta`;
var In = `bash_delta`;
var Ln = `run_subagent_delta`;
var Rn = `confirm_action_delta`;
var zn = `accessory_blocks`;
var Bn = `connector_forms`;
var Vn = `inline_visualizations`;
var Hn = [...jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn];
var Un = [`google_drive`, `onedrive`, `sharepoint`, `dropbox`, `box`];
var Wn = [`google_drive`, `onedrive`, `sharepoint`, `dropbox`, `box`];
var Gn = `Outlook`;
var Kn = `/static/images/data-connectors/microsoft/outlook-avatar.svg`;
var qn = `Zoom`;
var Jn = `/static/images/data-connectors/zoom/zoom-avatar.svg`;
var Yn = `Medical Records`;
var Xn = N(`source-icons/medical-records.webp`);
var Zn = `Function Health`;
var Qn = N(`source-icons/function_health.webp`);
var $n = `org-upgrade-in-progress`;
var er = `org-onboarding-success-redirect`;
var tr = `enterprise-onboarding-pending`;
var nr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function P(e) {
  return nr.test(e);
}
function rr(e) {
  let t = e.replace(/-/g, ``);
  let n = Uint8Array.from(t.match(/.{2}/g), e => parseInt(e, 16));
  return btoa(String.fromCharCode(...n)).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``).replace(/-/g, `.`);
}
function ir(e) {
  try {
    let t = e.replace(/\./g, `-`);
    let n = (t + `=`.repeat((4 - t.length % 4) % 4)).replace(/-/g, `+`).replace(/_/g, `/`);
    let r = atob(n);
    if (r.length !== 16) {
      return null;
    }
    let i = Array.from(r, e => e.charCodeAt(0).toString(16).padStart(2, `0`)).join(``);
    return `${i.slice(0, 8)}-${i.slice(8, 12)}-${i.slice(12, 16)}-${i.slice(16, 20)}-${i.slice(20)}`;
  } catch {
    return null;
  }
}
function ar(e) {
  if (P(e)) {
    return e.toLowerCase();
  } else {
    return ir(e.slice(e.lastIndexOf(`-`) + 1));
  }
}
var or = [`/app`, `/computer-app`, `/embedded-sidecar`, `/extension-panel`, `/inline-assistant`, `/mobile-sidecar`, `/sidecar`];
var sr = RegExp(`^(?:${or.join(`|`)})?/(?:search(?:/new)?|sessions?|page|computer/(?:a|t|tasks|gallery|live))/([^/]+)\$`);
var cr = RegExp(`^(?:${or.join(`|`)})?/(?:collections|projects|spaces)/([^/]+)(?:/([^/]+))?\$`);
var lr = /^((?:\/projects\/[^/]+)\/sessions\/)([^/]+)(\/.*)?$/;
function F(e) {
  let t = e.length > 1 && e.endsWith(`/`) ? `/` : ``;
  let n = t ? e.slice(0, -1) : e;
  let r = cr.exec(n);
  if (r !== null) {
    let [, e, i] = r;
    if (e === undefined) {
      return null;
    }
    let a = fr(e);
    let o = i === undefined ? null : fr(i);
    if (a === null && o === null) {
      return null;
    }
    let s = i === undefined ? e : `${e}/${i}`;
    let c = i === undefined ? a ?? e : `${a ?? e}/${o ?? i}`;
    return n.slice(0, -s.length) + c + t;
  }
  let i = sr.exec(n)?.[1];
  let a = lr.exec(n);
  let o = i ?? a?.[2];
  if (o === undefined) {
    return null;
  }
  let s = fr(o);
  if (s === null) {
    return null;
  }
  if (a) {
    let [, e,, n = ``] = a;
    return `${e}${s}${n}${t}`;
  }
  return n.slice(0, -o.length) + s + t;
}
function ur(e) {
  return F(e) ?? e;
}
function dr(e) {
  if (/^\/sessions?\/?$/.test(e)) {
    return `/library`;
  }
  let t = ur(e);
  let n = /^\/(?:search|computer\/tasks|sessions?)\/([^/]+)\/?$/.exec(t)?.[1];
  let r = n ? ar(n) : null;
  let i = r ? `/session/${r}` : t;
  if (i === e) {
    return null;
  } else {
    return i;
  }
}
function fr(e) {
  if (P(e) || !e.includes(`-`)) {
    return null;
  } else {
    return ar(e);
  }
}
function pr(...e) {
  mr(`[email_signin_flow] `, ...e);
}
function mr(...e) {
  let t = new Date().toISOString();
  f.log(`[${t}] `, ...e);
}
function hr(...e) {
  let t = new Date().toISOString();
  f.warn(`[${t}] `, ...e);
}
function gr(e) {
  return w(e?.dataUpdatedAt);
}
var _r = 300000;
var vr = 300000;
var yr = 3000000;
var br = new WeakMap();
function xr(e) {
  let t = br.get(e) ?? e.state.dataUpdatedAt + yr;
  return Math.max(0, t - e.state.dataUpdatedAt);
}
function Sr(e, t, n, r) {
  let i = e.getQueryCache().find({
    queryKey: t,
    exact: true
  });
  if (!i) {
    return;
  }
  let o = a(n, r);
  let s = o === undefined ? yr : o - _r - r;
  br.set(i, r + Math.min(yr, Math.max(vr, s)));
}
var Cr = `all_results`;
var wr = `thread_pagination_state`;
var Tr = `thread_first_entry`;
var Er = `thread_latest_entry`;
var Dr = `paginated`;
function Or(e) {
  return !e?.entries?.length && !e?.background_entries?.length;
}
function kr(e, t) {
  if (t) {
    return E.makeQueryKey(Cr, e, Dr, t);
  } else {
    return E.makeQueryKey(Cr, e);
  }
}
function Ar(e, t) {
  return E.makeQueryKey(wr, e, t);
}
function jr(e) {
  return E.makeQueryKey(Tr, e);
}
function Mr(e) {
  return E.makeQueryKey(Er, e);
}
function Nr(e, t, {
  position: n,
  boundaryEntryUuid: r
}) {
  let i = new Set(t.map(e => e.backend_uuid));
  let a = (e ?? []).filter(e => !i.has(e.backend_uuid));
  if (n === `start`) {
    return [...t, ...a];
  }
  let o = r ? a.findIndex(e => e.backend_uuid === r) : -1;
  let s = o < 0 ? a.length : o + 1;
  return [...a.slice(0, s), ...t, ...a.slice(s)];
}
var Pr = `answer_modes.media_items.inline_entity_cards.place_widgets.finance_widgets.news_widgets.search_result_widgets.phone_call_widgets.inline_images.inline_assets.placeholder_cards.diff_blocks.entity_group_v2.refinement_filters.canvas_mode.maps_preview.answer_tabs.preserve_latex.in_context_suggestions.pending_followups.inline_claims.unified_assets.workflow_steps.workflow_widgets.navigation_results.background_agents`.split(`.`);
var Fr = p();
var Ir = async ({
  slugOrUUID: e,
  headers: t,
  options: n,
  numRetries: r = 0,
  timeoutMs: i = s.HIGH,
  reason: a
}) => {
  if (!e || e === `undefined` || e === `new`) {
    f.log(`Tried to getThreadByUUID with bad slugOrUUID: ${e}`);
    return;
  }
  let o = n?.withParentInfo ?? false;
  let c = n?.version ?? `2.18`;
  let l = n?.source ?? `default`;
  let u = n?.limit ?? 0;
  let d = n?.offset ?? 0;
  let p = n?.fromFirst ?? false;
  let m = n?.withFirstEntry ?? false;
  let h = n?.withLatestEntry ?? false;
  let g = n?.supportedBlockUseCases ?? [];
  let _ = n?.cursor ?? null;
  try {
    let {
      data: n,
      error: s,
      response: f
    } = await Fr.GET(`/rest/thread/{entry_uuid_or_slug}`, a, {
      params: {
        path: {
          entry_uuid_or_slug: e
        },
        query: {
          with_parent_info: o,
          with_schematized_response: true,
          version: c,
          source: l,
          limit: u,
          offset: d,
          from_first: p,
          with_first_entry: m,
          with_latest_entry: h,
          supported_block_use_cases: g,
          cursor: _
        }
      },
      timeoutMs: i,
      numRetries: r,
      headers: t
    });
    if (!n || s) {
      throw new v(`API_CLIENTS_ERROR`, {
        cause: s,
        status: f.status ?? 0
      });
    }
    return n;
  } catch (e) {
    f.error(`Failed to get thread by uuid`);
    throw e;
  }
};
var Lr = 10;
var Rr = 100;
var zr = 1010;
var I = `thread_metadata`;
var Br = `thread_partial_load`;
var Vr = `thread_preload_state`;
function Hr(e) {
  let t = e.replace(/^#/, ``);
  return {
    paginationEnabled: !/^\d+$/.test(t) && !P(t),
    paginateFromLatest: true
  };
}
function Ur(e, t, n) {
  let r = n ? `start` : `end`;
  return E.makeEphemeralQueryKey(Br, e, t ? r : undefined);
}
function Wr(e, t, n) {
  let r = n ? `start` : `end`;
  return E.makeEphemeralQueryKey(Vr, e, t ? r : undefined);
}
function Gr(e, t, n) {
  e.setQueryData(E.makeQueryKey(I, t), e => ({
    ...e,
    ...n
  }));
}
function Kr({
  queryClient: e,
  slugOrUUID: t,
  paginationEnabled: n,
  paginateFromLatest: r,
  initialPaginatedFetchSize: i = 20,
  reason: a,
  isSidecar: o,
  lifecycle: c
}) {
  let l = r ? `start` : `end`;
  let u = kr(t, n ? l : undefined);
  let d = Ar(t, l);
  let p = Ur(t, n, r);
  return {
    queryKey: u,
    staleTime: xr,
    retry: (e, t) => t instanceof v && t.status === 403 && o && e < 2,
    queryFn: async () => {
      let o = [];
      let l = n && !gr(e.getQueryState(u)) ? e.getQueryData(u) : undefined;
      let m = n ? e.getQueryData(d) : undefined;
      let h = null;
      let g = true;
      let _ = new Set();
      let v = l ?? o;
      let y = Date.now();
      e.setQueryData(p, false);
      c?.onQueryStarted?.();
      if (n && !m) {
        e.setQueryData(d, {
          nextCursor: null,
          boundaryEntryUuid: undefined
        });
      }
      for (let y = 0; !n || y < 10; y += 1) {
        let y;
        if (g) {
          c?.onFirstPageStarted?.();
        }
        try {
          y = await Ir({
            slugOrUUID: t,
            options: {
              withParentInfo: true,
              supportedBlockUseCases: Pr,
              limit: n ? g ? i : 30 : g ? Lr : Rr,
              fromFirst: !r,
              withFirstEntry: n && r && g,
              withLatestEntry: n && !r && g,
              cursor: h
            },
            numRetries: 2,
            timeoutMs: s.VERY_HIGH,
            reason: a
          });
        } catch (r) {
          if (g || v.length === 0) {
            if (g) {
              c?.onFirstPageException?.();
            }
            throw r;
          }
          f.error(Error(`Thread pagination failed mid-load`), {
            slugOrUUIDLength: t.length,
            loadedEntries: o.length,
            failedPage: g ? 0 : Math.ceil(o.length / Rr),
            error: r
          });
          if (n) {
            e.setQueryData(d, {
              nextCursor: h ?? null,
              boundaryEntryUuid: o.at(-1)?.backend_uuid
            });
          }
          e.setQueryData(p, true);
          c?.onPartialLoad?.();
          break;
        }
        if (g) {
          c?.onFirstPageResponse?.(y?.status === `success`);
        }
        if (g && y?.thread_metadata) {
          e.setQueryData(E.makeQueryKey(I, t), y.thread_metadata);
        }
        if (y?.status !== `success` || Or(y)) {
          if (n && (!m || !g)) {
            e.setQueryData(d, {
              nextCursor: null,
              boundaryEntryUuid: o.at(-1)?.backend_uuid
            });
          }
          break;
        }
        if (g && n) {
          e.setQueryData(r ? jr(t) : Mr(t), (r ? y.first_entry : y.latest_entry) ?? null);
        }
        let b = y.entries;
        if (r) {
          o.unshift(...b);
        } else {
          o.push(...b);
        }
        v = n && l?.length ? Nr(l, o, {
          position: r ? `end` : `start`,
          boundaryEntryUuid: undefined
        }) : [...o];
        e.setQueryData(u, v);
        let x = y.next_cursor ?? null;
        let S = x && _.has(x) ? null : x;
        if (S) {
          _.add(S);
        }
        if (n) {
          e.setQueryData(d, {
            nextCursor: S,
            boundaryEntryUuid: o.at(-1)?.backend_uuid
          });
          if (b.length > 0) {
            break;
          }
        } else if (o.length >= zr) {
          break;
        }
        if (!S) {
          break;
        }
        h = S;
        g = false;
      }
      Sr(e, u, o, y);
      return v;
    }
  };
}
function qr(e) {
  let {
    slugOrUUID: t,
    paginationEnabled: n,
    paginateFromLatest: r
  } = e;
  return ne({
    options: Kr(e),
    queryClient: e.queryClient,
    allowPersist: e.allowPersist,
    companionQueryKeys: [E.makeQueryKey(I, t), ...(n && r ? [jr(t)] : [])]
  });
}
function Jr({
  enabled: e,
  onPartialLoad: t,
  paginateFromLatest: n,
  paginationState: r,
  paginationStateQueryKey: i,
  queryKey: a,
  reason: o,
  slugOrUUID: s
}) {
  let c = te();
  let l = n ? `start` : `end`;
  let u = (0, O.useRef)(false);
  let [d, p] = (0, O.useState)(false);
  let [m, h] = (0, O.useState)(null);
  let g = (0, O.useCallback)(async () => {
    if (!e || !r?.nextCursor || u.current) {
      return;
    }
    let d = r.nextCursor;
    let m = r.boundaryEntryUuid;
    let g = 0;
    u.current = true;
    p(true);
    h(null);
    try {
      for (; g < 10; g += 1) {
        let e = await Ir({
          slugOrUUID: s,
          options: {
            withParentInfo: true,
            supportedBlockUseCases: Pr,
            limit: 30,
            fromFirst: !n,
            withFirstEntry: false,
            withLatestEntry: false,
            cursor: d
          },
          numRetries: 2,
          reason: o
        });
        if (!e || e.status !== `success` || Or(e)) {
          c.setQueryData(i, {
            nextCursor: null,
            boundaryEntryUuid: m
          });
          return;
        }
        let {
          entries: t
        } = e;
        if (t.length) {
          let e = m;
          c.setQueryData(a, n => Nr(n, t, {
            position: l,
            boundaryEntryUuid: e
          }));
          if (l === `end`) {
            m = t.at(-1)?.backend_uuid;
          }
        }
        let r = e.next_cursor ?? null;
        let u = r === d ? null : r;
        c.setQueryData(i, {
          nextCursor: u,
          boundaryEntryUuid: m
        });
        if (!u || t.length > 0) {
          return;
        }
        d = u;
      }
    } catch (e) {
      f.error(Error(`Thread pagination failed while loading another page`), {
        slugOrUUIDLength: s.length,
        cursor: d,
        backgroundOnlyPages: g,
        error: e
      });
      t();
      h(d);
    } finally {
      u.current = false;
      p(false);
    }
  }, [e, t, n, r, i, l, c, a, o, s]);
  let _ = e && !!r?.nextCursor;
  let v = _ && m === r.nextCursor;
  return {
    isLoading: d,
    pagination: (0, O.useMemo)(() => e ? {
      position: l,
      hasMore: _,
      hasError: v,
      isLoading: d,
      loadMore: g
    } : null, [e, v, _, d, g, l])
  };
}
var Yr = ({
  slugOrUUID: e,
  enabled: t,
  isSidecar: n,
  reason: r,
  enablePagination: i = false,
  paginateFromLatest: a = false,
  initialPaginatedFetchSize: o,
  preservePreviousData: s = true,
  timing: c
}) => {
  let l = te();
  let u = a ? `start` : `end`;
  let d = i ? u : undefined;
  let f = (0, O.useMemo)(() => kr(e, d), [d, e]);
  let p = (0, O.useMemo)(() => Ar(e, u), [u, e]);
  let m = (0, O.useMemo)(() => Ur(e, i, a), [a, i, e]);
  let h = (0, O.useMemo)(() => Wr(e, i, a), [a, i, e]);
  let g = (0, O.useRef)(undefined);
  let _ = (0, O.useCallback)(e => {
    if (g.current?.slugOrUUID === e) {
      return g.current.startTime;
    }
    let t = performance.now();
    g.current = {
      slugOrUUID: e,
      startTime: t
    };
    c?.onThreadQueryStarted?.();
    return t;
  }, [c]);
  let v = (0, O.useCallback)(e => {
    let t = g.current;
    if (t?.slugOrUUID === e) {
      g.current = undefined;
      return {
        durationMs: performance.now() - t.startTime,
        startTime: t.startTime
      };
    }
  }, []);
  let y = (0, O.useCallback)(() => {
    l.setQueryData(m, true);
  }, [m, l]);
  let b = (0, O.useCallback)(t => {
    let n = v(e);
    if (n) {
      if (t) {
        c?.onThreadQueryResolved?.(n);
      } else {
        c?.onThreadQueryFailed?.(n, `response`);
      }
    }
  }, [v, e, c]);
  let x = T({
    ...Kr({
      queryClient: l,
      slugOrUUID: e,
      paginationEnabled: i,
      paginateFromLatest: a,
      initialPaginatedFetchSize: o,
      reason: r,
      isSidecar: n,
      lifecycle: {
        onFirstPageStarted: () => _(e),
        onFirstPageResponse: b
      }
    }),
    enabled: !!e && t,
    placeholderData: s ? ee : undefined
  });
  let {
    data: S = false
  } = T({
    queryKey: m,
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: C
  } = T({
    queryKey: h,
    enabled: false,
    staleTime: Infinity
  });
  let [w, ne] = (0, O.useState)();
  let re = (0, O.useRef)(h);
  (0, O.useLayoutEffect)(() => {
    if (re.current !== h) {
      re.current = h;
      ne(undefined);
    }
  }, [h]);
  (0, O.useLayoutEffect)(() => {
    if (C) {
      ne({
        queryKey: h,
        startedAt: C.startedAt,
        resolvedAt: C.resolvedAt
      });
      l.removeQueries({
        queryKey: h,
        exact: true
      });
    }
  }, [C, h, l]);
  (0, O.useEffect)(() => {
    if (!x.isError) {
      return;
    }
    let t = v(e);
    if (t) {
      c?.onThreadQueryFailed?.(t, `exception`);
    }
  }, [v, x.isError, e, c]);
  let {
    data: ie = null
  } = T({
    queryKey: E.makeQueryKey(I, e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: ae = null
  } = T({
    queryKey: Mr(e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: oe = null
  } = T({
    queryKey: jr(e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: se
  } = T({
    queryKey: p,
    enabled: false,
    staleTime: Infinity
  });
  let {
    isLoading: ce,
    pagination: D
  } = Jr({
    enabled: i,
    onPartialLoad: y,
    paginateFromLatest: a,
    paginationState: se,
    paginationStateQueryKey: p,
    queryKey: f,
    reason: r,
    slugOrUUID: e
  });
  (0, O.useEffect)(() => {
    if (t && !x.isFetching && !x.isError && x.data?.length === 0 && D?.hasMore && !D.isLoading && !D.hasError) {
      D.loadMore();
    }
  }, [t, D, x.data, x.isError, x.isFetching]);
  return {
    query: x,
    isFetching: x.isFetching || ce,
    isPartialLoad: S,
    threadMetadata: ie,
    firstEntry: i && a ? oe : null,
    latestEntry: i && !a ? ae : null,
    pagination: D,
    preloadStartedAt: w?.queryKey === h ? w.startedAt : C?.startedAt,
    preloadResolvedAt: w?.queryKey === h ? w.resolvedAt : C?.resolvedAt
  };
};
var Xr = () => {
  let e = te();
  return (0, O.useCallback)((t, n) => {
    if (!n && !t) {
      return;
    }
    let r = [t?.thread_url_slug || n?.at(0)?.thread_url_slug || ``, t?.backend_uuid || n?.at(0)?.backend_uuid || ``, t?.context_uuid || n?.at(0)?.context_uuid || ``].filter(Boolean);
    let i = r.flatMap(e => [kr(e), kr(e, `start`), kr(e, `end`)]).filter(t => e.getQueryState(t) != null);
    if (t) {
      r.forEach(n => {
        let r = Mr(n);
        if (e.getQueryState(r) != null) {
          e.setQueryData(r, t);
        }
        let i = jr(n);
        if (e.getQueryData(i)?.backend_uuid === t.backend_uuid) {
          e.setQueryData(i, t);
        }
      });
    }
    i.forEach(r => {
      if (E.unmakeQueryKey(r).at(-1)) {
        if (t) {
          if (gr(e.getQueryState(r))) {
            return;
          }
          let i = e.getQueryData(r) ?? [];
          let a = n?.some(e => e.backend_uuid === t?.backend_uuid);
          let o = i.findIndex(e => e.backend_uuid === t?.backend_uuid);
          if (o !== -1) {
            let n = [...i];
            n[o] = t;
            e.setQueryData(r, n);
            return;
          }
          if (a && o === -1) {
            let n = [...i, t];
            e.setQueryData(r, n);
            return;
          }
        }
        if (n && !t) {
          let t = [...n];
          e.setQueryData(r, t);
          return;
        }
        e.invalidateQueries({
          queryKey: r
        });
      }
    });
  }, [e]);
};
var Zr = () => {
  let e = te();
  return (0, O.useCallback)(t => {
    if (t) {
      e.getQueriesData({
        queryKey: E.makeQueryKey(Cr),
        exact: false
      })?.forEach(([n, r]) => {
        if (!r) {
          return;
        }
        let i = r.filter(e => e.backend_uuid !== t && e.thread_url_slug !== t);
        if (i.length !== r.length) {
          if (i.length) {
            e.setQueryData(n, i);
          } else {
            e.removeQueries({
              queryKey: n,
              exact: true
            });
          }
        }
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(I, t),
        exact: true
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(wr, t),
        exact: false
      });
      e.removeQueries({
        queryKey: jr(t),
        exact: true
      });
      e.removeQueries({
        queryKey: Mr(t),
        exact: true
      });
    } else {
      e.removeQueries({
        queryKey: E.makeQueryKey(Cr),
        exact: false
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(I),
        exact: false
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(wr),
        exact: false
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(Tr),
        exact: false
      });
      e.removeQueries({
        queryKey: E.makeQueryKey(Er),
        exact: false
      });
    }
  }, [e]);
};
var L = (0, O.createContext)(null);
L.displayName = `ResultsContext`;
function Qr() {
  let e = (0, O.useContext)(L);
  if (!e) {
    throw Error(`useResults must be used within a ResultsProvider`);
  }
  return e.useProxy();
}
function $r(e) {
  let t = (0, O.useContext)(L);
  if (!t) {
    throw Error(`useResultsSelector must be used within a ResultsProvider`);
  }
  return t.useSelector(e);
}
function ei() {
  let e = (0, O.useContext)(L);
  if (!e) {
    throw Error(`useResultsActions must be used within a ResultsProvider`);
  }
  return e.actions;
}
function ti() {
  return (0, O.useContext)(L)?.threadMetadata ?? null;
}
function ni() {
  return (0, O.useContext)(L)?.getLoadedResults;
}
function ri() {
  let e = (0, O.useContext)(L);
  return (0, O.useMemo)(() => ({
    currentStreamId: e?.currentStreamId,
    currentThreadId: e?.currentThreadId
  }), [e?.currentStreamId, e?.currentThreadId]);
}
var ii = e => {
  let t = (0, O.useContext)(L);
  let n = oe();
  let r = Xr();
  return (0, O.useCallback)(i => n(e ?? t?.currentThreadId, e => {
    let t = i(e);
    if (t) {
      r(undefined, t);
      return t;
    }
  }), [n, e, t?.currentThreadId, r]);
};
var ai = () => {
  let e = ie();
  let t = Xr();
  return (0, O.useCallback)((n, r) => {
    e(n, e => {
      let n = r(e);
      if (n) {
        t(n, undefined);
        return n;
      }
    });
  }, [e, t]);
};
var oi = `immersive`;
var si = () => u().get(oi) === `true`;
var ci = `/computer/tasks/onboarding-neo`;
var li = `${ci}?${oi}=true`;
function ui(e) {
  if (e?.get(`stripe_checkout`) !== `success`) {
    return;
  }
  let t = e.get(`subscription_tier`);
  if (t === `pro` || t === `max`) {
    return t;
  } else {
    return undefined;
  }
}
function di({
  searchParams: e,
  subscriptionTier: t,
  isEnterprise: n
}) {
  if (n) {
    return undefined;
  } else {
    return ui(e) || (t === `pro` || t === `max` ? t : undefined);
  }
}
var fi = `pplx.neoAskCompletion`;
function pi() {
  c.setItem(fi, `true`);
}
function mi() {
  let e = c.getItem(fi) === `true`;
  if (e) {
    c.removeItem(fi);
  }
  return e;
}
var hi = /^(\/projects\/[^/]+)\/sessions\/[^/]+(?:\/)?$/;
var gi = /^\/workspace\/[^/]+\/sessions\/[^/]+(?:\/)?$/;
var _i = /^\/session\/[^/]+(?:\/)?$/;
var vi = e => e != null && (hi.test(e) || gi.test(e) || _i.test(e));
var yi = `sessionScope`;
var bi = e => e === `mine` ? `mine` : `all`;
var xi = e => e === `all` ? undefined : e;
var Si = e => e != null && (e.startsWith(`/computer`) || vi(e));
var Ci = (e, t) => {
  let n = e?.match(hi)?.[1];
  if (!n) {
    return null;
  }
  let r = xi(bi(t?.get(yi)));
  if (r) {
    return `${n}?${new URLSearchParams({
      [yi]: r
    }).toString()}`;
  } else {
    return n;
  }
};
var wi = `local-`;
var Ti = `pplx_local`;
function Ei(e) {
  return e.startsWith(wi);
}
var Di = /^[\w-]{21}$/;
function Oi(e) {
  if (!Ei(e)) {
    return false;
  }
  let t = e.slice(6);
  return P(t) || Di.test(t);
}
function ki(e) {
  return Ei(e?.context_uuid ?? ``) || e?.display_model === `pplx_local`;
}
var Ai = [`context_uuid`, `existing_entry_uuid`, `frontend_context_uuid`, `last_backend_uuid`, `read_write_token`];
function ji(e) {
  let t = e;
  return t.model_preference === `pplx_local` || Ai.some(e => {
    let n = t[e];
    return typeof n == `string` && Ei(n);
  });
}
var Mi = {
  archive: true,
  share: true,
  addToProject: true,
  fork: true,
  feedback: true,
  report: true,
  addSources: true,
  export: true
};
var Ni = {
  archive: false,
  share: false,
  addToProject: false,
  fork: true,
  feedback: true,
  report: false,
  addSources: false,
  export: false
};
function Pi(e) {
  if (e && Ei(e)) {
    return Ni;
  } else {
    return Mi;
  }
}
function Fi(e) {
  return !!e.contextUUID && !e.isAutomation && Pi(e.contextUUID).archive;
}
function Ii(e) {
  if (ki(e)) {
    return Ni;
  } else {
    return Mi;
  }
}
function Li(e) {
  let t = e.map(Pi);
  return {
    archive: t.every(e => e.archive),
    share: t.every(e => e.share),
    addToProject: t.every(e => e.addToProject),
    fork: t.every(e => e.fork),
    feedback: t.every(e => e.feedback),
    report: t.every(e => e.report),
    addSources: t.every(e => e.addSources),
    export: t.every(e => e.export)
  };
}
function Ri(e) {
  if (e?.search_mode === `ASI` || e?.mode === `ASI`) {
    return `computer`;
  } else if (e?.display_model) {
    if (Ie(e.display_model)) {
      return `computer`;
    } else {
      return `search`;
    }
  } else if (e?.search_mode || e?.mode) {
    return `search`;
  } else {
    return `unknown`;
  }
}
function zi(e, t) {
  if (Ri(t) === `unknown`) {
    return e ?? t;
  } else {
    return t;
  }
}
function Bi(e, t) {
  if (e) {
    if (e === `4`) {
      return `computer`;
    } else {
      return `search`;
    }
  } else {
    return Ri(t);
  }
}
function Vi(e, t) {
  let n = e => e?.is_answer_check ? e.user_selected_model : e?.display_model;
  return n(t) ?? n(e) ?? (ki(t ?? e) ? `pplx_local` : undefined);
}
function Hi(e, t) {
  return e && t === `search`;
}
var Ui = {
  version: 1,
  harness_mode: `instant`
};
function Wi(e, t) {
  if (Ri(e) === `computer`) {
    return e?.[t] ?? null;
  } else {
    return null;
  }
}
function Gi(e, t) {
  return re()(n => ae(n.streams, {
    frontendUuid: e,
    backendUuid: t
  }));
}
function Ki(e) {
  return Gi(Wi(e, `frontend_uuid`), Wi(e, `backend_uuid`));
}
function qi(e = `unknown`) {
  let t = ti();
  let n = $r(e => Bi(t?.mode, zi(e.firstResult, e.lastResult)));
  if (Gi($r(e => Wi(e.lastResult, `frontend_uuid`)), $r(e => Wi(e.lastResult, `backend_uuid`)))) {
    return `computer`;
  } else if (n === `unknown`) {
    return e;
  } else {
    return n;
  }
}
function Ji() {
  let e = qi();
  let t = _();
  if (e === `unknown`) {
    if (de.test(t)) {
      return `unknown`;
    } else if (Si(t)) {
      return `computer`;
    } else {
      return `search`;
    }
  } else {
    return e;
  }
}
function Yi() {
  return Ji() === `computer`;
}
var Xi = `/static/images/data-connectors/wiley/wiley-avatar.svg`;
var Zi = `/static/images/data-connectors/cbinsights/cbinsights-avatar.svg`;
var Qi = `/static/images/data-connectors/pitchbook/pitchbook-avatar.svg`;
var $i = `/static/images/data-connectors/statista/statista-avatar.svg`;
var ea = `/static/images/data-connectors/springer/springer-avatar.svg`;
var ta = `/static/images/data-connectors/midpage/midpage-avatar.svg`;
var na = `/static/images/data-connectors/visualdx/visualdx-avatar.svg`;
var ra = `/static/images/data-connectors/nejm/nejm-avatar.svg`;
var ia = `/static/images/data-connectors/bmj/bmj-avatar.svg`;
var aa = `/static/images/data-connectors/ebsco/ebsco-avatar.svg`;
var oa = `Wiley`;
var sa = `CB Insights`;
var ca = `PitchBook`;
var la = `Statista`;
var ua = `Springer`;
var da = `Midpage`;
var fa = `VisualDx`;
var pa = `NEJM`;
var ma = `The BMJ`;
var ha = `EBSCOhost`;
var ga = C(`world`);
var _a = C(`clock-search`);
var va = C(`book`);
var ya = C(`book`);
var ba = C(`file`);
var xa = {
  pdf: C(`file-type-pdf`),
  doc: C(`file-type-doc`),
  docx: C(`file-type-docx`),
  xls: C(`file-type-xls`),
  xlsx: C(`file-type-xls`),
  ppt: C(`file-type-ppt`),
  pptx: C(`file-type-ppt`),
  csv: C(`file-type-csv`),
  txt: C(`file-type-txt`),
  html: C(`file-type-html`),
  css: C(`file-type-css`),
  xml: C(`file-type-xml`),
  py: C(`brand-python`),
  js: C(`brand-javascript`),
  mjs: C(`brand-javascript`),
  cjs: C(`brand-javascript`),
  jsx: C(`brand-react`),
  ts: C(`brand-typescript`),
  tsx: C(`brand-react`),
  rs: C(`brand-rust`),
  go: C(`brand-golang`),
  cpp: C(`brand-cpp`),
  cc: C(`brand-cpp`),
  cxx: C(`brand-cpp`),
  php: C(`brand-php`),
  swift: C(`brand-swift`),
  kt: C(`brand-kotlin`),
  java: C(`file-code`),
  c: C(`file-code`),
  h: C(`file-code`),
  rb: C(`file-code`),
  cs: C(`file-code`),
  scala: C(`file-code`),
  json: C(`file-type-js`),
  sql: C(`file-type-sql`),
  vue: C(`file-type-vue`),
  jpg: C(`file-type-jpg`),
  jpeg: C(`file-type-jpg`),
  png: C(`file-type-png`),
  svg: C(`file-type-svg`),
  bmp: C(`file-type-bmp`),
  zip: C(`file-type-zip`)
};
var Sa = `var(--decoration-neutral-fg-primary)`;
var Ca = {
  pdf: `#B30B00`,
  doc: `#185ABD`,
  docx: `#185ABD`,
  xls: `#107C41`,
  xlsx: `#107C41`,
  ppt: `#F7630C`,
  pptx: `#F7630C`
};
var wa = e => ({
  backgroundColor: `rgb(from ${e} r g b / 0.08)`,
  color: e
});
var Ta = wa(Sa);
var Ea = Object.fromEntries(Object.entries(Ca).map(([e, t]) => [e, wa(t)]));
var Da = e => e ? xa[e] ?? ba : ba;
var Oa = e => e ? Ea[e] ?? Ta : Ta;
var ka = e => Da(e);
function Aa(e, t) {
  let n = [`bytes`, `KB`, `MB`, `GB`, `TB`];
  let r = e === 0 ? 0 : Math.floor(Math.log(e) / Math.log(1024));
  let i = Math.ceil(e / 1024 ** r);
  if (t) {
    return t.formatNumber(i, {
      style: `unit`,
      unit: [`byte`, `kilobyte`, `megabyte`, `gigabyte`, `terabyte`][r],
      unitDisplay: `short`,
      maximumFractionDigits: 0,
      useGrouping: false
    });
  } else {
    return `${i} ${n[r]}`;
  }
}
var ja = e => [e.extension?.toUpperCase(), e.fileSize > 0 ? Aa(e.fileSize, e.intl) : null].filter(Boolean).join(` · `);
var R = e => {
  if (!e) {
    return;
  }
  let t = e.lastIndexOf(`.`);
  if (!(t <= 0) && t !== e.length - 1) {
    return e.substring(t + 1).toLowerCase();
  }
};
var Ma = 5;
function Na(e, t = Ma) {
  let n = typeof Intl.Segmenter == `function` ? new Intl.Segmenter(undefined, {
    granularity: `grapheme`
  }) : undefined;
  let r = e => n ? Array.from(n.segment(e), e => e.segment) : Array.from(e);
  let i = r(e);
  let a = R(e) ? r(e.slice(e.lastIndexOf(`.`))).length : 0;
  let o = Math.max(0, i.length - Math.max(0, t) - a);
  return {
    start: i.slice(0, o).join(``),
    end: i.slice(o).join(``)
  };
}
var Pa = 200;
var Fa = (e, t = {}) => {
  let {
    maxLength: n = Pa,
    replacement: r = ` `,
    fallback: i = `file`
  } = t;
  if (!e) {
    return i;
  }
  let a = e.lastIndexOf(`.`);
  let o = a > 0 && a < e.length - 1;
  let s = o ? e.substring(0, a) : e;
  let c = o ? e.substring(a) : ``;
  s = s.replace(/[/\\:*?"<>|]/g, r).trim();
  s ||= i;
  if (s.length + c.length > n) {
    let e = n - c.length;
    if (e > 0) {
      s = s.substring(0, e).trim();
    } else {
      return i + c;
    }
  }
  return s + c;
};
var Ia = e => {
  let t = e.file_metadata.file_type;
  return t === `FOLDER` || t === `DATABASE` || t === `WORKSPACE` || t === `PAGE`;
};
var La = {
  crunchbase: `crunchbase`,
  factset: `factset`,
  wiley: `wiley`,
  google_drive: `google_drive`,
  onedrive: `onedrive`,
  sharepoint: `sharepoint`,
  gcal: `gcal`,
  dropbox: `dropbox`,
  box: `box`,
  notion_mcp: `notion_mcp`,
  outlook: `outlook`,
  linear: `linear`,
  linear_alt: `linear_alt`,
  slack: `slack`,
  slack_direct: `slack_direct`,
  github_mcp_direct: `github_mcp_direct`,
  asana_mcp_direct: `asana_mcp_direct`,
  asana_mcp_merge: `asana_mcp_merge`,
  atlassian_mcp_direct: `atlassian_mcp_direct`,
  jira_mcp_merge: `jira_mcp_merge`,
  confluence_mcp_merge: `confluence_mcp_merge`,
  microsoft_teams_mcp_merge: `microsoft_teams_mcp_merge`,
  wiley_mcp_cashmere: `wiley_mcp_cashmere`,
  cbinsights_mcp_cashmere: `cbinsights_mcp_cashmere`,
  pitchbook_mcp_cashmere: `pitchbook_mcp_cashmere`,
  statista_mcp_cashmere: `statista_mcp_cashmere`,
  zoom: `zoom`,
  edgar: `edgar`,
  apple_healthkit: `apple_healthkit`,
  medical_records: `medical_records`,
  wearables: `wearables`,
  plaid: `plaid`,
  function_health: `function_health`,
  openrouter: `openrouter`,
  onepassword: `onepassword`
};
var Ra = e => Object.keys(La).includes(e) || e === `gmail`;
var za = e => {
  switch (e) {
    case `onepassword`:
      return `/static/images/data-connectors/onepassword/onepassword-avatar.svg`;
    case `crunchbase`:
      return It;
    case `factset`:
      return Pt;
    case `wiley`:
      return Xi;
    case `google_drive`:
      return Bt;
    case `onedrive`:
      return qt;
    case `sharepoint`:
      return Yt;
    case `gcal`:
      return Wt;
    case `dropbox`:
      return $t;
    case `box`:
      return tn;
    case `gmail`:
      return Vt;
    case `notion_mcp`:
      return nn;
    case `outlook`:
      return Kn;
    case `linear_native`:
    case `linear`:
    case `linear_alt`:
      return an;
    case `slack`:
    case `slack_direct`:
      return sn;
    case `github_mcp_direct`:
      return un;
    case `asana_mcp_direct`:
    case `asana_mcp_merge`:
      return fn;
    case `atlassian_mcp_direct`:
      return mn;
    case `jira_mcp_merge`:
      return gn;
    case `confluence_mcp_merge`:
      return vn;
    case `microsoft_teams_mcp_merge`:
      return bn;
    case `wiley_mcp_cashmere`:
      return Xi;
    case `cbinsights_mcp_cashmere`:
      return Zi;
    case `pitchbook_mcp_cashmere`:
      return Qi;
    case `statista_mcp_cashmere`:
      return $i;
    case `zoom`:
      return Jn;
    case `medical_records`:
      return Xn;
    case `function_health`:
      return Qn;
    case `finance`:
    case `plaid`:
      return Rt;
    default:
      return null;
  }
};
var Ba = e => {
  switch (e) {
    case `onepassword`:
      return `1Password`;
    case `crunchbase`:
      return Lt;
    case `factset`:
      return Ft;
    case `google_drive`:
      return Ut;
    case `onedrive`:
      return Jt;
    case `sharepoint`:
      return Xt;
    case `gcal`:
      return Gt;
    case `dropbox`:
      return en;
    case `box`:
      return `Box`;
    case `gmail`:
      return Ht;
    case `notion_mcp`:
      return rn;
    case `outlook`:
      return Gn;
    case `linear`:
    case `linear_alt`:
    case `linear_native`:
      return on;
    case `slack`:
      return cn;
    case `slack_direct`:
      return ln;
    case `github_mcp_direct`:
      return dn;
    case `asana_mcp_direct`:
      return pn;
    case `asana_mcp_merge`:
      return pn;
    case `atlassian_mcp_direct`:
      return hn;
    case `jira_mcp_merge`:
      return _n;
    case `confluence_mcp_merge`:
      return yn;
    case `microsoft_teams_mcp_merge`:
      return xn;
    case `wiley_mcp_cashmere`:
      return oa;
    case `cbinsights_mcp_cashmere`:
      return sa;
    case `pitchbook_mcp_cashmere`:
      return ca;
    case `statista_mcp_cashmere`:
      return la;
    case `zoom`:
      return qn;
    case `medical_records`:
      return Yn;
    case `function_health`:
      return Zn;
    case `health`:
      return `Health`;
    case `plaid`:
      return zt;
    default:
      return e;
  }
};
var Va = /(?:Z|[+-]\d{2}:?\d{2})$/u;
var Ha = e => new Date(Va.test(e) ? e : `${e}Z`);
var Ua = (e, t) => Ha(e).toLocaleDateString(t, {
  month: `short`,
  day: `numeric`,
  year: `numeric`,
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
});
var Wa = (e, t, n) => {
  switch (e) {
    case `RECEIVED`:
    case `QUEUED`:
    case `RATE_LIMITED`:
      return {
        label: t.formatMessage({
          id: `1e6fc864a5`,
          defaultMessage: `Queued`
        })
      };
    case `SYNCING`:
      return {
        label: t.formatMessage({
          id: `721dbeb104`,
          defaultMessage: `Syncing`
        })
      };
    case `EVALUATING_RESYNC`:
    case `READY`:
      return {
        label: t.formatMessage({
          id: `58e9477584`,
          defaultMessage: `Ready`
        })
      };
    case `SYNC_ERROR`:
      return Ga(n, t);
  }
};
var Ga = (e, t) => {
  if (!e) {
    return {
      label: t.formatMessage({
        id: `5ebdcc596c`,
        defaultMessage: `Sync error`
      }),
      description: t.formatMessage({
        defaultMessage: `An unknown error occurred while syncing this file`,
        id: `ff225f76c4`
      })
    };
  }
  switch (e) {
    case `INVALID_FILE_SIZE`:
      return {
        label: t.formatMessage({
          id: `156b22efb6`,
          defaultMessage: `File too large`
        }),
        description: t.formatMessage({
          defaultMessage: `File size exceeds the maximum allowed limit`,
          id: `b34ac6e8bb`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Try uploading a smaller file or contact support to increase your limit`,
          id: `ff3b98a0dd`
        })
      };
    case `INVALID_FILE_TYPE`:
      return {
        label: t.formatMessage({
          id: `583661fe92`,
          defaultMessage: `Not supported`
        }),
        description: t.formatMessage({
          defaultMessage: `File type is not supported`,
          id: `89f4e0577d`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Check the list of supported file formats and convert your file if needed`,
          id: `45820bb4c3`
        })
      };
    case `BAD_FILE`:
      return {
        label: t.formatMessage({
          id: `583661fe92`,
          defaultMessage: `Not supported`
        }),
        description: t.formatMessage({
          defaultMessage: `File is corrupted or cannot be read`,
          id: `b66fba8481`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Try re-uploading the file or check if it opens correctly on your device`,
          id: `ab5fcaa50b`
        })
      };
    case `TOKEN_LIMIT_EXCEEDED`:
      return {
        label: t.formatMessage({
          id: `d185abac14`,
          defaultMessage: `Content too long`
        }),
        description: t.formatMessage({
          defaultMessage: `File content exceeds the token limit for processing`,
          id: `ddae880717`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Try splitting the file into smaller parts or contact support`,
          id: `7a908e4e43`
        })
      };
    case `AUDIO_EMPTY_CONTENT`:
      return {
        label: t.formatMessage({
          id: `43c4faf4fc`,
          defaultMessage: `The attached audio file contains no detectable speech.`
        })
      };
    case `AUDIO_DURATION_LIMIT`:
      return {
        label: t.formatMessage({
          defaultMessage: `Audio exceeds the 60-minute limit.`,
          id: `af265dd558`
        })
      };
    case `FAILED_MODERATION`:
      return {
        label: t.formatMessage({
          id: `8975efa112`,
          defaultMessage: `Content policy violation`
        }),
        description: t.formatMessage({
          defaultMessage: `File content does not meet our content policy`,
          id: `b9b0426789`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Review the file content and try again with appropriate content`,
          id: `51b60c5143`
        })
      };
    case `FAILED_SECURITY_CHECK`:
      return {
        label: t.formatMessage({
          id: `8975efa112`,
          defaultMessage: `Content policy violation`
        }),
        description: t.formatMessage({
          defaultMessage: `File failed security validation`,
          id: `6bfbe6b577`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `The file may contain unsafe content. Try uploading a different file.`,
          id: `140e51d473`
        })
      };
    case `PERMISSION_DENIED`:
      return {
        label: t.formatMessage({
          id: `3c7d12b565`,
          defaultMessage: `Permission denied`
        }),
        description: t.formatMessage({
          defaultMessage: `You don't have permission to access this file`,
          id: `c3a4f2f8a3`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Ask the file owner to grant you access, or try reconnecting your account`,
          id: `98aafeceb0`
        })
      };
    case `FILE_NOT_FOUND`:
      return {
        label: t.formatMessage({
          id: `5f98537791`,
          defaultMessage: `File not found`
        }),
        description: t.formatMessage({
          defaultMessage: `This file may have been deleted or moved`,
          id: `94af0a4ceb`
        }),
        suggestion: t.formatMessage({
          defaultMessage: `Check if the file still exists in your connected account`,
          id: `d40db827af`
        })
      };
    default:
      return {
        label: t.formatMessage({
          id: `7d811cb478`,
          defaultMessage: `Sync error`
        }),
        description: t.formatMessage({
          defaultMessage: `An error occurred while syncing this file`,
          id: `cc6686e504`
        })
      };
  }
};
var Ka = {
  pdf: `pdf`,
  docx: `docx`,
  pptx: `pptx`,
  xlsx: `xlsx`,
  png: `image`,
  jpg: `image`,
  jpeg: `image`,
  gif: `image`,
  webp: `image`,
  svg: `image`,
  md: `text`,
  markdown: `text`,
  txt: `text`,
  csv: `text`,
  tsv: `text`,
  log: `text`,
  py: `text`,
  js: `text`,
  ts: `text`,
  tsx: `text`,
  jsx: `text`,
  json: `text`,
  html: `text`,
  htm: `text`,
  css: `text`,
  yaml: `text`,
  yml: `text`,
  toml: `text`,
  sh: `text`,
  sql: `text`,
  go: `text`,
  rs: `text`,
  rb: `text`,
  java: `text`,
  kt: `text`,
  kts: `text`,
  swift: `text`,
  cpp: `text`,
  cc: `text`,
  cxx: `text`,
  hpp: `text`,
  c: `text`,
  h: `text`,
  cs: `text`,
  scala: `text`,
  hs: `text`,
  lhs: `text`,
  php: `text`,
  r: `text`,
  dart: `text`,
  ex: `text`,
  exs: `text`,
  elm: `text`,
  erl: `text`,
  hrl: `text`,
  jl: `text`,
  ml: `text`,
  mli: `text`,
  clj: `text`,
  cljs: `text`,
  cljc: `text`,
  groovy: `text`,
  gvy: `text`,
  graphql: `text`,
  gql: `text`,
  lisp: `text`,
  cl: `text`,
  el: `text`,
  fs: `text`,
  fsi: `text`,
  fsx: `text`,
  mm: `text`
};
function qa(e) {
  let t = R(e);
  if (t) {
    return Ka[t] ?? null;
  } else {
    return null;
  }
}
function Ja(e, t = false) {
  let n = e ? Ka[e] : undefined;
  return n === `docx` || n === `xlsx` || t && n === `pptx`;
}
function Ya(e, t, n = false) {
  return t === `application/pdf` || Ja(R(e), n);
}
var Xa = e => e.isFile;
var Za = e => e.isDirectory;
var Qa = async (e, t = 10) => {
  let n = [{
    kind: `entry`,
    entry: e
  }];
  let r = [];
  while (n.length > 0) {
    let e = n.pop();
    if (!e) {
      continue;
    }
    if (e.kind === `reader`) {
      let t = await new Promise(t => e.reader.readEntries(t));
      if (t.length > 0) {
        n.push(e, ...t.map(e => ({
          kind: `entry`,
          entry: e
        })));
      }
      continue;
    }
    let {
      entry: i
    } = e;
    if (Xa(i)) {
      let e = await new Promise(e => {
        i.file(e);
      });
      r.push(e);
      if (r.length > t) {
        return r;
      }
    } else if (Za(i)) {
      n.push({
        kind: `reader`,
        reader: i.createReader()
      });
    }
  }
  return r;
};
var $a = p();
var eo = e => e?.context_uuid ?? undefined;
var to = e => e?.frontend_context_uuid ?? undefined;
var no = e => e?.thread_title ?? ``;
var ro = e => e?.query_str ?? undefined;
var io = e => e?.search_focus ?? undefined;
var ao = e => e.sources?.sources ?? undefined;
var oo = e => e?.author_id ?? undefined;
var so = e => e?.author_username ?? undefined;
var co = e => e?.author_image ?? undefined;
var lo = e => {
  if (e.parent_info) {
    return e.parent_info;
  }
};
var uo = e => e?.mode ?? null;
var fo = e => e?.personalized ?? undefined;
var po = e => e?.collection_info ?? undefined;
var mo = e => e?.bookmark_state ?? undefined;
var ho = e => e?.thread_access ?? undefined;
var go = e => e?.thread_url_slug ?? undefined;
var _o = e => e?.updated_datetime ?? undefined;
var vo = e => e?.expiry_time ?? null;
var yo = e => e?.privacy_state ?? undefined;
var bo = e => ({
  forkCount: e?.fork_count ?? 0,
  likeCount: e?.like_count ?? 0,
  userLikes: e?.user_likes ?? false
});
var xo = {};
var So = e => e ? {
  author_id: oo(e),
  author_image: co(e),
  author_username: so(e),
  bookmarkState: mo(e),
  collection: po(e),
  contextUUID: eo(e),
  expiry_time: vo(e) ?? undefined,
  first_query: ro(e),
  focus: io(e),
  frontendContextUUID: to(e),
  mode: uo(e) ?? undefined,
  parent_info: lo(e) ?? undefined,
  personalized: fo(e) ?? undefined,
  privacy_state: yo(e) ?? undefined,
  rwToken: e.read_write_token,
  sources: ao(e) ?? undefined,
  text_completed: false,
  thread_access: ho(e) ?? undefined,
  thread_url_slug: go(e),
  title: no(e),
  updated_datetime: _o(e)
} : xo;
var Co = e => e[0]?.article_info ? {
  title: e[0].article_info.title || ``,
  summary: e[0].article_info.summary || ``,
  suggested_sections: e[0].article_info.suggested_sections || [],
  audience: e[0].article_info.audience || `anyone`,
  read_time: e[0].article_info.read_time,
  emphasize_sources: e[0].article_info.emphasize_sources ?? false,
  num_sections: e.length
} : null;
var wo = (0, O.createContext)({
  slug: ``,
  isBlocksApi: false,
  article: [],
  heroSection: undefined,
  isLoading: false,
  isPublished: false,
  isOrgInternal: false,
  inFlight: false,
  inFlightLatest: false,
  currentlyStreamingSection: undefined,
  socialStats: {
    forkCount: 0,
    likeCount: 0,
    userLikes: false
  },
  threadMetadata: {
    rwToken: undefined,
    contextUUID: undefined,
    frontendContextUUID: undefined,
    title: undefined,
    first_query: undefined,
    focus: undefined,
    author_id: undefined,
    author_username: undefined,
    author_image: undefined,
    parent_info: undefined,
    mode: undefined,
    personalized: false,
    collection: undefined,
    thread_access: 0,
    thread_url_slug: undefined,
    updated_datetime: undefined,
    expiry_time: undefined,
    privacy_state: `NONE`
  },
  articleMetadata: {
    title: ``,
    summary: ``,
    suggested_sections: [],
    audience: `anyone`,
    read_time: 0,
    emphasize_sources: false,
    num_sections: 0
  },
  articleMedia: [],
  articleWebResults: [],
  relatedPages: [],
  articleLocalState: {
    isEditModeEnabled: false,
    setEditModeEnabled: () => undefined,
    isCreating: false,
    setIsCreating: () => undefined,
    isTitleVisible: true,
    setTitleVisible: () => undefined,
    clickedImage: null,
    setClickedImage: () => undefined,
    isRewritingSection: false,
    setRewritingSection: () => undefined
  },
  refetch: () => undefined
});
wo.displayName = `ArticleResultsContext`;
var To = () => {
  let e = (0, O.useContext)(wo);
  if (!e) {
    throw Error(`useArticleResults must be used within ArticleResultsContext`);
  }
  return e;
};
function Eo(e, t) {
  let n = {};
  for (let r of e) {
    let e = t(r);
    if (Object.prototype.hasOwnProperty.call(n, e)) {
      n[e].push(r);
    } else {
      Object.defineProperty(n, e, {
        value: [r],
        configurable: true,
        enumerable: true,
        writable: true
      });
    }
  }
  return n;
}
var Do = {
  web: `web`,
  scholar: `scholar`,
  edgar: `edgar`,
  wiley: `wiley`,
  org: `org`,
  my_files: `my_files`,
  crunchbase: `crunchbase`,
  factset: `factset`,
  google_drive: `google_drive`,
  onedrive: `onedrive`,
  sharepoint: `sharepoint`,
  dropbox: `dropbox`,
  box: `box`,
  notion_mcp: `notion_mcp`,
  outlook: `outlook`,
  linear: `linear`,
  linear_alt: `linear_alt`,
  slack: `slack`,
  github_mcp_direct: `github_mcp_direct`,
  github_delegate_bot: `github_delegate_bot`,
  asana_mcp_direct: `asana_mcp_direct`,
  asana_mcp_merge: `asana_mcp_merge`,
  atlassian_mcp_direct: `atlassian_mcp_direct`,
  slack_direct: `slack_direct`,
  jira_mcp_merge: `jira_mcp_merge`,
  confluence_mcp_merge: `confluence_mcp_merge`,
  microsoft_teams_mcp_merge: `microsoft_teams_mcp_merge`,
  wiley_mcp_cashmere: `wiley_mcp_cashmere`,
  cbinsights_mcp_cashmere: `cbinsights_mcp_cashmere`,
  pitchbook_mcp_cashmere: `pitchbook_mcp_cashmere`,
  statista_mcp_cashmere: `statista_mcp_cashmere`,
  space: `space`,
  gcal: `gcal`,
  sports: `sports`,
  zoom: `zoom`,
  apple_healthkit: `apple_healthkit`,
  medical_records: `medical_records`,
  wearables: `wearables`,
  google_docs: `google_docs`,
  finance_agent: `finance_agent`,
  plaid: `plaid`,
  openrouter: `openrouter`,
  onepassword: `onepassword`,
  health: `health`,
  function_health: `function_health`,
  midpage: `midpage`,
  visualdx: `visualdx`,
  nejm: `nejm`,
  bmj: `bmj`,
  rsc: `rsc`
};
var Oo = Object.values(Do).filter(e => e !== `wiley` && e !== `edgar`);
var ko = e => Oo.includes(e);
var Ao = e => Array.isArray(e) ? e.filter(ko) : [];
var jo = e => e?.entity_group_type !== `CALENDAR_ACTION` && !!e?.entities?.length;
var Mo = e => {
  let t = !!e?.multiple_choice_quiz_card_block?.questions?.length;
  let n = !!e?.flash_card_section_block;
  return t || n;
};
var No = e => !!e.chunks && !!(e.chunks.length > 0);
var Po = e => !!e.answer && !!(e.answer.length > 0);
var Fo = e => !!e.structured_answer_blocks?.some(e => e.markdown_block?.chunks?.length || e.entity_list_block?.chunks?.length);
var Io = e => !!e.structured_answer_blocks?.some(e => e.markdown_block?.answer?.length || e.entity_list_block?.text?.length || jo(e.entity_group_block));
var Lo = e => !!e.structured_answer_blocks?.some(e => Mo(e.inline_entity_block));
var Ro = e => !!e.structured_answer_blocks?.some(e => e.inline_entity_block?.media_block?.generated_media_items?.some(e => e.status === `COMPLETED`));
var zo = e => !!e.structured_answer_blocks?.some(e => e.inline_entity_block?.media_block?.media_items?.some(e => e.image || e.medium === `image` || e.medium === `video`));
var Bo = class e {
  static hasContent(e) {
    return No(e) || Po(e) || Fo(e) || Io(e) || Ro(e) || zo(e) || Lo(e);
  }
  static hasAnswer(e, t) {
    let n = Ro(e) && t;
    return No(e) || Po(e) || Fo(e) || Io(e) || n || Lo(e);
  }
  static isPerplexityMessage(e) {
    return e?.blocks !== undefined;
  }
  static isPerplexityArticleSection(e) {
    return e?.message !== undefined;
  }
  static isArticleSection(e) {
    return e?.article_info !== undefined;
  }
  static mergePlaceBlocks(e) {
    let t = e.filter(e => !!e);
    if (!t.length) {
      return;
    }
    let [n, ...r] = t;
    return Object.assign({}, n, ...r.map(e => ({
      review_summary: e.review_summary
    })));
  }
  static mergeMediaBlocks(e) {
    let t = e.filter(e => !!e);
    if (t.length) {
      return {
        media_items: t.flatMap(e => e?.media_items || []),
        generated_media_items: t[t.length - 1].generated_media_items || [],
        progress: t[t.length - 1].progress
      };
    }
  }
  static mergeEntityListItems(t) {
    let n = Eo(t, e => e.index?.toString() ?? `0`);
    let r = [];
    Object.values(n).forEach(t => {
      let n = t[0];
      r.push({
        title: n.title,
        text: t.map(({
          text: e
        }) => e).join(``),
        chunks: t.flatMap(e => e.chunks ?? []).filter(Boolean),
        chunk_starting_offset: 0,
        index: n.index,
        awaiting_backfill: !t.some(e => e.shopping_block) && t.reduce((e, t) => t.awaiting_backfill ?? e, false),
        place_block: e.mergePlaceBlocks(t.map(e => e.place_block))
      });
    });
    return r;
  }
  static parseStructuredAnswerBlocks(t) {
    if (!this.isPerplexityMessage(t) || !t.structured_answer_block_usages?.length) {
      return null;
    }
    let n = Eo(t.blocks ?? [], e => e.intended_usage);
    let r = [];
    t.structured_answer_block_usages.forEach(t => {
      let i = n[t];
      if (!i) {
        return;
      }
      let {
        markdownBlocks: a,
        placeBlocks: o,
        mediaBlocks: s,
        entityListBlocks: c,
        jobsPreviewBlocks: l,
        placesPreviewBlocks: u,
        knowledgeCardsBlocks: d,
        calendarEventBlocks: f,
        entityGroupBlocks: p,
        entityGroupV2Blocks: m,
        assetsPreviewBlocks: h,
        assetsInlineBlocks: g,
        placeholderBlocks: _,
        multipleChoiceQuizCardBlocks: v,
        flashCardSectionBlocks: y,
        jsonBlocks: b
      } = i.reduce((e, t) => {
        if (t.markdown_block) {
          e.markdownBlocks.push(t.markdown_block);
        } else if (t.inline_entity_block?.place_block) {
          e.placeBlocks.push(t.inline_entity_block.place_block);
        } else if (t.inline_entity_block?.media_block) {
          e.mediaBlocks.push(t.inline_entity_block.media_block);
        } else if (t.entity_list_block) {
          e.entityListBlocks.push(t.entity_list_block);
        } else if (t.inline_entity_block?.jobs_preview_block) {
          e.jobsPreviewBlocks.push(t.inline_entity_block.jobs_preview_block);
        } else if (t.inline_entity_block?.places_preview_block) {
          e.placesPreviewBlocks.push(t.inline_entity_block.places_preview_block);
        } else if (t.inline_entity_block?.knowledge_card_block) {
          e.knowledgeCardsBlocks.push(t.inline_entity_block.knowledge_card_block);
        } else if (t.inline_entity_block?.calendar_event_block) {
          e.calendarEventBlocks.push(t.inline_entity_block.calendar_event_block);
        } else if (t.entity_group_block) {
          if (t.entity_group_block.entity_group_type !== `SHOPPING_CARD`) {
            e.entityGroupBlocks.push({
              ...t.entity_group_block,
              entities: t.entity_group_block.entities?.filter(e => !e.shopping_block && !e.shopping_preview_block)
            });
          }
        } else if (t.entity_group_v2_block) {
          if (t.entity_group_v2_block.entity_group_type !== `SHOPPING_CARD`) {
            e.entityGroupV2Blocks.push({
              ...t.entity_group_v2_block,
              entities: t.entity_group_v2_block.entities?.filter(e => !e.shopping_block)
            });
          }
        } else if (t.inline_entity_block?.assets_preview_block) {
          e.assetsPreviewBlocks.push(t.inline_entity_block.assets_preview_block);
        } else if (t.inline_entity_block?.assets_inline_block) {
          e.assetsInlineBlocks.push(t.inline_entity_block.assets_inline_block);
        } else if (t.inline_entity_block?.placeholder_block) {
          e.placeholderBlocks.push(t.inline_entity_block?.placeholder_block);
        } else if (t.inline_entity_block?.multiple_choice_quiz_card_block) {
          e.multipleChoiceQuizCardBlocks.push(t.inline_entity_block.multiple_choice_quiz_card_block);
        } else if (t.inline_entity_block?.flash_card_section_block) {
          e.flashCardSectionBlocks.push(t.inline_entity_block.flash_card_section_block);
        } else if (t.json_block) {
          e.jsonBlocks.push(t.json_block);
        }
        return e;
      }, {
        markdownBlocks: [],
        placeBlocks: [],
        mediaBlocks: [],
        entityListBlocks: [],
        jobsPreviewBlocks: [],
        placesPreviewBlocks: [],
        knowledgeCardsBlocks: [],
        calendarEventBlocks: [],
        entityGroupBlocks: [],
        entityGroupV2Blocks: [],
        assetsPreviewBlocks: [],
        assetsInlineBlocks: [],
        placeholderBlocks: [],
        multipleChoiceQuizCardBlocks: [],
        flashCardSectionBlocks: [],
        jsonBlocks: []
      });
      if (a.length) {
        let e = a[a.length - 1];
        let n = a.flatMap(e => e.chunks ?? []).filter(Boolean);
        r.push({
          intended_usage: t,
          markdown_block: {
            answer: n.join(``),
            chunks: n,
            chunk_starting_offset: 0,
            progress: e.progress,
            media_items: a.flatMap(e => e.media_items || []),
            inline_token_annotations: a.flatMap(e => e.inline_token_annotations || [])
          }
        });
      }
      if (l.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            jobs_preview_block: l[l.length - 1]
          }
        });
      }
      if (u.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            places_preview_block: u[u.length - 1]
          }
        });
      }
      if (o.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            place_block: e.mergePlaceBlocks(o)
          }
        });
      }
      if (s.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            media_block: e.mergeMediaBlocks(s)
          }
        });
      }
      if (c.length) {
        r.push({
          intended_usage: t,
          entity_list_block: {
            text: c.map(({
              text: e
            }) => e).join(``),
            chunks: c.flatMap(e => e.chunks ?? []).filter(Boolean),
            chunk_starting_offset: 0,
            entities: e.mergeEntityListItems(c.flatMap(e => e.entities ?? []).filter(Boolean))
          }
        });
      }
      if (d.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            knowledge_card_block: d[d.length - 1]
          }
        });
      }
      if (f.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            calendar_event_block: f[f.length - 1]
          }
        });
      }
      if (p.length) {
        r.push({
          intended_usage: t,
          entity_group_block: {
            entities: p[p.length - 1].entities,
            entity_group_type: p[p.length - 1].entity_group_type
          }
        });
      }
      if (m.length) {
        let e = m[m.length - 1];
        r.push({
          intended_usage: t,
          entity_group_v2_block: e
        });
      }
      if (h.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            assets_preview_block: h[h.length - 1]
          }
        });
      }
      if (g.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            assets_inline_block: g[g.length - 1]
          }
        });
      }
      if (_.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            placeholder_block: _[_.length - 1]
          }
        });
      }
      if (v.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            multiple_choice_quiz_card_block: v[v.length - 1]
          }
        });
      }
      if (y.length) {
        r.push({
          intended_usage: t,
          inline_entity_block: {
            flash_card_section_block: y[y.length - 1]
          }
        });
      }
      if (b.length) {
        r.push({
          intended_usage: t,
          json_block: b[b.length - 1]
        });
      }
    });
    return r;
  }
  static parseAskTextField(t) {
    if (!this.isPerplexityMessage(t)) {
      return this.legacyParseBackendOutputStr(t.text);
    }
    if (!t.blocks?.length) {
      return null;
    }
    let n = {
      answer: ``
    };
    n.structured_answer_blocks = e.parseStructuredAnswerBlocks(t);
    let r = t.blocks?.filter(e => e.intended_usage === `ask_text` && e.markdown_block).map(e => e.markdown_block);
    if (r.length > 0) {
      let e = r.flatMap(e => e.chunks ?? []).filter(Boolean);
      n.chunks = e;
      n.answer = e.join(``);
    }
    let i = t.blocks?.filter(e => e.intended_usage === `web_results` && e.web_result_block).flatMap(e => e.web_result_block.web_results ?? []).filter(Boolean);
    if (i.length > 0) {
      n.web_results = i;
    }
    return n;
  }
  static legacyParseBackendOutputStr(e) {
    let t = null;
    try {
      t = JSON.parse(e ?? ``);
      if (Array.isArray(t)) {
        let e = t[t.length - 1];
        if (e.step_type == `FINAL` && e?.content?.answer != null) {
          t = JSON.parse(e.content.answer);
        }
      }
    } catch {
      return null;
    }
    return t;
  }
  static isStatusPending(e) {
    return e.status?.toLowerCase() === `pending`;
  }
  static isStatusBlocked(e) {
    return e.status?.toLowerCase() === `blocked`;
  }
  static isStatusFailed(e) {
    return e.status?.toLowerCase() === `failed`;
  }
  static isStatusCompleted(e) {
    return e.status?.toLowerCase() === `completed`;
  }
  static shouldMarkThreadView(t) {
    if (t.reconnectable) {
      return false;
    } else {
      return e.isStatusCompleted(t) || e.isStatusBlocked(t) || e.isStatusFailed(t);
    }
  }
  static isCopilotMode(e) {
    return e.mode?.toLowerCase() === `copilot`;
  }
  static isArticleMode(e) {
    if (this.isPerplexityMessage(e)) {
      return e?.mode === `ARTICLE`;
    } else if (this.isPerplexityArticleSection(e)) {
      return e?.message?.mode === `ARTICLE`;
    } else {
      return e?.mode === `article`;
    }
  }
  static isSourceListType(e) {
    return Array.isArray(e) && e.every(e => Object.values(Do).includes(e));
  }
};
var Vo = async ({
  headers: e = {},
  params: t,
  reason: n
}) => {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await $a.GET(`/rest/collections/get_collection`, n, {
      params: {
        query: t
      },
      headers: e,
      timeoutMs: h()
    });
    if (i) {
      throw new v(`API_CLIENTS_ERROR`, {
        message: `Failed to get collection`,
        cause: i,
        status: a.status ?? 0
      });
    }
    if (!r?.status || r?.status === `failed`) {
      let e = r && typeof r == `object` && `error_code` in r ? String(r.error_code) : undefined;
      if (Fe(e)) {
        return {
          collection: undefined,
          errorCode: e
        };
      }
      throw new v(`API_CLIENTS_ERROR`, {
        message: `Failed to get collection`,
        cause: r,
        status: a.status ?? 0
      });
    }
    return {
      collection: r,
      errorCode: undefined
    };
  } catch (e) {
    f.error(e);
    return {
      collection: undefined,
      errorCode: undefined
    };
  }
};
var Ho = {
  getKey: ({
    collectionSlug: e
  }) => {
    let t = e ?? ``;
    return E.makeQueryKey(`/rest/collections/get_collection`, t && P(t) ? rr(t) : t.slice(-22));
  },
  getOptions: ({
    reason: e
  }, {
    collectionSlug: t
  }, n) => ({
    queryKey: Ho.getKey({
      collectionSlug: t
    }),
    queryFn: async () => t ? Vo({
      params: {
        collection_slug: t,
        version: it
      },
      reason: e
    }) : null,
    ...n
  })
};
var Uo = () => E.makeQueryKey(`/rest/collections/get_collection`);
function Wo(e, t, n = F) {
  let r = n(e.pathname);
  if (r !== null) {
    try {
      t.replaceState(t.state, ``, r + e.search + e.hash);
    } catch {}
  }
}
function Go(e) {
  try {
    if (e.startsWith(`/`) && !e.startsWith(`//`)) {
      let t = new URL(e, `https://relative.invalid`);
      let n = F(t.pathname);
      if (n === null) {
        return e;
      } else {
        return n + t.search + t.hash;
      }
    }
    let t = new URL(e);
    let n = F(t.pathname);
    if (n === null) {
      return e;
    } else {
      t.pathname = n;
      return t.href;
    }
  } catch {
    return e;
  }
}
function Ko(e = F) {
  window.history.pushState = qo(window.history.pushState, e);
  window.history.replaceState = qo(window.history.replaceState, e);
}
function qo(e, t) {
  return function (n, r, i) {
    e.call(this, n, r, Jo(i, window.location.href, t));
  };
}
function Jo(e, t, n) {
  if (e == null) {
    return e;
  }
  try {
    let r = new URL(e, t);
    if (r.origin !== new URL(t).origin) {
      return e;
    }
    let i = n(r.pathname);
    if (i === null) {
      return e;
    } else {
      r.pathname = i;
      return r;
    }
  } catch {
    return e;
  }
}
var Yo = C(`bolt`);
var Xo = `automations`;
function Zo(e) {
  if (!e) {
    return null;
  }
  try {
    let t = new URL(e);
    if (t.protocol !== `http:` && t.protocol !== `https:`) {
      return null;
    } else {
      return t;
    }
  } catch {
    return null;
  }
}
function Qo(e) {
  let t = e?.trim().match(/^([^:]+):\/\/([^/]+)(\/[^?#]*)$/);
  return !!t && t[1]?.toLowerCase() === `https` && t[2]?.toLowerCase() === `github.com` && !!/^\/[^/]+\/[^/]+\/pull\/[1-9][0-9]*\/?$/.test(t[3] ?? ``);
}
function $o(e) {
  return e.replace(/^www\./, ``);
}
function es(e) {
  let t = Zo(e);
  if (t) {
    return $o(t.hostname);
  } else {
    return ``;
  }
}
function ts(e, t) {
  let n = t?.trim();
  if (n) {
    return n;
  }
  let r = Zo(e);
  if (r) {
    return $o(r.hostname);
  } else {
    return e ?? ``;
  }
}
function z({
  content: e,
  mimeType: t,
  url: n
}) {
  return n ?? (e ? `data:${t};base64,${e}` : ``);
}
function ns(e) {
  let t = atob(e);
  let n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) {
    n[e] = t.charCodeAt(e);
  }
  return n;
}
function rs(e) {
  return new TextDecoder().decode(ns(e));
}
function is(e) {
  let {
    content: t
  } = e;
  if (t == null || t === `` && (e.file_size ?? 0) > 0 && e.url) {
    return null;
  } else {
    return t;
  }
}
function as(e, t) {
  let n = e?.file_size;
  if (n == null || t == null || n - t.length < 16) {
    return 0;
  } else {
    return Math.max(0, n - new TextEncoder().encode(t).length);
  }
}
function os(e, t) {
  return as(e, t) >= 16;
}
function ss(e) {
  if (e.url) {
    return os(e, is(e));
  } else {
    return false;
  }
}
var cs = 102400;
function ls(e) {
  return (e.file_size ?? 0) >= cs;
}
var us = 10240;
function ds(e, t) {
  if (t >= 102400) {
    return e.slice(0, us);
  } else {
    return e;
  }
}
var fs = [`mp3`, `wav`, `ogg`, `flac`, `aac`, `m4a`, `webm`, `opus`];
var ps = [`png`, `jpg`, `jpeg`];
var ms = [`audio/mpeg`, `audio/wav`, `audio/wave`, `audio/x-wav`, `audio/ogg`, `audio/flac`, `audio/aac`, `audio/mp4`, `audio/webm`];
function hs(e, t) {
  let n = e.toLowerCase();
  let r = t.toLowerCase();
  if (ms.some(e => n === e)) {
    return true;
  } else {
    return fs.some(e => r.endsWith(`.${e}`));
  }
}
var gs = {
  xlsx: C(`file-type-xls`),
  csv: C(`file-type-csv`),
  pdf: C(`file-type-pdf`),
  docx: C(`file-type-doc`),
  pptx: C(`file-type-ppt`),
  zip: C(`file-type-zip`),
  json: C(`file-type-js`),
  sql: C(`file-type-sql`),
  yaml: C(`file-code`),
  yml: C(`file-code`),
  md: C(`file-text`),
  html: C(`file-type-html`),
  ...Object.fromEntries(fs.map(e => [e, C(`file-music`)]))
};
var _s = {
  xlsx: `XLSX`,
  csv: `CSV`,
  pdf: `PDF`,
  docx: `DOCX`,
  pptx: `PPTX`,
  zip: `ZIP`,
  html: `HTML`,
  md: `Markdown`
};
function vs(e, t = C(`file`)) {
  let n = e?.toLowerCase();
  return (n && Object.hasOwn(gs, n) ? gs[n] : undefined) ?? t;
}
function ys(e, t) {
  if (!t) {
    return xs(e);
  }
  let n = t.toLowerCase();
  if (e === `RESEARCH_REPORT` && n === `zip`) {
    return {
      kind: `format`,
      fileType: `Markdown`
    };
  }
  if (ps.some(e => e === n)) {
    return {
      kind: `image`
    };
  }
  if (fs.some(e => e === n)) {
    return {
      kind: `audio`
    };
  }
  let r = Object.hasOwn(_s, n) ? _s[n] : undefined;
  if (r) {
    return {
      kind: `format`,
      fileType: r
    };
  } else {
    return xs(e);
  }
}
function bs(e, t) {
  let n = ys(e, t);
  switch (n.kind) {
    case `file`:
      return `File`;
    case `image`:
      return `Image`;
    case `audio`:
      return `Audio`;
    case `format`:
      return n.fileType;
  }
}
function xs(e) {
  if (e === `SLIDES` || e === `APP`) {
    return {
      kind: `format`,
      fileType: `HTML`
    };
  } else {
    return {
      kind: `file`
    };
  }
}
var Ss = [`png`, `jpg`, `jpeg`, `gif`, `webp`, `svg`, `bmp`, `ico`];
var Cs = [`mp4`, `webm`, `mov`, `avi`, `mkv`];
function ws(e) {
  let t = e.lastIndexOf(`.`);
  if (t >= 0) {
    return e.slice(t + 1).toLowerCase();
  } else {
    return ``;
  }
}
var Ts = {
  "application/vnd.google-apps.document": `google_doc`,
  "application/vnd.google-apps.spreadsheet": `google_sheet`,
  "application/vnd.google-apps.presentation": `google_slides`
};
function Es({
  fileName: e,
  targetMimeType: t
}) {
  return (t ? Ts[t] : undefined) || ws(e) || `unknown`;
}
function Ds({
  filename: e,
  mimeType: t,
  content: n,
  url: r,
  uuid: i,
  size: a
}) {
  let o = t.toLowerCase();
  let s = ws(e);
  if (o.startsWith(`image/`) || Ss.some(e => s === e)) {
    return {
      uuid: i,
      asset_type: `GENERATED_IMAGE`,
      generated_image: {
        url: z({
          content: n,
          mimeType: t,
          url: r
        })
      }
    };
  }
  if (o.startsWith(`video/`) || Cs.some(e => s === e)) {
    return {
      uuid: i,
      asset_type: `GENERATED_VIDEO`,
      generated_video: {
        url: z({
          content: n,
          mimeType: t,
          url: r
        })
      }
    };
  }
  if (o === `application/pdf` || s === `pdf`) {
    return {
      uuid: i,
      asset_type: `PDF_FILE`,
      pdf_file: {
        url: z({
          content: n,
          mimeType: t,
          url: r
        }),
        filename: e,
        file_size: a
      }
    };
  }
  if (o === `application/vnd.openxmlformats-officedocument.wordprocessingml.document` || s === `docx`) {
    return {
      uuid: i,
      asset_type: `DOCX_FILE`,
      docx_file: {
        url: z({
          content: n,
          mimeType: t,
          url: r
        }),
        filename: e,
        file_size: a
      }
    };
  }
  if (o === `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` || s === `xlsx`) {
    return {
      uuid: i,
      asset_type: `XLSX_FILE`,
      xlsx_file: {
        url: z({
          content: n,
          mimeType: t,
          url: r
        }),
        filename: e,
        file_size: a
      }
    };
  }
  let c = n ? rs(n) : ``;
  return {
    uuid: i,
    asset_type: `CODE_FILE`,
    download_info: [{
      filename: e,
      url: z({
        content: n,
        mimeType: t,
        url: r
      })
    }],
    code_file: {
      filename: e,
      content: c,
      mime_type: t
    }
  };
}
function Os(e) {
  if (!e || e.workerState === `error`) {
    return `unknown`;
  }
  let t = ks(e);
  if (t === `working`) {
    return `active`;
  } else if (e.agentTurnState === `completed`) {
    return `finished`;
  } else if (t === `finished`) {
    return `unknown`;
  } else {
    return `active`;
  }
}
function ks({
  agentTurnState: e,
  workerState: t
}) {
  if (t === `retiring` || t === `retired`) {
    return `finished`;
  } else if (t === `error`) {
    return `failed`;
  } else if (e === `blocked`) {
    return `needs-attention`;
  } else if (t === `creating` || t === `resuming` || e === `pending`) {
    return `working`;
  } else {
    return `ready`;
  }
}
function As(e) {
  switch (e) {
    case `SANDBOX`:
      return `sandbox`;
    case `DEVBOX`:
      return `devbox`;
    case `LOCAL`:
      return `local`;
    default:
      return null;
  }
}
function js(e) {
  switch (e) {
    case `CREATING`:
      return `creating`;
    case `RUNNING`:
      return `running`;
    case `PAUSING`:
      return `pausing`;
    case `PAUSED`:
      return `paused`;
    case `RESUMING`:
      return `resuming`;
    case `RETIRING`:
      return `retiring`;
    case `RETIRED`:
      return `retired`;
    default:
      return `error`;
  }
}
function Ms(e) {
  switch (e) {
    case `PENDING`:
      return `pending`;
    case `BLOCKED`:
      return `blocked`;
    case `COMPLETED`:
      return `completed`;
    case `SLEEPING`:
      return `sleeping`;
    case `UNKNOWN`:
      return `unknown`;
    default:
      return null;
  }
}
var Ns = {
  workers: [],
  hasMore: false,
  loaded: false
};
var Ps = (0, O.createContext)(Ns);
function Fs() {
  return (0, O.useContext)(Ps);
}
function Is(e) {
  let {
    workers: t
  } = Fs();
  return t.find(t => t.contextUuid === e)?.name || undefined;
}
function Ls({
  snapshot: e,
  workerId: t
}) {
  let n = e.workers.find(({
    contextUuid: e
  }) => e === t);
  if (n) {
    return ks({
      agentTurnState: n.status,
      workerState: n.workerState
    });
  } else if (e.loaded) {
    if (e.hasMore) {
      return `unknown`;
    } else {
      return `unavailable`;
    }
  } else {
    return `starting`;
  }
}
function Rs(...e) {
  return e.map(e => e?.trim()).find(Boolean) ?? null;
}
function zs(e) {
  let t = e?.file_path?.trim();
  if (t) {
    return t.split(/[\\/]/).filter(Boolean).pop() ?? null;
  } else {
    return null;
  }
}
var B = e => Rs(e?.fallback_info?.name, e?.download_info?.[0]?.filename, zs(e)) ?? undefined;
function Bs(e, t) {
  return t(e === `MEDIA_TYPE_CHART` ? {
    defaultMessage: `Chart`,
    id: `e85aa54798`
  } : e === `MEDIA_TYPE_AI` ? {
    defaultMessage: `Generated Image`,
    id: `b358897a86`
  } : {
    defaultMessage: `Image`,
    id: `047a4daae7`
  });
}
function Vs(e, t) {
  return t(e === `MEDIA_TYPE_AI` ? {
    defaultMessage: `Generated Video`,
    id: `7818817344`
  } : {
    defaultMessage: `Video`,
    id: `ed352d25ed`
  });
}
function Hs(e) {
  return e?.trim().toLowerCase() === `thumbnail`;
}
function Us(e, t) {
  switch (e) {
    case `py`:
      return t({
        defaultMessage: `Python`,
        id: `5cfab3decc`
      });
    case `js`:
      return t({
        defaultMessage: `JavaScript`,
        id: `8200acd3a0`
      });
    case `ts`:
      return t({
        defaultMessage: `TypeScript`,
        id: `6e2c25bbac`
      });
    case `jsx`:
    case `tsx`:
      return t({
        defaultMessage: `React`,
        id: `43f32a5e84`
      });
    case `json`:
      return t({
        defaultMessage: `JSON`,
        id: `b6649565e1`
      });
    case `csv`:
      return t({
        defaultMessage: `CSV`,
        id: `5f55ac2c5f`
      });
    case `md`:
      return t({
        defaultMessage: `Markdown`,
        id: `ecaccaca8f`
      });
    case `txt`:
      return t({
        defaultMessage: `Text`,
        id: `832c77d855`
      });
    case `zip`:
      return t({
        defaultMessage: `ZIP`,
        id: `1f211957ff`
      });
    case `html`:
      return t({
        defaultMessage: `HTML`,
        id: `03fb03fb52`
      });
    case `css`:
      return t({
        defaultMessage: `CSS`,
        id: `7909c69775`
      });
    case `sql`:
      return t({
        defaultMessage: `SQL`,
        id: `a20f526e9d`
      });
    case `sh`:
      return t({
        defaultMessage: `Shell Script`,
        id: `e5d110ad65`
      });
    case `yaml`:
    case `yml`:
      return t({
        defaultMessage: `YAML`,
        id: `39cd074441`
      });
    case `xml`:
      return t({
        defaultMessage: `XML`,
        id: `b5af49168f`
      });
    case `rb`:
      return t({
        defaultMessage: `Ruby`,
        id: `6223b17326`
      });
    case `go`:
      return t({
        defaultMessage: `Go`,
        id: `b89e4776a4`
      });
    case `rs`:
      return t({
        defaultMessage: `Rust`,
        id: `2c809df8c5`
      });
    case `java`:
      return t({
        defaultMessage: `Java`,
        id: `4bde158d4a`
      });
    case `c`:
      return t({
        defaultMessage: `C`,
        id: `84ba93b4f7`
      });
    case `cpp`:
      return t({
        defaultMessage: `C++`,
        id: `126cd6dd98`
      });
    case `swift`:
      return t({
        defaultMessage: `Swift`,
        id: `803dbb58db`
      });
    case `kt`:
      return t({
        defaultMessage: `Kotlin`,
        id: `f8990df972`
      });
    case `r`:
      return t({
        defaultMessage: `R`,
        id: `7288925b53`
      });
    default:
      return;
  }
}
function Ws(e) {
  let {
    workers: t
  } = Fs();
  if (e?.asset_type !== `TEAMMATE_WORKER`) {
    return;
  }
  let n = e.teammate_worker?.title?.trim();
  if (n) {
    return n;
  }
  let r = e.teammate_worker?.worker_id?.trim();
  if (r) {
    return t.find(({
      contextUuid: e
    }) => e === r)?.name?.trim() || undefined;
  }
}
var Gs = e => {
  switch (e?.asset_type) {
    case undefined:
    case `CODE_ASSET`:
      return;
    case `CHART`:
      return e.chart?.name ?? undefined;
    case `CODE_FILE`:
      return e.code_file?.name ?? e.code_file?.filename ?? undefined;
    case `APP`:
      return e.app?.name ?? undefined;
    case `SLIDES`:
      return e.slide_file?.name ?? e.app?.name ?? undefined;
    case `PDF_FILE`:
      return e.pdf_file?.name ?? undefined;
    case `DOCX_FILE`:
      return e.docx_file?.name ?? undefined;
    case `DOC_FILE`:
      return e.doc_file?.name ?? undefined;
    case `XLSX_FILE`:
      return e.xlsx_file?.name ?? undefined;
    case `QUIZ`:
      return e.quiz?.title ?? undefined;
    case `FLASHCARDS`:
      return e.flashcards?.title ?? undefined;
    case `AUDIO_FILE`:
      return e.audio_file?.name ?? undefined;
    case `MODEL_3D`:
      return e.model_3d?.name ?? e.model_3d?.filename ?? undefined;
    case `RESEARCH_REPORT`:
      return e.research_report?.name ?? undefined;
    case `EXTERNAL_URL`:
      return ts(e.external_url?.url, e.external_url?.title);
    case `AUTOMATION`:
      return e.automation?.title?.trim() || undefined;
    case `PULL_REQUEST`:
      return e.pull_request?.title?.trim() || undefined;
    case `SESSION`:
      return e.session?.title?.trim() || undefined;
    case `TEAMMATE_WORKER`:
      return e.teammate_worker?.title?.trim() || undefined;
    case `VISUALIZATION`:
      return e.visualization?.name ?? undefined;
    default:
      return B(e);
  }
};
var Ks = e => {
  let t = Gs(e);
  if (t !== undefined) {
    return t;
  }
  switch (e?.asset_type) {
    case `CODE_ASSET`:
      return `Python`;
    case `CHART`:
      return `Chart`;
    case `CODE_FILE`:
      return `Code File`;
    case `APP`:
      return `App`;
    case `SLIDES`:
      return `Slides`;
    case `PDF_FILE`:
      return `PDF`;
    case `DOCX_FILE`:
    case `DOC_FILE`:
      return `Document`;
    case `XLSX_FILE`:
      return `Spreadsheet`;
    case `QUIZ`:
      return `Quiz`;
    case `FLASHCARDS`:
      return `Flashcards`;
    case `GENERATED_IMAGE`:
      if (e.generated_image?.type === `MEDIA_TYPE_CHART`) {
        return `Chart`;
      } else if (e.generated_image?.type === `MEDIA_TYPE_AI`) {
        return `Generated Image`;
      } else {
        return `Image`;
      }
    case `GENERATED_VIDEO`:
      if (e.generated_video?.type === `MEDIA_TYPE_AI`) {
        return `Generated Video`;
      } else {
        return `Video`;
      }
    case `AUDIO_FILE`:
      return `Audio`;
    case `MODEL_3D`:
      return `3D Model`;
    case `RESEARCH_REPORT`:
      return `Research Report`;
    case `AUTOMATION`:
      return `Automation`;
    case `PULL_REQUEST`:
      return `Pull request`;
    case `SESSION`:
      return `Session`;
    case `TEAMMATE_WORKER`:
      return `Agent`;
    case `VISUALIZATION`:
      return `Visualization`;
    default:
      return `Asset`;
  }
};
function qs(e, t) {
  let n = Gs(e);
  if (n !== undefined) {
    return n;
  }
  switch (e?.asset_type) {
    case `GENERATED_IMAGE`:
      return Bs(e.generated_image?.type, t);
    case `GENERATED_VIDEO`:
      return Vs(e.generated_video?.type, t);
    case `CODE_ASSET`:
      return t({
        defaultMessage: `Python`,
        id: `133d879f6a`
      });
    case `CHART`:
      return t({
        defaultMessage: `Chart`,
        id: `7d8b7f7c00`
      });
    case `CODE_FILE`:
      return t({
        defaultMessage: `Code File`,
        id: `c3f8d72c0a`
      });
    case `APP`:
      return t({
        defaultMessage: `App`,
        id: `723426cc13`
      });
    case `SLIDES`:
      return t({
        defaultMessage: `Slides`,
        id: `46034d5c4e`
      });
    case `PDF_FILE`:
      return t({
        defaultMessage: `PDF`,
        id: `3227389e20`
      });
    case `DOCX_FILE`:
    case `DOC_FILE`:
      return t({
        defaultMessage: `Document`,
        id: `3e9bb171c5`
      });
    case `XLSX_FILE`:
      return t({
        defaultMessage: `Spreadsheet`,
        id: `0dc5db3730`
      });
    case `QUIZ`:
      return t({
        defaultMessage: `Quiz`,
        id: `a7ae5a391d`
      });
    case `FLASHCARDS`:
      return t({
        defaultMessage: `Flashcards`,
        id: `e8cf7afd53`
      });
    case `AUDIO_FILE`:
      return t({
        defaultMessage: `Audio`,
        id: `c1cac8aa79`
      });
    case `MODEL_3D`:
      return t({
        defaultMessage: `3D Model`,
        id: `ad1aa0e0ca`
      });
    case `RESEARCH_REPORT`:
      return t({
        defaultMessage: `Research Report`,
        id: `f39d2fcd78`
      });
    case `AUTOMATION`:
      return t({
        defaultMessage: `Automation`,
        id: `274bdb9146`
      });
    case `PULL_REQUEST`:
      return t({
        defaultMessage: `Pull request`,
        id: `6d78c37984`
      });
    case `SESSION`:
      return t({
        defaultMessage: `Session`,
        id: `e4f740f015`
      });
    case `TEAMMATE_WORKER`:
      return t({
        defaultMessage: `Agent`,
        id: `f2caef3e7d`
      });
    case `VISUALIZATION`:
      return t({
        defaultMessage: `Visualization`,
        id: `d4d727a5c9`
      });
    default:
      return t({
        defaultMessage: `Asset`,
        id: `7f6e355ad7`
      });
  }
}
function Js(e) {
  switch (e) {
    case `CODE_ASSET`:
      return C(`code`);
    case `ASSET_DIFF`:
      return C(`code`);
    case `CHART`:
      return C(`chart-histogram`);
    case `CODE_FILE`:
      return C(`file`);
    case `APP`:
      return C(`layout-collage`);
    case `SLIDES`:
      return C(`presentation`);
    case `PDF_FILE`:
      return C(`file-type-pdf`);
    case `DOCX_FILE`:
      return C(`file-type-docx`);
    case `DOC_FILE`:
      return C(`file-text`);
    case `XLSX_FILE`:
      return C(`file-spreadsheet`);
    case `GENERATED_IMAGE`:
      return C(`image-in-picture`);
    case `GENERATED_VIDEO`:
      return C(`video`);
    case `AUDIO_FILE`:
      return C(`file-music`);
    case `MODEL_3D`:
      return C(`box`);
    case `RESEARCH_REPORT`:
      return C(`file-text`);
    case `QUIZ`:
      return C(`checklist`);
    case `FLASHCARDS`:
      return C(`cards`);
    case `SCREENSHOT`:
      return C(`camera`);
    case `EXTERNAL_URL`:
      return C(`external-link`);
    case `AUTOMATION`:
      return Yo;
    case `PULL_REQUEST`:
      return C(`brand-github`);
    case `SESSION`:
      return C(`messages`);
    case `TEAMMATE_WORKER`:
      return C(`code`);
    case `VISUALIZATION`:
      return C(`custom-perplexity-chart`);
    default:
      return C(`file`);
  }
}
function Ys(e) {
  switch (R(e)) {
    case `py`:
      return C(`brand-python`);
    case `js`:
      return C(`brand-javascript`);
    case `ts`:
      return C(`brand-typescript`);
    case `jsx`:
    case `tsx`:
      return C(`brand-react`);
    default:
      return;
  }
}
function Xs(e) {
  let t = B(e) ?? ``;
  switch (e?.asset_type) {
    case `CODE_ASSET`:
      return e?.code_file?.filename ?? t;
    case `CHART`:
      return e?.chart?.name ?? t;
    case `CODE_FILE`:
      return e?.code_file?.filename ?? t;
    case `ASSET_DIFF`:
      return e?.asset_diff?.title ?? t;
    case `APP`:
      return e?.app?.name ?? t;
    case `SLIDES`:
      return e?.slide_file?.name ?? e?.app?.name ?? t;
    case `PDF_FILE`:
      return e?.pdf_file?.name ?? t;
    case `DOCX_FILE`:
      return e?.docx_file?.name ?? t;
    case `DOC_FILE`:
      return e?.doc_file?.name ?? t;
    case `XLSX_FILE`:
      return e?.xlsx_file?.name ?? t;
    case `QUIZ`:
      return e?.quiz?.title ?? t;
    case `FLASHCARDS`:
      return e?.flashcards?.title ?? t;
    case `AUDIO_FILE`:
      return e?.audio_file?.filename ?? e?.audio_file?.name ?? t;
    case `MODEL_3D`:
      return e?.model_3d?.filename ?? e?.model_3d?.name ?? t;
    case `RESEARCH_REPORT`:
      return e?.research_report?.name ?? t;
    default:
      return t;
  }
}
function Zs(e) {
  return e?.preview_info ?? [];
}
function Qs(e) {
  return e.s3_url ?? undefined;
}
function V(e) {
  return Zs(e).map(Qs).find(Boolean);
}
function $s(e) {
  let t = Zs(e).find(e => Hs(e.type) && Qs(e));
  if (t) {
    return Qs(t);
  } else {
    return undefined;
  }
}
function ec(e) {
  let t = $s(e);
  if (t) {
    return t;
  }
  switch (e?.asset_type) {
    case `GENERATED_IMAGE`:
      return e.generated_image?.url ?? V(e);
    case `SCREENSHOT`:
      return e.screenshot?.url ?? V(e);
    case `APP`:
      return e.app?.preview_url ?? V(e);
    default:
      return V(e);
  }
}
function tc(e) {
  let t = Zs(e).filter(e => !!Qs(e));
  if (t.length !== 0) {
    return Qs(t.reduce((e, t) => {
      let n = (e.width ?? 0) * (e.height ?? 0);
      if ((t.width ?? 0) * (t.height ?? 0) > n) {
        return t;
      } else {
        return e;
      }
    }));
  }
}
function nc(e) {
  return Rs(tc(e), ec(e), e.doc_file?.preview_url, e.xlsx_file?.preview_url, e.fallback_info?.preview_image_url);
}
function rc(e, t) {
  if (t.filename) {
    return t.filename;
  }
  let n = t.name ?? ``;
  if (!R(n) && t.type === e?.asset_type) {
    return Xs(e);
  } else {
    return n;
  }
}
function ic(e, t) {
  let n = t?.type ?? e?.asset_type;
  let r = t ? rc(e, t) : Xs(e);
  let i = R(r);
  switch (n) {
    case `CODE_FILE`:
      return Ys(r) ?? vs(i);
    case `ASSET_DIFF`:
      return Ys(r) ?? vs(i, C(`code`));
    case `GENERATED_IMAGE`:
      if (!t && e?.generated_image?.type === `MEDIA_TYPE_CHART`) {
        return C(`chart-histogram`);
      } else {
        return C(`photo`);
      }
    case `EXTERNAL_URL`:
      if (!t && e?.external_url?.automation) {
        return Yo;
      } else {
        return C(`external-link`);
      }
    case `TEAMMATE_TASK`:
      return C(`file`);
    case `CODE_ASSET`:
    case `CHART`:
    case `APP`:
    case `SLIDES`:
    case `GENERATED_VIDEO`:
    case `AUDIO_FILE`:
    case `MODEL_3D`:
    case `PDF_FILE`:
    case `DOCX_FILE`:
    case `DOC_FILE`:
    case `RESEARCH_REPORT`:
    case `XLSX_FILE`:
    case `QUIZ`:
    case `FLASHCARDS`:
    case `SCREENSHOT`:
    case `AUTOMATION`:
    case `PULL_REQUEST`:
    case `SESSION`:
    case `TEAMMATE_WORKER`:
    case `VISUALIZATION`:
      return Js(n);
    default:
      return Ys(r) ?? vs(i);
  }
}
var ac = e => {
  let {
    $t: t
  } = S();
  let n = Ws(e);
  let r = Xs(e);
  let i = R(r);
  let a = ec(e);
  let s = e?.generated_image?.type ?? e?.generated_video?.type;
  let c = oc(e?.asset_type, s);
  let l = e?.asset_type == null ? `` : bs(e.asset_type, i);
  let u = {
    description: c || l,
    title: ``,
    filename: r,
    Icon: ic(e),
    isStreaming: false,
    previewUrl: a
  };
  return o(e?.asset_type).with(`CODE_ASSET`, () => ({
    ...u,
    title: t({
      defaultMessage: `Python`,
      id: `61bb1c0d84`
    })
  })).with(`CHART`, () => ({
    ...u,
    title: e?.chart?.name ?? t({
      defaultMessage: `Chart`,
      id: `abce182ab8`
    })
  })).with(`CODE_FILE`, () => {
    let n = Us(R(r), t);
    return {
      ...u,
      description: n ?? u.description,
      title: e?.code_file?.name ?? e?.code_file?.filename ?? ``
    };
  }).with(`ASSET_DIFF`, () => {
    let n = Us(R(r), t);
    return {
      ...u,
      description: n ?? u.description,
      title: e?.asset_diff?.title ?? r
    };
  }).with(`APP`, () => ({
    ...u,
    title: e?.app?.name ?? ``,
    isStreaming: !e?.app?.final
  })).with(`SLIDES`, () => ({
    ...u,
    title: e?.slide_file?.name ?? e?.app?.name ?? ``,
    isStreaming: e?.app != null && !e.app.final
  })).with(`GENERATED_IMAGE`, () => ({
    ...u,
    title: B(e) ?? Bs(e?.generated_image?.type, t),
    previewUrl: u.previewUrl
  })).with(`GENERATED_VIDEO`, () => ({
    ...u,
    title: B(e) ?? Vs(e?.generated_video?.type, t)
  })).with(`AUDIO_FILE`, () => ({
    ...u,
    title: e?.audio_file?.name ?? t({
      defaultMessage: `Audio`,
      id: `1c78995a29`
    })
  })).with(`MODEL_3D`, () => ({
    ...u,
    title: e?.model_3d?.name ?? e?.model_3d?.filename ?? t({
      defaultMessage: `3D Model`,
      id: `cc01d04ce0`
    }),
    description: t({
      defaultMessage: `3D Model`,
      id: `29cae9f7fa`
    })
  })).with(`PDF_FILE`, () => ({
    ...u,
    title: e?.pdf_file?.name ?? t({
      defaultMessage: `PDF Document`,
      id: `07238f787a`
    })
  })).with(`DOCX_FILE`, () => ({
    ...u,
    title: e?.docx_file?.name ?? ``
  })).with(`DOC_FILE`, () => ({
    ...u,
    title: e?.doc_file?.name ?? ``,
    isStreaming: !e?.doc_file?.final
  })).with(`RESEARCH_REPORT`, () => ({
    ...u,
    title: e?.research_report?.name ?? t({
      defaultMessage: `Research Report`,
      id: `bfa5a5ebbc`
    }),
    isStreaming: !e?.research_report?.final
  })).with(`XLSX_FILE`, () => ({
    ...u,
    title: e?.xlsx_file?.name ?? ``,
    isStreaming: !e?.xlsx_file?.final
  })).with(`QUIZ`, () => ({
    ...u,
    title: e?.quiz?.title ?? ``
  })).with(`FLASHCARDS`, () => ({
    ...u,
    title: e?.flashcards?.title ?? ``
  })).with(`SCREENSHOT`, () => ({
    ...u,
    description: ``,
    title: t({
      defaultMessage: `Screenshot`,
      id: `ec645950c5`
    }),
    previewUrl: u.previewUrl
  })).with(`EXTERNAL_URL`, () => ({
    ...u,
    title: ts(e?.external_url?.url, e?.external_url?.title)
  })).with(`AUTOMATION`, () => ({
    ...u,
    title: e?.automation?.title?.trim() || t({
      defaultMessage: `Automation`,
      id: `f173e22dd1`
    })
  })).with(`TEAMMATE_TASK`, () => u).with(`PULL_REQUEST`, () => ({
    ...u,
    description: t({
      defaultMessage: `Pull request`,
      id: `dbb8c8095b`
    }),
    title: e?.pull_request?.title?.trim() || t({
      defaultMessage: `Pull request`,
      id: `0c70c3ead0`
    })
  })).with(`SESSION`, () => ({
    ...u,
    description: t({
      defaultMessage: `Session`,
      id: `3df113b2d7`
    }),
    title: e?.session?.title?.trim() || t({
      defaultMessage: `Session`,
      id: `8034f1868c`
    })
  })).with(`TEAMMATE_WORKER`, () => ({
    ...u,
    description: t({
      defaultMessage: `Agent`,
      id: `cbe810f11e`
    }),
    title: n || t({
      defaultMessage: `Agent`,
      id: `75f18278ca`
    })
  })).with(`VISUALIZATION`, () => ({
    ...u,
    title: e?.visualization?.name ?? t({
      defaultMessage: `Visualization`,
      id: `b1f96ec9c6`
    })
  })).otherwise(() => ({
    ...u,
    description: u.description,
    title: B(e) ?? t({
      defaultMessage: `Generated File`,
      id: `fc994c6c19`
    })
  }));
};
function oc(e, t) {
  let {
    $t: n
  } = S();
  return o(e).with(`CODE_ASSET`, () => n({
    defaultMessage: `Code`,
    id: `073fe5c19c`
  })).with(`CHART`, () => n({
    defaultMessage: `Chart`,
    id: `7d5dd72ab7`
  })).with(`CODE_FILE`, () => n({
    defaultMessage: `Generated File`,
    id: `59e09063c6`
  })).with(`APP`, () => n({
    defaultMessage: `App`,
    id: `0c6f43e7d5`
  })).with(`SLIDES`, () => n({
    defaultMessage: `Presentation`,
    id: `5b72cf0ad8`
  })).with(`GENERATED_IMAGE`, () => Bs(t, n)).with(`GENERATED_VIDEO`, () => Vs(t, n)).with(`AUDIO_FILE`, () => n({
    defaultMessage: `Audio File`,
    id: `73c4546121`
  })).with(`MODEL_3D`, () => n({
    defaultMessage: `3D Model`,
    id: `3b834bd3ba`
  })).with(`PDF_FILE`, () => n({
    defaultMessage: `PDF Document`,
    id: `c3c28860cc`
  })).with(`DOCX_FILE`, () => n({
    defaultMessage: `Word Document`,
    id: `7db9bb30d9`
  })).with(`DOC_FILE`, () => n({
    defaultMessage: `Document`,
    id: `cf37877cbf`
  })).with(`RESEARCH_REPORT`, () => n({
    defaultMessage: `Deep research report`,
    id: `1763f96902`
  })).with(`XLSX_FILE`, () => n({
    defaultMessage: `Excel Spreadsheet`,
    id: `eb0a291f98`
  })).with(`QUIZ`, () => n({
    defaultMessage: `Quiz`,
    id: `b9f228ce47`
  })).with(`FLASHCARDS`, () => n({
    defaultMessage: `Flashcards`,
    id: `23c3b99bf2`
  })).with(`EXTERNAL_URL`, () => n({
    defaultMessage: `Link`,
    id: `3ca78b4796`
  })).with(`AUTOMATION`, () => n({
    defaultMessage: `Automation`,
    id: `edd92736ca`
  })).with(`VISUALIZATION`, () => n({
    defaultMessage: `Visualization`,
    id: `9a6a524df6`
  })).with(`SCREENSHOT`, () => ``).otherwise(() => ``);
}
var H = /<q>(.*?)<\/q>/s;
var sc = /<q>\n(.*?)\n<\/q>/gs;
var cc = /<q>\n\n(.*?)\n\n<\/q>/s;
var lc = /<(\\*)\/q>/g;
var uc = /<\\(\\*)\/q>/g;
function dc(e) {
  if (!e) {
    return {
      quote: null,
      actualQuery: null
    };
  }
  let t = hc(e);
  if (t) {
    return {
      quote: pc(t),
      actualQuery: e.replace(sc, ``).trim()
    };
  } else if (H.test(e)) {
    return {
      quote: e.match(H)?.[1] || null,
      actualQuery: e.replace(H, ``).trim()
    };
  } else {
    return {
      quote: null,
      actualQuery: e
    };
  }
}
function fc(e, t) {
  let n = t.trim();
  if (n) {
    if (hc(n)) {
      return `${n} ${e.replace(new RegExp(H, `gs`), ``).trim()}`.trim();
    } else if (H.test(e)) {
      return e.replace(H, `<q>${n}</q>`);
    } else if (e.length === 0) {
      return n;
    } else {
      return `<q>${n}</q> ${e}`;
    }
  } else {
    return e;
  }
}
function pc(e) {
  if (e.length === 0) {
    return null;
  } else if (e.length === 1) {
    return e[0]?.text ?? null;
  } else {
    return e.map(({
      text: e
    }, t) => `${t + 1}. ${e}`).join(`

`);
  }
}
function mc(e) {
  if (e.length) {
    return `<q>\n\n${e.map(({
      text: e
    }) => `> ${e.replace(lc, `<\\$1/q>`).replaceAll(`
`, `
> `)}`).join(`

`)}\n\n</q>`;
  } else {
    return null;
  }
}
function hc(e) {
  if (!e) {
    return null;
  }
  let t = e.match(cc);
  let n = t ? t[1].split(`

`).map(e => {
    let t = e.split(`
`);
    if (t.every(e => e.startsWith(`> `))) {
      return t.map(e => e.slice(2)).join(`
`);
    } else {
      return null;
    }
  }) : [...e.matchAll(sc)].map(e => e[1]);
  if (n.length && n.every(e => e !== null)) {
    return n.map((e, t) => ({
      id: String(t),
      text: e.replace(uc, `<$1/q>`)
    }));
  } else {
    return null;
  }
}
var U = p();
var gc = `finance`;
var _c = `/rest/finance/personal/profile`;
var vc = `/rest/finance/prediction-markets/{market_identifier}/trending-ticker`;
var yc = `/rest/finance/prediction-markets/tag/{tag}`;
var bc = `/rest/finance/prediction-markets/quote/{event_id}`;
var xc = `/rest/finance/prediction-markets/search`;
var Sc = `/rest/finance/quote/{market_identifier}`;
var Cc = p();
var wc = [`earnings`, `crypto`, `screener`, `politicians`, `news`, `watchlist`, `portfolio`, `predictions`, `lists`, `gallery`];
var Tc = e => {
  if (!e) {
    return {
      type: null
    };
  }
  let t = new RegExp(D);
  let n = e.match(t);
  if (n) {
    if (n[2] === `workflows`) {
      return {
        type: `redirect`
      };
    } else if (n[2]) {
      if (wc.includes(n[2])) {
        return {
          type: `index`,
          section: n[2],
          uuid: n[3],
          sectionUuid: n.length > 3 ? n[3] : undefined
        };
      } else {
        return {
          type: `asset`,
          uuid: n[2],
          section: n[3] ?? `index`,
          sectionUuid: n.length > 4 ? n[4] : undefined
        };
      }
    } else {
      return {
        type: `index`,
        section: `market`
      };
    }
  } else {
    return {
      type: null
    };
  }
};
var Ec = () => {
  let e = _();
  return (0, O.useMemo)(() => Tc(e), [e]);
};
var Dc = `/rest/finance/politicians`;
var Oc = async e => {
  let {
    data: t,
    error: n,
    response: r
  } = await U.GET(Dc, e, {
    timeoutMs: 0,
    numRetries: 1,
    shouldNotAddSourceVersionQueryParams: true
  });
  if (n) {
    throw new v(`API_CLIENTS_ERROR`, {
      cause: n,
      status: r.status ?? 0
    });
  }
  return t;
};
var kc = {
  getKey: () => E.makeEphemeralQueryKey(Dc),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: kc.getKey(t),
    queryFn: () => Oc(e),
    ...n
  })
};
async function Ac(e, {
  documentId: t
}) {
  let {
    data: n,
    error: r,
    response: i
  } = await U.GET(`/rest/finance/financial-news/documents/{document_id}`, e, {
    params: {
      path: {
        document_id: t
      }
    },
    timeoutMs: 0,
    numRetries: 1
  });
  if (r) {
    throw new v(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
}
var jc = {
  getKey: ({
    documentId: e
  }) => E.makeEphemeralQueryKey(`/rest/finance/financial-news/documents/{document_id}`, e ?? ``),
  getOptions: ({
    reason: e
  }, {
    documentId: t
  }, n) => ({
    queryKey: jc.getKey({
      documentId: t
    }),
    queryFn: () => Ac(e, {
      documentId: t
    }),
    ...n
  })
};
async function Mc(e, {
  eventId: t,
  historyPeriod: n,
  marketsSort: r = `probability`,
  withCommentary: i,
  emphasizedMarketIds: a
}) {
  let o = await U.GET(bc, e, {
    params: {
      path: {
        event_id: t
      },
      query: {
        history_period: n,
        markets_sort: r,
        with_commentary: i,
        emphasized_market_ids: a
      }
    },
    timeoutMs: 0,
    numRetries: 1,
    shouldNotAddSourceVersionQueryParams: true
  });
  if (o.error) {
    throw Error(`Failed to fetch polymarket quote`, {
      cause: o.error
    });
  }
  return o.data;
}
var Nc = {
  getKey: ({
    eventId: e,
    historyPeriod: t,
    marketsSort: n,
    withCommentary: r,
    emphasizedMarketIds: i
  }) => E.makeEphemeralQueryKey(bc, e, t, n, r, i),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Nc.getKey(t),
    queryFn: () => Mc(e, t),
    ...n
  })
};
var Pc = h({
  productionMs: 3000
});
var Fc = `/computer/skills`;
var Ic = `version`;
function Lc(e, t) {
  let n = d(`${Fc}/${rr(e)}`);
  if (t === undefined) {
    return n;
  } else {
    return `${n}?${Ic}=${t}`;
  }
}
function Rc(e) {
  return `${M[`/projects/:slug`].href({
    path: {
      slug: e
    }
  })}?action=share`;
}
function zc(e, t) {
  let n = new URL(d(M[`/projects/:slug`].href({
    path: {
      slug: e
    }
  })));
  n.searchParams.set(`tab`, `settings`);
  n.searchParams.set(`settingsPage`, `skills`);
  n.searchParams.set(`skill`, t);
  return n.toString();
}
function Bc(e, t) {
  let n = new URL(d(`${Fc}/${encodeURIComponent(e)}`));
  n.searchParams.set(`skillId`, t);
  return n.toString();
}
function Vc(e, t) {
  let n = t?.trim();
  if (n) {
    return n;
  }
  let r = ir(e);
  if (r && rr(r) === e) {
    return r;
  } else {
    return e;
  }
}
var Hc = p();
var Uc = p();
var Wc = e => e.replace(/\s?\[([^\]]+)\]\(pplx:\/\/(?!action\/)[^)]+\)/g, ``).replace(/\[([^\]]+)\]\(pplx:\/\/action\/[^)]+\)/g, `$1`);
var Gc = 120;
var Kc = 1.5;
function qc(e) {
  return `article_info` in e;
}
var Jc = e => e ? e.image_width && e.image_height ? e.image_width < Gc ? false : e.image_width >= Kc * e.image_height : true : false;
var Yc = (e, t, n, r) => {
  let i = [...e];
  let a = t.find(e => e.image === n);
  if (a && r < i.length) {
    i.splice(r, 1, a);
  }
  return i;
};
var Xc = (e, t, n) => {
  let r = [...e];
  let i = r.findIndex(e => e.image === t);
  if (i !== -1 && n < r.length) {
    let e = r[n];
    let t = r[i];
    if (e && t) {
      r[n] = t;
      r[i] = e;
    }
  }
  return r;
};
var Zc = class extends Error {
  constructor() {
    super(`Access denied`);
    this.name = `AccessDeniedError`;
  }
};
async function Qc(e, {
  slugOrId: t,
  view: n,
  collectionUuid: r
}) {
  if (!t) {
    throw Error(`Asset not found`);
  }
  let {
    data: i,
    error: a,
    response: o
  } = await Uc.GET(`/rest/assets/{asset_id}/data`, e, {
    params: {
      path: {
        asset_id: t
      },
      query: {
        source: `page`,
        ...(n ? {
          view: n
        } : undefined),
        ...(r ? {
          collection_uuid: r
        } : undefined)
      }
    }
  });
  if (o.status === 403) {
    throw new Zc();
  }
  if (a || !i) {
    throw Error(`Asset not found`);
  }
  return i;
}
var $c = () => E.makeQueryKey(`/rest/assets/{asset_id}/data`, `page`);
var el = {
  getKey: ({
    slugOrId: e,
    view: t,
    collectionUuid: n
  }) => E.makeQueryKey(`/rest/assets/{asset_id}/data`, `page`, e, t, n),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: el.getKey(t),
    queryFn: () => Qc(e, t),
    ...n
  })
};
var tl = ({
  collectionSlug: e,
  reason: t,
  enabled: n = !!e
}) => {
  let {
    data: r,
    isLoading: i
  } = T(Ho.getOptions({
    reason: t
  }, {
    collectionSlug: e
  }, {
    enabled: n,
    placeholderData: ee
  }));
  return (0, O.useMemo)(() => ({
    collection: r?.collection ?? undefined,
    isLoading: i,
    errorCode: r?.errorCode
  }), [r, i]);
};
var nl = `/rest/finance/quote/{market_identifier}`;
var rl = async ({
  symbol: e,
  reason: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await U.GET(nl, t, {
    params: {
      path: {
        market_identifier: e
      }
    }
  });
  if (r) {
    throw new v(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var il = {
  getKey: ({
    symbol: e
  }) => E.makeEphemeralQueryKey(nl, {
    path: {
      market_identifier: e ?? ``
    }
  }),
  getOptions: ({
    reason: e
  }, {
    symbol: t
  }, n) => ({
    queryKey: il.getKey({
      symbol: t
    }),
    queryFn: () => {
      if (!t) {
        throw Error(`automationQuoteQuery requires a symbol`);
      }
      return rl({
        symbol: t,
        reason: e
      });
    },
    ...n
  })
};
var al = p();
var ol = new Map();
function W(e, t) {
  if (e === undefined) {
    return t ?? null;
  } else {
    return e ?? null;
  }
}
function sl(e, t) {
  if (e === undefined) {
    return t ?? null;
  } else if (e === null) {
    return null;
  } else if (t) {
    return {
      ...t,
      ...e
    };
  } else {
    return e;
  }
}
function cl(e, t) {
  if (e === undefined) {
    return t ?? null;
  } else if (e === null) {
    return null;
  } else if (t) {
    return {
      ...t,
      ...e
    };
  } else {
    return e;
  }
}
var ll = 30000;
var ul = 5000;
var dl = 300000;
var fl = new Set([`ready_for_review`, `action_needed`, `failed`]);
var G = null;
var K = new Map();
var pl = null;
var ml = null;
var q = new Map();
var hl = new Set();
var gl = new Set();
var _l = new Map();
var vl = 0;
function yl(e = false) {
  for (let e of hl) {
    e();
  }
  if (!e) {
    for (let e of gl) {
      e();
    }
  }
}
function bl(e, t) {
  return e !== undefined && n({
    ...e,
    updatedAt: null
  }, {
    ...t,
    updatedAt: null
  });
}
function xl() {
  for (let e of q.values()) {
    if (e.enabled) {
      return true;
    }
  }
  return false;
}
function Sl(e) {
  let t = e.notification;
  if (!t || !fl.has(t.status)) {
    return false;
  }
  let n = Date.now();
  for (let [e, t] of _l) {
    if (n - t > dl) {
      _l.delete(e);
    }
  }
  let r = [e.context_uuid, t.status, t.body, t.cta_label ?? ``, e.updated_at ?? ``].join(`:`);
  return !_l.has(r) && (_l.set(r, n), true);
}
function Cl(e) {
  try {
    let t = K.get(e.context_uuid);
    let n = {
      title: W(e.title, t?.title),
      taskDescription: W(e.task_description, t?.taskDescription),
      answerPreview: W(e.answer_preview, t?.answerPreview),
      status: W(e.status, t?.status),
      unread: W(e.unread, t?.unread),
      updatedAt: W(e.updated_at, t?.updatedAt),
      lockedReason: W(e.locked_reason, t?.lockedReason),
      wakeAt: W(e.wake_at, t?.wakeAt),
      crons: W(e.crons, t?.crons),
      workflowSnapshots: sl(e.workflow_snapshots, t?.workflowSnapshots),
      voiceCalls: cl(e.voice_calls, t?.voiceCalls),
      subscribeEntryUuids: W(e.subscribe_entry_uuids, t?.subscribeEntryUuids),
      slug: W(e.thread_url_slug, t?.slug),
      threadAccess: W(e.thread_access, t?.threadAccess),
      sensitiveClaimsVisibility: W(e.sensitive_claims_visibility, t?.sensitiveClaimsVisibility)
    };
    if (!m(t, n)) {
      let r = new Map(K);
      r.set(e.context_uuid, n);
      K = r;
      yl(bl(t, n));
    }
    for (let t of q.values()) {
      t.onMetadataUpdated?.(e.context_uuid, n);
    }
    let r = e.status === `completed` && t?.status !== `completed`;
    let i = n.status === `sleeping` && e.unread === true && (t?.unread !== true || e.updated_at !== undefined && e.updated_at !== t?.updatedAt);
    if (r || i) {
      for (let t of q.values()) {
        t.onStatusCompleted?.(e.context_uuid);
      }
    }
    let a = e.notification;
    if (Sl(e) && a) {
      let t = {
        status: a.status,
        title: a.title ?? null,
        body: a.body,
        ctaLabel: a.cta_label ?? null
      };
      for (let r of q.values()) {
        r.onNotification?.(e.context_uuid, t, n);
      }
    }
  } catch {}
}
function wl() {
  pl &&= (clearTimeout(pl), null);
  if (!xl() || G || ml) {
    return;
  }
  let e = al.SSE(`/rest/sse/recent_thread_updates`, `recent-thread-updates`, {
    method: `GET`,
    numRetries: Infinity,
    backOffTime: ul,
    handlers: {
      message: Cl
    }
  });
  G = e;
  e.then(() => {
    if (G === e) {
      G = null;
      if (xl()) {
        ml = setTimeout(() => {
          ml = null;
          if (xl()) {
            wl();
          }
        }, ul);
      }
    }
  }, () => {
    if (G === e) {
      G = null;
    }
  });
}
function Tl() {
  if (!xl()) {
    pl ||= setTimeout(() => {
      pl = null;
      ml &&= (clearTimeout(ml), null);
      G &&= (G.close(), null);
      if (K.size > 0) {
        K = new Map();
        yl();
      }
    }, ll);
  }
}
function El(e) {
  q.set(e.id, e);
  if (e.enabled) {
    wl();
  }
  return e.id;
}
function Dl(e, t, n, r, i) {
  let a = q.get(e);
  if (a) {
    a.enabled = t;
    a.onNotification = n;
    a.onStatusCompleted = r;
    a.onMetadataUpdated = i;
    if (t) {
      wl();
    } else {
      Tl();
    }
  }
}
function Ol(e) {
  q.delete(e);
  Tl();
}
function kl(e, t) {
  let n = K.get(e);
  let r = {
    title: null,
    taskDescription: null,
    answerPreview: null,
    status: null,
    unread: null,
    updatedAt: null,
    lockedReason: null,
    wakeAt: null,
    crons: null,
    workflowSnapshots: null,
    voiceCalls: null,
    subscribeEntryUuids: null,
    slug: null,
    threadAccess: null,
    sensitiveClaimsVisibility: null,
    ...n,
    ...t
  };
  if (m(n, r)) {
    return;
  }
  let i = new Map(K);
  i.set(e, r);
  K = i;
  yl();
}
function Al(e) {
  let t = (0, O.useCallback)(e => {
    hl.add(e);
    return () => {
      hl.delete(e);
    };
  }, []);
  let n = (0, O.useCallback)(() => e ? K.get(e) : undefined, [e]);
  return (0, O.useSyncExternalStore)(t, n, () => undefined);
}
function jl({
  enabled: e,
  onNotification: t,
  onStatusCompleted: n,
  onMetadataUpdated: r
}) {
  let i = (0, O.useRef)(null);
  let a = (0, O.useRef)(t);
  a.current = t;
  let o = (0, O.useRef)(n);
  o.current = n;
  let s = (0, O.useRef)(r);
  s.current = r;
  let c = (0, O.useCallback)((...e) => a.current?.(...e), []);
  let l = (0, O.useCallback)((...e) => o.current?.(...e), []);
  let u = (0, O.useCallback)((...e) => s.current?.(...e), []);
  (0, O.useEffect)(() => {
    let t = vl++;
    i.current = t;
    El({
      id: t,
      enabled: e,
      onNotification: c,
      onStatusCompleted: l,
      onMetadataUpdated: u
    });
    return () => {
      Ol(t);
      i.current = null;
    };
  }, []);
  (0, O.useEffect)(() => {
    if (i.current !== null) {
      Dl(i.current, e, c, l, u);
    }
  }, [e, u, c, l]);
}
function Ml(e) {
  jl({
    enabled: !!e
  });
  return Al(e);
}
function Nl(e) {
  jl(e);
  let t = (0, O.useCallback)(e => {
    gl.add(e);
    return () => {
      gl.delete(e);
    };
  }, []);
  let n = (0, O.useCallback)(() => K.size === 0 ? ol : K, []);
  return (0, O.useSyncExternalStore)(t, n, () => ol);
}
var J = new Map();
var Pl = new Set();
function Fl(e, t) {
  if (J.get(e) !== (t ?? undefined)) {
    if (t) {
      J.set(e, t);
    } else {
      J.delete(e);
    }
    for (let e of Pl) {
      e();
    }
  }
}
function Il() {
  if (J.size !== 0) {
    J.clear();
    for (let e of Pl) {
      e();
    }
  }
}
function Ll(e) {
  return e && J.get(e) || null;
}
function Rl(e) {
  Pl.add(e);
  return () => {
    Pl.delete(e);
  };
}
function zl(e) {
  if (e === `VISIBLE` || e === `MASKED`) {
    return e;
  } else {
    return null;
  }
}
function Bl(e, t) {
  if (!e && !t) {
    return null;
  }
  let n = {
    ...e
  };
  for (let [e, r] of Object.entries(t ?? {})) {
    let t = n[e];
    n[e] = t && Vl(t) > Vl(r) ? t : r;
  }
  return n;
}
function Vl(e) {
  if (e.ended_us == null) {
    if (e.status === `live`) {
      return 0;
    } else {
      return 1;
    }
  } else {
    return 2;
  }
}
function Hl(e) {
  let t = ti();
  let n = Ml(e);
  let r = (0, O.useSyncExternalStore)(Rl, () => Ll(e), () => null);
  let i = t?.voice_calls;
  let a = n?.voiceCalls;
  let o = (0, O.useMemo)(() => Bl(i, a), [i, a]);
  return (0, O.useMemo)(() => {
    if (!e) {
      return null;
    }
    let i = n?.status ?? t?.thread_status ?? null;
    return {
      title: n?.title ?? t?.title ?? null,
      taskDescription: n?.taskDescription ?? t?.thread_status_summary ?? null,
      answerPreview: n?.answerPreview ?? null,
      status: i?.toLowerCase() === `completed` && r === `pending` ? r : i,
      unread: n?.unread ?? null,
      updatedAt: n?.updatedAt ?? t?.updated_at ?? null,
      lockedReason: n?.lockedReason ?? t?.locked_reason ?? null,
      wakeAt: n?.wakeAt ?? t?.wake_at ?? null,
      crons: n?.crons ?? null,
      workflowSnapshots: n?.workflowSnapshots ?? t?.workflow_snapshots ?? null,
      voiceCalls: o,
      threadAccess: n?.threadAccess ?? null,
      sensitiveClaimsVisibility: n?.sensitiveClaimsVisibility ?? zl(t?.sensitive_claims_visibility)
    };
  }, [e, n, t, o, r]);
}
var Ul = e => E.makeQueryKey(`/rest/skills`, e);
async function Wl(e, t, n = `individual`) {
  let {
    data: r,
    error: i,
    response: a
  } = await Hc.GET(`/rest/skills/{skill_id}`, t, {
    params: {
      path: {
        skill_id: e
      },
      query: {
        view_scope: n
      }
    }
  });
  if (i) {
    throw new v(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch skill`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
}
var Gl = {
  getKey: ({
    skillId: e,
    viewScope: t
  }) => [...Ul(e), t],
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Gl.getKey(t),
    queryFn: () => Wl(t.skillId, e, t.viewScope),
    ...n
  })
};
var Kl = new Set([k.PUBLIC_READ, k.PUBLIC_PUBLISHED]);
var ql = e => typeof e == `number` && Kl.has(e);
var Jl = e => e?.thread_access ?? e?.access ?? null;
var Yl = e => ql(Jl(e));
p();
var Xl = `Perplexity`;
var Zl = `https://www.perplexity.ai`;
var Ql = 80;
var $l = 160;
var eu = `/favicon.svg`;
var Y = `/favicon-computer.svg`;
var tu = `/favicon-multiplayer.svg`;
var nu = `Perplexity Computer`;
var ru = `Perplexity Library`;
var iu = `Perplexity Spaces`;
var au = `Perplexity Projects`;
var ou = rt;
var su = `Perplexity is a free AI-powered answer engine that provides accurate, trusted, and real-time answers to any question.`;
function cu(e) {
  if (!e) {
    return null;
  }
  try {
    return new Date(e).toISOString().slice(0, 10);
  } catch {
    return null;
  }
}
new URL(`https://www.perplexity.ai`);
var lu = e => Bo.isArticleMode(e) || e.mode?.toLowerCase() === `article`;
var uu = ({
  firstEntity: e,
  slug: t,
  userAgent: n,
  audience: r
}) => {
  if (r === `crawler` && !Yl(e)) {
    du({
      result: `not_public_share`
    });
    return X({
      index: false,
      userAgent: n,
      gatedUserContent: true
    });
  }
  if (n && y(n)) {
    return X({
      title: Xl,
      index: false,
      userAgent: n
    });
  }
  if (!e) {
    du({
      result: `no_result`,
      slug: t,
      userAgent: n
    });
    return X({
      index: false,
      userAgent: n
    });
  }
  let i = Bo.parseAskTextField(e);
  if (!i) {
    du({
      result: `bad_parse`,
      slug: t,
      userAgent: n
    });
    return X({
      index: false,
      userAgent: n
    });
  }
  let a = fu(e);
  du({
    result: `url_served`,
    slug: t,
    userAgent: n,
    imageURL: a
  });
  let o = Xl;
  let s;
  let c;
  if (qc(e) && e.article_info?.title) {
    o = e.article_info.title;
    s = e?.article_info?.read_time;
    c = e?.author_username;
  } else if (e.thread_title) {
    o = e.thread_title;
  }
  if (o) {
    let {
      actualQuery: e
    } = dc(o);
    o = e || o;
    o = se(o, Ql);
  }
  let l = i.answer ? se(i.answer, $l) : su;
  let u = e?.thread_url_slug ? Go(lu(e) ? `https://www.perplexity.ai/page/${e.thread_url_slug}` : `https://www.perplexity.ai/search/${e.thread_url_slug}`) : undefined;
  let d = Wc(l);
  return X({
    imageURL: a,
    title: o,
    description: d,
    author: c,
    readTime: s,
    datePublished: e?.updated_datetime,
    canonicalURL: u,
    index: false,
    userAgent: n
  });
};
var du = ({
  result: e,
  slug: t,
  userAgent: n,
  imageURL: r
}) => {
  try {
    if (t !== `new`) {
      mr(`[trackThreadOGImageServing] ${[t, n].filter(Boolean).map(e => `[${e}] `).join(``)}${e}${r ? `: ${r}` : ``}`);
    }
  } catch (i) {
    hr(`[trackThreadOGImageServing] error:`, {
      result: e,
      slug: t,
      userAgent: n,
      imageURL: r,
      err: i
    });
  }
};
var fu = e => {
  let t = rt;
  let n = `[getThreadOGImageURL] [${e?.thread_url_slug}]`;
  try {
    let n = lu(e);
    if (e.thread_url_slug) {
      if (n) {
        return `https://www.perplexity.ai/api/og/page/${e.thread_url_slug}`;
      } else {
        return `https://www.perplexity.ai/api/og/thread/${e.thread_url_slug}`;
      }
    } else {
      return t;
    }
  } catch (e) {
    mr(`${n} error getting thread og image url: `, e);
  }
  return t;
};
var pu = e => {
  let t = rt;
  let n = `[getSpaceOGImageURL] [${e?.slug}]`;
  try {
    if (e?.slug) {
      return `https://www.perplexity.ai/api/og/space/${e?.slug}`;
    } else {
      return t;
    }
  } catch (e) {
    mr(`${n} error getting space og image url: `, e);
  }
  return t;
};
var X = ({
  title: e = Xl,
  description: t = su,
  imageURL: n = rt,
  video: r,
  canonicalURL: i,
  author: a,
  datePublished: o,
  index: s,
  userAgent: c,
  colorScheme: l,
  faviconHref: u = eu,
  gatedUserContent: d = false
}) => {
  try {
    let f = false;
    if (typeof window > `u`) {
      f = c ? y(c) : false;
    }
    if (f) {
      e = Xl;
    }
    let p = cu(o);
    i = d ? Zl : i ?? `./`;
    return {
      metadataBase: new URL(`https://www.perplexity.ai`),
      ...(d ? {
        gatedUserContent: true
      } : {}),
      title: e,
      description: t,
      author: a ?? undefined,
      colorScheme: l,
      icons: {
        icon: u
      },
      alternates: {
        canonical: i
      },
      openGraph: {
        url: i,
        images: [n],
        videos: r ? [r] : undefined,
        locale: `en_US`,
        type: r ? `video.other` : `website`,
        siteName: `Perplexity AI`
      },
      twitter: {
        card: t ? `summary_large_image` : `summary`,
        images: [n],
        site: `@perplexity_ai`,
        creator: a ? `@${a}` : undefined
      },
      other: {
        datePublished: p ?? ``
      },
      robots: {
        index: s
      }
    };
  } catch (e) {
    hr(`[generatePageMetadata] Error generating metadata:`, e);
    return {
      title: Xl,
      description: su,
      metadataBase: new URL(`https://www.perplexity.ai`),
      colorScheme: l,
      icons: {
        icon: u
      },
      robots: {
        index: false
      }
    };
  }
};
function Z({
  title: e,
  description: t,
  userAgent: n,
  faviconHref: r
}) {
  return X({
    index: true,
    title: e,
    description: t ?? `Everything AI can do, Perplexity Computer does for you. Computer works on any task: building websites, editing documents, analyzing data, and automating repetitive work.`,
    imageURL: ou,
    faviconHref: r,
    userAgent: n
  });
}
function mu({
  canonicalPathPrefix: e = `spaces`,
  collection: t,
  slug: n,
  userAgent: r
}) {
  if (!n || !t || t?.status === `failed`) {
    return X({
      index: false,
      userAgent: r
    });
  }
  let i = e === `projects` ? `Project` : `Space`;
  return X({
    index: false,
    title: t?.title ?? `Perplexity AI`,
    description: `A ${i} on Perplexity AI by ${t?.owner_user?.username} — ${t?.description}`,
    imageURL: pu(t),
    canonicalURL: `https://www.perplexity.ai/${e}/${n}`,
    author: t?.owner_user?.username,
    datePublished: t?.updated_datetime,
    userAgent: r
  });
}
function hu({
  articleSection: e,
  slug: t,
  userAgent: n,
  audience: r
}) {
  return uu(!t || !e ? {
    slug: t,
    userAgent: n,
    audience: r
  } : {
    firstEntity: e,
    slug: t,
    userAgent: n,
    audience: r
  });
}
function gu({
  userAgent: e
}) {
  return X({
    imageURL: `https://r2cdn.perplexity.ai/pplx-academic-og.png`,
    title: `Perplexity Academic`,
    description: `The free, AI-powered academic search engine for scholars, students, and educators. Get instant answers from research papers, peer-reviewed journal articles, theses, conference papers, technical reports, and more.`,
    index: true,
    userAgent: e
  });
}
function _u({
  userAgent: e
}) {
  return X({
    title: `Perplexity Patents`,
    index: true,
    description: `Explore patent information and innovation with Perplexity Patents`,
    userAgent: e
  });
}
function vu({
  userAgent: e
}) {
  return X({
    title: `Perplexify Me`,
    index: true,
    imageURL: `https://r2cdn.perplexity.ai/poster-lab-og-image.png`,
    description: `Generate a personalized Perplexity poster.`,
    userAgent: e
  });
}
function yu({
  userAgent: e
}) {
  return X({
    title: `Perplexity Discover`,
    index: true,
    imageURL: `https://r2cdn.perplexity.ai/pplx-discover-og.png`,
    description: `Stay informed on the biggest stories happening around the world across tech, finance, sports, entertainment and more with Perplexity Discover.`,
    userAgent: e
  });
}
function bu({
  $t: e,
  userAgent: t
}) {
  return X({
    title: e({
      defaultMessage: `Perplexity Finance`,
      id: `bec81d2be8`
    }),
    description: e({
      defaultMessage: `Get the latest stock price, historical data, earnings reports, analyst ratings, and forecasts from Perplexity Finance.`,
      id: `e9f6b41bd9`
    }),
    imageURL: `https://r2cdn.perplexity.ai/finance/images/og-finance-generic.jpg`,
    index: true,
    userAgent: t
  });
}
function xu({
  $t: e,
  userAgent: t,
  section: n,
  uuid: r,
  financeRouteData: i
}) {
  if (r && n === `predictions` && i?.predictionEventData) {
    return Tu({
      $t: e,
      userAgent: t,
      predictionEventData: i.predictionEventData
    });
  } else if (n === `politicians` && i?.politicianData) {
    return Cu({
      $t: e,
      userAgent: t,
      politicianData: i.politicianData
    });
  } else if (n === `news` && i?.newsDocumentData) {
    return wu({
      $t: e,
      userAgent: t,
      newsDocumentData: i.newsDocumentData
    });
  } else {
    return bu({
      $t: e,
      userAgent: t
    });
  }
}
function Su({
  userAgent: e,
  uuid: t,
  tickerSearchData: n
}) {
  let r = t ?? n?.symbol;
  let i = {
    title: `${r} Price: Quote, Forecast, Charts & News`,
    description: `Get the latest ${r} price, historical data, charts, analyst ratings, and forecasts from Perplexity Finance.`,
    imageURL: `https://r2cdn.perplexity.ai/finance/images/og-finance-generic.jpg`,
    index: true
  };
  let a = n ? ju(n) : {};
  return X({
    ...i,
    ...a,
    userAgent: e
  });
}
function Cu({
  $t: e,
  userAgent: t,
  politicianData: n
}) {
  if (n && n.name) {
    return X({
      title: `${n.name}'s Trading Activity • Perplexity Finance`,
      description: e({
        defaultMessage: `Track the trades and portfolios of members of the House and Senate on Perplexity Finance.`,
        id: `3692e43a95`
      }),
      imageURL: `https://r2cdn.perplexity.ai/finance/images/og-finance-generic.jpg`,
      index: true,
      userAgent: t
    });
  } else {
    return bu({
      $t: e,
      userAgent: t
    });
  }
}
function wu({
  $t: e,
  userAgent: t,
  newsDocumentData: n
}) {
  if (n && n.title) {
    return X({
      title: n.title,
      description: e({
        defaultMessage: `Stay updated on market news, company earnings, insider activity, and analyst price target changes with Perplexity Finance.`,
        id: `42198a94eb`
      }),
      imageURL: `https://r2cdn.perplexity.ai/finance/images/og-finance-generic.jpg`,
      index: true,
      userAgent: t
    });
  } else {
    return bu({
      $t: e,
      userAgent: t
    });
  }
}
function Tu({
  $t: e,
  userAgent: t,
  predictionEventData: n
}) {
  if (n && n.title) {
    return X({
      title: n.title,
      description: e({
        defaultMessage: `Track live prediction market odds, implied probabilities, and market moves with Perplexity Finance.`,
        id: `dbca126381`
      }),
      imageURL: `https://r2cdn.perplexity.ai/finance/images/og-finance-generic.jpg`,
      index: true,
      userAgent: t
    });
  } else {
    return bu({
      $t: e,
      userAgent: t
    });
  }
}
var Eu = e => ({
  title: `${e.name} Stock Price: Quote, Forecast, Splits & News (${e.symbol})`,
  description: `Get the latest ${e.name} stock price (${e.symbol}), historical data, earnings reports, analyst ratings, and forecasts from Perplexity Finance.`
});
var Du = e => ({
  title: `${e.name} Price: Quote, Market Cap, Forecast & News (${e.symbol})`,
  description: `Get the latest ${e.name} price ${e.symbol}, real-time quotes, market cap, historical data, charts, price predictions, and news from Perplexity Finance.`
});
var Ou = e => ({
  title: `${e.name} Exchange Rate: Live Price, Chart, Forecast & News`,
  description: `Get the latest ${e.name} exchange rate, live price, interactive chart, historical data, and expert forecast from Perplexity Finance.`
});
var ku = e => ({
  title: `${e.name} Price: Live Chart, Forecast & News (${e.symbol})`,
  description: `Get the latest ${e.name} price (${e.symbol}), live charts, market trends, expert forecasts, and breaking news from Perplexity Finance.`
});
var Au = e => ({
  title: `${e.name} Price: Quote, Forecast, Charts & News (${e.symbol})`,
  description: `Get the latest ${e.name} price ${e.symbol}, historical data, charts, analyst ratings, and forecasts from Perplexity Finance.`
});
var ju = e => e.exchange === `NASDAQ` || e.exchange === `NYSE` || e.exchange === `AMEX` ? Eu(e) : e.exchange === `CRYPTO` ? Du(e) : e.exchange === `FOREX` ? Ou(e) : e.exchange === `COMMODITY` ? ku(e) : Au(e);
function Mu({
  pathname: e,
  financeRouteData: t,
  userAgent: n,
  $t: r
}) {
  let i = Tc(e);
  if (i.type === `index`) {
    return xu({
      $t: r,
      userAgent: n,
      section: i.section,
      uuid: i.uuid,
      financeRouteData: t ?? {}
    });
  } else if (i.type === `asset` && i.uuid) {
    return Su({
      userAgent: n,
      uuid: i.uuid,
      tickerSearchData: t?.tickerSearchData ?? undefined
    });
  } else {
    return bu({
      $t: r,
      userAgent: n
    });
  }
}
function Nu({
  shortcut: e
}) {
  return X(e ? {
    index: false,
    title: se(`/${e.task_name}`, Ql),
    description: se(e.prompt, $l),
    imageURL: `https://www.perplexity.ai/api/og/shortcut/${e.task_name}`
  } : {
    index: false,
    title: `Perplexity Account`
  });
}
var Pu = `link[rel~="icon"]`;
var Fu = `defaultFaviconHref`;
function Iu(e) {
  e.dataset[Fu] ||= e.getAttribute(`href`) ?? ``;
  return e.dataset[Fu] || `/favicon.svg`;
}
function Lu(e) {
  let t = e.toLowerCase();
  return t.includes(`localhost`) || t.includes(`testing`) || t.includes(`staging`) || t.endsWith(`.preview.i.perplexity.ai`);
}
function Ru() {
  let e = Lu(window.location.hostname);
  document.querySelectorAll(Pu).forEach(t => {
    let n = Iu(t);
    let r = e ? eu : n;
    if (t.getAttribute(`href`) !== r) {
      t.setAttribute(`href`, r);
    }
  });
}
function zu(e) {
  let t = Array.from(document.head.querySelectorAll(Pu), e => ({
    link: e,
    nextSibling: e.nextSibling
  }));
  t.forEach(({
    link: e
  }) => e.remove());
  let n = document.createElement(`link`);
  n.rel = `icon`;
  n.href = e;
  document.head.append(n);
  return {
    link: n,
    staticLinks: t
  };
}
function Bu(e) {
  e.link.remove();
  [...e.staticLinks].reverse().forEach(({
    link: e,
    nextSibling: t
  }) => {
    document.head.insertBefore(e, t?.parentNode === document.head ? t : null);
  });
}
var Vu = O.memo(function (e) {
  let t = e.metadata?.title || `Perplexity`;
  let n = e.metadata?.icons?.icon ?? `/favicon.svg`;
  let r = (0, O.useRef)(null);
  (0, O.useEffect)(() => {
    document.title = t;
  }, [t]);
  (0, O.useEffect)(() => () => {
    document.title = `Perplexity`;
  }, []);
  (0, O.useEffect)(() => {
    if (n === `/favicon.svg`) {
      r.current &&= (Bu(r.current), null);
      Ru();
      return;
    }
    r.current ??= zu(n);
    r.current.link.setAttribute(`href`, n);
  }, [n]);
  (0, O.useEffect)(() => () => {
    r.current &&= (Bu(r.current), null);
    Ru();
  }, []);
  return null;
});
var Hu;
var Uu = new Set();
function Wu() {
  Uu.forEach(e => e());
}
function Gu(e) {
  Uu.add(e);
  return () => Uu.delete(e);
}
function Ku() {
  return Hu;
}
function qu(e, t) {
  let n = {
    id: Symbol(),
    metadata: t,
    pathname: e
  };
  Hu = n;
  Wu();
  return () => {
    if (Hu?.id === n.id) {
      Hu = undefined;
      Wu();
    }
  };
}
function Ju(e) {
  let t = (0, O.useSyncExternalStore)(Gu, Ku, () => undefined);
  if (t?.pathname === e) {
    return t.metadata;
  } else {
    return undefined;
  }
}
var Yu = async ({
  copyToken: e,
  reason: t,
  headers: n
}) => {
  let {
    data: r,
    error: i,
    response: a
  } = await Cc.GET(`/rest/tasks/shortcuts/paste/{copy_token}`, t, {
    params: {
      path: {
        copy_token: e
      }
    },
    headers: n,
    timeoutMs: Pc
  });
  if (i) {
    throw new v(`API_CLIENTS_ERROR`, {
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
};
var Xu = {
  getKey: ({
    copyToken: e
  }) => E.makeQueryKey(`/rest/tasks/shortcuts/paste/{copy_token}`, e),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Xu.getKey(t),
    queryFn: () => Yu({
      ...t,
      reason: e
    }),
    ...n
  })
};
var Zu = ({
  reason: e
}) => {
  let t = u();
  let n = typeof t?.get(`c`) == `string` ? t.get(`c`) : Array.isArray(t?.get(`c`)) ? t.get(`c`)?.[0] : undefined;
  let r = T(Xu.getOptions({
    reason: e
  }, {
    copyToken: n ?? ``
  }, {
    enabled: !!n
  }));
  return {
    query: r,
    shortcut: r.isLoading ? null : r.data?.shortcut ?? null,
    copyToken: n
  };
};
var Qu = x({
  "/computer/tasks": {
    defaultMessage: `Perplexity Computer Sessions`,
    id: `23f0822ad7`
  },
  "/computer/new": {
    defaultMessage: `Start a Session - Perplexity Computer`,
    id: `7bb7fe6cf1`
  },
  "/computer/skills": {
    defaultMessage: `Perplexity Computer Skills`,
    id: `ea496c946e`
  },
  "/computer/workflows": {
    defaultMessage: `Perplexity Computer Workflows`,
    id: `a153d4a504`
  },
  "/computer/memory": {
    defaultMessage: `Perplexity Computer Memory`,
    id: `1271005a24`
  },
  "/computer/connectors": {
    defaultMessage: `Perplexity Computer Connectors`,
    id: `77514092b6`
  },
  "/computer/credentials-vault": {
    defaultMessage: `Perplexity Computer Credential vault`,
    id: `af12728990`
  }
});
var $u = x({
  computerPageDescriptionMessage: {
    defaultMessage: `Everything AI can do, Perplexity Computer does for you. Computer works on any task: building websites, editing documents, analyzing data, and automating repetitive work.`,
    id: `9105dcc419`
  },
  computerTaskDescriptionMessage: {
    defaultMessage: `Built with Perplexity Computer. Computer works on any task: building websites, editing documents, analyzing data, and automating repetitive work.`,
    id: `36425342fe`
  }
});
var ed = $u.computerPageDescriptionMessage;
var td = $u.computerTaskDescriptionMessage;
function Q(e, t) {
  return t(Qu[e]);
}
function nd(e) {
  return Q(`/computer/skills`, e);
}
function $(e) {
  return e(ed);
}
function rd(e) {
  return e(td);
}
function id(e, t) {
  let n = nd(t);
  let r = e?.trim();
  if (r) {
    return `${r} - ${n}`;
  } else {
    return n;
  }
}
var ad = {
  "/teammates": x({
    title: {
      defaultMessage: `Perplexity teammates`,
      id: `deec391b49`
    },
    description: {
      defaultMessage: `Teammates are workplace agents that work for you. Give them recurring work like sales, finance, and operations. Teammates embed in your company and need less direction.`,
      id: `bdcbfc4d01`
    }
  }),
  "/automations": x({
    title: {
      defaultMessage: `Perplexity Automations`,
      id: `07029028e3`
    },
    description: {
      defaultMessage: `Recurring tasks that run on your schedule`,
      id: `1a73f94799`
    }
  }),
  "/artifacts": x({
    title: {
      defaultMessage: `Perplexity Artifacts`,
      id: `a4189654d6`
    },
    description: {
      defaultMessage: `Documents, apps, images, and more from your sessions`,
      id: `dc1949f590`
    }
  }),
  "/explore": x({
    title: {
      defaultMessage: `Explore · Perplexity`,
      id: `bd5d0bac7d`
    },
    description: {
      defaultMessage: `Discover curated teammates for your work`,
      id: `c96ab5b6f1`
    }
  }),
  "/plugins": x({
    title: {
      defaultMessage: `Perplexity Plugins`,
      id: `05da186ab7`
    },
    description: {
      defaultMessage: `Extend what Perplexity can do with plugins, skills, and connectors`,
      id: `7183df12ce`
    }
  })
};
function od(e, t) {
  let n = ad[e];
  return {
    title: t(n.title),
    description: t(n.description)
  };
}
var sd = {
  getKey: ({
    eventId: e
  }) => Nc.getKey({
    eventId: e ?? ``,
    historyPeriod: `max`,
    withCommentary: false
  }),
  getOptions: ({
    reason: e
  }, {
    eventId: t
  }, n) => ({
    queryKey: sd.getKey({
      eventId: t
    }),
    queryFn: () => Mc(e, {
      eventId: t,
      historyPeriod: `max`
    }),
    ...n
  })
};
var cd = e => {
  let t = e.type === `asset` ? e.uuid : undefined;
  let {
    data: n
  } = T(il.getOptions({
    reason: `automations/quote`
  }, {
    symbol: t
  }, {
    enabled: !!t
  }));
  let r = e.type === `index` ? e.uuid : undefined;
  let i = e.type === `index` && e.section === `predictions` ? r : undefined;
  let a = e.type === `index` && e.section === `news` ? r : undefined;
  let o = e.type === `index` && e.section === `politicians` ? r : undefined;
  let {
    data: s
  } = T(sd.getOptions({
    reason: gc
  }, {
    eventId: i
  }, {
    enabled: !!i
  }));
  let {
    data: c
  } = T(jc.getOptions({
    reason: gc
  }, {
    documentId: a
  }, {
    enabled: !!a
  }));
  let {
    data: l
  } = T(kc.getOptions({
    reason: gc
  }, {}, {
    enabled: !!o
  }));
  return {
    tickerSearchData: n,
    predictionEventData: s,
    newsDocumentData: c,
    politicianData: l?.find(e => e.politician_id === o) ?? null
  };
};
var ld = `Perplexity Computer`;
function ud(...e) {
  return e.map(e => e?.trim()).find(Boolean) ?? null;
}
function dd(e) {
  if (e) {
    return ud(e.app?.name, e.chart?.name, e.code_file?.name, e.code_file?.filename, e.pdf_file?.name, e.docx_file?.name, e.doc_file?.name, e.xlsx_file?.name, e.slide_file?.name, e.audio_file?.name, e.audio_file?.filename, e.model_3d?.name, e.model_3d?.filename, e.research_report?.name, e.quiz?.title, e.flashcards?.title, B(e)) ?? ld;
  } else {
    return ld;
  }
}
function fd({
  slug: e,
  view: t,
  enabled: n
}) {
  let r = n && !!e;
  let i = r ? t : undefined;
  let {
    data: a
  } = T(el.getOptions({
    reason: `computer-asset-data`
  }, {
    slugOrId: r ? e : undefined,
    view: i
  }, {
    enabled: r,
    retry: false,
    staleTime: 1800000
  }));
  return dd(a?.asset_data);
}
function pd({
  slug: e,
  skillId: t,
  enabled: n
}) {
  let {
    $t: r
  } = S();
  let i = e ? Vc(e, t) : null;
  let a = n && !!i;
  let {
    data: o
  } = T({
    queryKey: Gl.getKey({
      skillId: a ? i : `disabled`,
      viewScope: `individual`
    }),
    queryFn: () => Wl(i, `computer-skill-document-title`),
    enabled: a,
    retry: false,
    staleTime: 1800000
  });
  return id(o?.skill?.name, r);
}
function md(e) {
  let {
    firstResult: t
  } = Qr();
  let n = !!e && [t?.context_uuid, t?.backend_uuid, t?.frontend_uuid, t?.thread_url_slug].includes(e);
  let r = Hl(n ? t?.context_uuid : undefined);
  return n && (r?.title || t?.thread_title) || `Perplexity Computer`;
}
var hd = e => {
  let t = `home-metadata`;
  let {
    $t: n
  } = S();
  let {
    device: {
      userAgent: r
    }
  } = b();
  let i = _();
  let a = u();
  let {
    route: o,
    params: s
  } = l(e, i ?? ``) ?? {};
  let c = o;
  let d = fd({
    slug: s?.slug,
    view: a?.get(`view`),
    enabled: c === `/computer/a/:slug`
  });
  let f = pd({
    slug: s?.slug,
    skillId: a?.get(`skillId`),
    enabled: c === `/computer/skills/:slug`
  });
  let {
    firstResult: p
  } = Qr();
  let m = qi();
  let h = md(c === `/computer/t/:slug` ? s?.slug : m === `computer` ? p?.context_uuid : undefined);
  let v = c === `/spaces/:slug/:threadSlug` || c === `/projects/:slug/:threadSlug` || c === `/spaces/:slug` || c === `/projects/:slug`;
  let y = c === `/projects/:projectUuid/channel` || c === `/projects/:projectUuid/sessions` || c === `/projects/:projectUuid/artifacts` ? s?.projectUuid : undefined;
  let x = v ? s?.slug : y;
  let {
    collection: C
  } = tl({
    collectionSlug: x,
    reason: t,
    enabled: !!x
  });
  let {
    article: ee
  } = To();
  let te = cd(Tc(i));
  let {
    query: {
      data: w
    }
  } = Zu({
    reason: t
  });
  if (!i || !c || !s) {
    return X({
      index: true,
      userAgent: r
    });
  }
  switch (c) {
    case `/spaces/:slug/:threadSlug`:
    case `/projects/:slug/:threadSlug`:
    case `/spaces/:slug`:
    case `/projects/:slug`:
      return mu({
        canonicalPathPrefix: `projects`,
        slug: s.slug,
        userAgent: r,
        collection: C
      });
    case `/page/:slug`:
      return hu({
        slug: s.slug,
        userAgent: r,
        articleSection: ee?.[0],
        audience: `in-app`
      });
    case `/academic`:
      return gu({
        userAgent: r
      });
    case `/discover`:
    case `/discover/:topic`:
      return yu({
        userAgent: r
      });
    case `/patents`:
      return _u({
        userAgent: r
      });
    case `/perplexify_me`:
      return vu({
        userAgent: r
      });
    case le:
      return Mu({
        userAgent: r,
        pathname: i,
        financeRouteData: te,
        $t: n
      });
    case `/cfo/:tab?`:
      return X({
        index: true,
        title: `Personal CFO`,
        userAgent: r
      });
    case `/discover/:topic/:slug`:
      return hu({
        slug: s.slug,
        userAgent: r,
        articleSection: ee?.[0],
        audience: `in-app`
      });
    case `/b/home`:
      return X({
        title: `New Tab`,
        index: true,
        userAgent: r
      });
    case `/chrome/new-tab`:
      return X({
        title: `New Tab`,
        index: false,
        userAgent: r
      });
    case `/account`:
    case `/account/details`:
    case `/account/org/details`:
    case `/account/org/identity`:
    case `/account/org/devices`:
    case `/account/org/data-privacy`:
    case `/account/org/encryption`:
    case `/account/org/permissions`:
    case `/account/org/roles-permissions`:
    case `/account/org/roles-permissions/:roleId`:
    case `/account/org/roles-permissions/groups/:groupId`:
    case `/account/org/apps`:
    case `/account/org/connectors`:
    case `/account/org/credentials-vault`:
    case `/account/org/skills`:
    case `/account/org/plugins`:
    case `/account/org/plugins/skills/:skillId`:
    case `/account/org/plugins/:pluginId`:
    case `/account/org/enterprise-apis`:
    case `/account/org/analytics`:
    case `/account/org/computer`:
    case `/account/org/models`:
    case `/account/org/comet`:
    case `/account/org/comet-telemetry`:
    case `/account/org/updates`:
    case `/account/org/credits-usage`:
    case `/account/org/billing`:
    case `/account/org/credits-usage/cost-centers/:budgetRef`:
    case `/account/org/credits-usage/budgets/:budgetRef`:
    case `/account/org/credits-usage/:creditLimitId`:
    case `/account/org`:
    case `/account/api/group`:
    case `/account/api/members`:
    case `/account/api/billing`:
    case `/account/api/keys`:
    case `/account/api/playground/search`:
    case `/account/api/limits`:
    case `/account/api/files`:
    case `/account/api/files/:repositoryUuid`:
    case `/account/api`:
    case `/account/pro-perks`:
    case `/account/pro-perks/:name`:
    case `/account/tasks/:taskId`:
    case `/account/tasks`:
    case `/account/org/members`:
    case `/account/preferences`:
    case `/account/personalize/memories`:
    case `/account/personalize`:
    case `/account/memory`:
    case `/account/computer`:
    case `/account/browser`:
    case `/account/integrations`:
    case `/account/devices`:
    case `/account/site-instructions`:
    case `/account/notifications`:
    case `/account/analytics`:
    case `/account/usage`:
    case `/account/credits`:
    case `/account/connectors`:
    case `/account/credentials-vault`:
    case `/account/themes`:
    case `/account/themes/:themeId`:
      return X({
        title: `Perplexity Account`,
        index: true,
        userAgent: r
      });
    case `/account/shortcuts`:
      return Nu({
        shortcut: w?.shortcut ?? undefined
      });
    case ue:
    case `/computer/t/:slug`:
    case `/session/:slug`:
    case `/computer/tasks/:slug`:
      if (s.slug === `onboarding-neo`) {
        return X({
          index: false,
          userAgent: r
        });
      } else if (c !== `/computer/t/:slug` && m !== `computer`) {
        return uu({
          slug: s.slug ?? s.uuid,
          userAgent: r,
          firstEntity: m === `search` ? p : undefined,
          audience: `in-app`
        });
      } else {
        return X({
          index: false,
          title: h,
          description: rd(n),
          imageURL: `https://www.perplexity.ai/api/og/computer/${s.slug ?? s.uuid}`,
          faviconHref: Y,
          userAgent: r
        });
      }
    case `/computer/tasks`:
      return Z({
        title: Q(c, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/automations`:
    case `/computer/automations`:
    case `/computer/automations/:automationId`:
    case `/computer/automations/:automationId/runs/:runId`:
      return X({
        index: true,
        ...od(`/automations`, n),
        userAgent: r
      });
    case `/computer/gallery/:slug`:
    case `/computer/gallery`:
    case `/computer/live/:slug?`:
      {
        let e = p?.thread_title || `Perplexity Computer`;
        if (s.slug) {
          return X({
            index: true,
            title: e,
            description: rd(n),
            imageURL: `https://www.perplexity.ai/api/og/computer/${s.slug}`,
            faviconHref: Y,
            userAgent: r
          });
        } else {
          return X({
            index: true,
            title: e,
            description: rd(n),
            imageURL: ou,
            faviconHref: Y,
            userAgent: r
          });
        }
      }
    case `/computer/new`:
      return Z({
        title: Q(`/computer/new`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/artifacts`:
    case `/computer/artifacts`:
      return X({
        index: true,
        ...od(`/artifacts`, n),
        userAgent: r
      });
    case `/computer/skills/:slug`:
      return Z({
        title: f,
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/skills`:
      return Z({
        title: Q(`/computer/skills`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/plugins/categories/:categoryKey`:
    case `/plugins/skills/:skillId`:
    case `/plugins/connectors/:connectorId`:
    case `/plugins/:pluginId`:
    case `/plugins`:
      return X({
        index: true,
        ...od(`/plugins`, n),
        userAgent: r
      });
    case `/computer/workflows`:
      return Z({
        title: Q(`/computer/workflows`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/memory`:
      return Z({
        title: Q(`/computer/memory`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/connectors`:
      return Z({
        title: Q(`/computer/connectors`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/credentials-vault`:
      return Z({
        title: Q(`/computer/credentials-vault`, n),
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/landing/:slug`:
    case `/computer/landing`:
    case `/computer`:
      return Z({
        title: nu,
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/a/:slug`:
      return Z({
        title: d,
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/library`:
      return X({
        index: true,
        title: ru,
        userAgent: r
      });
    case `/`:
    case `/__blank__`:
    case `/__internal__/wizard`:
    case `/__internal__/workflow/teammate`:
    case `/__internal__/workflow/agents`:
    case `/__internal__/workflow/assets`:
    case `/__internal__/workflow/widgets`:
    case `/__internal__/workflow/icons`:
    case `/__internal__/workflow`:
    case `/b/zen`:
    case `/spaces`:
      return X({
        index: true,
        title: iu,
        userAgent: r
      });
    case `/projects`:
      return X({
        index: true,
        title: au,
        userAgent: r
      });
    case `/composer-sdk`:
    case `/health`:
    case `/account/health`:
    case undefined:
      return X({
        index: true,
        userAgent: r
      });
    case `/teammate/new`:
    case `/teammate/:uuid`:
    case `/teammates`:
    case `/teammates/t/:templateId`:
    case `/explore/teammates/:slug`:
    case `/explore/security`:
      return X({
        index: false,
        ...od(`/teammates`, n),
        imageURL: N(`teammates/og-v1.jpg`),
        video: {
          url: N(`teammates/launch-en-us-v1.mp4`),
          type: `video/mp4`,
          width: 1280,
          height: 720
        },
        canonicalURL: new URL(i, `https://www.perplexity.ai`).toString(),
        userAgent: r
      });
    case `/explore`:
      return X({
        index: false,
        ...od(`/explore`, n),
        imageURL: N(`teammates/og-v1.jpg`),
        canonicalURL: new URL(i, `https://www.perplexity.ai`).toString(),
        userAgent: r
      });
    case `/projects/:projectUuid/channel`:
    case `/projects/:projectUuid/sessions`:
    case `/projects/:projectUuid/artifacts`:
      return X({
        index: false,
        title: C?.title,
        faviconHref: tu,
        userAgent: r
      });
    case `/defend`:
    case `/defend/sources/:source_id`:
    case `/b/cloud-picker`:
    case `/multi/:projectUuid/:tab`:
    case `/multi/:projectUuid`:
    case `/multi`:
    case `/onboarding-neo`:
    case `/guided-flows/:flowId`:
      return X({
        index: false,
        userAgent: r
      });
    default:
      g(c);
  }
};
var gd = t({
  Title: () => _d
});
var _d = O.memo(function () {
  let e = hd(Ke);
  let t = Ju(_() ?? ``);
  return <Vu metadata={t ?? e} />;
});
export { ec as $, Ue as $a, $e as $i, oa as $n, Nr as $r, Ao as $t, zc as A, Xt as Aa, tr as Ai, va as An, ri as Ar, ns as At, _c as B, En as Ba, Wt as Bi, ta as Bn, Xr as Br, Zo as Bt, Xc as C, At as Ca, It as Ci, Ha as Cn, _e as Co, ui as Cr, ys as Ct, Ic as D, wt as Da, ht as Di, Da as Dn, ue as Do, oi as Dr, hs as Dt, Hc as E, Ct as Ea, gt as Ei, Na as En, le as Eo, di as Er, bs as Et, jc as F, Sn as Fa, mt as Fi, ma as Fn, ei as Fr, os as Ft, gc as G, ot as Ga, _n as Gi, ca as Gn, Hr as Gr, Ko as Gt, yc as H, On as Ha, Bt as Hi, ra as Hn, Wr as Hr, Xo as Ht, kc as I, Nt as Ia, Mt as Ii, Zi as In, $r as Ir, ls as It, pc as J, qn as Ja, yt as Ji, $i as Jn, Fr as Jr, Uo as Jt, U as K, Zt as Ka, an as Ki, ea as Kn, Gr as Kr, Ho as Kt, Tc as L, _t as La, un as Li, sa as Ln, ti as Lr, es as Lt, Lc as M, ln as Ma, Ft as Mi, ga as Mn, ai as Mr, is as Mt, Pc as N, cn as Na, Un as Ni, ya as Nn, ii as Nr, ds as Nt, Bc as O, Cn as Oa, $t as Oi, Oa as On, de as Oo, si as Or, cs as Ot, Nc as P, wn as Pa, Rt as Pi, ia as Pn, Qr as Pr, ss as Pt, nc as Q, He as Qa, et as Qi, Xi as Qn, Er as Qr, Do as Qt, Ec as R, at as Ra, dn as Ri, aa as Rn, Yr as Rr, ts as Rt, Yc as S, jt as Sa, yn as Si, Ia as Sn, me as So, li as Sr, Ds as St, Uc as T, St as Ta, ct as Ti, Fa as Tn, ge as To, pi as Tr, vs as Tt, xc as U, Tn as Ua, Ut as Ui, pa as Un, Kr as Ur, Wo as Ut, Sc as V, An as Va, Gt as Vi, da as Vn, I as Vr, Yo as Vt, vc as W, Dn as Wa, gn as Wi, Qi as Wn, qr as Wr, Go as Wt, hc as X, Je as Xa, Xe as Xi, na as Xn, Cr as Xr, jo as Xt, fc as Y, Ye as Ya, vt as Yi, la as Yn, Pr as Yr, Bo as Yt, mc as Z, N as Za, Ze as Zi, fa as Zn, Tr as Zr, Mo as Zt, tl as _, Ot as _a, jn as _i, Wa as _n, Fe as _o, Ei as _r, Os as _t, iu as a, xn as aa, ur as ai, So as an, Ve as ao, Bi as ar, Js as at, $c as b, Et as ba, nt as bi, Za as bn, De as bo, vi as br, js as bt, Hl as c, qt as ca, rr as ci, La as cn, Le as co, Vi as cr, Vs as ct, kl as d, $n as da, fn as di, Ua as dn, Me as do, Fi as dr, Ws as dt, tt as ea, xr as ei, ko as en, We as eo, Ki as er, B as et, Ml as f, Kn as fa, pn as fi, ja as fn, je as fo, Li as fr, Ns as ft, il as g, kt as ga, Wn as gi, qa as gn, Oe as go, ki as gr, Fs as gt, al as h, Qt as ha, hn as hi, R as hn, ke as ho, ji as hr, Is as ht, au as i, bn as ia, dr as ii, To as in, M as io, Ui as ir, Ks as it, Vc as j, sn as ja, Pt as ji, _a as jn, ni as jr, rs as jt, Rc as k, Yt as ka, en as ki, ba as kn, fe as ko, L as kr, z as kt, Il as l, Jt as la, pt as li, Ya as ln, Ie as lo, Hi as lr, ac as lt, Al as m, zt as ma, mn as mi, za as mn, Ne as mo, Pi as mr, Ls as mt, qu as n, Kt as na, gr as ni, wo as nn, Ke as no, qi as nr, ic as nt, Ul as o, nn as oa, P as oi, bo as on, Be as oo, zi as or, V as ot, Nl as p, Gn as pa, Hn as pi, Aa as pn, Pe as po, Ii as pr, Ps as pt, dc as q, Jn as qa, on as qi, ua as qn, Ir as qr, Vo as qt, Vu as r, kn as ra, pr as ri, Co as rn, qe as ro, Ji as rr, $s as rt, Gl as s, rn as sa, ar as si, $a as sn, Re as so, Ri as sr, qs as st, gd as t, Qe as ta, Sr as ti, Eo as tn, Ge as to, Yi as tr, Xs as tt, Fl as u, er as ua, st as ui, Ba as un, A as uo, Ti as ur, oc as ut, Zc as v, bt as va, lt as vi, ka as vn, Ae as vo, Oi as vr, ks as vt, Wc as w, xt as wa, Lt as wi, Qa as wn, pe as wo, mi as wr, Es as wt, Jc as x, Tt as xa, vn as xi, Ja as xn, k as xo, ci as xr, As as xt, el as y, Dt as ya, tn as yi, Ra as yn, Ee as yo, Ci as yr, Ms as yt, Cc as z, it as za, Vt as zi, ha as zn, Zr as zr, Qo as zt };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/spa-metadata__v2-DLEUFC4o.js.map