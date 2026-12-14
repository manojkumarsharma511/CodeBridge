import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectPreviewGraphic } from "@/components/projects/ProjectPreviewGraphic";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="featured-projects-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Architectural Showcases"
            title="Turning Ideas Into Digital Experiences."
            description="Reference builds and concept demonstrations illustrating how we structure storefronts, ERP systems, SaaS workspaces, and mobile apps."
          />
          <Button to="/projects" variant="secondary" className="shrink-0">
            Explore All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <article className="group cb-card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#086BFF]/60">
                <ProjectPreviewGraphic variant={project.previewVariant} title={project.title} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="cyan">{project.statusLabel}</Badge>
                    <span className="text-xs font-medium text-[#AAB7CC]">{project.category}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#AAB7CC]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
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
                      className="w-full sm:w-auto"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
