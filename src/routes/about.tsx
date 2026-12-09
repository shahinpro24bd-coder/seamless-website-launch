import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Learn about Dristy Unnayan Sangstha (DUS), a non-profit in Dhaka founded in 2010 and registered in 2011, giving free eye treatment to poor people." },
      { property: "og:title", content: "About Dristy Unnayan Sangstha (DUS)" },
      { property: "og:description", content: "Unite For Sight — free eye care for the poor in Bangladesh." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
