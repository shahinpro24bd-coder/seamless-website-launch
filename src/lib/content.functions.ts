import { createServerFn } from "@tanstack/react-start";
import type { ContentKind, ContentMap } from "@/lib/content";

export const getPublicSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<ContentMap> => {
  const { publicClient } = await import("./public-client.server");
  const { data, error } = await publicClient().from("site_content").select("key, value_en, value_bn, kind").limit(5000);
  if (error) throw new Error("Could not load website content");
  return Object.fromEntries((data ?? []).map((row) => [row.key, { en: row.value_en, bn: row.value_bn, kind: row.kind as ContentKind }]));
});
