import type { ServiceItem } from "@/types";

export function ServiceIllustration({
  variant,
  title,
}: {
  variant: ServiceItem["illustrationVariant"];
  title: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#1C3454] bg-gradient-to-br from-[#0B1930] via-[#08152B] to-[#020817] p-5 shadow-xl"
      role="img"
      aria-label={`${title} technical architecture diagram`}
    >
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#00DDF5]/12 blur-2xl"
        aria-hidden="true"
      />
      <svg viewBox="0 0 420 260" className="h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient
            id={`svc-grad-${variant}`}
            x1="0"
            y1="0"
            x2="420"
            y2="260"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#086BFF" />
            <stop offset="100%" stopColor="#00DDF5" />
          </linearGradient>
        </defs>

        {variant === "web" && (
          <g>
            <rect
              x="24"
              y="24"
              width="372"
              height="212"
              rx="14"
              fill="#08152B"
              stroke="#1C3454"
              strokeWidth="1.5"
            />
            <line x1="24" y1="58" x2="396" y2="58" stroke="#1C3454" />
            <circle cx="46" cy="41" r="5" fill="#086BFF" />
            <circle cx="64" cy="41" r="5" fill="#00DDF5" />
            <rect x="88" y="34" width="160" height="14" rx="7" fill="#0B1930" stroke="#1C3454" />
            <rect x="44" y="80" width="175" height="18" rx="4" fill="url(#svc-grad-web)" />
            <rect x="44" y="108" width="145" height="10" rx="4" fill="#AAB7CC" fillOpacity="0.35" />
            <rect x="44" y="126" width="120" height="10" rx="4" fill="#AAB7CC" fillOpacity="0.25" />
            <rect x="44" y="154" width="96" height="30" rx="8" fill="#086BFF" />
            <rect x="244" y="78" width="132" height="132" rx="12" fill="#0B1930" stroke="#1C3454" />
            <path
              d="M266 164L296 122L322 146L354 106"
              stroke="#00DDF5"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {variant === "ecommerce" && (
          <g>
            <rect x="24" y="24" width="230" height="212" rx="14" fill="#08152B" stroke="#1C3454" />
            <rect x="40" y="44" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="144" y="44" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="40" y="136" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="144" y="136" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect
              x="270"
              y="24"
              width="126"
              height="212"
              rx="14"
              fill="#0B1930"
              stroke="#00DDF5"
              strokeOpacity="0.45"
            />
            <rect x="288" y="48" width="90" height="14" rx="4" fill="#00DDF5" fillOpacity="0.7" />
            <rect x="288" y="80" width="90" height="36" rx="8" fill="#08152B" stroke="#1C3454" />
            <rect x="288" y="126" width="90" height="36" rx="8" fill="#08152B" stroke="#1C3454" />
            <rect x="288" y="182" width="90" height="32" rx="8" fill="url(#svc-grad-ecommerce)" />
          </g>
        )}

        {variant === "custom" && (
          <g>
            <rect x="28" y="34" width="164" height="192" rx="14" fill="#08152B" stroke="#1C3454" />
            <rect x="46" y="56" width="128" height="12" rx="4" fill="#00DDF5" fillOpacity="0.8" />
            <rect x="46" y="82" width="96" height="10" rx="4" fill="#1C3454" />
            <rect x="46" y="102" width="114" height="10" rx="4" fill="#086BFF" fillOpacity="0.7" />
            <rect x="46" y="122" width="84" height="10" rx="4" fill="#1C3454" />
            <rect x="46" y="152" width="128" height="52" rx="10" fill="#0B1930" stroke="#1C3454" />
            <path d="M196 130H234" stroke="#00DDF5" strokeWidth="2.5" strokeDasharray="5 5" />
            <rect x="236" y="44" width="156" height="76" rx="12" fill="#0B1930" stroke="#1C3454" />
            <rect
              x="236"
              y="140"
              width="156"
              height="76"
              rx="12"
              fill="#0B1930"
              stroke="#086BFF"
              strokeOpacity="0.6"
            />
            <circle cx="264" cy="82" r="14" fill="#086BFF" fillOpacity="0.3" stroke="#086BFF" />
            <circle cx="264" cy="178" r="14" fill="#00DDF5" fillOpacity="0.25" stroke="#00DDF5" />
          </g>
        )}

        {variant === "erp" && (
          <g>
            <rect x="30" y="28" width="360" height="204" rx="14" fill="#08152B" stroke="#1C3454" />
            <rect x="48" y="48" width="96" height="52" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect
              x="162"
              y="48"
              width="96"
              height="52"
              rx="10"
              fill="#0B1930"
              stroke="#00DDF5"
              strokeOpacity="0.5"
            />
            <rect x="276" y="48" width="96" height="52" rx="10" fill="#0B1930" stroke="#1C3454" />
            <path
              d="M96 100V126H324V100M210 100V138"
              stroke="url(#svc-grad-erp)"
              strokeWidth="2.5"
              fill="none"
            />
            <rect x="48" y="138" width="324" height="74" rx="12" fill="#0B1930" stroke="#1C3454" />
            <rect x="70" y="160" width="280" height="10" rx="5" fill="#1C3454" />
            <rect x="70" y="160" width="196" height="10" rx="5" fill="url(#svc-grad-erp)" />
            <rect x="70" y="182" width="160" height="10" rx="5" fill="#AAB7CC" fillOpacity="0.3" />
          </g>
        )}

        {variant === "mobile" && (
          <g>
            <rect
              x="72"
              y="22"
              width="118"
              height="216"
              rx="22"
              fill="#08152B"
              stroke="#00DDF5"
              strokeOpacity="0.65"
              strokeWidth="2"
            />
            <rect x="112" y="34" width="38" height="5" rx="2.5" fill="#1C3454" />
            <rect
              x="88"
              y="54"
              width="86"
              height="44"
              rx="10"
              fill="url(#svc-grad-mobile)"
              fillOpacity="0.25"
              stroke="#086BFF"
            />
            <rect x="88" y="110" width="86" height="26" rx="8" fill="#0B1930" stroke="#1C3454" />
            <rect x="88" y="146" width="86" height="26" rx="8" fill="#0B1930" stroke="#1C3454" />
            <rect x="88" y="188" width="86" height="28" rx="8" fill="#086BFF" />
            <rect x="228" y="56" width="144" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
            <rect x="228" y="138" width="144" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
            <path
              d="M190 88H228M190 168H228"
              stroke="#00DDF5"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </g>
        )}

        {variant === "uiux" && (
          <g>
            <rect x="28" y="30" width="224" height="200" rx="14" fill="#08152B" stroke="#1C3454" />
            <circle
              cx="88"
              cy="96"
              r="34"
              fill="#086BFF"
              fillOpacity="0.25"
              stroke="#086BFF"
              strokeWidth="2"
            />
            <rect
              x="140"
              y="68"
              width="88"
              height="56"
              rx="10"
              fill="#00DDF5"
              fillOpacity="0.16"
              stroke="#00DDF5"
              strokeWidth="2"
            />
            <rect x="52" y="148" width="176" height="16" rx="6" fill="#0B1930" stroke="#1C3454" />
            <rect x="52" y="176" width="120" height="28" rx="8" fill="url(#svc-grad-uiux)" />
            <rect x="272" y="44" width="120" height="172" rx="14" fill="#0B1930" stroke="#1C3454" />
            <circle cx="304" cy="78" r="12" fill="#086BFF" />
            <circle cx="336" cy="78" r="12" fill="#00DDF5" />
            <circle cx="368" cy="78" r="12" fill="#1C3454" />
            <rect x="292" y="114" width="80" height="12" rx="4" fill="#FFFFFF" fillOpacity="0.7" />
            <rect x="292" y="138" width="64" height="10" rx="4" fill="#AAB7CC" fillOpacity="0.4" />
            <rect x="292" y="160" width="76" height="10" rx="4" fill="#AAB7CC" fillOpacity="0.3" />
          </g>
        )}

        {variant === "api" && (
          <g>
            <rect x="28" y="44" width="104" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <rect x="28" y="148" width="104" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <rect
              x="166"
              y="88"
              width="96"
              height="84"
              rx="14"
              fill="#08152B"
              stroke="#00DDF5"
              strokeWidth="2"
            />
            <rect x="294" y="44" width="100" height="68" rx="12" fill="#0B1930" stroke="#086BFF" />
            <rect x="294" y="148" width="100" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <path
              d="M132 78L166 116M132 182L166 144M262 116L294 78M262 144L294 182"
              stroke="url(#svc-grad-api)"
              strokeWidth="2.5"
            />
            <circle cx="214" cy="130" r="16" fill="#00DDF5" fillOpacity="0.2" stroke="#00DDF5" />
          </g>
        )}

        {variant === "support" && (
          <g>
            <rect x="34" y="34" width="352" height="192" rx="14" fill="#08152B" stroke="#1C3454" />
            <path
              d="M210 66L262 86V128C262 162 238 188 210 198C182 188 158 162 158 128V86L210 66Z"
              fill="#0B1930"
              stroke="url(#svc-grad-support)"
              strokeWidth="2.5"
            />
            <path
              d="M190 130L204 144L232 114"
              stroke="#00DDF5"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <rect x="60" y="86" width="76" height="16" rx="5" fill="#0B1930" stroke="#1C3454" />
            <rect x="60" y="118" width="76" height="16" rx="5" fill="#0B1930" stroke="#1C3454" />
            <rect x="284" y="86" width="76" height="16" rx="5" fill="#0B1930" stroke="#1C3454" />
            <rect x="284" y="118" width="76" height="16" rx="5" fill="#0B1930" stroke="#1C3454" />
          </g>
        )}
      </svg>
    </div>
  );
}
