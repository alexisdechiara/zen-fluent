---
paths:
  - "core/**/*.css"
  - "enhanced/**/*.css"
---

# CSS in Zen

Zen's source (`zen-browser/desktop`, `src/zen`) is the reference for selectors.

## Sheets, preferences and Shadow DOM

- **User** sheets apply inside Shadow DOM (simple selector on the inner element);
  `::part()`, `:host()` and `:host-context()` never match from them. To scope a
  rule to one component, key it on a marker inside its shadow root (e.g.
  `link[href$="/infobar.css"] ~ .container` for `notification-message`), or set
  a custom property on the host and test it with `@container style(--x: v)`.
- `-moz-pref()` works live in `about:preferences`, also for a Firefox preference
  (`browser.tabs.hoverPreview.enabled`). `-moz-pref(name, false)` only matches an
  explicit `false`: a setting on by default reads `not (-moz-pref(name, false))`.
- `-moz-pref()` also works in the media list of an `@import` in the user sheet
  (Gecko 158): the imported sheet drops out or comes back live, in every chrome
  document (dialogs, Firefox sidebar pages) and in `about:` pages. `@import`
  cannot sit inside `@media`, so each file carries its own condition.
- `-moz-pref(name, "v")` is false while the pref does not exist: write a
  condition as the list of the other values, never `not (-moz-pref(name, v))`
  for a non-default look.
- An `!important` value on an animated property stops the animation (user
  `!important` beats animations).
- XUL attributes map to `!important` UA rules in `xul.css` (`[flex="1"]`,
  `[align]`, `[pack]`): they beat user `!important`. Work around them
  (`max-height`, `align-self`, margins) instead of fighting them.
- Tokens are also declared on `tooltip`: the document's default tooltip
  (`tooltiptext`, `title=`) is native anonymous content, outside `:root`.
  Headless on 2026-10-29, that tooltip (`tooltip[default][page]`) matched only
  `xul.css` rules (4px, padding 2px 3px): check on the real desktop whether the
  tokens and `tooltips/box.css` reach it.
- Accent text selection (`core/src/features/accent-selection-browser.css`) only
  reaches chrome documents; `core/src/content/accent-selection.css` does it for
  `about:` pages, except `about:blank` / `about:srcdoc` (web page frames, text
  editors): `regexp()`, because `url-prefix("about:")` includes them.

## Values

- Firefox 158 supports `sign()` and typed arithmetic (length / length gives a
  number) in chrome CSS.
- Firefox 159 refuses any percentage in a `<number>` context (`50% / 1%`,
  `sign(50%)`): `progress(p, -100%, 100%)` in a `<length-percentage>`
  registered property turns it into a length, then length / 1px a number.
  `progress()` is clamped to 0..1. Relative color syntax works
  (`oklch(from c clamp(0, (0.7 - l) * 1000, 1) 0 0deg)` = black or white).
- Zen sets `corner-shape: superellipse(2.3)` on every element (Windows): a 50 %
  radius gives a rounded square. `core/src/base/corner-shape.css` sets `round`
  back (WinUI) and on circles / pills; add any new round element there.
- Edge style: `core/src/base/corner-shape.css` sets `corner-shape: round`
  everywhere under `zen-fluent.style` = `edge`; page card 4px away, radius 8,
  1px hairline.
- Firefox 158 reads `--toolbarbutton-background-color-hover` / `-active`, not
  `--toolbarbutton-hover-background`; `--toolbarbutton-icon-size` is resolved on
  `:root` (compute a width on the button itself).
- A toolbarbutton's `::after` takes `content: url()` and inherits
  `-moz-context-properties`: a context-fill glyph drawn there matches the real
  icon pixel for pixel (animated icons turn that copy).
- Mod icons (`core/icons/`, `stroke="context-fill"`): invisible without
  `svg.context-properties.content.enabled` (files outside `chrome://`); every
  icon override is in `core/src/features/fluent-icons/`, behind that preference
  and `zen-fluent.fluent-icons`. Library: animated sprite `.zen-library-sprite`;
  workspaces: `img.zen-workspace-icon[src$="/selectable/<name>.svg"]` (replaced
  with `content: url()`); folders: inline SVG in `.tab-group-folder-icon`.

## Colors and materials

- Zen writes `--zen-main-browser-background*` inline on every
  `.zen-browser-generic-background`: override them on those elements, not only
  `:root`.
- Zen 1.24 sets `zen-default-theme="true"` on the root while the space has
  no color in the gradient picker (Zen then writes a transparent or grey
  `--zen-main-browser-background`); with a color it writes the gradient,
  with the picker's opacity, on `.zen-browser-generic-background`'s
  `::after` (`ZenGradientGenerator.mjs`, `getGradient`).
- Firefox does not blur web content behind a `backdrop-filter`: an Acrylic
  surface over the page shows it sharp. Everything that floats over the page
  (open URL bar, compact sidebar and top bar, find bar, dialogs) takes
  `--zf-acrylic-over-page` (solid color).
- `zen.theme.acrylic-sidebar` / `acrylic-urlbar` (transparent background + blur):
  cancelled by the mod's user `!important` (checked).
- With Mica popups (Windows 11) the CSS radius of `menupopup` / `panel` and their
  content is 0: Windows draws the corners, so the radius settings do not reach
  them; `--panel-border-radius` only matters without Mica popups.

## Right to left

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
