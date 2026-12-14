import type { ReactNode } from "react";
import { JsonLd } from "@/components/common/JsonLd";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { buildOrganizationJsonLd } from "@/lib/seo";

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#020817] text-white">
      <a href="#main-content" className="cb-skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <JsonLd data={buildOrganizationJsonLd()} />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
