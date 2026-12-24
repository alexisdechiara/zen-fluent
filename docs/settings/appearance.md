# Appearance

Style, material, accent color, corners and their radius, density, font and Acrylic blur.

Group header: `zen-fluent.ui.open-appearance` (open by default: `true`).

| Setting                                                                                                               | Preference                           | Values                                                                                                                                                                            | Default    |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Interface style                                                                                                       | `zen-fluent.style`                   | `winui` WinUI 3 (Windows 11)<br>`edge` Microsoft Edge (Fluent 2)                                                                                                                  | `winui`    |
| Backdrop material (the same as the Mica For Everyone rule for zen)                                                    | `zen-fluent.material`                | `mica` Mica<br>`mica-alt` Mica Alt (Tabbed)<br>`acrylic` Acrylic                                                                                                                  | `mica`     |
| Tint opacity (how much of the material's color covers the transparent window)                                         | `zen-fluent.tint-opacity`            | `auto` Automatic (the material’s)<br>`none` None (the backdrop alone)<br>`light` Light (40 %)<br>`strong` Strong (85 %)<br>`solid` Solid (no transparency)<br>`custom` Custom     | `auto`     |
| Custom opacity (a percentage, for example 50%)                                                                        | `zen-fluent.tint-opacity-custom`     | text                                                                                                                                                                              | `64%`      |
| Space color (a color picked in Zen's gradient picker tints the window)                                                | `zen-fluent.space-color`             | `zen` Zen's gradient, the material without one<br>`material` Always the material                                                                                                  | `zen`      |
| Accent color                                                                                                          | `zen-fluent.accent`                  | `system` Windows accent<br>`zen` Zen workspace color<br>`blue` Blue<br>`violet` Violet<br>`mint` Mint<br>`orange` Orange<br>`pink` Pink<br>`graphite` Graphite<br>`custom` Custom | `system`   |
| Custom color (any CSS color: #0078d4, rgb(0 120 212), teal…)                                                          | `zen-fluent.accent-custom`           | text                                                                                                                                                                              | `#0078d4`  |
| Corners and gaps                                                                                                      | `zen-fluent.corners`                 | `winui` WinUI (no gaps)<br>`zen` Zen (rounded, with gaps)                                                                                                                         | `winui`    |
| Corner radius (buttons, tabs, cards and menus; circles and pills stay round)                                          | `zen-fluent.corner-radius`           | `auto` Automatic (the style’s)<br>`square` Square<br>`small` Small (2 px)<br>`medium` Medium (4 px)<br>`large` Large (8 px)<br>`custom` Custom                                    | `auto`     |
| Custom radius (of buttons and tabs, in px, for example 6px; cards and menus follow)                                   | `zen-fluent.corner-radius-custom`    | text                                                                                                                                                                              | `6px`      |
| Density (row and control heights; not Zen’s compact mode)                                                             | `zen-fluent.density`                 | `standard` Standard<br>`compact` Compact (WinUI compact sizing)                                                                                                                   | `standard` |
| Expert mode (more settings: gaps around the page, its corners, the sidebar’s padding, row height, space between tabs) | `zen-fluent.expert`                  | `true` / `false`                                                                                                                                                                  | `false`    |
| Gap around the page (expert)                                                                                          | `zen-fluent.page-gap`                | `auto` Automatic (the style’s)<br>`0` None<br>`2` 2 px<br>`4` 4 px<br>`8` 8 px<br>`12` 12 px<br>`16` 16 px<br>`custom` Custom                                                     | `auto`     |
| Custom gap around the page                                                                                            | `zen-fluent.page-gap-custom`         | a length in px                                                                                                                                                                    | `6px`      |
| Gap between the sidebar and the page (expert)                                                                         | `zen-fluent.page-gap-sidebar`        | `auto` Automatic (the style’s)<br>`0` None<br>`2` 2 px<br>`4` 4 px<br>`8` 8 px<br>`12` 12 px<br>`16` 16 px<br>`custom` Custom                                                     | `auto`     |
| Custom gap beside the sidebar                                                                                         | `zen-fluent.page-gap-sidebar-custom` | a length in px                                                                                                                                                                    | `6px`      |
| Page corners (expert)                                                                                                 | `zen-fluent.page-radius`             | `auto` Automatic (the style’s)<br>`0` Square<br>`4` 4 px<br>`8` 8 px<br>`12` 12 px<br>`16` 16 px<br>`24` 24 px<br>`custom` Custom                                                 | `auto`     |
| Custom page corners                                                                                                   | `zen-fluent.page-radius-custom`      | a length in px                                                                                                                                                                    | `10px`     |
| Font                                                                                                                  | `zen-fluent.font`                    | `segoe` Segoe UI Variable<br>`aptos` Aptos<br>`system` System font<br>`custom` Custom                                                                                             | `segoe`    |
| Custom font (a font name, for example Inter or Fira Sans)                                                             | `zen-fluent.font-custom`             | text                                                                                                                                                                              | `(empty)`  |
| Text selection in the accent color                                                                                    | `zen-fluent.accent-selection`        | `true` / `false`                                                                                                                                                                  | `true`     |
| Acrylic blur (split view header and Glance buttons)                                                                   | `zen-fluent.acrylic-blur`            | `auto` Automatic (20 px)<br>`none` None<br>`light` Light (10 px)<br>`strong` Strong (30 px, as in WinUI)<br>`custom` Custom                                                       | `auto`     |
| Custom blur (a radius in px, for example 30px)                                                                        | `zen-fluent.acrylic-blur-custom`     | text                                                                                                                                                                              | `20px`     |
| Acrylic noise (menus, panels and floating surfaces)                                                                   | `zen-fluent.acrylic-noise`           | `true` / `false`                                                                                                                                                                  | `false`    |

## Notes

- **Expert mode** (on the settings page's Overview, in Sine's
  dialog here): shows (and applies) the settings marked "expert" in every
  group: **Interface style** (a theme sets it otherwise: Windows 11,
  Microsoft Edge), the gap between the page and the window's edges, the
  gap beside the sidebar, the page's corners (Appearance), the sidebar's
  padding (Sidebar), the row height and the space between tabs (Tabs). It
  also gives every numeric setting a **Custom (expert mode)** value: the
  Essentials (per row, width, height, gap), the extensions row (columns,
  rows, icon and button size, gap) and Zen Fluent Enhanced's times (tab
  archive, hover card delay, sleeping tabs, focus session length). A
  custom value is a number (`6px` or `6` for a length); anything else falls
  back to the usual value. Turned off, the expert settings keep their
  values but no longer apply. With WinUI corners, a gap around the page
  makes it a floating card, rounded and stroked all round.
- **Interface style**: see [Edge style](../core.md#edge-style). In the Edge style,
  **Corners and gaps** does not apply and its row is hidden.
- **Density**: compact follows WinUI’s compact sizing. Controls (buttons,
  text boxes, combo boxes) go from 32 to 24 px, list rows from 40 to 32 px,
  sidebar tabs, folders and Library rows from 36 to 32 px, tree rows from 32 to
  24 px, menu rows from 32 to 28 px, toolbar and icon buttons to 28 px, and
  Essentials from 42 to 36 px, and the URL bar’s field to 28 px in every shape
  (the bar keeps Zen’s box, so nothing around it moves). Text keeps its size. Dialogs and internal pages
  keep the standard sizes. It is not Zen’s compact mode, which hides the
  sidebar and the toolbar.
- **Custom color** accepts any CSS color (`#0078d4`, `rgb(0 120 212)`,
  `teal`…). Its row only shows when the accent is **Custom**. An invalid value
  falls back to the Windows accent, and so do internal pages (`about:`), where
  Sine does not pass text settings. A color too light for light mode is
  darkened where it marks the interface, and one too dark for dark mode is
  lightened.
- **Tint opacity**: how much of the material's tint covers the system
  backdrop (Mica For Everyone, macOS, transparent Linux). **Follow the
  material** keeps each one's own: Mica 64 %, Mica Alt 79.75 % (nothing over
  Windows' own Mica Alt), Acrylic 80.64 % in light and 87.04 % in dark. The
  other values set one opacity for every material, Mica Alt on Windows
  included: none shows the backdrop alone, solid hides it. Zen's compact
  sidebar, over the page, follows with the matching single coat. It does
  nothing on an opaque window (no Mica, no transparency) nor in a contrast
  theme.
- **Custom opacity**: a percentage such as `50%` (`50` alone means percent;
  above 100 counts as 100). Its row only shows when the opacity is
  **Custom**. An invalid value keeps the material's own opacity.
- **Font**: Segoe UI Variable (default), Aptos, the system font or a custom
  font. A custom font is one font name (`Inter`, `Fira Sans`, `"Fira Sans"`)
  or a list of one-word names (`Inter, Arial`). An invalid value, or a list
  mixing both forms, falls back to Segoe UI Variable, and so do internal pages.
  Its row only shows when the font is **Custom**.
- **Text selection in the accent color**: the interface and internal pages,
  never web pages.
- **Acrylic noise**: about 2 %, like WinUI's AcrylicBrush, on menus, panels,
  the split view header, Glance buttons, the status text and floating surfaces
  (not with Mica Alt). It goes away without hardware acceleration, with reduced
  transparency and in high contrast.
- **Corner radius**: **Automatic** keeps each style's radii for
  controls, cards and overlays: WinUI 4 / 8 / 8 px, Zen corners 8 / 10 / 12 px,
  Edge 8 / 8 / 12 px. The other values set the radius of buttons, tabs, rows
  and fields (square 0, small 2 px, medium 4 px, large 8 px, or custom); cards
  and overlays (the page card, menus, flyouts, dialogs) keep the style's ratio
  to it, so large in the WinUI style gives 8 / 16 / 16 px. Circles and pills
  stay round. With Mica popups (Windows 11), Windows draws the corners of menus
  and panels itself.
- **Custom radius**: a length such as `6px` (`6` alone means pixels). Its row
  only shows when the corner radius is **Custom**. An invalid value (text, a
  percentage, a negative length) falls back to the style's radii, and so do
  internal pages and the Firefox sidebar's pages, where Sine does not pass
  text settings.
- **Acrylic blur**: the blur behind the split view header and Glance's
  buttons, the two translucent Acrylic surfaces: 20 px by default, none, 10 px,
  30 px (WinUI's AcrylicBrush) or custom. Firefox does not blur a web page
  behind the interface, so over a page only the interface behind them is
  blurred; the other surfaces over the page are solid. No blur without
  hardware acceleration, with reduced transparency or in a contrast theme,
  whatever the setting.
- **Custom blur**: a length such as `30px` (`30` alone means pixels). Its row
  only shows when the blur is **Custom**. An invalid value falls back to 20 px.
