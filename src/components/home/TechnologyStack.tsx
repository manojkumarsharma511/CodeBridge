import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeTechGroups } from "@/data/technologies";

export function TechnologyStack() {
  return (
    <section
      className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-14 sm:py-16 lg:py-20"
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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {homeTechGroups.map((group) => (
            <div
              key={group.label}
              className="cb-card-surface flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-[#294A75]"
            >
              <div className="flex items-center justify-between border-b border-[#1C3454]/80 pb-3">
                <h3 className="font-display text-base font-bold text-white">{group.label}</h3>
                <span className="font-mono text-[11px] text-[#00DDF5]">{group.items.length}</span>
              </div>

              <ul className="mt-3.5 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-xl border border-[#1C3454]/70 bg-[#061024]/85 px-3 py-2"
                  >
                    <span className="block font-display text-sm font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#8FA4C4]">
                      {item.badgeText}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
