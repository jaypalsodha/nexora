import { defaultContent, type SiteContent } from "./content";
import fs from "fs/promises";
import path from "path";

const OVERRIDE_FILE = path.join(process.cwd(), "public", "content-override.json");

export async function getContentServer(): Promise<SiteContent> {
  try {
    const overrideRaw = await fs.readFile(OVERRIDE_FILE, "utf-8");
    const override = JSON.parse(overrideRaw) as Partial<SiteContent>;
    return deepMerge(defaultContent, override);
  } catch {
    return defaultContent;
  }
}

export async function saveContentServer(updates: Partial<SiteContent>): Promise<SiteContent> {
  let existing: Partial<SiteContent> = {};
  try {
    const raw = await fs.readFile(OVERRIDE_FILE, "utf-8");
    existing = JSON.parse(raw);
  } catch {}

  const merged = deepMerge(existing, updates) as Partial<SiteContent>;
  await fs.writeFile(OVERRIDE_FILE, JSON.stringify(merged, null, 2));
  return deepMerge(defaultContent, merged);
}

function deepMerge<T>(target: T, source: Partial<T>): T {
  const output = { ...target } as any;
  if (source && typeof source === "object") {
    Object.keys(source).forEach((key) => {
      const srcVal = (source as any)[key];
      const tgtVal = output[key];
      if (srcVal && typeof srcVal === "object" && !Array.isArray(srcVal) && tgtVal && typeof tgtVal === "object" && !Array.isArray(tgtVal)) {
        output[key] = deepMerge(tgtVal, srcVal);
      } else {
        output[key] = srcVal;
      }
    });
  }
  return output as T;
}