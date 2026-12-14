import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { ToastProvider } from "@/app/providers/ToastProvider";
import { Accordion } from "@/components/common/Accordion";
import { ContactForm } from "@/components/forms/ContactForm";
import { resetSubmissionGuardForTests } from "@/lib/submission";
import { ProjectsPage } from "@/pages/ProjectsPage";

describe("Accordion component", () => {
  it("toggles FAQ panels accessibly", () => {
    render(
      <Accordion
        items={[
          { id: "q1", question: "First question?", answer: "First answer." },
          { id: "q2", question: "Second question?", answer: "Second answer." },
        ]}
        defaultOpenId="q1"
      />,
    );

    const btn1 = screen.getByRole("button", { name: "First question?" });
    const btn2 = screen.getByRole("button", { name: "Second question?" });

    expect(btn1).toHaveAttribute("aria-expanded", "true");
    expect(btn2).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(btn2);
    expect(btn2).toHaveAttribute("aria-expanded", "true");
    expect(btn1).toHaveAttribute("aria-expanded", "false");
  });
});

describe("ProjectsPage category filtering", () => {
  it("filters projects by category and preserves Concept/Demo labels", () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    expect(screen.getByText("BridgeCart Commerce Suite")).toBeInTheDocument();
    expect(screen.getByText("NexusFlow ERP Platform")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "E-commerce" }));
    expect(screen.getByText("BridgeCart Commerce Suite")).toBeInTheDocument();
    expect(screen.queryByText("NexusFlow ERP Platform")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("NexusFlow ERP Platform")).toBeInTheDocument();
  });
});

describe("ContactForm validation and WhatsApp direct delivery", () => {
  beforeEach(() => {
    resetSubmissionGuardForTests();
  });

  it("shows field-specific validation errors on empty submit", async () => {
    render(
      <MemoryRouter>
        <ToastProvider>
          <ContactForm />
        </ToastProvider>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: /send enquiry via whatsapp/i }));

    await waitFor(() => {
      expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter a valid work email/i)).toBeInTheDocument();
    });
  });

  it("generates a pre-filled WhatsApp URL on valid submission", async () => {
    render(
      <MemoryRouter>
        <ToastProvider>
          <ContactForm />
        </ToastProvider>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Jordan Taylor" },
    });
    fireEvent.change(screen.getByLabelText(/work email/i), {
      target: { value: "jordan@company.com" },
    });
    fireEvent.change(screen.getByLabelText(/phone \/ whatsapp/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText(/service required/i), {
      target: { value: "Web Development" },
    });
    fireEvent.change(screen.getByLabelText(/project description/i), {
      target: { value: "Looking to build a modern web application with React and TypeScript." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send enquiry via whatsapp/i }));

    await waitFor(
      () => {
        expect(
          screen.getByText(/whatsapp message ready — tap send in whatsapp/i),
        ).toBeInTheDocument();
        const waLink = screen.getByRole("link", { name: /open whatsapp to send message/i });
        expect(waLink).toHaveAttribute(
          "href",
          expect.stringContaining("https://wa.me/916350542691?text="),
        );
      },
      { timeout: 3000 },
    );
  });
});
