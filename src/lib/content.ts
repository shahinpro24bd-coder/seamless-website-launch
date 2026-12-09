export type ContentKind = "text" | "image" | "link" | "json";

export type ContentEntry = {
  en: string;
  bn: string;
  kind: ContentKind;
};

export type ContentMap = Record<string, ContentEntry>;

export const textKey = (englishDefault: string) => `text:${englishDefault}`;
export const imageKey = (field: string) => `image:${field}`;
export const linkKey = (field: string) => `link:${field}`;

export function localizedContent(
  content: ContentMap,
  englishDefault: string,
  lang: "en" | "bn",
): string | undefined {
  const entry = content[textKey(englishDefault)];
  if (!entry) return undefined;
  return lang === "bn" ? entry.bn : entry.en;
}

export function mediaContent(content: ContentMap, field: string, fallback: string): string {
  return content[imageKey(field)]?.en ?? fallback;
}

export const FAQ_LIST_KEY = "list:faqs";
export type FaqItem = { q: string; a: string };

/** The FAQ list (English text; Bangla comes from the matching text entries), or the built-in list. */
export function faqList(content: ContentMap, fallback: FaqItem[]): FaqItem[] {
  const raw = content[FAQ_LIST_KEY]?.en;
  if (!raw) return fallback;
  try {
    const list = JSON.parse(raw) as unknown;
    if (!Array.isArray(list)) return fallback;
    return list.filter((f): f is FaqItem => typeof f?.q === "string" && typeof f?.a === "string" && f.q.trim() !== "");
  } catch {
    return fallback;
  }
}
