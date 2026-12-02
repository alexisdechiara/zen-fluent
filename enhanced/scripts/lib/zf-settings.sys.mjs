// Zen Fluent Enhanced: about:zen-fluent, Zen Fluent's settings page.
//
// The page is enhanced/settings/settings.html, served under about:zen-fluent
// by an about: module registered in the parent process, and shown in the Zen
// Fluent pane of Zen's settings (scripts/settings-page.uc.js). Without
// URI_CAN_LOAD_IN_CHILD it loads in the parent with the system principal,
// so its script reads and writes prefs directly. The module stays
// registered while at least one window runs the settings-page feature
// (useAboutPage() counts them).

export const SETTINGS_URL = "about:zen-fluent";
const PAGE = "chrome://sine/content/Zen-Fluent-Enhanced/settings/settings.html";
const CID = Components.ID("{7c3f0a52-94d1-4f6b-a1c8-2e5b9d0f4a63}");
const CONTRACT = "@mozilla.org/network/protocol/about;1?what=zen-fluent";

const aboutModule = {
  QueryInterface: ChromeUtils.generateQI(["nsIAboutModule"]),
  newChannel(uri, loadInfo) {
    const channel = Services.io.newChannelFromURIWithLoadInfo(
      Services.io.newURI(PAGE),
      loadInfo,
    );
    channel.originalURI = uri;
    return channel;
  },
  getURIFlags() {
    return (
      Ci.nsIAboutModule.ALLOW_SCRIPT | Ci.nsIAboutModule.IS_SECURE_CHROME_UI
    );
  },
  getChromeURI() {
    return Services.io.newURI(PAGE);
  },
};

const factory = {
  QueryInterface: ChromeUtils.generateQI(["nsIFactory"]),
  createInstance(iid) {
    return aboutModule.QueryInterface(iid);
  },
};

let users = 0;

/**
 * Registers about:zen-fluent until the returned function is called.
 *
 * @returns {() => void} Releases this window's use of the page.
 */
export function useAboutPage() {
  const registrar = Components.manager.QueryInterface(Ci.nsIComponentRegistrar);
  if (users++ === 0 && !registrar.isCIDRegistered(CID)) {
    registrar.registerFactory(CID, SETTINGS_URL, CONTRACT, factory);
  }
  let released = false;
  return () => {
    if (released) {
      return;
    }
    released = true;
    if (--users === 0 && registrar.isCIDRegistered(CID)) {
      registrar.unregisterFactory(CID, factory);
    }
  };
}

/** Zen's settings window service (Zen 1.25), or null where Zen has none. */
function zenSettings() {
  try {
    return ChromeUtils.importESModule(
      "resource:///modules/zen/settings/ZenSettings.sys.mjs",
    ).ZenSettings;
  } catch {
    return null;
  }
}

/**
 * Whether Zen has its own settings window (Zen 1.25): Zen Fluent's settings
 * and Sine's mods then live there, not in about:preferences.
 *
 * @returns {boolean}
 */
export function hasSettingsWindow() {
  return zenSettings() !== null;
}

// Zen opens its settings window at a fixed size ("dialog,resizable=no"):
// while a window runs the settings-page feature, Zen's open() opens it as
// a window that can be resized and maximized (settings-window.uc.js keeps
// its size). The same window, URL and arguments as Zen's own open().
let resizeUsers = 0;
let zenOpen = null;
export function resizableSettingsWindow() {
  const zen = zenSettings();
  if (!zen || typeof zen.open !== "function") {
    return () => {};
  }
  if (resizeUsers++ === 0) {
    zenOpen = Object.hasOwn(zen, "open") ? zen.open : null;
    const original = zen.open;
    zen.open = function (pane) {
      if (this.window || !this.windowURL) {
        return original.call(this, pane);
      }
      const args = Cc["@mozilla.org/array;1"].createInstance(
        Ci.nsIMutableArray,
      );
      if (pane) {
        const arg = Cc["@mozilla.org/supports-string;1"].createInstance(
          Ci.nsISupportsString,
        );
        arg.data = pane;
        args.appendElement(arg);
      }
      return Services.ww.openWindow(
        Services.wm.getMostRecentWindow("navigator:browser"),
        this.windowURL,
        "_blank",
        "chrome,centerscreen,dialog=no,resizable",
        args,
      );
    };
  }
  let undone = false;
  return () => {
    if (undone) {
      return;
    }
    undone = true;
    if (--resizeUsers === 0) {
      if (zenOpen) {
        zen.open = zenOpen;
      } else {
        delete zen.open;
      }
      zenOpen = null;
    }
  };
}

/**
 * Opens the Zen Fluent pane of Zen's settings: in Zen's settings window
 * where Zen has one, otherwise in the settings tab (about:preferences), a
 * new one if there is none: the settings' one home (the page above is its
 * content).
 *
 * @param {Window} win - A browser window.
 * @param {string} [section] - A page of the settings, e.g. "tabs".
 */
export function openSettings(win, section = "") {
  // Zen 1.25: Zen's own settings window, on its Zen Fluent pane
  // (scripts/settings-window.uc.js)
  const zen = zenSettings();
  if (zen) {
    const open = zen.window;
    if (open?.zfShowSettings) {
      open.zfShowSettings(section);
      open.focus();
      return;
    }
    if (!open) {
      zen.open(`zen-fluent${section ? `:${section}` : ""}`);
      return;
    }
  }
  const url = `about:preferences#zenFluent${section ? `-${section}` : ""}`;
  win.switchToTabHavingURI(url, true, {
    ignoreFragment: "whenComparingAndReplace",
    triggeringPrincipal: Services.scriptSecurityManager.getSystemPrincipal(),
  });
}

// The section a settings page showed when Sine ran the scripts again (an
// install, a mod turned on or off): the next run of settings-page.uc.js
// shows it again instead of leaving Zen's settings on another pane
const returns = new WeakMap();
export function rememberSection(doc, section) {
  returns.set(doc, section);
}
export function takeSection(doc) {
  const section = returns.get(doc) ?? null;
  returns.delete(doc);
  return section;
}
