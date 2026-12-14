import { buildPageMeta } from "@/lib/seo";
import { CareersPage } from "@/pages/CareersPage";

export function meta() {
  return buildPageMeta({
    title: "Careers & Internships — Join CodeBridge Solutions",
    description:
      "Explore software engineering opportunities, mentorship, transparent internship conditions, and apply directly to join CodeBridge Solutions.",
    path: "/careers",
    keywords: ["Software Engineering Careers", "Internships", "React Developer", "Java Developer"],
  });
}

export default function CareersRoute() {
  return <CareersPage />;
}
