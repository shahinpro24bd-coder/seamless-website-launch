import { createFileRoute } from "@tanstack/react-router";
import { HomeContent } from "@/components/site/HomeContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dristy Unnayan Sangstha (DUS) Dhaka | Free Eye Treatment For The Poor" },
      { name: "description", content: "Free eye camps, free cataract surgery with lens, glaucoma screening, Free Friday OPD and school sight testing in Dhaka, Bangladesh." },
      { property: "og:title", content: "Dristy Unnayan Sangstha (DUS) Dhaka | Free Eye Treatment For The Poor" },
      { property: "og:description", content: "Unite For Sight — free eye care for poor and needy people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomeContent,
});

