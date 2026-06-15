export type Category = 'Career' | 'Design' | 'Finance' | 'Lifestyle' | 'Planning';

export type Tab = 'library' | 'generator' | 'saved';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  category: Category;
  promptText: string;
}

export interface SavedPrompt extends Prompt {
  savedAt: number;
  isGenerated?: boolean;
}
