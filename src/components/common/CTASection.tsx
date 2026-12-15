import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

interface CTASectionProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTASection({
  heading = "Have an Idea? Let's Build It.",
  description = "Tell us about your project and let's explore how we can bring it to life.",
  primaryLabel = "Let's Talk About Your Project",
  primaryTo = "/contact",
  secondaryLabel = "Explore Our Services",
  secondaryTo = "/services",
}: CTASectionProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="cta-section-heading">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#1C3454] bg-gradient-to-br from-[#0B1930] via-[#08152B] to-[#040D1E] p-8 sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#00DDF5]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#086BFF]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#00DDF5] uppercase">
                Start A Conversation
              </p>
              <h2
                id="cta-section-heading"
                className="text-[clamp(1.75rem,3.4vw,2.65rem)] leading-tight font-bold text-white"
              >
                {heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <Button to={primaryTo} size="lg" className="w-full sm:w-auto">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {secondaryLabel && secondaryTo ? (
                <Button to={secondaryTo} variant="secondary" size="lg" className="w-full sm:w-auto">
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
