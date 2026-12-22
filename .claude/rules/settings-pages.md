---
paths:
  - "core/src/content/**"
  - "core/src/components/settings-window/**"
  - "enhanced/settings/**"
  - "enhanced/scripts/settings-*.uc.js"
  - "enhanced/scripts/lib/zf-settings.sys.mjs"
---

# Settings pages

## about:preferences

- about:preferences (Firefox 159, Zen 1.24b): `moz-page-nav#categories`
  (sticky, folds to icons at `max-width: 950px`), `.main-content` (the
  scroll container) > `.pane-container` (600px, centered) >
  `#search-container` (sticky) + `#mainPrefPane`. Firefox's panes:
  `setting-pane` > `section` > `moz-page-header` + `setting-group` >
  `moz-card` > `moz-fieldset` > `setting-control` > `moz-checkbox` /
  `moz-toggle` / `moz-select` / `moz-box-group`… Zen sets
  `--card-padding-block` / `-inline`, which moz-card reads before
  `--card-padding`. Zen's panes are XUL `groupbox`es. `gotoPref` needs both
  `gCategoryInits` and `gCategoryModules` (`register_module`); Sine only
  fills the first, so `gotoPref("paneSineMods")` throws after showing the
  pane and `paneshown` never comes (watch a pane's `hidden` instead).
  `gotoPref("paneX-sub")` calls the module's `handleSubcategory("sub")`.
  At start Firefox replaces an unknown `#hash` with its default pane: read
  `location.hash` at `document-element-inserted`. Its search
  (`findInPage.js`) shows any `#mainPrefPane` child whose text matches,
  even of a category never selected: a mod's own result cards go there
  (text only: attributes are not searched); during a search every pane is
  unhidden with `.visually-hidden`.
- about:preferences search (`findInPage.js`, `gSearchResultsPane`): it
  dispatches `PreferencesSearchCompleted` (detail = query) on the window
  when done; matches are the ranges of its find selection
  (`getFindSelection(win)`, shadow trees included) plus
  `listSearchTooltips`. The find selection paints over a CSS custom
  highlight: lift a range out of it to show it in another color
  (`enhanced/scripts/settings-search.uc.js`). An author `<link>` in the
  page does not reach shadow trees: `::highlight()` rules go in a user sheet.
  Zen Fluent's pane joins the results: settings.mjs `zfSearch(query)` draws
  the matching rows (its frame, as tall as them), Firefox having hidden the
  pane (no text of its own matches). A range must not be filtered on
  `getClientRects()` while its pane is still hidden.
- `about:preferences` (Firefox 158): `moz-*` web components with Shadow DOM, no
  `part`. Global tokens (`--button-*`, `--card-*`, `--border-radius-*`,
  `--color-accent-primary`) on `:root`; a component's tokens
  (`--page-nav-button-*`, `--box-*`, `--toggle-*`, `--select-*`) on its `:host`,
  so override them on the element itself.

## Our page (`about:zen-fluent`)

- An about: page from a mod: `Components.manager` `registerFactory` of an
  `nsIAboutModule` (contract `@mozilla.org/network/protocol/about;1?what=<name>`)
  whose `newChannel` opens a `chrome://sine/...` HTML file with
  `originalURI` = the about: URI. Without `URI_CAN_LOAD_IN_CHILD` it loads in
  the parent with the system principal (`Services` works). Its relative URLs
  resolve against `about:<name>`: give it `<base href="chrome://...">`, and
  never `<a href="#x">` (it would leave the page). Inline scripts never run
  there: load a module file. Sine's content sheet (Zen Fluent's tokens)
  reaches it. Sine rebuilds a text setting's variable on
  `(stylesheets.sys.mjs).default.rebuildMods(false)`
  (`chrome://userscripts/content/services/`).
- A page served by an about: module from a `chrome://` channel:
  `history.replaceState()` throws SecurityError (use `location.hash`), and
  its ES modules stay cached until a restart (`clearResourceCache()` is not
  enough).
- Settings page (Enhanced): every `.view > *` keeps its entrance animation's
  `translate`, so each section is a stacking context and a later section
  paints over anything overflowing an earlier one (raise that section).
  Sine's manager (`chrome://userscripts/content/core/manager.sys.mjs`)
  installs with `installMod(<GitHub URL>)`, removes with `removeMod(id)`,
  toggles with `toggleTheme(getMods(), id)`; `getModPreferences(mod)` is on
  `utils.sys.mjs`. An install or a toggle reloads `about:preferences` on
  `#sync`. BetterZenGradientPicker opens a welcome screen over the window on
  its first run (remove `#bgp-welcome-root` in tests).

## Zen's settings window

- **Zen's settings window** (`zen-settings-window.xhtml`, `Zen:Settings`):
  `openPreferences()` without a pane opens it; `about:preferences` (Sine's pane,
  Firefox's panes) is its **More Settings** entry. It takes `color-scheme` from
  the system, not `zen.view.window.scheme`: core sets it.
- Structure: `#zen-settings-root` (flex) holds `nav#zen-settings-sidebar` (filter
  box, `#zen-settings-categories`, `#zen-settings-firefox-links`,
  `#zen-settings-links`) and `main#zen-settings-main`: `#zen-settings-header`
  (title and caption buttons, Close only) and `#zen-settings-panes`, whose
  `.zen-settings-pane` holds `.zen-settings-group`, with an h2 and a
  `.zen-settings-card` of `.zen-settings-row`. Controls: `moz-toggle`, XUL
  `menulist`, `.zen-settings-button(-primary)`.
- Zen Fluent lays it out as PowerToys' settings
  (`core/src/components/settings-window/`): the search box and caption buttons
  are `position: fixed` in a 48px title bar. The window's title comes from
  Enhanced (`--zf-sw-title`): CSS cannot read the root's `title`.
- `enhanced/scripts/settings-window.uc.js` adds the Zen Fluent pane: a category
  with `data-pane` (Zen's `showPane()` titles the pane from its `data-l10n-id`,
  so the script sets the title after) and an iframe of `settings.html?embed`
  (root marked `zen-window`) by its chrome:// URL (the window's CSP allows no
  `about:`). That iframe fires no `load` event: watch the page's `ready`.
- With this window, Enhanced moves Zen Fluent and Sine out of about:preferences
  (`hasSettingsWindow()` in `zf-settings.sys.mjs`): Sine's nav entry is hidden
  there, its pane stays (Open in Sine), settings-search does not run.
- An HTML `<select>` opens nothing there (no select popup): the script opens a
  menupopup. Zen opens the window `resizable=no`: Enhanced swaps
  `ZenSettings.open()` while settings-page runs.
