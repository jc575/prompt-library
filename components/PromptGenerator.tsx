'use client';

import { useState } from 'react';
import type { Category, Prompt } from '@/lib/types';
import { CATEGORIES } from '@/lib/prompts';
import { generatePrompt } from '@/lib/generator';

interface PromptGeneratorProps {
  onSave: (prompt: Prompt) => void;
}

export default function PromptGenerator({ onSave }: PromptGeneratorProps) {
  const [category, setCategory] = useState<Category>('Career');
  const [context, setContext] = useState('');
  const [goal, setGoal] = useState('');
  const [constraints, setConstraints] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleGenerate() {
    if (!context.trim() || !goal.trim()) return;
    const result = generatePrompt({ category, context, goal, constraints });
    setOutput(result);
    setCopied(false);
    setSaved(false);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function handleSave() {
    if (!output || saved) return;
    const id = `generated-${Date.now()}`;
    onSave({
      id,
      title: goal.slice(0, 60) + (goal.length > 60 ? '…' : ''),
      description: `${category} · ${context.slice(0, 80)}`,
      category,
      promptText: output,
    });
    setSaved(true);
  }

  const canGenerate = context.trim().length > 0 && goal.trim().length > 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Prompt Generator</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Fill in the fields below. Your profile is baked in automatically.
        </p>
      </div>

      <div className="space-y-4">
        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Category
          </label>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  category === cat
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Context */}
        <div>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Project / Situation Context
            <span className="text-zinc-400 font-normal ml-1">— what's the background?</span>
          </label>
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g. I'm leading a redesign of our onboarding flow at Fidelity. The current drop-off rate is 40% at step 3. I have 6 weeks and no dedicated research budget..."
            rows={4}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 resize-none"
          />
        </div>

        {/* Goal */}
        <div>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Goal
            <span className="text-zinc-400 font-normal ml-1">— what do you need from this prompt?</span>
          </label>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. Get an honest critique of my proposed solution and identify risks I'm missing"
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
          />
        </div>

        {/* Constraints */}
        <div>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Constraints
            <span className="text-zinc-400 font-normal ml-1">— optional</span>
          </label>
          <input
            type="text"
            value={constraints}
            onChange={(e) => setConstraints(e.target.value)}
            placeholder="e.g. Can't change the tech stack, stakeholders are risk-averse, deadline is immovable"
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="w-full py-2.5 text-sm font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Generate Prompt
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Generated Prompt</h3>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={saved}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors border ${
                  saved
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                    : 'text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                }`}
              >
                {saved ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors"
              >
                {copied ? 'Copied!' : 'Copy / Use'}
              </button>
            </div>
          </div>
          <pre className="text-xs text-zinc-700 dark:text-zinc-300 font-mono leading-relaxed whitespace-pre-wrap break-words bg-zinc-50 dark:bg-zinc-950 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 max-h-[500px] overflow-y-auto">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
