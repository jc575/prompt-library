import Link from 'next/link';
import Nav from '@/components/Nav';
import { KIT_DATA_URL, KIT_SOURCE_URL } from '@/lib/kit';

type Section = 'start' | 'journey' | 'library';

const SECTIONS: { id: Section; label: string; href: string }[] = [
  { id: 'start', label: 'Start', href: '/kit' },
  { id: 'journey', label: 'Journey', href: '/kit/journey' },
  { id: 'library', label: 'Kit library', href: '/kit/library' },
];

/** Frame for every Second Brain page: the site header, the kit's own sub navigation, and a footer naming the source. */
export default function KitShell({ section, children }: { section?: Section; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Nav active="kit" />
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <nav aria-label="Second Brain" className="flex gap-1.5 flex-wrap">
          {SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              aria-current={section === s.id ? 'page' : undefined}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                section === s.id
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
      <main id="main" className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      <footer className="max-w-5xl mx-auto px-4 pb-10 text-xs text-zinc-500 dark:text-zinc-400">
        The Second Brain Kit is written once, in{' '}
        <a href={KIT_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          its source on GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        . This site reads <span className="font-mono">{KIT_DATA_URL.replace('https://', '')}</span> and keeps no copy.
      </footer>
    </div>
  );
}

export function KitUnavailable() {
  return (
    <div className="text-center py-24">
      <p className="text-zinc-600 dark:text-zinc-300 text-sm">The Second Brain Kit could not be loaded right now.</p>
      <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
        It is read from the design system demo site. Try again in a minute, or open{' '}
        <a href={KIT_SOURCE_URL} className="underline underline-offset-2">the source on GitHub</a>.
      </p>
    </div>
  );
}

export const TYPE_STYLES: Record<string, string> = {
  guide: 'bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700',
  reference: 'bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700',
  template: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  skill: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
  prompt: 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
  example: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  visual: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
};

export const STAGE_STYLES: Record<string, string> = {
  onboard: 'border-blue-200 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-900/10',
  setup: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-900/10',
  frame: 'border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-900/10',
  shape: 'border-violet-200 dark:border-violet-800 bg-violet-50/60 dark:bg-violet-900/10',
  ship: 'border-rose-200 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-900/10',
  sustain: 'border-sky-200 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-900/10',
};
