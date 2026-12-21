'use client';

import { useSyncExternalStore } from 'react';

// Reads a JSON list from localStorage and re-renders when it changes, in this tab or another.
// Writers call notify() after they write, because the browser's storage event only fires in other tabs.
const EVENT = 'jj-storage';
export const notify = () => window.dispatchEvent(new Event(EVENT));

const subscribe = (cb: () => void) => {
  window.addEventListener('storage', cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(EVENT, cb);
  };
};

/** The raw string, so React can compare snapshots cheaply. Parse it with parseList. */
export function useStoredRaw(key: string): string {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(key) ?? '[]', () => '[]');
}

export function parseList<T>(raw: string): T[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
