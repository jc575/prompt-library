import Link from 'next/link';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import { PROMPTS } from '@/lib/prompts';
import { getKit } from '@/lib/kit';

export const metadata: Metadata = { title: 'Where this came from' };

const KIT_SOURCE = 'https://github.com/jc575/design-system-ai-demo/tree/main/kit';
const REPO = 'https://github.com/jc575/prompt-library';

// Counts are read from the data at build time, so the story never drifts from the library.
const CATEGORY_COUNT = new Set(PROMPTS.map((p) => p.category)).size;

function Section({ n, label, title, children }: { n: string; label: string; title: string; children: React.ReactNode }) {
  const id = `s-${n}`;
  return (
    <section aria-labelledby={id} className="border-t border-zinc-200 dark:border-zinc-800 pt-10 mt-10">
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{n}</p>
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</p>
      <h2 id={id} className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

function Tag({ kind }: { kind: 'Decision' | 'Standard' | 'Observed' }) {
  const style = {
    Decision: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-900/30 dark:text-sky-200 dark:border-sky-800',
    Standard: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-900/30 dark:text-violet-200 dark:border-violet-800',
    Observed: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800',
  }[kind];
  return <span className={`mr-2 rounded border px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${style}`}>{kind}</span>;
}

function Point({ kind, lead, children }: { kind: 'Decision' | 'Standard' | 'Observed'; lead?: string; children: React.ReactNode }) {
  return (
    <p>
      <Tag kind={kind} />
      {lead && <strong className="text-zinc-900 dark:text-zinc-100">{lead} </strong>}
      {children}
    </p>
  );
}

const BEFORE_AFTER: [string, string, string][] = [
  ['Where a good prompt lives', 'A random note or an old chat. Found again by luck.', 'A library with search and category filters. Copy in one click.'],
  ['Who I am', 'Retyped at the top of every chat, a little differently each time.', 'Written once and built into every prompt, so answers start from the same place.'],
  ['A new prompt', 'Started from a blank box.', 'The Generator asks a few questions and builds one with my profile already in it.'],
  ['Keeping the ones I use', 'Bookmarks, screenshots, nothing.', 'Saved in this browser, with no account and nothing sent anywhere.'],
  ['A second brain for design work', 'A ZIP of templates and a separate offline page.', 'The same kit, inside this site: a journey, step pages, templates, skills and prompts.'],
  ['Keeping it current', 'Every copy drifts on its own.', 'The kit is written once and this site reads it. Fix a template once and it changes everywhere.'],
];

const SYSTEM = [
  ['01', 'Find', 'Library'],
  ['02', 'Shape', 'Generator'],
  ['03', 'Keep', 'Saved'],
  ['04', 'Learn', 'Second Brain journey'],
  ['05', 'Reuse', 'Kit templates and skills'],
];

export default async function Story() {
  const kit = await getKit();
  const kitPrompts = kit ? kit.manifest.resources.filter((r) => r.type === 'prompt').length : 0;
  const total = PROMPTS.length + kitPrompts;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Nav />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <article>
          <Link href="/" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
            ← Back to the library
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Where this came from</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
            It started with a sentence I was tired of typing: &ldquo;Here&apos;s who I am.&rdquo;
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            This is the story of a prompt list that grew up. A small fix for my own AI chats turned into a library I use every week,
            and then into the front door for a Second Brain Kit for design work.
          </p>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              ['My role', 'Designer and builder. I scaffolded it with Claude Code and reviewed every change myself.'],
              ['Scope', 'A personal tool first. The Second Brain section is written for any designer.'],
              ['Timeline', 'Version 1 in June 2026. The Second Brain section in December 2026.'],
              ['Where it stands', `Live. ${total} prompts in ${CATEGORY_COUNT + (kitPrompts ? 1 : 0)} categories, plus the kit's journey, templates and skills.`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{k}</dt>
                <dd className="mt-1.5 text-sm text-zinc-800 dark:text-zinc-200">{v}</dd>
              </div>
            ))}
          </dl>

          <Section n="01" label="The problem" title="My best prompts kept disappearing.">
            <p>
              Picture a Tuesday. I open a new AI chat to prep for a design review, and the first three lines are the same as last
              week: my role, what I value, how blunt I want the answer. Then I go looking for the review prompt that worked so well
              last month. It&apos;s in a note somewhere. Or a chat I can&apos;t find. So I write a worse one from scratch.
            </p>
            <p>
              That wasn&apos;t one bad Tuesday. It was the pattern. The context I gave the AI changed a little every time, so the
              answers did too. And the prompts that earned their keep had no home.
            </p>
          </Section>

          <Section n="02" label="The reframe" title="Prompts are components for thinking.">
            <p>
              I spend my days on design systems, so I started treating prompts the way I treat components. Good ones get better when
              you reuse them. They get worse when they live in a random note. A prompt that tells the AI who I am is like a design
              token: decide it once, then let everything use it.
            </p>
            <p>I held the library to the same three questions I ask of any system:</p>
            <ol className="space-y-2">
              {['Can I find it in seconds?', 'Does it start from the same context every time?', 'Can someone else pick it up and use it?'].map(
                (q, i) => (
                  <li key={q} className="flex gap-3 items-baseline">
                    <span className="flex-none w-6 h-6 grid place-items-center rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold">
                      {i + 1}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{q}</span>
                  </li>
                ),
              )}
            </ol>
          </Section>

          <Section n="03" label="Version 1" title="A library, a generator, and a place to keep things.">
            <p>
              The first version went live in June 2026: a Next.js site on Vercel with three tabs. Library holds {PROMPTS.length}{' '}
              prompts across {CATEGORY_COUNT} categories: career, design, finance, lifestyle and planning. Generator builds a new prompt
              from a few answers. Saved keeps the ones I reach for.
            </p>
            <Point kind="Decision">
              Every prompt opens with the same profile, so I never retype who I am. Less typing, more consistent answers.
            </Point>
            <p>
              Then I noticed what it couldn&apos;t do. It helped me, and only me. The questions I kept answering for myself (where does
              this decision live, what did we agree, what do I save) were the same ones every designer on a team runs into. A list
              of prompts can&apos;t teach that. A working method can.
            </p>
          </Section>

          <Section n="04" label="Key decisions and tradeoffs" title="Keep what works. Add a second brain, not a second site.">
            <Point kind="Decision" lead="One source, two front doors.">
              The Second Brain Kit is written once, in{' '}
              <a href={KIT_SOURCE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                the design system repo<span className="sr-only"> (opens in a new tab)</span>
              </a>
              . This site reads its published data and keeps no copy. Copying would have been faster on day one and wrong by day
              thirty, because two copies always drift.
            </Point>
            <Point kind="Decision" lead="Keep the look people already trust.">
              The kit started as an offline page that looked like an old file browser. It now uses this library&apos;s cards, pills and
              search, so the prompts and the method feel like one product.
            </Point>
            <Point kind="Decision" lead="Kit prompts join the library.">
              The {kitPrompts || 'Second Brain'} kit prompts show up under their own category and save into the same Saved list. One
              place to look, not two.
            </Point>
            <Point kind="Decision" lead="Private by default.">
              Saved prompts and finished steps stay in your own browser. No account, no tracking. The tradeoff: they don&apos;t follow
              you to another device yet.
            </Point>
            <Point kind="Decision" lead="Nothing from my day job.">
              The prompts describe my role, not my employer. A personal tool on the public web is no place for work details.
            </Point>
            <Point kind="Standard" lead="Accessible by construction.">
              Every tab is a real link you can bookmark. Filter chips say whether they are pressed. Search has a label. Outside links
              say they open a new tab. Status never relies on color alone.
            </Point>
          </Section>

          <section aria-labelledby="ba" className="border-t border-zinc-200 dark:border-zinc-800 pt-10 mt-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Before and after</p>
            <h2 id="ba" className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              From prompts I lose to a system I reuse.
            </h2>
            <div className="mt-6 space-y-3">
              {BEFORE_AFTER.map(([topic, before, after]) => (
                <div key={topic} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{topic}</h3>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Before</p>
                      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{before}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">After</p>
                      <p className="mt-1 text-zinc-800 dark:text-zinc-200">{after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Section n="05" label="The system" title="One site follows the work from question to habit.">
            <p>The prompts help me think. The Second Brain keeps what the thinking produced. Each part links to the next.</p>
            <ol className="grid grid-cols-1 sm:grid-cols-5 gap-2 not-prose">
              {SYSTEM.map(([n, verb, where]) => (
                <li key={n} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{n}</p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{verb}</p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{where}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section n="06" label="How I'll know it works" title="Measured by what I reuse, not by how many prompts I write.">
            <p>This site has no analytics, on purpose. So these are things I check myself. They are targets, not results.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                ['How often I start from a saved prompt', 'If I still write from scratch, the library is not earning its place.'],
                ['Time to find a prompt', 'Search and filters should get me there in seconds.'],
                ['Kit steps marked done', 'Shows whether the Second Brain journey is something a person can finish.'],
                ['Edits to the kit that needed no copy', 'Every fix made once and seen everywhere proves the one source rule.'],
              ].map(([t, w]) => (
                <div key={t} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Target</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{w}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section n="07" label="Reflection" title="The best prompt is the one you don't have to rewrite.">
            <p>
              The biggest lesson: a tool for myself got better the moment I built it like a tool for a team. Clear names, one source,
              links between the parts, and nothing hidden in a note only I can find.
            </p>
            <p>
              It now sits on a <a href="https://design-system-ai-demo.vercel.app/map/" className="underline underline-offset-2">map</a> with
              everything around it, so you can get here from{' '}
              <a href="https://www.jeremy-candelario.com/sandbox" className="underline underline-offset-2">my portfolio</a> or the design
              system, and get back. What&apos;s next is one review rule for the Second Brain prompts and mine. The test for all of it stays the same: if I wouldn&apos;t reach for it next week, it doesn&apos;t ship.
            </p>
            <p>And honestly? I just wanted to stop typing &ldquo;here&apos;s who I am&rdquo; every morning.</p>
          </Section>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/" className="rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300">
              Go use it
            </Link>
            <Link href="/kit" className="rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-white dark:hover:bg-zinc-900">
              Start a second brain
            </Link>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="px-2 py-2 text-sm text-zinc-600 dark:text-zinc-400 underline underline-offset-2">
              Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
