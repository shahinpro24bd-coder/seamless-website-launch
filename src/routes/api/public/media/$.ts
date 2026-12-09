import { createFileRoute } from "@tanstack/react-router";

const safePath = (value: string | undefined) => Boolean(value && /^uploads\/[A-Za-z0-9][A-Za-z0-9._-]{0,180}$/.test(value));

export const Route = createFileRoute("/api/public/media/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat;
        if (!safePath(path)) return new Response("Not found", { status: 404 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from("site-media").download(path!);
        if (error || !data) return new Response("Not found", { status: 404 });
        if (!data.type.startsWith("image/")) return new Response("Not found", { status: 404 });
        return new Response(data, {
          headers: {
            "Content-Type": data.type,
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": "default-src 'none'; sandbox",
          },
        });
      },
    },
  },
});
