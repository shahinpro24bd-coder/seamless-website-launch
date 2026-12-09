import { createFileRoute } from "@tanstack/react-router";
import { AmcPage } from "@/components/site/pages/AmcPage";

export const Route = createFileRoute("/amc")({
  head: () => ({
    meta: [
      { title: "Free Cataract Surgery & Partner Hospitals | DUS Dhaka" },
      { name: "description", content: "Free cataract surgery with lens, funded by Dutch-Bangla Bank PLC, at DUS Eye Hospital, Lions Eye Hospital and Dr. Sahid Eye Hospital." },
      { property: "og:title", content: "Free Cataract Surgery | DUS Dhaka" },
      { property: "og:description", content: "Free cataract operation with lens for poor patients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AmcPage,
});
