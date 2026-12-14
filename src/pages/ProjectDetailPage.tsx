import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { ProjectPreviewGraphic } from "@/components/projects/ProjectPreviewGraphic";
import { projects } from "@/data/projects";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import type { ProjectItem } from "@/types";

export function ProjectDetailPage({ project }: { project: ProjectItem }) {
  const otherProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Projects", to: "/projects" },
              { label: project.title },
            ]}
          />

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="cyan">{project.statusLabel}</Badge>
                <Badge variant="blue">{project.category}</Badge>
              </div>

              <h1 className="mt-5 text-[clamp(2rem,4vw,3.15rem)] leading-[1.1] font-bold text-white">
                {project.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
                {project.overview}
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#1C3454] bg-[#0B1930]/80 p-4 text-xs leading-relaxed text-[#AAB7CC]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                <span>
                  This entry is an original CodeBridge Solutions{" "}
                  <strong>{project.statusLabel}</strong> created to demonstrate system architecture
                  and interface design. It does not represent a fabricated client engagement.
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button to={`/contact?service=${encodeURIComponent(project.category)}`}>
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/projects" variant="secondary">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All Projects
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#1C3454] bg-[#08152B] shadow-2xl">
                <ProjectPreviewGraphic variant={project.previewVariant} title={project.title} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-2xl font-bold text-white">Problem Context</h2>
                <p className="mt-3 text-base leading-relaxed text-[#AAB7CC]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-2xl font-bold text-white">
                  Solution Architecture
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#AAB7CC]">
                  {project.solutionArchitecture}
                </p>
              </div>

              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-2xl font-bold text-white">Core Capabilities</h2>
                <ul className="mt-4 space-y-3">
                  {project.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 text-sm text-[#AAB7CC] sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#00DDF5]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-xl font-bold text-white">Technology Stack</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="blue">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-xl font-bold text-white">Key Deliverables</h2>
                <ul className="mt-4 space-y-3">
                  {project.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-3 text-sm text-[#AAB7CC]">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00DDF5]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cb-card-surface rounded-2xl p-7">
                <h2 className="font-display text-xl font-bold text-white">Explore More Builds</h2>
                <div className="mt-4 space-y-3">
                  {otherProjects.map((other) => (
                    <Button
                      key={other.slug}
                      to={`/projects/${other.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full justify-between"
                    >
                      <span className="truncate">{other.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
