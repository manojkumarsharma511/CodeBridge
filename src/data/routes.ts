export const SERVICE_SLUGS = [
  "web-development",
  "ecommerce-development",
  "custom-software",
  "erp-solutions",
  "mobile-app-development",
  "ui-ux-design",
  "api-integration",
  "maintenance-support",
] as const;

export const PROJECT_SLUGS = [
  "bridgecart-commerce-suite",
  "nexusflow-erp-platform",
  "pulseboard-saas-workspace",
  "swiftroute-mobile-companion",
  "veritas-client-portal",
  "metricpulse-ops-console",
] as const;

export const BLOG_SLUGS = [
  "building-maintainable-web-applications-with-react-and-typescript",
  "how-growing-businesses-decide-between-off-the-shelf-and-custom-erp",
  "designing-resilient-rest-apis-with-spring-boot-and-postgresql",
  "practical-accessibility-checklist-for-modern-product-teams",
  "cross-platform-mobile-architecture-with-flutter",
  "ecommerce-performance-and-checkout-ux-fundamentals",
] as const;

export const PRERENDER_ROUTES: string[] = [
  "/",
  "/about",
  "/services",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  "/projects",
  ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
  "/process",
  "/technologies",
  "/careers",
  "/blog",
  ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
  "/contact",
  "/privacy-policy",
  "/terms",
  "/404",
];
