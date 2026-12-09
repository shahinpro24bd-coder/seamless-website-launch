import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Contact Dristy Unnayan Sangstha (DUS), 4 Circular Road, Bhuter Goli, Kalabagan, Dhaka. Mobile 01611-150748." },
      { property: "og:title", content: "Contact DUS Dhaka" },
      { property: "og:description", content: "Free eye care — we are here to help." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
