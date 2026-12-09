import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site/pages/ProjectsPage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Activities | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Eye camps, cataract surgery, glaucoma screening, Friday OPD, school sight testing and seminars by DUS Dhaka." },
      { property: "og:title", content: "Our Activities | DUS Dhaka" },
      { property: "og:description", content: "Real work. Restored sight." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});
