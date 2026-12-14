import { buildPageMeta } from "@/lib/seo";
import { ContactPage } from "@/pages/ContactPage";

export function meta() {
  return buildPageMeta({
    title: "Contact Us — Start Your Software Project | CodeBridge Solutions",
    description:
      "Tell us about your website, web application, mobile app, e-commerce store, or custom ERP requirements and start a conversation with CodeBridge Solutions.",
    path: "/contact",
    keywords: ["Contact CodeBridge Solutions", "Start Software Project", "Software Consultation"],
  });
}

export default function ContactRoute() {
  return <ContactPage />;
}
