import Link from 'next/link';
import type { KitResource } from '@/lib/kit';
import { TYPE_LABEL } from '@/lib/kit';
import { TYPE_STYLES } from './KitShell';

/** A kit file as a card, in the same shape as a prompt card. */
export default function ResourceCard({ r }: { r: KitResource }) {
  const outside = Boolean(r.url);
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col gap-2 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
      <span className={`self-start text-xs font-medium px-2 py-0.5 rounded-full border ${TYPE_STYLES[r.type] ?? TYPE_STYLES.guide}`}>
        {TYPE_LABEL[r.type]}
      </span>
      <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
        {outside ? (
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-2">
            {r.title}
            <span className="text-xs font-normal text-amber-700 dark:text-amber-400"> (outside site)</span>
          </a>
        ) : (
          <Link href={`/kit/r/${r.id}`} className="hover:underline underline-offset-2">
            {r.title}
          </Link>
        )}
      </h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{r.description}</p>
      {r.path && <p className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">{r.path}</p>}
    </div>
  );
}
