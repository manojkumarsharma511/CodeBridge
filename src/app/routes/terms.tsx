import { buildPageMeta } from "@/lib/seo";
import { TermsPage } from "@/pages/TermsPage";

export function meta() {
  return buildPageMeta({
    title: "Terms & Conditions — CodeBridge Solutions",
    description:
      "Terms and Conditions template governing website usage, intellectual property, service enquiries, and project agreements at CodeBridge Solutions.",
    path: "/terms",
  });
}

export default function TermsRoute() {
  return <TermsPage />;
}
