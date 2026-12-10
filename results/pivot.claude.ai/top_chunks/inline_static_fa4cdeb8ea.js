// Google add-ins load at /sheets|/docs|/slides; Office hosts load at root.
      // Skip office.js for the Google paths — when office.js detects "loaded
      // outside Office, in an iframe" it wedges subsequent module fetches.
      // NOTE: the path test below is a manual copy of GS_PATH_RE
      // (src/constants.ts — see the invariant note there); inline HTML cannot
      // import the constant, so keep the two in sync by hand.
      // document.write keeps the script synchronous-and-blocking for the Office
      // path; pathname survives reload, so the Google/Office split needs no cache.
      if (!/^\/(sheets|docs|slides)(\/|$)/.test(location.pathname)) {
        // Microsoft 365 government clouds (GCC, GCC High, DoD) each serve office.js
        // from their own CDN and Microsoft recommends loading it from there
        // (learn.microsoft.com/office/dev/add-ins/publish/government-cloud-guidance).
        // The FedStart manifest route puts ?officecdn=gcc|gcch|dod on the taskpane
        // URL (OFFICE_CDN_CLOUDS in src/server/dynamicManifest.ts; keep this table's
        // keys the same). The value is only ever a key into this table, never part
        // of the script URL, so anything else loads the public CDN. An in-app reload
        // drops the query string; src/manifestParams.ts saved the merged query + fragment
        // params as "?k=v&…" under one of the keys tried below (its OWN_KEY; keep in sync).
        // This script cannot tell which is this frame's. It skips a copy kept for a rollback
        // (its FOR_ROLLBACK), which any frame may have written last. Only officecdn is read here.
        // This script is not transpiled or polyfilled: stay within what
        // the oldest supported Office webview runs (ES2015, URLSearchParams).
        const officeJsByCloud = new Map([
          ["gcc", "https://appsforoffice.gcc.cdn.office.net/appsforoffice/lib/1/hosted/office.js"],
          ["gcch", "https://appsforoffice.gcch.cdn.office.net/appsforoffice/lib/1/hosted/office.js"],
          ["dod", "https://appsforoffice.dod.cdn.office.net/appsforoffice/lib/1/hosted/office.js"],
        ]);
        let loadSearch = location.search;
        if (!loadSearch) {
          try {
            const around = Array.from(location.ancestorOrigins || []);
            const all = Array.from(around.join(" "), (c) => c.charCodeAt(0).toString(16)).join("");
            const tails = all ? [`:${all}`, "", ":other"] : [""];
            loadSearch =
              tails
                .map((tail) => sessionStorage.getItem(`claude.manifest.params${tail}`))
                .find((copy) => copy && !new URLSearchParams(copy).has("for_rollback")) || "";
          } catch (error) {
            // Storage can be blocked in an embedded browser frame; office.js must still load.
            console.warn("office.js loader: cannot read sessionStorage, using the public CDN", error);
          }
        }
        const officeCloud = new URLSearchParams(loadSearch).get("officecdn");
        const officeJsUrl =
          officeJsByCloud.get(officeCloud) || "https://appsforoffice.microsoft.com/lib/1/hosted/office.js";
        // Office runs a keyboard shortcut or a ribbon button by a function's name. By default office.js
        // also looks for that name among the page's globals. Everything this add-in offers by name is
        // registered with associate() (last script below), so have office.js look nowhere else. Its host
        // scripts read the property and its loader reads the script tag's attribute: either is enough.
        window.useAssociatedActionsOnly = true;
        // The closing tag is split with ${} so the HTML parser doesn't see a literal
        // closing tag inside this script body (formatter unescapes <\/script>).
        const officeJsTag = `<script src="${officeJsUrl}" type="text/javascript" data-use-associated-actions-only="1">`;
        document.write(`${officeJsTag}</scr${"ipt>"}`);
      } else {
        // Declare the global so `Office?.onReady` etc. below short-circuit
        // instead of throwing ReferenceError on an undeclared identifier.
        window.Office = undefined;
      }