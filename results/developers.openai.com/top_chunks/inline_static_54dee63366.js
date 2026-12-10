(function(){const siteVariantDomains = [{"id":"chatgpt-docs","domains":["learn.chatgpt.com","learn.chatgpt-staging.com","learn-chatgpt-preview.localhost"]}];
const forcedSiteVariantId = undefined;
const siteVariantQueryParam = "site_variant";
const chatGptSiteVariant = "chatgpt";
const chatGptDocsVariantId = "chatgpt-docs";
const developersOpenAiHostname = "developers.openai.com";

  (() => {
    const hostname = window.location.hostname.toLowerCase().replace(/\.$/, "");
    const queryVariant =
      hostname !== developersOpenAiHostname &&
      new URLSearchParams(window.location.search).get(siteVariantQueryParam) ===
        chatGptSiteVariant
        ? chatGptDocsVariantId
        : undefined;
    const hostnameVariant = siteVariantDomains.find((variant) =>
      variant.domains.some(
        (domain) => domain.toLowerCase().replace(/\.$/, "") === hostname
      )
    )?.id;
    const activeVariantId =
      forcedSiteVariantId || hostnameVariant || queryVariant;

    if (forcedSiteVariantId) {
      document.documentElement.dataset.siteVariantForced = forcedSiteVariantId;
    } else {
      delete document.documentElement.dataset.siteVariantForced;
    }

    if (activeVariantId) {
      document.documentElement.dataset.siteVariant = activeVariantId;
    } else {
      delete document.documentElement.dataset.siteVariant;
    }
  })();
})();