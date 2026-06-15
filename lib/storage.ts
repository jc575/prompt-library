'use client';

import type { SavedPrompt } from './types';

const KEY = 'jj-saved-prompts';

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
}

export function unsavePrompt(id: string): void {
  const current = getSaved().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(current));
}

export function isSaved(id: string): boolean {
  return getSaved().some((p) => p.id === id);
}
