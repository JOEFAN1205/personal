import { Container } from "../../components/Container";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <Container>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-zinc-700 dark:text-zinc-300">
        <p>
          Replace this page with your bio: what you study, what you build, and what you care about.
        </p>
        <p>
          Tip: Keep it short, add a few links, and point people to your best projects.
        </p>
      </div>
    </Container>
  );
}
