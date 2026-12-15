import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeProcessStages } from "@/data/process";

export function DevelopmentProcess() {
  return (
    <section
      className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-14 sm:py-16 lg:py-20"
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

        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute top-10 right-10 left-10 hidden h-px bg-gradient-to-r from-[#086BFF]/40 via-[#00DDF5]/60 to-[#086BFF]/40 lg:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {homeProcessStages.map((stage) => (
              <li
                key={stage.number}
                className="cb-card-surface relative flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-[#00DDF5]/45"
              >
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00DDF5]/40 bg-[#061024] font-mono text-sm font-bold text-[#00DDF5]">
                  {stage.number}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{stage.shortSummary}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
