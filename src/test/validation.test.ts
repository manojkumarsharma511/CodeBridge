import { describe, expect, it } from "vitest";
import { careerFormSchema, contactFormSchema, validateResumeFile } from "@/lib/validation";

describe("contactFormSchema", () => {
  it("accepts a valid enquiry payload", () => {
    const result = contactFormSchema.safeParse({
      fullName: "Alex Morgan",
      workEmail: "alex@example.com",
      phone: "+1 555 234 5678",
      companyName: "Northwind Retail",
      serviceRequired: "Web Development",
      budgetRange: "$7,500 – $20,000",
      projectDescription: "We need a fast, SEO-ready website and customer portal for our store.",
      websiteTrap: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email, short description, and filled honeypot", () => {
    const result = contactFormSchema.safeParse({
      fullName: "A",
      workEmail: "invalid-email",
      phone: "123",
      serviceRequired: "",
      projectDescription: "Too short",
      websiteTrap: "bot-filled",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("fullName");
      expect(fields).toContain("workEmail");
      expect(fields).toContain("phone");
      expect(fields).toContain("serviceRequired");
      expect(fields).toContain("projectDescription");
      expect(fields).toContain("websiteTrap");
    }
  });
});

describe("careerFormSchema & validateResumeFile", () => {
  it("validates career fields and resume file constraints", () => {
    const valid = careerFormSchema.safeParse({
      fullName: "Samira Patel",
      email: "samira@example.com",
      phone: "+1 555 987 6543",
      position: "Frontend Developer (React & TypeScript)",
      skills: "React, TypeScript, Tailwind CSS",
      message: "Sharing my portfolio and interest in building accessible web applications.",
      websiteTrap: "",
    });
    expect(valid.success).toBe(true);

    const pdf = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
    expect(validateResumeFile(pdf)).toBeNull();

    const exe = new File(["binary"], "malware.exe", { type: "application/octet-stream" });
    expect(validateResumeFile(exe)).toContain("PDF, DOC, or DOCX");
    expect(validateResumeFile(null)).toContain("Please attach your resume");
  });
});
