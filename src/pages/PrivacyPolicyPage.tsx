import { AlertTriangle } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="pt-10 pb-20 sm:pt-14">
        <Container className="max-w-4xl">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Legal & Privacy"
            title="Privacy Policy"
            description={`How ${siteConfig.companyName} handles information submitted through this website.`}
          />

          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-5 text-sm leading-relaxed text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <p className="font-semibold">Template Notice — Legal Review Required</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                This Privacy Policy is a structured template prepared for{" "}
                <strong>{siteConfig.companyName}</strong> ({siteConfig.legal.lastReviewedLabel}).
                Before public launch, have qualified legal counsel review and tailor this policy
                against your actual data storage practices, analytics providers, and applicable
                jurisdictional laws (such as GDPR, CCPA, or local privacy statutes).
              </p>
            </div>
          </div>

          <div className="cb-card-surface mt-8 space-y-8 rounded-3xl p-7 text-sm leading-relaxed text-[#C7D3E6] sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-white">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                We collect only the information you voluntarily provide when interacting with our
                website, such as submitting a project enquiry or career application. Technical logs
                (such as browser user-agent, IP address, and request timestamps) may also be
                processed automatically by hosting infrastructure for security and reliability.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">
                2. Contact & Career Form Information
              </h2>
              <p className="mt-2">
                When you submit our Contact or Careers forms, we may collect your name, work or
                personal email address, phone or WhatsApp number, company name, project details,
                technical skills, and uploaded resume documents.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">
                3. Purpose of Data Collection
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>
                  Responding to project inquiries, scoping discussions, and service proposals.
                </li>
                <li>
                  Evaluating job or internship applications and communicating with candidates.
                </li>
                <li>Protecting forms against automated spam and unauthorized abuse.</li>
                <li>Improving website performance, accessibility, and technical reliability.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">
                4. Data Storage and Processing
              </h2>
              <p className="mt-2">
                Submitted information is retained only for as long as reasonably necessary to
                fulfill the purpose for which it was collected or as required by applicable law.
                When this site runs in Preview Mode (without a configured backend endpoint), form
                inputs are validated locally in your browser and are not transmitted externally.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">5. Third-Party Services</h2>
              <p className="mt-2">
                Depending on final deployment configuration, hosting providers, email delivery
                services, or analytics tools may process limited technical or enquiry data on our
                behalf. Any active third-party processors should be listed here prior to launch.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">6. Your Rights</h2>
              <p className="mt-2">
                Subject to applicable law, you may request access to, correction of, or deletion of
                personal information you have shared with us, or withdraw consent for follow-up
                communications at any time.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white">7. Contact Details</h2>
              <p className="mt-2">
                For privacy requests or questions regarding this policy, contact{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#00DDF5] underline hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
                . Registration details:{" "}
                <span className="text-[#AAB7CC]">{siteConfig.legal.registrationPlaceholder}</span>.
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
