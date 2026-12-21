import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fileText, getKit, kitPrompts, resource, stageTitle, TYPE_LABEL } from '@/lib/kit';
import KitShell, { KitUnavailable, TYPE_STYLES } from '@/components/kit/KitShell';
import Markdown from '@/components/kit/Markdown';
import { CopyButton, DownloadButton, SaveButton } from '@/components/kit/Actions';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const kit = await getKit();
  const r = kit && resource(kit, id);
  return { title: `${r ? r.title : 'Kit file'} | Second Brain | JJ / Prompts` };
}

export default async function ResourcePage({ params }: Props) {
  const { id } = await params;
  const kit = await getKit();
  if (!kit) return <KitShell section="library"><KitUnavailable /></KitShell>;
  const r = resource(kit, id);
  if (!r) notFound();
  const text = fileText(kit, r);
  const name = r.path?.split('/').pop() ?? r.id;
  const prompt = r.type === 'prompt' ? kitPrompts(kit).find((p) => p.id === `kit-${r.id}`) : undefined;
  const usedIn = kit.manifest.steps.filter((s) => s.use.includes(r.id));

  return (
    <KitShell section="library">
      <article className="max-w-3xl space-y-5">
        <Link href="/kit/library" className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
          ← Kit library
        </Link>
        <header className="space-y-2">
          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${TYPE_STYLES[r.type] ?? TYPE_STYLES.guide}`}>
            {TYPE_LABEL[r.type]}
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{r.title}</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{r.description}</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Stages: {r.stages.map((s) => stageTitle(kit, s)).join(', ')}</p>
        </header>

        {r.url ? (
          <p className="text-sm">
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 underline underline-offset-2">
              Open {r.title}<span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            <span className="text-xs text-amber-700 dark:text-amber-400">Outside site. It may need access.</span>
          </p>
        ) : (
          <>
            <div className="flex items-center gap-1.5 flex-wrap">
              {prompt && <SaveButton prompt={prompt} />}
              <CopyButton text={prompt ? prompt.promptText : text} label={prompt ? 'Copy prompt' : 'Copy'} />
              <DownloadButton name={name} text={text} />
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6">
              <Markdown kit={kit} text={text} />
            </div>
          </>
        )}

        {usedIn.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Used in these steps</h2>
            <ul className="flex flex-wrap gap-1.5">
              {usedIn.map((s) => (
                <li key={s.id}>
                  <Link href={`/kit/step/${s.id}`} className="inline-block px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </KitShell>
  );
}
