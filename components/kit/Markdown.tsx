import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { KitData } from '@/lib/kit';
import { kitHref } from '@/lib/kit';

/** Renders a kit file in this site's style. Links between kit files open that file's page here. */
export default function Markdown({ kit, text }: { kit: KitData; text: string }) {
  return (
    <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-4 [&_strong]:text-zinc-900 dark:[&_strong]:text-zinc-100">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mt-2">{children}</h2>,
          h2: ({ children }) => <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-8">{children}</h3>,
          h3: ({ children }) => <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-6">{children}</h4>,
          ul: ({ children }) => <ul className="list-disc pl-5 space-y-1.5">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1.5">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 text-zinc-600 dark:text-zinc-400">{children}</blockquote>
          ),
          pre: ({ children }) => (
            <pre className="text-xs font-mono whitespace-pre-wrap break-words bg-zinc-50 dark:bg-zinc-950 rounded-lg p-3 border border-zinc-100 dark:border-zinc-800">{children}</pre>
          ),
          code: ({ children }) => (
            <code className="font-mono text-[0.8em] bg-zinc-100 dark:bg-zinc-800 rounded px-1 py-0.5">{children}</code>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-xs border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="text-left font-semibold bg-zinc-50 dark:bg-zinc-900 px-3 py-2 border-b border-zinc-200 dark:border-zinc-800 align-top">{children}</th>,
          td: ({ children }) => <td className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 align-top">{children}</td>,
          a: ({ href = '', children }) => {
            const to = kitHref(kit, href);
            return /^https?:/.test(to) ? (
              <a href={to} target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 underline underline-offset-2">
                {children}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href={to} className="text-blue-700 dark:text-blue-400 underline underline-offset-2">{children}</Link>
            );
          },
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
