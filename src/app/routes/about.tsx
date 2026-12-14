import { buildPageMeta } from "@/lib/seo";
import { AboutPage } from "@/pages/AboutPage";

export function meta() {
  return buildPageMeta({
    title: "About CodeBridge Solutions — Software Engineering & Digital Product Studio",
    description:
      "Learn about CodeBridge Solutions, our mission, vision, core engineering values, and how we partner with startups, SMEs, and growing enterprises.",
    path: "/about",
    keywords: [
      "CodeBridge Solutions",
      "Software Development Company",
      "Business Software Solutions",
    ],
  });
}

export default function AboutRoute() {
  return <AboutPage />;
}
