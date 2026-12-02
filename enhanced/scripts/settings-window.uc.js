// Zen Fluent Enhanced: Zen Fluent's settings in Zen's settings window.
//
// Zen 1.25 (Twilight first) has its own settings window
// (zen-settings-window.xhtml, windowtype Zen:Settings): a list of panes on
// the left, Zen's settings on the right; about:preferences is its "More
// settings". This script, run in that window, adds a Zen Fluent pane at
// the end of the list: the whole settings page (enhanced/settings/, in its
// embedded layout) in a frame filling the pane, and the page's sections
// under the Zen Fluent entry while the pane is shown. The window's Mods
// entry opens the page's Mods section (Sine's mods) instead of Zen's own
// marketplace. It follows the settings-page feature
// (zen-fluent.enhanced.settings-page). openSettings()
// (lib/zf-settings.sys.mjs) opens this window on the pane, on a section
// with window.zfShowSettings(section) or the window's argument
// "zen-fluent:<section>".
//
// Zen's window shows a pane by its category's data-pane and titles it from
// the category's data-l10n-id: the title of this pane is set here, once
// Zen is done with it.
{
  const { ZFFeature } = ChromeUtils.importESModule(
    "chrome://sine/content/Zen-Fluent-Enhanced/scripts/lib/zf-feature.sys.mjs",
  );
  const { t } = ChromeUtils.importESModule(
    "chrome://sine/content/Zen-Fluent-Enhanced/scripts/lib/zf-l10n.sys.mjs",
  );

  const PANE = "zen-fluent";
  const BASE = "chrome://sine/content/Zen-Fluent-Enhanced/settings/";
  const PAGE = `${BASE}settings.html?embed`;
  const ICONS = `${BASE}icons/`;
  const SHEET = `${BASE}settings-window.css`;
  const NAV_PREF = "zen-fluent.enhanced.settings-window-nav";

  const feature = ZFFeature.attach(window, {
    name: "settings-page",
    default: true,
    start(ctx) {
      const win = ctx.window;
      const doc = ctx.document;
      if (doc.documentElement.getAttribute("windowtype") !== "Zen:Settings") {
        return;
      }

      const setUp = () => {
        const zen = win.gZenSettingsWindow;
        const list = doc.getElementById("zen-settings-categories");
        const panes = doc.getElementById("zen-settings-panes");
        const title = doc.getElementById("zen-settings-title");
        if (!zen || !list || !panes || !title) {
          return;
        }

        ctx.element(
          "html:link",
          { rel: "stylesheet", href: SHEET },
          doc.querySelector("linkset") ?? doc.documentElement,
        );

        // The window's title ("Settings", in Zen's language) for Zen
        // Fluent's title bar (core settings-window/layout.css), as PowerToys
        // shows its own name: CSS cannot read it
        const root = doc.documentElement;
        const showTitle = () => {
          const text = root.getAttribute("title") || doc.title || "";
          root.style.setProperty("--zf-sw-title", JSON.stringify(text));
        };
        showTitle();
        ctx.mutations(
          root,
          { attributes: true, attributeFilter: ["title"] },
          showTitle,
        );
        ctx.onCleanup(() => root.style.removeProperty("--zf-sw-title"));

        // -------- The entry, its sections and the pane --------
        const button = ctx.element("html:button", {
          id: "zf-sw-category",
          class: "zen-settings-category",
          role: "tab",
          "data-pane": PANE,
          "aria-controls": `zen-settings-pane-${PANE}`,
        });
        const image = doc.createElementNS(
          "http://www.w3.org/1999/xhtml",
          "img",
        );
        image.src = `${ICONS}paint-brush.svg`;
        image.alt = "";
        // Zen titles the pane from this id; the title is set below
        const label = doc.createElementNS(
          "http://www.w3.org/1999/xhtml",
          "span",
        );
        label.dataset.l10nId = "zen-settings-window-pane-zen-fluent";
        label.textContent = "Zen Fluent";
        button.append(image, label);
        list.append(button);

        const subnav = ctx.element(
          "html:div",
          { id: "zf-sw-subnav", role: "group", "aria-label": "Zen Fluent" },
          list,
        );
        const sections = doc.createElementNS(
          "http://www.w3.org/1999/xhtml",
          "div",
        );
        sections.className = "zf-sw-list";
        subnav.append(sections);

        const pane = ctx.element(
          "html:section",
          {
            id: `zen-settings-pane-${PANE}`,
            class: "zen-settings-pane",
            "data-pane": PANE,
            hidden: "true",
          },
          panes,
        );
        // Before Zen's "nothing found" note and "Search in More Settings",
        // which close the search results
        const note = doc.getElementById("zen-settings-filter-empty");
        if (note?.parentNode === panes) {
          panes.insertBefore(pane, note);
        }
        const frame = ctx.element(
          "html:iframe",
          { id: "zf-sw-frame", src: PAGE },
          pane,
        );
        frame.title = t("Zen Fluent settings");

        const page = () =>
          frame.contentDocument?.documentElement?.hasAttribute("ready")
            ? frame.contentWindow
            : null;
        let pending = "";
        const showSection = (id) => {
          const content = page();
          if (!content) {
            pending = id;
          } else if (id && content.location.hash.slice(1) !== id) {
            content.location.hash = id;
          }
        };
        const markSelected = () => {
          const id = page()?.document.documentElement.dataset.page;
          let child = false;
          for (const item of sections.children) {
            const on = item.dataset.page === id;
            item.toggleAttribute("selected", on);
            child ||= on;
          }
          // Zen Fluent's look moves the entry's fill to the section shown
          button.toggleAttribute(
            "zf-child-selected",
            child && subnav.hasAttribute("expanded"),
          );
        };
        // -------- The page's combo boxes --------
        // An HTML <select> opens its list through the browser window's
        // select popup: this window has none, so a click on one of the
        // page's combo boxes opened nothing. The list opens here instead,
        // as a menu of this window (a WinUI flyout in Zen Fluent), right
        // under the box; picking an item sets the box and sends "change",
        // as the page expects. The keyboard still changes the value with
        // the arrows; Space, Enter, F4 or Alt+Down open the menu.
        const menu = ctx.element(
          "menupopup",
          { id: "zf-sw-select-popup" },
          doc.querySelector("popupset") ?? doc.documentElement,
        );
        let menuFor = null;
        ctx.listen(menu, "command", (event) => {
          const select = menuFor;
          const value = event.target.getAttribute("value");
          if (!select || value === null || select.value === value) {
            return;
          }
          select.value = value;
          const view = select.ownerDocument.defaultView;
          select.dispatchEvent(new view.Event("input", { bubbles: true }));
          select.dispatchEvent(new view.Event("change", { bubbles: true }));
        });
        ctx.listen(menu, "popuphidden", (event) => {
          if (event.target === menu) {
            menuFor?.focus();
            menuFor = null;
          }
        });
        const openMenu = (select) => {
          const items = [];
          for (const option of select.options) {
            const item = doc.createXULElement("menuitem");
            item.setAttribute("label", option.textContent);
            item.setAttribute("value", option.value);
            item.setAttribute("type", "radio");
            if (option.selected) {
              item.setAttribute("checked", "true");
            }
            if (option.disabled) {
              item.setAttribute("disabled", "true");
            }
            items.push(item);
          }
          menu.replaceChildren(...items);
          menuFor = select;
          const box = select.getBoundingClientRect();
          const area = frame.getBoundingClientRect();
          menu.style.minWidth = `${Math.round(box.width)}px`;
          menu.openPopupAtScreen(
            Math.round(win.mozInnerScreenX + area.left + box.left),
            Math.round(win.mozInnerScreenY + area.top + box.bottom + 2),
            false,
          );
        };
        const useMenus = (content) => {
          const target = (event) => {
            const select = event.target?.closest?.("select");
            return select && !select.disabled && !select.multiple
              ? select
              : null;
          };
          const onDown = (event) => {
            const select = target(event);
            if (select && event.button === 0) {
              event.preventDefault();
              select.focus();
              openMenu(select);
            }
          };
          const onKey = (event) => {
            const select = target(event);
            const opens =
              event.key === " " ||
              event.key === "Enter" ||
              event.key === "F4" ||
              (event.altKey &&
                (event.key === "ArrowDown" || event.key === "ArrowUp"));
            if (select && opens) {
              event.preventDefault();
              openMenu(select);
            }
          };
          content.addEventListener("mousedown", onDown, true);
          content.addEventListener("keydown", onKey, true);
          ctx.onCleanup(() => {
            content.removeEventListener("mousedown", onDown, true);
            content.removeEventListener("keydown", onKey, true);
          });
        };

        const buildSubnav = () => {
          const content = page();
          if (!content) {
            return;
          }
          sections.replaceChildren(
            ...(content.zfPages ?? []).map(({ id, title: text, icon }) => {
              const item = doc.createElementNS(
                "http://www.w3.org/1999/xhtml",
                "button",
              );
              item.type = "button";
              item.className = "zf-sw-section";
              item.dataset.page = id;
              item.title = t(text);
              const glyph = doc.createElementNS(
                "http://www.w3.org/1999/xhtml",
                "img",
              );
              glyph.src = `${ICONS}${icon}.svg`;
              glyph.alt = "";
              const name = doc.createElementNS(
                "http://www.w3.org/1999/xhtml",
                "span",
              );
              name.textContent = t(text);
              item.append(glyph, name);
              item.addEventListener("click", () => show(id));
              return item;
            }),
          );
          content.addEventListener("zf-route", markSelected);
          // The search view's height changes: the frame follows
          content.addEventListener("zf-search-resize", () => fit());
          useMenus(content);
          syncLook();
          if (pending) {
            showSection(pending);
            pending = "";
          }
          markSelected();
        };
        // The page on the window's background (settings.css, [zen-window]),
        // again when the window turns light or dark
        const syncLook = () => {
          const root = page()?.document.documentElement;
          const main = doc.getElementById("zen-settings-main");
          if (!root || !main) {
            return;
          }
          root.setAttribute("zen-window", "");
          root.style.setProperty(
            "--mica",
            win.getComputedStyle(main).backgroundColor,
          );
        };
        ctx.listen(
          win.matchMedia("(prefers-color-scheme: dark)"),
          "change",
          () => win.setTimeout(syncLook, 0),
        );
        // Zen's own light or dark choice, which Zen Fluent gives this window
        // (core settings-window/layout.css)
        ctx.observePref("zen.view.window.scheme", () =>
          win.setTimeout(syncLook, 50),
        );

        // A frame in this chrome window fires no load event: the page is
        // watched until it is ready, and again after a reload (Sine
        // rebuilding the mod)
        let built = null;
        ctx.interval(() => {
          const content = page();
          if (content && content !== built) {
            built = content;
            buildSubnav();
          }
        }, 400);

        /** Shows the pane, on a section of the page if given. */
        const show = (section = "") => {
          if (zen.currentPane !== PANE) {
            zen.showPane(PANE);
          }
          showSection(section);
        };
        win.zfShowSettings = show;
        ctx.onCleanup(() => {
          delete win.zfShowSettings;
          if (zen.currentPane === PANE) {
            zen.showPane();
          }
        });

        // The title, the sections shown, once Zen has shown a pane
        const paneShown = () => {
          const shown = zen.currentPane === PANE;
          subnav.toggleAttribute("expanded", shown);
          markSelected();
          if (shown) {
            title.removeAttribute("data-l10n-id");
            title.removeAttribute("data-l10n-args");
            title.textContent = "Zen Fluent";
          }
        };
        ctx.mutations(
          doc.documentElement,
          { attributes: true, attributeFilter: ["data-pane"] },
          paneShown,
        );

        // In NavigationView's compact mode (a narrow window, core
        // settings-window/layout.css) the entries show their icon only:
        // their name in a tooltip, read when the pointer comes (Zen
        // translates them after the window opens)
        const sidebar = doc.getElementById("zen-settings-sidebar");
        if (sidebar) {
          const named = new Set();
          ctx.listen(sidebar, "mouseover", (event) => {
            const item = event.target.closest?.(".zen-settings-category");
            if (item && (!item.title || named.has(item))) {
              item.title = item.textContent.trim();
              named.add(item);
            }
          });
          ctx.onCleanup(() => {
            for (const item of named) {
              item.removeAttribute("title");
            }
          });

          // NavigationView's PaneToggleButton: folds the list to its icons
          // or unfolds it, whatever the width; the choice is kept
          // (NAV_PREF: "auto", the width decides, "compact" or "expanded")
          const toggle = ctx.element("html:button", {
            id: "zf-sw-nav-toggle",
            type: "button",
          });
          const glyph = doc.createElementNS(
            "http://www.w3.org/1999/xhtml",
            "img",
          );
          glyph.src = `${ICONS}panel-left.svg`;
          glyph.alt = "";
          toggle.append(glyph);
          const categories = doc.getElementById("zen-settings-categories");
          sidebar.insertBefore(toggle, categories);
          const compact = () =>
            win
              .getComputedStyle(root)
              .getPropertyValue("--zf-sw-nav")
              .trim() === "compact";
          const showNav = () => {
            const choice = Services.prefs.getStringPref(NAV_PREF, "auto");
            if (choice === "compact" || choice === "expanded") {
              root.setAttribute("zf-nav", choice);
            } else {
              root.removeAttribute("zf-nav");
            }
            const label = compact()
              ? t("Expand the navigation")
              : t("Collapse the navigation");
            toggle.title = label;
            toggle.setAttribute("aria-label", label);
            toggle.setAttribute("aria-expanded", String(!compact()));
          };
          ctx.listen(toggle, "click", () => {
            Services.prefs.setStringPref(
              NAV_PREF,
              compact() ? "expanded" : "compact",
            );
          });
          ctx.observePref(NAV_PREF, showNav);
          ctx.listen(win, "resize", showNav);
          ctx.onCleanup(() => root.removeAttribute("zf-nav"));
          showNav();
        }

        // -------- The window's size --------
        // Zen opens the window at a fixed size (lib/zf-settings.sys.mjs,
        // resizableSettingsWindow, lets it be resized): its size and
        // maximized state are kept for the next time, as Zen keeps its
        // position (persist="screenX screenY")
        const STORE = [doc.documentURI, root.id || "zen-settings-window"];
        const store = Services.xulStore;
        const saved = (name) =>
          store.hasValue(...STORE, name) ? store.getValue(...STORE, name) : "";
        const width = Number(saved("zf-width"));
        const height = Number(saved("zf-height"));
        if (width > 400 && height > 300) {
          win.resizeTo(width, height);
        }
        if (saved("zf-sizemode") === "maximized") {
          win.maximize();
        }
        let sizeTimer = 0;
        ctx.listen(win, "resize", () => {
          win.clearTimeout(sizeTimer);
          sizeTimer = win.setTimeout(() => {
            const maximized = win.windowState === win.STATE_MAXIMIZED;
            store.setValue(
              ...STORE,
              "zf-sizemode",
              maximized ? "maximized" : "normal",
            );
            if (!maximized && win.windowState === win.STATE_NORMAL) {
              store.setValue(...STORE, "zf-width", String(win.outerWidth));
              store.setValue(...STORE, "zf-height", String(win.outerHeight));
            }
          }, 400);
        });
        ctx.onCleanup(() => win.clearTimeout(sizeTimer));

        // -------- Zen's search (ZenSettingsFilter) --------
        // Zen's filter only reads its own groups and rows: it hides this
        // pane on every query. After it, the page shows its matching
        // settings (real rows, the words highlighted) and the pane joins
        // the results under its name, as tall as its matches.
        const input = doc.getElementById("zen-settings-filter");
        const empty = doc.getElementById("zen-settings-filter-empty");
        const fit = () => {
          if (pane.hasAttribute("zf-searching")) {
            frame.style.height = `${page()?.zfSearchHeight?.() ?? 480}px`;
          }
        };
        const search = () => {
          const content = page();
          const query = root.hasAttribute("data-filtering")
            ? (input?.value.trim() ?? "")
            : "";
          const count = content?.zfSearch?.(query) ?? 0;
          const found = Boolean(query && count);
          pane.toggleAttribute("zf-searching", found);
          if (!found) {
            frame.style.removeProperty("height");
            return;
          }
          pane.hidden = false;
          pane.dataset.filterTitle = "Zen Fluent";
          for (const element of [pane, frame, button]) {
            element.removeAttribute("data-filter-miss");
          }
          if (empty) {
            empty.hidden = true;
          }
          fit();
        };
        if (input) {
          // Registered after Zen's own listener: runs once Zen is done
          ctx.listen(input, "input", search);
        }
        // Zen ends a search without an input event (a pane chosen)
        ctx.mutations(
          root,
          { attributes: true, attributeFilter: ["data-filtering"] },
          () => {
            if (!root.hasAttribute("data-filtering")) {
              search();
            }
          },
        );

        // Zen's Mods entry: the page's Mods section (Sine), when it has one
        ctx.listen(
          doc,
          "click",
          (event) => {
            const target = event.target.closest?.('[data-action="open-mods"]');
            const content = page();
            if (
              target &&
              content?.zfPages?.some((section) => section.id === "mods")
            ) {
              event.stopPropagation();
              event.preventDefault();
              show("mods");
            }
          },
          true,
        );

        // Opened on this pane: "zen-fluent" or "zen-fluent:<section>"
        const arg = win.arguments?.[0];
        const asked = typeof arg === "string" ? arg : String(arg?.data ?? "");
        if (asked === PANE || asked.startsWith(`${PANE}:`)) {
          show(asked.slice(PANE.length + 1));
        }
        paneShown();
      };

      if (win.gZenSettingsWindow) {
        setUp();
      } else {
        ctx.listen(win, "load", () => win.setTimeout(setUp, 0), {
          once: true,
        });
      }
    },
  });

  window.addUnloadListener?.(() => feature.destroy());
}
