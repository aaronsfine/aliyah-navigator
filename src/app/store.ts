// The one place that reads and writes the saved state. It knows what it last read or wrote, so a tab
// can tell that another tab changed or cleared the data before it saves over it, and it never saves
// over data it couldn't read until the reader chooses to (replace, or clear).

import type { Question, Task } from "../content/types";
import { readState, serializeState, STORAGE_KEY, type AppState } from "./state";

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export interface Store {
  /** Reads the saved state (empty when there is none, or it can't be read). */
  load(today: string): AppState;
  /** Saves, unless the stored data couldn't be read. */
  save(state: AppState): void;
  /** Saves over data that couldn't be read: only when the reader chose to. */
  replace(state: AppState): void;
  /** Removes everything saved. */
  clear(): void;
  /** The stored data couldn't be read, so nothing is saved for now. */
  unreadable(): boolean;
  /** Another tab changed (or cleared) the saved data since this one last read or wrote it. */
  changed(): boolean;
  /** Another tab cleared the saved data. */
  cleared(): boolean;
}

export function createStore(storage: StorageLike, content: { questions: Question[]; tasks: Task[]; letters?: { id: string }[] }): Store {
  let known: string | null = null;
  let unreadable = false;

  /** What is stored now; `known` when storage is blocked, so a blocked browser never looks changed. */
  const read = (): string | null => {
    try {
      return storage.getItem(STORAGE_KEY);
    } catch {
      return known;
    }
  };
  const write = (state: AppState) => {
    const raw = serializeState(state);
    try {
      storage.setItem(STORAGE_KEY, raw);
      known = raw;
    } catch {
      // Storage blocked or full: the app still works for this visit.
    }
  };

  return {
    load(today) {
      known = read();
      const r = readState(known, content, today);
      unreadable = !r.readable;
      return r.state;
    },
    save(state) {
      if (!unreadable) write(state);
    },
    replace(state) {
      unreadable = false;
      write(state);
    },
    clear() {
      try {
        storage.removeItem(STORAGE_KEY);
      } catch {
        // nothing stored
      }
      known = null;
      unreadable = false;
    },
    unreadable: () => unreadable,
    changed: () => read() !== known,
    cleared: () => known !== null && read() === null,
  };
}
