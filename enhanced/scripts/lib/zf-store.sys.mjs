// Zen Fluent Enhanced: a list kept in a JSON file of the profile, shared by
// every window (the tab archive, the shelf).
//
// The file is read once per process. Changes are queued, so two windows
// never overwrite each other, and written through IOUtils' tmpPath: a crash
// during a write leaves the previous file whole. A change only counts once
// it is on disk: when the write fails, change() rejects and the list stays
// as it was. A file that cannot be read is kept aside as .corrupt-<time>;
// when even that fails, every call rejects rather than overwrite it.

export class JSONStore {
  #name;
  #parse;
  #serialize;
  #items = null;
  #loading = null;
  #queue = Promise.resolve();

  /**
   * @param {string} name - The file, in the profile.
   * @param {object} format
   * @param {(data: any) => any} format.parse - The list in the file's JSON
   *   (anything but an array: the file is taken as unreadable).
   * @param {(items: object[]) => any} format.serialize - The JSON to write.
   */
  constructor(name, { parse, serialize }) {
    this.#name = name;
    this.#parse = parse;
    this.#serialize = serialize;
  }

  get #path() {
    return PathUtils.join(PathUtils.profileDir, this.#name);
  }

  async #read() {
    try {
      const items = this.#parse(await IOUtils.readJSON(this.#path));
      if (!Array.isArray(items)) {
        throw new Error("no list in the file");
      }
      return items;
    } catch (error) {
      if (error.name === "NotFoundError") {
        return [];
      }
      console.error(`[Zen Fluent Enhanced] ${this.#name} unreadable`, error);
      await IOUtils.move(this.#path, `${this.#path}.corrupt-${Date.now()}`);
      return [];
    }
  }

  async #load() {
    if (!this.#items) {
      this.#loading ??= this.#read().finally(() => (this.#loading = null));
      this.#items = await this.#loading;
    }
    return this.#items;
  }

  /** The items (a copy). */
  async list() {
    // After the changes under way, whether they succeed or not
    await this.#queue;
    return [...(await this.#load())];
  }

  /**
   * Replaces the list with fn(items): resolves once it is on disk, rejects
   * when it cannot be written. fn returning null changes nothing.
   *
   * @param {(items: object[]) => object[] | null} fn
   */
  change(fn) {
    const done = this.#queue.then(async () => {
      const next = fn([...(await this.#load())]);
      if (!next) {
        return;
      }
      await IOUtils.writeJSON(this.#path, this.#serialize(next), {
        tmpPath: `${this.#path}.tmp`,
      });
      this.#items = next;
    });
    this.#queue = done.catch(() => {});
    return done;
  }

  /** Resolves when every queued change is done (tests, shutdown). */
  flushed() {
    return this.#queue;
  }
}
