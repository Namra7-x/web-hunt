// Hybrid architecture: HTML handles Office.js keyboard shortcuts to avoid React SPA conflicts
      // NOTE: This could be incorrect as the task pane might already be open, but there's no easy way to detect initial state
      let isTaskpaneVisible = false;

      // typeof guard — `Office?.` does not catch ReferenceError when office.js
      // failed to load (enterprise proxy / Chrome Private Network Access). The
      // SPA still mounts via the module script above; this block is host-only.
      if (typeof Office !== "undefined") Office.onReady(() => {
        // Listen for visibility changes (handles manual close via X button)
        if (Office?.addin?.onVisibilityModeChanged) {
          Office.addin.onVisibilityModeChanged((args) => {
            isTaskpaneVisible = args.visibilityMode === "Taskpane";
            if (!isTaskpaneVisible) window.dispatchEvent(new Event("claude-pane-hidden"));
          });
        }

        // Register keyboard shortcuts
        if (Office?.actions?.associate) {
          Office.actions.associate("ShowTaskpane", (event) => {
            // Call event.completed() to prevent React SPA blocking
            if (event?.completed) {
              event.completed();
            }

            // Count the press here, before Office can refuse the show or hide below. The flag is
            // for a press made before client.tsx has loaded, when nothing hears the event.
            window.claudeShortcutPressed = true;
            window.dispatchEvent(new Event("claude-shortcut-pressed"));

            // Toggle the visibility state
            isTaskpaneVisible = !isTaskpaneVisible;

            if (isTaskpaneVisible) {
              // Show task pane
              return Office.addin?.showAsTaskpane()
                .then(() => {
                  // Send message to React app about opening
                  window.postMessage({
                    type: 'KEYBOARD_SHORTCUT_TRIGGERED',
                    action: 'ShowTaskpane'
                  }, '*');
                })
                .catch((error) => {
                  return error.code;
                });
            } else {
              // Hide task pane
              return Office.addin?.hide()
                .then(() => {
                  // Send message to React app about closing
                  window.postMessage({
                    type: 'KEYBOARD_SHORTCUT_TRIGGERED',
                    action: 'HideTaskpane'
                  }, '*');
                })
                .catch((error) => {
                  return error.code;
                });
            }
          });
        }
      });