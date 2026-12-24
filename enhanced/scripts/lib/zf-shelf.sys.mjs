// Zen Fluent Enhanced: the shelf's file (shelf.uc.js), one store for every
// window: zen-fluent-shelf.json in the profile, a list of { id, type, url or
// text, title, added }, newest first.

import { JSONStore } from "chrome://sine/content/Zen-Fluent-Enhanced/scripts/lib/zf-store.sys.mjs";

const store = new JSONStore("zen-fluent-shelf.json", {
  parse: (data) => data,
  serialize: (items) => items,
});

export function shelfStore() {
  return store;
}
