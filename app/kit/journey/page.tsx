import Link from 'next/link';
import type { Metadata } from 'next';
import { getKit, step as findStep } from '@/lib/kit';
import KitShell, { KitUnavailable, STAGE_STYLES } from '@/components/kit/KitShell';
import { DoneDot } from '@/components/kit/Actions';

export const metadata: Metadata = { title: 'Journey | Second Brain | JJ / Prompts' };

/** The whole journey as a list of stages and steps. It is the same data as the diagram, readable by everyone. */
export default async function Journey() {
  const kit = await getKit();
  if (!kit) return <KitShell section="journey"><KitUnavailable /></KitShell>;
  const { stages, steps } = kit.manifest;
  const number = new Map(steps.map((s, i) => [s.id, i + 1]));

  return (
    <KitShell section="journey">
      <div className="space-y-8">
        <header className="space-y-2 max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">The whole designer journey</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Onboarding branches into two routes that rejoin at setup. Then one real project runs from intake to maintenance. Loop backs
            show where evidence or review sends you back a step.
          </p>
        </header>
        <ol className="space-y-6">
          {stages.map((st) => (
            <li key={st.id}>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-2">{st.title}</h2>
              <ol className="space-y-2 border-l border-zinc-200 dark:border-zinc-800 ml-2 pl-4">
                {steps
                  .filter((s) => s.stage === st.id)
                  .map((s) => {
                    const n = number.get(s.id);
                    return (
                      <li key={s.id} className={`rounded-xl border p-4 ${STAGE_STYLES[st.id] ?? ''}`}>
                        <div className="flex items-start justify-between gap-3">
                          <Link href={`/kit/step/${s.id}`} className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 hover:underline underline-offset-2">
                            {n}. {s.title}
                          </Link>
                          <DoneDot id={s.id} />
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{s.why}</p>
                        {(s.next.length > 1 || s.loop?.length) && (
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                            {s.next.length > 1 && (
                              <>
                                Then{' '}
                                {s.next.map((id, i) => (
                                  <span key={id}>
                                    {i > 0 && ' or '}
                                    <Link href={`/kit/step/${id}`} className="underline underline-offset-2">{findStep(kit, id)?.title}</Link>
                                  </span>
                                ))}
                                .{' '}
                              </>
                            )}
                            {s.loop?.map((l) => (
                              <span key={l.to}>
                                Back to{' '}
                                <Link href={`/kit/step/${l.to}`} className="underline underline-offset-2">{findStep(kit, l.to)?.title}</Link> if {l.when}.{' '}
                              </span>
                            ))}
                          </p>
                        )}
                      </li>
                    );
                  })}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </KitShell>
  );
}
