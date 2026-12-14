import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "react-router";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { formatPhoneLink } from "@/lib/utils";

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get("service") ?? "";
  const whatsappUrl = siteConfig.contact.whatsappNumber
    ? getWhatsAppUrl(
        siteConfig.contact.whatsappNumber,
        "Hello CodeBridge Solutions, I would like to discuss a software project.",
      )
    : null;
  const linkedin = siteConfig.socials.find((s) => s.id === "linkedin");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="border-b border-[#1C3454]/80 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Contact CodeBridge Solutions"
            title="Let's Build Something Great Together."
            description="Share your product idea, business software goals, or technical challenge. We review every inquiry carefully and respond with practical next steps."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="cb-card-surface rounded-3xl p-7">
                <h2 className="font-display text-xl font-bold text-white">Direct Channels</h2>
                <p className="mt-2 text-sm text-[#AAB7CC]">
                  Prefer reaching out directly? Use any configured channel below.
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#00DDF5]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                        Business Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-0.5 block font-medium break-all text-white hover:text-[#00DDF5]"
                      >
                        {siteConfig.contact.email}
                      </a>
                      {!siteConfig.contact.emailConfigured ? (
                        <p className="mt-0.5 text-xs text-[#7F91AE]">
                          Placeholder email — update <code>VITE_CONTACT_EMAIL</code> in{" "}
                          <code>.env</code>
                        </p>
                      ) : null}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#00DDF5]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                        Phone Number
                      </p>
                      {siteConfig.contact.phone ? (
                        <a
                          href={formatPhoneLink(siteConfig.contact.phone)}
                          className="mt-0.5 block font-medium text-white hover:text-[#00DDF5]"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-[#AAB7CC]">
                          Not configured yet — set <code>VITE_CONTACT_PHONE</code> in{" "}
                          <code>.env</code>
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#00DDF5]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                        WhatsApp
                      </p>
                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 font-medium text-white hover:text-[#00DDF5]"
                        >
                          <span>Chat on WhatsApp</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-[#AAB7CC]">
                          Not configured yet — set <code>VITE_WHATSAPP_NUMBER</code> in{" "}
                          <code>.env</code>
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#086BFF]/35 bg-[#086BFF]/15 text-[#00DDF5]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#7F91AE] uppercase">
                        Location
                      </p>
                      <p className="mt-0.5 text-[#DCE6F7]">{siteConfig.contact.location}</p>
                    </div>
                  </li>
                </ul>

                {linkedin?.configured && linkedin.url ? (
                  <div className="mt-6 border-t border-[#1C3454]/80 pt-5">
                    <a
                      href={linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00DDF5] hover:text-white"
                    >
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>

              <div className="cb-card-surface rounded-3xl p-7">
                <div className="flex items-center gap-2.5 text-[#00DDF5]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Response Expectations
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#AAB7CC]">
                  {siteConfig.contact.responseExpectation}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB7CC]">
                  {siteConfig.contact.availabilityNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
