import { buildPageMeta } from "@/lib/seo";
import { BlogPage } from "@/pages/BlogPage";

export function meta() {
  return buildPageMeta({
    title: "Blog & Engineering Insights — CodeBridge Solutions",
    description:
      "Technical guides on React, TypeScript, custom ERP evaluation, REST APIs with Spring Boot, mobile architecture with Flutter, and accessibility.",
    path: "/blog",
    keywords: [
      "Web Development Blog",
      "Software Engineering Guides",
      "UI/UX",
      "Business Technology",
    ],
  });
}

export default function BlogRoute() {
  return <BlogPage />;
}
