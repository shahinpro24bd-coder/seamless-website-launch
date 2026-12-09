import { adminDb, adminUpload } from "@/lib/admin.functions";
import { bn } from "@/lib/bn";
import { textKey, type ContentEntry, type ContentKind, type ContentMap } from "@/lib/content";

/** Loads every saved website change (texts, images, lists). */
export async function loadContent(): Promise<ContentMap> {
  const { data, error } = await adminDb({ data: { table: "site_content", op: "select" } });
  if (error) throw new Error(error);
  return Object.fromEntries(((data ?? []) as { key: string; value_en: string; value_bn: string; kind: string }[]).map((r) => [r.key, { en: r.value_en, bn: r.value_bn, kind: r.kind as ContentKind }]));
}

/** Saves changed entries. An entry equal to the built-in text is removed so the original shows. */
export async function saveContent(draft: ContentMap) {
  const now = new Date().toISOString();
  const rows = Object.entries(draft).map(([key, v]) => ({ key, value_en: v.en, value_bn: v.bn, kind: v.kind, updated_at: now }));
  if (!rows.length) return;
  const { error } = await adminDb({ data: { table: "site_content", op: "upsert", values: rows } });
  if (error) throw new Error(error);
}

/** Current English and Bangla for a text whose built-in English is `d`. */
export function textValue(saved: ContentMap, draft: ContentMap, d: string): ContentEntry {
  const k = textKey(d);
  return draft[k] ?? saved[k] ?? { en: d, bn: bn[d] ?? "", kind: "text" };
}

export function withText(saved: ContentMap, draft: ContentMap, d: string, lang: "en" | "bn", v: string): ContentMap {
  const cur = textValue(saved, draft, d);
  return { ...draft, [textKey(d)]: { ...cur, kind: "text", [lang]: v } };
}

/** Uploads an image to website storage and returns the address the site shows it from. */
export async function uploadImage(file: File, hint: string): Promise<string> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const name = `uploads/${hint.replace(/[^A-Za-z0-9-]/g, "-").replace(/^-+/, "").slice(0, 80) || "image"}-${Date.now()}.${ext}`;
  const fd = new FormData();
  fd.append("file", file);
  fd.append("name", name);
  await adminUpload({ data: fd });
  return `/api/public/media/${name}`;
}
