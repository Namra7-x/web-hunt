(() => {
    if (window.__headerNavigationInitialized) return;
    window.__headerNavigationInitialized = true;
    let cleanupHeaderSearch;
    const MOBILE_NAV_PERSIST_KEY = "mobile-nav:restore-open";

    const readPersistedMobileNavOpen = () => {
      try {
        return sessionStorage.getItem(MOBILE_NAV_PERSIST_KEY) === "true";
      } catch {
        return false;
      }
    };

    const setPersistedMobileNavOpen = (isOpen) => {
      try {
        if (isOpen) {
          sessionStorage.setItem(MOBILE_NAV_PERSIST_KEY, "true");
        } else {
          sessionStorage.removeItem(MOBILE_NAV_PERSIST_KEY);
        }
      } catch {}
    };

    function initializeMobileNavigation() {
      document.dispatchEvent(new CustomEvent("site-variant:apply"));

      const drawer = document.getElementById("drawer");
      const drawerButton = document.getElementById("header-drawer-button");

      if (
        !drawer ||
        !drawerButton ||
        drawer.dataset.mobileNavInitialized === "true"
      ) {
        return;
      }

      const navTabElements = Array.from(
        drawer.querySelectorAll("[data-mobile-nav-tab]")
      );
      const visibleNavTabElements = navTabElements.filter((tab) => !tab.hidden);
      const defaultSearchPlaceholder =
        drawer.dataset.defaultSearchPlaceholder || "Search the site";
      const defaultSearchScope = drawer.dataset.defaultSearchScope || "";
      const headerSearchOverlay = document.getElementById(
        "header-search-overlay"
      );
      const navLinkElements = Array.from(
        drawer.querySelectorAll("[data-mobile-nav-link]")
      );
      const tabPanels = Array.from(
        drawer.querySelectorAll("[data-mobile-nav-content]")
      );
      const isStarlightApiReferenceRoute =
        window.location.pathname === "/api/reference" ||
        window.location.pathname.startsWith("/api/reference/");
      const shouldRestoreDrawerOpen =
        matchMedia("(max-width: 63.999rem)").matches &&
        !isStarlightApiReferenceRoute &&
        readPersistedMobileNavOpen();

      const configuredDefaultTab = navTabElements.find(
        (tab) => tab.dataset.tabId === drawer.dataset.defaultTabId
      );
      let activeTabId =
        visibleNavTabElements.find((tab) => tab.dataset.isActive === "true")
          ?.dataset.tabId ||
        (!configuredDefaultTab?.hidden
          ? configuredDefaultTab?.dataset.tabId
          : undefined) ||
        visibleNavTabElements[0]?.dataset.tabId ||
        null;

      const updateSelectedOption = (tabId) => {
        let selectedLabel = "";
        let selectedPlaceholder = "";
        let selectedScope = "";

        navTabElements.forEach((tab) => {
          const isSelected = tab.dataset.tabId === tabId;
          tab.dataset.selected = isSelected ? "true" : "false";
          tab.setAttribute("aria-selected", isSelected ? "true" : "false");

          if (isSelected && !selectedLabel) {
            selectedLabel = tab.dataset.label || tab.textContent?.trim() || "";
          }

          if (isSelected && !selectedPlaceholder) {
            selectedPlaceholder = tab.dataset.searchPlaceholder || "";
          }

          if (isSelected && !selectedScope) {
            selectedScope = tab.dataset.searchScope || "";
          }
        });

        if (!selectedLabel && visibleNavTabElements[0]) {
          selectedLabel =
            visibleNavTabElements[0].dataset.label ||
            visibleNavTabElements[0].textContent?.trim() ||
            "";
        }

        if (!selectedPlaceholder && visibleNavTabElements[0]) {
          selectedPlaceholder =
            visibleNavTabElements[0].dataset.searchPlaceholder || "";
        }

        if (!selectedScope && visibleNavTabElements[0]) {
          selectedScope = visibleNavTabElements[0].dataset.searchScope || "";
        }

        const nextPlaceholder = selectedPlaceholder || defaultSearchPlaceholder;
        const nextScope = selectedScope || defaultSearchScope;
        const isReactSearch = (container) => {
          const provider = container
            ?.querySelector("[data-site-search-root]")
            ?.getAttribute("data-site-search-provider");
          return provider === "algolia";
        };
        const updatePlaceholder = (container) => {
          if (!container || isReactSearch(container)) return;
          const input = container.querySelector("[data-site-search-input]");
          if (input instanceof HTMLInputElement) {
            input.placeholder = nextPlaceholder;
          }
        };
        const updateScope = (container) => {
          if (!container || isReactSearch(container)) return;
          const target = container.querySelector("[data-site-search-root]");
          if (!target) return;
          target.setAttribute("data-scope", nextScope);
          target.dispatchEvent(new CustomEvent("site-search:update"));
        };
        updatePlaceholder(drawer);
        updatePlaceholder(headerSearchOverlay);
        updateScope(drawer);
        updateScope(headerSearchOverlay);
      };

      const activeVariantByTabId = new Map();

      const getTabLabel = (tabId) => {
        return (
          navTabElements.find((tab) => tab.dataset.tabId === tabId)?.dataset
            .label || ""
        );
      };

      const updatePanelBreadcrumb = (panel, tabId, contextLabel) => {
        const breadcrumb = panel.querySelector("[data-mobile-breadcrumb]");
        const parent = panel.querySelector("[data-mobile-breadcrumb-parent]");
        const childWrapper = panel.querySelector(
          "[data-mobile-breadcrumb-child-wrapper]"
        );
        const child = panel.querySelector("[data-mobile-breadcrumb-child]");
        const contextOptions = panel.querySelector(
          "[data-mobile-context-options]"
        );

        if (contextOptions) {
          contextOptions.dataset.contextActive = contextLabel
            ? "true"
            : "false";
        }

        if (!breadcrumb || !parent || !childWrapper || !child) {
          return;
        }

        const tabLabel = getTabLabel(tabId);
        parent.textContent = tabLabel;

        if (!contextLabel) {
          breadcrumb.setAttribute("hidden", "true");
          childWrapper.setAttribute("hidden", "true");
          child.textContent = "";
          return;
        }

        breadcrumb.removeAttribute("hidden");
        childWrapper.removeAttribute("hidden");
        child.textContent = contextLabel;
      };

      const selectVariantForPanel = (panel, tabId, variantId) => {
        if (!variantId) {
          updatePanelBreadcrumb(panel, tabId, "");
          return;
        }

        const contextOptions = Array.from(
          panel.querySelectorAll("[data-mobile-context-option]")
        );
        if (
          contextOptions.some(
            (option) => option.dataset.contextId === variantId && option.hidden
          )
        ) {
          variantId =
            contextOptions.find((option) => !option.hidden)?.dataset
              .contextId ?? variantId;
        }
        const contextSelects = Array.from(
          panel.querySelectorAll("[data-mobile-context-select]")
        );
        let selectedContextLabel = "";

        contextOptions.forEach((option) => {
          const isSelected = option.dataset.contextId === variantId;
          option.dataset.selected = isSelected ? "true" : "false";
          if (isSelected) {
            selectedContextLabel = option.dataset.contextLabel || "";
          }
        });

        contextSelects.forEach((select) => {
          select.dataset.value = variantId;
          select.dispatchEvent(
            new CustomEvent("mobile-context-select-sync", {
              detail: { value: variantId },
            })
          );
        });

        const variantSections = Array.from(
          panel.querySelectorAll("[data-mobile-nav-variant-content]")
        );
        variantSections.forEach((section) => {
          const isSelected = section.dataset.variantId === variantId;
          if (isSelected) {
            section.removeAttribute("hidden");
          } else {
            section.setAttribute("hidden", "true");
          }
        });

        updatePanelBreadcrumb(panel, tabId, selectedContextLabel);
        activeVariantByTabId.set(tabId, variantId);
      };

      const activateTab = (tabId) => {
        if (!tabId) return;
        activeTabId = tabId;
        updateSelectedOption(tabId);

        if (drawer.classList.contains("open")) {
          const selectedTab = navTabElements.find(
            (tab) => tab.dataset.tabId === tabId
          );
          window.requestAnimationFrame(() => {
            selectedTab?.scrollIntoView({
              block: "nearest",
              inline: "nearest",
            });
          });
        }

        tabPanels.forEach((panel) => {
          const panelTabId = panel.getAttribute("data-tab-id");
          const isActive = panelTabId === tabId;
          if (isActive) {
            panel.removeAttribute("hidden");
            const defaultVariantId = panel.getAttribute(
              "data-default-variant-id"
            );
            const nextVariantId =
              activeVariantByTabId.get(tabId) ||
              defaultVariantId ||
              panel.querySelector("[data-mobile-nav-variant-content]")?.dataset
                .variantId ||
              "";
            selectVariantForPanel(panel, tabId, nextVariantId);
          } else {
            panel.setAttribute("hidden", "true");
          }
        });
      };

      const closeDrawer = () => {
        drawer.classList.remove("open");
        drawerButton.classList.remove("open");
        drawerButton.setAttribute("aria-expanded", "false");
        setPersistedMobileNavOpen(false);
      };

      const openDrawer = () => {
        drawer.classList.add("open");
        drawerButton.classList.add("open");
        drawerButton.setAttribute("aria-expanded", "true");
        if (activeTabId) {
          activateTab(activeTabId);
        }
      };

      const toggleDrawer = () => {
        if (drawer.classList.contains("open")) {
          closeDrawer();
        } else {
          openDrawer();
        }
      };

      const handleTabSelection = (tab) => {
        const hasNav = tab.dataset.hasNav === "true";
        const href = tab.dataset.href;
        const tabId = tab.dataset.tabId;

        if (!tabId) {
          return;
        }

        if (!hasNav && href) {
          setPersistedMobileNavOpen(true);
          window.location.href = href;
          return;
        }

        activateTab(tabId);
      };

      drawerButton.addEventListener("click", toggleDrawer);

      navTabElements.forEach((tab) => {
        tab.addEventListener("click", () => {
          handleTabSelection(tab);
        });

        tab.addEventListener("keydown", (event) => {
          if (!visibleNavTabElements.length) return;

          const currentIndex = visibleNavTabElements.indexOf(tab);

          if (event.key === "ArrowRight") {
            event.preventDefault();
            const nextIndex = (currentIndex + 1) % visibleNavTabElements.length;
            visibleNavTabElements[nextIndex]?.focus();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            const prevIndex =
              (currentIndex - 1 + visibleNavTabElements.length) %
              visibleNavTabElements.length;
            visibleNavTabElements[prevIndex]?.focus();
          } else if (event.key === "Home") {
            event.preventDefault();
            visibleNavTabElements[0]?.focus();
          } else if (event.key === "End") {
            event.preventDefault();
            visibleNavTabElements[visibleNavTabElements.length - 1]?.focus();
          } else if (
            event.key === "Enter" ||
            event.key === " " ||
            event.key === "Space" ||
            event.key === "Spacebar"
          ) {
            event.preventDefault();
            handleTabSelection(tab);
          } else if (event.key === "Escape") {
            event.preventDefault();
            closeDrawer();
            drawerButton.focus();
          }
        });
      });

      tabPanels.forEach((panel) => {
        const tabId = panel.getAttribute("data-tab-id") || "";
        const contextOptions = Array.from(
          panel.querySelectorAll("[data-mobile-context-option]")
        );

        contextOptions.forEach((option) => {
          option.addEventListener("click", () => {
            const contextHref = option.dataset.contextHref;
            if (
              contextHref &&
              contextHref.startsWith("/api/reference") &&
              tabId
            ) {
              closeDrawer();
              window.location.href = contextHref;
              return;
            }

            const variantId = option.dataset.contextId;
            if (!variantId || !tabId) {
              return;
            }

            selectVariantForPanel(panel, tabId, variantId);
          });
        });

        const contextSelects = Array.from(
          panel.querySelectorAll("[data-mobile-context-select]")
        );
        contextSelects.forEach((select) => {
          select.addEventListener("mobile-context-select-change", (event) => {
            if (!(event instanceof CustomEvent) || !tabId) {
              return;
            }

            const variantId = event.detail?.value;
            if (typeof variantId !== "string") {
              return;
            }

            selectVariantForPanel(panel, tabId, variantId);
          });
        });
      });

      navLinkElements.forEach((link) => {
        link.addEventListener("click", () => {
          closeDrawer();
        });
      });

      const mobileSearch = drawer.querySelector("[data-mobile-search]");
      mobileSearch?.addEventListener("click", (event) => {
        const target = event.target;
        if (target instanceof Element) {
          const anchor = target.closest("a[href]");
          if (anchor) {
            closeDrawer();
          }
        }
      });

      mobileSearch?.addEventListener("focusin", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || target.type !== "text") {
          return;
        }
        closeDrawer();
        window.requestAnimationFrame(() => {
          if (document.activeElement === target) {
            target.blur();
          }
          document.dispatchEvent(
            new CustomEvent("header:open-search", {
              detail: {
                trigger: target,
                variant: "mobile",
              },
            })
          );
        });
      });

      drawer.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !event.defaultPrevented) {
          closeDrawer();
          drawerButton.focus();
        }
      });

      drawer.dataset.mobileNavInitialized = "true";
      if (activeTabId) {
        activateTab(activeTabId);
      }

      if (shouldRestoreDrawerOpen) {
        openDrawer();
        setPersistedMobileNavOpen(false);
      }
    }

    function initializeHeaderSearch() {
      const overlay = document.getElementById("header-search-overlay");
      if (!overlay) {
        cleanupHeaderSearch?.();
        cleanupHeaderSearch = undefined;
        return;
      }

      const getSearchButtons = () =>
        Array.from(document.querySelectorAll("[data-header-search-button]"));

      const closeButtons = overlay.querySelectorAll(
        "[data-header-search-close]"
      );
      const dismissTarget = overlay.querySelector(
        "[data-header-search-dismiss]"
      );
      const panel = overlay.querySelector("[data-header-search-panel]");
      const overlayMobileClass = "header-search-overlay--mobile";
      const panelMobileClass = "header-search-panel--mobile";
      let lastTrigger = null;
      let lastVariant = null;

      const setExpandedState = (isOpen) => {
        const expanded = isOpen ? "true" : "false";
        getSearchButtons().forEach((button) => {
          button.setAttribute("aria-expanded", expanded);
          button.setAttribute("data-active", expanded);
        });
        overlay.dataset.open = expanded;
        overlay.setAttribute("aria-hidden", isOpen ? "false" : "true");
      };

      const focusSearchInput = () => {
        window.requestAnimationFrame(() => {
          const input = overlay.querySelector("[data-site-search-input]");
          if (input) {
            input.focus();
            input.select();
          }
        });
      };

      const openOverlay = (trigger, options = {}) => {
        lastTrigger = trigger ?? document.activeElement;
        const variant = options.variant ?? null;
        lastVariant = typeof variant === "string" ? variant : null;
        overlay.classList.remove("hidden");
        overlay.classList.add("flex");
        const isMobileVariant = lastVariant === "mobile";
        if (isMobileVariant) {
          overlay.dataset.variant = "mobile";
        } else {
          delete overlay.dataset.variant;
        }
        overlay.classList.toggle(overlayMobileClass, isMobileVariant);
        panel?.classList.toggle(panelMobileClass, isMobileVariant);
        document.documentElement.classList.add("has-header-search-open");
        setExpandedState(true);
        focusSearchInput();
      };

      const closeOverlay = () => {
        overlay.classList.add("hidden");
        overlay.classList.remove("flex");
        document.documentElement.classList.remove("has-header-search-open");
        overlay.classList.remove(overlayMobileClass);
        panel?.classList.remove(panelMobileClass);
        delete overlay.dataset.variant;
        setExpandedState(false);
        if (lastTrigger instanceof HTMLElement) {
          if (
            lastVariant === "mobile" &&
            typeof lastTrigger.blur === "function"
          ) {
            lastTrigger.blur();
          } else if (lastVariant !== "mobile") {
            lastTrigger.focus();
          }
        }
        lastTrigger = null;
        lastVariant = null;
      };

      const bindSearchButtons = () => {
        getSearchButtons().forEach((button) => {
          if (button.dataset.searchButtonInitialized === "true") {
            return;
          }

          button.addEventListener("click", (event) => {
            event.preventDefault();
            openOverlay(button);
          });

          button.dataset.searchButtonInitialized = "true";
        });
      };

      if (overlay.dataset.searchInitialized !== "true") {
        cleanupHeaderSearch?.();
        closeButtons.forEach((button) => {
          button.addEventListener("click", () => {
            closeOverlay();
          });
        });

        overlay.addEventListener("click", (event) => {
          if (event.target === overlay) {
            closeOverlay();
          }
        });

        dismissTarget?.addEventListener("click", closeOverlay);

        const handleKeydown = (event) => {
          const key = "key" in event ? event.key : undefined;
          const isShortcut =
            !!key &&
            key.toLowerCase() === "k" &&
            (event.metaKey || event.ctrlKey);

          if (isShortcut) {
            event.preventDefault();
            const buttons = getSearchButtons();
            openOverlay(
              buttons.find((button) => button.getClientRects().length) ?? null
            );
            return;
          }

          if (key === "Escape" && overlay.dataset.open === "true") {
            event.preventDefault();
            closeOverlay();
          }
        };

        document.addEventListener("keydown", handleKeydown);

        const handleOpenSearch = (event) => {
          const detail =
            event instanceof CustomEvent && typeof event.detail === "object"
              ? event.detail
              : {};
          const trigger =
            detail && detail.trigger instanceof HTMLElement
              ? detail.trigger
              : null;
          openOverlay(trigger, detail);
        };

        const handleBeforeSwap = () => {
          if (overlay.dataset.open === "true") {
            closeOverlay();
          }
        };

        document.addEventListener("header:open-search", handleOpenSearch);
        document.addEventListener("astro:before-swap", handleBeforeSwap);
        cleanupHeaderSearch = () => {
          document.removeEventListener("keydown", handleKeydown);
          document.removeEventListener("header:open-search", handleOpenSearch);
          document.removeEventListener("astro:before-swap", handleBeforeSwap);
        };

        overlay.dataset.searchInitialized = "true";
      }

      bindSearchButtons();
    }

    const handleAfterSwap = () => {
      initializeMobileNavigation();
      window.requestAnimationFrame(() => {
        initializeHeaderSearch();
      });
    };

    document.addEventListener("astro:after-swap", handleAfterSwap);
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", handleAfterSwap, {
        once: true,
      });
    } else {
      handleAfterSwap();
    }
  })();