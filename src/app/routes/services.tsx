import { buildPageMeta } from "@/lib/seo";
import { ServicesPage } from "@/pages/ServicesPage";

export function meta() {
  return buildPageMeta({
    title: "Services — Web, E-commerce, Custom Software, ERP & Mobile App Development",
    description:
      "Explore CodeBridge Solutions services across web development, e-commerce, custom software, ERP systems, Flutter mobile apps, UI/UX design, API integration, and maintenance.",
    path: "/services",
    keywords: [
      "Web Development Services",
      "E-commerce Development",
      "Custom Software Development",
      "ERP Software Development",
      "Mobile App Development",
    ],
  });
}

export default function ServicesRoute() {
  return <ServicesPage />;
}
