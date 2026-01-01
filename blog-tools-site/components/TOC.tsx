import Link from "next/link";

export type TocItem = { id: string; text: string; level: 2 | 3 };

export default function TOC({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
        On this page
      </div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.id} className={i.level === 3 ? "pl-4" : ""}>
            <Link
              href={`#${i.id}`}
              className="text-zinc-700 hover:underline dark:text-zinc-200"
            >
              {i.text}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
