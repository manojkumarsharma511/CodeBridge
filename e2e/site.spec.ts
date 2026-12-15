import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routesToVisit = [
  "/",
  "/about",
  "/services",
  "/services/web-development",
  "/services/ecommerce-development",
  "/services/custom-software",
  "/services/erp-solutions",
  "/services/mobile-app-development",
  "/services/ui-ux-design",
  "/services/api-integration",
  "/services/maintenance-support",
  "/projects",
  "/projects/bridgecart-commerce-suite",
  "/process",
  "/technologies",
  "/careers",
  "/blog",
  "/blog/building-maintainable-web-applications-with-react-and-typescript",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/404",
];

const viewports = [
  { name: "mobile-320", width: 320, height: 640 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1280", width: 1280, height: 800 },
  { name: "desktop-1920", width: 1920, height: 1080 },
];

test.describe("CodeBridge Solutions E2E & Accessibility", () => {
  test("visits all routes without console/network errors or broken images", async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("favicon")) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    for (const route of routesToVisit) {
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.locator("h1")).toBeVisible();

      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test("navigation dropdown, mobile menu, filters, accordions, and forms work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // Desktop dropdown toggle
    await page.getByRole("button", { name: /toggle services dropdown/i }).click();
    await expect(page.getByRole("link", { name: "E-commerce Development" }).first()).toBeVisible();

    // Accordion on homepage
    const secondFaq = page.getByRole("button", {
      name: /how long does a typical website or custom application take/i,
    });
    await secondFaq.click();
    await expect(secondFaq).toHaveAttribute("aria-expanded", "true");

    // Projects filter
    await page.goto("/projects");
    await page.getByRole("button", { name: "Mobile Applications" }).click();
    await expect(page.getByText("SwiftRoute Field Companion")).toBeVisible();
    await expect(page.getByText("BridgeCart Commerce Suite")).not.toBeVisible();

    // Technologies search
    await page.goto("/technologies");
    await page.getByLabel(/search technologies/i).fill("Spring Boot");
    await expect(page.getByRole("heading", { name: "Spring Boot" })).toBeVisible();

    // Contact form validation + WhatsApp submission
    await page.goto("/contact");
    await expect(page.getByText("codebridgesolutions05@gmail.com").first()).toBeVisible();
    await page.getByRole("button", { name: /send enquiry via whatsapp/i }).click();
    await expect(page.getByText(/please enter your full name/i)).toBeVisible();

    await page.getByLabel(/full name/i).fill("Taylor Reed");
    await page.getByLabel(/work email/i).fill("taylor@example.com");
    await page.getByLabel(/phone \/ whatsapp/i).fill("+91 98765 43210");
    await page.getByLabel(/service required/i).selectOption("Web Development");
    await page
      .getByLabel(/project description/i)
      .fill("Building a customer-facing web platform with React, TypeScript, and PostgreSQL.");
    await page.getByRole("button", { name: /send enquiry via whatsapp/i }).click();
    await expect(page.getByText("WhatsApp Message Ready — Tap Send in WhatsApp")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /open whatsapp to send message/i }),
    ).toHaveAttribute("href", /https:\/\/wa\.me\/916350542691\?text=/);

    // Careers page: only Software Developer Intern hiring, Apply link scrolls to form
    await page.goto("/careers");
    await expect(
      page.getByRole("heading", { name: "Software Developer Intern", level: 2, exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: /frontend developer/i })).not.toBeVisible();
    const applyLink = page.getByRole("link", { name: /apply now/i });
    await expect(applyLink).toHaveAttribute("href", "#career-application-form");
    await applyLink.click();
    await expect(page.getByLabel(/position/i)).toHaveValue("Software Developer Intern");

    // Mobile menu check at 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: /open navigation menu/i }).click();
    await expect(page.getByRole("dialog", { name: /mobile navigation/i })).toBeVisible();
    await page.getByRole("button", { name: /close navigation menu/i }).click();
  });

  test("has zero horizontal overflow across target viewports", async ({ page }) => {
    const sampleRoutes = ["/", "/services", "/projects", "/contact"];
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of sampleRoutes) {
        await page.goto(route);
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        });
        expect(overflow, `Horizontal overflow on ${route} at ${vp.name}`).toBeLessThanOrEqual(1);
      }
    }
  });

  test("passes WCAG 2.2 AA axe-core checks on key pages", async ({ page }) => {
    const auditRoutes = ["/", "/about", "/services", "/projects", "/careers", "/contact"];
    for (const route of auditRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});
