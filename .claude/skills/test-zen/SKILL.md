---
name: test-zen
description: Test Zen Fluent or Enhanced in a real headless Zen driven by Marionette. Use to check a CSS or script change on screen, try a fix live, compare two versions, take README screenshots, or run the campaign before a release.
---

A change is checked when the computed style is right **on the element on screen** (not its container), the console shows no error from the mods, and a screenshot looks right.

Run Zen with `--headless`. Never send keys or clicks to the owner's desktop: a visible window is only for when the owner asks, or for what headless cannot show (Mica, panels).

After a new feature: `npm run lint`, `npm run check`, then a check in Zen. Before a release: every value of each setting, applied live.

## Start a test Zen

- `zen.exe -no-remote -profile <test profile> --headless --marionette --remote-allow-system-access`, with the environment variable `MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1` (the flag alone is refused).
- Sine: copy `chrome/utils` and `chrome/JS` from an existing profile. Make this repository a junction at `chrome/sine-mods/Zen-Fluent`, and `enhanced/` one at `chrome/sine-mods/Zen-Fluent-Enhanced`, and declare both in `sine-mods/mods.json` (style `core/chrome.css` / `core/userContent.css`).
- Several agents can test at once: one headless instance each, with its own profile and Marionette port.
- Welcome screens to skip: `zen-fluent.enhanced.welcome.seen`, `zen.better-gradient-picker.welcome-screen.seen`, `librarytweaks-welcome-seen`.
- Reinstalling Zen deletes Sine's `config.js` / `config-prefs.js` (installer or admin copy): copy the install to a folder of your own.

## Reload and try a fix

- Hot reload: `ChromeUtils.clearResourceCache()`, then `windowUtils.removeSheet` / `loadSheet` of `chrome://sine/content/chrome.css`. ES modules in `lib/` need a restart.
- At startup the first window can keep the previous session's sheet: reload it, and check `--zf-accent` on `:root` before trusting a test.
- To try a fix, empty the child sheet with `deleteRule` and `loadSheet` the patched copy. `CSSStyleSheet.disabled` does nothing on an `@import` child.
- Enhanced scripts: `loadSubScript` refuses `file://`. Put a test script under `chrome/sine-mods/<folder>/` and load `chrome://sine/content/<folder>/<file>`. `triggerUnloadListener(url, window)` of Sine's manager runs a script's clean-up.
- Text settings: Sine rebuilds their variable only from its dialog. Set the variable yourself too.

## Marionette

- Raise the 30 s script timeout with `WebDriver:SetTimeouts`. Async scripts get the resolve callback as their last argument (`resolve` is reserved).
- It ends the running script when a content prompt opens: load the code in the window (`loadSubScript`, timers) and read the result afterwards.
- It dismisses user prompts (`commonDialog`) before every command: to test a dialog, open one that is not a prompt (`Sanitizer.showUI(window)`).
- A tab left loading blocks the next session: call `gBrowser.selectedBrowser.stop()` before a script ends.
- `windowUtils.sendMouseEvent` no longer exists. Glance only opens with a real click (Alt+click through WebDriver actions). Sine's dialog dropdowns open and pick through a WebDriver click in the `content` context.
- `about:preferences` must be the front tab (no layout otherwise) and reloads on `#sync`: `gotoPref("paneSineMods")`.
- Pick the main window with `:not([zen-little-window])`, never `getMostRecentWindow`: Zen keeps a preloaded Little Zen.

## Read styles

- Chrome and user sheets report no CSS error to the console: validate values with stylelint (`declaration-property-value-no-unknown`).
- `InspectorUtils.getMatchingCSSRules` shows which rule wins.
- Compare properties by name: enumerating a computed style stops at `length` and leaves out some registered properties, such as `--zf-accent-custom`, which `getPropertyValue()` returns.
- A refactor that must not change the look: compare the flattened declarations (selector chain, property, value) of both versions, then A/B in **one** instance: remove Sine's sheet, `loadSheet` one entry file, snapshot every element's computed style, swap, repeat twice to measure noise. Two identical runs differ on about 85 elements.
- `ui.useAccessibilityTheme = 1` emulates forced colors, `ui.prefersReducedMotion = 1` reduced motion, `intl.l10n.pseudo` = `bidi` right to left, `intl.locale.requested` = `fr` French.

## Screenshots

- Panels and popups are separate widgets, missing from window screenshots: clone their content into the window.
- `WebDriver:TakeScreenshot` ends a page load in progress, and `drawSnapshot` paints remote pages over the chrome: picture an overlay of a loading page on a static page. A server that sends a chunk, then waits, keeps a tab `[busy]`.
- They fail while the Windows session is locked.
- Mica never shows in them: capture the screen (`CopyFromScreen`, DPI-aware process) with the window active (`SetForegroundWindow` from a process the app started).
- README images: 1280 x 800, with the pages of Zen's own website videos (Essentials Discord, Element, ChatGPT, Reddit, GitHub, YouTube; space "Personal" with ChatGPT and YouTube pinned; tryalcove.com and its /download page; Wikipedia "Dachshund" for Glance). No local path visible: serve pages under real addresses. `zen.view.window.scheme`: 0 dark, 1 light, 2 system. For light shots on a dark Windows, set `ui.systemUsesDarkTheme` = 0 and reload the tabs, or SVG favicons stay white.

## Visible window (only when the owner asks)

- Drive it with WebDriver actions inside the browser, never OS input, and capture only the window's rectangle (virtual screen coordinates, negative on a screen left of the main one).
- Keys sent in the content context never reach the chrome: send them in the chrome context with the page focused.
- A synthesized hover in a page is dropped within about 100 ms, so a held hover cannot be tested without moving the real cursor.
