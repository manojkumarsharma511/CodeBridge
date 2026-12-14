import type { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    eyebrow: "Modern Web Engineering",
    summary:
      "Fast, accessible, SEO-ready websites and interactive web applications engineered with React, Next.js, and TypeScript.",
    heroDescription:
      "Your website or web application is often the first place customers evaluate your credibility. We engineer responsive, search-friendly, and maintainable web experiences built for real-world speed and conversion.",
    iconName: "Globe",
    featuredOnHome: true,
    highlights: ["React & Next.js", "TypeScript", "SEO & Performance"],
    illustrationVariant: "web",
    problemsSolved: [
      {
        title: "Slow, template-bound websites that hurt first impressions",
        description:
          "Heavy page builders ship bloated scripts and inconsistent layouts. We write clean, semantic components with optimized assets and static prerendering.",
      },
      {
        title: "Poor mobile usability and broken responsive states",
        description:
          "Every layout is built mobile-first across 320px phones, tablets, and wide desktop screens with readable typography and touch-friendly navigation.",
      },
      {
        title: "Search engines unable to index client-only SPAs properly",
        description:
          "We implement static prerendering, structured JSON-LD metadata, canonical tags, and clean URL hierarchies from the ground up.",
      },
    ],
    keyFeatures: [
      {
        title: "Static Prerendering & Clean SEO Architecture",
        description:
          "Pre-rendered HTML routes, semantic landmarks, XML sitemaps, and per-route Open Graph tags.",
      },
      {
        title: "Component-Driven Frontend Codebases",
        description:
          "Strict TypeScript components and design tokens that stay easy to extend as your product grows.",
      },
      {
        title: "Accessible Forms & Interactive Workflows",
        description:
          "WCAG 2.2 AA keyboard navigation, validation, and responsive dashboards or customer portals.",
      },
      {
        title: "CMS & API Readiness",
        description:
          "Structured data layers ready to connect with headless CMS platforms or custom REST backends.",
      },
    ],
    businessBenefits: [
      "Stronger digital credibility with fast-loading pages and cohesive brand presentation.",
      "Higher search visibility through semantic HTML, prerendering, and Core Web Vitals optimization.",
      "Lower long-term maintenance cost thanks to modular TypeScript code.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    approachSteps: [
      {
        phase: "01",
        title: "Information Architecture & SEO Mapping",
        detail: "Define page hierarchy, conversion paths, and search-friendly route structure.",
      },
      {
        phase: "02",
        title: "Responsive Design & Component Specs",
        detail:
          "Craft cohesive typography, contrast-checked dark or light UI states, and mobile breakpoints.",
      },
      {
        phase: "03",
        title: "Type-Safe Engineering & Prerendering",
        detail:
          "Build React/Next.js views with strict TypeScript, schema validation, and build-time HTML generation.",
      },
      {
        phase: "04",
        title: "Cross-Viewport QA & Launch",
        detail:
          "Verify accessibility, metadata, forms, and performance metrics before production cutover.",
      },
    ],
    relatedProjectSlugs: ["veritas-client-portal", "pulseboard-saas-workspace"],
    faqs: [
      {
        question: "Do you build both marketing websites and complex web applications?",
        answer:
          "Yes. We build high-converting company and product websites as well as authenticated SaaS dashboards, customer portals, and internal web apps.",
      },
      {
        question: "Will our team be able to update content easily after launch?",
        answer:
          "Yes. We separate content data cleanly from UI components and can integrate a headless CMS or admin dashboard whenever your team needs self-service publishing.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce Development",
    eyebrow: "Digital Commerce Systems",
    summary:
      "Conversion-focused online storefronts with streamlined product discovery, cart flows, payment integration, and inventory sync.",
    heroDescription:
      "Modern shoppers leave slow, confusing storefronts within seconds. We build resilient e-commerce platforms tailored to your catalog structure, checkout rules, and fulfillment operations.",
    iconName: "ShoppingBag",
    featuredOnHome: true,
    highlights: ["Custom Storefronts", "Checkout UX", "Inventory Sync"],
    illustrationVariant: "ecommerce",
    problemsSolved: [
      {
        title: "Cart abandonment caused by clunky mobile checkouts",
        description:
          "We streamline product filtering, variant selection, cart drawers, and address/payment validation specifically for thumb-friendly mobile browsing.",
      },
      {
        title: "Disconnected store inventory and manual order tracking",
        description:
          "We connect storefronts cleanly to warehouse stock levels, invoicing tools, and order notification webhooks.",
      },
      {
        title: "Generic storefront themes that fail to differentiate your brand",
        description:
          "Custom storefront UI built around your product photography, technical specs, and merchandising strategy.",
      },
    ],
    keyFeatures: [
      {
        title: "Fast Product Search & Faceted Filtering",
        description:
          "Category, attribute, price, and availability filters designed for effortless catalog browsing.",
      },
      {
        title: "Secure Payment Gateway Integration",
        description:
          "Reliable integration with leading regional and international payment processors with webhook verification.",
      },
      {
        title: "Order & Inventory Management Workflows",
        description:
          "Real-time stock reservations, order status tracking, tax/shipping calculation, and automated receipts.",
      },
      {
        title: "SEO-Ready Product & Category Pages",
        description:
          "Clean URLs, structured metadata, and optimized product image loading for organic discovery.",
      },
    ],
    businessBenefits: [
      "Smoother mobile buying journeys that reduce friction at checkout.",
      "Accurate inventory visibility across online orders and fulfillment teams.",
      "Flexible architecture ready for promotions, B2B pricing tiers, or multi-currency expansion.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Spring Boot", "PostgreSQL"],
    approachSteps: [
      {
        phase: "01",
        title: "Catalog & Checkout Flow Mapping",
        detail:
          "Model product variants, pricing rules, shipping zones, and tax/payment requirements.",
      },
      {
        phase: "02",
        title: "Storefront UX & Mobile Cart Design",
        detail:
          "Prototype fast category browsing, product detail layouts, and low-friction checkout steps.",
      },
      {
        phase: "03",
        title: "Storefront, Payment & Order Backend",
        detail:
          "Implement resilient cart state, idempotent payment webhooks, and merchant admin workflows.",
      },
      {
        phase: "04",
        title: "End-to-End Transaction & Load Testing",
        detail:
          "Test sandbox payments, edge-case stock conflicts, and mobile responsiveness thoroughly.",
      },
    ],
    relatedProjectSlugs: ["bridgecart-commerce-suite", "swiftroute-mobile-companion"],
    faqs: [
      {
        question: "Can you integrate local or international payment gateways?",
        answer:
          "Yes. We integrate standard REST-based payment providers (such as Stripe or regional gateways) using server-side webhook verification so order statuses stay accurate.",
      },
      {
        question: "Can our e-commerce store connect to an existing ERP or accounting tool?",
        answer:
          "Yes. We regularly design API synchronization bridges between online storefronts and inventory, ERP, or billing systems.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software & ERP",
    eyebrow: "Tailored Software Engineering",
    summary:
      "Bespoke web applications, operational tools, and SaaS platforms engineered around your exact business rules and workflows.",
    heroDescription:
      "Off-the-shelf tools force growing teams into awkward workarounds and disconnected spreadsheets. We build custom software designed around your specific domain logic, user roles, and long-term roadmap.",
    iconName: "Code2",
    featuredOnHome: true,
    highlights: ["Spring Boot & Node.js", "PostgreSQL", "Role-Based Access"],
    illustrationVariant: "custom",
    problemsSolved: [
      {
        title: "Fragile spreadsheets running critical daily operations",
        description:
          "Replace error-prone manual sheets with validated data entry, audit trails, and role-based permissions.",
      },
      {
        title: "Per-seat SaaS costs scaling faster than your team's value",
        description:
          "Own software built specifically for your processes without paying recurring per-user fees for unused features.",
      },
      {
        title: "Legacy internal software that blocks modern integrations",
        description:
          "Incrementally modernize or replace rigid legacy tools with modular APIs and clean web interfaces.",
      },
    ],
    keyFeatures: [
      {
        title: "Domain-Specific Data Modeling",
        description:
          "Relational PostgreSQL/MySQL or MongoDB schemas engineered for transactional consistency and reporting.",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description:
          "Granular permissions for administrators, managers, operators, and external clients.",
      },
      {
        title: "Modular Backend Services",
        description:
          "Clean Java / Spring Boot or Node.js architectures built for clarity, testing, and scalability.",
      },
      {
        title: "Export, Audit & Notification Pipelines",
        description:
          "Structured CSV/PDF reporting, activity logs, and automated email or webhook alerts.",
      },
    ],
    businessBenefits: [
      "Eliminate repetitive manual reconciliation across departments.",
      "Full ownership of source code, data schemas, and deployment infrastructure.",
      "Software that adapts when your business model evolves.",
    ],
    technologies: ["React", "Angular", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    approachSteps: [
      {
        phase: "01",
        title: "Workflow & Domain Discovery",
        detail:
          "Shadow existing processes, map exceptions, and document user roles and compliance rules.",
      },
      {
        phase: "02",
        title: "Data Schema & API Architecture",
        detail:
          "Design relational models, authentication boundaries, and modular service contracts.",
      },
      {
        phase: "03",
        title: "Iterative Sprint Delivery",
        detail:
          "Deliver usable modules in staged milestones so stakeholders test real workflows early.",
      },
      {
        phase: "04",
        title: "Security Checks, Training & Handoff",
        detail:
          "Validate access controls, deploy cleanly via Docker/CI, and provide technical documentation.",
      },
    ],
    relatedProjectSlugs: ["pulseboard-saas-workspace", "metricpulse-ops-console"],
    faqs: [
      {
        question: "Do we retain full ownership of custom software built for us?",
        answer:
          "Yes. Intellectual property and repository ownership terms are clearly defined in the project agreement so you own the custom codebase built for your business.",
      },
      {
        question: "Can we start with an MVP and add modules in phases?",
        answer:
          "Absolutely. We design modular architectures specifically so you can launch high-priority workflows first and expand safely in later phases.",
      },
    ],
  },
  {
    slug: "erp-solutions",
    title: "ERP & Business Applications",
    shortTitle: "ERP Solutions",
    eyebrow: "Enterprise Operations & ERP",
    summary:
      "Unified inventory, procurement, billing, HR, and operational reporting platforms tailored for SMEs and growing enterprises.",
    heroDescription:
      "When sales, inventory, purchasing, and finance live in separate silos, leadership lacks timely visibility. We engineer modular ERP and business applications that unify core operations in one reliable system.",
    iconName: "Layers",
    featuredOnHome: false,
    highlights: ["Inventory & Billing", "Approval Workflows", "Operational Dashboards"],
    illustrationVariant: "erp",
    problemsSolved: [
      {
        title: "Inventory mismatches between warehouse, sales, and accounting",
        description:
          "Centralized stock ledgers track purchase orders, transfers, dispatches, and returns with full audit logs.",
      },
      {
        title: "Oversized enterprise ERP suites that take years to configure",
        description:
          "We build focused, modular ERP platforms covering the workflows your teams actually use—fast to adopt and simple to train.",
      },
      {
        title: "Delayed financial and operational reporting",
        description:
          "Real-time dashboards summarize receivables, stock valuation, supplier lead times, and branch performance.",
      },
    ],
    keyFeatures: [
      {
        title: "Inventory, Procurement & Supplier Modules",
        description:
          "Multi-warehouse stock tracking, reorder thresholds, purchase orders, and goods receipt notes.",
      },
      {
        title: "Invoicing, Tax & Billing Automation",
        description:
          "Configurable invoice templates, payment tracking, credit notes, and exportable accounting summaries.",
      },
      {
        title: "Multi-Branch & Multi-Role Permissions",
        description:
          "Department-level visibility and multi-step approval chains for purchases or discounts.",
      },
      {
        title: "Executive Analytics & Exportable Ledgers",
        description: "Role-scoped KPI views with clean CSV/Excel/PDF reporting exports.",
      },
    ],
    businessBenefits: [
      "Single source of truth across inventory, sales orders, and billing.",
      "Faster onboarding for non-technical staff through clear, purposeful UI.",
      "Lower total cost of ownership compared to bloated rigid ERP licensing.",
    ],
    technologies: ["Angular", "React", "Java", "Spring Boot", "PostgreSQL", "MySQL", "Docker"],
    approachSteps: [
      {
        phase: "01",
        title: "Departmental Process Audit",
        detail: "Map purchasing, stock, billing, and approval handoffs across teams.",
      },
      {
        phase: "02",
        title: "Modular ERP Blueprint",
        detail: "Prioritize core ledger modules first and design clean audit-friendly schemas.",
      },
      {
        phase: "03",
        title: "Phased Build & Data Migration Prep",
        detail:
          "Develop modules with strict validation and prepare import scripts for existing SKUs and records.",
      },
      {
        phase: "04",
        title: "Parallel Run & Team Onboarding",
        detail: "Validate balances alongside existing records before switching teams over cleanly.",
      },
    ],
    relatedProjectSlugs: ["nexusflow-erp-platform", "metricpulse-ops-console"],
    faqs: [
      {
        question:
          "Can you migrate our existing product SKUs and customer records from spreadsheets?",
        answer:
          "Yes. During Discovery and Planning we audit your existing CSV/Excel sheets and build validation-checked import scripts for clean data migration.",
      },
      {
        question: "Can we roll out Inventory first and Billing or HR later?",
        answer:
          "Yes. We structure ERP systems in bounded modules so departments can adopt capabilities in manageable stages.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile App Development",
    eyebrow: "Cross-Platform Mobile Engineering",
    summary:
      "Smooth, reliable iOS and Android applications built with Flutter and Dart from a single maintainable codebase.",
    heroDescription:
      "Put your service, store, or operational workflow directly in users' hands. Using Flutter and Dart, we craft responsive iOS and Android apps with native-grade performance and shared business logic.",
    iconName: "Smartphone",
    featuredOnHome: true,
    highlights: ["Flutter & Dart", "iOS & Android", "Offline & Push Ready"],
    illustrationVariant: "mobile",
    problemsSolved: [
      {
        title: "Doubled engineering costs maintaining separate iOS and Android teams",
        description:
          "Flutter compiles to native ARM code for both platforms from one clean Dart codebase, cutting duplication while preserving smooth 60fps UI.",
      },
      {
        title: "Mobile apps that break when connectivity drops",
        description:
          "We design resilient local caching, optimistic state handling, and clear offline error recovery for field and consumer apps.",
      },
      {
        title: "Apps disconnected from your web backend and notifications",
        description:
          "Unified REST API contracts, Firebase push notifications, and synchronized authentication across web and mobile.",
      },
    ],
    keyFeatures: [
      {
        title: "Cross-Platform iOS & Android Delivery",
        description:
          "Consistent brand experience adapted cleanly to platform navigation conventions and screen sizes.",
      },
      {
        title: "Offline Caching & Sync Readiness",
        description:
          "Local persistence patterns so field staff or shoppers can keep working on flaky networks.",
      },
      {
        title: "Push Notifications & Real-Time Updates",
        description:
          "Firebase Cloud Messaging and real-time order, booking, or task status alerts.",
      },
      {
        title: "Store Submission Readiness",
        description:
          "Structured build flavors, privacy disclosures, and checklist preparation for Apple App Store and Google Play.",
      },
    ],
    businessBenefits: [
      "Faster time-to-market across both iOS and Android from one unified engineering team.",
      "Lower ongoing maintenance overhead compared to dual native codebases.",
      "Seamless synchronization with your web dashboard or backend APIs.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Node.js", "Spring Boot", "PostgreSQL"],
    approachSteps: [
      {
        phase: "01",
        title: "Mobile Use-Case & Device Mapping",
        detail:
          "Define offline needs, permissions, notification triggers, and target device sizes.",
      },
      {
        phase: "02",
        title: "Thumb-Friendly UI & Gesture Prototyping",
        detail:
          "Design intuitive mobile navigation, accessible touch targets, and clear loading states.",
      },
      {
        phase: "03",
        title: "Flutter Build & Backend Integration",
        detail:
          "Engineer typed state management, secure token storage, and API/Firebase connections.",
      },
      {
        phase: "04",
        title: "Device Testing & Store Packaging",
        detail: "Test across screen densities and prepare release builds for store review.",
      },
    ],
    relatedProjectSlugs: ["swiftroute-mobile-companion", "bridgecart-commerce-suite"],
    faqs: [
      {
        question: "Why do you use Flutter instead of building two separate native apps?",
        answer:
          "For most startup and business applications, Flutter delivers native-compiled performance, shared business logic, and cohesive UI across iOS and Android at significantly lower cost and faster iteration speed.",
      },
      {
        question: "Can a Flutter app share the same backend as our web application?",
        answer:
          "Yes. Both your web frontend and Flutter mobile app connect to the same versioned REST APIs and database.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    eyebrow: "Product & Interface Design",
    summary:
      "Research-informed wireframes, intuitive user flows, accessible design systems, and high-craft interfaces in Figma.",
    heroDescription:
      "Great engineering cannot rescue a confusing user journey. We design clear, accessible digital products that reduce user friction, strengthen brand trust, and hand off seamlessly to developers.",
    iconName: "PenTool",
    featuredOnHome: true,
    highlights: ["Wireframing", "Figma Systems", "WCAG Accessibility"],
    illustrationVariant: "uiux",
    problemsSolved: [
      {
        title: "Complex software that requires endless user training",
        description:
          "We simplify multi-step workflows through clear hierarchy, progressive disclosure, and familiar interaction patterns.",
      },
      {
        title: "Inconsistent screens built piecemeal over time",
        description:
          "Tokenized Figma design systems establish unified typography, spacing, buttons, forms, and status states.",
      },
      {
        title: "Costly rework discovered only after coding starts",
        description:
          "Clickable wireframes and prototypes let stakeholders validate flows before engineering effort is committed.",
      },
    ],
    keyFeatures: [
      {
        title: "User Flows & Low-Fidelity Wireframes",
        description:
          "Structured mapping of navigation, edge states, empty states, and conversion steps.",
      },
      {
        title: "Tokenized Figma Design Systems",
        description:
          "Reusable components with color contrast, typography scale, and responsive layout rules documented.",
      },
      {
        title: "Accessibility-First Visual Craft",
        description:
          "Contrast-verified palettes, clear focus indicators, and readable form labels built in from day one.",
      },
      {
        title: "Developer-Ready Handoff",
        description:
          "Clean component specs, responsive breakpoints, and interactive prototypes aligned with Tailwind/React.",
      },
    ],
    businessBenefits: [
      "Higher user adoption and fewer support questions from confused customers or staff.",
      "Faster, cleaner frontend development thanks to reusable component systems.",
      "Cohesive, trustworthy visual identity across web and mobile touchpoints.",
    ],
    technologies: ["Figma", "React", "Tailwind CSS", "TypeScript"],
    approachSteps: [
      {
        phase: "01",
        title: "User & Task Analysis",
        detail: "Identify primary user goals, friction points, and key device contexts.",
      },
      {
        phase: "02",
        title: "Wireframing & Flow Validation",
        detail: "Map low-fidelity screens to confirm layout structure and information priority.",
      },
      {
        phase: "03",
        title: "Visual Design & Token System",
        detail: "Apply brand color, typography, states, and responsive grid rules in Figma.",
      },
      {
        phase: "04",
        title: "Prototype Review & Engineering Handoff",
        detail:
          "Walk through interactive flows and annotate edge states for smooth build execution.",
      },
    ],
    relatedProjectSlugs: ["pulseboard-saas-workspace", "veritas-client-portal"],
    faqs: [
      {
        question: "Can we hire CodeBridge for UI/UX design before committing to full development?",
        answer:
          "Yes. Many founders start with a Discovery and UI/UX Design phase to produce validated wireframes and Figma prototypes they can test or use to scope engineering accurately.",
      },
      {
        question:
          "Do you redesign existing web applications without rebuilding everything from scratch?",
        answer:
          "Yes. We can audit an existing product's usability and deliver a phased UI modernization plan.",
      },
    ],
  },
  {
    slug: "api-integration",
    title: "API Development & Integration",
    shortTitle: "API & System Integration",
    eyebrow: "Connected Systems & APIs",
    summary:
      "Secure REST APIs, webhook pipelines, payment gateways, and reliable data bridges connecting your software ecosystem.",
    heroDescription:
      "Disconnected tools force teams to copy data manually between storefronts, CRMs, payment processors, and accounting systems. We engineer secure, well-documented APIs and integrations that keep data synchronized automatically.",
    iconName: "Workflow",
    featuredOnHome: true,
    highlights: ["REST APIs", "Webhooks", "Third-Party Sync"],
    illustrationVariant: "api",
    problemsSolved: [
      {
        title: "Manual CSV exports and double-entry between business tools",
        description:
          "Automated API bridges and scheduled sync jobs keep customer, order, and inventory records aligned.",
      },
      {
        title: "Fragile integrations that fail silently when external APIs hiccup",
        description:
          "We implement idempotency keys, retry queues, signature verification, and structured error logging.",
      },
      {
        title: "Undocumented endpoints slowing down frontend or mobile teams",
        description:
          "Clean OpenAPI/REST contracts with predictable schemas, pagination, and clear status codes.",
      },
    ],
    keyFeatures: [
      {
        title: "Custom RESTful API Engineering",
        description:
          "Versioned, schema-validated endpoints in Spring Boot or Node.js with token/session authentication.",
      },
      {
        title: "Payment, Shipping & CRM Integrations",
        description:
          "Clean connectors for payment gateways, messaging providers, shipping carriers, and accounting tools.",
      },
      {
        title: "Resilient Webhook & Queue Processing",
        description:
          "Signature-verified webhook receivers with dead-letter handling and idempotent retries.",
      },
      {
        title: "Clear API Documentation",
        description:
          "Structured request/response examples and environment setup guides for internal or partner developers.",
      },
    ],
    businessBenefits: [
      "Eliminate manual data re-entry and human transcription errors.",
      "Reliable real-time visibility across previously isolated tools.",
      "Clean, reusable API layer ready to power web, mobile, and partner integrations.",
    ],
    technologies: ["Java", "Spring Boot", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    approachSteps: [
      {
        phase: "01",
        title: "System & Contract Mapping",
        detail: "Audit source/target APIs, rate limits, auth mechanisms, and field mappings.",
      },
      {
        phase: "02",
        title: "Idempotent Sync & Security Design",
        detail: "Define webhook verification, retry policies, and data conflict rules.",
      },
      {
        phase: "03",
        title: "Implementation & Sandbox Testing",
        detail:
          "Build endpoints and verify behavior against provider sandboxes and failure simulations.",
      },
      {
        phase: "04",
        title: "Observability & Production Cutover",
        detail: "Deploy with structured logging and clear failure alerts.",
      },
    ],
    relatedProjectSlugs: ["nexusflow-erp-platform", "bridgecart-commerce-suite"],
    faqs: [
      {
        question: "Can you connect our custom software to third-party SaaS tools?",
        answer:
          "Yes—as long as the external platform offers a documented REST, GraphQL, or webhook API, we can build a clean, monitored integration layer.",
      },
      {
        question: "How do you handle API rate limits and temporary downtime?",
        answer:
          "We design bounded retries with exponential backoff, idempotency checks to prevent duplicate records, and clear error logs for failed payloads.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    eyebrow: "Reliability & Lifecycle Care",
    summary:
      "Proactive dependency updates, security hardening, performance monitoring, bug resolution, and ongoing feature enhancements.",
    heroDescription:
      "Launching software is the beginning of its lifecycle, not the end. We help businesses keep their websites and applications secure, fast, and aligned with evolving requirements long after launch day.",
    iconName: "ShieldCheck",
    featuredOnHome: false,
    highlights: ["Security Updates", "Performance Tuning", "Ongoing Enhancements"],
    illustrationVariant: "support",
    problemsSolved: [
      {
        title: "Outdated packages and security vulnerabilities piling up unmonitored",
        description:
          "Scheduled dependency audits, security patching, and regression verification keep production builds healthy.",
      },
      {
        title: "Performance regressions creeping in as content and traffic grow",
        description:
          "Periodic Core Web Vitals, bundle size, and database query reviews keep pages snappy.",
      },
      {
        title: "No reliable engineering team available when urgent issues appear",
        description:
          "Clear support channels, structured issue triage, and predictable response expectations.",
      },
    ],
    keyFeatures: [
      {
        title: "Scheduled Dependency & Security Patching",
        description:
          "Controlled framework, library, and runtime updates tested in staging before production rollout.",
      },
      {
        title: "Performance & Accessibility Audits",
        description:
          "Ongoing checks for broken links, layout shifts, slow queries, and WCAG regressions.",
      },
      {
        title: "Backup Verification & Uptime Readiness",
        description:
          "Routine configuration reviews to ensure backups, SSL certificates, and error alerts work as expected.",
      },
      {
        title: "Incremental Feature & UI Enhancements",
        description:
          "Dedicated engineering hours each month for landing pages, workflow tweaks, or integrations.",
      },
    ],
    businessBenefits: [
      "Reduced risk of avoidable downtime or outdated software vulnerabilities.",
      "Predictable monthly engineering support without full-time hiring overhead.",
      "Continuous improvement as customer feedback arrives post-launch.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Spring Boot", "Node.js", "Docker", "GitHub"],
    approachSteps: [
      {
        phase: "01",
        title: "Codebase & Infrastructure Audit",
        detail: "Review repository health, dependencies, hosting setup, and immediate risk areas.",
      },
      {
        phase: "02",
        title: "Stabilization & Baseline Checks",
        detail:
          "Resolve high-priority bugs, set up linting/typecheck gates, and document deployment steps.",
      },
      {
        phase: "03",
        title: "Recurring Care Cadence",
        detail: "Run scheduled updates, backups checks, and uptime/performance reviews.",
      },
      {
        phase: "04",
        title: "Continuous Feature Sprints",
        detail: "Ship small improvements steadily using pull requests and staging sign-off.",
      },
    ],
    relatedProjectSlugs: ["veritas-client-portal", "metricpulse-ops-console"],
    faqs: [
      {
        question: "Can you maintain a codebase that was originally built by another developer?",
        answer:
          "Yes, provided we start with a short codebase audit to evaluate its architecture, dependencies, and deployment access before committing to a support plan.",
      },
      {
        question: "What is included in a typical maintenance engagement?",
        answer:
          "Dependency/security updates, bug triage, staging verification, uptime/performance checks, and an agreed allocation of improvement hours—tailored to your system's complexity.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
