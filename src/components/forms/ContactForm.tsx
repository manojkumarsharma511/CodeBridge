import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/app/providers/ToastProvider";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { submitContactEnquiry, type SubmissionResult } from "@/lib/submission";
import { cn } from "@/lib/utils";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";

const budgetOptions = [
  "Not sure yet / Need estimation",
  "Under $2,500",
  "$2,500 – $7,500",
  "$7,500 – $20,000",
  "$20,000+",
];

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const { showToast } = useToast();
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const hasEndpoint = Boolean(siteConfig.integrations.contactEndpoint);
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const isWhatsAppPrimary = !hasEndpoint && hasWhatsApp;
  const isDemoMode = !hasEndpoint && !hasWhatsApp;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      phone: "",
      companyName: "",
      serviceRequired: defaultService,
      budgetRange: "",
      projectDescription: "",
      websiteTrap: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmissionResult(null);
    const result = await submitContactEnquiry(values);
    setSubmissionResult(result);

    if (result.ok) {
      if (result.mode === "whatsapp" && result.whatsappUrl) {
        try {
          window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
        } catch {
          // Fallback link inside status card handles environments where popup is blocked
        }
      }

      showToast({
        title:
          result.mode === "whatsapp"
            ? "WhatsApp Message Ready"
            : result.mode === "demo"
              ? "Enquiry Recorded (Preview Mode)"
              : "Project Enquiry Sent",
        description: result.message,
        variant: result.mode === "demo" ? "info" : "success",
      });
      reset({
        fullName: "",
        workEmail: "",
        phone: "",
        companyName: "",
        serviceRequired: defaultService,
        budgetRange: "",
        projectDescription: "",
        websiteTrap: "",
      });
    } else {
      showToast({
        title: "Submission Issue",
        description: result.message,
        variant: "error",
      });
    }
  };

  const inputBase =
    "mt-2 w-full rounded-xl border bg-[#061024] px-4 py-3 text-sm text-white placeholder-[#6D81A3] transition-colors focus:border-[#00DDF5] focus:outline-none";

  return (
    <div className="cb-card-surface rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-white">Tell Us About Your Project</h2>
        <p className="mt-2 text-sm text-[#AAB7CC]">
          Fill in the details below and our engineering team will review your requirements.
        </p>

        {isWhatsAppPrimary ? (
          <div
            role="note"
            className="mt-4 flex items-start gap-3 rounded-xl border border-[#00DDF5]/35 bg-[#00DDF5]/10 p-3.5 text-xs leading-relaxed text-[#D9FAFF]"
          >
            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
            <span>
              <strong>Direct WhatsApp Delivery:</strong> Submitting validates your project details
              and opens WhatsApp with a pre-filled message addressed to{" "}
              <strong>{siteConfig.contact.phone}</strong> so you can send it right away.
            </span>
          </div>
        ) : null}

        {isDemoMode ? (
          <div
            role="note"
            className="mt-4 flex items-start gap-3 rounded-xl border border-[#086BFF]/40 bg-[#086BFF]/10 p-3.5 text-xs leading-relaxed text-[#C7DCFF]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
            <span>
              <strong>Preview Mode Active:</strong> No live email endpoint is configured yet (
              <code>VITE_CONTACT_ENDPOINT</code>). Submitting validates your input locally and
              displays a preview confirmation without sending an external email.
            </span>
          </div>
        ) : null}
      </div>

      {submissionResult ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "mb-6 flex flex-col gap-3 rounded-2xl border p-4 text-sm",
            submissionResult.ok
              ? submissionResult.mode === "demo"
                ? "border-[#00DDF5]/45 bg-[#00DDF5]/10 text-[#D9FAFF]"
                : "border-emerald-400/45 bg-emerald-500/10 text-emerald-100"
              : "border-rose-400/50 bg-rose-500/10 text-rose-100",
          )}
        >
          <div className="flex items-start gap-3">
            {submissionResult.ok ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00DDF5]" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">
                {submissionResult.ok
                  ? submissionResult.mode === "whatsapp"
                    ? "WhatsApp Message Ready — Tap Send in WhatsApp"
                    : submissionResult.mode === "demo"
                      ? "Local Validation & Preview Recorded"
                      : "Enquiry Submitted Successfully"
                  : "Unable to Submit Enquiry"}
                {submissionResult.referenceId ? ` (${submissionResult.referenceId})` : ""}
              </p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">{submissionResult.message}</p>
            </div>
          </div>

          {submissionResult.whatsappUrl ? (
            <div className="pl-8">
              <Button
                href={submissionResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="secondary"
              >
                <MessageCircle className="h-4 w-4 text-[#00DDF5]" aria-hidden="true" />
                Open WhatsApp to Send Message
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website-trap">Leave this field blank</label>
          <input
            id="contact-website-trap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("websiteTrap")}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-fullName" className="block text-sm font-medium text-white">
              Full Name <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="contact-fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
              className={cn(inputBase, errors.fullName ? "border-rose-400" : "border-[#1C3454]")}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p id="contact-fullName-error" className="mt-1.5 text-xs text-rose-300">
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-workEmail" className="block text-sm font-medium text-white">
              Work Email <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="contact-workEmail"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              aria-invalid={Boolean(errors.workEmail)}
              aria-describedby={errors.workEmail ? "contact-workEmail-error" : undefined}
              className={cn(inputBase, errors.workEmail ? "border-rose-400" : "border-[#1C3454]")}
              {...register("workEmail")}
            />
            {errors.workEmail ? (
              <p id="contact-workEmail-error" className="mt-1.5 text-xs text-rose-300">
                {errors.workEmail.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className="block text-sm font-medium text-white">
              Phone / WhatsApp <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={cn(inputBase, errors.phone ? "border-rose-400" : "border-[#1C3454]")}
              {...register("phone")}
            />
            {errors.phone ? (
              <p id="contact-phone-error" className="mt-1.5 text-xs text-rose-300">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-companyName" className="block text-sm font-medium text-white">
              Company Name <span className="text-xs text-[#7F91AE]">(Optional)</span>
            </label>
            <input
              id="contact-companyName"
              type="text"
              autoComplete="organization"
              placeholder="Your company or startup"
              aria-invalid={Boolean(errors.companyName)}
              aria-describedby={errors.companyName ? "contact-companyName-error" : undefined}
              className={cn(inputBase, errors.companyName ? "border-rose-400" : "border-[#1C3454]")}
              {...register("companyName")}
            />
            {errors.companyName ? (
              <p id="contact-companyName-error" className="mt-1.5 text-xs text-rose-300">
                {errors.companyName.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-serviceRequired"
              className="block text-sm font-medium text-white"
            >
              Service Required <span className="text-[#00DDF5]">*</span>
            </label>
            <select
              id="contact-serviceRequired"
              aria-invalid={Boolean(errors.serviceRequired)}
              aria-describedby={
                errors.serviceRequired ? "contact-serviceRequired-error" : undefined
              }
              className={cn(
                inputBase,
                errors.serviceRequired ? "border-rose-400" : "border-[#1C3454]",
              )}
              {...register("serviceRequired")}
            >
              <option value="">Select a service...</option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Multiple / Full Digital Solution">
                Multiple / Full Digital Solution
              </option>
            </select>
            {errors.serviceRequired ? (
              <p id="contact-serviceRequired-error" className="mt-1.5 text-xs text-rose-300">
                {errors.serviceRequired.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-budgetRange" className="block text-sm font-medium text-white">
              Estimated Budget Range <span className="text-xs text-[#7F91AE]">(Optional)</span>
            </label>
            <select
              id="contact-budgetRange"
              className={cn(inputBase, "border-[#1C3454]")}
              {...register("budgetRange")}
            >
              <option value="">Prefer to discuss later</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-projectDescription"
            className="block text-sm font-medium text-white"
          >
            Project Description <span className="text-[#00DDF5]">*</span>
          </label>
          <textarea
            id="contact-projectDescription"
            rows={5}
            placeholder="Share your goals, key features, target users, or desired launch timeline..."
            aria-invalid={Boolean(errors.projectDescription)}
            aria-describedby={
              errors.projectDescription ? "contact-projectDescription-error" : undefined
            }
            className={cn(
              inputBase,
              "resize-y",
              errors.projectDescription ? "border-rose-400" : "border-[#1C3454]",
            )}
            {...register("projectDescription")}
          />
          {errors.projectDescription ? (
            <p id="contact-projectDescription-error" className="mt-1.5 text-xs text-rose-300">
              {errors.projectDescription.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing Enquiry...
            </>
          ) : isWhatsAppPrimary ? (
            <>
              Send Enquiry via WhatsApp
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Send Project Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
