import { defaultContent, type SectionKey, type SiteContent } from "@site/site-content";
import { query } from "./db";

export async function getSavedContent(): Promise<Partial<SiteContent>> {
  const rows = await query<{ section: SectionKey; data: object }>(
    "SELECT section, data FROM site_content"
  );
  return Object.fromEntries(rows.map((row) => [row.section, row.data]));
}

export async function getSection<K extends SectionKey>(key: K): Promise<SiteContent[K]> {
  const [row] = await query<{ data: Partial<SiteContent[K]> }>(
    "SELECT data FROM site_content WHERE section = $1",
    [key]
  );
  return { ...defaultContent[key], ...row?.data };
}

export async function saveSection(key: SectionKey, data: object, userId: string) {
  await query(
    `INSERT INTO site_content (section, data, updated_by) VALUES ($1, $2, $3)
     ON CONFLICT (section) DO UPDATE SET data = $2, updated_by = $3, updated_at = now()`,
    [key, JSON.stringify(data), userId]
  );
}
