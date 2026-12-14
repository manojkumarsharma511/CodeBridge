import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { blogCategories, blogPosts } from "@/data/blog";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof blogCategories)[number]>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Insights & Engineering Guides"
            title="Practical Perspectives on Software Architecture, UX, and Business Technology."
            description="Technical guides written by the CodeBridge Solutions Editorial Team to help founders and product teams make sound engineering decisions."
          />

          <div
            role="group"
            aria-label="Filter articles by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {blogCategories.map((category) => {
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
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group cb-card-surface flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00DDF5]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="cyan">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-[#AAB7CC]">
                    <Clock className="h-3.5 w-3.5 text-[#00DDF5]" aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl leading-snug font-bold text-white">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="transition-colors hover:text-[#00DDF5]"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#AAB7CC]">{post.excerpt}</p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C3454]/80 pt-4 text-xs text-[#7F91AE]">
                  <span>{post.editorialStatus}</span>
                  <span>Updated {post.updatedAtISO}</span>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00DDF5] hover:text-white"
                >
                  Read Article
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
