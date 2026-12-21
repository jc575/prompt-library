'use client';

import { usePathname } from 'next/navigation';
import type { Ecosystem } from '@/lib/ecosystem';

const linkClass = 'underline underline-offset-2 hover:text-zinc-900 dark:hover:text-zinc-100';

/** The ways out of, and back from, this site. Same links and order as every other place in the ecosystem. */
export default function EcosystemFooter({ mapUrl, surfaces }: Pick<Ecosystem, 'mapUrl' | 'surfaces'>) {
  const current = usePathname().startsWith('/kit') ? 'second-brain' : 'prompts';
  const here = surfaces.find((s) => s.id === current);
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <nav aria-label="Elsewhere in this ecosystem" className="max-w-5xl mx-auto px-4 py-8 text-sm text-zinc-600 dark:text-zinc-400">
        {here && (
          <p className="mb-3">
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">You are in: {here.name}.</strong> {here.job}
          </p>
        )}
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><a href={mapUrl} className={linkClass}>Map of everything</a></li>
          {surfaces.filter((s) => s.strip).map((s) => (
            <li key={s.id}>
              {s.id === current
                ? <span aria-current="true" className="font-medium text-zinc-900 dark:text-zinc-100">{s.strip}</span>
                : <a href={s.url} className={linkClass}>{s.strip}</a>}
              {s.access !== 'Public' && <span> {s.access[0].toLowerCase() + s.access.slice(1)}</span>}
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
