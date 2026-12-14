import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { technologies, technologyCategories } from "@/data/technologies";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function TechnologiesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof technologyCategories)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return technologies.filter((tech) => {
      const categoryMatch = selectedCategory === "All" || tech.category === selectedCategory;
      const queryMatch =
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.summary.toLowerCase().includes(q) ||
        tech.useCases.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Technologies", path: "/technologies" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Technologies" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Technology Directory"
            title="Modern, Proven Tools Selected for Long-Term Reliability."
            description="We never force one framework onto every problem. Technology choices depend on your product goals, SEO needs, team familiarity, compliance constraints, and future scale."
          />

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter technologies by category"
              className="flex flex-wrap gap-2"
            >
              {technologyCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "min-h-[40px] cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                      active
                        ? "border-[#00DDF5] bg-[#086BFF] text-white"
                        : "border-[#1C3454] bg-[#0B1930] text-[#AAB7CC] hover:border-[#294A75] hover:text-white",
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="tech-search" className="sr-only">
                Search technologies
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7F91AE]"
                aria-hidden="true"
              />
              <input
                id="tech-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search React, Spring, SQL..."
                className="w-full rounded-xl border border-[#1C3454] bg-[#0B1930] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#7F91AE] focus:border-[#00DDF5] focus:outline-none"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tech) => (
                <article key={tech.name} className="cb-card-surface flex flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-white">{tech.name}</h2>
                    <Badge variant="cyan">{tech.badgeText}</Badge>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#8CC5FF]">{tech.category}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#AAB7CC]">
                    {tech.summary}
                  </p>
                  <div className="mt-4 border-t border-[#1C3454]/80 pt-3">
                    <p className="text-xs font-semibold text-[#7F91AE] uppercase">Best Fit</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#DCE6F7]">{tech.useCases}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cb-card-surface rounded-2xl p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">
                No matching technologies found
              </p>
              <p className="mt-2 text-sm text-[#AAB7CC]">
                Try clearing the search query or switching back to All categories.
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="border-t border-[#1C3454]/80 bg-[#08152B]/60 py-14">
        <Container>
          <div className="cb-card-surface rounded-3xl p-7 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-white">
              How We Choose the Right Stack for Your Project
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#00DDF5]">
                  1. Product & SEO Needs
                </h3>
                <p className="mt-2 text-sm text-[#AAB7CC]">
                  Public websites and stores benefit from static prerendering or Next.js SSR, while
                  internal consoles thrive on rich SPAs.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#00DDF5]">
                  2. Data Integrity & Scale
                </h3>
                <p className="mt-2 text-sm text-[#AAB7CC]">
                  Financial, inventory, and ERP systems lean on strongly typed Spring Boot APIs and
                  transactional PostgreSQL schemas.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#00DDF5]">
                  3. Long-Term Maintainability
                </h3>
                <p className="mt-2 text-sm text-[#AAB7CC]">
                  We favor widely adopted technologies with strong hiring ecosystems so you are
                  never locked into obscure tools.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
