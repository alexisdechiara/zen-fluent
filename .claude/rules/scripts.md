---
paths:
  - "enhanced/scripts/**"
  - "enhanced/l10n/**"
  - "enhanced/settings/compatible-mods.json"
  - "core/src/compat/**"
  - "scripts/check-mods.mjs"
---

# Enhanced's scripts and other mods

## Browser APIs

- Firefox has no `Services.search`: import `SearchService` from
  `moz-src:///toolkit/components/search/SearchService.sys.mjs`.
- Every compact mode toggle writes `zen.view.compact.enable-at-startup`: toggle
  one window with `enhanced/scripts/lib/zf-compact.sys.mjs`.
- Firefox's tab notes (`browser.tabs.notes.enabled`), AI controls page
  (`browser.preferences.aiControls`) and sidebar chatbot (`browser.ml.chat.*`)
  are off in Zen but work once turned on. Zen has no tab inactivity timer
  (`zen.tab-unloader.*` is a leftover).
- `OpenBrowserWindow({ zenSyncedWindow: false })` opens an unsynced window.
- Ctrl+Tab handlers (tabbox, Firefox's ctrlTab) are system-group listeners that
  skip a `defaultPrevented` event. Enhanced's shortcuts: Ctrl+Alt+Shift+K, Z, P,
  N, W, O (F: the settings page).
- HTML elements of a chrome page have no `ownerGlobal`: use
  `ownerDocument.defaultView`.
- Zen's welcome (`ZenStartup.mjs`) is skipped headless (it sets
  `zen.welcome-screen.seen`): test with `Services.scriptloader.loadSubScript(
"chrome://browser/content/zen-components/ZenWelcome.mjs", window)`. It
  sets `zen-welcome-stage` on the root until it ends, then fades the
  window in; `gZenUIManager.motion` is its motion library (Motion's
  `animate`, springs, `stagger`). Its screens and the toolbars are
  `-moz-window-dragging: drag`: an overlay's clickable parts need `no-drag`,
  or Windows takes the first click to move the window (a second click
  reaches the button). `getComputedStyle` does not show that property:
  read it with `InspectorUtils.getMatchingCSSRules`.

## French interface

- Enhanced's French interface (`lib/zf-l10n.sys.mjs`): a dictionary keyed
  by the English text, applied to the settings page DOM and to `zf-`
  elements of the browser windows; user names take `translate="no"`. Two
  UI texts with one English wording and two French ones must differ in
  English ("Installed" button, "Installed mods" section). Test with
  `intl.locale.requested` = `fr` (Zen ships `fr`); the root's `lang`
  follows (`:lang(fr)` works in chrome CSS).
- Zen ships `fr/browser/zen-settings.ftl` empty and a few messages missing
  elsewhere: Enhanced's Fluent source (`enhanced/l10n/fr/browser/`) holds them,
  read after Zen's file. A window's first translation does not reach that
  source, so `watchWindow` (`lib/zf-l10n.sys.mjs`) translates each window again.

## Other mods

- Mods (checked 2026-11-07, Zen 1.24b): Sine's mod sheets are all user
  sheets, imported in id order: `BetterZenGradientPicker` (capital B) loads
  before `Zen-Fluent`, so Zen Fluent wins ties against it (its picker rules
  step aside with `:has(#zen-picker-lightness-wrapper)`). Compact Settings
  wins over `content/preferences/layout.css` by specificity
  (`#preferences-stack #categories`). Vertex Mods share `--zenux-*` tokens
  on `:root` (`core/src/compat/zenux.css`). BetterZenGradientPicker and
  ZenLibraryTweaks open a welcome screen that hides `#browser`'s children
  inline: set `zen.better-gradient-picker.welcome-screen.seen` and
  `librarytweaks-welcome-seen` in tests. `npm run check:mods` checks the
  listed mods' repositories (weekly CI).
