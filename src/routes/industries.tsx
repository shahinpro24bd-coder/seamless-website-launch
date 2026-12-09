import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/site/pages/IndustriesPage";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Who We Serve | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "DUS serves poor patients, elderly people, school children, villagers and medical students across Bangladesh." },
      { property: "og:title", content: "Who We Serve | DUS Dhaka" },
      { property: "og:description", content: "Free eye care for people who need it most." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndustriesPage,
});
