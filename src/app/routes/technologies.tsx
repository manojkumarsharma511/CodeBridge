import { buildPageMeta } from "@/lib/seo";
import { TechnologiesPage } from "@/pages/TechnologiesPage";

export function meta() {
  return buildPageMeta({
    title: "Technology Stack — React, Next.js, Java Spring Boot, Flutter & PostgreSQL",
    description:
      "Browse the frontend, backend, mobile, database, DevOps, and design technologies CodeBridge Solutions uses to build scalable digital products.",
    path: "/technologies",
    keywords: ["React", "TypeScript", "Next.js", "Spring Boot", "Flutter", "PostgreSQL"],
  });
}

export default function TechnologiesRoute() {
  return <TechnologiesPage />;
}
