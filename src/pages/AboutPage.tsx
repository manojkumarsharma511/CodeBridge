import { Compass, Eye, HeartHandshake, Layers, Users } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { companyProfile } from "@/data/company";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function AboutPage() {
  const { about } = companyProfile;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                as="h1"
                eyebrow={about.eyebrow}
                title={about.heading}
                description={about.lead}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#AAB7CC]">
                {about.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-col items-center rounded-3xl border border-[#1C3454] bg-[#020817] p-7 text-center shadow-[0_20px_50px_-28px_rgba(8,107,255,0.35)]">
                <BrandLogo variant="full" />
                <p className="mt-4 text-sm leading-relaxed text-[#AAB7CC]">
                  {siteConfig.primaryPositioning}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20" aria-labelledby="mission-vision-heading">
        <Container>
          <h2 id="mission-vision-heading" className="sr-only">
            Mission and Vision
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="cb-card-surface h-full rounded-2xl p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#086BFF]/40 bg-[#086BFF]/15 text-[#00DDF5]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">Our Mission</h3>
                <p className="mt-3 text-base leading-relaxed text-[#AAB7CC]">{about.mission}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="cb-card-surface h-full rounded-2xl p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00DDF5]/40 bg-[#00DDF5]/10 text-[#00DDF5]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">Our Vision</h3>
                <p className="mt-3 text-base leading-relaxed text-[#AAB7CC]">{about.vision}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="Principles That Guide Every Line of Code."
            description="We measure success by clarity, maintainability, and whether the software genuinely helps your business operate better."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {about.coreValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.05}>
                <div className="cb-card-surface h-full rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00DDF5]/30 bg-[#00DDF5]/10 text-[#00DDF5]">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">{value.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC]">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Who We Serve */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for Startups, SMEs, and Growing Enterprises."
            description="We tailor communication, architecture, and delivery pace to match the stage and operational realities of each organization."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.industries.map((industry, idx) => (
              <Reveal key={industry.name} delay={idx * 0.04}>
                <div className="cb-card-surface h-full rounded-2xl p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#8CC5FF]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{industry.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Configurable Team Section */}
      <section className="border-t border-[#1C3454]/80 bg-[#08152B]/50 py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Leadership & Team"
              title="Engineering-First Team Structure."
              description={siteConfig.teamConfig.note}
            />
            <Badge variant="blue">Configurable Profiles</Badge>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {siteConfig.teamConfig.members.map((member) => (
              <div key={member.role} className="cb-card-surface rounded-2xl p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1C3454] bg-[#061024] text-[#00DDF5]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-wider text-[#00DDF5] uppercase">
                  {member.role}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">{member.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{member.focus}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
