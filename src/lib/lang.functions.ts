import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

// Reads the visitor's saved language so the first paint is already in it.
export const getLang = createServerFn({ method: "GET" }).handler(async (): Promise<"en" | "bn"> =>
  getCookie("dus_lang") === "bn" ? "bn" : "en",
);
