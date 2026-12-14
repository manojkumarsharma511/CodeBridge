import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const buildClientDir = path.join(rootDir, "build", "client");
const publicDir = path.join(rootDir, "public");

const siteUrl = (process.env.VITE_SITE_URL || "https://codebridgesolutions.example.com").replace(
  /\/+$/,
  "",
);

const routesSource = fs.readFileSync(path.join(rootDir, "src", "data", "routes.ts"), "utf8");

function extractArray(name) {
  const match = routesSource.match(new RegExp(`export const ${name} = \\[(.*?)\\] as const;`, "s"));
  if (!match) return [];
  return Array.from(match[1].matchAll(/"([^"]+)"/g)).map((m) => m[1]);
}

const serviceSlugs = extractArray("SERVICE_SLUGS");
const projectSlugs = extractArray("PROJECT_SLUGS");
const blogSlugs = extractArray("BLOG_SLUGS");

const indexablePaths = [
  "/",
  "/about",
  "/services",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/projects",
  ...projectSlugs.map((slug) => `/projects/${slug}`),
  "/process",
  "/technologies",
  "/careers",
  "/blog",
  ...blogSlugs.map((slug) => `/blog/${slug}`),
  "/contact",
  "/privacy-policy",
  "/terms",
];

const lastMod = new Date().toISOString().slice(0, 10);

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePaths
  .map((routePath) => {
    const priority =
      routePath === "/"
        ? "1.0"
        : routePath === "/services" || routePath === "/projects" || routePath === "/contact"
          ? "0.9"
          : routePath.startsWith("/services/") || routePath.startsWith("/projects/")
            ? "0.8"
            : "0.7";
    const changefreq = routePath.startsWith("/blog") ? "monthly" : "weekly";
    return `  <url>
    <loc>${siteUrl}${routePath}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");

if (fs.existsSync(buildClientDir)) {
  fs.writeFileSync(path.join(buildClientDir, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(buildClientDir, "robots.txt"), robotsTxt, "utf8");

  const prerendered404 = path.join(buildClientDir, "404", "index.html");
  if (fs.existsSync(prerendered404)) {
    fs.copyFileSync(prerendered404, path.join(buildClientDir, "404.html"));
  }
}

console.log(`Generated sitemap.xml (${indexablePaths.length} URLs) and robots.txt for ${siteUrl}`);
