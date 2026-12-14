import { buildPageMeta } from "@/lib/seo";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function meta() {
  return buildPageMeta({
    title: "Page Not Found (404) — CodeBridge Solutions",
    description: "The requested page could not be found on CodeBridge Solutions.",
    path: "/404",
    noIndex: true,
  });
}

export default function NotFoundRoute() {
  return <NotFoundPage />;
}
