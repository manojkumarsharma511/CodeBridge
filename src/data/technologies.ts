import type { TechnologyItem } from "@/types";

export const technologies: TechnologyItem[] = [
  // Frontend
  {
    name: "React",
    category: "Frontend",
    badgeText: "UI Library",
    summary: "Component-driven interfaces with predictable state and responsive rendering.",
    useCases: "Interactive web applications, SaaS dashboards, and customer portals.",
    featuredOnHome: true,
    homeGroup: "Frontend",
  },
  {
    name: "Angular",
    category: "Frontend",
    badgeText: "Enterprise SPA",
    summary: "Structured TypeScript framework well-suited for large business and ERP consoles.",
    useCases: "Multi-module enterprise applications, admin suites, and internal portals.",
    featuredOnHome: true,
    homeGroup: "Frontend",
  },
  {
    name: "Next.js",
    category: "Frontend",
    badgeText: "Full-Stack React",
    summary: "Server-rendered and statically generated React applications built for SEO and speed.",
    useCases: "Marketing platforms, e-commerce storefronts, and content-driven web apps.",
    featuredOnHome: true,
    homeGroup: "Frontend",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    badgeText: "Type Safety",
    summary:
      "Static typing across frontend and Node.js services for safer refactoring and fewer runtime bugs.",
    useCases: "Every modern web application, shared API contracts, and design system libraries.",
    featuredOnHome: true,
    homeGroup: "Frontend",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    badgeText: "Design System",
    summary: "Utility-first styling architecture for consistent tokens and responsive layouts.",
    useCases: "Custom brand interfaces, rapid UI iteration, and accessible component libraries.",
  },

  // Backend
  {
    name: "Java",
    category: "Backend",
    badgeText: "Core Language",
    summary: "Strongly typed, battle-tested runtime for mission-critical business systems.",
    useCases: "Financial workflows, ERP backends, and high-reliability enterprise APIs.",
    featuredOnHome: true,
    homeGroup: "Backend",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    badgeText: "Backend Framework",
    summary:
      "Production-grade Java framework for secure REST APIs, data access, and microservices.",
    useCases: "Custom ERP backends, authentication services, and multi-tenant platforms.",
    featuredOnHome: true,
    homeGroup: "Backend",
  },
  {
    name: "Node.js",
    category: "Backend",
    badgeText: "JS Runtime",
    summary: "Event-driven backend runtime ideal for APIs, webhooks, and real-time integrations.",
    useCases: "BFF layers, third-party API bridges, and lightweight SaaS services.",
    featuredOnHome: true,
    homeGroup: "Backend",
  },

  // Mobile
  {
    name: "Flutter",
    category: "Mobile",
    badgeText: "Cross-Platform",
    summary: "Single-codebase framework delivering smooth native-compiled iOS and Android apps.",
    useCases: "Customer companion apps, delivery trackers, and mobile commerce.",
    featuredOnHome: true,
    homeGroup: "Mobile",
  },
  {
    name: "Dart",
    category: "Mobile",
    badgeText: "Mobile Language",
    summary:
      "Soundly typed language powering Flutter with fast hot-reload and ahead-of-time compilation.",
    useCases: "Cross-platform mobile UI logic, offline storage, and API clients.",
    featuredOnHome: true,
    homeGroup: "Mobile",
  },

  // Databases
  {
    name: "PostgreSQL",
    category: "Databases",
    badgeText: "Relational SQL",
    summary:
      "ACID-compliant relational database with rich indexing, JSONB, and transactional integrity.",
    useCases: "ERP records, e-commerce orders, reporting, and core application data.",
    featuredOnHome: true,
    homeGroup: "Database",
  },
  {
    name: "MySQL",
    category: "Databases",
    badgeText: "Relational SQL",
    summary:
      "Widely supported relational database engine for structured web and business workloads.",
    useCases: "Content platforms, web applications, and standard transactional systems.",
    featuredOnHome: true,
    homeGroup: "Database",
  },
  {
    name: "MongoDB",
    category: "Databases",
    badgeText: "Document Store",
    summary: "Flexible JSON-document database suited for evolving schemas and catalog data.",
    useCases: "Product catalogs, activity feeds, and semi-structured operational records.",
    featuredOnHome: true,
    homeGroup: "Database",
  },
  {
    name: "Firebase",
    category: "Databases",
    badgeText: "Realtime & Auth",
    summary:
      "Managed authentication, real-time Firestore sync, and push notification infrastructure.",
    useCases: "Mobile MVP backends, real-time status updates, and lightweight client apps.",
    featuredOnHome: true,
    homeGroup: "Database",
  },

  // Cloud and DevOps
  {
    name: "Docker",
    category: "Cloud and DevOps",
    badgeText: "Containers",
    summary:
      "Reproducible application packaging across local development, staging, and production.",
    useCases: "Consistent multi-service deployments for Spring Boot, Node.js, and databases.",
    featuredOnHome: true,
    homeGroup: "Tools",
  },
  {
    name: "GitHub",
    category: "Cloud and DevOps",
    badgeText: "CI/CD & Source",
    summary: "Pull-request reviews, automated testing pipelines, and protected release workflows.",
    useCases: "Code review governance, automated build verification, and release tracking.",
    featuredOnHome: true,
    homeGroup: "Tools",
  },
  {
    name: "Git",
    category: "Cloud and DevOps",
    badgeText: "Version Control",
    summary: "Distributed source control ensuring traceable, reversible engineering history.",
    useCases: "Branch-based feature development and collaborative code maintenance.",
    featuredOnHome: true,
    homeGroup: "Tools",
  },

  // Design and Collaboration
  {
    name: "Figma",
    category: "Design and Collaboration",
    badgeText: "UI/UX Design",
    summary: "Collaborative wireframing, interactive prototypes, and tokenized design systems.",
    useCases: "User flow validation, component specs, and developer handoff.",
    featuredOnHome: true,
    homeGroup: "Tools",
  },
];

export const technologyCategories = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Databases",
  "Cloud and DevOps",
  "Design and Collaboration",
] as const;

export const homeTechGroups: {
  label: "Frontend" | "Backend" | "Mobile" | "Database" | "Tools";
  items: TechnologyItem[];
}[] = [
  {
    label: "Frontend",
    items: technologies.filter((t) => t.featuredOnHome && t.homeGroup === "Frontend"),
  },
  {
    label: "Backend",
    items: technologies.filter((t) => t.featuredOnHome && t.homeGroup === "Backend"),
  },
  {
    label: "Mobile",
    items: technologies.filter((t) => t.featuredOnHome && t.homeGroup === "Mobile"),
  },
  {
    label: "Database",
    items: technologies.filter((t) => t.featuredOnHome && t.homeGroup === "Database"),
  },
  {
    label: "Tools",
    items: technologies.filter((t) => t.featuredOnHome && t.homeGroup === "Tools"),
  },
];
