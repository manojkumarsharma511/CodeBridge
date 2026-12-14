import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Link } from "react-router";
import { Accordion } from "@/components/common/Accordion";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceIcon } from "@/components/common/ServiceIcon";
import { ProjectPreviewGraphic } from "@/components/projects/ProjectPreviewGraphic";
import { ServiceIllustration } from "@/components/services/ServiceIllustration";
import { getProjectBySlug } from "@/data/projects";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";
import type { ServiceItem } from "@/types";

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  const relatedProjects = service.relatedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const faqEntries = service.faqs.map((faq, idx) => ({
    id: `${service.slug}-faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <>
      <JsonLd data={buildServiceJsonLd(service)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      {/* Service Hero */}
      <section className="border-b border-[#1C3454]/80 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: service.title },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00DDF5]/30 bg-[#0B1930] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#00DDF5] uppercase">
                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.1] font-bold text-white">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
                {service.heroDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.highlights.map((item) => (
                  <Badge key={item} variant="cyan">
                    {item}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to={`/contact?service=${encodeURIComponent(service.title)}`} size="lg">
                  Discuss {service.shortTitle}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/projects" variant="secondary" size="lg">
                  Explore Showcase Work
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ServiceIllustration variant={service.illustrationVariant} title={service.title} />
            </div>
          </div>
        </Container>
      </section>

      {/* Problems We Solve */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Challenges Addressed"
            title="Problems We Solve."
            description="Practical engineering solutions focused on removing friction for both your users and your internal team."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.problemsSolved.map((item) => (
              <div key={item.title} className="cb-card-surface rounded-2xl p-6">
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC]">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Key Features & Business Benefits */}
      <section className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Deliverables" title="Key Capabilities Included." />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {service.keyFeatures.map((feat) => (
                  <div key={feat.title} className="cb-card-surface rounded-2xl p-5">
                    <h3 className="font-display text-base font-bold text-white">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="cb-card-surface rounded-3xl p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00DDF5]/35 bg-[#00DDF5]/10 text-[#00DDF5]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-white">
                  Business Benefits
                </h2>
                <ul className="mt-5 space-y-4">
                  {service.businessBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm text-[#AAB7CC]">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00DDF5]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#1C3454]/80 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                    Typical Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <Badge key={tech} variant="blue">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Development Approach */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Execution Flow"
            title="How We Deliver This Service."
            description="Every engagement moves through clear checkpoints so requirements, design, and testing stay aligned."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.approachSteps.map((step) => (
              <div key={step.phase} className="cb-card-surface rounded-2xl p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#00DDF5]/35 bg-[#00DDF5]/10 font-mono text-xs font-bold text-[#00DDF5]">
                  {step.phase}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{step.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 ? (
        <section className="border-t border-[#1C3454]/80 bg-[#08152B]/45 py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="Related Showcases"
              title="Reference Concept & Demonstration Builds."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <article key={project.slug} className="cb-card-surface overflow-hidden rounded-2xl">
                  <ProjectPreviewGraphic variant={project.previewVariant} title={project.title} />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="cyan">{project.statusLabel}</Badge>
                      <span className="text-xs text-[#AAB7CC]">{project.category}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#AAB7CC]">{project.shortDescription}</p>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00DDF5] hover:text-white"
                    >
                      View Project Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Relevant FAQs */}
      {faqEntries.length > 0 ? (
        <section className="border-t border-[#1C3454]/80 py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Service FAQ"
                  title={`Questions About ${service.shortTitle}.`}
                />
              </div>
              <div className="lg:col-span-7">
                <Accordion items={faqEntries} defaultOpenId={faqEntries[0]?.id} />
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <CTASection
        heading={`Ready to Scope Your ${service.shortTitle} Project?`}
        description="Share your requirements and timeline—we will respond with practical architectural options and next steps."
        primaryTo={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
