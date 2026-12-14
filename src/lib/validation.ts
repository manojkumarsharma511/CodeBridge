import { z } from "zod";

const phoneRegex = /^[+\d][\d\s().-]{6,19}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(24, "Phone number is too long.")
    .regex(
      phoneRegex,
      "Please enter a valid phone or WhatsApp number (digits, +, spaces, or dashes).",
    ),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  serviceRequired: z.string().trim().min(1, "Please select the service you are looking for."),
  budgetRange: z.string().trim().optional().or(z.literal("")),
  projectDescription: z
    .string()
    .trim()
    .min(
      20,
      "Please share at least 20 characters describing your goals, timeline, or requirements.",
    )
    .max(3000, "Project description must be 3000 characters or fewer."),
  websiteTrap: z.string().max(0, "Spam detection triggered.").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const careerFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(24, "Phone number is too long.")
    .regex(phoneRegex, "Please enter a valid phone number."),
  position: z.string().trim().min(1, "Please select a role or track."),
  skills: z
    .string()
    .trim()
    .min(3, "Please list your core technical skills or tools.")
    .max(400, "Skills summary must be 400 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please include a brief note (at least 20 characters) about your experience or goals.")
    .max(2500, "Message must be 2500 characters or fewer."),
  websiteTrap: z.string().max(0, "Spam detection triggered.").optional().or(z.literal("")),
});

export type CareerFormValues = z.infer<typeof careerFormSchema>;

export function validateResumeFile(file: File | null | undefined): string | null {
  if (!file) {
    return "Please attach your resume (PDF, DOC, or DOCX, max 5 MB).";
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return "Resume file size must be 5 MB or smaller.";
  }
  const hasValidExt = /\.(pdf|docx?)$/i.test(file.name);
  if (!ACCEPTED_RESUME_TYPES.includes(file.type) && !hasValidExt) {
    return "Please upload a PDF, DOC, or DOCX file.";
  }
  return null;
}
