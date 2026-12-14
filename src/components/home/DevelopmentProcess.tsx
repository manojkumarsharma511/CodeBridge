import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeProcessStages } from "@/data/process";

export function DevelopmentProcess() {
  return (
    <section
      className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-16 sm:py-20 lg:py-24"
      aria-labelledby="process-heading"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="How We Work"
            title="From First Idea to Final Launch."
            description="A transparent five-stage engineering process built around clear milestones, early feedback, and reliable QA."
          />
          <Button to="/process" variant="secondary" className="shrink-0">
            Explore Full Process
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {homeProcessStages.map((stage, idx) => (
            <li key={stage.number} className="h-full">
              <Reveal delay={idx * 0.06} className="h-full">
                <div className="cb-card-surface relative flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#00DDF5]/35 bg-[#00DDF5]/10 font-mono text-sm font-bold text-[#00DDF5]">
                      {stage.number}
                    </span>
                    {idx < homeProcessStages.length - 1 ? (
                      <span
                        className="hidden h-px flex-1 bg-gradient-to-r from-[#086BFF]/60 to-transparent pl-3 lg:ml-3 lg:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">
                    {stage.shortSummary}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
