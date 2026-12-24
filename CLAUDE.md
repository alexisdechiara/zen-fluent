# Zen Fluent

Sine mods for Zen Browser 1.23+: Mica, Mica Alt, Acrylic and WinUI 3 controls,
or the Microsoft Edge look (`zen-fluent.style`). Two mods in one repository:
**Zen Fluent** (`core/`, CSS only) and **Zen Fluent Enhanced** (`enhanced/`,
JavaScript, one script per feature). The project is public: **English first**
(code, comments, docs, settings labels); a French translation of the docs may
come later. The owner writes to Claude in French: answer in French.

## Layout

- `theme.json` (root) is Zen Fluent's manifest (id `Zen-Fluent`); its paths point
  into `core/`. Sine installs it from the repository root (whole repository).
- `core/chrome.css` and `core/userContent.css` `@import` the files of `core/src/`
  **in cascade order**: moving an import can change which rule wins a tie.
- `core/src/tokens/`: every `--zf-*` value (`light-dark()` pairs), accent, radii,
  fonts. Other files only read these variables (component-local `--zf-*` exist,
  e.g. `--zf-url-*` on `#urlbar`).
- `core/src/base/`, `core/src/components/<zone>/`, `core/src/features/<pref>.css`
  (one file per option), `core/src/content/` (about: pages, Zen and Sine settings,
  web page scrolling; loaded by `core/userContent.css`), `core/src/a11y/`
  (contrast themes, reduced motion; one forced-colors file per zone).
- Zones (`docs/settings/zones.md`): the import of a zone's file carries
  `not (-moz-pref("zen-fluent.fluent-<zone>", false))`, its a11y file included.
  Tokens, base plumbing, keyframes and global options are imported without a
  condition; `core/src/base/corner-shape.css` stays global (one `*` rule).
- `core/preferences.json`: Sine settings, prefix `zen-fluent.*`, ASCII values
  without spaces (Sine rejects them), `"placeholder": false` on every dropdown.
  Collapsible groups: each group starts with a `zen-fluent.ui.open-<group>`
  checkbox (SettingsExpander header); a new group = a header + a line in the
  hiding rule of `core/src/content/sine/settings-groups.css` + an icon in
  `core/src/content/sine/group-icons.css`. A conditional row must not end a group
  (the bottom corners go to the last row). The "Zen settings" group exposes Zen /
  Firefox preferences (Zen's defaults; Sine only writes `defaultValue` when the
  preference does not exist).
- `core/icons/`: SVGs with `stroke="context-fill"`. `screenshots/`: README images.
- `enhanced/`: `theme.json` (id `Zen-Fluent-Enhanced`, `modules` = Zen Fluent's
  exact homepage), `chrome.css`, `src/` (one CSS file per feature), `settings/`
  (the `about:zen-fluent` page: HTML, CSS, a module, its icons), `scripts/`
  (rules in `enhanced/scripts/README.md`), `quick-settings.json` (the Quick
  Settings list and presets, checked against `core/preferences.json`).
  Installed from `…/tree/main/enhanced`. Preferences `zen-fluent.enhanced.*`.
