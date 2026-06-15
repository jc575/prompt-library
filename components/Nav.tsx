'use client';

import type { Tab } from '@/lib/types';

interface NavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  savedCount: number;
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'library', label: 'Library' },
  { id: 'generator', label: 'Generator' },
  { id: 'saved', label: 'Saved' },
];

export default function Nav({ activeTab, onTabChange, savedCount }: NavProps) {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100">
          JJ / Prompts
        </span>
        <nav className="flex gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              {tab.label}
              {tab.id === 'saved' && savedCount > 0 && (
                <span className="ml-1.5 text-xs bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full px-1.5 py-0.5">
                  {savedCount}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
