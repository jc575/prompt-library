'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Prompt, PromptCategory } from '@/lib/types';

const CATEGORY_STYLES: Record<PromptCategory, string> = {
  Career: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  Design: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
  Finance: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  Lifestyle: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  Planning: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  'Second Brain': 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
};

interface PromptCardProps {
  prompt: Prompt;
  isSaved: boolean;
  onSave: (prompt: Prompt) => void;
  onUnsave: (id: string) => void;
  showDelete?: boolean;
}

export default function PromptCard({
  prompt,
  isSaved,
  onSave,
  onUnsave,
  showDelete = false,
}: PromptCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col gap-3 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span
            className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border mb-2 ${CATEGORY_STYLES[prompt.category]}`}
          >
            {prompt.category}
          </span>
          <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
            {prompt.href ? (
              <Link href={prompt.href} className="hover:underline underline-offset-2">{prompt.title}</Link>
            ) : (
              prompt.title
            )}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
            {prompt.description}
          </p>
        </div>
      </div>

      {/* Prompt preview / full text */}
      <div className="relative">
        <pre
          className={`text-xs text-zinc-600 dark:text-zinc-400 font-mono leading-relaxed whitespace-pre-wrap break-words bg-zinc-50 dark:bg-zinc-950 rounded-lg p-3 border border-zinc-100 dark:border-zinc-800 ${
            !expanded ? 'max-h-24 overflow-hidden' : ''
          }`}
        >
          {prompt.promptText}
        </pre>
        {!expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-zinc-50 dark:from-zinc-950 to-transparent rounded-b-lg" />
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          {expanded ? 'Collapse' : 'Expand'}
        </button>

        <div className="flex items-center gap-1.5 ml-auto">
          {showDelete ? (
            <button
              onClick={() => onUnsave(prompt.id)}
              className="px-2.5 py-1 text-xs rounded-md text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800"
            >
              Delete
            </button>
          ) : (
            <button
              onClick={() => (isSaved ? onUnsave(prompt.id) : onSave(prompt))}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors border ${
                isSaved
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  : 'text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          )}

          <button
            onClick={() => copy(prompt.promptText)}
            className="px-2.5 py-1 text-xs rounded-md text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>

          <button
            onClick={() => copy(prompt.promptText)}
            className="px-2.5 py-1 text-xs rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors font-medium"
          >
            Use
          </button>
        </div>
      </div>
    </div>
  );
}
