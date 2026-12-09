import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages/ServicesPage";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Free eye camps, free cataract surgery, glaucoma screening, Free Friday OPD, school sight testing and eye seminars by DUS Dhaka." },
      { property: "og:title", content: "Our Free Eye Care Services" },
      { property: "og:description", content: "Free eye treatment for poor and needy people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});
