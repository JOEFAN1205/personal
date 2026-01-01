"use client";

import { useMemo, useState } from "react";
import Tag from "./Tag";

export type ToolItem = {
  name: string;
  url: string;
  category: string;
  tags: string[];
  note: string;
  icon?: string;
  addedAt: string; // YYYY-MM-DD
};

function fmtDate(date: string) {
  const d = new Date(date + "T00:00:00");
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

export default function ToolsClient({ tools }: { tools: ToolItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sort, setSort] = useState<"newest" | "az">("newest");

  const allTags = useMemo(() => {
    const s = new Set<string>();
    tools.forEach(t => t.tags.forEach(tag => s.add(tag)));
    return Array.from(s).sort((a,b) => a.localeCompare(b));
  }, [tools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = tools.filter(t => {
      const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.note.toLowerCase().includes(q);
      const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => t.tags.includes(tag));
      return matchesQuery && matchesTags;
    });

    if (sort === "newest") {
      arr = [...arr].sort((a,b) => (b.addedAt).localeCompare(a.addedAt));
    } else {
      arr = [...arr].sort((a,b) => a.name.localeCompare(b.name));
    }
    return arr;
  }, [tools, query, selectedTags, sort]);

  const grouped = useMemo(() => {
    const m = new Map<string, ToolItem[]>();
    filtered.forEach(t => {
      m.set(t.category, [...(m.get(t.category) ?? []), t]);
    });
    return Array.from(m.entries()).sort((a,b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  function toggleTag(tag: string) {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3 md:items-end">
        <div className="md:col-span-2">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Sort</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
          >
            <option value="newest">Newest added</option>
            <option value="az">A → Z</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Filter tags</div>
        <div className="flex flex-wrap gap-2">
          {allTags.map(t => {
            const active = selectedTags.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                }`}
              >
                {t}
              </button>
            );
          })}
          {selectedTags.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTags([])}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="space-y-10">
        {grouped.map(([category, items]) => (
          <section key={category} className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
              {category}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((t) => (
                <div
                  key={t.url}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold text-zinc-900 dark:text-white">
                        {t.name}
                      </div>
                      <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {t.note}
                      </div>
                    </div>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-lg border border-zinc-200 px-3 py-2 text-xs text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    >
                      Visit
                    </a>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.tags.map(tag => <Tag key={tag} label={tag} />)}
                  </div>
                  <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
                    Added {fmtDate(t.addedAt)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">No tools match your search.</p>
        )}
      </div>
    </div>
  );
}
