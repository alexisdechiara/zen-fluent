// Zen Fluent Enhanced: installs the browser extensions Zen Fluent suggests.
//
// The list is enhanced/settings/extensions.json. Nothing of an extension is
// kept in the mod: a click on Install downloads its current version from
// addons.mozilla.org, through Firefox's own installer, the way about:addons
// installs a recommended add-on. Firefox checks its signature and asks for
// its permissions; nothing is installed before the user says Add. Nothing is
// requested from addons.mozilla.org before that click. The settings page and
// the welcome tour use it.

const { AddonManager } = ChromeUtils.importESModule(
  "resource://gre/modules/AddonManager.sys.mjs",
);

const LIST =
  "chrome://sine/content/Zen-Fluent-Enhanced/settings/extensions.json";
const AMO = "https://addons.mozilla.org/firefox";

/** The suggested extensions, [] when the list cannot be read. */
export async function suggestedExtensions() {
  try {
    return (await (await fetch(LIST)).json()).extensions ?? [];
  } catch (error) {
    console.error("[Zen Fluent] extensions.json cannot be read", error);
    return [];
  }
}

export const extensionPage = (extension) => `${AMO}/addon/${extension.slug}/`;

/**
 * @param {{id: string}} extension
 * @returns {Promise<"none"|"off"|"on">} Missing, installed but off, or on.
 */
export async function extensionState({ id }) {
  const addon = await AddonManager.getAddonByID(id);
  return !addon ? "none" : addon.isActive ? "on" : "off";
}

/** Turns an installed extension on again. */
export async function enableExtension({ id }) {
  await (await AddonManager.getAddonByID(id))?.enable();
}

/**
 * Calls `changed` when an extension is installed, removed, or turned on or
 * off, here or elsewhere. Returns the function that stops it.
 */
export function watchExtensions(changed) {
  const listener = {
    onInstalled: changed,
    onUninstalled: changed,
    onEnabled: changed,
    onDisabled: changed,
  };
  AddonManager.addAddonListener(listener);
  return () => AddonManager.removeAddonListener(listener);
}

// Firefox shows one permission request per tab, a second one replacing the
// first: the installs wait for each other
let queue = Promise.resolve();

/**
 * Installs an extension, Firefox's permission request showing in `win`.
 *
 * @param {Window} win - A browser window.
 * @param {{id: string, slug: string}} extension
 * @returns {Promise<"installed"|"canceled"|"failed">}
 */
export function installExtension(win, extension) {
  const result = queue.then(() => install(win, extension));
  queue = result;
  return result;
}

async function install(win, { id, slug }) {
  const browser = win.gBrowser.selectedBrowser;
  try {
    const request = await AddonManager.getInstallForURL(
      `${AMO}/downloads/latest/${slug}/latest.xpi`,
      { telemetryInfo: { source: "amo" } },
    );
    return await new Promise((resolve) => {
      let wrong = false;
      const done = (result) => () => {
        request.removeListener(listener);
        resolve(wrong ? "failed" : result);
      };
      const listener = {
        // Another add-on behind that address: not the one the user chose
        onDownloadEnded: () => {
          if (request.addon?.id !== id) {
            wrong = true;
            request.cancel();
            // Firefox leaves its progress panel open for a canceled install
            win.PopupNotifications.getNotification(
              "addon-progress",
              browser,
            )?.remove();
          }
        },
        onDownloadCancelled: done("canceled"),
        onDownloadFailed: done("failed"),
        onInstallCancelled: done("canceled"),
        onInstallFailed: done("failed"),
        onInstallEnded: done("installed"),
      };
      request.addListener(listener);
      AddonManager.installAddonFromWebpage(
        "application/x-xpinstall",
        browser,
        Services.scriptSecurityManager.getSystemPrincipal(),
        request,
      );
    });
  } catch (error) {
    console.error(`[Zen Fluent] ${slug} could not be installed`, error);
    return "failed";
  }
}
