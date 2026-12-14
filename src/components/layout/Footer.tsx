import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { footerQuickLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { formatPhoneLink } from "@/lib/utils";

function SocialIcon({ id }: { id: "linkedin" | "github" | "instagram" }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
  }
}

export function Footer() {
  const configuredSocials = siteConfig.socials.filter((social) => social.configured && social.url);
  const whatsappUrl = getWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    "Hello CodeBridge Solutions, I would like to connect regarding a project.",
  );

  return (
    <footer className="border-t border-[#1C3454] bg-[#040B1A]" aria-label="Footer">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-xl" aria-label="CodeBridge Solutions Home">
              <BrandLogo showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#AAB7CC]">
              {siteConfig.description}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7F91AE] uppercase">
                Connect
              </p>
              {configuredSocials.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.companyName} on ${social.label}`}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#1C3454] bg-[#0B1930] px-3 text-xs font-medium text-[#AAB7CC] transition-colors hover:border-[#00DDF5] hover:text-white"
                    >
                      <SocialIcon id={social.id} />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-[#7F91AE]">
                  LinkedIn, GitHub, and optional Instagram links can be configured in{" "}
                  <code className="text-[#AAB7CC]">src/config/site.ts</code> or{" "}
                  <code className="text-[#AAB7CC]">.env</code>.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#AAB7CC] transition-colors hover:text-[#00DDF5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#AAB7CC] transition-colors hover:text-[#00DDF5]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-[#AAB7CC]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#7F91AE]">Email</span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all text-white transition-colors hover:text-[#00DDF5]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>

              {siteConfig.contact.phone ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#7F91AE]">Phone</span>
                    <a
                      href={formatPhoneLink(siteConfig.contact.phone)}
                      className="text-white transition-colors hover:text-[#00DDF5]"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
              ) : null}

              {whatsappUrl ? (
                <li className="flex items-start gap-2.5">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs text-[#7F91AE]">WhatsApp</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white transition-colors hover:text-[#00DDF5]"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </li>
              ) : null}

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#7F91AE]">Delivery Model</span>
                  <span>{siteConfig.contact.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1C3454]/80 pt-8 text-xs text-[#7F91AE] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.legal.copyrightYear} {siteConfig.companyName}. All rights reserved.{" "}
            <span className="text-[#AAB7CC]">{siteConfig.tagline}</span>
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
