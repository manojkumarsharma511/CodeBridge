import { buildPageMeta } from "@/lib/seo";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";

export function meta() {
  return buildPageMeta({
    title: "Privacy Policy — CodeBridge Solutions",
    description:
      "Review how CodeBridge Solutions collects, validates, stores, and protects contact and application information.",
    path: "/privacy-policy",
  });
}

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage />;
}
