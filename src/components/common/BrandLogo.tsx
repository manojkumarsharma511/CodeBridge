import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "compact" | "full";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ variant = "compact", showTagline = false, className }: BrandLogoProps) {
  if (variant === "full") {
    return (
      <div className={cn("inline-flex flex-col items-start", className)}>
        <img
          src={siteConfig.logo.fullSrc}
          alt={siteConfig.logo.alt}
          width={1024}
          height={682}
          className="h-auto w-full max-w-[320px] rounded-xl border border-[#1C3454]/80 bg-[#020817] object-contain"
        />
      </div>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#1C3454] bg-[#020817] p-0.5">
        <img
          src={siteConfig.logo.markSrc}
          alt=""
          width={570}
          height={315}
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
          Code
          <span className="bg-gradient-to-r from-[#2D8CFF] to-[#00DDF5] bg-clip-text text-transparent">
            Bridge
          </span>
        </span>
        <span className="mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#AAB7CC] uppercase">
          Solutions
        </span>
        {showTagline ? (
          <span className="mt-1 text-[11px] font-normal tracking-normal text-[#8EA2C2]">
            {siteConfig.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
