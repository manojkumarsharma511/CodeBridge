import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="cb-grid-pattern cb-ambient-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <Container className="relative z-10 text-center">
        <div className="mx-auto max-w-xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-[#00DDF5]/35 bg-[#0B1930] shadow-xl">
            <Compass className="h-9 w-9 text-[#00DDF5]" aria-hidden="true" />
          </div>

          <p className="mt-6 font-mono text-sm font-semibold tracking-[0.2em] text-[#00DDF5] uppercase">
            Error 404 • Route Not Found
          </p>

          <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-tight font-bold text-white">
            This Bridge Span Doesn't Exist Yet.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
            The page you requested may have been moved, renamed, or mistyped. Let's get you back on
            solid ground.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Button to="/" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return Home
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
