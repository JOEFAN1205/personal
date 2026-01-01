import { Container } from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-zinc-200 py-10 dark:border-zinc-800">
      <Container>
        <div className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <p>© {year} Your Name. Built with Next.js.</p>
          <p className="text-xs">
            Edit content in <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">content/</code>.
          </p>
        </div>
      </Container>
    </footer>
  );
}
