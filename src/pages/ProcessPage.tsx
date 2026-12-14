import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { detailedProcessPhases } from "@/data/process";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function ProcessPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Process" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Engineering Methodology"
            title="A Structured Path From Idea to Dependable Production Software."
            description="Great software rarely happens by accident. Our nine-stage methodology keeps requirements clear, design user-centered, engineering testable, and launch predictable."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-6 before:hidden before:w-px before:bg-gradient-to-b before:from-[#086BFF] before:via-[#00DDF5] before:to-[#1C3454] md:before:block">
            {detailedProcessPhases.map((phase, idx) => (
              <Reveal key={phase.number} delay={idx * 0.03}>
                <article className="relative md:pl-16">
                  <span
                    className="hidden md:absolute md:top-6 md:left-0 md:flex md:h-12 md:w-12 md:items-center md:justify-center md:rounded-2xl md:border md:border-[#00DDF5]/50 md:bg-[#0B1930] md:font-mono md:text-sm md:font-bold md:text-[#00DDF5]"
                    aria-hidden="true"
                  >
                    {phase.number}
                  </span>

                  <div className="cb-card-surface rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="cyan" className="md:hidden">
                          Stage {phase.number}
                        </Badge>
                        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {phase.title}
                        </h2>
                      </div>
                      <span className="text-xs font-medium text-[#00DDF5]">
                        {phase.shortSummary}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC] sm:text-base">
                      {phase.description}
                    </p>

                    <div className="mt-6 grid gap-5 border-t border-[#1C3454]/80 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                          Key Deliverables
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {phase.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#DCE6F7]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                          Your Involvement
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7CC]">
                          {phase.clientInvolvement}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
