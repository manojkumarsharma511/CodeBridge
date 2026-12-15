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
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#00DDF5]/10 blur-2xl"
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
              y="22"
              width="372"
              height="216"
              rx="14"
              fill="#08152B"
              stroke="#1C3454"
              strokeWidth="1.5"
            />
            <line x1="24" y1="56" x2="396" y2="56" stroke="#1C3454" />
            <circle cx="46" cy="39" r="4.5" fill="#086BFF" />
            <circle cx="62" cy="39" r="4.5" fill="#00DDF5" />
            <rect x="84" y="31" width="180" height="16" rx="6" fill="#0B1930" stroke="#1C3454" />
            <text x="94" y="42" fill="#8FA4C4" fontSize="9" fontFamily="monospace">
              https://app.domain.com
            </text>
            <rect x="44" y="76" width="176" height="18" rx="4" fill="url(#svc-grad-web)" />
            <rect x="44" y="104" width="145" height="9" rx="4" fill="#AAB7CC" fillOpacity="0.35" />
            <rect x="44" y="121" width="120" height="9" rx="4" fill="#AAB7CC" fillOpacity="0.25" />
            <rect x="44" y="148" width="102" height="30" rx="8" fill="#086BFF" />
            <text
              x="66"
              y="167"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="600"
            >
              Get Started
            </text>
            <rect x="242" y="76" width="134" height="136" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text x="256" y="96" fill="#00DDF5" fontSize="9.5" fontFamily="monospace">
              PRERENDERED SEO
            </text>
            <path
              d="M262 162L292 126L318 148L354 108"
              stroke="#00DDF5"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <text x="256" y="196" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              React • TypeScript
            </text>
          </g>
        )}

        {variant === "ecommerce" && (
          <g>
            <rect x="24" y="22" width="230" height="216" rx="14" fill="#08152B" stroke="#1C3454" />
            <rect x="40" y="42" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="144" y="42" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="40" y="134" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="144" y="134" width="90" height="78" rx="10" fill="#0B1930" stroke="#1C3454" />
            <rect x="52" y="54" width="66" height="32" rx="6" fill="#086BFF" fillOpacity="0.22" />
            <rect x="156" y="54" width="66" height="32" rx="6" fill="#00DDF5" fillOpacity="0.18" />
            <rect
              x="270"
              y="22"
              width="126"
              height="216"
              rx="14"
              fill="#0B1930"
              stroke="#00DDF5"
              strokeOpacity="0.45"
            />
            <text x="288" y="48" fill="#00DDF5" fontSize="10" fontFamily="monospace">
              CHECKOUT
            </text>
            <rect x="288" y="68" width="90" height="36" rx="8" fill="#08152B" stroke="#1C3454" />
            <rect x="288" y="114" width="90" height="36" rx="8" fill="#08152B" stroke="#1C3454" />
            <rect x="288" y="176" width="90" height="34" rx="8" fill="url(#svc-grad-ecommerce)" />
            <text
              x="312"
              y="197"
              fill="#020817"
              fontSize="10"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="700"
            >
              Pay Now
            </text>
          </g>
        )}

        {variant === "custom" && (
          <g>
            <rect x="26" y="30" width="168" height="200" rx="14" fill="#08152B" stroke="#1C3454" />
            <text x="44" y="54" fill="#00DDF5" fontSize="9.5" fontFamily="monospace">
              CLIENT PORTAL
            </text>
            <rect x="44" y="68" width="132" height="10" rx="4" fill="#086BFF" fillOpacity="0.7" />
            <rect x="44" y="88" width="96" height="9" rx="4" fill="#1C3454" />
            <rect x="44" y="106" width="114" height="9" rx="4" fill="#1C3454" />
            <rect x="44" y="140" width="132" height="66" rx="10" fill="#0B1930" stroke="#1C3454" />
            <text x="58" y="177" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              RBAC • Workflows
            </text>
            <path d="M196 130H234" stroke="#00DDF5" strokeWidth="2.5" strokeDasharray="5 5" />
            <rect x="236" y="42" width="158" height="76" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text
              x="290"
              y="76"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="Space Grotesk, sans-serif"
            >
              Spring Boot
            </text>
            <text x="290" y="94" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              REST API Layer
            </text>
            <rect
              x="236"
              y="140"
              width="158"
              height="76"
              rx="12"
              fill="#0B1930"
              stroke="#086BFF"
              strokeOpacity="0.6"
            />
            <text
              x="290"
              y="174"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="Space Grotesk, sans-serif"
            >
              PostgreSQL
            </text>
            <text x="290" y="192" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              Audit & Ledgers
            </text>
            <circle cx="264" cy="80" r="14" fill="#086BFF" fillOpacity="0.3" stroke="#086BFF" />
            <circle cx="264" cy="178" r="14" fill="#00DDF5" fillOpacity="0.25" stroke="#00DDF5" />
          </g>
        )}

        {variant === "erp" && (
          <g>
            <rect x="28" y="26" width="364" height="208" rx="14" fill="#08152B" stroke="#1C3454" />
            <rect x="48" y="46" width="96" height="52" rx="10" fill="#0B1930" stroke="#1C3454" />
            <text
              x="64"
              y="76"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              Inventory
            </text>
            <rect
              x="162"
              y="46"
              width="96"
              height="52"
              rx="10"
              fill="#0B1930"
              stroke="#00DDF5"
              strokeOpacity="0.55"
            />
            <text
              x="176"
              y="76"
              fill="#00DDF5"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              Approvals
            </text>
            <rect x="276" y="46" width="96" height="52" rx="10" fill="#0B1930" stroke="#1C3454" />
            <text
              x="298"
              y="76"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              Billing
            </text>
            <path
              d="M96 98V124H324V98M210 98V136"
              stroke="url(#svc-grad-erp)"
              strokeWidth="2.5"
              fill="none"
            />
            <rect x="48" y="136" width="324" height="76" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text x="70" y="158" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              UNIFIED LEDGER SYNC
            </text>
            <rect x="70" y="170" width="280" height="10" rx="5" fill="#1C3454" />
            <rect x="70" y="170" width="196" height="10" rx="5" fill="url(#svc-grad-erp)" />
          </g>
        )}

        {variant === "mobile" && (
          <g>
            <rect
              x="68"
              y="20"
              width="122"
              height="220"
              rx="22"
              fill="#08152B"
              stroke="#00DDF5"
              strokeOpacity="0.65"
              strokeWidth="2"
            />
            <rect x="110" y="32" width="38" height="5" rx="2.5" fill="#1C3454" />
            <rect
              x="86"
              y="52"
              width="86"
              height="44"
              rx="10"
              fill="url(#svc-grad-mobile)"
              fillOpacity="0.22"
              stroke="#086BFF"
            />
            <text x="98" y="78" fill="#FFFFFF" fontSize="10" fontFamily="Space Grotesk, sans-serif">
              Flutter App
            </text>
            <rect x="86" y="108" width="86" height="26" rx="8" fill="#0B1930" stroke="#1C3454" />
            <rect x="86" y="144" width="86" height="26" rx="8" fill="#0B1930" stroke="#1C3454" />
            <rect x="86" y="186" width="86" height="28" rx="8" fill="#086BFF" />
            <rect x="226" y="54" width="148" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text
              x="244"
              y="82"
              fill="#00DDF5"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              iOS & Android
            </text>
            <text x="244" y="99" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              Single Dart Codebase
            </text>
            <rect x="226" y="136" width="148" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text
              x="244"
              y="164"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              Offline & Push
            </text>
            <text x="244" y="181" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              Firebase + REST Sync
            </text>
            <path
              d="M190 86H226M190 166H226"
              stroke="#00DDF5"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </g>
        )}

        {variant === "uiux" && (
          <g>
            <rect x="26" y="28" width="226" height="204" rx="14" fill="#08152B" stroke="#1C3454" />
            <circle
              cx="88"
              cy="94"
              r="34"
              fill="#086BFF"
              fillOpacity="0.25"
              stroke="#086BFF"
              strokeWidth="2"
            />
            <rect
              x="140"
              y="66"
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
            <rect x="272" y="42" width="122" height="176" rx="14" fill="#0B1930" stroke="#1C3454" />
            <circle cx="302" cy="76" r="11" fill="#086BFF" />
            <circle cx="334" cy="76" r="11" fill="#00DDF5" />
            <circle cx="366" cy="76" r="11" fill="#1C3454" />
            <text
              x="290"
              y="114"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="Space Grotesk, sans-serif"
            >
              Design Tokens
            </text>
            <text x="290" y="136" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              WCAG 2.2 AA
            </text>
            <text x="290" y="158" fill="#8FA4C4" fontSize="9.5" fontFamily="monospace">
              Figma Specs
            </text>
          </g>
        )}

        {variant === "api" && (
          <g>
            <rect x="26" y="42" width="106" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text x="48" y="80" fill="#AAB7CC" fontSize="10" fontFamily="monospace">
              STOREFRONT
            </text>
            <rect x="26" y="146" width="106" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text x="52" y="184" fill="#AAB7CC" fontSize="10" fontFamily="monospace">
              PAYMENTS
            </text>
            <rect
              x="164"
              y="86"
              width="98"
              height="84"
              rx="14"
              fill="#08152B"
              stroke="#00DDF5"
              strokeWidth="2"
            />
            <text
              x="182"
              y="132"
              fill="#FFFFFF"
              fontSize="10.5"
              fontFamily="Space Grotesk, sans-serif"
            >
              API Bridge
            </text>
            <rect x="294" y="42" width="100" height="68" rx="12" fill="#0B1930" stroke="#086BFF" />
            <text x="322" y="80" fill="#9CC7FF" fontSize="10" fontFamily="monospace">
              ERP / CRM
            </text>
            <rect x="294" y="146" width="100" height="68" rx="12" fill="#0B1930" stroke="#1C3454" />
            <text x="314" y="184" fill="#AAB7CC" fontSize="10" fontFamily="monospace">
              WEBHOOKS
            </text>
            <path
              d="M132 76L164 114M132 180L164 142M262 114L294 76M262 142L294 180"
              stroke="url(#svc-grad-api)"
              strokeWidth="2.5"
            />
          </g>
        )}

        {variant === "support" && (
          <g>
            <rect x="32" y="32" width="356" height="196" rx="14" fill="#08152B" stroke="#1C3454" />
            <path
              d="M210 64L262 84V126C262 160 238 186 210 196C182 186 158 160 158 126V84L210 64Z"
              fill="#0B1930"
              stroke="url(#svc-grad-support)"
              strokeWidth="2.5"
            />
            <path
              d="M190 128L204 142L232 112"
              stroke="#00DDF5"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <rect x="56" y="84" width="84" height="24" rx="6" fill="#0B1930" stroke="#1C3454" />
            <text x="68" y="100" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              PATCHING
            </text>
            <rect x="56" y="122" width="84" height="24" rx="6" fill="#0B1930" stroke="#1C3454" />
            <text x="72" y="138" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              BACKUPS
            </text>
            <rect x="280" y="84" width="84" height="24" rx="6" fill="#0B1930" stroke="#1C3454" />
            <text x="294" y="100" fill="#00DDF5" fontSize="9.5" fontFamily="monospace">
              VITALS QA
            </text>
            <rect x="280" y="122" width="84" height="24" rx="6" fill="#0B1930" stroke="#1C3454" />
            <text x="296" y="138" fill="#AAB7CC" fontSize="9.5" fontFamily="monospace">
              UPDATES
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
