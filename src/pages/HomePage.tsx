import { CTASection } from "@/components/common/CTASection";
import { CareersPreview } from "@/components/home/CareersPreview";
import { DevelopmentProcess } from "@/components/home/DevelopmentProcess";
import { FAQSection } from "@/components/home/FAQSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { TechnologyStack } from "@/components/home/TechnologyStack";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesOverview />
      <FeaturedProjects />
      <TechnologyStack />
      <WhyChooseUs />
      <DevelopmentProcess />
      <CareersPreview />
      <FAQSection />
      <CTASection />
    </>
  );
}
