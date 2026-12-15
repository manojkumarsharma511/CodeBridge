import { Accordion } from "@/components/common/Accordion";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeFaqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section
      className="border-t border-[#1C3454]/80 bg-[#08152B]/45 py-14 sm:py-16 lg:py-20"
      aria-labelledby="faq-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked"
              title="Clear Answers Before You Commit."
              description="Straightforward answers covering our services, timelines, pricing structure, technology selection, and post-launch support."
            />
          </div>
          <div className="lg:col-span-7">
            <Accordion items={homeFaqs} defaultOpenId={homeFaqs[0]?.id} />
          </div>
        </div>
      </Container>
    </section>
  );
}