- `installer/winui/`: the Windows installer, a WinUI 3 app (C#, Windows
  App SDK 1.6, unpackaged, self-contained single file), built only by
  `.github/workflows/installer.yml` (no .NET SDK on the owner's PC).
  `installer/ZenFluentSetup.ps1`: the same steps for scripts (Windows
  PowerShell 5.1; UTF-8 with BOM or 5.1 misreads the accents). Keep both in
  step. Test a build without a window: `ZenFluentSetup.exe --selftest
<file>` (the CI runs it); `--screenshots <folder>` renders every page
  to PNG (CI artifact `installer-screenshots`, stand-in Zen versions): look
  at them after a layout change. A ScrollViewer clips at its padding: keep
  a page's margin inside it. A WinUI app without a console vanishes on an
  exception in `InitializeComponent` (e.g. a `Checked` handler fired by
  `IsChecked` set in XAML before the controls below exist): set such
  values in code. Test it with `-NoGui` on a throwaway profile, then start the
  real Zen on it. `components.json`: the components it knows
  (`installer/README.md`). Sine's release tag differs from its title
  (title v2.3.4c2, tag `v2.3.4.1c`). `docs/`: installation, `docs/settings/<group>.md`,
  Enhanced, contributing.

## Conventions

- Before each commit: `npm run lint` (prettier + stylelint) and `npm run check`.
  `npm run lint:fix` fixes the format. Python on Windows writes CRLF: run
  prettier after scripted edits.
- Every CSS file starts with `/* Zen Fluent: <subject>.` and the line
  `User sheet: declarations take !important to win over Zen's own CSS.` (the
  check enforces it). The mod is loaded as a **user** sheet: a declaration
  without `!important` loses to Zen's CSS, variables included. Put `!important`
  wherever we override Zen; comment it only when the reason is different.
- Every setting goes through `@media (-moz-pref("zen-fluent.xxx", "value"))`.
- Names: `--zf-*`, `zf-` for ids, classes, attributes, keyframes.
- A new setting: `core/preferences.json`, its CSS, a row with its default in
  `docs/settings/README.md` (checked), and `docs/settings/<group>.md`. A change: a `CHANGELOG.md` entry
  under **Unreleased**. Release: `npm run release -- X.Y.Z`, then tag `vX.Y.Z`. Versions
  (owner's choice, 2026-11-08): 1.0 when Zen leaves beta; minor when a Zen
  change or one of the mod's breaks something; patch for each Zen update and
  anything that breaks nothing (`docs/contributing.md#versions`).
- Code taken from another project keeps its licence notice:
  `THIRD-PARTY-NOTICES.md` plus a line in the file header. Nebula is GPL-3.0:
  never copy from it.

## Decisions (2026-10-29)

- Keep the `zen-fluent.*` prefix (the mission asked `zenfluent.*`; refused to
  keep users' values). Mod ids unchanged.
- Root `theme.json` for Zen Fluent rather than one inside `core/`: existing
  installs update without migration, and only Enhanced uses Sine's shared
  `sine-mods/temp` folder.
- `@import` rather than a build: Sine resolves relative imports; `npm run check`
  replaces the "built file is stale" check.
- MIT licence with third-party notices; git history left untouched (the first
  commit holds 8 lines close to Nebula, removed since).
- No fx-autoconfig: Sine ships its own loader (a fork of fx-autoconfig 0.10.7)
  that writes the same files.

## Sine 2.3 (read in its code, local 2.3.4.1c = `main` fb0bd4c)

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
- JavaScript: `scripts` map with `include`; scripts from a mod outside the store
  only run with `sine.allow-unsafe-js`. No per-script toggle (scripts follow the
  mod), and every JS rebuild runs the scripts again: guard and clean up. A
  `.uc.js` is rerun on a rebuild only after the callback it gave to
  `window.addUnloadListener` (keyed on the calling file) ran; without one Sine
  skips it. Enhanced features go through `enhanced/scripts/lib/zf-feature.sys.mjs`
  (`enhanced/scripts/README.md`).
- A checkbox's `defaultValue` is written to the pref only when Sine builds the
  mod's settings (`applyCheckbox` in `preferences.sys.mjs`): until the user
  opens them, the pref is missing. Enhanced features read it with their
  `default` (checked against `enhanced/preferences.json`).
- `modules` (homepages) installs missing dependencies; no version constraint.
- A script that throws at its top level (a failed import) stops every script
  loaded after it. Firefox moves modules between `resource://gre/modules/` and
  `moz-src:///` (Zen 1.27.1b: `ContextualIdentityService`): import a module
  not used before where it is needed, inside a `try`.
- Checked end to end from GitHub on 2026-11-11 (fresh profile, Sine
  2.3.4.1c): `installMod("alexisdechiara/zen-fluent")` and
  `…/zen-fluent/tree/main/enhanced` (short or full address) install both
  mods as described above, Enhanced alone brings Zen Fluent, and
  `updateMods("manual")` downloads a mod again when the stored `updatedAt`
  is older than `main`'s (to test an update without pushing, rewind
  `updatedAt` in `sine-mods/mods.json`). Sine only reads `main`: a release
  tagged on another branch does not reach Sine users until it is merged.
- Sine's store (`sineorg/store`, read 2026-11-11): no written rules. A
  submission is an issue titled `[add-theme]: ` with the mod's GitHub
  address (`/tree/<branch>/<folder>` accepted); a workflow reads its
  `theme.json` (`id`, `name`, `author`) and opens a pull request a
  maintainer reviews. The store keeps its own zip of each mod at a pinned
  commit (`mods/<id>/mod.zip`), and a mod installed from it
  (`origin: "store"`) updates from the store's `marketplace.json`, not from
  its homepage: each version waits for a store pull request. Optional `ai`
  field in `theme.json` (`no`, `partial`, `yes`). Neither mod is listed.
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
- A page served by an about: module from a `chrome://` channel:
  `history.replaceState()` throws SecurityError (use `location.hash`), and
  its ES modules stay cached until a restart (`clearResourceCache()` is not
  enough).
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
- A tooltip's `popupshowing` (`#tabbrowser-tab-tooltip`) does not bubble to
  the window: listen in the capture phase to cancel it.
- DOM full screen (`:root[inDOMFullscreen="true"]`): Zen keeps `#urlbar`
  visible (its issue 5229, for a bar opened over the video) in the collapsed
  toolbox, and the page card keeps its stroke and corner unless
  `core/src/base/dom-fullscreen.css` (imported after the options) resets
  them.
- Zen 1.24's app menu: main view `appMenu-mainView` (Firefox's is
  `appMenu-protonMainView`), built from a template on first open: add items
  on its `ViewShowing` (capture). Firefox's Interactions are on in Zen
  (`browser.places.interactions.enabled`), kept 60 days
  (`browser.places.interactions.expireDays`), and recorded headless too.
- String settings: Sine rebuilds their `:root` variables when the preference
  changes through its dialog, not when a script sets it (in tests, set the
  variable too).

## What Zen 1.23 really does (checked in the browser)

- The selected tab has `selected=""` (empty): target `[selected]`, never
  `[selected="true"]`.
- Zen writes `--zen-main-browser-background*` inline on every
  `.zen-browser-generic-background`: override them on those elements, not only
  `:root`.
- A Glance tab is nested in its parent tab: target
  `.tabbrowser-tab > .tab-stack > .tab-background`, not any descendant.
- Pinned extensions (single toolbar): `#zen-overflow-extensions-list`, under the
  URL bar. The old `#TabsToolbar-customization-target` technique no longer works:
  extensions placed in `TabsToolbar` (Arc 2.0, Nebula) stack one per row in the
  tab area; unpin then pin them (the panel's Pin to Toolbar puts them in
  `nav-bar`). Zen 1.24b (CustomizableUI `getOverflowInfo`): the list only gets
  them when (URL bar icons + extensions) x 26px exceed
  `zen.view.overflow-webext-toolbar-threshold` (55) % of `#urlbar-container`'s
  width; below that they sit before `#page-action-buttons` in the URL bar.
- Mod icons (`core/icons/`, `stroke="context-fill"`): invisible without
  `svg.context-properties.content.enabled` (files outside `chrome://`); every
  icon override is in `core/src/features/fluent-icons/`, behind that preference
  and `zen-fluent.fluent-icons`. Library: animated sprite `.zen-library-sprite`;
  workspaces: `img.zen-workspace-icon[src$="/selectable/<name>.svg"]` (replaced
  with `content: url()`); folders: inline SVG in `.tab-group-folder-icon`.
- Sine `string` setting: Sine sets `--<preference with dashes>` on `:root` of
  chrome windows only (not in `about:` pages); type the value with `@property`
  so an invalid entry has a fallback. Each rebuild adds an adopted sheet without
  removing the old ones: a cleared preference keeps its last variable until a
  restart (in tests, filter `document.adoptedStyleSheets`).
- **User** sheets apply inside Shadow DOM (simple selector on the inner element);
  `::part()`, `:host()` and `:host-context()` never match from them. To scope a
  rule to one component, key it on a marker inside its shadow root (e.g.
  `link[href$="/infobar.css"] ~ .container` for `notification-message`), or set
  a custom property on the host and test it with `@container style(--x: v)`.
- `notification-message`: Firefox slides bars with an inline `margin-top` and
  removes a closed bar on its `transitionend`: never set `margin-top` or
  `opacity` with `!important` on the bar. `PRIORITY_SYSTEM` bars have no
  `.icon-container`. The tab's stack and the global one (`#notifications-toolbar`)
  float at the same spot. `moz-button type=split` needs `display: grid` on the
  host, or its two parts take half each.
- `.tab-audio-button` (moz-button) paints its icon on the inner
  `.button-background`; `.tab-icon-overlay` shows in the collapsed sidebar and
  on Essentials. Every Essential gets `zenDefaultUserContextId`. Zen's
  `.tab-background` is `row-reverse`: Firefox's `.tab-context-line` sits at the
  end edge. `tab[zen-empty-tab]` is also the window's blank new tab. A folder
  collapses by animating `.zen-tab-group-start`'s `margin-top`: a child needs
  `display: flow-root` so its margin does not collapse through it.
- An `!important` value on an animated property stops the animation (user
  `!important` beats animations).
- The Library renders in light DOM; its Spaces cards copy the tab strip under a
  second `id="tabbrowser-tabs"`. Context menu rows hover with `-moz-menuhover`,
  not the `--panel-item-*` tokens.
- Sine: its content sheet is not injected into web pages (actor
  `SineUserContent` refused for `webIsolated`), only into `about:` pages.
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
- `-moz-pref()` works live in `about:preferences`, also for a Firefox preference
  (`browser.tabs.hoverPreview.enabled`). `-moz-pref(name, false)` only matches an
  explicit `false`: a setting on by default reads `not (-moz-pref(name, false))`.
- `-moz-pref()` also works in the media list of an `@import` in the user sheet
  (Gecko 158): the imported sheet drops out or comes back live, in every chrome
  document (dialogs, Firefox sidebar pages) and in `about:` pages. `@import`
  cannot sit inside `@media`, so each file carries its own condition.
- Firefox 158 supports `sign()` and typed arithmetic (length / length gives a
  number) in chrome CSS.
- Firefox 159 refuses any percentage in a `<number>` context (`50% / 1%`,
  `sign(50%)`): `progress(p, -100%, 100%)` in a `<length-percentage>`
  registered property turns it into a length, then length / 1px a number.
  `progress()` is clamped to 0..1. Relative color syntax works
  (`oklch(from c clamp(0, (0.7 - l) * 1000, 1) 0 0deg)` = black or white).
- XUL attributes map to `!important` UA rules in `xul.css` (`[flex="1"]`,
  `[align]`, `[pack]`): they beat user `!important`. Work around them
  (`max-height`, `align-self`, margins) instead of fighting them.
- Zen 1.24 Boost editor: its own chrome window (`zen-boost-editor.xhtml`,
  `#zenBoostWindow`), which gets Sine's chrome sheet; colors come from
  `--zen-boosts-*` tokens, and its buttons have a 6px transparent border
  their fill runs under. The Boost share card (`.zbs-*`) is left as Zen
  designed it: it is the image people share.
- Zen Easel (no licence: read, never copy or run): `about:easel` is a
  system-principal page, reached by `core/userContent.css`; its tokens sit on
  `:host` of `<zen-easel>`, overridden by user rules on the element.
- Zen 1.24 media card: `#zen-media-controls-toolbar` keeps its collapsed
  height and the hovered card grows over the tabs above it.
- `-moz-pref(name, "v")` is false while the pref does not exist: write a
  condition as the list of the other values, never `not (-moz-pref(name, v))`
  for a non-default look.
- Firefox does not blur web content behind a `backdrop-filter`: an Acrylic
  surface over the page shows it sharp. Everything that floats over the page
  (open URL bar, compact sidebar and top bar, find bar, dialogs) takes
  `--zf-acrylic-over-page` (solid color).
- Compact mode, single toolbar: the collapsed `#zen-appcontent-navbar-wrapper`
  is 8px above the page; the mod makes it `position: absolute` (invisible hover
  zone) and cancels the margin Zen adds with `has-toolbar-hovered`
  (`core/src/base/compact-mode.css`).
- Sine only applies a setting's `conditions` on the first preference change, not
  when the dialog opens (`setupPrefObserver` runs before the row is in the
  page): hide the row in CSS (`core/src/content/sine/settings-groups.css`,
  `@media not (-moz-pref(...))`).
- Tokens are also declared on `tooltip`: the document's default tooltip
  (`tooltiptext`, `title=`) is native anonymous content, outside `:root`.
  Headless on 2026-10-29, that tooltip (`tooltip[default][page]`) matched only
  `xul.css` rules (4px, padding 2px 3px): check on the real desktop whether the
  tokens and `tooltips/box.css` reach it.
- With Mica popups (Windows 11) the CSS radius of `menupopup` / `panel` and their
  content is 0: Windows draws the corners, so the radius settings do not reach
  them; `--panel-border-radius` only matters without Mica popups.
- The visible New Tab row is a second `#tabs-newtab-button`, in each
  `zen-workspace`'s `#tabbrowser-arrowscrollbox-periphery`; the one under
  `#TabsToolbar` stays hidden, and `getElementById` returns it. The row paints
  its hover fill on itself, not on its 16px icon box.
- A toolbarbutton's `::after` takes `content: url()` and inherits
  `-moz-context-properties`: a context-fill glyph drawn there matches the real
  icon pixel for pixel (animated icons turn that copy).
- Zen plays the Library sprite on hover (`zen-library-sprite-hover`, 0.35s,
  `steps(36)`) and turns the space chevron (`transform 0.1s`) when the pinned
  tabs fold away (`zen-workspace[collapsedpinnedtabs]`).
- Firefox sidebar (Ctrl+B, history): its pages are chrome documents that get
  Sine's chrome sheet; lists are XUL trees (`tree`).
- Loading bar: `hbox#zen-loading-progress-bar` is the first child of the selected
  tab's `.browserSidebarContainer` (positioned, `overflow: clip`, the page
  corners), only while that tab is `[busy]`; Zen fades it by script and sets
  `[long-load]` after 3 s. A Glance tab is never `[busy]`: no bar there. Only the
  focused split pane has `.deck-selected`.
