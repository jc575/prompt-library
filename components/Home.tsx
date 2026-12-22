'use client';

import { useCallback } from 'react';
import type { Tab, Prompt, SavedPrompt } from '@/lib/types';
import { SAVED_KEY, savePrompt, unsavePrompt } from '@/lib/storage';
import { parseList, useStoredRaw } from '@/lib/useStored';
import Nav from '@/components/Nav';
import PromptLibrary from '@/components/PromptLibrary';
import PromptGenerator from '@/components/PromptGenerator';
import SavedPrompts from '@/components/SavedPrompts';
import StoryCard from '@/components/StoryCard';

interface HomeProps {
  tab: Tab;
  /** Prompts from the Second Brain Kit, shown in the Library under their own category. */
  kitPrompts: Prompt[];
  /** From ?q=, so a search result elsewhere can open the library on one prompt. */
  initialSearch?: string;
}

export default function Home({ tab, kitPrompts, initialSearch = '' }: HomeProps) {
  const saved = parseList<SavedPrompt>(useStoredRaw(SAVED_KEY));

  const savedIds = new Set(saved.map((p) => p.id));

  const handleSave = useCallback((prompt: Prompt) => {
    const entry: SavedPrompt = { ...prompt, savedAt: Date.now() };
    savePrompt(entry);
  }, []);

  const handleUnsave = useCallback((id: string) => {
    unsavePrompt(id);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Nav active={tab} savedCount={saved.length} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {tab === 'library' && (
          <>
            <PromptLibrary key={initialSearch} initialSearch={initialSearch} extraPrompts={kitPrompts} savedIds={savedIds} onSave={handleSave} onUnsave={handleUnsave} />
            <StoryCard />
          </>
        )}
        {tab === 'generator' && <PromptGenerator onSave={handleSave} />}
        {tab === 'saved' && (
          <SavedPrompts prompts={saved} savedIds={savedIds} onSave={handleSave} onUnsave={handleUnsave} />
        )}
      </main>
    </div>
  );
}
