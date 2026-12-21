import type { Metadata } from 'next';
import { getKit, type KitResourceType } from '@/lib/kit';
import KitShell, { KitUnavailable } from '@/components/kit/KitShell';
import KitLibrary from '@/components/kit/KitLibrary';

export const metadata: Metadata = { title: 'Kit library | Second Brain | JJ / Prompts' };

const TYPES = ['template', 'skill', 'prompt', 'example', 'reference'];

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const kit = await getKit();
  if (!kit) return <KitShell section="library"><KitUnavailable /></KitShell>;
  // Guides are the step pages here, so the library lists the files a designer opens and edits.
  const resources = kit.manifest.resources.filter((r) => !r.id.startsWith('guide-'));
  const text = Object.fromEntries(resources.map((r) => [r.id, r.path ? kit.files[r.path] ?? '' : '']));
  return (
    <KitShell section="library">
      <KitLibrary resources={resources} stages={kit.manifest.stages} text={text} initialType={TYPES.includes(type ?? '') ? (type as KitResourceType) : 'all'} />
    </KitShell>
  );
}