- Right to left (`intl.l10n.pseudo` = `bidi`, restart): the sidebar goes
  to the right without `zen-right-side`, so corners and positions must be
  logical (`border-start-start-radius`, never a four-value `border-radius`
  for one corner). A restored (pending) tab with a left-to-right title
  keeps `textoverflow` and aligns its label left: Firefox's, not the mod's.
  Zen draws the end of the pinned tabs' separator as a background on the
  **Clear** button, from its left edge. Zen's icon set (`zen-icons/icons.css`)
  overrides Firefox's mirrored subview arrows (`.subviewbutton-nav::after`,
  `.subviewbutton-back`) with one direction. Firefox mirrors
  `#context-back` / `-forward` / `-reload` whole (`transform: scaleX(-1)`
  on the menuitem): a label drawn in their `::after` is mirrored too.
- Zen sets `breakout-extend` on focus (bar opened in place): the accent line
  follows `[focused]` and `[breakout-extend]`.
- The Library never covers the page, except 8px in compact mode with WinUI
  corners (4px in Edge): `core/src/components/library/compact-mode.css` clips
  that band, and the page gets the clicks there.
- Firefox 158 reads `--toolbarbutton-background-color-hover` / `-active`, not
  `--toolbarbutton-hover-background`; `--toolbarbutton-icon-size` is resolved on
  `:root` (compute a width on the button itself).
