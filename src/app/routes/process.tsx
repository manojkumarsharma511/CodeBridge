import { buildPageMeta } from "@/lib/seo";
import { ProcessPage } from "@/pages/ProcessPage";

export function meta() {
  return buildPageMeta({
    title: "Development Process — Discovery to Launch & Maintenance",
    description:
      "See how CodeBridge Solutions takes software from discovery, requirement gathering, and UI/UX wireframing through development, QA testing, deployment, and maintenance.",
    path: "/process",
    keywords: ["Software Development Process", "Agile Delivery", "UI/UX Wireframing", "QA Testing"],
  });
}

export default function ProcessRoute() {
  return <ProcessPage />;
}
