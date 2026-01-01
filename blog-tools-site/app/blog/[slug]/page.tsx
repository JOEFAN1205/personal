import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "../../../components/Container";
import Tag from "../../../components/Tag";
import TOC from "../../../components/TOC";
import { getAllPostSlugs, getPostSourceBySlug, getPrevNext } from "../../../lib/blog";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const data = getPostSourceBySlug(params.slug);
  if (!data) return { title: "Not found" };
  return {
    title: data.meta.title,
    description: data.meta.summary,
    openGraph: {
      title: data.meta.title,
      description: data.meta.summary,
      type: "article"
    }
  };
}

function fmtDate(date: string) {
  const d = new Date(date + "T00:00:00");
  return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "2-digit" });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const data = getPostSourceBySlug(params.slug);
  if (!data) return notFound();

  const { meta, content, toc } = data;
  const { prev, next } = getPrevNext(meta.slug);

  const compiled = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug]
      }
    }
  });

  return (
    <Container>
      <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
        <article className="min-w-0">
          <div className="space-y-3">
            <Link href="/blog" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
              ← Back to blog
            </Link>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{meta.title}</h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
              <span>{fmtDate(meta.date)}</span>
              <span>•</span>
              <span>{meta.readingTimeMinutes} min read</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {meta.tags.map((t) => <Tag key={t} label={t} />)}
            </div>

            {meta.summary && (
              <p className="text-zinc-600 dark:text-zinc-400">{meta.summary}</p>
            )}
          </div>

          <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
            {compiled.content}
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="rounded-2xl border border-zinc-200 bg-white p-4 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
              >
                <div className="text-xs text-zinc-500 dark:text-zinc-500">Previous</div>
                <div className="font-medium">{prev.title}</div>
              </Link>
            ) : <div />}

            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="rounded-2xl border border-zinc-200 bg-white p-4 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
              >
                <div className="text-xs text-zinc-500 dark:text-zinc-500">Next</div>
                <div className="font-medium">{next.title}</div>
              </Link>
            ) : <div />}
          </div>
        </article>

        <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <TOC items={toc} />
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
              RSS
            </div>
            <a href="/rss.xml" className="mt-2 block text-zinc-700 hover:underline dark:text-zinc-200">
              Subscribe via RSS
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}
