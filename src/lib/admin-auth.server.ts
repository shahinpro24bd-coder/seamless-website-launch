import { useSession } from "@tanstack/react-start/server";

export const DEFAULT_ADMIN = { username: "admin", password: "admin123" };

export function sessionConfig() {
  return {
    password: process.env["ADMIN_SESSION_SECRET"]!,
    name: "dus-admin",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { sameSite: "none" as const, secure: true, httpOnly: true, path: "/" },
  };
}

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

export async function hashPassword(pw: string, saltHex?: string): Promise<string> {
  const salt = saltHex ? new Uint8Array(saltHex.match(/../g)!.map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return `${hex(salt.buffer)}:${hex(bits)}`;
}

export async function verifyPassword(pw: string, stored: string) {
  const [salt] = stored.split(":");
  return (await hashPassword(pw, salt)) === stored;
}

/** Returns the signed-in admin username, or throws. */
export async function requireAdmin(): Promise<string> {
  const s = await useSession<{ username?: string }>(sessionConfig());
  if (!s.data.username) throw new Error("Administrator access required");
  return s.data.username;
}
