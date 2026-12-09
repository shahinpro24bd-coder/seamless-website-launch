import { createFileRoute, notFound } from "@tanstack/react-router";
import { services } from "@/lib/site";
import { ServiceDetailPage, ServiceNotFound } from "@/components/site/pages/ServiceDetailPage";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const s = services.find((x) => x.slug === loaderData?.slug);
    const title = s ? `${s.title} | DUS Dhaka` : "Service | DUS Dhaka";
    const desc = s?.summary ?? "Free eye care services by Dristy Unnayan Sangstha (DUS) Dhaka.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useLoaderData();
  return <ServiceDetailPage slug={slug} />;
}
