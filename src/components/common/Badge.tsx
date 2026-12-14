import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "cyan" | "blue" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "border-[#1C3454] bg-[#0B1930] text-[#AAB7CC]",
    cyan: "border-[#00DDF5]/35 bg-[#00DDF5]/10 text-[#66EEFF]",
    blue: "border-[#086BFF]/40 bg-[#086BFF]/15 text-[#9CC7FF]",
    outline: "border-[#1C3454] bg-transparent text-[#AAB7CC]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
