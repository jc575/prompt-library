'use client';

import { useState } from 'react';
import type { PromptCategory, Prompt } from '@/lib/types';
import { PROMPTS, CATEGORIES } from '@/lib/prompts';
import PromptCard from './PromptCard';

interface PromptLibraryProps {
  /** Prompts from elsewhere, such as the Second Brain Kit. They join the grid and get their own filter. */
  extraPrompts?: Prompt[];
  initialSearch?: string;
  savedIds: Set<string>;
  onSave: (prompt: Prompt) => void;
  onUnsave: (id: string) => void;
}

export default function PromptLibrary({ extraPrompts = [], initialSearch = '', savedIds, onSave, onUnsave }: PromptLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<PromptCategory | 'All'>('All');
  const all = [...PROMPTS, ...extraPrompts];
  const categories: (PromptCategory | 'All')[] = ['All', ...CATEGORIES, ...(extraPrompts.length ? (['Second Brain'] as const) : [])];
  const [search, setSearch] = useState(initialSearch);

  const filtered = all.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.promptText.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-5">
      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search prompts..."
          aria-label="Search prompts"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
        />
        <div className="flex gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                activeCategory === cat
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-zinc-400 dark:text-zinc-500">
        {filtered.length} prompt{filtered.length !== 1 ? 's' : ''}
        {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        {search ? ` matching "${search}"` : ''}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              isSaved={savedIds.has(prompt.id)}
              onSave={onSave}
              onUnsave={onUnsave}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-zinc-400 dark:text-zinc-500 text-sm">
          No prompts match your filters.
        </div>
      )}
    </div>
  );
}
