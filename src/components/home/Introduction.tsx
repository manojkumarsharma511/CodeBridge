import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { companyProfile } from "@/data/company";

export function Introduction() {
  const { intro } = companyProfile;

  return (
    <section className="py-14 sm:py-16 lg:py-20" aria-labelledby="intro-heading">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.heading} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#AAB7CC]">
              {intro.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7">
              <Button to="/about" variant="secondary">
                Discover Our Company
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="divide-y divide-[#1C3454]/80 rounded-2xl border border-[#1C3454] bg-[#08152B]/65 lg:col-span-6">
            {intro.pillars.map((pillar, index) => (
              <div key={pillar.title} className="p-6 transition-colors hover:bg-[#0B1930]/80">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00DDF5]/30 bg-[#00DDF5]/10 text-[#00DDF5]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs text-[#6B81A6]">0{index + 1}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7CC]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
