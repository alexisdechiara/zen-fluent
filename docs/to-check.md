# Still to check

What headless tests cannot show, and what comes next.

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
