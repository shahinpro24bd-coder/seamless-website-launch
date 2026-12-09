import { supabase } from "@/integrations/supabase/client";

/** The single administrator account signs in with this fixed address; the owner only sees a username. */
export const ADMIN_EMAIL = "admin@dus-admin.app";
export const USERNAME_RULE = /^[A-Za-z0-9._-]{3,100}$/;

/** Whether this browser is signed in as the website administrator. */
export async function isAdmin(): Promise<boolean> {
  const { data } = await supabase.auth.getSession();
  const id = data.session?.user.id;
  if (!id) return false;
  const { data: ok, error } = await supabase.rpc("has_role", { _user_id: id, _role: "admin" });
  return !error && !!ok;
}

async function currentUsername(): Promise<string | null> {
  const { data } = await supabase.from("admin_account").select("username").maybeSingle();
  return data?.username ?? null;
}

/** Signs in with the admin username and password. Both must match. */
export async function adminLogin(username: string, password: string): Promise<boolean> {
  const { error } = await supabase.auth.signInWithPassword({ email: ADMIN_EMAIL, password });
  if (error) return false;
  if ((await currentUsername()) !== username.trim() || !(await isAdmin())) {
    await supabase.auth.signOut();
    return false;
  }
  return true;
}

export async function adminLogout() {
  await supabase.auth.signOut();
}

/** Changes the sign-in username and password after re-checking the current password. */
export async function changeAdminCredentials(f: { current: string; username: string; password: string }): Promise<{ ok: boolean; error: string }> {
  const username = f.username.trim();
  if (!USERNAME_RULE.test(username)) return { ok: false, error: "Username: 3+ letters, numbers, dot, dash or underscore" };
  if (f.password.length < 6) return { ok: false, error: "Password must be 6+ characters" };
  const check = await supabase.auth.signInWithPassword({ email: ADMIN_EMAIL, password: f.current });
  if (check.error) return { ok: false, error: "Current password is wrong" };
  if (f.password !== f.current) {
    const pw = await supabase.auth.updateUser({ password: f.password, current_password: f.current });
    if (pw.error) return { ok: false, error: pw.error.message || "Could not save" };
  }
  const { error } = await supabase.from("admin_account").update({ username, updated_at: new Date().toISOString() }).eq("id", true);
  if (error) return { ok: false, error: "Could not save" };
  return { ok: true, error: "" };
}
