import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getAdminSession } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const s = await getAdminSession();
    if (!s.username) throw redirect({ to: "/auth" });
  },
  component: () => <Outlet />,
});
