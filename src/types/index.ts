export interface NavItem {
  label: string;
  to: string;
  description?: string;
  children?: NavItem[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  heroDescription: string;
  iconName:
    | "Globe"
    | "ShoppingBag"
    | "Code2"
    | "Layers"
    | "Smartphone"
    | "PenTool"
    | "Workflow"
    | "ShieldCheck";
  featuredOnHome: boolean;
  highlights: string[];
  problemsSolved: {
    title: string;
    description: string;
  }[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  businessBenefits: string[];
  technologies: string[];
  approachSteps: {
    phase: string;
    title: string;
    detail: string;
  }[];
  relatedProjectSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  illustrationVariant:
    "web" | "ecommerce" | "custom" | "erp" | "mobile" | "uiux" | "api" | "support";
}

export type ProjectCategory =
  "Websites" | "E-commerce" | "Web Applications" | "Mobile Applications" | "Custom Software";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  statusLabel: "Concept Project" | "Demonstration Project";
  featured: boolean;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solutionArchitecture: string;
  technologies: string[];
  capabilities: string[];
  deliverables: string[];
  previewVariant: "commerce" | "erp" | "saas" | "mobile" | "portal" | "analytics";
  accentColor: string;
}

export interface TechnologyItem {
  name: string;
  category:
    | "Frontend"
    | "Backend"
    | "Mobile"
    | "Databases"
    | "Cloud and DevOps"
    | "Design and Collaboration";
  summary: string;
  useCases: string;
  badgeText: string;
  featuredOnHome?: boolean;
  homeGroup?: "Frontend" | "Backend" | "Mobile" | "Database" | "Tools";
}

export interface ProcessStage {
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  deliverables: string[];
  clientInvolvement: string;
}

export interface JobListing {
  id: string;
  title: string;
  type: "Full-Time" | "Part-Time / Contract" | "Internship";
  location: string;
  department: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isConfigured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  category:
    | "Web Development"
    | "Software Engineering"
    | "Mobile Development"
    | "Business Technology"
    | "UI/UX"
    | "Tutorials";
  excerpt: string;
  readingTime: string;
  author: string;
  editorialStatus: string;
  updatedAtISO: string;
  tags: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    codeSnippet?: {
      language: string;
      code: string;
    };
  }[];
  relatedSlugs: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  keywords?: string[];
}
