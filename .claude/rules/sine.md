---
paths:
  - "core/preferences.json"
  - "core/chrome.css"
  - "core/userContent.css"
  - "core/src/content/sine/**"
  - "core/src/compat/**"
  - "enhanced/**"
  - "theme.json"
  - "components.json"
---

# Sine 2.3

Read in its code (2.3.4.1c).

## Install and update

- Install and update always download the whole repository zip. With two
  `theme.json` in the repository and a `/tree/<branch>/<folder>` URL, Sine keeps
  only that folder and strips the prefix from `style` and `preferences`, never
  from `scripts` keys. `user/repo/folder` (without `/tree/`) fails.
- Entry points are found by name: files ending in `chrome.css` /
  `userChrome.css`, `userContent.css`, `preferences.json`; on a tie the
  `theme.json` path wins. No file under `src/` may end in those names.
- Updates only compare `updatedAt` (full ISO time; `version` is ignored), fetched
  from the `theme.json` at the stored `homepage`.
- Mod CSS is `@import`ed into `sine-mods/chrome.css` / `content.css` in sorted
  id order (`Zen-Fluent` before `Zen-Fluent-Enhanced`, and before every
  lowercase id).
- `modules` (homepages) installs missing dependencies; no version constraint.
- To test an update without pushing, rewind `updatedAt` in
  `sine-mods/mods.json`, then `updateMods("manual")`. Sine only reads `main`: a
  release tagged on another branch does not reach users until it is merged.
- Sine's store (`sineorg/store`, read 2026-11-11): no written rules. A
  submission is an issue titled `[add-theme]: ` with the mod's GitHub
  address (`/tree/<branch>/<folder>` accepted); a workflow reads its
  `theme.json` (`id`, `name`, `author`) and opens a pull request a
  maintainer reviews. The store keeps its own zip of each mod at a pinned
  commit (`mods/<id>/mod.zip`), and a mod installed from it
  (`origin: "store"`) updates from the store's `marketplace.json`, not from
  its homepage: each version waits for a store pull request. Optional `ai`
  field in `theme.json` (`no`, `partial`, `yes`). Neither mod is listed.

## Settings

- A checkbox's `defaultValue` is written to the pref only when Sine builds the
  mod's settings (`applyCheckbox` in `preferences.sys.mjs`): until the user
  opens them, the pref is missing. Enhanced features read it with their
  `default` (checked against `enhanced/preferences.json`).
- String settings: Sine rebuilds their `:root` variables when the preference
  changes through its dialog, not when a script sets it (in tests, set the
  variable too).
- Sine `string` setting: Sine sets `--<preference with dashes>` on `:root` of
  chrome windows only (not in `about:` pages); type the value with `@property`
  so an invalid entry has a fallback. Each rebuild adds an adopted sheet without
  removing the old ones: a cleared preference keeps its last variable until a
  restart (in tests, filter `document.adoptedStyleSheets`).
- Sine 2.3: card `.sineItem`, settings in `dialog.sineItemPreferenceDialog`
  (separator = `vbox:has(> hr)` + `.separator-label`, `hbox` rows,
  `.sineItemPreferenceCheckbox` checkboxes). Zen panes:
  `groupbox[data-category^="paneZen"]`.
- Sine row: `id` = property with dots turned into dashes (case kept),
  `tooltiptext` = property. `~…~` in a label becomes `<u>` (grey description).
  `"placeholder": false` drops the "None" item (value `""`) from dropdowns.
  Space on a Sine checkbox is never saved (Sine only listens to `click` on the
  `hbox`): the inner checkbox changes alone, hence a group opened for the
  session. The dialog is built when the page loads (reload `about:preferences`
  to read `core/preferences.json` again; changing `#` is not enough).
- Sine only applies a setting's `conditions` on the first preference change, not
  when the dialog opens (`setupPrefObserver` runs before the row is in the
  page): hide the row in CSS (`core/src/content/sine/settings-groups.css`,
  `@media not (-moz-pref(...))`).

## Scripts and pages

- JavaScript: `scripts` map with `include`; scripts from a mod outside the store
  only run with `sine.allow-unsafe-js`. No per-script toggle (scripts follow the
  mod), and every JS rebuild runs the scripts again: guard and clean up. A
  `.uc.js` is rerun on a rebuild only after the callback it gave to
  `window.addUnloadListener` (keyed on the calling file) ran; without one Sine
  skips it. Enhanced features go through `enhanced/scripts/lib/zf-feature.sys.mjs`
  (`enhanced/scripts/README.md`).
- Sine reruns every script after an install or a toggle: a feature's
  clean-up runs, then its new start. `settings-page.uc.js` remembers the
  shown section across that (`rememberSection` in `zf-settings.sys.mjs`).
- A profile mod cannot run code in web pages: `ChromeUtils.registerWindowActor`
  with a `chrome://sine/...` module registers, but `getActor` in a
  `webIsolated` tab throws "doesn't match remote type" (any `remoteTypes`),
  as for Sine's own content actor. A page's `theme-color` or DOM is out of
  reach; the chrome only has the tab's icon, title and URL, and the page's
  pixels: `browser.browsingContext.currentWindowGlobal.drawSnapshot(rect,
scale, bg)` gives an ImageBitmap (Enhanced's site color reads the top strip).
- The style sheet service does reach web pages: `loadAndRegisterSheet` of a
  `chrome://sine/...` sheet applies in web content processes (checked on
  Zen 1.24b, `lib/zf-sheets.sys.mjs`), and in chrome windows too: scope it
  with `@-moz-document`. An agent sheet only replaces the browser's
  defaults (a page's CSS wins). A PDF's page keeps the PDF's URL: recognize
  pdf.js by its markup (`#outerContainer`).
- Sine: its content sheet is not injected into web pages (actor
  `SineUserContent` refused for `webIsolated`), only into `about:` pages.
