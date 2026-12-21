export type Category = 'Career' | 'Design' | 'Finance' | 'Lifestyle' | 'Planning';

/** Categories a prompt can carry. 'Second Brain' prompts come from the Second Brain Kit (lib/kit.ts), not from lib/prompts.ts. */
export type PromptCategory = Category | 'Second Brain';

export type Tab = 'library' | 'generator' | 'saved';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  category: PromptCategory;
  promptText: string;
  /** Set on kit prompts: where the prompt lives in the kit, so a card can link to its page. */
  href?: string;
}

export interface SavedPrompt extends Prompt {
  savedAt: number;
  isGenerated?: boolean;
}
