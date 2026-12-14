import { AlertTriangle } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />

      <section className="pt-10 pb-20 sm:pt-14">
        <Container className="max-w-4xl">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Terms & Conditions" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Legal Terms"
            title="Terms and Conditions"
            description={`General terms governing use of the ${siteConfig.companyName} website.`}
          />

          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-5 text-sm leading-relaxed text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <p className="font-semibold">Template Notice — Legal Review Required</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                These Terms and Conditions are a configurable template (
                {siteConfig.legal.lastReviewedLabel}). Review with qualified legal counsel and
                configure governing jurisdiction (
                <code>{siteConfig.legal.jurisdictionPlaceholder}</code>) prior to production launch.
              </p>
            </div>
          </div>

          <div className="cb-card-surface mt-8 space-y-8 rounded-3xl p-7 text-sm leading-relaxed text-[#C7D3E6] sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-white">1. Website Usage</h2>
              <p className="mt-2">
                By accessing this website, you agree to use it solely for lawful informational,
                commercial enquiry, or recruitment purposes. You may not attempt to disrupt site
                availability, scrape automated endpoints abusively, or bypass form protections.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, visual assets, original illustrations, copy, and source materials
                published on this website remain the intellectual property of{" "}
                {siteConfig.companyName} unless explicitly stated otherwise. Concept and
                demonstration projects shown on the site are illustrative showcases of internal
                engineering patterns.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">3. Service Enquiries</h2>
              <p className="mt-2">
                Submitting a contact form or requesting a consultation does not establish a binding
                client-vendor contract or obligate either party until a formal written agreement is
                executed.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">4. Project Agreements</h2>
              <p className="mt-2">
                All software development, UI/UX design, integration, and maintenance engagements are
                governed by separate written Statements of Work (SOW) or Master Services Agreements
                defining deliverables, timelines, payment milestones, and IP assignment.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">5. Third-Party Links</h2>
              <p className="mt-2">
                This site may link to external platforms (such as LinkedIn, GitHub, or documentation
                resources). {siteConfig.companyName} is not responsible for the availability,
                security, or privacy practices of external websites.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">
                6. Limitation of Liability
              </h2>
              <p className="mt-2">
                Website content is provided for general informational purposes on an "as-is" basis.
                To the maximum extent permitted under{" "}
                <span className="text-[#AAB7CC]">{siteConfig.legal.jurisdictionPlaceholder}</span>,{" "}
                {siteConfig.companyName} disclaims liability for indirect or consequential damages
                arising from website use.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">7. Contact Information</h2>
              <p className="mt-2">
                Questions regarding these Terms may be directed to{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#00DDF5] underline hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
