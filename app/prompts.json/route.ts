import { PROMPTS } from '@/lib/prompts';

export const dynamic = 'force-static';

/** This library's own prompts as search entries, so the ecosystem map can search them without keeping a copy. */
export function GET() {
  const entries = PROMPTS.map((p) => ({
    t: p.title,
    u: `https://prompt-library-amber.vercel.app/?q=${encodeURIComponent(p.title)}`,
    p: `Prompt, ${p.category}`,
    d: p.description,
    x: p.promptText.toLowerCase(),
  }));
  return Response.json(entries, { headers: { 'Access-Control-Allow-Origin': '*' } });
}
