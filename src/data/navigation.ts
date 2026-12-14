import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Services",
    to: "/services",
    children: [
      {
        label: "Web Development",
        to: "/services/web-development",
        description: "Fast, accessible websites and modern React web applications.",
      },
      {
        label: "E-commerce Development",
        to: "/services/ecommerce-development",
        description: "Conversion-focused online stores with reliable checkout flows.",
      },
      {
        label: "Custom Software",
        to: "/services/custom-software",
        description: "Tailored internal tools and platforms built around your workflow.",
      },
      {
        label: "ERP & Business Solutions",
        to: "/services/erp-solutions",
        description: "Unified inventory, billing, operations, and reporting systems.",
      },
      {
        label: "Mobile App Development",
        to: "/services/mobile-app-development",
        description: "Cross-platform iOS and Android apps built with Flutter & Dart.",
      },
      {
        label: "UI/UX Design",
        to: "/services/ui-ux-design",
        description: "User research, wireframes, design systems, and crisp interfaces.",
      },
      {
        label: "API & System Integration",
        to: "/services/api-integration",
        description: "Secure REST APIs, payment gateways, and third-party data sync.",
      },
      {
        label: "Maintenance & Support",
        to: "/services/maintenance-support",
        description: "Ongoing monitoring, security updates, and performance tuning.",
      },
    ],
  },
  { label: "Projects", to: "/projects" },
  { label: "Technologies", to: "/technologies" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Process", to: "/process" },
  { label: "Projects", to: "/projects" },
  { label: "Technologies", to: "/technologies" },
  { label: "Careers", to: "/careers" },
  { label: "Insights & Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];
