import { o as e, r as t } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { A as n, X as r, Z as i } from "./vendors__v2-Dbxk2xdh.js";
import { Ar as a, Mr as o, On as s, Ti as c, cr as l, hn as u, kt as d, lr as f, mr as p, pa as m, pr as h, ra as g, sr as _, ua as v } from "./platform-core__v2-Ch2mF6Ku.js";
import { _ as y, k as b } from "./platform-components__v2-BQLQAdih.js";
import { $ as x, Z as S } from "./i18n__v2-BwL4A5jb.js";
import { i as C } from "./pplx-icons__v2-BXKW9GaC.js";
import { E as ee, M as w, N as T, c as E, o as te, s as D } from "./react-query__v2-Bq5rXfmq.js";
import { C as ne, b as re, k as ie, y as ae } from "./pplx-stream__v2-BkotDJ-J.js";
import { Y as oe } from "./lexical__v2-wsOK3NPf.js";
var se = i();
var O = `^/(finance|app/finance)/?([^/]+)?(?:/([^/]+))?(?:/([^/]+))?/?$`;
var ce = `^/finance/?([^/]+)?(?:/([^/]+))?(?:/([^/]+))?/?$`;
var le = `^\\/search(?:\\/(?<new>new))?(?:\\/(?<uuid>.+))?$`;
var ue = /^\/(?:search(?:\/(?<new>new))?|computer\/tasks|session)\/(?<uuid>(?<slug>(?!(?:new|onboarding-neo)\/?$)[^/]+))\/?$/;
function de(e) {
  let t = ue.exec(e)?.groups;
  if (t?.new) {
    return undefined;
  } else {
    return t?.slug;
  }
}
var k = e(r(), 1);
var fe = {
  tiny: `tiny`,
  small: `small`,
  regular: `regular`,
  large: `large`,
  xl: `xl`,
  none: `none`
};
var pe;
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
})(pe ||= {});
var me = new Set(Object.values(pe));
function he(e) {
  if (e && me.has(e)) {
    return e;
  }
}
var A;
(function (e) {
  e[e.OWNER_ONLY = 0] = `OWNER_ONLY`;
  e[e.PRIVATE_READ = 1] = `PRIVATE_READ`;
  e[e.PUBLIC_READ = 2] = `PUBLIC_READ`;
  e[e.PUBLIC_PUBLISHED = 3] = `PUBLIC_PUBLISHED`;
  e[e.ORG_READ = 4] = `ORG_READ`;
  e[e.COLLECTION_READ = 5] = `COLLECTION_READ`;
  e[e.SPECIFIC_PEOPLE_READ = 6] = `SPECIFIC_PEOPLE_READ`;
  e[e.ORG_WRITE = 7] = `ORG_WRITE`;
})(A ||= {});
var ge;
(function (e) {
  e.SEARCH_V2_NAVIGATE = `search_v2_navigate`;
  e.SEARCH_V3_NAVIGATE = `search_v3_navigate`;
  e.WEB_RESULTS = `web_results`;
  e.COMET = `comet`;
})(ge ||= {});
var j;
(function (e) {
  e[e.NONE = 0] = `NONE`;
  e[e.READER = 1] = `READER`;
  e[e.WRITER = 2] = `WRITER`;
  e[e.EDITOR = 5] = `EDITOR`;
  e[e.OWNER = 4] = `OWNER`;
  e[e.OWNER_DEFAULT_BOOKMARKS = 6] = `OWNER_DEFAULT_BOOKMARKS`;
  e[e.INVITED_READER = 11] = `INVITED_READER`;
  e[e.INVITED_WRITER = 12] = `INVITED_WRITER`;
})(j ||= {});
function _e() {
  return [j.INVITED_READER, j.INVITED_WRITER];
}
var M;
(function (e) {
  e.VIEW = `view`;
  e.EDIT = `edit`;
  e.OWN = `own`;
})(M ||= {});
var ve = [];
var ye = [M.VIEW];
var be = [M.VIEW, M.EDIT];
var xe = [M.VIEW, M.EDIT, M.OWN];
var Se = {
  [j.NONE]: ve,
  [j.READER]: ye,
  [j.WRITER]: be,
  [j.EDITOR]: be,
  [j.OWNER]: xe,
  [j.OWNER_DEFAULT_BOOKMARKS]: xe,
  [j.INVITED_READER]: ye,
  [j.INVITED_WRITER]: ye
};
function Ce(e) {
  return Se[e] ?? ve;
}
function we(e, t) {
  return Ce(e).includes(t);
}
function Te(e) {
  return we(e, M.OWN);
}
function Ee(e) {
  return e === j.OWNER_DEFAULT_BOOKMARKS;
}
function De(e) {
  return we(e, M.EDIT);
}
function Oe(e) {
  return we(e, M.VIEW);
}
function ke(e) {
  return _e().includes(e);
}
var Ae;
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
})(Ae ||= {});
var je = `ENTRY_EXPIRED`;
var Me = `VIEW_THREAD_NOT_ALLOWED`;
var Ne = `SPACE_ACCESS_DENIED_FORMER_ORG_OWNER`;
var Pe = e => e === `VIEW_COLLECTION_NOT_ALLOWED` || e === `SPACE_ACCESS_DENIED_FORMER_ORG_OWNER`;
var Fe = e => e === `pplx_asi` || e === `pplx_local` || e?.startsWith(`pplx_asi_`) === true;
function Ie(e) {
  let t = {};
  for (let n of Object.keys(e)) {
    t[n] = Re(n);
  }
  return t;
}
function Le(e, t) {
  return t;
}
function Re(e) {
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
function ze(e, t) {
  return t;
}
function Be(e) {
  return Object.keys(e);
}
var Ve = [`/computer/skills/:slug`, `/computer/skills`, `/computer/workflows`, `/computer/memory`, `/computer/connectors`, `/computer/credentials-vault`];
var He = `^\\/computer\\/(?:skills\\/[^/]+|skills|workflows|memory|connectors|credentials-vault)\\/?$`;
var Ue = [`/plugins/categories/:categoryKey`, `/plugins/skills/:skillId`, `/plugins/connectors/:connectorId`, `/plugins/:pluginId`, `/plugins`];
var We = `^\\/plugins(?:\\/categories\\/[^/]+|\\/skills\\/[^/]+|\\/connectors\\/[^/]+|\\/[^/]+)?\\/?$`;
var N = Ie({
  [le]: true,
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
  "/spaces": true,
  "/projects": true,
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
  [ce]: true,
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
var Ge = Be(N);
var Ke = {
  index: N[`/plugins`],
  plugin: N[`/plugins/:pluginId`],
  skill: N[`/plugins/skills/:skillId`],
  connector: N[`/plugins/connectors/:connectorId`],
  category: N[`/plugins/categories/:categoryKey`]
};
var qe = `https://frontend-cdn.perplexity.ai/_agi_assets`;
var Je = `https://frontend-cdn.perplexity.ai/_min-version-refresh/min-version-refresh.json`;
function P(e) {
  return `${qe}/${e}`;
}
var Ye = {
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
var Xe = 40000;
var Ze = 2000;
var Qe = 8000;
var $e = 1000;
var et = 1500;
var tt = 1048576;
var nt = P(`og/perplexity-default-v1.jpg`);
var rt = `2.18`;
var it = `default`;
var at = `windowsapp`;
var ot = `android`;
var st = `autodetect`;
var ct = [`audio/midi`, `audio/x-midi`, `application/zip`, `application/x-tar`, `application/x-bzip`, `application/vnd.rar`];
var lt = `.bash,.bat,.c,.coffee,.conf,.config,.cpp,.cs,.css,.csv,.cxx,.dart,.diff,.doc,.docx,.fish,.go,.h,.hpp,.htm,.html,.in,.ini,.ipynb,.java,.js,.json,.jsx,.ksh,.kt,.kts,.latex,.less,.log,.lua,.m,.markdown,.md,.pdf,.php,.pl,.pm,.pptx,.py,.r,.R,.rb,.rmd,.rs,.scala,.sh,.sql,.swift,.t,.tex,.text,.toml,.ts,.tsx,.txt,.xlsx,.xml,.yaml,.yml,.zsh`.split(`,`);
var ut = [`.jpeg`, `.jpg`, `.jpe`, `.jp2`, `.png`, `.gif`, `.bmp`, `.tiff`, `.tif`, `.svg`, `.webp`, `.ico`, `.avif`, `.heic`, `.heif`];
var dt = [`.mp3`, `.wav`, `.ogg`, `.flac`, `.mp4`, `.mpeg`, `.mov`, `.mpg`, `.webm`];
var ft = [...lt, ...ut, ...dt];
ft.join(`,`);
var pt = `1f4c1`;
var mt = A.PRIVATE_READ;
var ht = A.PRIVATE_READ;
var gt = `utm_source`;
var _t = `login-source`;
var vt = `login-new`;
var yt = `qfill`;
var bt = `qskills`;
var xt = `qsources`;
var St = `qsources_refresh`;
var Ct = `qsource_suggestions`;
var wt = `qmode`;
var Tt = `qmodel`;
var Et = `model_id`;
var Dt = `qattach`;
var Ot = `qattach_name`;
var kt = `qremix`;
var At = `qrquuid`;
var jt = `fromComputerUpsell`;
var Mt = `pplx.tracked_singular_user_subscribed_paying`;
var Nt = `/static/images/data-connectors/factset/factset-avatar.svg`;
var Pt = `FactSet`;
var Ft = `/static/images/data-connectors/crunchbase/crunchbase-avatar.svg`;
var It = `Crunchbase`;
var Lt = `/static/images/data-connectors/finance-portfolio/finance-portfolio-avatar.svg`;
var Rt = `Plaid`;
var zt = `/static/images/data-connectors/google/google-drive-avatar.svg`;
var Bt = `/static/images/data-connectors/google/gmail-avatar.svg`;
var Vt = `Gmail`;
var Ht = `Google Drive`;
var Ut = `/static/images/data-connectors/google/gcal-gmail-avatar.svg`;
var Wt = `Gmail with Calendar`;
var Gt = `Microsoft`;
var Kt = `/static/images/data-connectors/microsoft/onedrive-avatar.svg`;
var qt = `OneDrive`;
var Jt = `/static/images/data-connectors/microsoft/sharepoint-avatar.svg`;
var Yt = `SharePoint`;
var Xt = `/static/images/data-connectors/microsoft/word-avatar.svg`;
var Zt = `/static/images/data-connectors/microsoft/powerpoint-avatar.svg`;
var Qt = `/static/images/data-connectors/dropbox/dropbox-avatar.svg`;
var $t = `Dropbox`;
var en = `/static/images/data-connectors/box/box-avatar.svg`;
var tn = `/static/images/data-connectors/notion/notion-avatar.svg`;
var nn = `Notion`;
var rn = `/static/images/data-connectors/linear/linear-avatar.svg`;
var an = `Linear`;
var on = `/static/images/data-connectors/slack/slack-avatar.svg`;
var sn = `Slack (deprecated)`;
var cn = `Slack`;
var ln = `/static/images/data-connectors/github/github-avatar.svg`;
var un = `GitHub`;
var dn = `/static/images/data-connectors/asana/asana-avatar.svg`;
var fn = `Asana`;
var pn = `/static/images/data-connectors/atlassian/atlassian-avatar.svg`;
var mn = `Atlassian`;
var hn = `/static/images/data-connectors/jira/jira-avatar.svg`;
var gn = `Jira`;
var _n = `/static/images/data-connectors/confluence/confluence-avatar.svg`;
var vn = `Confluence`;
var yn = `/static/images/data-connectors/microsoft/teams-avatar.svg`;
var bn = `Microsoft Teams`;
var xn = `submit-query`;
var Sn = `search-model-change`;
var Cn = `source-selection-change`;
var wn = `windows-app`;
var Tn = wn;
var En = `If4YwAeizGHdB3eOhX2JxYcjeCgy0N9c`;
`${wn}`;
var Dn = `https://get.microsoft.com/installer/download/9P9XG917PWCJ`;
var On = `ms-windows-store://pdp/?productid=9P9XG917PWCJ`;
var kn = {
  silenceThreshold: 30,
  silenceDuration: 5000
};
var An = `answer_modes.media_items.inline_entity_cards.place_widgets.finance_widgets.news_widgets.search_result_widgets.phone_call_widgets.inline_images.inline_assets.placeholder_cards.diff_blocks.entity_group_v2.refinement_filters.canvas_mode.maps_preview.answer_tabs.preserve_latex.in_context_suggestions.pending_followups.inline_claims.unified_assets.workflow_steps.workflow_widgets.navigation_results.background_agents`.split(`.`);
var jn = `asset_diff_assets`;
var Mn = `ask_user_question_empty_options`;
var Nn = `ask_user_question_delta`;
var Pn = `write_delta`;
var Fn = `bash_delta`;
var In = `run_subagent_delta`;
var Ln = `confirm_action_delta`;
var Rn = `accessory_blocks`;
var zn = `connector_forms`;
var Bn = [...An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn];
var Vn = [`google_drive`, `onedrive`, `sharepoint`, `dropbox`, `box`];
var Hn = [`google_drive`, `onedrive`, `sharepoint`, `dropbox`, `box`];
var Un = `Outlook`;
var Wn = `/static/images/data-connectors/microsoft/outlook-avatar.svg`;
var Gn = `Zoom`;
var Kn = `/static/images/data-connectors/zoom/zoom-avatar.svg`;
var qn = `Medical Records`;
var Jn = P(`source-icons/medical-records.webp`);
var Yn = `Function Health`;
var Xn = P(`source-icons/function_health.webp`);
var Zn = `org-upgrade-in-progress`;
var Qn = `org-onboarding-success-redirect`;
var $n = `enterprise-onboarding-pending`;
var er = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function F(e) {
  return er.test(e);
}
function tr(e) {
  let t = e.replace(/-/g, ``);
  let n = Uint8Array.from(t.match(/.{2}/g), e => parseInt(e, 16));
  return btoa(String.fromCharCode(...n)).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``).replace(/-/g, `.`);
}
function nr(e) {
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
function rr(e) {
  if (F(e)) {
    return e.toLowerCase();
  } else {
    return nr(e.slice(e.lastIndexOf(`-`) + 1));
  }
}
var ir = [`/app`, `/computer-app`, `/embedded-sidecar`, `/extension-panel`, `/inline-assistant`, `/mobile-sidecar`, `/sidecar`];
var ar = RegExp(`^(?:${ir.join(`|`)})?/(?:search(?:/new)?|sessions?|page|computer/(?:a|t|tasks|gallery|live))/([^/]+)\$`);
var or = RegExp(`^(?:${ir.join(`|`)})?/(?:collections|projects|spaces)/([^/]+)(?:/([^/]+))?\$`);
var sr = /^((?:\/projects\/[^/]+)\/sessions\/)([^/]+)(\/.*)?$/;
function cr(e) {
  let t = e.length > 1 && e.endsWith(`/`) ? `/` : ``;
  let n = t ? e.slice(0, -1) : e;
  let r = or.exec(n);
  if (r !== null) {
    let [, e, i] = r;
    if (e === undefined) {
      return null;
    }
    let a = dr(e);
    let o = i === undefined ? null : dr(i);
    if (a === null && o === null) {
      return null;
    }
    let s = i === undefined ? e : `${e}/${i}`;
    let c = i === undefined ? a ?? e : `${a ?? e}/${o ?? i}`;
    return n.slice(0, -s.length) + c + t;
  }
  let i = ar.exec(n)?.[1];
  let a = sr.exec(n);
  let o = i ?? a?.[2];
  if (o === undefined) {
    return null;
  }
  let s = dr(o);
  if (s === null) {
    return null;
  }
  if (a) {
    let [, e,, n = ``] = a;
    return `${e}${s}${n}${t}`;
  }
  return n.slice(0, -o.length) + s + t;
}
function lr(e) {
  return cr(e) ?? e;
}
function ur(e) {
  if (/^\/sessions?\/?$/.test(e)) {
    return `/library`;
  }
  let t = lr(e);
  let n = /^\/(?:search|computer\/tasks|sessions?)\/([^/]+)\/?$/.exec(t)?.[1];
  let r = n ? rr(n) : null;
  let i = r ? `/session/${r}` : t;
  if (i === e) {
    return null;
  } else {
    return i;
  }
}
function dr(e) {
  if (F(e) || !e.includes(`-`)) {
    return null;
  } else {
    return rr(e);
  }
}
function fr(...e) {
  pr(`[email_signin_flow] `, ...e);
}
function pr(...e) {
  let t = new Date().toISOString();
  a.log(`[${t}] `, ...e);
}
function mr(...e) {
  let t = new Date().toISOString();
  a.warn(`[${t}] `, ...e);
}
function hr(e) {
  return T(e?.dataUpdatedAt);
}
var gr = 300000;
var _r = 300000;
var vr = 3000000;
var yr = new WeakMap();
function br(e) {
  let t = yr.get(e) ?? e.state.dataUpdatedAt + vr;
  return Math.max(0, t - e.state.dataUpdatedAt);
}
function xr(e, t, n, r) {
  let i = e.getQueryCache().find({
    queryKey: t,
    exact: true
  });
  if (!i) {
    return;
  }
  let a = c(n, r);
  let o = a === undefined ? vr : a - gr - r;
  yr.set(i, r + Math.min(vr, Math.max(_r, o)));
}
var I = `all_results`;
var Sr = `thread_pagination_state`;
var Cr = `thread_first_entry`;
var wr = `thread_latest_entry`;
var Tr = `paginated`;
function Er(e) {
  return !e?.entries?.length && !e?.background_entries?.length;
}
function L(e, t) {
  if (t) {
    return D.makeQueryKey(I, e, Tr, t);
  } else {
    return D.makeQueryKey(I, e);
  }
}
function Dr(e, t) {
  return D.makeQueryKey(Sr, e, t);
}
function Or(e) {
  return D.makeQueryKey(Cr, e);
}
function kr(e) {
  return D.makeQueryKey(wr, e);
}
function Ar(e, t, {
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
var jr = `answer_modes.media_items.inline_entity_cards.place_widgets.finance_widgets.news_widgets.search_result_widgets.phone_call_widgets.inline_images.inline_assets.placeholder_cards.diff_blocks.entity_group_v2.refinement_filters.canvas_mode.maps_preview.answer_tabs.preserve_latex.in_context_suggestions.pending_followups.inline_claims.unified_assets.workflow_steps.workflow_widgets.navigation_results.background_agents`.split(`.`);
var Mr = s();
var Nr = async ({
  slugOrUUID: e,
  headers: t,
  options: n,
  numRetries: r = 0,
  timeoutMs: i = _.HIGH,
  reason: o
}) => {
  if (!e || e === `undefined` || e === `new`) {
    a.log(`Tried to getThreadByUUID with bad slugOrUUID: ${e}`);
    return;
  }
  let s = n?.withParentInfo ?? false;
  let c = n?.version ?? `2.18`;
  let l = n?.source ?? `default`;
  let u = n?.limit ?? 0;
  let d = n?.offset ?? 0;
  let p = n?.fromFirst ?? false;
  let m = n?.withFirstEntry ?? false;
  let h = n?.withLatestEntry ?? false;
  let g = n?.supportedBlockUseCases ?? [];
  let v = n?.cursor ?? null;
  try {
    let {
      data: n,
      error: a,
      response: _
    } = await Mr.GET(`/rest/thread/{entry_uuid_or_slug}`, o, {
      params: {
        path: {
          entry_uuid_or_slug: e
        },
        query: {
          with_parent_info: s,
          with_schematized_response: true,
          version: c,
          source: l,
          limit: u,
          offset: d,
          from_first: p,
          with_first_entry: m,
          with_latest_entry: h,
          supported_block_use_cases: g,
          cursor: v
        }
      },
      timeoutMs: i,
      numRetries: r,
      headers: t
    });
    if (!n || a) {
      throw new f(`API_CLIENTS_ERROR`, {
        cause: a,
        status: _.status ?? 0
      });
    }
    return n;
  } catch (e) {
    a.error(`Failed to get thread by uuid`);
    throw e;
  }
};
var Pr = 10;
var Fr = 100;
var Ir = 1010;
var R = `thread_metadata`;
var Lr = `thread_partial_load`;
var Rr = `thread_preload_state`;
function zr(e) {
  let t = e.replace(/^#/, ``);
  return {
    paginationEnabled: !/^\d+$/.test(t) && !F(t),
    paginateFromLatest: true
  };
}
function Br(e, t, n) {
  let r = n ? `start` : `end`;
  return D.makeEphemeralQueryKey(Lr, e, t ? r : undefined);
}
function Vr(e, t, n) {
  let r = n ? `start` : `end`;
  return D.makeEphemeralQueryKey(Rr, e, t ? r : undefined);
}
function Hr(e, t, n) {
  e.setQueryData(D.makeQueryKey(R, t), e => ({
    ...e,
    ...n
  }));
}
function Ur({
  queryClient: e,
  slugOrUUID: t,
  paginationEnabled: n,
  paginateFromLatest: r,
  initialPaginatedFetchSize: i = 20,
  reason: o,
  isSidecar: s,
  lifecycle: c
}) {
  let l = r ? `start` : `end`;
  let u = L(t, n ? l : undefined);
  let d = Dr(t, l);
  let p = Br(t, n, r);
  return {
    queryKey: u,
    staleTime: br,
    retry: (e, t) => t instanceof f && t.status === 403 && s && e < 2,
    queryFn: async () => {
      let s = [];
      let l = n && !hr(e.getQueryState(u)) ? e.getQueryData(u) : undefined;
      let f = n ? e.getQueryData(d) : undefined;
      let m = null;
      let h = true;
      let g = new Set();
      let v = l ?? s;
      let y = Date.now();
      e.setQueryData(p, false);
      c?.onQueryStarted?.();
      if (n && !f) {
        e.setQueryData(d, {
          nextCursor: null,
          boundaryEntryUuid: undefined
        });
      }
      for (let y = 0; !n || y < 10; y += 1) {
        let y;
        if (h) {
          c?.onFirstPageStarted?.();
        }
        try {
          y = await Nr({
            slugOrUUID: t,
            options: {
              withParentInfo: true,
              supportedBlockUseCases: jr,
              limit: n ? h ? i : 30 : h ? Pr : Fr,
              fromFirst: !r,
              withFirstEntry: n && r && h,
              withLatestEntry: n && !r && h,
              cursor: m
            },
            numRetries: 2,
            timeoutMs: _.VERY_HIGH,
            reason: o
          });
        } catch (r) {
          if (h || v.length === 0) {
            if (h) {
              c?.onFirstPageException?.();
            }
            throw r;
          }
          a.error(Error(`Thread pagination failed mid-load`), {
            slugOrUUIDLength: t.length,
            loadedEntries: s.length,
            failedPage: h ? 0 : Math.ceil(s.length / Fr),
            error: r
          });
          if (n) {
            e.setQueryData(d, {
              nextCursor: m ?? null,
              boundaryEntryUuid: s.at(-1)?.backend_uuid
            });
          }
          e.setQueryData(p, true);
          c?.onPartialLoad?.();
          break;
        }
        if (h) {
          c?.onFirstPageResponse?.(y?.status === `success`);
        }
        if (h && y?.thread_metadata) {
          e.setQueryData(D.makeQueryKey(R, t), y.thread_metadata);
        }
        if (y?.status !== `success` || Er(y)) {
          if (n && (!f || !h)) {
            e.setQueryData(d, {
              nextCursor: null,
              boundaryEntryUuid: s.at(-1)?.backend_uuid
            });
          }
          break;
        }
        if (h && n) {
          e.setQueryData(r ? Or(t) : kr(t), (r ? y.first_entry : y.latest_entry) ?? null);
        }
        let b = y.entries;
        if (r) {
          s.unshift(...b);
        } else {
          s.push(...b);
        }
        v = n && l?.length ? Ar(l, s, {
          position: r ? `end` : `start`,
          boundaryEntryUuid: undefined
        }) : [...s];
        e.setQueryData(u, v);
        let x = y.next_cursor ?? null;
        let S = x && g.has(x) ? null : x;
        if (S) {
          g.add(S);
        }
        if (n) {
          e.setQueryData(d, {
            nextCursor: S,
            boundaryEntryUuid: s.at(-1)?.backend_uuid
          });
          if (b.length > 0) {
            break;
          }
        } else if (s.length >= Ir) {
          break;
        }
        if (!S) {
          break;
        }
        m = S;
        h = false;
      }
      xr(e, u, s, y);
      return v;
    }
  };
}
function Wr(e) {
  let {
    slugOrUUID: t,
    paginationEnabled: n,
    paginateFromLatest: r
  } = e;
  return te({
    options: Ur(e),
    queryClient: e.queryClient,
    allowPersist: e.allowPersist,
    companionQueryKeys: [D.makeQueryKey(R, t), ...(n && r ? [Or(t)] : [])]
  });
}
function Gr({
  enabled: e,
  onPartialLoad: t,
  paginateFromLatest: n,
  paginationState: r,
  paginationStateQueryKey: i,
  queryKey: o,
  reason: s,
  slugOrUUID: c
}) {
  let l = w();
  let u = n ? `start` : `end`;
  let d = (0, k.useRef)(false);
  let [f, p] = (0, k.useState)(false);
  let [m, h] = (0, k.useState)(null);
  let g = (0, k.useCallback)(async () => {
    if (!e || !r?.nextCursor || d.current) {
      return;
    }
    let f = r.nextCursor;
    let m = r.boundaryEntryUuid;
    let g = 0;
    d.current = true;
    p(true);
    h(null);
    try {
      for (; g < 10; g += 1) {
        let e = await Nr({
          slugOrUUID: c,
          options: {
            withParentInfo: true,
            supportedBlockUseCases: jr,
            limit: 30,
            fromFirst: !n,
            withFirstEntry: false,
            withLatestEntry: false,
            cursor: f
          },
          numRetries: 2,
          reason: s
        });
        if (!e || e.status !== `success` || Er(e)) {
          l.setQueryData(i, {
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
          l.setQueryData(o, n => Ar(n, t, {
            position: u,
            boundaryEntryUuid: e
          }));
          if (u === `end`) {
            m = t.at(-1)?.backend_uuid;
          }
        }
        let r = e.next_cursor ?? null;
        let a = r === f ? null : r;
        l.setQueryData(i, {
          nextCursor: a,
          boundaryEntryUuid: m
        });
        if (!a || t.length > 0) {
          return;
        }
        f = a;
      }
    } catch (e) {
      a.error(Error(`Thread pagination failed while loading another page`), {
        slugOrUUIDLength: c.length,
        cursor: f,
        backgroundOnlyPages: g,
        error: e
      });
      t();
      h(f);
    } finally {
      d.current = false;
      p(false);
    }
  }, [e, t, n, r, i, u, l, o, s, c]);
  let _ = e && !!r?.nextCursor;
  let v = _ && m === r.nextCursor;
  return {
    isLoading: f,
    pagination: (0, k.useMemo)(() => e ? {
      position: u,
      hasMore: _,
      hasError: v,
      isLoading: f,
      loadMore: g
    } : null, [e, v, _, f, g, u])
  };
}
var Kr = ({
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
  let l = w();
  let u = a ? `start` : `end`;
  let d = i ? u : undefined;
  let f = (0, k.useMemo)(() => L(e, d), [d, e]);
  let p = (0, k.useMemo)(() => Dr(e, u), [u, e]);
  let m = (0, k.useMemo)(() => Br(e, i, a), [a, i, e]);
  let h = (0, k.useMemo)(() => Vr(e, i, a), [a, i, e]);
  let g = (0, k.useRef)(undefined);
  let _ = (0, k.useCallback)(e => {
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
  let v = (0, k.useCallback)(e => {
    let t = g.current;
    if (t?.slugOrUUID === e) {
      g.current = undefined;
      return {
        durationMs: performance.now() - t.startTime,
        startTime: t.startTime
      };
    }
  }, []);
  let y = (0, k.useCallback)(() => {
    l.setQueryData(m, true);
  }, [m, l]);
  let b = (0, k.useCallback)(t => {
    let n = v(e);
    if (n) {
      if (t) {
        c?.onThreadQueryResolved?.(n);
      } else {
        c?.onThreadQueryFailed?.(n, `response`);
      }
    }
  }, [v, e, c]);
  let x = E({
    ...Ur({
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
  } = E({
    queryKey: m,
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: C
  } = E({
    queryKey: h,
    enabled: false,
    staleTime: Infinity
  });
  let [T, te] = (0, k.useState)();
  let ne = (0, k.useRef)(h);
  (0, k.useLayoutEffect)(() => {
    if (ne.current !== h) {
      ne.current = h;
      te(undefined);
    }
  }, [h]);
  (0, k.useLayoutEffect)(() => {
    if (C) {
      te({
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
  (0, k.useEffect)(() => {
    if (!x.isError) {
      return;
    }
    let t = v(e);
    if (t) {
      c?.onThreadQueryFailed?.(t, `exception`);
    }
  }, [v, x.isError, e, c]);
  let {
    data: re = null
  } = E({
    queryKey: D.makeQueryKey(R, e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: ie = null
  } = E({
    queryKey: kr(e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: ae = null
  } = E({
    queryKey: Or(e),
    enabled: false,
    staleTime: Infinity
  });
  let {
    data: oe
  } = E({
    queryKey: p,
    enabled: false,
    staleTime: Infinity
  });
  let {
    isLoading: se,
    pagination: O
  } = Gr({
    enabled: i,
    onPartialLoad: y,
    paginateFromLatest: a,
    paginationState: oe,
    paginationStateQueryKey: p,
    queryKey: f,
    reason: r,
    slugOrUUID: e
  });
  (0, k.useEffect)(() => {
    if (t && !x.isFetching && !x.isError && x.data?.length === 0 && O?.hasMore && !O.isLoading && !O.hasError) {
      O.loadMore();
    }
  }, [t, O, x.data, x.isError, x.isFetching]);
  return {
    query: x,
    isFetching: x.isFetching || se,
    isPartialLoad: S,
    threadMetadata: re,
    firstEntry: i && a ? ae : null,
    latestEntry: i && !a ? ie : null,
    pagination: O,
    preloadStartedAt: T?.queryKey === h ? T.startedAt : C?.startedAt,
    preloadResolvedAt: T?.queryKey === h ? T.resolvedAt : C?.resolvedAt
  };
};
var qr = () => {
  let e = w();
  return (0, k.useCallback)((t, n) => {
    if (!n && !t) {
      return;
    }
    let r = [t?.thread_url_slug || n?.at(0)?.thread_url_slug || ``, t?.backend_uuid || n?.at(0)?.backend_uuid || ``, t?.context_uuid || n?.at(0)?.context_uuid || ``].filter(Boolean);
    let i = r.flatMap(e => [L(e), L(e, `start`), L(e, `end`)]).filter(t => e.getQueryState(t) != null);
    if (t) {
      r.forEach(n => {
        let r = kr(n);
        if (e.getQueryState(r) != null) {
          e.setQueryData(r, t);
        }
        let i = Or(n);
        if (e.getQueryData(i)?.backend_uuid === t.backend_uuid) {
          e.setQueryData(i, t);
        }
      });
    }
    i.forEach(r => {
      if (D.unmakeQueryKey(r).at(-1)) {
        if (t) {
          if (hr(e.getQueryState(r))) {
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
var Jr = () => {
  let e = w();
  return (0, k.useCallback)(t => {
    if (t) {
      e.getQueriesData({
        queryKey: D.makeQueryKey(I),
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
        queryKey: D.makeQueryKey(R, t),
        exact: true
      });
      e.removeQueries({
        queryKey: D.makeQueryKey(Sr, t),
        exact: false
      });
      e.removeQueries({
        queryKey: Or(t),
        exact: true
      });
      e.removeQueries({
        queryKey: kr(t),
        exact: true
      });
    } else {
      e.removeQueries({
        queryKey: D.makeQueryKey(I),
        exact: false
      });
      e.removeQueries({
        queryKey: D.makeQueryKey(R),
        exact: false
      });
      e.removeQueries({
        queryKey: D.makeQueryKey(Sr),
        exact: false
      });
      e.removeQueries({
        queryKey: D.makeQueryKey(Cr),
        exact: false
      });
      e.removeQueries({
        queryKey: D.makeQueryKey(wr),
        exact: false
      });
    }
  }, [e]);
};
var z = (0, k.createContext)(null);
z.displayName = `ResultsContext`;
function Yr() {
  let e = (0, k.useContext)(z);
  if (!e) {
    throw Error(`useResults must be used within a ResultsProvider`);
  }
  return e.useProxy();
}
function Xr(e) {
  let t = (0, k.useContext)(z);
  if (!t) {
    throw Error(`useResultsSelector must be used within a ResultsProvider`);
  }
  return t.useSelector(e);
}
function Zr() {
  let e = (0, k.useContext)(z);
  if (!e) {
    throw Error(`useResultsActions must be used within a ResultsProvider`);
  }
  return e.actions;
}
function Qr() {
  return (0, k.useContext)(z)?.threadMetadata ?? null;
}
function $r() {
  return (0, k.useContext)(z)?.getLoadedResults;
}
function ei() {
  let e = (0, k.useContext)(z);
  return (0, k.useMemo)(() => ({
    currentStreamId: e?.currentStreamId,
    currentThreadId: e?.currentThreadId
  }), [e?.currentStreamId, e?.currentThreadId]);
}
var ti = e => {
  let t = (0, k.useContext)(z);
  let n = ae();
  let r = qr();
  return (0, k.useCallback)(i => n(e ?? t?.currentThreadId, e => {
    let t = i(e);
    if (t) {
      r(undefined, t);
      return t;
    }
  }), [n, e, t?.currentThreadId, r]);
};
var ni = () => {
  let e = re();
  let t = qr();
  return (0, k.useCallback)((n, r) => {
    e(n, e => {
      let n = r(e);
      if (n) {
        t(n, undefined);
        return n;
      }
    });
  }, [e, t]);
};
var ri = `immersive`;
var ii = () => p().get(ri) === `true`;
var ai = `/computer/tasks/onboarding-neo`;
var oi = `${ai}?${ri}=true`;
function si(e) {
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
function ci({
  searchParams: e,
  subscriptionTier: t,
  isEnterprise: n
}) {
  if (n) {
    return undefined;
  } else {
    return si(e) || (t === `pro` || t === `max` ? t : undefined);
  }
}
var li = `pplx.neoAskCompletion`;
function ui() {
  v.setItem(li, `true`);
}
function di() {
  let e = v.getItem(li) === `true`;
  if (e) {
    v.removeItem(li);
  }
  return e;
}
var fi = /^(\/projects\/[^/]+)\/sessions\/[^/]+(?:\/)?$/;
var pi = /^\/workspace\/[^/]+\/sessions\/[^/]+(?:\/)?$/;
var mi = /^\/session\/[^/]+(?:\/)?$/;
var hi = e => e != null && (fi.test(e) || pi.test(e) || mi.test(e));
var gi = `sessionScope`;
var _i = e => e === `mine` ? `mine` : `all`;
var vi = e => e === `all` ? undefined : e;
var yi = e => e != null && (e.startsWith(`/computer`) || hi(e));
var bi = (e, t) => {
  let n = e?.match(fi)?.[1];
  if (!n) {
    return null;
  }
  let r = vi(_i(t?.get(gi)));
  if (r) {
    return `${n}?${new URLSearchParams({
      [gi]: r
    }).toString()}`;
  } else {
    return n;
  }
};
var xi = `local-`;
var Si = `pplx_local`;
function Ci(e) {
  return e.startsWith(xi);
}
var wi = /^[\w-]{21}$/;
function Ti(e) {
  if (!Ci(e)) {
    return false;
  }
  let t = e.slice(6);
  return F(t) || wi.test(t);
}
function Ei(e) {
  return Ci(e?.context_uuid ?? ``) || e?.display_model === `pplx_local`;
}
var Di = [`context_uuid`, `existing_entry_uuid`, `frontend_context_uuid`, `last_backend_uuid`, `read_write_token`];
function Oi(e) {
  let t = e;
  return t.model_preference === `pplx_local` || Di.some(e => {
    let n = t[e];
    return typeof n == `string` && Ci(n);
  });
}
var ki = {
  archive: true,
  share: true,
  addToProject: true,
  fork: true,
  feedback: true,
  report: true,
  addSources: true,
  export: true
};
var Ai = {
  archive: false,
  share: false,
  addToProject: false,
  fork: true,
  feedback: true,
  report: false,
  addSources: false,
  export: false
};
function ji(e) {
  if (e && Ci(e)) {
    return Ai;
  } else {
    return ki;
  }
}
function Mi(e) {
  return !!e.contextUUID && !e.isAutomation && ji(e.contextUUID).archive;
}
function Ni(e) {
  if (Ei(e)) {
    return Ai;
  } else {
    return ki;
  }
}
function Pi(e) {
  let t = e.map(ji);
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
function Fi(e) {
  if (e?.search_mode === `ASI` || e?.mode === `ASI`) {
    return `computer`;
  } else if (e?.display_model) {
    if (Fe(e.display_model)) {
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
function Ii(e, t) {
  if (Fi(t) === `unknown`) {
    return e ?? t;
  } else {
    return t;
  }
}
function Li(e, t) {
  if (e) {
    if (e === `4`) {
      return `computer`;
    } else {
      return `search`;
    }
  } else {
    return Fi(t);
  }
}
function Ri(e, t) {
  let n = e => e?.is_answer_check ? e.user_selected_model : e?.display_model;
  return n(t) ?? n(e) ?? (Ei(t ?? e) ? `pplx_local` : undefined);
}
function zi(e, t) {
  return e && t === `search`;
}
var Bi = {
  version: 1,
  harness_mode: `instant`
};
function Vi(e, t) {
  if (Fi(e) === `computer`) {
    return e?.[t] ?? null;
  } else {
    return null;
  }
}
function Hi(e, t) {
  return ne()(n => ie(n.streams, {
    frontendUuid: e,
    backendUuid: t
  }));
}
function Ui(e) {
  return Hi(Vi(e, `frontend_uuid`), Vi(e, `backend_uuid`));
}
function Wi(e = `unknown`) {
  let t = Qr();
  let n = Xr(e => Li(t?.mode, Ii(e.firstResult, e.lastResult)));
  if (Hi(Xr(e => Vi(e.lastResult, `frontend_uuid`)), Xr(e => Vi(e.lastResult, `backend_uuid`)))) {
    return `computer`;
  } else if (n === `unknown`) {
    return e;
  } else {
    return n;
  }
}
function Gi() {
  let e = Wi();
  let t = h();
  if (e === `unknown`) {
    if (ue.test(t)) {
      return `unknown`;
    } else if (yi(t)) {
      return `computer`;
    } else {
      return `search`;
    }
  } else {
    return e;
  }
}
function Ki() {
  return Gi() === `computer`;
}
var qi = `/static/images/data-connectors/wiley/wiley-avatar.svg`;
var Ji = `/static/images/data-connectors/cbinsights/cbinsights-avatar.svg`;
var Yi = `/static/images/data-connectors/pitchbook/pitchbook-avatar.svg`;
var Xi = `/static/images/data-connectors/statista/statista-avatar.svg`;
var Zi = `/static/images/data-connectors/springer/springer-avatar.svg`;
var Qi = `/static/images/data-connectors/midpage/midpage-avatar.svg`;
var $i = `/static/images/data-connectors/visualdx/visualdx-avatar.svg`;
var ea = `/static/images/data-connectors/nejm/nejm-avatar.svg`;
var ta = `/static/images/data-connectors/bmj/bmj-avatar.svg`;
var na = `/static/images/data-connectors/ebsco/ebsco-avatar.svg`;
var ra = `Wiley`;
var ia = `CB Insights`;
var aa = `PitchBook`;
var oa = `Statista`;
var sa = `Springer`;
var ca = `Midpage`;
var la = `VisualDx`;
var ua = `NEJM`;
var da = `The BMJ`;
var fa = `EBSCOhost`;
var pa = C(`world`);
var ma = C(`clock-search`);
var ha = C(`book`);
var ga = C(`book`);
var _a = C(`file`);
var va = {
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
var ya = `var(--decoration-neutral-fg-primary)`;
var ba = {
  pdf: `#B30B00`,
  doc: `#185ABD`,
  docx: `#185ABD`,
  xls: `#107C41`,
  xlsx: `#107C41`,
  ppt: `#F7630C`,
  pptx: `#F7630C`
};
var xa = e => ({
  backgroundColor: `rgb(from ${e} r g b / 0.08)`,
  color: e
});
var Sa = xa(ya);
var Ca = Object.fromEntries(Object.entries(ba).map(([e, t]) => [e, xa(t)]));
var wa = e => e ? va[e] ?? _a : _a;
var Ta = e => e ? Ca[e] ?? Sa : Sa;
var Ea = e => wa(e);
function Da(e, t) {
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
var Oa = e => [e.extension?.toUpperCase(), e.fileSize > 0 ? Da(e.fileSize, e.intl) : null].filter(Boolean).join(` · `);
var B = e => {
  if (!e) {
    return;
  }
  let t = e.lastIndexOf(`.`);
  if (!(t <= 0) && t !== e.length - 1) {
    return e.substring(t + 1).toLowerCase();
  }
};
var ka = 5;
function Aa(e, t = ka) {
  let n = typeof Intl.Segmenter == `function` ? new Intl.Segmenter(undefined, {
    granularity: `grapheme`
  }) : undefined;
  let r = e => n ? Array.from(n.segment(e), e => e.segment) : Array.from(e);
  let i = r(e);
  let a = B(e) ? r(e.slice(e.lastIndexOf(`.`))).length : 0;
  let o = Math.max(0, i.length - Math.max(0, t) - a);
  return {
    start: i.slice(0, o).join(``),
    end: i.slice(o).join(``)
  };
}
var ja = 200;
var Ma = (e, t = {}) => {
  let {
    maxLength: n = ja,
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
var Na = e => {
  let t = e.file_metadata.file_type;
  return t === `FOLDER` || t === `DATABASE` || t === `WORKSPACE` || t === `PAGE`;
};
var Pa = {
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
var Fa = e => Object.keys(Pa).includes(e) || e === `gmail`;
var Ia = e => {
  switch (e) {
    case `onepassword`:
      return `/static/images/data-connectors/onepassword/onepassword-avatar.svg`;
    case `crunchbase`:
      return Ft;
    case `factset`:
      return Nt;
    case `wiley`:
      return qi;
    case `google_drive`:
      return zt;
    case `onedrive`:
      return Kt;
    case `sharepoint`:
      return Jt;
    case `gcal`:
      return Ut;
    case `dropbox`:
      return Qt;
    case `box`:
      return en;
    case `gmail`:
      return Bt;
    case `notion_mcp`:
      return tn;
    case `outlook`:
      return Wn;
    case `linear_native`:
    case `linear`:
    case `linear_alt`:
      return rn;
    case `slack`:
    case `slack_direct`:
      return on;
    case `github_mcp_direct`:
      return ln;
    case `asana_mcp_direct`:
    case `asana_mcp_merge`:
      return dn;
    case `atlassian_mcp_direct`:
      return pn;
    case `jira_mcp_merge`:
      return hn;
    case `confluence_mcp_merge`:
      return _n;
    case `microsoft_teams_mcp_merge`:
      return yn;
    case `wiley_mcp_cashmere`:
      return qi;
    case `cbinsights_mcp_cashmere`:
      return Ji;
    case `pitchbook_mcp_cashmere`:
      return Yi;
    case `statista_mcp_cashmere`:
      return Xi;
    case `zoom`:
      return Kn;
    case `medical_records`:
      return Jn;
    case `function_health`:
      return Xn;
    case `finance`:
    case `plaid`:
      return Lt;
    default:
      return null;
  }
};
var La = e => {
  switch (e) {
    case `onepassword`:
      return `1Password`;
    case `crunchbase`:
      return It;
    case `factset`:
      return Pt;
    case `google_drive`:
      return Ht;
    case `onedrive`:
      return qt;
    case `sharepoint`:
      return Yt;
    case `gcal`:
      return Wt;
    case `dropbox`:
      return $t;
    case `box`:
      return `Box`;
    case `gmail`:
      return Vt;
    case `notion_mcp`:
      return nn;
    case `outlook`:
      return Un;
    case `linear`:
    case `linear_alt`:
    case `linear_native`:
      return an;
    case `slack`:
      return sn;
    case `slack_direct`:
      return cn;
    case `github_mcp_direct`:
      return un;
    case `asana_mcp_direct`:
      return fn;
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
      return ra;
    case `cbinsights_mcp_cashmere`:
      return ia;
    case `pitchbook_mcp_cashmere`:
      return aa;
    case `statista_mcp_cashmere`:
      return oa;
    case `zoom`:
      return Gn;
    case `medical_records`:
      return qn;
    case `function_health`:
      return Yn;
    case `health`:
      return `Health`;
    case `plaid`:
      return Rt;
    default:
      return e;
  }
};
var Ra = /(?:Z|[+-]\d{2}:?\d{2})$/u;
var za = e => new Date(Ra.test(e) ? e : `${e}Z`);
var Ba = (e, t) => za(e).toLocaleDateString(t, {
  month: `short`,
  day: `numeric`,
  year: `numeric`,
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
});
var Va = (e, t, n) => {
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
      return Ha(n, t);
  }
};
var Ha = (e, t) => {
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
var Ua = {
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
function Wa(e) {
  let t = B(e);
  if (t) {
    return Ua[t] ?? null;
  } else {
    return null;
  }
}
function Ga(e, t = false) {
  let n = e ? Ua[e] : undefined;
  return n === `docx` || n === `xlsx` || t && n === `pptx`;
}
function Ka(e, t, n = false) {
  return t === `application/pdf` || Ga(B(e), n);
}
var qa = e => e.isFile;
var Ja = e => e.isDirectory;
var Ya = async (e, t = 10) => {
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
    if (qa(i)) {
      let e = await new Promise(e => {
        i.file(e);
      });
      r.push(e);
      if (r.length > t) {
        return r;
      }
    } else if (Ja(i)) {
      n.push({
        kind: `reader`,
        reader: i.createReader()
      });
    }
  }
  return r;
};
var Xa = s();
var Za = e => e?.context_uuid ?? undefined;
var Qa = e => e?.frontend_context_uuid ?? undefined;
var $a = e => e?.thread_title ?? ``;
var eo = e => e?.query_str ?? undefined;
var to = e => e?.search_focus ?? undefined;
var no = e => e.sources?.sources ?? undefined;
var ro = e => e?.author_id ?? undefined;
var io = e => e?.author_username ?? undefined;
var ao = e => e?.author_image ?? undefined;
var oo = e => {
  if (e.parent_info) {
    return e.parent_info;
  }
};
var so = e => e?.mode ?? null;
var co = e => e?.personalized ?? undefined;
var lo = e => e?.collection_info ?? undefined;
var uo = e => e?.bookmark_state ?? undefined;
var fo = e => e?.thread_access ?? undefined;
var po = e => e?.thread_url_slug ?? undefined;
var mo = e => e?.updated_datetime ?? undefined;
var ho = e => e?.expiry_time ?? null;
var go = e => e?.privacy_state ?? undefined;
var _o = e => ({
  forkCount: e?.fork_count ?? 0,
  likeCount: e?.like_count ?? 0,
  userLikes: e?.user_likes ?? false
});
var vo = {};
var yo = e => e ? {
  author_id: ro(e),
  author_image: ao(e),
  author_username: io(e),
  bookmarkState: uo(e),
  collection: lo(e),
  contextUUID: Za(e),
  expiry_time: ho(e) ?? undefined,
  first_query: eo(e),
  focus: to(e),
  frontendContextUUID: Qa(e),
  mode: so(e) ?? undefined,
  parent_info: oo(e) ?? undefined,
  personalized: co(e) ?? undefined,
  privacy_state: go(e) ?? undefined,
  rwToken: e.read_write_token,
  sources: no(e) ?? undefined,
  text_completed: false,
  thread_access: fo(e) ?? undefined,
  thread_url_slug: po(e),
  title: $a(e),
  updated_datetime: mo(e)
} : vo;
var bo = e => e[0]?.article_info ? {
  title: e[0].article_info.title || ``,
  summary: e[0].article_info.summary || ``,
  suggested_sections: e[0].article_info.suggested_sections || [],
  audience: e[0].article_info.audience || `anyone`,
  read_time: e[0].article_info.read_time,
  emphasize_sources: e[0].article_info.emphasize_sources ?? false,
  num_sections: e.length
} : null;
var xo = (0, k.createContext)({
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
xo.displayName = `ArticleResultsContext`;
var So = () => {
  let e = (0, k.useContext)(xo);
  if (!e) {
    throw Error(`useArticleResults must be used within ArticleResultsContext`);
  }
  return e;
};
function Co(e, t) {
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
var wo = {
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
var To = Object.values(wo).filter(e => e !== `wiley` && e !== `edgar`);
var Eo = e => To.includes(e);
var Do = e => Array.isArray(e) ? e.filter(Eo) : [];
var Oo = e => e?.entity_group_type !== `CALENDAR_ACTION` && !!e?.entities?.length;
var ko = e => {
  let t = !!e?.multiple_choice_quiz_card_block?.questions?.length;
  let n = !!e?.flash_card_section_block;
  return t || n;
};
var Ao = e => !!e.chunks && !!(e.chunks.length > 0);
var jo = e => !!e.answer && !!(e.answer.length > 0);
var Mo = e => !!e.structured_answer_blocks?.some(e => e.markdown_block?.chunks?.length || e.entity_list_block?.chunks?.length);
var No = e => !!e.structured_answer_blocks?.some(e => e.markdown_block?.answer?.length || e.entity_list_block?.text?.length || Oo(e.entity_group_block));
var Po = e => !!e.structured_answer_blocks?.some(e => ko(e.inline_entity_block));
var Fo = e => !!e.structured_answer_blocks?.some(e => e.inline_entity_block?.media_block?.generated_media_items?.some(e => e.status === `COMPLETED`));
var Io = e => !!e.structured_answer_blocks?.some(e => e.inline_entity_block?.media_block?.media_items?.some(e => e.image || e.medium === `image` || e.medium === `video`));
var Lo = class e {
  static hasContent(e) {
    return Ao(e) || jo(e) || Mo(e) || No(e) || Fo(e) || Io(e) || Po(e);
  }
  static hasAnswer(e, t) {
    let n = Fo(e) && t;
    return Ao(e) || jo(e) || Mo(e) || No(e) || n || Po(e);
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
    let n = Co(t, e => e.index?.toString() ?? `0`);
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
    let n = Co(t.blocks ?? [], e => e.intended_usage);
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
    return Array.isArray(e) && e.every(e => Object.values(wo).includes(e));
  }
};
var Ro = async ({
  headers: e = {},
  params: t,
  reason: n
}) => {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await Xa.GET(`/rest/collections/get_collection`, n, {
      params: {
        query: t
      },
      headers: e,
      timeoutMs: l()
    });
    if (i) {
      throw new f(`API_CLIENTS_ERROR`, {
        message: `Failed to get collection`,
        cause: i,
        status: a.status ?? 0
      });
    }
    if (!r?.status || r?.status === `failed`) {
      let e = r && typeof r == `object` && `error_code` in r ? String(r.error_code) : undefined;
      if (Pe(e)) {
        return {
          collection: undefined,
          errorCode: e
        };
      }
      throw new f(`API_CLIENTS_ERROR`, {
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
    a.error(e);
    return {
      collection: undefined,
      errorCode: undefined
    };
  }
};
var zo = {
  getKey: ({
    collectionSlug: e
  }) => {
    let t = e ?? ``;
    return D.makeQueryKey(`/rest/collections/get_collection`, t && F(t) ? tr(t) : t.slice(-22));
  },
  getOptions: ({
    reason: e
  }, {
    collectionSlug: t
  }, n) => ({
    queryKey: zo.getKey({
      collectionSlug: t
    }),
    queryFn: async () => t ? Ro({
      params: {
        collection_slug: t,
        version: rt
      },
      reason: e
    }) : null,
    ...n
  })
};
var Bo = () => D.makeQueryKey(`/rest/collections/get_collection`);
function Vo(e, t, n = cr) {
  let r = n(e.pathname);
  if (r !== null) {
    try {
      t.replaceState(t.state, ``, r + e.search + e.hash);
    } catch {}
  }
}
function Ho(e) {
  try {
    if (e.startsWith(`/`) && !e.startsWith(`//`)) {
      let t = new URL(e, `https://relative.invalid`);
      let n = cr(t.pathname);
      if (n === null) {
        return e;
      } else {
        return n + t.search + t.hash;
      }
    }
    let t = new URL(e);
    let n = cr(t.pathname);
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
function Uo(e = cr) {
  window.history.pushState = Wo(window.history.pushState, e);
  window.history.replaceState = Wo(window.history.replaceState, e);
}
function Wo(e, t) {
  return function (n, r, i) {
    e.call(this, n, r, Go(i, window.location.href, t));
  };
}
function Go(e, t, n) {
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
var Ko = C(`bolt`);
var qo = `automations`;
function Jo(e) {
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
function Yo(e) {
  let t = e?.trim().match(/^([^:]+):\/\/([^/]+)(\/[^?#]*)$/);
  return !!t && t[1]?.toLowerCase() === `https` && t[2]?.toLowerCase() === `github.com` && !!/^\/[^/]+\/[^/]+\/pull\/[1-9][0-9]*\/?$/.test(t[3] ?? ``);
}
function Xo(e) {
  return e.replace(/^www\./, ``);
}
function Zo(e) {
  let t = Jo(e);
  if (t) {
    return Xo(t.hostname);
  } else {
    return ``;
  }
}
function Qo(e, t) {
  let n = t?.trim();
  if (n) {
    return n;
  }
  let r = Jo(e);
  if (r) {
    return Xo(r.hostname);
  } else {
    return e ?? ``;
  }
}
function V({
  content: e,
  mimeType: t,
  url: n
}) {
  return n ?? (e ? `data:${t};base64,${e}` : ``);
}
function $o(e) {
  let t = atob(e);
  let n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) {
    n[e] = t.charCodeAt(e);
  }
  return n;
}
function es(e) {
  return new TextDecoder().decode($o(e));
}
function ts(e) {
  let {
    content: t
  } = e;
  if (t == null || t === `` && (e.file_size ?? 0) > 0 && e.url) {
    return null;
  } else {
    return t;
  }
}
function ns(e, t) {
  let n = e?.file_size;
  if (n == null || t == null || n - t.length < 16) {
    return 0;
  } else {
    return Math.max(0, n - new TextEncoder().encode(t).length);
  }
}
function rs(e, t) {
  return ns(e, t) >= 16;
}
function is(e) {
  if (e.url) {
    return rs(e, ts(e));
  } else {
    return false;
  }
}
var as = 102400;
function os(e) {
  return (e.file_size ?? 0) >= as;
}
var ss = 10240;
function cs(e, t) {
  if (t >= 102400) {
    return e.slice(0, ss);
  } else {
    return e;
  }
}
var ls = [`mp3`, `wav`, `ogg`, `flac`, `aac`, `m4a`, `webm`, `opus`];
var us = [`png`, `jpg`, `jpeg`];
var ds = [`audio/mpeg`, `audio/wav`, `audio/wave`, `audio/x-wav`, `audio/ogg`, `audio/flac`, `audio/aac`, `audio/mp4`, `audio/webm`];
function fs(e, t) {
  let n = e.toLowerCase();
  let r = t.toLowerCase();
  if (ds.some(e => n === e)) {
    return true;
  } else {
    return ls.some(e => r.endsWith(`.${e}`));
  }
}
var ps = {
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
  ...Object.fromEntries(ls.map(e => [e, C(`file-music`)]))
};
var ms = {
  xlsx: `XLSX`,
  csv: `CSV`,
  pdf: `PDF`,
  docx: `DOCX`,
  pptx: `PPTX`,
  zip: `ZIP`,
  html: `HTML`,
  md: `Markdown`
};
function hs(e, t = C(`file`)) {
  let n = e?.toLowerCase();
  return (n && Object.hasOwn(ps, n) ? ps[n] : undefined) ?? t;
}
function gs(e, t) {
  if (!t) {
    return vs(e);
  }
  let n = t.toLowerCase();
  if (e === `RESEARCH_REPORT` && n === `zip`) {
    return {
      kind: `format`,
      fileType: `Markdown`
    };
  }
  if (us.some(e => e === n)) {
    return {
      kind: `image`
    };
  }
  if (ls.some(e => e === n)) {
    return {
      kind: `audio`
    };
  }
  let r = Object.hasOwn(ms, n) ? ms[n] : undefined;
  if (r) {
    return {
      kind: `format`,
      fileType: r
    };
  } else {
    return vs(e);
  }
}
function _s(e, t) {
  let n = gs(e, t);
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
function vs(e) {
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
var ys = [`png`, `jpg`, `jpeg`, `gif`, `webp`, `svg`, `bmp`, `ico`];
var bs = [`mp4`, `webm`, `mov`, `avi`, `mkv`];
function xs(e) {
  let t = e.lastIndexOf(`.`);
  if (t >= 0) {
    return e.slice(t + 1).toLowerCase();
  } else {
    return ``;
  }
}
var Ss = {
  "application/vnd.google-apps.document": `google_doc`,
  "application/vnd.google-apps.spreadsheet": `google_sheet`,
  "application/vnd.google-apps.presentation": `google_slides`
};
function Cs({
  fileName: e,
  targetMimeType: t
}) {
  return (t ? Ss[t] : undefined) || xs(e) || `unknown`;
}
function ws({
  filename: e,
  mimeType: t,
  content: n,
  url: r,
  uuid: i,
  size: a
}) {
  let o = t.toLowerCase();
  let s = xs(e);
  if (o.startsWith(`image/`) || ys.some(e => s === e)) {
    return {
      uuid: i,
      asset_type: `GENERATED_IMAGE`,
      generated_image: {
        url: V({
          content: n,
          mimeType: t,
          url: r
        })
      }
    };
  }
  if (o.startsWith(`video/`) || bs.some(e => s === e)) {
    return {
      uuid: i,
      asset_type: `GENERATED_VIDEO`,
      generated_video: {
        url: V({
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
        url: V({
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
        url: V({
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
        url: V({
          content: n,
          mimeType: t,
          url: r
        }),
        filename: e,
        file_size: a
      }
    };
  }
  let c = n ? es(n) : ``;
  return {
    uuid: i,
    asset_type: `CODE_FILE`,
    download_info: [{
      filename: e,
      url: V({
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
function Ts(e) {
  if (!e || e.workerState === `error`) {
    return `unknown`;
  }
  let t = Es(e);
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
function Es({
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
function Ds(e) {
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
function Os(e) {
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
function ks(e) {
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
var As = {
  workers: [],
  hasMore: false,
  loaded: false
};
var js = (0, k.createContext)(As);
function Ms() {
  return (0, k.useContext)(js);
}
function Ns(e) {
  let {
    workers: t
  } = Ms();
  return t.find(t => t.contextUuid === e)?.name || undefined;
}
function Ps({
  snapshot: e,
  workerId: t
}) {
  let n = e.workers.find(({
    contextUuid: e
  }) => e === t);
  if (n) {
    return Es({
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
function Fs(...e) {
  return e.map(e => e?.trim()).find(Boolean) ?? null;
}
function Is(e) {
  let t = e?.file_path?.trim();
  if (t) {
    return t.split(/[\\/]/).filter(Boolean).pop() ?? null;
  } else {
    return null;
  }
}
var H = e => Fs(e?.fallback_info?.name, e?.download_info?.[0]?.filename, Is(e)) ?? undefined;
function Ls(e, t) {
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
function Rs(e, t) {
  return t(e === `MEDIA_TYPE_AI` ? {
    defaultMessage: `Generated Video`,
    id: `7818817344`
  } : {
    defaultMessage: `Video`,
    id: `ed352d25ed`
  });
}
function zs(e) {
  return e?.trim().toLowerCase() === `thumbnail`;
}
function Bs(e, t) {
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
function Vs(e) {
  let {
    workers: t
  } = Ms();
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
var Hs = e => {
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
      return Qo(e.external_url?.url, e.external_url?.title);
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
      return H(e);
  }
};
var Us = e => {
  let t = Hs(e);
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
function Ws(e, t) {
  let n = Hs(e);
  if (n !== undefined) {
    return n;
  }
  switch (e?.asset_type) {
    case `GENERATED_IMAGE`:
      return Ls(e.generated_image?.type, t);
    case `GENERATED_VIDEO`:
      return Rs(e.generated_video?.type, t);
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
function Gs(e) {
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
      return Ko;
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
function Ks(e) {
  switch (B(e)) {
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
function qs(e) {
  let t = H(e) ?? ``;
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
function Js(e) {
  return e?.preview_info ?? [];
}
function Ys(e) {
  return e.s3_url ?? undefined;
}
function Xs(e) {
  return Js(e).map(Ys).find(Boolean);
}
function Zs(e) {
  let t = Js(e).find(e => zs(e.type) && Ys(e));
  if (t) {
    return Ys(t);
  } else {
    return undefined;
  }
}
function Qs(e) {
  let t = Zs(e);
  if (t) {
    return t;
  }
  switch (e?.asset_type) {
    case `GENERATED_IMAGE`:
      return e.generated_image?.url ?? Xs(e);
    case `SCREENSHOT`:
      return e.screenshot?.url ?? Xs(e);
    case `APP`:
      return e.app?.preview_url ?? Xs(e);
    default:
      return Xs(e);
  }
}
function $s(e) {
  let t = Js(e).filter(e => !!Ys(e));
  if (t.length !== 0) {
    return Ys(t.reduce((e, t) => {
      let n = (e.width ?? 0) * (e.height ?? 0);
      if ((t.width ?? 0) * (t.height ?? 0) > n) {
        return t;
      } else {
        return e;
      }
    }));
  }
}
function ec(e) {
  return Fs($s(e), Qs(e), e.doc_file?.preview_url, e.xlsx_file?.preview_url, e.fallback_info?.preview_image_url);
}
function tc(e, t) {
  if (t.filename) {
    return t.filename;
  }
  let n = t.name ?? ``;
  if (!B(n) && t.type === e?.asset_type) {
    return qs(e);
  } else {
    return n;
  }
}
function nc(e, t) {
  let n = t?.type ?? e?.asset_type;
  let r = t ? tc(e, t) : qs(e);
  let i = B(r);
  switch (n) {
    case `CODE_FILE`:
      return Ks(r) ?? hs(i);
    case `ASSET_DIFF`:
      return Ks(r) ?? hs(i, C(`code`));
    case `GENERATED_IMAGE`:
      if (!t && e?.generated_image?.type === `MEDIA_TYPE_CHART`) {
        return C(`chart-histogram`);
      } else {
        return C(`photo`);
      }
    case `EXTERNAL_URL`:
      if (!t && e?.external_url?.automation) {
        return Ko;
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
      return Gs(n);
    default:
      return Ks(r) ?? hs(i);
  }
}
var rc = e => {
  let {
    $t: t
  } = S();
  let n = Vs(e);
  let r = qs(e);
  let i = B(r);
  let a = Qs(e);
  let s = e?.generated_image?.type ?? e?.generated_video?.type;
  let c = ic(e?.asset_type, s);
  let l = e?.asset_type == null ? `` : _s(e.asset_type, i);
  let u = {
    description: c || l,
    title: ``,
    filename: r,
    Icon: nc(e),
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
    let n = Bs(B(r), t);
    return {
      ...u,
      description: n ?? u.description,
      title: e?.code_file?.name ?? e?.code_file?.filename ?? ``
    };
  }).with(`ASSET_DIFF`, () => {
    let n = Bs(B(r), t);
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
    title: H(e) ?? Ls(e?.generated_image?.type, t),
    previewUrl: u.previewUrl
  })).with(`GENERATED_VIDEO`, () => ({
    ...u,
    title: H(e) ?? Rs(e?.generated_video?.type, t)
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
    title: Qo(e?.external_url?.url, e?.external_url?.title)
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
    title: H(e) ?? t({
      defaultMessage: `Generated File`,
      id: `fc994c6c19`
    })
  }));
};
function ic(e, t) {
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
  })).with(`GENERATED_IMAGE`, () => Ls(t, n)).with(`GENERATED_VIDEO`, () => Rs(t, n)).with(`AUDIO_FILE`, () => n({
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
var U = /<q>(.*?)<\/q>/s;
var ac = /<q>\n(.*?)\n<\/q>/gs;
var oc = /<q>\n\n(.*?)\n\n<\/q>/s;
var sc = /<(\\*)\/q>/g;
var cc = /<\\(\\*)\/q>/g;
function lc(e) {
  if (!e) {
    return {
      quote: null,
      actualQuery: null
    };
  }
  let t = pc(e);
  if (t) {
    return {
      quote: dc(t),
      actualQuery: e.replace(ac, ``).trim()
    };
  } else if (U.test(e)) {
    return {
      quote: e.match(U)?.[1] || null,
      actualQuery: e.replace(U, ``).trim()
    };
  } else {
    return {
      quote: null,
      actualQuery: e
    };
  }
}
function uc(e, t) {
  let n = t.trim();
  if (n) {
    if (pc(n)) {
      return `${n} ${e.replace(new RegExp(U, `gs`), ``).trim()}`.trim();
    } else if (U.test(e)) {
      return e.replace(U, `<q>${n}</q>`);
    } else if (e.length === 0) {
      return n;
    } else {
      return `<q>${n}</q> ${e}`;
    }
  } else {
    return e;
  }
}
function dc(e) {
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
function fc(e) {
  if (e.length) {
    return `<q>\n\n${e.map(({
      text: e
    }) => `> ${e.replace(sc, `<\\$1/q>`).replaceAll(`
`, `
> `)}`).join(`

`)}\n\n</q>`;
  } else {
    return null;
  }
}
function pc(e) {
  if (!e) {
    return null;
  }
  let t = e.match(oc);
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
  }) : [...e.matchAll(ac)].map(e => e[1]);
  if (n.length && n.every(e => e !== null)) {
    return n.map((e, t) => ({
      id: String(t),
      text: e.replace(cc, `<$1/q>`)
    }));
  } else {
    return null;
  }
}
var mc = s();
var hc = `finance`;
var gc = `/rest/finance/personal/profile`;
var _c = `/rest/finance/prediction-markets/{market_identifier}/trending-ticker`;
var vc = `/rest/finance/prediction-markets/tag/{tag}`;
var yc = `/rest/finance/prediction-markets/quote/{event_id}`;
var bc = `/rest/finance/prediction-markets/search`;
var xc = `/rest/finance/quote/{market_identifier}`;
var Sc = s();
var Cc = [`earnings`, `crypto`, `screener`, `politicians`, `news`, `watchlist`, `portfolio`, `predictions`, `lists`, `gallery`];
var wc = e => {
  if (!e) {
    return {
      type: null
    };
  }
  let t = new RegExp(O);
  let n = e.match(t);
  if (n) {
    if (n[2] === `workflows`) {
      return {
        type: `redirect`
      };
    } else if (n[2]) {
      if (Cc.includes(n[2])) {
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
var Tc = () => {
  let e = h();
  return (0, k.useMemo)(() => wc(e), [e]);
};
var Ec = `/rest/finance/politicians`;
var Dc = async e => {
  let {
    data: t,
    error: n,
    response: r
  } = await mc.GET(Ec, e, {
    timeoutMs: 0,
    numRetries: 1,
    shouldNotAddSourceVersionQueryParams: true
  });
  if (n) {
    throw new f(`API_CLIENTS_ERROR`, {
      cause: n,
      status: r.status ?? 0
    });
  }
  return t;
};
var Oc = {
  getKey: () => D.makeEphemeralQueryKey(Ec),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Oc.getKey(t),
    queryFn: () => Dc(e),
    ...n
  })
};
async function kc(e, {
  documentId: t
}) {
  let {
    data: n,
    error: r,
    response: i
  } = await mc.GET(`/rest/finance/financial-news/documents/{document_id}`, e, {
    params: {
      path: {
        document_id: t
      }
    },
    timeoutMs: 0,
    numRetries: 1
  });
  if (r) {
    throw new f(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
}
var Ac = {
  getKey: ({
    documentId: e
  }) => D.makeEphemeralQueryKey(`/rest/finance/financial-news/documents/{document_id}`, e ?? ``),
  getOptions: ({
    reason: e
  }, {
    documentId: t
  }, n) => ({
    queryKey: Ac.getKey({
      documentId: t
    }),
    queryFn: () => kc(e, {
      documentId: t
    }),
    ...n
  })
};
async function jc(e, {
  eventId: t,
  historyPeriod: n,
  marketsSort: r = `probability`,
  withCommentary: i,
  emphasizedMarketIds: a
}) {
  let o = await mc.GET(yc, e, {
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
var Mc = {
  getKey: ({
    eventId: e,
    historyPeriod: t,
    marketsSort: n,
    withCommentary: r,
    emphasizedMarketIds: i
  }) => D.makeEphemeralQueryKey(yc, e, t, n, r, i),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Mc.getKey(t),
    queryFn: () => jc(e, t),
    ...n
  })
};
var Nc = l({
  productionMs: 3000
});
var Pc = `/computer/skills`;
var Fc = `version`;
function Ic(e, t) {
  let n = g(`${Pc}/${tr(e)}`);
  if (t === undefined) {
    return n;
  } else {
    return `${n}?${Fc}=${t}`;
  }
}
function Lc(e) {
  return `${N[`/projects/:slug`].href({
    path: {
      slug: e
    }
  })}?action=share`;
}
function Rc(e, t) {
  let n = new URL(g(N[`/projects/:slug`].href({
    path: {
      slug: e
    }
  })));
  n.searchParams.set(`tab`, `settings`);
  n.searchParams.set(`settingsPage`, `skills`);
  n.searchParams.set(`skill`, t);
  return n.toString();
}
function zc(e, t) {
  let n = new URL(g(`${Pc}/${encodeURIComponent(e)}`));
  n.searchParams.set(`skillId`, t);
  return n.toString();
}
function Bc(e, t) {
  let n = t?.trim();
  if (n) {
    return n;
  }
  let r = nr(e);
  if (r && tr(r) === e) {
    return r;
  } else {
    return e;
  }
}
var Vc = s();
var Hc = s();
var Uc = e => e.replace(/\s?\[([^\]]+)\]\(pplx:\/\/(?!action\/)[^)]+\)/g, ``).replace(/\[([^\]]+)\]\(pplx:\/\/action\/[^)]+\)/g, `$1`);
var Wc = 120;
var Gc = 1.5;
function Kc(e) {
  return `article_info` in e;
}
var qc = e => e ? e.image_width && e.image_height ? e.image_width < Wc ? false : e.image_width >= Gc * e.image_height : true : false;
var Jc = (e, t, n, r) => {
  let i = [...e];
  let a = t.find(e => e.image === n);
  if (a && r < i.length) {
    i.splice(r, 1, a);
  }
  return i;
};
var Yc = (e, t, n) => {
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
var Xc = class extends Error {
  constructor() {
    super(`Access denied`);
    this.name = `AccessDeniedError`;
  }
};
async function Zc(e, {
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
  } = await Hc.GET(`/rest/assets/{asset_id}/data`, e, {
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
    throw new Xc();
  }
  if (a || !i) {
    throw Error(`Asset not found`);
  }
  return i;
}
var Qc = () => D.makeQueryKey(`/rest/assets/{asset_id}/data`, `page`);
var $c = {
  getKey: ({
    slugOrId: e,
    view: t,
    collectionUuid: n
  }) => D.makeQueryKey(`/rest/assets/{asset_id}/data`, `page`, e, t, n),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: $c.getKey(t),
    queryFn: () => Zc(e, t),
    ...n
  })
};
var el = ({
  collectionSlug: e,
  reason: t,
  enabled: n = !!e
}) => {
  let {
    data: r,
    isLoading: i
  } = E(zo.getOptions({
    reason: t
  }, {
    collectionSlug: e
  }, {
    enabled: n,
    placeholderData: ee
  }));
  return (0, k.useMemo)(() => ({
    collection: r?.collection ?? undefined,
    isLoading: i,
    errorCode: r?.errorCode
  }), [r, i]);
};
var tl = `/rest/finance/quote/{market_identifier}`;
var nl = async ({
  symbol: e,
  reason: t
}) => {
  let {
    data: n,
    error: r,
    response: i
  } = await mc.GET(tl, t, {
    params: {
      path: {
        market_identifier: e
      }
    }
  });
  if (r) {
    throw new f(`API_CLIENTS_ERROR`, {
      cause: r,
      status: i.status ?? 0
    });
  }
  return n;
};
var rl = {
  getKey: ({
    symbol: e
  }) => D.makeEphemeralQueryKey(tl, {
    path: {
      market_identifier: e ?? ``
    }
  }),
  getOptions: ({
    reason: e
  }, {
    symbol: t
  }, n) => ({
    queryKey: rl.getKey({
      symbol: t
    }),
    queryFn: () => {
      if (!t) {
        throw Error(`automationQuoteQuery requires a symbol`);
      }
      return nl({
        symbol: t,
        reason: e
      });
    },
    ...n
  })
};
var il = s();
var al = new Map();
function W(e, t) {
  if (e === undefined) {
    return t ?? null;
  } else {
    return e ?? null;
  }
}
function ol(e, t) {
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
var cl = 30000;
var ll = 5000;
var ul = 300000;
var dl = new Set([`ready_for_review`, `action_needed`, `failed`]);
var G = null;
var K = new Map();
var fl = null;
var pl = null;
var q = new Map();
var ml = new Set();
var hl = new Set();
var gl = new Map();
var _l = 0;
function vl(e = false) {
  for (let e of ml) {
    e();
  }
  if (!e) {
    for (let e of hl) {
      e();
    }
  }
}
function yl(e, t) {
  return e !== undefined && n({
    ...e,
    updatedAt: null
  }, {
    ...t,
    updatedAt: null
  });
}
function bl() {
  for (let e of q.values()) {
    if (e.enabled) {
      return true;
    }
  }
  return false;
}
function xl(e) {
  let t = e.notification;
  if (!t || !dl.has(t.status)) {
    return false;
  }
  let n = Date.now();
  for (let [e, t] of gl) {
    if (n - t > ul) {
      gl.delete(e);
    }
  }
  let r = [e.context_uuid, t.status, t.body, t.cta_label ?? ``, e.updated_at ?? ``].join(`:`);
  return !gl.has(r) && (gl.set(r, n), true);
}
function Sl(e) {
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
      workflowSnapshots: ol(e.workflow_snapshots, t?.workflowSnapshots),
      voiceCalls: sl(e.voice_calls, t?.voiceCalls),
      subscribeEntryUuids: W(e.subscribe_entry_uuids, t?.subscribeEntryUuids),
      slug: W(e.thread_url_slug, t?.slug),
      threadAccess: W(e.thread_access, t?.threadAccess),
      sensitiveClaimsVisibility: W(e.sensitive_claims_visibility, t?.sensitiveClaimsVisibility)
    };
    if (!d(t, n)) {
      let r = new Map(K);
      r.set(e.context_uuid, n);
      K = r;
      vl(yl(t, n));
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
    if (xl(e) && a) {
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
function Cl() {
  fl &&= (clearTimeout(fl), null);
  if (!bl() || G || pl) {
    return;
  }
  let e = il.SSE(`/rest/sse/recent_thread_updates`, `recent-thread-updates`, {
    method: `GET`,
    numRetries: Infinity,
    backOffTime: ll,
    handlers: {
      message: Sl
    }
  });
  G = e;
  e.then(() => {
    if (G === e) {
      G = null;
      if (bl()) {
        pl = setTimeout(() => {
          pl = null;
          if (bl()) {
            Cl();
          }
        }, ll);
      }
    }
  }, () => {
    if (G === e) {
      G = null;
    }
  });
}
function wl() {
  if (!bl()) {
    fl ||= setTimeout(() => {
      fl = null;
      pl &&= (clearTimeout(pl), null);
      G &&= (G.close(), null);
      if (K.size > 0) {
        K = new Map();
        vl();
      }
    }, cl);
  }
}
function Tl(e) {
  q.set(e.id, e);
  if (e.enabled) {
    Cl();
  }
  return e.id;
}
function El(e, t, n, r, i) {
  let a = q.get(e);
  if (a) {
    a.enabled = t;
    a.onNotification = n;
    a.onStatusCompleted = r;
    a.onMetadataUpdated = i;
    if (t) {
      Cl();
    } else {
      wl();
    }
  }
}
function Dl(e) {
  q.delete(e);
  wl();
}
function Ol(e, t) {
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
  if (d(n, r)) {
    return;
  }
  let i = new Map(K);
  i.set(e, r);
  K = i;
  vl();
}
function kl(e) {
  let t = (0, k.useCallback)(e => {
    ml.add(e);
    return () => {
      ml.delete(e);
    };
  }, []);
  let n = (0, k.useCallback)(() => e ? K.get(e) : undefined, [e]);
  return (0, k.useSyncExternalStore)(t, n, () => undefined);
}
function Al({
  enabled: e,
  onNotification: t,
  onStatusCompleted: n,
  onMetadataUpdated: r
}) {
  let i = (0, k.useRef)(null);
  let a = (0, k.useRef)(t);
  a.current = t;
  let o = (0, k.useRef)(n);
  o.current = n;
  let s = (0, k.useRef)(r);
  s.current = r;
  let c = (0, k.useCallback)((...e) => a.current?.(...e), []);
  let l = (0, k.useCallback)((...e) => o.current?.(...e), []);
  let u = (0, k.useCallback)((...e) => s.current?.(...e), []);
  (0, k.useEffect)(() => {
    let t = _l++;
    i.current = t;
    Tl({
      id: t,
      enabled: e,
      onNotification: c,
      onStatusCompleted: l,
      onMetadataUpdated: u
    });
    return () => {
      Dl(t);
      i.current = null;
    };
  }, []);
  (0, k.useEffect)(() => {
    if (i.current !== null) {
      El(i.current, e, c, l, u);
    }
  }, [e, u, c, l]);
}
function jl(e) {
  Al({
    enabled: !!e
  });
  return kl(e);
}
function Ml(e) {
  Al(e);
  let t = (0, k.useCallback)(e => {
    hl.add(e);
    return () => {
      hl.delete(e);
    };
  }, []);
  let n = (0, k.useCallback)(() => K.size === 0 ? al : K, []);
  return (0, k.useSyncExternalStore)(t, n, () => al);
}
var J = new Map();
var Nl = new Set();
function Pl(e, t) {
  if (J.get(e) !== (t ?? undefined)) {
    if (t) {
      J.set(e, t);
    } else {
      J.delete(e);
    }
    for (let e of Nl) {
      e();
    }
  }
}
function Fl() {
  if (J.size !== 0) {
    J.clear();
    for (let e of Nl) {
      e();
    }
  }
}
function Il(e) {
  return e && J.get(e) || null;
}
function Ll(e) {
  Nl.add(e);
  return () => {
    Nl.delete(e);
  };
}
function Rl(e) {
  if (e === `VISIBLE` || e === `MASKED`) {
    return e;
  } else {
    return null;
  }
}
function zl(e, t) {
  if (!e && !t) {
    return null;
  }
  let n = {
    ...e
  };
  for (let [e, r] of Object.entries(t ?? {})) {
    let t = n[e];
    n[e] = t && Bl(t) > Bl(r) ? t : r;
  }
  return n;
}
function Bl(e) {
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
function Vl(e) {
  let t = Qr();
  let n = jl(e);
  let r = (0, k.useSyncExternalStore)(Ll, () => Il(e), () => null);
  let i = t?.voice_calls;
  let a = n?.voiceCalls;
  let o = (0, k.useMemo)(() => zl(i, a), [i, a]);
  return (0, k.useMemo)(() => {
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
      sensitiveClaimsVisibility: n?.sensitiveClaimsVisibility ?? Rl(t?.sensitive_claims_visibility)
    };
  }, [e, n, t, o, r]);
}
var Hl = e => D.makeQueryKey(`/rest/skills`, e);
async function Ul(e, t, n = `individual`) {
  let {
    data: r,
    error: i,
    response: a
  } = await Vc.GET(`/rest/skills/{skill_id}`, t, {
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
    throw new f(`API_CLIENTS_ERROR`, {
      message: `Failed to fetch skill`,
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
}
var Wl = {
  getKey: ({
    skillId: e,
    viewScope: t
  }) => [...Hl(e), t],
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Wl.getKey(t),
    queryFn: () => Ul(t.skillId, e, t.viewScope),
    ...n
  })
};
var Gl = new Set([A.PUBLIC_READ, A.PUBLIC_PUBLISHED]);
var Kl = e => typeof e == `number` && Gl.has(e);
var ql = e => e?.thread_access ?? e?.access ?? null;
var Jl = e => Kl(ql(e));
s();
var Yl = `Perplexity`;
var Xl = `https://www.perplexity.ai`;
var Zl = 80;
var Ql = 160;
var $l = `/favicon.svg`;
var Y = `/favicon-computer.svg`;
var eu = `/favicon-multiplayer.svg`;
var tu = `Perplexity Computer`;
var nu = `Perplexity Library`;
var ru = `Perplexity Spaces`;
var iu = `Perplexity Projects`;
var au = nt;
var ou = `Perplexity is a free AI-powered answer engine that provides accurate, trusted, and real-time answers to any question.`;
function su(e) {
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
var cu = e => Lo.isArticleMode(e) || e.mode?.toLowerCase() === `article`;
var lu = ({
  firstEntity: e,
  slug: t,
  userAgent: n,
  audience: r
}) => {
  if (r === `crawler` && !Jl(e)) {
    uu({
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
      title: Yl,
      index: false,
      userAgent: n
    });
  }
  if (!e) {
    uu({
      result: `no_result`,
      slug: t,
      userAgent: n
    });
    return X({
      index: false,
      userAgent: n
    });
  }
  let i = Lo.parseAskTextField(e);
  if (!i) {
    uu({
      result: `bad_parse`,
      slug: t,
      userAgent: n
    });
    return X({
      index: false,
      userAgent: n
    });
  }
  let a = du(e);
  uu({
    result: `url_served`,
    slug: t,
    userAgent: n,
    imageURL: a
  });
  let o = Yl;
  let s;
  let c;
  if (Kc(e) && e.article_info?.title) {
    o = e.article_info.title;
    s = e?.article_info?.read_time;
    c = e?.author_username;
  } else if (e.thread_title) {
    o = e.thread_title;
  }
  if (o) {
    let {
      actualQuery: e
    } = lc(o);
    o = e || o;
    o = oe(o, Zl);
  }
  let l = i.answer ? oe(i.answer, Ql) : ou;
  let u = e?.thread_url_slug ? Ho(cu(e) ? `https://www.perplexity.ai/page/${e.thread_url_slug}` : `https://www.perplexity.ai/search/${e.thread_url_slug}`) : undefined;
  let d = Uc(l);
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
var uu = ({
  result: e,
  slug: t,
  userAgent: n,
  imageURL: r
}) => {
  try {
    if (t !== `new`) {
      pr(`[trackThreadOGImageServing] ${[t, n].filter(Boolean).map(e => `[${e}] `).join(``)}${e}${r ? `: ${r}` : ``}`);
    }
  } catch (i) {
    mr(`[trackThreadOGImageServing] error:`, {
      result: e,
      slug: t,
      userAgent: n,
      imageURL: r,
      err: i
    });
  }
};
var du = e => {
  let t = nt;
  let n = `[getThreadOGImageURL] [${e?.thread_url_slug}]`;
  try {
    let n = cu(e);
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
    pr(`${n} error getting thread og image url: `, e);
  }
  return t;
};
var fu = e => {
  let t = nt;
  let n = `[getSpaceOGImageURL] [${e?.slug}]`;
  try {
    if (e?.slug) {
      return `https://www.perplexity.ai/api/og/space/${e?.slug}`;
    } else {
      return t;
    }
  } catch (e) {
    pr(`${n} error getting space og image url: `, e);
  }
  return t;
};
var X = ({
  title: e = Yl,
  description: t = ou,
  imageURL: n = nt,
  video: r,
  canonicalURL: i,
  author: a,
  datePublished: o,
  index: s,
  userAgent: c,
  colorScheme: l,
  faviconHref: u = $l,
  gatedUserContent: d = false
}) => {
  try {
    let f = false;
    if (typeof window > `u`) {
      f = c ? y(c) : false;
    }
    if (f) {
      e = Yl;
    }
    let p = su(o);
    i = d ? Xl : i ?? `./`;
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
    mr(`[generatePageMetadata] Error generating metadata:`, e);
    return {
      title: Yl,
      description: ou,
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
    imageURL: au,
    faviconHref: r,
    userAgent: n
  });
}
function pu({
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
    imageURL: fu(t),
    canonicalURL: `https://www.perplexity.ai/${e}/${n}`,
    author: t?.owner_user?.username,
    datePublished: t?.updated_datetime,
    userAgent: r
  });
}
function mu({
  articleSection: e,
  slug: t,
  userAgent: n,
  audience: r
}) {
  return lu(!t || !e ? {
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
function hu({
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
function gu({
  userAgent: e
}) {
  return X({
    title: `Perplexity Patents`,
    index: true,
    description: `Explore patent information and innovation with Perplexity Patents`,
    userAgent: e
  });
}
function _u({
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
function vu({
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
function yu({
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
function bu({
  $t: e,
  userAgent: t,
  section: n,
  uuid: r,
  financeRouteData: i
}) {
  if (r && n === `predictions` && i?.predictionEventData) {
    return wu({
      $t: e,
      userAgent: t,
      predictionEventData: i.predictionEventData
    });
  } else if (n === `politicians` && i?.politicianData) {
    return Su({
      $t: e,
      userAgent: t,
      politicianData: i.politicianData
    });
  } else if (n === `news` && i?.newsDocumentData) {
    return Cu({
      $t: e,
      userAgent: t,
      newsDocumentData: i.newsDocumentData
    });
  } else {
    return yu({
      $t: e,
      userAgent: t
    });
  }
}
function xu({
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
  let a = n ? Au(n) : {};
  return X({
    ...i,
    ...a,
    userAgent: e
  });
}
function Su({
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
    return yu({
      $t: e,
      userAgent: t
    });
  }
}
function Cu({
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
    return yu({
      $t: e,
      userAgent: t
    });
  }
}
function wu({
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
    return yu({
      $t: e,
      userAgent: t
    });
  }
}
var Tu = e => ({
  title: `${e.name} Stock Price: Quote, Forecast, Splits & News (${e.symbol})`,
  description: `Get the latest ${e.name} stock price (${e.symbol}), historical data, earnings reports, analyst ratings, and forecasts from Perplexity Finance.`
});
var Eu = e => ({
  title: `${e.name} Price: Quote, Market Cap, Forecast & News (${e.symbol})`,
  description: `Get the latest ${e.name} price ${e.symbol}, real-time quotes, market cap, historical data, charts, price predictions, and news from Perplexity Finance.`
});
var Du = e => ({
  title: `${e.name} Exchange Rate: Live Price, Chart, Forecast & News`,
  description: `Get the latest ${e.name} exchange rate, live price, interactive chart, historical data, and expert forecast from Perplexity Finance.`
});
var Ou = e => ({
  title: `${e.name} Price: Live Chart, Forecast & News (${e.symbol})`,
  description: `Get the latest ${e.name} price (${e.symbol}), live charts, market trends, expert forecasts, and breaking news from Perplexity Finance.`
});
var ku = e => ({
  title: `${e.name} Price: Quote, Forecast, Charts & News (${e.symbol})`,
  description: `Get the latest ${e.name} price ${e.symbol}, historical data, charts, analyst ratings, and forecasts from Perplexity Finance.`
});
var Au = e => e.exchange === `NASDAQ` || e.exchange === `NYSE` || e.exchange === `AMEX` ? Tu(e) : e.exchange === `CRYPTO` ? Eu(e) : e.exchange === `FOREX` ? Du(e) : e.exchange === `COMMODITY` ? Ou(e) : ku(e);
function ju({
  pathname: e,
  financeRouteData: t,
  userAgent: n,
  $t: r
}) {
  let i = wc(e);
  if (i.type === `index`) {
    return bu({
      $t: r,
      userAgent: n,
      section: i.section,
      uuid: i.uuid,
      financeRouteData: t ?? {}
    });
  } else if (i.type === `asset` && i.uuid) {
    return xu({
      userAgent: n,
      uuid: i.uuid,
      tickerSearchData: t?.tickerSearchData ?? undefined
    });
  } else {
    return yu({
      $t: r,
      userAgent: n
    });
  }
}
function Mu({
  shortcut: e
}) {
  return X(e ? {
    index: false,
    title: oe(`/${e.task_name}`, Zl),
    description: oe(e.prompt, Ql),
    imageURL: `https://www.perplexity.ai/api/og/shortcut/${e.task_name}`
  } : {
    index: false,
    title: `Perplexity Account`
  });
}
var Nu = `link[rel~="icon"]`;
var Pu = `defaultFaviconHref`;
function Fu(e) {
  e.dataset[Pu] ||= e.getAttribute(`href`) ?? ``;
  return e.dataset[Pu] || `/favicon.svg`;
}
function Iu(e) {
  let t = e.toLowerCase();
  return t.includes(`localhost`) || t.includes(`testing`) || t.includes(`staging`) || t.endsWith(`.preview.i.perplexity.ai`);
}
function Lu() {
  let e = Iu(window.location.hostname);
  document.querySelectorAll(Nu).forEach(t => {
    let n = Fu(t);
    let r = e ? $l : n;
    if (t.getAttribute(`href`) !== r) {
      t.setAttribute(`href`, r);
    }
  });
}
function Ru(e) {
  let t = Array.from(document.head.querySelectorAll(Nu), e => ({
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
function zu(e) {
  e.link.remove();
  [...e.staticLinks].reverse().forEach(({
    link: e,
    nextSibling: t
  }) => {
    document.head.insertBefore(e, t?.parentNode === document.head ? t : null);
  });
}
var Bu = k.memo(function (e) {
  let t = e.metadata?.title || `Perplexity`;
  let n = e.metadata?.icons?.icon ?? `/favicon.svg`;
  let r = (0, k.useRef)(null);
  (0, k.useEffect)(() => {
    document.title = t;
  }, [t]);
  (0, k.useEffect)(() => () => {
    document.title = `Perplexity`;
  }, []);
  (0, k.useEffect)(() => {
    if (n === `/favicon.svg`) {
      r.current &&= (zu(r.current), null);
      Lu();
      return;
    }
    r.current ??= Ru(n);
    r.current.link.setAttribute(`href`, n);
  }, [n]);
  (0, k.useEffect)(() => () => {
    r.current &&= (zu(r.current), null);
    Lu();
  }, []);
  return null;
});
var Vu;
var Hu = new Set();
function Uu() {
  Hu.forEach(e => e());
}
function Wu(e) {
  Hu.add(e);
  return () => Hu.delete(e);
}
function Gu() {
  return Vu;
}
function Ku(e, t) {
  let n = {
    id: Symbol(),
    metadata: t,
    pathname: e
  };
  Vu = n;
  Uu();
  return () => {
    if (Vu?.id === n.id) {
      Vu = undefined;
      Uu();
    }
  };
}
function qu(e) {
  let t = (0, k.useSyncExternalStore)(Wu, Gu, () => undefined);
  if (t?.pathname === e) {
    return t.metadata;
  } else {
    return undefined;
  }
}
var Ju = async ({
  copyToken: e,
  reason: t,
  headers: n
}) => {
  let {
    data: r,
    error: i,
    response: a
  } = await Sc.GET(`/rest/tasks/shortcuts/paste/{copy_token}`, t, {
    params: {
      path: {
        copy_token: e
      }
    },
    headers: n,
    timeoutMs: Nc
  });
  if (i) {
    throw new f(`API_CLIENTS_ERROR`, {
      cause: i,
      status: a.status ?? 0
    });
  }
  return r;
};
var Yu = {
  getKey: ({
    copyToken: e
  }) => D.makeQueryKey(`/rest/tasks/shortcuts/paste/{copy_token}`, e),
  getOptions: ({
    reason: e
  }, t, n) => ({
    queryKey: Yu.getKey(t),
    queryFn: () => Ju({
      ...t,
      reason: e
    }),
    ...n
  })
};
var Xu = ({
  reason: e
}) => {
  let t = p();
  let n = typeof t?.get(`c`) == `string` ? t.get(`c`) : Array.isArray(t?.get(`c`)) ? t.get(`c`)?.[0] : undefined;
  let r = E(Yu.getOptions({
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
var Zu = x({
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
var Qu = x({
  computerPageDescriptionMessage: {
    defaultMessage: `Everything AI can do, Perplexity Computer does for you. Computer works on any task: building websites, editing documents, analyzing data, and automating repetitive work.`,
    id: `9105dcc419`
  },
  computerTaskDescriptionMessage: {
    defaultMessage: `Built with Perplexity Computer. Computer works on any task: building websites, editing documents, analyzing data, and automating repetitive work.`,
    id: `36425342fe`
  }
});
var $u = Qu.computerPageDescriptionMessage;
var ed = Qu.computerTaskDescriptionMessage;
function Q(e, t) {
  return t(Zu[e]);
}
function td(e) {
  return Q(`/computer/skills`, e);
}
function $(e) {
  return e($u);
}
function nd(e) {
  return e(ed);
}
function rd(e, t) {
  let n = td(t);
  let r = e?.trim();
  if (r) {
    return `${r} - ${n}`;
  } else {
    return n;
  }
}
var id = {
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
function ad(e, t) {
  let n = id[e];
  return {
    title: t(n.title),
    description: t(n.description)
  };
}
var od = {
  getKey: ({
    eventId: e
  }) => Mc.getKey({
    eventId: e ?? ``,
    historyPeriod: `max`,
    withCommentary: false
  }),
  getOptions: ({
    reason: e
  }, {
    eventId: t
  }, n) => ({
    queryKey: od.getKey({
      eventId: t
    }),
    queryFn: () => jc(e, {
      eventId: t,
      historyPeriod: `max`
    }),
    ...n
  })
};
var sd = e => {
  let t = e.type === `asset` ? e.uuid : undefined;
  let {
    data: n
  } = E(rl.getOptions({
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
  } = E(od.getOptions({
    reason: hc
  }, {
    eventId: i
  }, {
    enabled: !!i
  }));
  let {
    data: c
  } = E(Ac.getOptions({
    reason: hc
  }, {
    documentId: a
  }, {
    enabled: !!a
  }));
  let {
    data: l
  } = E(Oc.getOptions({
    reason: hc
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
var cd = `Perplexity Computer`;
function ld(...e) {
  return e.map(e => e?.trim()).find(Boolean) ?? null;
}
function ud(e) {
  if (e) {
    return ld(e.app?.name, e.chart?.name, e.code_file?.name, e.code_file?.filename, e.pdf_file?.name, e.docx_file?.name, e.doc_file?.name, e.xlsx_file?.name, e.slide_file?.name, e.audio_file?.name, e.audio_file?.filename, e.model_3d?.name, e.model_3d?.filename, e.research_report?.name, e.quiz?.title, e.flashcards?.title, H(e)) ?? cd;
  } else {
    return cd;
  }
}
function dd({
  slug: e,
  view: t,
  enabled: n
}) {
  let r = n && !!e;
  let i = r ? t : undefined;
  let {
    data: a
  } = E($c.getOptions({
    reason: `computer-asset-data`
  }, {
    slugOrId: r ? e : undefined,
    view: i
  }, {
    enabled: r,
    retry: false,
    staleTime: 1800000
  }));
  return ud(a?.asset_data);
}
function fd({
  slug: e,
  skillId: t,
  enabled: n
}) {
  let {
    $t: r
  } = S();
  let i = e ? Bc(e, t) : null;
  let a = n && !!i;
  let {
    data: o
  } = E({
    queryKey: Wl.getKey({
      skillId: a ? i : `disabled`,
      viewScope: `individual`
    }),
    queryFn: () => Ul(i, `computer-skill-document-title`),
    enabled: a,
    retry: false,
    staleTime: 1800000
  });
  return rd(o?.skill?.name, r);
}
function pd(e) {
  let {
    firstResult: t
  } = Yr();
  let n = !!e && [t?.context_uuid, t?.backend_uuid, t?.frontend_uuid, t?.thread_url_slug].includes(e);
  let r = Vl(n ? t?.context_uuid : undefined);
  return n && (r?.title || t?.thread_title) || `Perplexity Computer`;
}
var md = e => {
  let t = `home-metadata`;
  let {
    $t: n
  } = S();
  let {
    device: {
      userAgent: r
    }
  } = b();
  let i = h();
  let a = p();
  let {
    route: o,
    params: s
  } = u(e, i ?? ``) ?? {};
  let c = o;
  let l = dd({
    slug: s?.slug,
    view: a?.get(`view`),
    enabled: c === `/computer/a/:slug`
  });
  let d = fd({
    slug: s?.slug,
    skillId: a?.get(`skillId`),
    enabled: c === `/computer/skills/:slug`
  });
  let {
    firstResult: f
  } = Yr();
  let g = Wi();
  let _ = pd(c === `/computer/t/:slug` ? s?.slug : g === `computer` ? f?.context_uuid : undefined);
  let v = c === `/spaces/:slug/:threadSlug` || c === `/projects/:slug/:threadSlug` || c === `/spaces/:slug` || c === `/projects/:slug`;
  let y = c === `/projects/:projectUuid/channel` || c === `/projects/:projectUuid/sessions` || c === `/projects/:projectUuid/artifacts` ? s?.projectUuid : undefined;
  let x = v ? s?.slug : y;
  let {
    collection: C
  } = el({
    collectionSlug: x,
    reason: t,
    enabled: !!x
  });
  let {
    article: ee
  } = So();
  let w = sd(wc(i));
  let {
    query: {
      data: T
    }
  } = Xu({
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
      return pu({
        canonicalPathPrefix: `projects`,
        slug: s.slug,
        userAgent: r,
        collection: C
      });
    case `/page/:slug`:
      return mu({
        slug: s.slug,
        userAgent: r,
        articleSection: ee?.[0],
        audience: `in-app`
      });
    case `/academic`:
      return hu({
        userAgent: r
      });
    case `/discover`:
    case `/discover/:topic`:
      return vu({
        userAgent: r
      });
    case `/patents`:
      return gu({
        userAgent: r
      });
    case `/perplexify_me`:
      return _u({
        userAgent: r
      });
    case ce:
      return ju({
        userAgent: r,
        pathname: i,
        financeRouteData: w,
        $t: n
      });
    case `/cfo/:tab?`:
      return X({
        index: true,
        title: `Personal CFO`,
        userAgent: r
      });
    case `/discover/:topic/:slug`:
      return mu({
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
      return Mu({
        shortcut: T?.shortcut ?? undefined
      });
    case le:
    case `/computer/t/:slug`:
    case `/session/:slug`:
    case `/computer/tasks/:slug`:
      if (s.slug === `onboarding-neo`) {
        return X({
          index: false,
          userAgent: r
        });
      } else if (c !== `/computer/t/:slug` && g !== `computer`) {
        return lu({
          slug: s.slug ?? s.uuid,
          userAgent: r,
          firstEntity: g === `search` ? f : undefined,
          audience: `in-app`
        });
      } else {
        return X({
          index: false,
          title: _,
          description: nd(n),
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
        ...ad(`/automations`, n),
        userAgent: r
      });
    case `/computer/gallery/:slug`:
    case `/computer/gallery`:
    case `/computer/live/:slug?`:
      {
        let e = f?.thread_title || `Perplexity Computer`;
        if (s.slug) {
          return X({
            index: true,
            title: e,
            description: nd(n),
            imageURL: `https://www.perplexity.ai/api/og/computer/${s.slug}`,
            faviconHref: Y,
            userAgent: r
          });
        } else {
          return X({
            index: true,
            title: e,
            description: nd(n),
            imageURL: au,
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
        ...ad(`/artifacts`, n),
        userAgent: r
      });
    case `/computer/skills/:slug`:
      return Z({
        title: d,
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
        ...ad(`/plugins`, n),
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
        title: tu,
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/computer/a/:slug`:
      return Z({
        title: l,
        description: $(n),
        faviconHref: Y,
        userAgent: r
      });
    case `/library`:
      return X({
        index: true,
        title: nu,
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
        title: ru,
        userAgent: r
      });
    case `/projects`:
      return X({
        index: true,
        title: iu,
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
        ...ad(`/teammates`, n),
        imageURL: P(`teammates/og-v1.jpg`),
        video: {
          url: P(`teammates/launch-en-us-v1.mp4`),
          type: `video/mp4`,
          width: 1280,
          height: 720
        },
        canonicalURL: new URL(i, `https://www.perplexity.ai`).toString(),
        userAgent: r
      });
    case `/projects/:projectUuid/channel`:
    case `/projects/:projectUuid/sessions`:
    case `/projects/:projectUuid/artifacts`:
      return X({
        index: false,
        title: C?.title,
        faviconHref: eu,
        userAgent: r
      });
    case `/defend`:
    case `/defend/sources/:source_id`:
    case `/b/cloud-picker`:
    case `/onboarding-neo`:
    case `/guided-flows/:flowId`:
      return X({
        index: false,
        userAgent: r
      });
    default:
      m(c);
  }
};
var hd = t({
  Title: () => gd
});
var gd = k.memo(function () {
  let e = md(Ge);
  let t = qu(h() ?? ``);
  return <Bu metadata={t ?? e} />;
});
export { Qs as $, He as $a, Qe as $i, ra as $n, Ar as $r, Do as $t, Rc as A, Yt as Aa, $n as Ai, ha as An, ei as Ar, $o as At, gc as B, Tn as Ba, Ut as Bi, Qi as Bn, qr as Br, Jo as Bt, Yc as C, kt as Ca, Ft as Ci, za as Cn, ge as Co, si as Cr, gs as Ct, Fc as D, Ct as Da, mt as Di, wa as Dn, le as Do, ri as Dr, fs as Dt, Vc as E, St as Ea, ht as Ei, Aa as En, ce as Eo, ci as Er, _s as Et, Ac as F, xn as Fa, pt as Fi, da as Fn, Zr as Fr, rs as Ft, hc as G, at as Ga, gn as Gi, aa as Gn, zr as Gr, Uo as Gt, vc as H, Dn as Ha, zt as Hi, ea as Hn, Vr as Hr, qo as Ht, Oc as I, Mt as Ia, jt as Ii, Ji as In, Xr as Ir, os as It, dc as J, Gn as Ja, vt as Ji, Xi as Jn, Mr as Jr, Bo as Jt, mc as K, Xt as Ka, rn as Ki, Zi as Kn, Hr as Kr, zo as Kt, wc as L, gt as La, ln as Li, ia as Ln, Qr as Lr, Zo as Lt, Ic as M, cn as Ma, Pt as Mi, pa as Mn, ni as Mr, ts as Mt, Nc as N, sn as Na, Vn as Ni, ga as Nn, ti as Nr, cs as Nt, zc as O, Sn as Oa, Qt as Oi, Ta as On, ue as Oo, ii as Or, as as Ot, Mc as P, Cn as Pa, Lt as Pi, ta as Pn, Yr as Pr, is as Pt, ec as Q, Ve as Qa, $e as Qi, qi as Qn, wr as Qr, wo as Qt, Tc as R, it as Ra, un as Ri, na as Rn, Kr as Rr, Qo as Rt, Jc as S, At as Sa, vn as Si, Na as Sn, pe as So, oi as Sr, ws as St, Hc as T, xt as Ta, st as Ti, Ma as Tn, he as To, ui as Tr, hs as Tt, bc as U, wn as Ua, Ht as Ui, ua as Un, Ur, Vo as Ut, xc as V, kn as Va, Wt as Vi, ca as Vn, R as Vr, Ko as Vt, _c as W, En as Wa, hn as Wi, Yi as Wn, Wr, Ho as Wt, pc as X, qe as Xa, Ye as Xi, $i as Xn, I as Xr, Oo as Xt, uc as Y, Je as Ya, _t as Yi, oa as Yn, jr as Yr, Lo as Yt, fc as Z, P as Za, Xe as Zi, la as Zn, Cr as Zr, ko as Zt, el as _, Dt as _a, An as _i, Va as _n, Pe as _o, Ci as _r, Ts as _t, ru as a, bn as aa, lr as ai, yo as an, Be as ao, Li as ar, Gs as at, Qc as b, Tt as ba, tt as bi, Ja as bn, Ee as bo, hi as br, Os as bt, Vl as c, Kt as ca, tr as ci, Pa as cn, Ie as co, Ri as cr, Rs as ct, Ol as d, Zn as da, dn as di, Ba as dn, je as do, Mi as dr, Vs as dt, et as ea, br as ei, Eo as en, Ue as eo, Ui as er, H as et, jl as f, Wn as fa, fn as fi, Oa as fn, Ae as fo, Pi as fr, As as ft, rl as g, Ot as ga, Hn as gi, Wa as gn, De as go, Ei as gr, Ms as gt, il as h, Zt as ha, mn as hi, B as hn, Oe as ho, Oi as hr, Ns as ht, iu as i, yn as ia, ur as ii, So as in, N as io, Bi as ir, Us as it, Bc as j, on as ja, Nt as ji, ma as jn, $r as jr, es as jt, Lc as k, Jt as ka, $t as ki, _a as kn, de as ko, z as kr, V as kt, Fl as l, qt as la, ft as li, Ka as ln, Fe as lo, zi as lr, rc as lt, kl as m, Rt as ma, pn as mi, Ia as mn, Me as mo, ji as mr, Ps as mt, Ku as n, Gt as na, hr as ni, xo as nn, Ge as no, Wi as nr, nc as nt, Hl as o, tn as oa, F as oi, _o as on, ze as oo, Ii as or, Xs as ot, Ml as p, Un as pa, Bn as pi, Da as pn, Ne as po, Ni as pr, js as pt, lc as q, Kn as qa, an as qi, sa as qn, Nr as qr, Ro as qt, Bu as r, On as ra, fr as ri, bo as rn, Ke as ro, Gi as rr, Zs as rt, Wl as s, nn as sa, rr as si, Xa as sn, Le as so, Fi as sr, Ws as st, hd as t, Ze as ta, xr as ti, Co as tn, We as to, Ki as tr, qs as tt, Pl as u, Qn as ua, ot as ui, La as un, j as uo, Si as ur, ic as ut, Xc as v, yt as va, ct as vi, Ea as vn, ke as vo, Ti as vr, Es as vt, Uc as w, bt as wa, It as wi, Ya as wn, fe as wo, di as wr, Cs as wt, qc as x, wt as xa, _n as xi, Ga as xn, A as xo, ai as xr, Ds as xt, $c as y, Et as ya, en as yi, Fa as yn, Te as yo, bi as yr, ks as yt, Sc as z, rt as za, Bt as zi, fa as zn, Jr as zr, Yo as zt };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/spa-metadata__v2-e8JgV8AV.js.map