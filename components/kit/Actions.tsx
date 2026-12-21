'use client';

import { useState } from 'react';
import { SAVED_KEY, savePrompt, unsavePrompt } from '@/lib/storage';
import { notify, parseList, useStoredRaw } from '@/lib/useStored';
import type { Prompt } from '@/lib/types';

const btn =
  'px-2.5 py-1 text-xs rounded-md text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors';

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={btn}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      <span aria-live="polite">{copied ? 'Copied!' : label}</span>
    </button>
  );
}

export function DownloadButton({ name, text }: { name: string; text: string }) {
  return (
    <button
      type="button"
      className={btn}
      onClick={() => {
        const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}
    >
      Download {name}
    </button>
  );
}

/** Saves a kit prompt to the same Saved list as the rest of the library. */
export function SaveButton({ prompt }: { prompt: Prompt }) {
  const saved = parseList<Prompt>(useStoredRaw(SAVED_KEY)).some((p) => p.id === prompt.id);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => {
        if (saved) unsavePrompt(prompt.id);
        else savePrompt({ ...prompt, savedAt: Date.now() });
      }}
      className={`px-2.5 py-1 text-xs rounded-md transition-colors border ${
        saved
          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
          : 'text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
      }`}
    >
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}

const DONE_KEY = 'jj-kit-done';
const useDone = () => parseList<string>(useStoredRaw(DONE_KEY));

/** Marks a step done. Kept in this browser only, like Saved. */
export function DoneToggle({ id }: { id: string }) {
  const list = useDone();
  const done = list.includes(id);
  return (
    <button
      type="button"
      aria-pressed={done}
      onClick={() => {
        const next = list.filter((x) => x !== id);
        if (!done) next.push(id);
        localStorage.setItem(DONE_KEY, JSON.stringify(next));
        notify();
      }}
      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors border ${
        done
          ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
          : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-transparent hover:bg-zinc-700 dark:hover:bg-zinc-300'
      }`}
    >
      {done ? 'Done ✓' : 'Mark this step done'}
    </button>
  );
}

/** Shows how many steps are done, read from this browser. */
export function DoneCount({ total }: { total: number }) {
  const n = useDone().length;
  return (
    <span className="text-xs text-zinc-500 dark:text-zinc-400">
      {n} of {total} steps done in this browser
    </span>
  );
}

/** A small check mark next to finished steps on the journey. */
export function DoneDot({ id }: { id: string }) {
  return useDone().includes(id) ? (
    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
      ✓<span className="sr-only"> done</span>
    </span>
  ) : null;
}
