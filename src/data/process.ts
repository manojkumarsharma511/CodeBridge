import type { ProcessStage } from "@/types";

export const homeProcessStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    shortSummary: "Requirements and business understanding.",
    description:
      "We examine your business model, user pain points, technical constraints, and desired outcomes to define a practical project scope.",
    deliverables: [
      "Project brief & scope alignment",
      "Core user roles & workflows",
      "Initial technical feasibility notes",
    ],
    clientInvolvement: "Stakeholder discovery call and sharing existing workflows or references.",
  },
  {
    number: "02",
    title: "Design",
    shortSummary: "Research, wireframes and UI/UX.",
    description:
      "We map information architecture, craft low-fidelity wireframes, and design accessible visual interfaces tailored to your brand.",
    deliverables: [
      "User flow diagrams",
      "Interactive Figma wireframes",
      "Component library & UI specification",
    ],
    clientInvolvement:
      "Reviewing screen flows, providing content feedback, and approving visual direction.",
  },
  {
    number: "03",
    title: "Develop",
    shortSummary: "Frontend, backend and integrations.",
    description:
      "Engineers build modular frontend interfaces, type-safe APIs, relational data schemas, and third-party integrations in structured sprints.",
    deliverables: [
      "Version-controlled codebase",
      "API & database implementation",
      "Staging preview milestones",
    ],
    clientInvolvement: "Bi-weekly milestone walkthroughs and early staging verification.",
  },
  {
    number: "04",
    title: "Test",
    shortSummary: "Quality assurance and performance.",
    description:
      "Every release undergoes cross-viewport responsiveness checks, form and API validation testing, accessibility audits, and performance tuning.",
    deliverables: [
      "Functional & edge-case QA",
      "Responsive & accessibility verification",
      "Performance & SEO checklist",
    ],
    clientInvolvement: "User acceptance review on staging before production cutover.",
  },
  {
    number: "05",
    title: "Deliver",
    shortSummary: "Deployment, launch and support.",
    description:
      "We handle clean production deployment, environment configuration, documentation handoff, and optional ongoing maintenance.",
    deliverables: [
      "Production deployment & verification",
      "Operational documentation & handoff",
      "Post-launch monitoring & support plan",
    ],
    clientInvolvement: "Final launch sign-off and choosing an ongoing support cadence if needed.",
  },
];

export const detailedProcessPhases: ProcessStage[] = [
  {
    number: "01",
    title: "Discovery",
    shortSummary: "Clarifying goals, users, and operational context.",
    description:
      "Before proposing a stack or layout, we unpack the business problem you are solving, who uses the software, and what measurable friction needs to be removed.",
    deliverables: [
      "Problem framing summary",
      "Target audience & persona notes",
      "Risk & dependency identification",
    ],
    clientInvolvement: "1–2 focused workshop sessions with decision-makers.",
  },
  {
    number: "02",
    title: "Requirement Gathering",
    shortSummary: "Turning broad ideas into testable specifications.",
    description:
      "We document functional features, user permissions, third-party integrations, data entities, and non-functional targets like mobile support and SEO.",
    deliverables: [
      "Prioritized feature backlog",
      "Data & integration inventory",
      "MVP vs. phase-two boundaries",
    ],
    clientInvolvement: "Confirming feature priorities and sharing sample data or rules.",
  },
  {
    number: "03",
    title: "Planning",
    shortSummary: "Selecting architecture, milestones, and stack.",
    description:
      "We finalize technology choices based on your budget, maintainability needs, and team skills—then break delivery into predictable milestone checkpoints.",
    deliverables: [
      "System architecture overview",
      "Milestone schedule & deliverables",
      "Environment & repository plan",
    ],
    clientInvolvement: "Approving milestone roadmap and communication cadence.",
  },
  {
    number: "04",
    title: "Wireframing",
    shortSummary: "Structuring layout hierarchy and user journeys.",
    description:
      "Low-fidelity wireframes validate navigation, form flows, dashboard density, and mobile stacking before visual polish begins.",
    deliverables: [
      "Page hierarchy & sitemap",
      "Key screen wireframes",
      "Navigation & state flow checks",
    ],
    clientInvolvement: "Reviewing layout flow without visual distractions.",
  },
  {
    number: "05",
    title: "UI/UX Design",
    shortSummary: "Crafting accessible, brand-aligned interfaces.",
    description:
      "We translate approved wireframes into cohesive typography, color contrast, reusable components, and responsive states across desktop, tablet, and mobile.",
    deliverables: [
      "High-fidelity Figma screens",
      "Reusable UI component specs",
      "Interactive click-through prototype",
    ],
    clientInvolvement: "Reviewing visual polish, copy alignment, and brand tone.",
  },
  {
    number: "06",
    title: "Development",
    shortSummary: "Iterative frontend, backend, and API engineering.",
    description:
      "Our engineers implement clean, version-controlled code with strict TypeScript types, validated APIs, database migrations, and staging previews.",
    deliverables: [
      "Frontend & backend modules",
      "Database schema & migrations",
      "Integrated third-party services",
    ],
    clientInvolvement: "Testing staging builds at regular sprint checkpoints.",
  },
  {
    number: "07",
    title: "Testing",
    shortSummary: "Verifying reliability, accessibility, and speed.",
    description:
      "We test across viewport widths (320px to 1920px), verify keyboard and screen-reader accessibility, validate edge cases, and audit bundle performance.",
    deliverables: [
      "Unit & end-to-end test checks",
      "WCAG 2.2 AA accessibility pass",
      "Browser & device responsiveness QA",
    ],
    clientInvolvement: "Completing User Acceptance Testing (UAT) on staging.",
  },
  {
    number: "08",
    title: "Deployment",
    shortSummary: "Controlled release to production infrastructure.",
    description:
      "We configure DNS/SSL, environment variables, static prerendering or container orchestration, error boundaries, and post-deploy smoke checks.",
    deliverables: [
      "Production release checklist",
      "SEO sitemap & metadata check",
      "Repository & deployment handoff",
    ],
    clientInvolvement: "Approving go-live window and domain verification.",
  },
  {
    number: "09",
    title: "Maintenance",
    shortSummary: "Sustaining stability and evolving with your business.",
    description:
      "Software needs care after launch. We offer structured retainers or on-demand support for security patches, dependency updates, and new feature sprints.",
    deliverables: [
      "Scheduled dependency & security updates",
      "Performance & uptime reviews",
      "Roadmap enhancement iterations",
    ],
    clientInvolvement: "Monthly or quarterly roadmap syncs as priorities evolve.",
  },
];
