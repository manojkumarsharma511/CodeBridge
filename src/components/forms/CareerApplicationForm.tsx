import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileText,
  Info,
  Loader2,
  MessageCircle,
  Upload,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/app/providers/ToastProvider";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/config/site";
import { jobListings } from "@/data/careers";
import { submitCareerApplication, type SubmissionResult } from "@/lib/submission";
import { cn } from "@/lib/utils";
import { careerFormSchema, type CareerFormValues, validateResumeFile } from "@/lib/validation";

export function CareerApplicationForm({
  defaultPosition = jobListings[0]?.title ?? "Software Developer Intern",
}: {
  defaultPosition?: string;
}) {
  const { showToast } = useToast();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const hasEndpoint = Boolean(siteConfig.integrations.careerEndpoint);
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const isWhatsAppPrimary = !hasEndpoint && hasWhatsApp;
  const isDemoMode = !hasEndpoint && !hasWhatsApp;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(careerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      position: defaultPosition,
      skills: "",
      message: "",
      websiteTrap: "",
    },
  });

  useEffect(() => {
    if (defaultPosition) {
      setValue("position", defaultPosition);
    }
  }, [defaultPosition, setValue]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setResumeFile(file);
    setResumeError(file ? validateResumeFile(file) : "Please attach your resume.");
  };

  const onSubmit = async (values: CareerFormValues) => {
    const fileErr = validateResumeFile(resumeFile);
    if (fileErr || !resumeFile) {
      setResumeError(fileErr);
      return;
    }

    setSubmissionResult(null);
    const result = await submitCareerApplication(values, resumeFile);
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
            ? "WhatsApp Application Ready"
            : result.mode === "demo"
              ? "Application Validated (Preview Mode)"
              : "Application Received",
        description: result.message,
        variant: result.mode === "demo" ? "info" : "success",
      });
      reset({
        fullName: "",
        email: "",
        phone: "",
        position: defaultPosition,
        skills: "",
        message: "",
        websiteTrap: "",
      });
      setResumeFile(null);
      setResumeError(null);
      setFileInputKey((prev) => prev + 1);
    } else {
      showToast({
        title: "Application Error",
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
        <h3 className="font-display text-2xl font-bold text-white">Submit Your Application</h3>
        <p className="mt-2 text-sm text-[#AAB7CC]">
          Tell us about your technical background and attach your resume in PDF, DOC, or DOCX
          format.
        </p>

        {isWhatsAppPrimary ? (
          <div
            role="note"
            className="mt-4 flex items-start gap-3 rounded-xl border border-[#00DDF5]/35 bg-[#00DDF5]/10 p-3.5 text-xs leading-relaxed text-[#D9FAFF]"
          >
            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00DDF5]" aria-hidden="true" />
            <span>
              <strong>Direct WhatsApp Application:</strong> Submitting formats your profile details
              for WhatsApp (<strong>{siteConfig.contact.phone}</strong>). Because WhatsApp web links
              cannot auto-attach files, please attach your selected resume file inside the WhatsApp
              chat before tapping Send.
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
              <strong>Preview Mode Active:</strong> <code>VITE_CAREER_ENDPOINT</code> is not set.
              Submitting validates your details and resume locally without transmitting files to an
              external server.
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
                    ? "WhatsApp Application Ready — Attach Resume & Send"
                    : submissionResult.mode === "demo"
                      ? "Local Validation & Preview Recorded"
                      : "Application Submitted"
                  : "Submission Issue"}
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
                Open WhatsApp & Send Application
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="career-website-trap">Leave this field blank</label>
          <input
            id="career-website-trap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("websiteTrap")}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="career-fullName" className="block text-sm font-medium text-white">
              Full Name <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="career-fullName"
              type="text"
              autoComplete="name"
              placeholder="Samira Patel"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "career-fullName-error" : undefined}
              className={cn(inputBase, errors.fullName ? "border-rose-400" : "border-[#1C3454]")}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p id="career-fullName-error" className="mt-1.5 text-xs text-rose-300">
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="career-email" className="block text-sm font-medium text-white">
              Email <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="career-email"
              type="email"
              autoComplete="email"
              placeholder="samira@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "career-email-error" : undefined}
              className={cn(inputBase, errors.email ? "border-rose-400" : "border-[#1C3454]")}
              {...register("email")}
            />
            {errors.email ? (
              <p id="career-email-error" className="mt-1.5 text-xs text-rose-300">
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="career-phone" className="block text-sm font-medium text-white">
              Phone <span className="text-[#00DDF5]">*</span>
            </label>
            <input
              id="career-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "career-phone-error" : undefined}
              className={cn(inputBase, errors.phone ? "border-rose-400" : "border-[#1C3454]")}
              {...register("phone")}
            />
            {errors.phone ? (
              <p id="career-phone-error" className="mt-1.5 text-xs text-rose-300">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="career-position" className="block text-sm font-medium text-white">
              Position <span className="text-[#00DDF5]">*</span>
            </label>
            <select
              id="career-position"
              aria-invalid={Boolean(errors.position)}
              aria-describedby={errors.position ? "career-position-error" : undefined}
              className={cn(inputBase, errors.position ? "border-rose-400" : "border-[#1C3454]")}
              {...register("position")}
            >
              <option value="">Select a position...</option>
              {jobListings.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
              <option value="General Talent / Future Openings">
                General Talent / Future Openings
              </option>
            </select>
            {errors.position ? (
              <p id="career-position-error" className="mt-1.5 text-xs text-rose-300">
                {errors.position.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="career-skills" className="block text-sm font-medium text-white">
            Core Skills & Tools <span className="text-[#00DDF5]">*</span>
          </label>
          <input
            id="career-skills"
            type="text"
            placeholder="e.g. React, TypeScript, Spring Boot, PostgreSQL, Flutter, Figma"
            aria-invalid={Boolean(errors.skills)}
            aria-describedby={errors.skills ? "career-skills-error" : undefined}
            className={cn(inputBase, errors.skills ? "border-rose-400" : "border-[#1C3454]")}
            {...register("skills")}
          />
          {errors.skills ? (
            <p id="career-skills-error" className="mt-1.5 text-xs text-rose-300">
              {errors.skills.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="career-resume" className="block text-sm font-medium text-white">
            Resume Upload (PDF, DOC, DOCX — max 5 MB) <span className="text-[#00DDF5]">*</span>
          </label>
          <div
            className={cn(
              "mt-2 flex flex-col gap-3 rounded-xl border border-dashed bg-[#061024] p-4 sm:flex-row sm:items-center sm:justify-between",
              resumeError ? "border-rose-400" : "border-[#294A75]",
            )}
          >
            <div className="flex items-center gap-3 text-xs text-[#AAB7CC]">
              {resumeFile ? (
                <>
                  <FileText className="h-5 w-5 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                  <span className="truncate font-medium text-white">
                    {resumeFile.name} ({Math.max(1, Math.round(resumeFile.size / 1024))} KB)
                  </span>
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5 shrink-0 text-[#00DDF5]" aria-hidden="true" />
                  <span>Choose a PDF, DOC, or DOCX file</span>
                </>
              )}
            </div>
            <input
              key={fileInputKey}
              id="career-resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              aria-invalid={Boolean(resumeError)}
              aria-describedby={resumeError ? "career-resume-error" : undefined}
              className="block w-full cursor-pointer text-xs text-[#AAB7CC] file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-[#1C3454] file:bg-[#0B1930] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:border-[#00DDF5] sm:w-auto"
            />
          </div>
          {resumeError ? (
            <p id="career-resume-error" className="mt-1.5 text-xs text-rose-300">
              {resumeError}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="career-message" className="block text-sm font-medium text-white">
            Message / Portfolio Links <span className="text-[#00DDF5]">*</span>
          </label>
          <textarea
            id="career-message"
            rows={4}
            placeholder="Share links to GitHub, live projects, or a brief note on what you want to build..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "career-message-error" : undefined}
            className={cn(
              inputBase,
              "resize-y",
              errors.message ? "border-rose-400" : "border-[#1C3454]",
            )}
            {...register("message")}
          />
          {errors.message ? (
            <p id="career-message-error" className="mt-1.5 text-xs text-rose-300">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing Application...
            </>
          ) : isWhatsAppPrimary ? (
            <>
              Apply via WhatsApp
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
      </form>
    </div>
  );
}
