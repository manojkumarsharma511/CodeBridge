import type { ProjectCategory, ProjectItem } from "@/types";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "E-commerce",
  "Web Applications",
  "Mobile Applications",
  "Custom Software",
];

export const projects: ProjectItem[] = [
  {
    slug: "bridgecart-commerce-suite",
    title: "BridgeCart Commerce Suite",
    category: "E-commerce",
    statusLabel: "Concept Project",
    featured: true,
    shortDescription:
      "A modular digital storefront concept featuring fast faceted catalog filtering, persistent cart drawer, and checkout validation architecture.",
    overview:
      "BridgeCart is a reference e-commerce architecture built by CodeBridge Solutions to demonstrate how modern retail brands can pair fast static category pages with dynamic cart, inventory reservation, and webhook-verified payment flows.",
    problemStatement:
      "Growing retail businesses often outgrow rigid theme builders, struggling with slow mobile product filtering, awkward variant selection, and disconnected warehouse stock counts.",
    solutionArchitecture:
      "The concept combines a prerendered Next.js/React storefront with TypeScript schema validation, an optimistic cart drawer, REST inventory locking endpoints in Node.js, and PostgreSQL order ledgers.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    capabilities: [
      "Multi-facet product filtering with instant URL state sync",
      "Responsive mobile-first slide-over cart and stepped checkout",
      "Role-scoped merchant catalog and order status console",
      "Webhook-ready payment verification state machine",
    ],
    deliverables: [
      "Storefront UI architecture & design system",
      "Checkout validation & order ledger schema",
      "SEO-ready product and category route templates",
    ],
    previewVariant: "commerce",
    accentColor: "#00DDF5",
  },
  {
    slug: "nexusflow-erp-platform",
    title: "NexusFlow ERP Platform",
    category: "Custom Software",
    statusLabel: "Demonstration Project",
    featured: true,
    shortDescription:
      "An internal operations and ERP demonstration system unifying multi-warehouse inventory, purchase approvals, and automated invoicing.",
    overview:
      "NexusFlow demonstrates CodeBridge's approach to modular ERP engineering for SMEs—replacing fragmented spreadsheets with clean relational workflows for purchasing, inventory movements, and billing.",
    problemStatement:
      "Mid-sized distribution and service teams frequently track stock in spreadsheets while generating invoices separately, leading to stock discrepancies and delayed monthly reconciliation.",
    solutionArchitecture:
      "Engineered around a Java Spring Boot REST backend and PostgreSQL transactional ledger, paired with a high-clarity React/TypeScript operational workspace featuring role-based approval queues.",
    technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    capabilities: [
      "Multi-warehouse SKU ledger with low-stock threshold alerts",
      "Draft-to-approved purchase order workflow with audit trail",
      "Automated invoice generation linked directly to dispatched stock",
      "Exportable CSV operational and tax summaries",
    ],
    deliverables: [
      "Relational ERP database schema & RBAC model",
      "Spring Boot modular API blueprint",
      "Responsive warehouse & finance dashboard UI",
    ],
    previewVariant: "erp",
    accentColor: "#086BFF",
  },
  {
    slug: "pulseboard-saas-workspace",
    title: "PulseBoard SaaS Workspace",
    category: "Web Applications",
    statusLabel: "Concept Project",
    featured: true,
    shortDescription:
      "A multi-tenant project and client collaboration web application concept with milestone tracking, task boards, and clean team permissions.",
    overview:
      "PulseBoard illustrates how startup SaaS products can balance dense operational data with calm, readable typography, keyboard-accessible controls, and predictable multi-tenant permissions.",
    problemStatement:
      "Many B2B web apps overwhelm new users with cluttered sidebars, inconsistent modals, and sluggish state updates when managing teams and deliverables.",
    solutionArchitecture:
      "Built as a modular React + TypeScript frontend backed by validated REST endpoints and PostgreSQL tenant isolation, emphasizing keyboard navigation, clean empty states, and responsive tablet/mobile layouts.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    capabilities: [
      "Tenant-isolated workspaces with member role permissions",
      "Filterable milestone lists and sprint progress views",
      "Accessible slide-over detail drawers and inline validation",
      "Activity feed and webhook notification hooks",
    ],
    deliverables: [
      "Multi-tenant UI component library",
      "Workspace permission & state architecture",
      "Responsive desktop, tablet, and mobile views",
    ],
    previewVariant: "saas",
    accentColor: "#00DDF5",
  },
  {
    slug: "swiftroute-mobile-companion",
    title: "SwiftRoute Field Companion",
    category: "Mobile Applications",
    statusLabel: "Concept Project",
    featured: true,
    shortDescription:
      "A cross-platform Flutter mobile app concept designed for field service and delivery teams with offline task caching and live status sync.",
    overview:
      "SwiftRoute demonstrates our Flutter and Dart mobile engineering patterns for operations teams who need reliable task checklists, proof-of-delivery capture, and resilient sync on variable mobile networks.",
    problemStatement:
      "Field teams working in low-connectivity zones often lose form progress or wait on spinning loaders when mobile apps assume uninterrupted 5G connections.",
    solutionArchitecture:
      "Designed in Flutter/Dart with local persistence queues, Firebase push notifications for dispatch updates, and REST sync endpoints that reconcile safely when connectivity resumes.",
    technologies: ["Flutter", "Dart", "Firebase", "Node.js", "PostgreSQL"],
    capabilities: [
      "Offline-resilient job queue with automatic background sync",
      "Large touch targets built for one-handed mobile use",
      "Push notification dispatch alerts via Firebase",
      "Real-time route status reflection in web dispatch console",
    ],
    deliverables: [
      "Cross-platform Flutter UI architecture",
      "Offline sync & conflict resolution pattern",
      "Push notification & backend API specification",
    ],
    previewVariant: "mobile",
    accentColor: "#086BFF",
  },
  {
    slug: "veritas-client-portal",
    title: "Veritas Advisory Web Presence",
    category: "Websites",
    statusLabel: "Demonstration Project",
    featured: false,
    shortDescription:
      "A clean, SEO-prerendered corporate website and client resource hub concept built for service firms and B2B consultancies.",
    overview:
      "Veritas showcases how B2B service businesses can combine authoritative editorial typography, fast prerendered landing pages, structured service breakdowns, and gated intake forms.",
    problemStatement:
      "Service firms often rely on generic brochure templates that fail to explain complex offerings clearly or convert organic search visitors into qualified consultations.",
    solutionArchitecture:
      "Prerendered React + TypeScript architecture with structured Schema.org metadata, accessible FAQ accordions, and Zod-validated consultation intake forms.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    capabilities: [
      "Static prerendered HTML routes with full Open Graph & JSON-LD",
      "Accessible multi-step service inquiry intake",
      "Structured insights hub with category filtering",
      "Zero-layout-shift responsive typography across viewports",
    ],
    deliverables: [
      "Brand-aligned editorial web system",
      "Prerendered SEO & sitemap pipeline",
      "Accessible form & navigation components",
    ],
    previewVariant: "portal",
    accentColor: "#00DDF5",
  },
  {
    slug: "metricpulse-ops-console",
    title: "MetricPulse Integration Console",
    category: "Custom Software",
    statusLabel: "Demonstration Project",
    featured: false,
    shortDescription:
      "A system integration and webhook monitoring console built to give engineering and ops teams visibility across connected APIs.",
    overview:
      "MetricPulse demonstrates how CodeBridge engineers observability into API and ERP integrations—surfacing sync health, retry queues, and payload audit trails without raw log hunting.",
    problemStatement:
      "When businesses integrate e-commerce, CRM, and ERP tools, silent webhook failures can leave orders unfulfilled until a customer complains.",
    solutionArchitecture:
      "Spring Boot integration workers paired with a React + TypeScript monitoring console, tracking event states, retry backoff schedules, and manual replay controls.",
    technologies: ["React", "Angular", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    capabilities: [
      "Live sync status across connected external endpoints",
      "Idempotent event log with safe payload replay",
      "Failure threshold alerts and audit export",
      "Containerized worker deployment via Docker",
    ],
    deliverables: [
      "Webhook ingestion & retry worker pattern",
      "Operations monitoring dashboard UI",
      "Containerized deployment blueprint",
    ],
    previewVariant: "analytics",
    accentColor: "#086BFF",
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