- Edge style: `core/src/base/corner-shape.css` sets `corner-shape: round`
  everywhere under `zen-fluent.style` = `edge`; page card 4px away, radius 8,
  1px hairline.
- `#remote-control-box` (robot in the URL bar) = remote control indicator
  (Marionette, WebDriver), not a mod bug.
- Accent text selection (`core/src/features/accent-selection-browser.css`) only
  reaches chrome documents; `core/src/content/accent-selection.css` does it for
  `about:` pages, except `about:blank` / `about:srcdoc` (web page frames, text
  editors): `regexp()`, because `url-prefix("about:")` includes them.
- `zen.theme.acrylic-sidebar` / `acrylic-urlbar` (transparent background + blur):
  cancelled by the mod's user `!important` (checked).
- Folder icon: variables `--zen-folder-stroke`, `--zen-folder-front-bgcolor`,
  `--zen-folder-behind-bgcolor`.
- Media card: `.zen-media-card` (only created when audible media plays). Zen
  hides it (`hidden`) while the video is in Picture-in-Picture.
- Zen sets `corner-shape: superellipse(2.3)` on every element (Windows): a 50 %
  radius gives a rounded square. `core/src/base/corner-shape.css` sets `round`
  back (WinUI) and on circles / pills; add any new round element there.
