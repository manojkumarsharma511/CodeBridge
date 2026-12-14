import { Briefcase, Cpu, Headphones, Layers, MessageSquare, ShieldCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { companyProfile } from "@/data/company";

const icons = [Briefcase, Layers, Cpu, MessageSquare, ShieldCheck, Headphones];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="why-choose-heading">
      <Container>
        <SectionHeading
          eyebrow="Our Commitment"
          title="More Than Just Development."
          description="We combine clear product thinking with disciplined software architecture so your investment stays dependable after launch."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {companyProfile.whyChooseUs.map((item, idx) => {
            const Icon = icons[idx] ?? ShieldCheck;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="cb-card-surface flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-[#294A75]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00DDF5]/30 bg-[#00DDF5]/10 text-[#00DDF5]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7CC]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
