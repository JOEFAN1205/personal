import Link from "next/link";
import { Container } from "../components/Container";
import Tag from "../components/Tag";
import { getAllPostsMeta } from "../lib/blog";
import { getTools } from "../lib/tools";

export default function HomePage() {
  const posts = getAllPostsMeta().slice(0, 3);
  const tools = getTools().slice(0, 6);

  return (
    <Container>
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your Name
        </h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Replace this with a one-line tagline. Example: “Student • Research • Writing • Building.”
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:you@example.com"
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Email me
          </a>
          <Link
            href="/blog"
            className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Read the blog
          </Link>
          <Link
            href="/tools"
            className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Browse tools
          </Link>
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Latest posts</h2>
          <Link href="/blog" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
            View all
          </Link>
        </div>
        <div className="grid gap-4">
          {posts.map(p => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="rounded-2xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-lg font-semibold tracking-tight">{p.title}</div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</div>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.slice(0, 4).map(t => <Tag key={t} label={t} />)}
                  </div>
                </div>
                <div className="shrink-0 text-right text-xs text-zinc-500 dark:text-zinc-500">
                  <div>{p.date}</div>
                  <div>{p.readingTimeMinutes} min</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Latest tools</h2>
          <Link href="/tools" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map(t => (
            <div
              key={t.url}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t.note}</div>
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
                {t.tags.slice(0, 4).map(tag => <Tag key={tag} label={tag} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