- Caption buttons: Segoe Fluent Icons glyph in `::before`, not
  `.toolbarbutton-icon`. With a single toolbar they only show when hovering the
  top of the page (`zen-has-hover` on `#zen-appcontent-navbar-wrapper`).
- `about:preferences` (Firefox 158): `moz-*` web components with Shadow DOM, no
  `part`. Global tokens (`--button-*`, `--card-*`, `--border-radius-*`,
  `--color-accent-primary`) on `:root`; a component's tokens
  (`--page-nav-button-*`, `--box-*`, `--toggle-*`, `--select-*`) on its `:host`,
  so override them on the element itself.
- Menus: tokens `--panel-menuitem-*`, `--panel-separator-*` (panels) and
  `--menuitem-padding-block` / `-inline` (context menus).
- New tab: `zen.urlbar.replace-newtab` (default) opens the floating bar on an
  empty page; `about:home` uses `content-search-handoff-ui`.
- Picture-in-Picture: `#controls .control-button` for the buttons; `#timestamp`,
  `#controls-bottom-gradient` and the sliders are `.control-item` too.
- Zen's source (`zen-browser/desktop`, `src/zen`) is the reference for
  selectors.
- Zen 1.24b (Gecko 159, checked 2026-10-30 against its omni.ja): of the
  mod's ~700 selector tokens only `#zen-site-data-boost` (Boost moved to the
  site panel's quick action tiles, `#zen-site-data-header-boost`; reader view
  moved to the footer, `#zen-site-data-reader-mode`) and
  `#zenSpaceRoutingDialog` (Space Routing is now a Library section,
  `.zen-library-routing-*`) are gone. New UI: Boost sharing (`.zbs-*`), the
  space's scroll-to-tab button (`.zen-workspace-scroll-to-tab`), `.ghost`
  buttons.
- Essentials: Zen's favicon glow is `.tab-background::after` (inset -50%,
  blur 20px) clipped by `overflow` on `.tab-background`; the mod clips with
  `overflow: clip`. `--zen-primary-color` (on `:root`) is the accent Zen
  derives from the current space's theme.
- Single toolbar: `#zen-overflow-extensions-list` is the first child of
  `#titlebar` (flex column) before `#TabsToolbar`, which holds the Essentials,
  the tabs and `#zen-sidebar-foot-buttons`: `order` can put the row at the
  very bottom, not between the Essentials and the tabs.

