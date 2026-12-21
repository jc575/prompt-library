'use client';

import type { SavedPrompt } from './types';
import { notify } from './useStored';

export const SAVED_KEY = 'jj-saved-prompts';

const KEY = SAVED_KEY;

export function getSaved(): SavedPrompt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePrompt(prompt: SavedPrompt): void {
  const current = getSaved();
  if (current.find((p) => p.id === prompt.id)) return;
  localStorage.setItem(KEY, JSON.stringify([prompt, ...current]));
  notify();
}

export function unsavePrompt(id: string): void {
  const current = getSaved().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(current));
  notify();
}

export function isSaved(id: string): boolean {
  return getSaved().some((p) => p.id === id);
}
