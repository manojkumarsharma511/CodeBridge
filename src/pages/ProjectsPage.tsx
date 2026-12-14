import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectPreviewGraphic } from "@/components/projects/ProjectPreviewGraphic";
import { projectCategories, projects } from "@/data/projects";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Projects" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Portfolio & Concept Builds"
            title="Reference Architectures and Digital Product Demonstrations."
            description="Every entry below is transparently labeled as a Concept Project or Demonstration Project created by CodeBridge Solutions to illustrate our engineering, UX, and system design standards."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "min-h-[40px] cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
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
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group cb-card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#086BFF]/60"
              >
                <ProjectPreviewGraphic variant={project.previewVariant} title={project.title} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="cyan">{project.statusLabel}</Badge>
                    <span className="text-xs font-medium text-[#AAB7CC]">{project.category}</span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#AAB7CC]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#1C3454]/80 pt-4">
                    <Button
                      to={`/projects/${project.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
