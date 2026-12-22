---
paths:
  - "core/src/base/**"
  - "core/src/components/window/**"
  - "core/src/components/urlbar/**"
  - "core/src/components/menus/**"
  - "core/src/components/panels/**"
  - "core/src/components/notifications/**"
  - "core/src/components/dialogs/**"
  - "core/src/components/tooltips/**"
  - "core/src/components/little-zen/**"
  - "core/src/features/**"
  - "enhanced/scripts/**"
---

# Window, URL bar, menus and other surfaces

## Window and URL bar

- Compact mode, single toolbar: the collapsed `#zen-appcontent-navbar-wrapper`
  is 8px above the page; the mod makes it `position: absolute` (invisible hover
  zone) and cancels the margin Zen adds with `has-toolbar-hovered`
  (`core/src/base/compact-mode.css`).
- Caption buttons: Segoe Fluent Icons glyph in `::before`, not
  `.toolbarbutton-icon`. With a single toolbar they only show when hovering the
  top of the page (`zen-has-hover` on `#zen-appcontent-navbar-wrapper`).
- Zen sets `breakout-extend` on focus (bar opened in place): the accent line
  follows `[focused]` and `[breakout-extend]`.
- New tab: `zen.urlbar.replace-newtab` (default) opens the floating bar on an
  empty page; `about:home` uses `content-search-handoff-ui`.
- DOM full screen (`:root[inDOMFullscreen="true"]`): Zen keeps `#urlbar`
  visible (its issue 5229, for a bar opened over the video) in the collapsed
  toolbox, and the page card keeps its stroke and corner unless
  `core/src/base/dom-fullscreen.css` (imported after the options) resets
  them.
- `#remote-control-box` (robot in the URL bar) = remote control indicator
  (Marionette, WebDriver), not a mod bug.

## Menus, notifications, other windows

- Menus: tokens `--panel-menuitem-*`, `--panel-separator-*` (panels) and
  `--menuitem-padding-block` / `-inline` (context menus).
- Zen 1.24's app menu: main view `appMenu-mainView` (Firefox's is
  `appMenu-protonMainView`), built from a template on first open: add items
  on its `ViewShowing` (capture). Firefox's Interactions are on in Zen
  (`browser.places.interactions.enabled`), kept 60 days
  (`browser.places.interactions.expireDays`), and recorded headless too.
- A tooltip's `popupshowing` (`#tabbrowser-tab-tooltip`) does not bubble to
  the window: listen in the capture phase to cancel it.
- `notification-message`: Firefox slides bars with an inline `margin-top` and
  removes a closed bar on its `transitionend`: never set `margin-top` or
  `opacity` with `!important` on the bar. `PRIORITY_SYSTEM` bars have no
  `.icon-container`. The tab's stack and the global one (`#notifications-toolbar`)
  float at the same spot. `moz-button type=split` needs `display: grid` on the
  host, or its two parts take half each.
- Picture-in-Picture: `#controls .control-button` for the buttons; `#timestamp`,
  `#controls-bottom-gradient` and the sliders are `.control-item` too.
- Zen 1.24 Boost editor: its own chrome window (`zen-boost-editor.xhtml`,
  `#zenBoostWindow`), which gets Sine's chrome sheet; colors come from
  `--zen-boosts-*` tokens, and its buttons have a 6px transparent border
  their fill runs under. The Boost share card (`.zbs-*`) is left as Zen
  designed it: it is the image people share.
- Zen Easel (no licence: read, never copy or run): `about:easel` is a
  system-principal page, reached by `core/userContent.css`; its tokens sit on
  `:host` of `<zen-easel>`, overridden by user rules on the element.

## Recent Zen versions

- Zen 1.27: toast buttons are `toolbarbutton.zen-raised-button`; Integrations
  (`#zen-integrations-panel`, `.zen-integrations-pill`), site search
  (`#zen-site-search-hint`, a colored `#urlbar-search-mode-indicator`),
  `#zen-urlbar-notification`. Zen dropped many of its `!important`, so a Firefox
  rule can come back (`.urlbarView-tabGroup`).
- Site panel: Boost is `#zen-site-data-header-boost`, reader view
  `#zen-site-data-reader-mode`. Space Routing is a Library section
  (`.zen-library-routing-*`).
- `zen-no-acrylic` is not set by current Zen versions: the mod's fallback rules
  stay, dormant.

## Little Zen

- **Little Zen** (`zen.little-window.enabled`): a browser window with
  `zen-little-window` on the root, set before Sine's scripts, plus
  `zen-little-window-urlbar-only` while it is only a URL bar; no sidebar,
  `#navigator-toolbox` hidden. Global shortcut Ctrl+Alt+N; links from other
  apps open there. `ZenLittleWindow.open({ openerWindow, url })`
  (`resource:///modules/zen/littlewindow/`) works with the preference off; no
  `url` opens the URL-bar-only window. Enhanced features skip it with
  `little: false`.
- Its toolbar: on Windows `#zen-little-window-open-in-space` (spaces chevron
  first, then the Open button) sits before `#nav-bar-customization-target`
  (`display: contents`; all but the URL bar and an enabled Back are hidden by
  Zen's author sheet, which our user `!important` beats). The URL is centered by
  an absolute `.urlbar-input` (padding 20%), the container chip is
  `#zen-little-window-container`. Zen Fluent draws it apart from the URL bar
  (`core/src/components/little-zen/`, `core/src/features/little-zen/`, imported
  after the URL bar zone, rules prefixed `:root[zen-little-window]`).
