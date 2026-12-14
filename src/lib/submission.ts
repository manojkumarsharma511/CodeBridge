import { getWhatsAppUrl, siteConfig } from "@/config/site";
import type { CareerFormValues, ContactFormValues } from "@/lib/validation";

export interface SubmissionResult {
  ok: boolean;
  mode: "live" | "whatsapp" | "demo";
  referenceId?: string;
  whatsappUrl?: string;
  message: string;
}

const submittedFingerprints = new Set<string>();
let lastSubmitTimestamp = 0;
const MIN_SUBMIT_INTERVAL_MS = 4000;

function checkAntiSpam(honeypot: string | undefined, fingerprint: string): string | null {
  if (honeypot && honeypot.trim().length > 0) {
    return "Submission blocked by anti-spam verification.";
  }
  const now = Date.now();
  if (now - lastSubmitTimestamp < MIN_SUBMIT_INTERVAL_MS) {
    return "Please wait a few seconds before submitting again.";
  }
  if (submittedFingerprints.has(fingerprint)) {
    return "This exact enquiry has already been submitted in your current session.";
  }
  return null;
}

export function resetSubmissionGuardForTests(): void {
  submittedFingerprints.clear();
  lastSubmitTimestamp = 0;
}

export function buildContactWhatsAppMessage(values: ContactFormValues): string {
  const lines = [
    `*New Project Enquiry — ${siteConfig.companyName}*`,
    "",
    `*Name:* ${values.fullName}`,
    `*Email:* ${values.workEmail}`,
    `*Phone / WhatsApp:* ${values.phone}`,
    values.companyName ? `*Company:* ${values.companyName}` : null,
    `*Service Required:* ${values.serviceRequired}`,
    values.budgetRange ? `*Budget Range:* ${values.budgetRange}` : null,
    "",
    "*Project Details:*",
    values.projectDescription,
  ];
  return lines.filter((line): line is string => line !== null).join("\n");
}

export function buildCareerWhatsAppMessage(
  values: CareerFormValues,
  resumeFileName?: string,
): string {
  const lines = [
    `*Career Application — ${siteConfig.companyName}*`,
    "",
    `*Name:* ${values.fullName}`,
    `*Email:* ${values.email}`,
    `*Phone:* ${values.phone}`,
    `*Position:* ${values.position}`,
    `*Core Skills:* ${values.skills}`,
    resumeFileName ? `*Selected Resume File:* ${resumeFileName} (please attach in chat)` : null,
    "",
    "*Message / Portfolio:*",
    values.message,
  ];
  return lines.filter((line): line is string => line !== null).join("\n");
}

export async function submitContactEnquiry(values: ContactFormValues): Promise<SubmissionResult> {
  const fingerprint = `contact:${values.workEmail.toLowerCase()}:${values.serviceRequired}:${values.projectDescription.slice(0, 60)}`;
  const spamError = checkAntiSpam(values.websiteTrap, fingerprint);
  const endpoint = siteConfig.integrations.contactEndpoint;
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const fallbackMode: SubmissionResult["mode"] = endpoint
    ? "live"
    : hasWhatsApp
      ? "whatsapp"
      : "demo";

  if (spamError) {
    return { ok: false, mode: fallbackMode, message: spamError };
  }

  const whatsappUrl =
    getWhatsAppUrl(siteConfig.contact.whatsappNumber, buildContactWhatsAppMessage(values)) ??
    undefined;

  if (!endpoint) {
    lastSubmitTimestamp = Date.now();
    submittedFingerprints.add(fingerprint);

    if (whatsappUrl) {
      return {
        ok: true,
        mode: "whatsapp",
        whatsappUrl,
        message:
          "Your project details are formatted for WhatsApp. Tap Send inside WhatsApp to deliver your message directly to our team.",
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 350));
    const ref = `CB-DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    return {
      ok: true,
      mode: "demo",
      referenceId: ref,
      message:
        "Preview mode recorded your enquiry locally. No email was sent because VITE_CONTACT_ENDPOINT is not configured yet—please reach us directly via the contact email listed on this page for live inquiries.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        fullName: values.fullName,
        workEmail: values.workEmail,
        phone: values.phone,
        companyName: values.companyName || undefined,
        serviceRequired: values.serviceRequired,
        budgetRange: values.budgetRange || undefined,
        projectDescription: values.projectDescription,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: "live",
        whatsappUrl,
        message: `Submission could not be completed (server returned ${response.status}). Please try again or reach us via WhatsApp/email.`,
      };
    }

    lastSubmitTimestamp = Date.now();
    submittedFingerprints.add(fingerprint);
    const data = (await response.json().catch(() => ({}))) as { referenceId?: string };

    return {
      ok: true,
      mode: "live",
      referenceId: data.referenceId,
      whatsappUrl,
      message:
        "Your project enquiry has been received. Our team will respond within 1–2 business days.",
    };
  } catch {
    return {
      ok: false,
      mode: "live",
      whatsappUrl,
      message:
        "Network error while sending your enquiry. Please check your connection or message us on WhatsApp.",
    };
  }
}

export async function submitCareerApplication(
  values: CareerFormValues,
  resumeFile: File,
): Promise<SubmissionResult> {
  const fingerprint = `career:${values.email.toLowerCase()}:${values.position}:${resumeFile.name}`;
  const spamError = checkAntiSpam(values.websiteTrap, fingerprint);
  const endpoint = siteConfig.integrations.careerEndpoint;
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const fallbackMode: SubmissionResult["mode"] = endpoint
    ? "live"
    : hasWhatsApp
      ? "whatsapp"
      : "demo";

  if (spamError) {
    return { ok: false, mode: fallbackMode, message: spamError };
  }

  const whatsappUrl =
    getWhatsAppUrl(
      siteConfig.contact.whatsappNumber,
      buildCareerWhatsAppMessage(values, resumeFile.name),
    ) ?? undefined;

  if (!endpoint) {
    lastSubmitTimestamp = Date.now();
    submittedFingerprints.add(fingerprint);

    if (whatsappUrl) {
      return {
        ok: true,
        mode: "whatsapp",
        whatsappUrl,
        message: `Your application details are ready in WhatsApp. Please tap Send and attach your resume file (${resumeFile.name}) directly in the WhatsApp chat.`,
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 350));
    const ref = `CB-APP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    return {
      ok: true,
      mode: "demo",
      referenceId: ref,
      message:
        "Preview mode validated your application and attached file metadata locally. No application was transmitted externally because VITE_CAREER_ENDPOINT is not configured yet.",
    };
  }

  try {
    const formData = new FormData();
    formData.append("fullName", values.fullName);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("position", values.position);
    formData.append("skills", values.skills);
    formData.append("message", values.message);
    formData.append("resume", resumeFile);

    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: "live",
        whatsappUrl,
        message: `Application upload failed (server returned ${response.status}). Please try again later.`,
      };
    }

    lastSubmitTimestamp = Date.now();
    submittedFingerprints.add(fingerprint);
    const data = (await response.json().catch(() => ({}))) as { referenceId?: string };

    return {
      ok: true,
      mode: "live",
      referenceId: data.referenceId,
      whatsappUrl,
      message:
        "Your application has been submitted. Our team reviews shortlisted candidates on a rolling basis.",
    };
  } catch {
    return {
      ok: false,
      mode: "live",
      whatsappUrl,
      message: "Network error while submitting your application. Please try again.",
    };
  }
}
