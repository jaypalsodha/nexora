import { defaultContent, type SiteContent } from "./content";

let cachedContent: SiteContent | null = null;

export async function getContentClient(): Promise<SiteContent> {
  if (cachedContent) return cachedContent;
  try {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    const data = await res.json();
    if (data.success) {
      cachedContent = data.content;
      return data.content;
    }
  } catch {}
  cachedContent = defaultContent;
  return defaultContent;
}