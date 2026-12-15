import { useState } from "react";
import { ArrowDown, BookOpen, CheckCircle2, Info, MapPin } from "lucide-react";
import { Accordion } from "@/components/common/Accordion";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { careersConfig, jobListings } from "@/data/careers";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function CareersPage() {
  const [selectedPosition, setSelectedPosition] = useState(
    jobListings[0]?.title ?? "Software Developer Intern",
  );

  const faqEntries = careersConfig.faqs.map((faq, idx) => ({
    id: `career-faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
  }));

  const handleApplyClick = (roleTitle: string) => {
    setSelectedPosition(roleTitle);
    const formSection = document.getElementById("career-application-form");
    formSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    const nameInput = document.getElementById("career-fullName");
    if (nameInput instanceof HTMLInputElement) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Careers" }]} />
          <SectionHeading
            as="h1"
            eyebrow={careersConfig.eyebrow}
            title={careersConfig.heading}
            description={careersConfig.intro}
          />
        </Container>
      </section>

      {/* Current Openings First for Immediate Candidate Action */}
      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Open Roles"
            title="Current Opportunity: Software Developer Intern."
            description="We are currently hiring for Software Developer Intern. Interested candidates can click Apply Now to jump to the application form below and send their details directly via WhatsApp."
          />

          <div className="mt-8 space-y-6">
            {jobListings.map((job) => (
              <article key={job.id} className="cb-card-surface rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="cyan">Hiring Open • {job.type}</Badge>
                      <Badge variant="outline">{job.department}</Badge>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {job.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AAB7CC]">
                      <MapPin className="h-4 w-4 text-[#00DDF5]" aria-hidden="true" />
                      {job.location}
                    </span>
                    <Button
                      href="#career-application-form"
                      size="sm"
                      onClick={(event) => {
                        event.preventDefault();
                        handleApplyClick(job.title);
                      }}
                    >
                      Apply Now
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC] sm:text-base">
                  {job.summary}
                </p>

                <div className="mt-6 grid gap-6 border-t border-[#1C3454]/80 pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                      Key Responsibilities
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#AAB7CC]">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00DDF5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                      What We Look For
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#AAB7CC]">
                      {job.requirements.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#086BFF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C3454]/80 pt-5">
                  <p className="text-xs text-[#AAB7CC]">
                    Interested in this role? Fill out the application form below to send your
                    details directly on WhatsApp.
                  </p>
                  <Button
                    href="#career-application-form"
                    variant="secondary"
                    size="sm"
                    onClick={(event) => {
                      event.preventDefault();
                      handleApplyClick(job.title);
                    }}
                  >
                    Apply for {job.title}
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Application Process & Form */}
      <section className="border-y border-[#1C3454]/80 bg-[#08152B]/65 py-14 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <SectionHeading
                eyebrow="Selection Steps"
                title="Application Process."
                description="Our selection process is structured, respectful of your time, and focused on real engineering skills."
              />

              <ol className="space-y-4">
                {careersConfig.applicationProcess.map((stage) => (
                  <li key={stage.step} className="cb-card-surface rounded-2xl p-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#00DDF5]/35 bg-[#00DDF5]/10 font-mono text-xs font-bold text-[#00DDF5]">
                        {stage.step}
                      </span>
                      <h3 className="font-display text-base font-bold text-white">{stage.title}</h3>
                    </div>
                    <p className="mt-2 text-sm text-[#AAB7CC]">{stage.detail}</p>
                  </li>
                ))}
              </ol>

              <div>
                <h3 className="mb-4 font-display text-xl font-bold text-white">Careers FAQ</h3>
                <Accordion items={faqEntries} defaultOpenId={faqEntries[0]?.id} />
              </div>
            </div>

            <div id="career-application-form" className="scroll-mt-24 lg:col-span-7">
              <CareerApplicationForm defaultPosition={selectedPosition} />
            </div>
          </div>
        </Container>
      </section>

      {/* Why Work With Us & Transparent Internship Policy */}
      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading eyebrow="Culture" title="Why Build With CodeBridge Solutions." />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careersConfig.whyWorkWithUs.map((item) => (
              <div key={item.title} className="cb-card-surface rounded-2xl p-5">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="cb-card-surface rounded-3xl p-7 lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00DDF5]/35 bg-[#00DDF5]/10 text-[#00DDF5]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Learning & Development
              </h2>
              <ul className="mt-5 space-y-3.5">
                {careersConfig.learningAndDevelopment.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#AAB7CC]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cb-card-surface rounded-3xl p-7 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#00DDF5] uppercase">
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Transparent Policy</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white">
                {careersConfig.internshipPolicy.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC]">
                {careersConfig.internshipPolicy.summary}
              </p>
              <ul className="mt-5 space-y-3">
                {careersConfig.internshipPolicy.conditions.map((condition) => (
                  <li key={condition} className="flex items-start gap-3 text-sm text-[#DCE6F7]">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#086BFF]" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
