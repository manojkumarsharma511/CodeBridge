import type { MetaDescriptor } from "react-router";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import type { PageSEO } from "@/types";

export function buildPageMeta({
  title,
  description,
  path,
  type = "website",
  noIndex = false,
  keywords,
}: PageSEO): MetaDescriptor[] {
  const fullTitle = title.includes(siteConfig.companyName)
    ? title
    : `${title} | ${siteConfig.companyName}`;
  const canonical = absoluteUrl(siteConfig.siteUrl, path);
  const ogImage = absoluteUrl(siteConfig.siteUrl, siteConfig.logo.ogImageSrc);

  const descriptors: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:site_name", content: siteConfig.companyName },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: siteConfig.logo.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];

  if (keywords && keywords.length > 0) {
    descriptors.push({ name: "keywords", content: keywords.join(", ") });
  }

  if (noIndex) {
    descriptors.push({ name: "robots", content: "noindex, nofollow" });
  }

  return descriptors;
}

export function buildOrganizationJsonLd() {
  const sameAs = siteConfig.socials.filter((s) => s.configured && s.url).map((s) => s.url);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    logo: absoluteUrl(siteConfig.siteUrl, siteConfig.logo.fullSrc),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.email,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(siteConfig.siteUrl, item.path),
    })),
  };
}

export function buildServiceJsonLd(service: { title: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(siteConfig.siteUrl, `/services/${service.slug}`),
    provider: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: siteConfig.siteUrl,
    },
  };
}

export function buildArticleJsonLd(post: {
  title: string;
  excerpt: string;
  slug: string;
  author: string;
  updatedAtISO: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    url: absoluteUrl(siteConfig.siteUrl, `/blog/${post.slug}`),
    dateModified: post.updatedAtISO,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.siteUrl, siteConfig.logo.fullSrc),
      },
    },
  };
}
