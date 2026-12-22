---
paths:
  - "core/src/components/sidebar/**"
  - "core/src/components/library/**"
  - "core/src/components/media/**"
  - "core/src/components/firefox-sidebar/**"
  - "core/src/components/split-view/**"
  - "core/src/components/tab-preview/**"
  - "core/src/components/glance.css"
  - "core/src/features/**"
  - "enhanced/scripts/**"
  - "enhanced/src/**"
---

# Sidebar, tabs and Library

## Tabs

- The selected tab has `selected=""` (empty): target `[selected]`, never
  `[selected="true"]`.
- A Glance tab is nested in its parent tab: target
  `.tabbrowser-tab > .tab-stack > .tab-background`, not any descendant.
- `.tab-audio-button` (moz-button) paints its icon on the inner
  `.button-background`; `.tab-icon-overlay` shows in the collapsed sidebar and
  on Essentials. Every Essential gets `zenDefaultUserContextId`. Zen's
  `.tab-background` is `row-reverse`: Firefox's `.tab-context-line` sits at the
  end edge. `tab[zen-empty-tab]` is also the window's blank new tab. A folder
  collapses by animating `.zen-tab-group-start`'s `margin-top`: a child needs
  `display: flow-root` so its margin does not collapse through it.
- The visible New Tab row is a second `#tabs-newtab-button`, in each
  `zen-workspace`'s `#tabbrowser-arrowscrollbox-periphery`; the one under
  `#TabsToolbar` stays hidden, and `getElementById` returns it. The row paints
  its hover fill on itself, not on its 16px icon box.
- Loading bar: `hbox#zen-loading-progress-bar` is the first child of the selected
  tab's `.browserSidebarContainer` (positioned, `overflow: clip`, the page
  corners), only while that tab is `[busy]`; Zen fades it by script and sets
  `[long-load]` after 3 s. A Glance tab is never `[busy]`: no bar there. Only the
  focused split pane has `.deck-selected`.
- Folder icon: variables `--zen-folder-stroke`, `--zen-folder-front-bgcolor`,
  `--zen-folder-behind-bgcolor`.

## Essentials and split view

- Zen's favicon glow is `.tab-background::after`, `inset: -40px; padding: 42px`
  with an excluding `mask` (a 2px ring) since Zen 1.27 (inset -50%, blur 20px
  before), clipped by `overflow` on `.tab-background`; the mod clips with
  `overflow: clip`, and `components/sidebar/essentials.css` resets it.
  `--zen-primary-color` (on `:root`) is the accent Zen derives from the current
  space's theme.
- A split view can be an Essential:
  `tab-group[split-view-group][zen-essential]` directly in
  `.zen-essentials-container`, its tile is `.tab-group-container`
  (`[hasactivetab]` when selected): a rule for an Essential tile must list it
  too (`components/sidebar/essentials-split.css`).
- In a split, each pane has a `.zen-browser-toolbar` (`.zen-split-view-dots`
  opens `#zen-split-view-actions`). `gZenViewSplitter.splitTabs` and its layout
  tree (`_data[i].layoutTree`, any sizes, saved with the session) drive Snap
  Layouts.

## Edges and extensions

- Sidebar edges: Zen pads the sidebar 5px; tabs, Essentials and the new tab
  row sit 2px further in (`--zf-sidebar-edge`). Zen insets the URL bar by
  1px on `#urlbar-container` and 1px on `.urlbar-background` (the pill
  shape drops the second): `components/sidebar/edges.css` and
  `components/urlbar/edges.css` line them up.
- Pinned extensions (single toolbar): `#zen-overflow-extensions-list`, under the
  URL bar. The old `#TabsToolbar-customization-target` technique no longer works:
  extensions placed in `TabsToolbar` (Arc 2.0, Nebula) stack one per row in the
  tab area; unpin then pin them (the panel's Pin to Toolbar puts them in
  `nav-bar`). Zen 1.24b (CustomizableUI `getOverflowInfo`): the list only gets
  them when (URL bar icons + extensions) x 26px exceed
  `zen.view.overflow-webext-toolbar-threshold` (55) % of `#urlbar-container`'s
  width; below that they sit before `#page-action-buttons` in the URL bar.
- Single toolbar: `#zen-overflow-extensions-list` is the first child of
  `#titlebar` (flex column) before `#TabsToolbar`, which holds the Essentials,
  the tabs and `#zen-sidebar-foot-buttons`: `order` can put the row at the
  very bottom, not between the Essentials and the tabs.

## Library, media, Firefox sidebar

- The Library renders in light DOM; its Spaces cards copy the tab strip under a
  second `id="tabbrowser-tabs"`. Context menu rows hover with `-moz-menuhover`,
  not the `--panel-item-*` tokens.
- Zen plays the Library sprite on hover (`zen-library-sprite-hover`, 0.35s,
  `steps(36)`) and turns the space chevron (`transform 0.1s`) when the pinned
  tabs fold away (`zen-workspace[collapsedpinnedtabs]`).
- The Library never covers the page, except 8px in compact mode with WinUI
  corners (4px in Edge): `core/src/components/library/compact-mode.css` clips
  that band, and the page gets the clicks there.
- Zen 1.24 media card: `#zen-media-controls-toolbar` keeps its collapsed
  height and the hovered card grows over the tabs above it.
- Media card: `.zen-media-card` (only created when audible media plays). Zen
  hides it (`hidden`) while the video is in Picture-in-Picture.
- Firefox sidebar (Ctrl+B, history): its pages are chrome documents that get
  Sine's chrome sheet; lists are XUL trees (`tree`).
