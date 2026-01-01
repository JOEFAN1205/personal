import { Container } from "../../components/Container";
import BlogListClient, { BlogListItem } from "../../components/BlogListClient";
import { getAllPostsMeta } from "../../lib/blog";

export const metadata = {
  title: "Blog"
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const items: BlogListItem[] = posts.map(p => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    summary: p.summary,
    tags: p.tags,
    readingTimeMinutes: p.readingTimeMinutes
  }));

  return (
    <Container>
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Writing, notes, and project logs. Add posts in <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">content/blog</code>.
        </p>
      </div>

      <div className="mt-8">
        <BlogListClient posts={items} />
      </div>
    </Container>
  );
}
