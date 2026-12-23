// Zen Fluent Enhanced: the archive of tabs, shared by every window.
//
// One JSON file in the profile, zen-fluent-archive.json:
//   { "version": 1, "tabs": [{ id, url, title, icon, workspaceId,
//     userContextId, lastAccessed, archivedAt }] }, newest first.
// Reading, queued writes and damaged files: lib/zf-store.sys.mjs. add(),
// remove() and prune() reject when the archive cannot be written, and the
// archive then stays as it was. Windows showing the archive subscribe to
// its changes.

import { JSONStore } from "chrome://sine/content/Zen-Fluent-Enhanced/scripts/lib/zf-store.sys.mjs";

const VERSION = 1;
// A favicon in a data: URL can be large: past this, the entry keeps none
const MAX_ICON = 8192;

const store = new JSONStore("zen-fluent-archive.json", {
  parse: (data) => data?.tabs,
  serialize: (tabs) => ({ version: VERSION, tabs }),
});
const listeners = new Set();

async function change(fn) {
  await store.change(fn);
  for (const listener of listeners) {
    try {
      listener();
    } catch (error) {
      console.error(error);
    }
  }
}

/** Every archived tab, newest first (a copy). */
export function list() {
  return store.list();
}

/**
 * Archives tabs: resolves once they are on disk, rejects when they are not.
 *
 * @param {object[]} tabs - { url, title, icon, workspaceId, userContextId,
 *   lastAccessed }
 * @returns {Promise<object[]>} the entries, with their id and archivedAt
 */
export async function add(tabs) {
  const now = Date.now();
  const added = tabs.map((tab, index) => ({
    id: `${now.toString(36)}-${index}-${Math.random().toString(36).slice(2, 8)}`,
    url: tab.url,
    title: tab.title || tab.url,
    icon: tab.icon && tab.icon.length <= MAX_ICON ? tab.icon : null,
    workspaceId: tab.workspaceId || null,
    userContextId: tab.userContextId || 0,
    lastAccessed: tab.lastAccessed || null,
    archivedAt: now,
  }));
  await change((entries) => [...added, ...entries]);
  return added;
}

/** Removes entries by id (restored or deleted). */
export function remove(ids) {
  const gone = new Set(ids);
  return change((entries) => entries.filter((entry) => !gone.has(entry.id)));
}

/** Drops entries archived more than `days` days ago. */
export function prune(days) {
  const limit = Date.now() - days * 24 * 60 * 60 * 1000;
  return change((entries) => {
    const kept = entries.filter((entry) => entry.archivedAt >= limit);
    return kept.length === entries.length ? null : kept;
  });
}

/** Calls fn after every change; returns the function that stops it. */
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Resolves when every queued write is on disk (tests, shutdown). */
export function flushed() {
  return store.flushed();
}
