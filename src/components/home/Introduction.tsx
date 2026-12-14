import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { companyProfile } from "@/data/company";

export function Introduction() {
  const { intro } = companyProfile;

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="intro-heading">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.heading} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#AAB7CC]">
              {intro.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <Button to="/about" variant="secondary">
                Discover Our Company
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-6">
            {intro.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.08}>
                <div className="cb-card-surface rounded-2xl p-6 transition-colors hover:border-[#294A75]">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00DDF5]/30 bg-[#00DDF5]/10 text-[#00DDF5]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7CC]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
