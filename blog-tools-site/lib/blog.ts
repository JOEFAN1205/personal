import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { estimateReadingTimeMinutes, slugify } from "./utils";

export type PostFrontmatter = {
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  summary: string;
  coverImage?: string;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTimeMinutes: number;
};

export type TocItem = { id: string; text: string; level: 2 | 3 };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function safeReadDir(dir: string): string[] {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

export function getAllPostSlugs(): string[] {
  return safeReadDir(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPostsMeta(): PostMeta[] {
  const slugs = getAllPostSlugs();
  const posts = slugs.map((slug) => {
    const full = path.join(BLOG_DIR, `${slug}.mdx`);
    const raw = fs.readFileSync(full, "utf-8");
    const parsed = matter(raw);
    const fm = parsed.data as Partial<PostFrontmatter>;
    const title = fm.title ?? slug;
    const date = fm.date ?? "1970-01-01";
    const tags = Array.isArray(fm.tags) ? (fm.tags as string[]) : [];
    const summary = fm.summary ?? "";
    const coverImage = fm.coverImage;
    const readingTimeMinutes = estimateReadingTimeMinutes(parsed.content);
    return { slug, title, date, tags, summary, coverImage, readingTimeMinutes };
  });

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostSourceBySlug(slug: string): { meta: PostMeta; content: string; toc: TocItem[] } | null {
  const full = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(full)) return null;

  const raw = fs.readFileSync(full, "utf-8");
  const parsed = matter(raw);
  const fm = parsed.data as Partial<PostFrontmatter>;

  const title = fm.title ?? slug;
  const date = fm.date ?? "1970-01-01";
  const tags = Array.isArray(fm.tags) ? (fm.tags as string[]) : [];
  const summary = fm.summary ?? "";
  const coverImage = fm.coverImage;
  const readingTimeMinutes = estimateReadingTimeMinutes(parsed.content);

  const meta: PostMeta = { slug, title, date, tags, summary, coverImage, readingTimeMinutes };
  const toc = extractToc(parsed.content);

  return { meta, content: parsed.content, toc };
}

function extractToc(mdxContent: string): TocItem[] {
  // Simple heading parser for ## and ### lines.
  const lines = mdxContent.split(/\r?\n/);
  const items: TocItem[] = [];
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.*)\s*$/);
    const h3 = line.match(/^###\s+(.*)\s*$/);
    if (h2) {
      const text = stripInlineMdx(h2[1]);
      items.push({ id: slugify(text), text, level: 2 });
    } else if (h3) {
      const text = stripInlineMdx(h3[1]);
      items.push({ id: slugify(text), text, level: 3 });
    }
  }
  return items;
}

function stripInlineMdx(s: string): string {
  return s
    .replace(/\[(.*?)\]\(.*?\)/g, "$1") // links
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .trim();
}

export function getPrevNext(slug: string): { prev: PostMeta | null; next: PostMeta | null } {
  const posts = getAllPostsMeta();
  const idx = posts.findIndex(p => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const next = idx > 0 ? posts[idx - 1] : null; // newer
  const prev = idx < posts.length - 1 ? posts[idx + 1] : null; // older
  return { prev, next };
}
