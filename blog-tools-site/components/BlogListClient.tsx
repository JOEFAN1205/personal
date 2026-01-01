"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Tag from "./Tag";

export type BlogListItem = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTimeMinutes: number;
};

function fmtDate(date: string) {
  // simple YYYY-MM-DD -> human readable
  const d = new Date(date + "T00:00:00");
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

export default function BlogListClient({ posts }: { posts: BlogListItem[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string>("");

  const allTags = useMemo(() => {
    const s = new Set<string>();
    posts.forEach(p => p.tags.forEach(t => s.add(t)));
    return Array.from(s).sort((a,b) => a.localeCompare(b));
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(p => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));
      const matchesTag = !tag || p.tags.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [posts, query, tag]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-2 sm:max-w-md">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
          />
        </div>
        <div className="flex w-full flex-col gap-2 sm:max-w-xs">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Tag</label>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
          >
            <option value="">All</option>
            {allTags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group rounded-2xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold tracking-tight text-zinc-900 group-hover:underline dark:text-white">
                  {p.title}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>
              <div className="shrink-0 text-right text-xs text-zinc-500 dark:text-zinc-500">
                <div>{fmtDate(p.date)}</div>
                <div>{p.readingTimeMinutes} min</div>
              </div>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">No posts match your search.</p>
        )}
      </div>
    </div>
  );
}
