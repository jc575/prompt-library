// The Second Brain Kit, read from its one source.
// The kit lives in github.com/jc575/design-system-ai-demo (kit/kit.json plus Markdown). Its build publishes
// kit-data.json on the demo site. This app renders that data in its own design and never copies the files,
// so a template fixed once is fixed here, in the offline hub and in the ZIP.
import type { Prompt } from './types';

export const KIT_DATA_URL = process.env.KIT_DATA_URL ?? 'https://design-system-ai-demo.vercel.app/kit/kit-data.json';
export const KIT_SOURCE_URL = 'https://github.com/jc575/design-system-ai-demo/tree/main/kit';
export const KIT_HUB_URL = 'https://design-system-ai-demo.vercel.app/kit/';

export type KitStage = { id: string; title: string };
export type KitStep = {
  id: string; stage: string; title: string; why: string; bring: string[]; actions: string[];
  use: string[]; save: string; check: string; next: string[]; loop?: { to: string; when: string }[];
};
export type KitResourceType = 'guide' | 'reference' | 'template' | 'visual' | 'skill' | 'prompt' | 'example';
export type KitResource = {
  id: string; type: KitResourceType; title: string; description: string;
  path?: string; url?: string; stages: string[]; tags: string[]; order?: number;
};
export type KitData = {
  schema: number; source: string; zip: string;
  manifest: { kit: { name: string; version: string; folder: string }; stages: KitStage[]; tags: string[]; steps: KitStep[]; resources: KitResource[] };
  files: Record<string, string>;
};

/** Fetches the kit, cached for an hour. Returns null if the demo site cannot be reached, so pages can say so. */
export async function getKit(): Promise<KitData | null> {
  try {
    const res = await fetch(KIT_DATA_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = (await res.json()) as KitData;
    return data.schema === 1 ? data : null;
  } catch {
    return null;
  }
}

export const stageTitle = (kit: KitData, id: string) => kit.manifest.stages.find((s) => s.id === id)?.title ?? id;
export const resource = (kit: KitData, id: string) => kit.manifest.resources.find((r) => r.id === id);
export const step = (kit: KitData, id: string) => kit.manifest.steps.find((s) => s.id === id);
export const fileText = (kit: KitData, r: KitResource) => (r.path ? kit.files[r.path] ?? '' : '');

/** Where a link inside a kit file goes: a kit page here, or the outside site. */
export function kitHref(kit: KitData, href: string): string {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const p = href.replace(/^\.\//, '').replace(/^(\.\.\/)+/, '').replace(/#.*$/, '');
  if (p === '' || p === 'second-brain-kit.html') return '/kit';
  if (p === 'journey.svg') return '/kit/journey';
  const r = kit.manifest.resources.find((x) => x.path === p);
  if (r) return `/kit/r/${r.id}`;
  // A folder link (templates/, skills/) opens the library filtered to that kind of file.
  const folder = p.split('/')[0];
  const type = ({ templates: 'template', skills: 'skill', prompts: 'prompt', example: 'example', guides: 'guide' } as Record<string, string>)[folder];
  return type ? `/kit/library?type=${type}` : '/kit/library';
}

/** The kit's prompts, shaped as library prompts, so they sit in the Library and the Saved list beside the rest. */
export function kitPrompts(kit: KitData | null): Prompt[] {
  if (!kit) return [];
  return kit.manifest.resources
    .filter((r) => r.type === 'prompt' && r.path)
    .map((r) => ({
      id: `kit-${r.id}`,
      title: r.title,
      description: r.description,
      category: 'Second Brain' as const,
      promptText: fileText(kit, r).replace(/^# .*\n+/, '').trim(),
      href: `/kit/r/${r.id}`,
    }));
}

export const TYPE_LABEL: Record<KitResourceType, string> = {
  guide: 'Guide', reference: 'Reference', template: 'Template', visual: 'Visual', skill: 'Skill', prompt: 'Prompt', example: 'Example',
};
