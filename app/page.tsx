'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Tab, Prompt, SavedPrompt } from '@/lib/types';
import { getSaved, savePrompt, unsavePrompt } from '@/lib/storage';
import Nav from '@/components/Nav';
import PromptLibrary from '@/components/PromptLibrary';
import PromptGenerator from '@/components/PromptGenerator';
import SavedPrompts from '@/components/SavedPrompts';

export default function Home() {
  const [tab, setTab] = useState<Tab>('library');
  const [saved, setSaved] = useState<SavedPrompt[]>([]);

  useEffect(() => {
    setSaved(getSaved());
  }, []);

  const savedIds = new Set(saved.map((p) => p.id));

  const handleSave = useCallback((prompt: Prompt) => {
    const entry: SavedPrompt = { ...prompt, savedAt: Date.now() };
    savePrompt(entry);
    setSaved(getSaved());
  }, []);

  const handleUnsave = useCallback((id: string) => {
    unsavePrompt(id);
    setSaved(getSaved());
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Nav activeTab={tab} onTabChange={setTab} savedCount={saved.length} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {tab === 'library' && (
          <PromptLibrary savedIds={savedIds} onSave={handleSave} onUnsave={handleUnsave} />
        )}
        {tab === 'generator' && <PromptGenerator onSave={handleSave} />}
        {tab === 'saved' && (
          <SavedPrompts
            prompts={saved}
            savedIds={savedIds}
            onSave={handleSave}
            onUnsave={handleUnsave}
          />
        )}
      </main>
    </div>
  );
}
