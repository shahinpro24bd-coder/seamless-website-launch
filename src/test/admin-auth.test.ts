import { beforeEach, describe, expect, it, vi } from "vitest";

const state = { passwordOk: true, username: "admin", isAdmin: true, signedOut: 0 };

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      signInWithPassword: async () => ({ error: state.passwordOk ? null : { message: "bad" } }),
      signOut: async () => { state.signedOut += 1; },
      getSession: async () => ({ data: { session: { user: { id: "u1" } } } }),
    },
    rpc: async () => ({ data: state.isAdmin, error: null }),
    from: () => ({ select: () => ({ maybeSingle: async () => ({ data: { username: state.username } }) }) }),
  },
}));

import { adminLogin } from "@/lib/admin-auth";

describe("admin sign-in", () => {
  beforeEach(() => Object.assign(state, { passwordOk: true, username: "admin", isAdmin: true, signedOut: 0 }));

  it("accepts the right username and password", async () => {
    expect(await adminLogin("admin", "admin123")).toBe(true);
    expect(state.signedOut).toBe(0);
  });
  it("rejects a wrong password", async () => {
    state.passwordOk = false;
    expect(await adminLogin("admin", "nope")).toBe(false);
  });
  it("rejects a wrong username even with the right password, and signs out", async () => {
    expect(await adminLogin("someone", "admin123")).toBe(false);
    expect(state.signedOut).toBe(1);
  });
  it("rejects an account without the admin role", async () => {
    state.isAdmin = false;
    expect(await adminLogin("admin", "admin123")).toBe(false);
    expect(state.signedOut).toBe(1);
  });
});
