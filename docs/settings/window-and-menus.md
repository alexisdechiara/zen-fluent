# Window and menus

Caption buttons, bookmarks toolbar, loading bar, icons, menus, scrolling.

Group header: `zen-fluent.ui.open-window` (open by default: `false`).

| Setting                                                                         | Preference                       | Values                                                                                                         | Default     |
| ------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------- |
| Caption buttons                                                                 | `zen-fluent.titlebar-style`      | `windows11` Windows 11<br>`rounded` Rounded<br>`rounded-accent` Rounded, accent color<br>`short` Short         | `windows11` |
| Auto-hide the bookmarks toolbar (shown while the pointer is over the toolbar)   | `zen-fluent.bookmarks-autohide`  | `true` / `false`                                                                                               | `false`     |
| Page loading bar (while a page loads, with Zen’s loading indicator on)          | `zen-fluent.loading-bar`         | `winui` WinUI ProgressBar<br>`zen` Zen’s indicator                                                             | `winui`     |
| Little Zen (the small window for quick links, apart from the URL bar; Zen 1.25) | `zen-fluent.little-zen`          | `explorer` File Explorer<br>`edge` Microsoft Edge popup<br>`peek` PowerToys Peek<br>`zen` Zen (its own layout) | `explorer`  |
| macOS-style arrows                                                              | `zen-fluent.mac-back-forward`    | `true` / `false`                                                                                               | `false`     |
| Menu tint (menus and panels; WinUI keeps them neutral)                          | `zen-fluent.menu-tint`           | `none` None (WinUI, white or dark gray)<br>`accent` Accent color<br>`space` Space color                        | `none`      |
| Back / Forward in the context menu                                              | `zen-fluent.context-navigation`  | `icons` Icons (Firefox)<br>`list` List (WinUI)<br>`commandbar` Command bar (File Explorer)                     | `icons`     |
| Hide menu shortcuts                                                             | `zen-fluent.hide-shortcuts`      | `true` / `false`                                                                                               | `false`     |
| Hide underlined letters in menus                                                | `zen-fluent.hide-access-keys`    | `true` / `false`                                                                                               | `false`     |
| Thin scrollbars in web pages (manual install only)                              | `zen-fluent.thin-scrollbars-web` | `true` / `false`                                                                                               | `false`     |

## Notes

- **Caption buttons**, "Rounded, accent color": the glyph only takes the accent
  on hover and press.
- **Auto-hide the bookmarks toolbar**: when the bookmarks toolbar is shown
  (`browser.toolbars.bookmarks.visibility`), it takes no height until the
  pointer is over the toolbar area, the keyboard is in it (F6, Tab), one of its
  menus is open, or a link is dragged over it. It slides in at WinUI’s normal
  duration, without motion when reduced motion is on, and comes in with the
  toolbar in compact mode.
- **Page loading bar**: a WinUI indeterminate ProgressBar (3 px, two accent
  indicators on a 2 s loop) along the top edge of the page, clipped by its
  corners; in split view, on the selected pane. It shows while Zen’s
  **Page loading indicator** is on (Zen settings group); with reduced motion it
  is a still accent line. **Zen’s indicator** keeps Zen’s pulsing pill.
- **Little Zen** (Zen 1.25, the small window links from other apps or
  Ctrl+Alt+click open in): its toolbar is drawn apart from the main
  window's URL bar, whose options (shape, accent line, floating color) stay
  out of it. **File Explorer**: Back, Forward and Refresh, the address in a
  text box at the start with a breadcrumb chevron after the site's icon,
  and Open in at the end as a split button. **Microsoft Edge popup**: a slim
  bar, the address light and read-only at a glance, Open in as a subtle
  button. **PowerToys Peek**: the site's name as a title (a field on hover
  or focus), Open in as an accent button. **Zen**: Zen's layout (Open in
  first, the URL centered) with WinUI controls. Every look gives the intro
  a TeachingTip and the downloads flyout cards; the window opened with the
  global shortcut (only a search box) keeps Zen's layout.
- **Back / Forward in the context menu**: icons (Firefox), a list (WinUI) or a
  command bar (File Explorer).
- **Thin scrollbars**: thin at rest, wider and stronger on hover (sidebar,
  Library, menus). The web pages option goes through `core/userContent.css`:
  with Sine under Zen 1.23, a mod's content sheet only reaches internal pages,
  so the option only works for a [manual install](../installation.md#manual-install).

**Menu tint**: WinUI menus and flyouts are neutral Acrylic, white in light
mode. **Accent color** mixes 14 % of Zen Fluent's accent (Windows' accent by
default) into them, **Space color** 14 % of the space's color. With
**None**, Zen Calmer Context Menu's "Apply the Zen space accent color"
gives way too: Zen Fluent decides the menus' color.
