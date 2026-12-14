import { buildPageMeta } from "@/lib/seo";
import { ProjectsPage } from "@/pages/ProjectsPage";

export function meta() {
  return buildPageMeta({
    title: "Projects & Concept Showcases — CodeBridge Solutions",
    description:
      "Explore CodeBridge Solutions concept and demonstration builds across websites, e-commerce storefronts, SaaS web applications, mobile apps, and custom ERP platforms.",
    path: "/projects",
    keywords: ["Software Portfolio", "Concept Projects", "Web Applications", "ERP Demo"],
  });
}

export default function ProjectsRoute() {
  return <ProjectsPage />;
}
