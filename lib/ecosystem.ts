// Every place in the ecosystem, read from its one source: ecosystem/ecosystem.json in design-system-ai-demo.
// The same file builds the map and the strip at the end of every Storybook page, so the links never drift apart.
export const ECOSYSTEM_URL = process.env.ECOSYSTEM_URL ?? 'https://design-system-ai-demo.vercel.app/map/ecosystem.json';

export type Place = { id: string; name: string; strip?: string; url: string; job: string; access: string };
export type Ecosystem = { schema: number; mapUrl: string; surfaces: Place[] };

/** If the demo site cannot be reached, these ways back still show. */
const FALLBACK: Ecosystem = {
  schema: 1,
  mapUrl: 'https://design-system-ai-demo.vercel.app/map/',
  surfaces: [
    { id: 'notion', name: 'Notion, Start Here', strip: 'Start Here (Notion)', url: 'https://app.notion.com/p/436bf93f5d7181be9274ed11a08459a4', job: '', access: 'Private' },
    { id: 'portfolio', name: 'Portfolio', strip: 'Portfolio', url: 'https://www.jeremy-candelario.com/sandbox', job: '', access: 'Public' },
    { id: 'storybook', name: 'Storybook', strip: 'Storybook', url: 'https://design-system-ai-demo.vercel.app/', job: '', access: 'Public' },
  ],
};

export async function getEcosystem(): Promise<Ecosystem> {
  try {
    const res = await fetch(ECOSYSTEM_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return FALLBACK;
    const data = (await res.json()) as Ecosystem;
    return data.schema === 1 ? data : FALLBACK;
  } catch {
    return FALLBACK;
  }
}
