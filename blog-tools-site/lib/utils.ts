export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[`'"]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadingTimeMinutes(text: string): number {
  const words = text
    .replace(/<[^>]*>/g, " ")
    .replace(/[#*_>`\-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
