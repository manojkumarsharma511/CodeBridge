import type { BlogPost } from "@/types";

export const blogCategories = [
  "All",
  "Web Development",
  "Software Engineering",
  "Mobile Development",
  "Business Technology",
  "UI/UX",
  "Tutorials",
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "building-maintainable-web-applications-with-react-and-typescript",
    title: "Building Maintainable Web Applications with React and TypeScript",
    category: "Web Development",
    excerpt:
      "Practical architectural habits—from strict data modeling and boundary validation to separating content from UI—that keep React codebases healthy as teams grow.",
    readingTime: "6 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Technical Guide",
    updatedAtISO: "2026-12-14",
    tags: ["React", "TypeScript", "Architecture", "Frontend"],
    relatedSlugs: [
      "practical-accessibility-checklist-for-modern-product-teams",
      "ecommerce-performance-and-checkout-ux-fundamentals",
    ],
    sections: [
      {
        heading: "Why Maintainability Matters Early",
        paragraphs: [
          "Most startups prioritize shipping fast—and rightly so. Yet the difference between a prototype that slows down after three months and a product that continues shipping smoothly often comes down to a few disciplined structural choices made in week one.",
          "TypeScript alone does not guarantee maintainability. Casting responses with `any`, scattering business rules inside UI event handlers, or coupling page components directly to raw API shapes quickly turns simple UI updates into risky refactors.",
        ],
      },
      {
        heading: "Separate Domain Data, Validation, and Presentation",
        paragraphs: [
          "At CodeBridge Solutions, we organize frontend applications into clear layers: typed domain models, runtime validation schemas at network and form boundaries, reusable UI primitives, and route-level page containers.",
        ],
        bullets: [
          "Validate external API responses and user form inputs at the boundary using Zod schemas.",
          "Keep copy, configuration, and catalog structures separate from layout components.",
          "Extract shared hooks for repetitive state flows like filtering, pagination, and async submission.",
        ],
        codeSnippet: {
          language: "ts",
          code: `import { z } from "zod";

export const projectEnquirySchema = z.object({
  fullName: z.string().trim().min(2),
  workEmail: z.string().trim().email(),
  serviceRequired: z.string().min(1),
});

export type ProjectEnquiry = z.infer<typeof projectEnquirySchema>;`,
        },
      },
      {
        heading: "Design for Static Prerendering and Accessibility Together",
        paragraphs: [
          "When public routes are statically prerendered, search engines and assistive technologies immediately receive semantic landmarks, headings, and metadata without waiting for client-side hydration.",
          "Combine semantic `<main>`, `<nav>`, and `<button>` elements with strict TypeScript props so accessibility and type safety reinforce each other across the whole codebase.",
        ],
      },
    ],
  },
  {
    slug: "how-growing-businesses-decide-between-off-the-shelf-and-custom-erp",
    title: "How Growing Businesses Decide Between Off-the-Shelf and Custom ERP",
    category: "Business Technology",
    excerpt:
      "A grounded framework for SMEs evaluating whether to configure an existing SaaS tool, bridge systems via APIs, or invest in modular custom ERP software.",
    readingTime: "7 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Architecture Brief",
    updatedAtISO: "2026-12-14",
    tags: ["ERP", "Business Software", "Operations", "Strategy"],
    relatedSlugs: [
      "designing-resilient-rest-apis-with-spring-boot-and-postgresql",
      "building-maintainable-web-applications-with-react-and-typescript",
    ],
    sections: [
      {
        heading: "Start With Operational Friction, Not Software Labels",
        paragraphs: [
          "When inventory counts disagree across spreadsheets, invoicing takes days, or approvals stall in chat threads, teams naturally start searching for an ERP. The first mistake is jumping straight to a vendor demo before mapping your actual operational bottlenecks.",
          "If 90% of your workflow matches standard accounting and basic stock rules, configuring an established off-the-shelf tool is usually faster and cheaper. Custom software becomes compelling when your competitive advantage—or daily bottleneck—lives in workflows standard suites handle poorly.",
        ],
      },
      {
        heading: "Signals That Point Toward Custom or Hybrid ERP Modules",
        paragraphs: ["Look closely at where your staff spend manual hours every week:"],
        bullets: [
          "Complex pricing tiers, custom manufacturing bills of materials, or multi-branch approval chains.",
          "High per-seat SaaS licensing costs for warehouse or field staff who only need two focused screens.",
          "Heavy manual re-entry between an online storefront, warehouse stock, and billing records.",
        ],
      },
      {
        heading: "The Phased Modular Approach",
        paragraphs: [
          "Custom ERP does not have to mean a risky all-or-nothing multi-year rewrite. Many SMEs succeed by keeping standard accounting tools intact while building a focused custom inventory, order, or portal layer connected cleanly via REST APIs.",
        ],
      },
    ],
  },
  {
    slug: "designing-resilient-rest-apis-with-spring-boot-and-postgresql",
    title: "Designing Resilient REST APIs with Spring Boot and PostgreSQL",
    category: "Software Engineering",
    excerpt:
      "Core practices for building predictable, transactional backend APIs—covering validation, idempotency, pagination, and relational integrity.",
    readingTime: "8 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Engineering Tutorial",
    updatedAtISO: "2026-12-14",
    tags: ["Java", "Spring Boot", "PostgreSQL", "REST API"],
    relatedSlugs: [
      "how-growing-businesses-decide-between-off-the-shelf-and-custom-erp",
      "cross-platform-mobile-architecture-with-flutter",
    ],
    sections: [
      {
        heading: "Predictable Contracts Make Every Client Faster",
        paragraphs: [
          "Whether an API serves a React web dashboard, a Flutter mobile app, or a third-party webhook consumer, consistency matters most. Predictable resource naming, explicit DTO validation, and uniform error payloads save hours of debugging across teams.",
        ],
      },
      {
        heading: "Protect Data Integrity in PostgreSQL",
        paragraphs: [
          "Never rely solely on frontend checks to protect inventory balances, invoices, or user permissions. Enforce NOT NULL constraints, foreign keys, unique indexes, and explicit transaction boundaries inside PostgreSQL and Spring Boot.",
        ],
        bullets: [
          "Use database migrations (Flyway or Liquibase) so schema evolution stays repeatable across environments.",
          "Protect write endpoints like order creation or payment webhooks with idempotency keys.",
          "Paginate every collection endpoint cleanly and index columns used in filters and sorting.",
        ],
      },
      {
        heading: "Structured Error Responses",
        paragraphs: [
          "Return standard HTTP status codes paired with machine-readable error codes and field-level validation messages so web and mobile clients can render clear feedback without brittle string matching.",
        ],
      },
    ],
  },
  {
    slug: "practical-accessibility-checklist-for-modern-product-teams",
    title: "A Practical Accessibility Checklist for Modern Product Teams",
    category: "UI/UX",
    excerpt:
      "How semantic HTML, keyboard focus management, contrast discipline, and reduced-motion support elevate both usability and engineering quality.",
    readingTime: "5 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Design & QA Guide",
    updatedAtISO: "2026-12-14",
    tags: ["Accessibility", "WCAG 2.2", "UI/UX", "QA"],
    relatedSlugs: [
      "building-maintainable-web-applications-with-react-and-typescript",
      "ecommerce-performance-and-checkout-ux-fundamentals",
    ],
    sections: [
      {
        heading: "Accessibility Is Everyday Product Quality",
        paragraphs: [
          "Accessible interfaces are not a niche checklist tacked on right before launch—they directly improve keyboard speed for power users, mobile legibility in bright sunlight, and clarity for screen-reader visitors.",
        ],
      },
      {
        heading: "Five High-Impact Checks for Every Release",
        paragraphs: ["Before shipping any new page or component, verify these fundamentals:"],
        bullets: [
          "Use native `<button>` and `<a href>` elements instead of clickable `<div>` containers.",
          "Ensure every interactive control shows a clear `:focus-visible` ring and can be operated via Tab, Enter, Space, and Escape.",
          "Pair every form input with a visible `<label>` and associate inline error text with `aria-describedby`.",
          "Verify text and control contrast meets WCAG 2.2 AA ratios—especially on dark interfaces.",
          "Respect `prefers-reduced-motion` so users sensitive to motion get instant, calm transitions.",
        ],
      },
    ],
  },
  {
    slug: "cross-platform-mobile-architecture-with-flutter",
    title: "Cross-Platform Mobile Architecture with Flutter and Dart",
    category: "Mobile Development",
    excerpt:
      "Structuring Flutter applications for clean state management, offline resilience, and shared backend integration across iOS and Android.",
    readingTime: "6 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Mobile Engineering Guide",
    updatedAtISO: "2026-12-14",
    tags: ["Flutter", "Dart", "Mobile", "Offline Sync"],
    relatedSlugs: [
      "designing-resilient-rest-apis-with-spring-boot-and-postgresql",
      "ecommerce-performance-and-checkout-ux-fundamentals",
    ],
    sections: [
      {
        heading: "Why Structure Matters in Cross-Platform Apps",
        paragraphs: [
          "Flutter makes it fast to compose attractive UI widgets, which can tempt teams into mixing HTTP calls, caching logic, and widget layout inside the same file. Over time, that makes testing and feature iteration painful.",
        ],
      },
      {
        heading: "Feature-First Layers and Offline Readiness",
        paragraphs: [
          "Organizing Flutter apps by feature—separating UI widgets, state controllers, repository interfaces, and local storage adapters—keeps business logic testable without launching an emulator for every rule.",
        ],
        bullets: [
          "Handle loading, empty, offline, and retry states explicitly on every screen.",
          "Store authentication tokens in platform-secure storage rather than plain preferences.",
          "Design comfortable 44px+ touch targets and test across compact and large phones.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-performance-and-checkout-ux-fundamentals",
    title: "E-commerce Performance and Checkout UX Fundamentals",
    category: "Tutorials",
    excerpt:
      "Actionable engineering and UX improvements that make online stores feel faster on mobile networks and easier to complete at checkout.",
    readingTime: "6 min read",
    author: "CodeBridge Solutions Editorial Team",
    editorialStatus: "Commerce Playbook",
    updatedAtISO: "2026-12-14",
    tags: ["E-commerce", "Performance", "Checkout UX", "Web"],
    relatedSlugs: [
      "building-maintainable-web-applications-with-react-and-typescript",
      "practical-accessibility-checklist-for-modern-product-teams",
    ],
    sections: [
      {
        heading: "Speed Shapes Trust Before the First Click",
        paragraphs: [
          "Shoppers browsing on mobile cellular connections feel every unoptimized hero image and blocking script. Fast Largest Contentful Paint (LCP) and zero layout shift signal reliability before a visitor even inspects your catalog.",
        ],
      },
      {
        heading: "Keep Checkout Predictable and Forgiving",
        paragraphs: [
          "Once a customer decides to buy, every unnecessary field or ambiguous error hurts completion:",
        ],
        bullets: [
          "Show clear shipping, tax, and total summaries early instead of surprising users on the final screen.",
          "Use proper HTML `autocomplete` attributes and mobile numeric keyboards for phone and postal fields.",
          "Preserve cart contents safely across refreshes and validate inline without clearing user input.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string | undefined): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
