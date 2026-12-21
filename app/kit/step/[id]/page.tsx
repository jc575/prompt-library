import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getKit, resource, stageTitle, step as findStep } from '@/lib/kit';
import KitShell, { KitUnavailable } from '@/components/kit/KitShell';
import ResourceCard from '@/components/kit/ResourceCard';
import { DoneToggle } from '@/components/kit/Actions';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const kit = await getKit();
  const s = kit && findStep(kit, id);
  return { title: `${s ? s.title : 'Step'} | Second Brain | JJ / Prompts` };
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-8 mb-2">{children}</h2>
);

export default async function StepPage({ params }: Props) {
  const { id } = await params;
  const kit = await getKit();
  if (!kit) return <KitShell section="journey"><KitUnavailable /></KitShell>;
  const s = findStep(kit, id);
  if (!s) notFound();
  const steps = kit.manifest.steps;
  const i = steps.indexOf(s);
  const prev = steps[i - 1];
  const next = steps[i + 1];
  const uses = s.use.map((u) => resource(kit, u)).filter((r) => r !== undefined);

  return (
    <KitShell section="journey">
      <article className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {stageTitle(kit, s.stage)} · Step {i + 1} of {steps.length}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">{s.title}</h1>

        <H2>Why this matters now</H2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{s.why}</p>

        <H2>Bring or check first</H2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
          {s.bring.map((b) => <li key={b}>{b}</li>)}
        </ul>

        <H2>Do this</H2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
          {s.actions.map((a) => <li key={a}>{a}</li>)}
        </ol>

        {uses.length > 0 && (
          <>
            <H2>Use these</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {uses.map((r) => <ResourceCard key={r.id} r={r} />)}
            </div>
          </>
        )}

        <H2>Save</H2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{s.save}</p>

        <div className="mt-6 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 p-4">
          <p className="text-sm text-zinc-800 dark:text-zinc-200">
            <strong className="text-emerald-800 dark:text-emerald-300">Ready to move on when:</strong> {s.check}
          </p>
          <div className="mt-3"><DoneToggle id={s.id} /></div>
        </div>

        {(s.next.length > 0 || s.loop?.length) && (
          <>
            <H2>Where next</H2>
            <ul className="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
              {s.next.map((n) => (
                <li key={n}>
                  Next: <Link href={`/kit/step/${n}`} className="text-blue-700 dark:text-blue-400 underline underline-offset-2">{findStep(kit, n)?.title}</Link>
                </li>
              ))}
              {s.loop?.map((l) => (
                <li key={l.to}>
                  Go back to <Link href={`/kit/step/${l.to}`} className="text-blue-700 dark:text-blue-400 underline underline-offset-2">{findStep(kit, l.to)?.title}</Link> if {l.when}.
                </li>
              ))}
            </ul>
          </>
        )}

        <nav aria-label="Step by step" className="flex justify-between gap-3 flex-wrap mt-10 pt-5 border-t border-zinc-200 dark:border-zinc-800">
          {prev ? (
            <Link href={`/kit/step/${prev.id}`} className="px-3 py-1.5 text-xs rounded-md text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800">
              ← {prev.title}
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/kit/step/${next.id}`} className="px-3 py-1.5 text-xs rounded-md text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800">
              {next.title} →
            </Link>
          )}
        </nav>
      </article>
    </KitShell>
  );
}
