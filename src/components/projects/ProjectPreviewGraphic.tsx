import type { ProjectItem } from "@/types";

export function ProjectPreviewGraphic({
  variant,
  title,
}: {
  variant: ProjectItem["previewVariant"];
  title: string;
}) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-[#1C3454] bg-[#061024] p-4"
      role="img"
      aria-label={`${title} interface architecture preview`}
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#00DDF5]/12 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#086BFF]/18 blur-2xl"
        aria-hidden="true"
      />

      {variant === "commerce" && (
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-[#1C3454] bg-[#0B1930]/95 p-3">
          <div className="flex items-center justify-between border-b border-[#1C3454]/80 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00DDF5]" />
              <span className="h-2 w-8 rounded bg-[#1C3454]" />
            </div>
            <div className="rounded bg-[#086BFF]/25 px-2 py-0.5 font-mono text-[10px] text-[#8CC5FF]">
              CART (3)
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 py-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex flex-col justify-between rounded-lg border border-[#1C3454] bg-[#08152B] p-2"
              >
                <div className="h-10 rounded bg-gradient-to-br from-[#086BFF]/30 to-[#00DDF5]/15" />
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-4/5 rounded bg-white/60" />
                  <div className="h-1.5 w-1/2 rounded bg-[#00DDF5]/70" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#086BFF]/15 px-2.5 py-1.5">
            <span className="text-[10px] font-medium text-[#AAB7CC]">Checkout Validation</span>
            <span className="rounded bg-[#086BFF] px-2 py-0.5 text-[10px] font-semibold text-white">
              Pay Now
            </span>
          </div>
        </div>
      )}

      {variant === "erp" && (
        <div className="relative z-10 flex h-full gap-2 rounded-xl border border-[#1C3454] bg-[#0B1930]/95 p-3">
          <div className="flex w-16 flex-col gap-2 border-r border-[#1C3454]/80 pr-2">
            <div className="h-2.5 w-10 rounded bg-[#00DDF5]/70" />
            <div className="h-2 w-12 rounded bg-[#1C3454]" />
            <div className="h-2 w-11 rounded bg-[#086BFF]/50" />
            <div className="h-2 w-12 rounded bg-[#1C3454]" />
            <div className="h-2 w-9 rounded bg-[#1C3454]" />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded-lg border border-[#1C3454] bg-[#08152B] p-2">
                <span className="block text-[9px] text-[#7F91AE]">SKUs</span>
                <span className="font-mono text-xs font-bold text-white">Ledger</span>
              </div>
              <div className="rounded-lg border border-[#1C3454] bg-[#08152B] p-2">
                <span className="block text-[9px] text-[#7F91AE]">POs</span>
                <span className="font-mono text-xs font-bold text-[#00DDF5]">Approval</span>
              </div>
              <div className="rounded-lg border border-[#1C3454] bg-[#08152B] p-2">
                <span className="block text-[9px] text-[#7F91AE]">Billing</span>
                <span className="font-mono text-xs font-bold text-[#8CC5FF]">Synced</span>
              </div>
            </div>
            <div className="space-y-1.5 rounded-lg border border-[#1C3454] bg-[#08152B] p-2">
              <div className="flex items-center justify-between text-[9px] text-[#AAB7CC]">
                <span>WH-01 → INV-402</span>
                <span className="text-[#00DDF5]">Approved</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C3454]">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#086BFF] to-[#00DDF5]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "saas" && (
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-[#1C3454] bg-[#0B1930]/95 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[#00DDF5]">WORKSPACE // SPRINT</span>
            <div className="flex -space-x-1">
              <span className="h-4 w-4 rounded-full border border-[#020817] bg-[#086BFF]" />
              <span className="h-4 w-4 rounded-full border border-[#020817] bg-[#00DDF5]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Backlog", "In Review", "Shipped"].map((col, idx) => (
              <div key={col} className="rounded-lg border border-[#1C3454] bg-[#08152B] p-2">
                <p className="mb-1.5 text-[9px] font-semibold text-[#AAB7CC]">{col}</p>
                <div className="space-y-1.5">
                  <div className="h-4 rounded bg-[#14294A]" />
                  <div
                    className={`h-4 rounded ${idx === 2 ? "bg-[#00DDF5]/25" : "bg-[#086BFF]/25"}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === "mobile" && (
        <div className="relative z-10 flex h-full items-center justify-center gap-4">
          <div className="flex h-full w-28 flex-col justify-between rounded-2xl border-2 border-[#294A75] bg-[#0B1930] p-2.5 shadow-lg">
            <div className="mx-auto h-1 w-8 rounded-full bg-[#1C3454]" />
            <div className="space-y-1.5">
              <div className="rounded-lg bg-[#086BFF]/20 p-1.5">
                <div className="h-1.5 w-12 rounded bg-[#00DDF5]" />
                <div className="mt-1 h-1 w-16 rounded bg-white/50" />
              </div>
              <div className="rounded-lg border border-[#1C3454] bg-[#08152B] p-1.5">
                <div className="h-1.5 w-14 rounded bg-white/60" />
                <div className="mt-1 h-1 w-10 rounded bg-[#7F91AE]" />
              </div>
            </div>
            <div className="h-5 rounded-lg bg-[#086BFF] text-center font-mono text-[9px] leading-5 font-semibold text-white">
              SYNC OK
            </div>
          </div>
          <div className="hidden space-y-2 sm:block">
            <div className="rounded-lg border border-[#1C3454] bg-[#0B1930] px-3 py-1.5 font-mono text-[10px] text-[#00DDF5]">
              Offline Queue Ready
            </div>
            <div className="rounded-lg border border-[#1C3454] bg-[#0B1930] px-3 py-1.5 font-mono text-[10px] text-[#AAB7CC]">
              Flutter • iOS & Android
            </div>
          </div>
        </div>
      )}

      {variant === "portal" && (
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-[#1C3454] bg-[#0B1930]/95 p-3">
          <div className="flex items-center justify-between border-b border-[#1C3454] pb-2">
            <div className="h-2.5 w-20 rounded bg-white/75" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded bg-[#1C3454]" />
              <div className="h-2 w-8 rounded bg-[#1C3454]" />
              <div className="h-2 w-10 rounded bg-[#086BFF]" />
            </div>
          </div>
          <div className="grid grid-cols-12 items-center gap-3 py-2">
            <div className="col-span-7 space-y-2">
              <div className="h-3 w-full rounded bg-white/80" />
              <div className="h-3 w-4/5 rounded bg-[#00DDF5]/70" />
              <div className="h-2 w-full rounded bg-[#AAB7CC]/40" />
            </div>
            <div className="col-span-5 h-16 rounded-lg border border-[#1C3454] bg-gradient-to-br from-[#086BFF]/30 to-[#00DDF5]/15" />
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-[#66EEFF]">
            <span>HTML Prerendered</span>
            <span>•</span>
            <span>JSON-LD</span>
          </div>
        </div>
      )}

      {variant === "analytics" && (
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-[#1C3454] bg-[#0B1930]/95 p-3">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-[#AAB7CC]">WEBHOOK PIPELINE</span>
            <span className="text-[#00DDF5]">HEALTHY</span>
          </div>
          <div className="flex items-end gap-2 px-1 pt-2">
            {[45, 70, 55, 88, 65, 92, 78].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="max-h-20 flex-1 rounded-t bg-gradient-to-t from-[#086BFF] to-[#00DDF5]"
              />
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#1C3454] pt-2 font-mono text-[10px] text-[#AAB7CC]">
            <span>Idempotent Retry</span>
            <span className="text-white">Spring Boot + SQL</span>
          </div>
        </div>
      )}
    </div>
  );
}
