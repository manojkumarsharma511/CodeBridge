import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceIcon } from "@/components/common/ServiceIcon";
import { services } from "@/data/services";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Software Services"
            title="End-to-End Engineering for Digital Products and Business Operations."
            description="From high-performing marketing websites and custom e-commerce storefronts to modular ERP platforms, mobile applications, and ongoing care—explore each capability in detail."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <article className="group cb-card-surface flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00DDF5]/50">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#086BFF]/40 bg-[#086BFF]/15 text-[#00DDF5]">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs text-[#7F91AE]">
                      0{idx + 1} / 0{services.length}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold tracking-wider text-[#00DDF5] uppercase">
                    {service.eyebrow}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#AAB7CC] sm:text-base">
                    {service.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#1C3454]/80 pt-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00DDF5] transition-colors hover:text-white"
                    >
                      <span>Explore {service.title}</span>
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

      <CTASection />
    </>
  );
}
