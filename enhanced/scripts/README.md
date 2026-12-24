# Zen Fluent Enhanced scripts

One feature = one `<name>.uc.js` file, declared in `enhanced/theme.json`:

```json
"scripts": {
  "scripts/<name>.uc.js": { "include": ["chrome://browser/content/browser.xhtml"] }
}
```

and one checkbox, `zen-fluent.enhanced.<name>`, in `enhanced/preferences.json`.
A script for another chrome window lists that window instead (the Boost
editor: `chrome://browser/content/zen-components/windows/zen-boost-editor.xhtml`).
`npm run check` enforces both, the header and the two calls below.

## Template

```js
// Zen Fluent Enhanced: <what the feature does>.
{
  const { ZFFeature } = ChromeUtils.importESModule(
    "chrome://sine/content/Zen-Fluent-Enhanced/scripts/lib/zf-feature.sys.mjs",
  );

  const feature = ZFFeature.attach(window, {
    name: "<name>",
    // default: true,  // when the checkbox is on by default
    // private: false, // never in a private window (the features that color the window)
    // little: false, // never in a Little Zen window (no sidebar: its cards, the tour)
    start(ctx) {
      // Everything added through ctx is undone when the feature stops:
      // ctx.listen(target, type, fn), ctx.observePref(name, fn),
      // ctx.observe(topic, fn), ctx.mutations(target, options, fn),
      // ctx.timeout(fn, ms), ctx.interval(fn, ms),
      // ctx.element(tag, attributes, parent), ctx.attribute(el, "zf-…"),
      // ctx.styleProperty(el, "--zf-…", value), ctx.onCleanup(fn).
    },
    // stop(ctx) { … }  // only for what ctx does not know about
  });

  window.addUnloadListener?.(() => feature.destroy());
}
```

`ZFFeature` (`lib/zf-feature.sys.mjs`) starts the feature when its pref turns
`true` (a missing pref reads as `default`, which must match the checkbox's
`defaultValue`: Sine only writes that value once its settings page is built), stops it when it turns `false` or the window closes, and replaces an
instance left by an earlier run of the script. A failure in `start()` is logged
and undone.

## Shared modules (`lib/`)

- `zf-feature.sys.mjs`: the life cycle above.
- `zf-compact.sys.mjs`: `setCompact(window, value)`, compact mode in one
  window without changing the state the next startup opens in.
- `zf-colors.sys.mjs`: `iconOf(tab)` (the icon Zen shows), `iconColor(window,
url)` (dominant color of an icon, cached per process), `pageTopColor(window, browser)` (the color across the top of a page, drawn in the chrome), `chroma()`, `rgb()`.
- `zf-archive.sys.mjs`: the tab archive file, shared by every window
  (`list`, `add`, `remove`, `prune`, `subscribe`).
- `zf-store.sys.mjs`: `JSONStore`, a list in a JSON file of the profile:
  queued changes that reject when they are not on disk, a damaged file kept
  aside. The archive and the shelf (`zf-shelf.sys.mjs`) use it.
- `zf-sheets.sys.mjs`: `useSheet(url, "agent" | "user")`, a sheet for every
  document (web pages included) through the style sheet service; its files
  live in `enhanced/content/` and scope themselves with `@-moz-document`.
- `zf-settings.sys.mjs`: `about:zen-fluent` (the Zen Fluent pane's page in
  `enhanced/settings/`), registered while a window uses it
  (`useAboutPage()`), and `openSettings(window, section)`, which opens
  `about:preferences#zenFluent`.
- `zf-stats.sys.mjs`: `siteDays(from)`, visits and time on pages per day and
  site, read from Places.
- `zf-library.sys.mjs`: `librarySurface(ctx, spec)`, a feature's board as
  a tab of Zen's Library (a panel from a bottom-row button while the
  Library is off); compatible with ZenLibraryTweaks' sections. Tab labels
  in `enhanced/l10n/<locale>/zen-fluent-enhanced.ftl`.
- `zf-l10n.sys.mjs`: the interface in French when Zen is: `t(text)`,
  `translate(node)`, `watch(doc)`, and every element with a `zf-` id or
  class in the browser windows (from `ZFFeature.attach`). Strings live in
  `enhanced/l10n/fr/strings.json`, keyed by the English text; write UI text
  in English, then add its translation there. A name the user gave takes
  `translate="no"`.
- `zf-spaces.sys.mjs`: settings per space (`SETTINGS`, `activate(space)`,
  `setOverride`, `clearSpace`, `restoreAll`), shared by
  `space-settings.uc.js` and the settings page's Spaces page.
- `zf-toast.sys.mjs`: `showToast(window, text, { action })`, a short message at the bottom
  of the window (`enhanced/src/toast.css`); Zen's own toasts only take its
  Fluent string ids.

Scripts cannot run code in web pages: Firefox refuses a window actor from a
profile mod in web content processes (CLAUDE.md, "Sine 2.3"). Style sheets
can reach them (`zf-sheets.sys.mjs`).

## How Sine 2.3 runs scripts (read in its code)

- `.uc.js` scripts are loaded with `loadSubScript` into every window their
  `include` matches, when the window loads and again whenever Sine rebuilds the
  mod (install, update, enable). Before a rebuild runs a script again, Sine
  calls the callback the script gave to `window.addUnloadListener`; without one
  it takes the script as still loaded and skips it. Disabling or removing the
  mod calls the callbacks too.
- Sine keys that callback on the file that calls `addUnloadListener`: the
  script must call it itself (a shared module would register its own file).
- `.sys.mjs` files declared in `scripts` are imported once at startup and never
  unloaded; `.uc.mjs` files are imported afresh at each rebuild. Zen Fluent
  Enhanced uses neither for features: the shared modules in `lib/` are not
  declared, only imported by the scripts. An ES module is loaded once per
  process: a change to `lib/` reaches the browser after a restart.
- Sine has no per-script switch: hence a checkbox per feature.
- JavaScript from a mod installed from GitHub only runs when
  `sine.allow-unsafe-js` is `true` (Sine's "JS from unofficial sources"
  checkbox), unless the mod comes from the Sine store.

## Rules

- All the code goes in a `{ … }` block: no global `let` / `const`.
- Elements, classes and attributes the scripts add are prefixed `zf-`, style
  properties `--zf-`; preferences `zen-fluent.enhanced.*`.
- Styles for the added elements go in `enhanced/src/<name>.css`, imported by
  `enhanced/chrome.css`. Anything CSS can do stays in Zen Fluent (`core/`),
  which never depends on Enhanced.
- Never run another mod's JavaScript; code taken from one keeps its licence
  notice (`THIRD-PARTY-NOTICES.md`).