- Lot 3 (checked headless on Zen 1.24b, 2026-10-31): Firefox 158 has no
  `Services.search` (import `SearchService` from
  `moz-src:///toolkit/components/search/SearchService.sys.mjs`). Every
  compact mode toggle writes `zen.view.compact.enable-at-startup`: toggle
  one window with `enhanced/scripts/lib/zf-compact.sys.mjs`. Firefox's tab
  notes (`browser.tabs.notes.enabled`), AI controls page
  (`browser.preferences.aiControls`) and sidebar chatbot (`browser.ml.chat.*`)
  are off in Zen but work once turned on. Zen 1.24 has no tab inactivity
  timer (`zen.tab-unloader.*` is a leftover setting). `OpenBrowserWindow({
zenSyncedWindow: false })` opens an unsynced window. A split's layout tree
  (`gZenViewSplitter._data[i].layoutTree`, any sizes) is saved with the
  session. Ctrl+Tab handlers (tabbox, Firefox's ctrlTab) are system-group
  listeners that skip a `defaultPrevented` event. Lot 3 shortcuts:
  Ctrl+Alt+Shift+K, Z, P, N, W (F: the settings page).

- Zen 1.24 sets `zen-default-theme="true"` on the root while the space has
  no color in the gradient picker (Zen then writes a transparent or grey
  `--zen-main-browser-background`); with a color it writes the gradient,
  with the picker's opacity, on `.zen-browser-generic-background`'s
  `::after` (`ZenGradientGenerator.mjs`, `getGradient`).
- Sidebar edges: Zen pads the sidebar 5px; tabs, Essentials and the new tab
  row sit 2px further in (`--zf-sidebar-edge`). Zen insets the URL bar by
  1px on `#urlbar-container` and 1px on `.urlbar-background` (the pill
  shape drops the second): `components/sidebar/edges.css` and
  `components/urlbar/edges.css` line them up.
- Settings page (Enhanced): every `.view > *` keeps its entrance animation's
  `translate`, so each section is a stacking context and a later section
  paints over anything overflowing an earlier one (raise that section).
  Sine's manager (`chrome://userscripts/content/core/manager.sys.mjs`)
  installs with `installMod(<GitHub URL>)`, removes with `removeMod(id)`,
  toggles with `toggleTheme(getMods(), id)`; `getModPreferences(mod)` is on
  `utils.sys.mjs`. An install or a toggle reloads `about:preferences` on
  `#sync`. BetterZenGradientPicker opens a welcome screen over the window on
  its first run (remove `#bgp-welcome-root` in tests).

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
- Enhanced's French interface (`lib/zf-l10n.sys.mjs`): a dictionary keyed
  by the English text, applied to the settings page DOM and to `zf-`
  elements of the browser windows; user names take `translate="no"`. Two
  UI texts with one English wording and two French ones must differ in
  English ("Installed" button, "Installed mods" section). Test with
  `intl.locale.requested` = `fr` (Zen ships `fr`); the root's `lang`
  follows (`:lang(fr)` works in chrome CSS).
- Sine reruns every script after an install or a toggle: a feature's
  clean-up runs, then its new start. `settings-page.uc.js` remembers the
  shown section across that (`rememberSection` in `zf-settings.sys.mjs`).

- Zen 1.25t (Twilight, 2026-11-21, Gecko 160.0.1; checked against
  1.24.3b's omni.ja): of the mod's ~1330 selector tokens only
  `#zenLayoutList` is gone; main window pixel-identical headless.
  `zen-no-acrylic` is no longer set since 1.24.x (a revert, e02fb0b72,
  dropped `#markAcrylicSupport`): the mod's fallback rules stay, dormant.
  **Little Zen** (`zen.little-window.enabled`, Twilight only): a browser
  window with `zen-little-window` on the root (set by
  `ZenPreloadedScripts.js`, before Sine's scripts), plus
  `zen-little-window-urlbar-only` while it is only a URL bar; no
  sidebar, `#navigator-toolbox` hidden. `ZenLittleWindow.open({
openerWindow, url })` (`resource:///modules/zen/littlewindow/`),
  global shortcut Ctrl+Alt+N, links from other apps open there.
  Enhanced features skip it with `little: false`. **Settings window**
  (Twilight): `openPreferences()` without a pane opens Zen's own
  `zen-settings-window.xhtml` (`Zen:Settings`, Mica sidebar, follows the
  OS scheme); `about:preferences` (Sine's pane, Firefox's panes) is its
  **More Settings** entry. Zen's Look and Feel and Tab management panes
  left `about:preferences` for it. Sine's chrome sheet reaches it (the
  tokens apply), core does not style it yet. Enhanced
  (`enhanced/scripts/settings-window.uc.js`) adds a Zen Fluent pane: a category
  with `data-pane` (Zen's `showPane()` handles it; it titles the pane from
  the category's `data-l10n-id`, so the script sets the title after) and
  an iframe of `settings.html?embed` (root marked `zen-window`), by its
  chrome:// URL (the
  window's CSP is `default-src chrome: resource:`, no `about:`). An iframe
  in that window fires no `load` event: watch the page's `ready`. Reinstalling Zen
  Twilight deletes Sine's `config.js` / `config-prefs.js` (installer or
  admin copy); for tests, copy the install to a folder of your own.

- Zen 1.25b (stable, 2026-11-29, Firefox 161; checked headless on
  2026-12-02, the owner's install updated to it): Little Zen and Zen's
  settings window are in the release build. `ZenLittleWindow.open({
openerWindow, url })` works with `zen.little-window.enabled` false; no
  `url` opens the URL-bar-only window. Little Zen's toolbar: on Windows
  `#zen-little-window-open-in-space` (spaces chevron first, then the
  Open button) sits before `#nav-bar-customization-target`
  (`display: contents`: back, forward, stop-reload, urlbar-container…,
  all but the URL bar and an enabled Back hidden by Zen's
  `zen-little-window.css`, an author sheet: user `!important` beats its
  `!important`). The URL is centered by an absolute `.urlbar-input`
  (padding 20%), the container chip is `#zen-little-window-container`
  inside the URL bar. Zen Fluent draws Little Zen apart from the URL bar
  (`components/little-zen/`, `features/little-zen/`, imported after the
  URL bar zone, rules prefixed `:root[zen-little-window]` to win on
  specificity). Settings window: `#zen-settings-root` (flex) >
  `nav#zen-settings-sidebar` (filter box, `#zen-settings-categories`,
  `#zen-settings-firefox-links`, `#zen-settings-links`) +
  `main#zen-settings-main` > `#zen-settings-header` (h1 + caption
  buttons, Close only) + `#zen-settings-panes` > `.zen-settings-pane` >
  `.zen-settings-group` > h2 + `.zen-settings-card` > `.zen-settings-row`;
  controls `moz-toggle`, XUL `menulist`, `.zen-settings-button(-primary)`.
  Zen Fluent lays it out as PowerToys' settings
  (`components/settings-window/`): the search box and caption buttons are
  `position: fixed` in a 48px title bar (nothing in the window makes a
  containing block), the window's title comes from Enhanced
  (`--zf-sw-title`, CSS cannot read the root's `title`). With the window,
  Enhanced moves Zen Fluent and Sine out of about:preferences
  (`hasSettingsWindow()` in `zf-settings.sys.mjs`): Sine's nav entry is
  hidden there, its pane stays (Open in Sine), settings-search does not
  run. Zen 1.25b ships `fr/browser/zen-settings.ftl` empty and a few
  messages missing elsewhere (Little Zen, menus): Enhanced's Fluent
  source (`enhanced/l10n/fr/browser/`) holds them, read after Zen's
  file; a window's first translation does not reach that source, so
  `watchWindow` (`lib/zf-l10n.sys.mjs`) translates each window again.
  The settings window takes `color-scheme` from the system, not
  `zen.view.window.scheme`: core sets it. `ZenLittleWindow` keeps a
  preloaded Little Zen window: pick the main window by
  `:not([zen-little-window])` in tests, never `getMostRecentWindow`.
  An HTML `<select>` in a chrome document opens through the browser
  window's select popup: in the settings window (no such popup) it
  opens nothing, so settings-window.uc.js opens a menupopup instead.
  Zen opens that window `resizable=no`; Enhanced swaps
  `ZenSettings.open()` while settings-page runs. HTML elements of a
  chrome page have no `ownerGlobal`: use `ownerDocument.defaultView`.

- Zen 1.27.1b (stable, Firefox 162.0.1, checked headless on 2026-12-20
  against Twilight 1.25t): the favicon glow (`.tab-background::after`) is now
  `inset: -40px; padding: 42px` with an excluding `mask` (a 2px ring):
  `components/sidebar/essentials.css` resets both. A split view can be an
  Essential: `tab-group[split-view-group][zen-essential]` directly in
  `.zen-essentials-container`, its tile is `.tab-group-container`
  (`[hasactivetab]` when selected): a rule for an Essential tile must list it
  too (`components/sidebar/essentials-split.css`). In a split, each pane has
  a `.zen-browser-toolbar` (`.zen-split-view-dots` opens
  `#zen-split-view-actions`); `.zen-view-splitter-header*`,
  `.zen-tab-unsplit-button` and `.zen-tab-rearrange-button` are gone. Toast
  buttons are `toolbarbutton.zen-raised-button`. New: Integrations
  (`#zen-integrations-panel`, `.zen-integrations-pill`), site search
  (`#zen-site-search-hint`, a colored `#urlbar-search-mode-indicator`),
  `#zen-urlbar-notification`, lockable spaces. Zen dropped many of its
  `!important`, so a Firefox rule can come back (`.urlbarView-tabGroup`).
  Enhanced: same features, no script error; `gZenViewSplitter.splitTabs` and
  its layout tree still work for Snap Layouts.
- Zen's Library class is loaded on first use since Zen 1.27
  (`moz-src:///zen/library/ZenLibrary.mjs`, a module of the window):
  `customElements.get("zen-library")` is undefined at start. A `.sys.mjs`
  loads it with the window's own
  `win.ChromeUtils.importESModule(url, { global: "current" })`
  (`libraryClass` in `lib/zf-library.sys.mjs`). A partial
  `l10n/fr/browser/<file>.ftl` in Enhanced's source can hide Zen's complete
  one (its Library was in English): delete it once Zen's file is complete
  (Zen 1.28b: `zen-library.ftl` done; the three others are complete too, and
  harmless so far).

## Tests

Final campaign on 2026-10-28 on Windows 11 (26 checks out of 26, README
screenshots retaken). After a new feature: lint, check, then a check in Zen (live
editing: Ctrl+Shift+Alt+I › Style Editor) and, before a release, run the
campaign again.

Method: Zen driven by Marionette (`--marionette --remote-allow-system-access`),
each value of each setting applied live then checked on the computed style **of
the element on screen** (not its container), console filtered on CSS errors,
screenshots in `screenshots/` with no local paths visible (serve pages under
real addresses). Never send keys or clicks to the owner's desktop: run Zen with
`--headless` unless a real-desktop capture is needed.

On Windows (installed Zen Twilight stayed at 1.21t): `zen.exe` 1.23 with
`-no-remote -profile <test profile>`, Sine copied from an existing profile
(`chrome/utils`, `chrome/JS`), the repository as a junction
`chrome/sine-mods/Zen-Fluent` and declared in `sine-mods/mods.json` (style
`core/chrome.css` / `core/userContent.css`); Enhanced as a junction to
`enhanced/` under `Zen-Fluent-Enhanced`. Hot reload:
`ChromeUtils.clearResourceCache()` then `windowUtils.removeSheet` / `loadSheet`
of `chrome://sine/content/chrome.css`. At startup the first window can keep the
previous session's aggregated sheet even though Sine rewrote it: reload it that
way and check `--zf-accent` on `:root` before trusting a test. A refactor that
must not change the look: compare the flattened declarations (selector chain,
property, value) of both versions, then A/B in **one** instance (remove Sine's
sheet, `loadSheet` one entry file, snapshot every element's computed style,
swap, repeat twice to measure noise). Compare properties by name: enumerating a
computed style stops at `length`, so removing a token drops other `--zf-*`
names from the tail. Two identical runs differ on about 85 elements (context
menus, search field), `blob:` URLs change each session, and custom property
values keep their source line breaks. Mica does not show in Marionette screenshots: capture the screen
(`CopyFromScreen`, DPI-aware process). Chrome and user sheets report no CSS
error to the console: validate values with stylelint
(`declaration-property-value-no-unknown`). Glance only opens with a real click
(synthetic Alt+click through WebDriver actions); `openGlance()` from a script
stays stuck. Screenshots fail while the Windows session is locked (`LogonUI`).
Marionette ends the running script when a content prompt opens: load the code
in the window (`loadSubScript`, timers) and read the result afterwards. Sine's
dialog dropdowns open and pick through a WebDriver click (`content` context).
`windowUtils.sendMouseEvent` no longer exists (Firefox 158). The
`about:preferences` tab must be in front (otherwise no layout); it reloads on
`#sync`: `gotoPref("paneSineMods")`. Marionette's default script timeout is
30 s: raise it with `WebDriver:SetTimeouts` for long scripts. Async scripts get
the resolve callback as their last argument (`resolve` is reserved). Panels and
popups are separate widgets, missing from window screenshots: clone their content
into the window to look at them. `ui.useAccessibilityTheme = 1` emulates forced
colors headless, `ui.prefersReducedMotion = 1` reduced motion. Marionette
dismisses user prompts (`commonDialog`) before every command: to test a dialog,
open a SubDialog that is not a prompt (`Sanitizer.showUI(window)`). Computed
style enumeration also leaves out some registered custom properties
(`--zf-accent-custom`), which `getPropertyValue()` still returns.
Firefox 158 has `InspectorUtils.getMatchingCSSRules`. Since Zen 1.24b
(installed 2026-10-29), the chrome context also needs the environment variable
`MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1`: the `--remote-allow-system-access` flag
alone is refused ("System access is required").
A tab left loading blocks the next Marionette session ("active session"):
call `gBrowser.selectedBrowser.stop()` before a script ends. To try a CSS fix
live, empty the child sheet with `deleteRule` and `loadSheet` the patched copy
(`CSSStyleSheet.disabled` has no effect on an `@import` child).
`WebDriver:TakeScreenshot` ends a page load in progress, and `drawSnapshot`
paints remote pages over the chrome: to picture an overlay of a loading page,
build it on a static page. A slow local page (a server that sends a chunk, then
waits) keeps a tab `[busy]`. Several agents can test at once: one headless
instance each, its own profile and Marionette port.
README screenshots (retaken 2026-11-01, Zen 1.24b): the pages of Zen's own
website videos, for comparison (Essentials Discord, Element, ChatGPT, Reddit,
GitHub, YouTube; space "Personal" with ChatGPT and YouTube pinned;
tryalcove.com and its /download page; Wikipedia "Dachshund" for Glance),
1280 x 800 window. `zen.view.window.scheme`: 0 dark, 1 light, 2 system. For
light shots on a dark Windows, set `ui.systemUsesDarkTheme` = 0 and reload
the tabs, or SVG favicons (ChatGPT) stay white. Mica only shows on the
active window: `SetForegroundWindow` from a process the app started works
(no synthesized input).
Visible window (only when the owner asks): `zen.sh startvis`, driven by
`harness/vis.py` (WebDriver actions inside the browser, never OS input;
`capture.ps1` grabs only the window's rectangle, in virtual screen
coordinates, negative on a screen left of the main one). Keys sent in the
content context never reach the chrome: send them in the chrome context
with the page focused, as the OS would. A synthesized hover in a page is
dropped within ~100 ms (the real cursor is elsewhere): Firefox sends
`OverLink` with the link, then an empty one, so a held hover cannot be
tested without moving the real cursor.
Enhanced scripts: `loadSubScript` refuses `file://`; put a test script under
the test profile's `chrome/sine-mods/<folder>/` and load
`chrome://sine/content/<folder>/<file>`. Sine's manager is the default export
of `chrome://userscripts/content/core/manager.sys.mjs`; its
`triggerUnloadListener(url, window)` runs a script's clean-up.

## To do

- Run the campaign again on the Windows 11 desktop for the Edge / Mica Alt / new
  settings batch: compare by eye the opaque Mica Alt color of surfaces over the
  page, the "From the button" animation with Mica menus, the context menu
  command bar.
- On the real desktop (headless has no Mica): prompts with Mica popups, Mica
  behind notification bars, toasts, dimmed and tinted tab rows; the Ctrl+Tab
  shadow and corners; sound bars at 125 / 150 % DPI; the Second Sidebar panel and
  Calmer's accent menus.
- Not checked live yet: right to left by eye (layout, URL bar, page card,
  navigation icons, tab and page context menus, app menu and its subviews
  measured headless with `intl.l10n.pseudo` = `bidi` on 2026-11-11), a
  real Windows contrast theme (only `ui.useAccessibilityTheme` emulation),
  Picture-in-Picture, Glance, the media card and `about:addons` /
  `about:config` in contrast mode, the blur values on the real desktop.
- Mission next: Mica tint opacity (P2; it clashes with the tint intensity
  setting dropped earlier: the owner decides), then Zen Fluent Enhanced (P4).
