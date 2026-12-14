import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { HeroBridgeArtwork } from "@/components/home/HeroBridgeArtwork";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-[#1C3454]/80 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
      aria-labelledby="home-hero-heading"
    >
      <div
        className="cb-grid-pattern cb-ambient-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#00DDF5]/30 bg-[#0B1930]/90 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#00DDF5] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Your Technology Partner
            </p>

            <h1
              id="home-hero-heading"
              className="mt-6 text-[clamp(2.25rem,5vw,3.85rem)] leading-[1.08] font-bold tracking-tight text-white"
            >
              Bridge Ideas.{" "}
              <span className="cb-text-gradient block sm:inline">Build Tomorrow.</span>
            </h1>

            <p className="mt-5 font-display text-lg font-medium text-[#E2ECFF] sm:text-xl">
              We Build Software That Moves Businesses Forward.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
              From innovative startups to growing businesses, we create powerful digital solutions
              that turn ideas into meaningful business outcomes.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                Explore Our Services
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#1C3454]/80 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-sm font-semibold text-white">Custom Engineering</p>
                <p className="mt-0.5 text-xs text-[#AAB7CC]">Web, Mobile & ERP Systems</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Modern Stacks</p>
                <p className="mt-0.5 text-xs text-[#AAB7CC]">React, Spring Boot, Flutter</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-sm font-semibold text-white">End-to-End Delivery</p>
                <p className="mt-0.5 text-xs text-[#AAB7CC]">Discovery to Ongoing Care</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <HeroBridgeArtwork />
          </div>
        </div>
      </Container>
    </section>
  );
}
