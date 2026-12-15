import {
  ArrowRight,
  Briefcase,
  Cpu,
  Headphones,
  Layers,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { companyProfile } from "@/data/company";

const icons = [Briefcase, Layers, Cpu, MessageSquare, ShieldCheck, Headphones];

export function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-16 lg:py-20" aria-labelledby="why-choose-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Our Commitment"
              title="More Than Just Development."
              description="We combine clear product thinking with disciplined software architecture so your investment stays dependable after launch."
            />
            <div className="mt-7">
              <Button to="/process" variant="secondary">
                See Our Engineering Process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {companyProfile.whyChooseUs.map((item, idx) => {
              const Icon = icons[idx] ?? ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="border-t border-[#1C3454] pt-5 transition-colors hover:border-[#00DDF5]/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#00DDF5]/30 bg-[#00DDF5]/10 text-[#00DDF5]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#6B81A6]">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
