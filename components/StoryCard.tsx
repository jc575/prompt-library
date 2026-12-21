import Link from 'next/link';

/** The way into the origin story, shown at the end of the Library. */
export default function StoryCard() {
  return (
    <section
      aria-labelledby="story-card-title"
      className="mt-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 bg-gradient-to-br from-violet-50 via-sky-50 to-emerald-50 dark:from-violet-950/40 dark:via-sky-950/30 dark:to-emerald-950/30"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 dark:bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200">
        <span aria-hidden="true">✦</span> The story
      </span>
      <h2 id="story-card-title" className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        Where did this come from?
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        I kept retyping who I am at the top of every AI chat, and my best prompts lived in random notes. Here&apos;s how a
        small fix became a library, and then a starter kit for a second brain.
      </p>
      <Link
        href="/story"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:underline underline-offset-4"
      >
        Read how it got here <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
