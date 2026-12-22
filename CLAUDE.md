# Zen Fluent

Sine mods for Zen Browser 1.23+: Mica, Mica Alt, Acrylic and WinUI 3 controls,
or the Microsoft Edge look (`zen-fluent.style`). Two mods in one repository:
**Zen Fluent** (`core/`, CSS only) and **Zen Fluent Enhanced** (`enhanced/`,
JavaScript, one script per feature). The project is public: **English first**
(code, comments, docs, settings labels). The owner writes to Claude in French:
answer in French.

## Working together

- Ask your questions together before you start, then carry on to the end. List
  the assumptions you made in your last message. Something irreversible that was
  not asked for is still a question.
- Do what was asked. Note other improvements at the end, without making them.
- Check what you changed, then run the full checks once at the end.
- When another agent objects, check whether the objection holds before you stop.

## Rules by area

What Zen, Firefox and Sine really do, checked in the browser, is in these files.
Claude Code loads each one when it opens a matching file; read the others when a
task needs them.

| Area                                                 | File                              |
| ---------------------------------------------------- | --------------------------------- |
| How Sine installs, updates and runs the mods         | `.claude/rules/sine.md`           |
| CSS in the browser window: sheets, prefs, Shadow DOM | `.claude/rules/css.md`            |
| Sidebar, Library, Essentials, media card, split view | `.claude/rules/sidebar.md`        |
| Window, URL bar, menus, notifications, Little Zen    | `.claude/rules/window.md`         |
| about:preferences, Zen's settings window, our page   | `.claude/rules/settings-pages.md` |
| Enhanced's scripts and other mods                    | `.claude/rules/scripts.md`        |
| Windows installer                                    | `.claude/rules/installer.md`      |

To test in a real Zen, use the `test-zen` skill. `/check-mods` checks the other
mods; it only runs when asked. What still needs a real desktop is listed in
`docs/to-check.md`.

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
- `installer/`: the Windows installer (WinUI 3 app, built only by CI) and the
  same steps as a PowerShell script. Keep both in step.
- `docs/`: installation, `docs/settings/<group>.md`, Enhanced, contributing.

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

## Decisions

- Keep the `zen-fluent.*` prefix and the mod ids: changing them loses users'
  values.
- Root `theme.json` for Zen Fluent rather than one inside `core/`: existing
  installs update without migration, and only Enhanced uses Sine's shared
  `sine-mods/temp` folder.
- `@import` rather than a build: Sine resolves relative imports.
- MIT licence with third-party notices; git history left untouched.
- No fx-autoconfig: Sine ships its own loader that writes the same files.
