import fs from "fs";
import path from "path";

export type ToolItem = {
  name: string;
  url: string;
  category: string;
  tags: string[];
  note: string;
  icon?: string;
  addedAt: string; // YYYY-MM-DD
};

const TOOLS_PATH = path.join(process.cwd(), "content", "tools.json");

export function getTools(): ToolItem[] {
  if (!fs.existsSync(TOOLS_PATH)) return [];
  const raw = fs.readFileSync(TOOLS_PATH, "utf-8");
  const data = JSON.parse(raw) as ToolItem[];
  return [...data].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}
