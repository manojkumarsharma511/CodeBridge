import { useParams } from "react-router";
import { getServiceBySlug } from "@/data/services";
import { buildPageMeta } from "@/lib/seo";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ServiceDetailPage } from "@/pages/ServiceDetailPage";
import type { Route } from "./+types/service-detail";

export function meta({ params }: Route.MetaArgs) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return buildPageMeta({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${params.slug ?? ""}`,
      noIndex: true,
    });
  }

  return buildPageMeta({
    title: `${service.title} — CodeBridge Solutions`,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.title, "CodeBridge Solutions", ...service.technologies],
  });
}

export default function ServiceDetailRoute() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  return <ServiceDetailPage service={service} />;
}
