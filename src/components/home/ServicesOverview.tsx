import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceIcon } from "@/components/common/ServiceIcon";
import { services } from "@/data/services";

export function ServicesOverview() {
  const featuredServices = services.filter((service) => service.featuredOnHome);

  return (
    <section
      className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-14 sm:py-16 lg:py-20"
      aria-labelledby="services-overview-heading"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="Everything You Need to Build Digitally."
            description="Focused software engineering, commerce, design, and integration services tailored for startups and growing businesses."
          />
          <Button to="/services" variant="secondary" className="shrink-0">
            All 8 Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.03}>
              <article className="group cb-card-surface relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00DDF5]/50">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#086BFF]/0 via-[#00DDF5]/60 to-[#086BFF]/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#00DDF5] transition-colors group-hover:bg-[#086BFF]/25">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs text-[#7F91AE]">0{index + 1}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {service.shortTitle}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#AAB7CC]">
                  {service.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.highlights.map((highlight) => (
                    <Badge key={highlight} variant="default">
                      {highlight}
                    </Badge>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#1C3454]/80 pt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00DDF5] transition-colors hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
