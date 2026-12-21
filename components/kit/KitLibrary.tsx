'use client';

import { useMemo, useState } from 'react';
import type { KitResource, KitStage, KitResourceType } from '@/lib/kit';
import ResourceCard from './ResourceCard';

const TYPES: { id: KitResourceType | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'template', label: 'Templates' },
  { id: 'skill', label: 'Skills' },
  { id: 'prompt', label: 'Prompts' },
  { id: 'example', label: 'Example' },
  { id: 'reference', label: 'References' },
];

const chip = (on: boolean) =>
  `px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
    on
      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
  }`;

/** Search and filter the kit's files. Same controls as the prompt Library: a search box and chips. */
export default function KitLibrary({ resources, stages, text, initialType = 'all' }: { resources: KitResource[]; stages: KitStage[]; text: Record<string, string>; initialType?: KitResourceType | 'all' }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState<KitResourceType | 'all'>(initialType);
  const [stage, setStage] = useState<string>('all');

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return resources
      .filter((r) => type === 'all' || r.type === type || (type === 'reference' && (r.type === 'guide' || r.type === 'visual')))
      .filter((r) => stage === 'all' || r.stages.includes(stage))
      .filter((r) => !s || [r.title, r.description, r.path ?? '', text[r.id] ?? ''].some((x) => x.toLowerCase().includes(s)))
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [resources, text, q, type, stage]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Kit library</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Templates, skills, prompts and a worked example. Open one to read, copy or download it.</p>
      </div>
      <div className="flex flex-col gap-3">
        <input
          type="search"
          aria-label="Search the kit"
          placeholder="Search titles and file contents..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
        />
        <div className="flex gap-1.5 flex-wrap" role="group" aria-label="Type">
          {TYPES.map((t) => (
            <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)} className={chip(type === t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 flex-wrap" role="group" aria-label="Journey stage">
          <button type="button" aria-pressed={stage === 'all'} onClick={() => setStage('all')} className={chip(stage === 'all')}>
            Every stage
          </button>
          {stages.map((s) => (
            <button key={s.id} type="button" aria-pressed={stage === s.id} onClick={() => setStage(s.id)} className={chip(stage === s.id)}>
              {s.title}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400" aria-live="polite">
        {shown.length} of {resources.length} files
        {q ? ` matching "${q}"` : ''}
      </p>
      {shown.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shown.map((r) => <ResourceCard key={r.id} r={r} />)}
        </div>
      ) : (
        <div className="text-center py-16 text-zinc-500 dark:text-zinc-400 text-sm">Nothing matches. Try fewer filters.</div>
      )}
    </div>
  );
}
