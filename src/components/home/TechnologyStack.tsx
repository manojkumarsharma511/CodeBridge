import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeTechGroups } from "@/data/technologies";

export function TechnologyStack() {
  return (
    <section
      className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-16 sm:py-20 lg:py-24"
      aria-labelledby="technologies-heading"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Technology Stack"
            title="Built With Modern Technologies."
            description="We select proven, actively supported languages, frameworks, and databases tailored to each project's reliability and growth requirements."
          />
          <Button to="/technologies" variant="secondary" className="shrink-0">
            View Full Directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeTechGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.05}>
              <div className="cb-card-surface flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between border-b border-[#1C3454]/80 pb-3">
                  <h3 className="font-display text-lg font-bold text-white">{group.label}</h3>
                  <span className="font-mono text-xs text-[#00DDF5]">
                    {group.items.length} tools
                  </span>
                </div>

                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#1C3454]/70 bg-[#061024]/80 px-3.5 py-2.5"
                    >
                      <span className="font-display text-sm font-semibold text-white">
                        {item.name}
                      </span>
                      <span className="text-xs text-[#AAB7CC]">{item.badgeText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
