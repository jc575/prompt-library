import type { Tab } from '@/lib/types';
import { getKit, kitPrompts } from '@/lib/kit';
import Home from '@/components/Home';

const TABS: Tab[] = ['library', 'generator', 'saved'];

export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string; q?: string | string[] }> }) {
  const { tab, q } = await searchParams;
  const active: Tab = TABS.includes(tab as Tab) ? (tab as Tab) : 'library';
  const kit = await getKit();
  return <Home tab={active} kitPrompts={kitPrompts(kit)} initialSearch={typeof q === 'string' ? q : ''} />;
}
