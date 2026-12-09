import { createFileRoute } from "@tanstack/react-router";
import { JourneyPage } from "@/components/site/pages/JourneyPage";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Our Journey | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Free Friday OPD records 2014–2018, our hospital partnership timeline and photos from AGM 2020." },
      { property: "og:title", content: "Our Journey | DUS Dhaka" },
      { property: "og:description", content: "OPD records, hospital partners and AGM 2020." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JourneyPage,
});
