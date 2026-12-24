# Essentials

The Essentials tiles, with choices modelled on the Windows taskbar: how the
selected tile is marked, size, layout and indicators.

Group header: `zen-fluent.ui.open-essentials` (open by default: `false`).

| Setting                                    | Preference                              | Values                                                                                                                                                                                                                                        | Default  |
| ------------------------------------------ | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Selected Essential                         | `zen-fluent.essentials.selected-style`  | `glow` Dash and favicon glow<br>`glow-only` Glow only<br>`arc` Arc (colored border, 3D edge)<br>`fill` Fill<br>`indicator` Taskbar indicator<br>`outline` Outline<br>`lift` Lift<br>`tint` Tint<br>`side` Side bar<br>`none` None (fill only) | `glow`   |
| Selected Essential color                   | `zen-fluent.essentials.selected-color`  | `accent` Accent<br>`space` Space color<br>`icon` Icon color                                                                                                                                                                                   | `accent` |
| Open page indicator                        | `zen-fluent.essentials.running`         | `none` None<br>`dot` Dot                                                                                                                                                                                                                      | `none`   |
| Hover                                      | `zen-fluent.essentials.hover`           | `fill` Fill<br>`reveal` Fill and soft light                                                                                                                                                                                                   | `fill`   |
| Tile border                                | `zen-fluent.essentials.border`          | `auto` Automatic (the fill's)<br>`none` None<br>`subtle` Subtle line<br>`strong` Strong line<br>`color` Icon color<br>`gap` Ring with a gap<br>`gap-color` Colored ring with a gap                                                            | `auto`   |
| Selected tile border                       | `zen-fluent.essentials.selected-border` | `auto` Automatic (the tiles' and the style's)<br>`none` None<br>`subtle` Subtle line<br>`strong` Strong line<br>`color` Selected Essential color<br>`gap` Ring with a gap<br>`gap-color` Colored ring with a gap                              | `auto`   |
| Border width                               | `zen-fluent.essentials.border-width`    | `auto` Automatic (the border's)<br>`thin` Thin (1 px)<br>`medium` Medium (2 px)<br>`thick` Thick (3 px)                                                                                                                                       | `auto`   |
| Labels                                     | `zen-fluent.essentials.labels`          | `hide` Icons only<br>`show` Icon and title                                                                                                                                                                                                    | `hide`   |
| Essentials per row                         | `zen-fluent.essentials-per-row`         | `auto` Automatic<br>`2` 2<br>`3` 3<br>`4` 4<br>`5` 5<br>`6` 6                                                                                                                                                                                 | `auto`   |
| Essentials width (automatic count per row) | `zen-fluent.essentials.width`           | `auto` Automatic (fill the row)<br>`40` 40 px<br>`48` 48 px<br>`56` 56 px<br>`64` 64 px<br>`72` 72 px<br>`80` 80 px                                                                                                                           | `auto`   |
| Icon size                                  | `zen-fluent.essentials.icon-size`       | `small` Small (16 px)<br>`medium` Medium (20 px)<br>`large` Large (24 px)                                                                                                                                                                     | `medium` |
| Essentials height                          | `zen-fluent.essentials.height`          | `auto` Automatic (the density’s)<br>`32` 32 px<br>`36` 36 px<br>`42` 42 px<br>`48` 48 px<br>`56` 56 px                                                                                                                                        | `auto`   |
| Space between Essentials                   | `zen-fluent.essentials.gap`             | `auto` Automatic (the density’s)<br>`0` 0 px<br>`2` 2 px<br>`4` 4 px<br>`6` 6 px<br>`8` 8 px<br>`12` 12 px                                                                                                                                    | `auto`   |
| Alignment                                  | `zen-fluent.essentials.align`           | `start` Left<br>`center` Center                                                                                                                                                                                                               | `start`  |
| Grey Essentials icons                      | `zen-fluent.essentials-gray`            | `true` / `false`                                                                                                                                                                                                                              | `false`  |

## Notes

- **Tile border** replaces the fill's own edge on every tile. Icon color
  and Colored ring with a gap take each tile's icon color when Zen Fluent
  Enhanced's Icon colors is on, else the Selected Essential color. The
  ring's gap is drawn inside the tile, so the tiles keep their size and
  spacing. On the selected tile, Arc, Outline and Tint keep their own
  border. **Selected tile border** sets the selected
  tile's apart, and wins over the selected style's own border (Arc, Outline,
  Tint); its color is the Selected Essential color. **Border width** (both
  borders) shows with a border that has one; Automatic is
  1 px for the lines and 1.5 px for the icon's color and the rings. In
  expert mode, Custom takes any width in px
  (`zen-fluent.essentials.border-width-custom`, at most 8 px); the border
  grows inward and the tile keeps its size.
- **Essentials per row**: Automatic keeps as many 36 px columns as fit, a lone row stretched across, or two columns when **Labels** shows the titles. A count sets 2 to 6 equal columns: the tiles keep their height and gap, and keep their width when their row is not full. A sidebar too narrow for the count keeps as many 36 px columns as fit; the collapsed sidebar stays one column.
- **Essentials width**: with Essentials per row on Automatic, the tiles
  stretch to fill each row. A width keeps them that wide, as many per row as
  fit, from the start of the row (never wider than the sidebar). Hidden when
  Essentials per row is a count, which sets the width itself.
- **Essentials height** and **Space between Essentials**: Automatic follows
  the density (42 px tiles 6 px apart, 36 px and 4 px in compact). The width
  stays the grid's: see Essentials per row.
- **Selected Essential**: how the selected tile is marked. All styles stay
  inside the tile.
  - _Dash and favicon glow_ (default): the card tile with a dash under the
    icon (the Edge style raises the tile instead), and Zen's blurred favicon
    glow behind it, at half Zen's strength, while
    `zen.theme.essentials-favicon-bg` is on.
  - _Glow only_: the favicon glow alone, on the tile at rest, without the dash;
    drawn by Zen Fluent, so it shows even with Zen's glow setting off.
  - _Arc_: a 2 px border in the color, a light top edge and a dark 3 px bottom
    edge (the lip is drawn inside the tile: the grid would cut an outer one).
  - _Fill_: the tile in the color; glyph icons turn black or white, whichever
    reads on it, and a favicon gets a thin outline of that color.
  - _Taskbar indicator_: a neutral fill and a 16 px rounded bar under the icon,
    like the Windows taskbar's running app.
  - _Outline_: a 2 px ring inside the tile, no fill (the WinUI focus look).
  - _Lift_: a lighter fill, a soft shadow, 1 px up.
  - _Tint_: 25 % of the color with a 1 px border of it.
- **Selected Essential color**: the accent, the current space's color (Zen's
  `--zen-primary-color`, the dominant color of the space's theme), or the
  icon's color: the favicon blurred until only its color is left, as Zen's
  glow does, for the fills (Fill, Tint, Arc's tint) and the marks (dash,
  taskbar pill, side bar). Rings and borders (Arc, Outline, Tint's border)
  keep the accent, unless Zen Fluent Enhanced's **Icon colors** is on: it reads
  the icon's exact color, which then paints them, the fills and the marks
  ([docs/enhanced.md](../enhanced.md)). Contrast themes keep the system colors whatever the
  choice. Hidden with Lift and Glow only, which use no color.
- **Alignment**: Left keeps the grid. Center centers each row, the last one
  too, like the centered Windows taskbar; the tiles keep the width set above
  (or the column of a count per row), else they are nearly square (the
  height less 4 px). The extensions row has its own Alignment (Extensions
  group).
- **Icon size**: the favicon, 16, 20 or 24 px like the taskbar's small, medium
  and large icons; the tile keeps its height.
- **Open page indicator**: Dot puts a 4 px grey dot under every loaded
  Essential that is not selected, like a running app on the Windows taskbar;
  unloaded tiles have none. With **Selected Essential** on Taskbar indicator,
  the tiles read like the taskbar: a pill for the selected app, dots for the
  open ones.
- **Hover**: the hover fill alone, or with a soft light rising from the bottom
  edge under the icon, as the taskbar lights an app under the pointer.
- **Labels**: icons only, or the page title under each icon in 10 px text
  (cut with an ellipsis); the tiles grow 14 px taller. A wider tile (Essentials
  width, or fewer per row) shows more of the title. The collapsed sidebar
  keeps icons only.

## Taskbar settings found elsewhere

- Material and transparency: **Material** and **Tint opacity** (Appearance).
- Indicator color: **Selected Essential color** (accent, space or icon); a custom
  accent is the Appearance group's **Accent color**. The site's own color
  needs a script: it will come with Zen Fluent Enhanced.
- Badges (count, dot, none): the Extensions group's **Badges**.
