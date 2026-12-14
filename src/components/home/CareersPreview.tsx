import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";

export function CareersPreview() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="careers-preview-heading">
      <Container>
        <Reveal>
          <div className="cb-card-surface relative overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[#086BFF]/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#086BFF]/40 bg-[#086BFF]/15 px-3 py-1 text-xs font-semibold tracking-wider text-[#9CC7FF] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Careers & Internships
                </div>
                <h2
                  id="careers-preview-heading"
                  className="mt-4 text-[clamp(1.6rem,3vw,2.35rem)] leading-tight font-bold text-white"
                >
                  Grow Your Skills. Build Real Projects.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#AAB7CC]">
                  Explore opportunities to learn, collaborate and contribute to meaningful software
                  projects.
                </p>
              </div>
              <Button to="/careers" variant="secondary" size="lg" className="shrink-0">
                Explore Careers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
