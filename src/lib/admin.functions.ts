import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as any;
}

export const getAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const { useSession } = await import("@tanstack/react-start/server");
  const { sessionConfig } = await import("./admin-auth.server");
  const s = await useSession<{ username?: string }>(sessionConfig());
  return { username: s.data.username ?? null };
});

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ username: z.string().min(1).max(100), password: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { useSession } = await import("@tanstack/react-start/server");
    const { sessionConfig, hashPassword, verifyPassword, DEFAULT_ADMIN } = await import("./admin-auth.server");
    const db = await admin();
    const { count } = await db.from("admin_credentials").select("id", { count: "exact", head: true });
    if (!count) await db.from("admin_credentials").insert({ username: DEFAULT_ADMIN.username, password_hash: await hashPassword(DEFAULT_ADMIN.password) });
    const { data: row } = await db.from("admin_credentials").select("username, password_hash").eq("username", data.username.trim()).maybeSingle();
    if (!row || !(await verifyPassword(data.password, row.password_hash))) return { ok: false };
    const s = await useSession<{ username?: string }>(sessionConfig());
    await s.update({ username: row.username });
    return { ok: true };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { clearSession } = await import("@tanstack/react-start/server");
  const { sessionConfig } = await import("./admin-auth.server");
  await clearSession(sessionConfig());
  return { ok: true };
});

export const changeAdminCredentials = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ current: z.string().min(1), username: z.string().trim().min(3).max(100), password: z.string().min(6).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { useSession } = await import("@tanstack/react-start/server");
    const { requireAdmin, hashPassword, verifyPassword, sessionConfig } = await import("./admin-auth.server");
    const me = await requireAdmin();
    const db = await admin();
    const { data: row } = await db.from("admin_credentials").select("id, password_hash").eq("username", me).maybeSingle();
    if (!row || !(await verifyPassword(data.current, row.password_hash))) return { ok: false, error: "Current password is wrong" };
    const { error } = await db.from("admin_credentials").update({ username: data.username, password_hash: await hashPassword(data.password), updated_at: new Date().toISOString() }).eq("id", row.id);
    if (error) return { ok: false, error: "Could not save" };
    const s = await useSession<{ username?: string }>(sessionConfig());
    await s.update({ username: data.username });
    return { ok: true, error: "" };
  });

const TABLES = ["site_content", "quote_requests", "customers", "amc_contracts", "jobs", "invoices"] as const;
const dbInput = z.object({
  table: z.enum(TABLES),
  op: z.enum(["select", "insert", "update", "delete", "upsert"]),
  values: z.any().optional(),
  id: z.string().optional(),
  order: z.string().regex(/^[a-z_]+$/).optional(),
});

/** Admin-only table access for the dashboard. */
export const adminDb = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => dbInput.parse(d))
  .handler(async ({ data }) => {
    const { requireAdmin } = await import("./admin-auth.server");
    await requireAdmin();
    const db = (await admin()).from(data.table);
    let res;
    if (data.op === "select") {
      let q = db.select("*").limit(5000);
      if (data.order) q = q.order(data.order, { ascending: false });
      res = await q;
    } else if (data.op === "insert") res = await db.insert(data.values);
    else if (data.op === "upsert") res = await db.upsert(data.values);
    else if (data.op === "update") res = await db.update(data.values).eq("id", data.id!);
    else res = await db.delete().eq(data.table === "site_content" ? "key" : "id", data.id!);
    if (res.error) return { data: null, error: res.error.message as string };
    return { data: JSON.parse(JSON.stringify(res.data ?? null)), error: null };
  });

export const adminUpload = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Invalid upload");
    const file = d.get("file"), name = d.get("name");
    if (!(file instanceof File) || typeof name !== "string" || !/^uploads\/[A-Za-z0-9.-]+$/.test(name)) throw new Error("Invalid upload");
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) throw new Error("Images up to 10MB only");
    return { file, name };
  })
  .handler(async ({ data }) => {
    const { requireAdmin } = await import("./admin-auth.server");
    await requireAdmin();
    const db = await admin();
    const { error } = await db.storage.from("site-media").upload(data.name, await data.file.arrayBuffer(), { contentType: data.file.type, cacheControl: "31536000" });
    if (error) throw new Error(error.message);
    return { path: data.name };
  });
