import Link from 'next/link';
import type { Metadata } from 'next';
import { getKit, KIT_HUB_URL } from '@/lib/kit';
import KitShell, { KitUnavailable, STAGE_STYLES } from '@/components/kit/KitShell';
import { DoneCount } from '@/components/kit/Actions';

export const metadata: Metadata = { title: 'Second Brain' };

export default async function KitHome() {
  const kit = await getKit();
  if (!kit) return <KitShell section="start"><KitUnavailable /></KitShell>;
  const { steps, stages, resources } = kit.manifest;
  const count = (t: string) => resources.filter((r) => r.type === t).length;

  const routes = [
    { href: '/kit/step/choose-route', title: 'Onboard to your second brain', body: 'New to the organization, or already working there. Both routes rejoin at the same setup.' },
    { href: '/kit/step/intake', title: 'Work through a project', body: 'Twelve steps from intake to maintenance, each with actions, templates and a "ready to move on" check.' },
    { href: '/kit/library', title: 'Find a template, skill or prompt', body: `${count('template')} templates, ${count('skill')} skills, ${count('prompt')} prompts and a worked example. Search and filter them.` },
  ];

  return (
    <KitShell section="start">
      <div className="space-y-10">
        <section className="space-y-3 max-w-2xl">
          <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full border bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800">
            Second Brain Kit v{kit.manifest.kit.version}
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Build a second brain for your design work</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            A working folder that keeps your project context, evidence, decisions and commitments findable, by you, a colleague or an
            approved AI assistant. The prompts here also sit in the <Link href="/" className="underline underline-offset-2">Library</Link> under
            Second Brain, so you can save them with the rest.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <strong className="text-zinc-900 dark:text-zinc-100">You are done</strong> when someone else can find one real project record and
            explain it, and a weekly habit keeps it current.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Came here from onboarding?{' '}
            <a href="https://design-system-ai-demo.vercel.app/?path=/docs/method-onboarding-by-role--docs" className="underline underline-offset-2">
              Back to onboarding in Storybook
            </a>
            .
          </p>
        </section>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {routes.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="block h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <span className="block font-semibold text-sm text-zinc-900 dark:text-zinc-100">{r.title}</span>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">{r.body}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-3 flex-wrap">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">The journey, by stage</h2>
            <DoneCount total={steps.length} />
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stages.map((st) => {
              const own = steps.filter((s) => s.stage === st.id);
              return (
                <li key={st.id} className={`rounded-xl border p-4 ${STAGE_STYLES[st.id] ?? ''}`}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">{st.title}</p>
                  <ul className="mt-2 space-y-1">
                    {own.map((s) => (
                      <li key={s.id}>
                        <Link href={`/kit/step/${s.id}`} className="text-sm text-zinc-800 dark:text-zinc-200 hover:underline underline-offset-2">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Take it with you</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            The whole kit also works offline. Download the{' '}
            <a href={kit.zip} className="underline underline-offset-2">ZIP of editable files</a>, or open the{' '}
            <a href={KIT_HUB_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              offline hub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            . Saved prompts and finished steps on this site stay in this browser only.
          </p>
        </section>
      </div>
    </KitShell>
  );
}
