import { buildPageMeta } from "@/lib/seo";
import { HomePage } from "@/pages/HomePage";

export function meta() {
  return buildPageMeta({
    title: "CodeBridge Solutions — Software Development Company | Bridge Ideas • Build Tomorrow",
    description:
      "CodeBridge Solutions builds modern websites, web applications, mobile apps, e-commerce platforms, custom software, and ERP solutions that move businesses forward.",
    path: "/",
    keywords: [
      "CodeBridge Solutions",
      "Software Development Company",
      "Web Development Services",
      "Custom Software Development",
      "E-commerce Development",
      "Mobile App Development",
      "ERP Software Development",
    ],
  });
}

export default function HomeRoute() {
  return <HomePage />;
}
