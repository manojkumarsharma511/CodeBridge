import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#00DDF5] uppercase">
          <span
            className="h-px w-5 bg-gradient-to-r from-[#086BFF] to-[#00DDF5]"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white">
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#AAB7CC] sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
