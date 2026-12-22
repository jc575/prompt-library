import Link from 'next/link';

export type NavItem = 'library' | 'generator' | 'saved' | 'kit';

interface NavProps {
  /** The current section. Leave it out on pages outside the tabs, like the story. */
  active?: NavItem;
  savedCount?: number;
}

const ITEMS: { id: NavItem; label: string; href: string }[] = [
  { id: 'library', label: 'Library', href: '/' },
  { id: 'generator', label: 'Generator', href: '/?tab=generator' },
  { id: 'saved', label: 'Saved', href: '/?tab=saved' },
  { id: 'kit', label: 'Second Brain', href: '/kit' },
];

/** One header for the whole site. Every item is a link, so tabs and kit pages can be bookmarked and shared. */
export default function Nav({ active, savedCount = 0 }: NavProps) {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 sm:py-0 sm:h-14 sm:flex-nowrap">
        <Link href="/" className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100">
          JC | Prompts
        </Link>
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto max-sm:w-full max-sm:-mx-2">
          {ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? 'page' : undefined}
              className={`px-2 sm:px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                active === item.id
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              {item.label}
              {item.id === 'saved' && savedCount > 0 && (
                <span className="ml-1.5 text-xs bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full px-1.5 py-0.5">
                  {savedCount}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
