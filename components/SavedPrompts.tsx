'use client';

import type { Prompt, SavedPrompt } from '@/lib/types';
import PromptCard from './PromptCard';

interface SavedPromptsProps {
  prompts: SavedPrompt[];
  savedIds: Set<string>;
  onSave: (prompt: Prompt) => void;
  onUnsave: (id: string) => void;
}

export default function SavedPrompts({ prompts, savedIds, onSave, onUnsave }: SavedPromptsProps) {
  if (prompts.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-zinc-400 dark:text-zinc-500 text-sm">No saved prompts yet.</p>
        <p className="text-zinc-300 dark:text-zinc-600 text-xs mt-1">
          Save prompts from the Library or Generator tabs.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-xs text-zinc-400 dark:text-zinc-500">
        {prompts.length} saved prompt{prompts.length !== 1 ? 's' : ''}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prompts.map((prompt) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            isSaved={savedIds.has(prompt.id)}
            onSave={onSave}
            onUnsave={onUnsave}
            showDelete
          />
        ))}
      </div>
    </div>
  );
}
