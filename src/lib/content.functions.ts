import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import type { ContentKind, ContentMap } from "@/lib/content";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
}

export const getPublicSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<ContentMap> => {
  const { data, error } = await publicClient().from("site_content").select("key, value_en, value_bn, kind").limit(5000);
  if (error) throw new Error("Could not load website content");
  return Object.fromEntries((data ?? []).map((row) => [row.key, { en: row.value_en, bn: row.value_bn, kind: row.kind as ContentKind }]));
});

async function assertAdmin(supabase: {
  rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null; error: unknown }>;
}, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Administrator access required");
}

const contentInput = z.object({
  key: z.string().min(1).max(2500),
  valueEn: z.string().max(50000),
  valueBn: z.string().max(50000),
  kind: z.enum(["text", "image", "link", "json"]),
});

export const saveSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => contentInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("site_content").upsert({
      key: data.key,
      value_en: data.valueEn,
      value_bn: data.valueBn,
      kind: data.kind,
      updated_by: context.userId,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("Could not save this change");
    return { ok: true };
  });

export const resetSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ key: z.string().min(1).max(2500) }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("site_content").delete().eq("key", data.key);
    if (error) throw new Error("Could not restore the original content");
    return { ok: true };
  });

/** Whether the visitor is signed in as the website administrator. */
export const getAdminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { useSession } = await import("@tanstack/react-start/server");
  const { sessionConfig } = await import("./admin-auth.server");
  const s = await useSession<{ username?: string }>(sessionConfig());
  return { isAdmin: !!s.data.username, canClaim: false };
});

/** No longer used: the administrator signs in with a username and password. */
export const claimFirstAdmin = createServerFn({ method: "POST" }).handler(async () => {
  throw new Error("Not available");
});
