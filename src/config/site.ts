const env = import.meta.env ?? {};

function readEnv(key: string, fallback = ""): string {
  const value = (env as Record<string, string | undefined>)[key];
  return typeof value === "string" ? value.trim() : fallback;
}

export interface SocialLinkConfig {
  id: "linkedin" | "github" | "instagram";
  label: string;
  url: string;
  configured: boolean;
  placeholderNote: string;
}

export const siteConfig = {
  companyName: "CodeBridge Solutions",
  shortName: "CodeBridge",
  tagline: "Bridge Ideas • Build Tomorrow.",
  primaryPositioning: "We Build Software That Moves Businesses Forward.",
  description:
    "CodeBridge Solutions is a software development company focused on building modern websites, web applications, mobile applications, custom business software, e-commerce platforms, ERP solutions, and digital experiences.",
  siteUrl: readEnv("VITE_SITE_URL", "https://codebridgesolutions.example.com"),
  logo: {
    fullSrc: "/brand/logo.png",
    markSrc: "/brand/logo-mark.png",
    svgSrc: "/brand/logo.svg",
    ogImageSrc: "/og/codebridge-og.png",
    alt: "CodeBridge Solutions — Bridge Ideas • Build Tomorrow",
  },
  contact: {
    email: readEnv("VITE_CONTACT_EMAIL", "codebridgesolutions05@gmail.com"),
    emailConfigured: true,
    phone: readEnv("VITE_CONTACT_PHONE", "+91 6350542691"),
    whatsappNumber: readEnv("VITE_WHATSAPP_NUMBER", "916350542691"),
    location: readEnv("VITE_COMPANY_LOCATION", "Remote-First • Configurable Office Location"),
    responseExpectation: "Typically responds within 1–2 business days.",
    availabilityNote:
      "Available for startup MVPs, custom software, and long-term engineering partnerships.",
  },
  integrations: {
    contactEndpoint: readEnv("VITE_CONTACT_ENDPOINT", ""),
    careerEndpoint: readEnv("VITE_CAREER_ENDPOINT", ""),
  },
  legal: {
    jurisdictionPlaceholder: "[Applicable Jurisdiction / Governing Law — Configure Before Launch]",
    registrationPlaceholder: "[Company Registration Number — Configure Before Launch]",
    lastReviewedLabel: "Template prepared for legal review prior to publication",
    copyrightYear: new Date().getFullYear(),
  },
  teamConfig: {
    note: "Team member profiles are configurable in src/config/site.ts once confirmed by leadership.",
    members: [
      {
        role: "Founder & Principal Software Architect",
        name: "[Configurable Leadership Profile]",
        focus: "System architecture, product strategy, and technical delivery oversight.",
        isPlaceholder: true,
      },
      {
        role: "Full-Stack Engineering Lead",
        name: "[Configurable Engineering Profile]",
        focus: "React, TypeScript, Spring Boot, Node.js, and cloud deployments.",
        isPlaceholder: true,
      },
      {
        role: "Product Design & UI/UX Lead",
        name: "[Configurable Design Profile]",
        focus: "Design systems, accessibility, wireframing, and user experience.",
        isPlaceholder: true,
      },
    ],
  },
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: readEnv("VITE_LINKEDIN_URL", ""),
      configured: Boolean(readEnv("VITE_LINKEDIN_URL")),
      placeholderNote: "Configure VITE_LINKEDIN_URL in .env to enable link",
    },
    {
      id: "github",
      label: "GitHub",
      url: readEnv("VITE_GITHUB_URL", ""),
      configured: Boolean(readEnv("VITE_GITHUB_URL")),
      placeholderNote: "Configure VITE_GITHUB_URL in .env to enable link",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: readEnv("VITE_INSTAGRAM_URL", ""),
      configured: Boolean(readEnv("VITE_INSTAGRAM_URL")),
      placeholderNote: "Optional — configure VITE_INSTAGRAM_URL in .env",
    },
  ] satisfies SocialLinkConfig[],
} as const;

export function getWhatsAppUrl(number: string, presetMessage?: string): string | null {
  const digits = number.replace(/[^\d]/g, "");
  if (!digits) return null;
  const query = presetMessage ? `?text=${encodeURIComponent(presetMessage)}` : "";
  return `https://wa.me/${digits}${query}`;
}
