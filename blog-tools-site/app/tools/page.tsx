import { Container } from "../../components/Container";
import ToolsClient from "../../components/ToolsClient";
import { getTools } from "../../lib/tools";

export const metadata = {
  title: "Tools"
};

export default function ToolsPage() {
  const tools = getTools();

  return (
    <Container>
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Tools</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Curated tools and resources I actually use. Edit the list in{" "}
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-900">content/tools.json</code>.
        </p>
      </div>

      <div className="mt-8">
        <ToolsClient tools={tools} />
      </div>
    </Container>
  );
}
