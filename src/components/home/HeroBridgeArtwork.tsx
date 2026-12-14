import { motion } from "motion/react";

export function HeroBridgeArtwork() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[600px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#1C3454] bg-gradient-to-b from-[#0B1930]/95 via-[#071226] to-[#020817] p-4 shadow-[0_30px_80px_-28px_rgba(8,107,255,0.4)] sm:p-6">
        {/* Subtle ambient lighting */}
        <div
          className="pointer-events-none absolute -top-16 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#00DDF5]/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-64 rounded-full bg-[#086BFF]/18 blur-3xl"
          aria-hidden="true"
        />

        {/* Top status chrome */}
        <div className="relative z-10 mb-4 flex items-center justify-between border-b border-[#1C3454]/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#086BFF]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00DDF5]" aria-hidden="true" />
            <span className="ml-1 font-mono text-[11px] text-[#AAB7CC]">
              architecture://bridge.code
            </span>
          </div>
          <span className="rounded-full border border-[#00DDF5]/35 bg-[#00DDF5]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#66EEFF]">
            IDEA → PRODUCTION
          </span>
        </div>

        {/* Original CB Bridge SVG Illustration */}
        <div className="relative z-10">
          <svg
            viewBox="0 0 640 400"
            className="h-auto w-full"
            role="img"
            aria-label="Futuristic CodeBridge digital suspension bridge connecting business ideas to production software nodes"
          >
            <defs>
              <linearGradient
                id="hero-bridge-cable"
                x1="40"
                y1="160"
                x2="600"
                y2="160"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" />
                <stop offset="50%" stopColor="#00DDF5" />
                <stop offset="100%" stopColor="#086BFF" />
              </linearGradient>
              <linearGradient
                id="hero-deck-grad"
                x1="30"
                y1="255"
                x2="610"
                y2="255"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#00DDF5" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#086BFF" stopOpacity="0.25" />
              </linearGradient>
              <linearGradient
                id="hero-tower-grad"
                x1="0"
                y1="88"
                x2="0"
                y2="265"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#7BB8FF" />
              </linearGradient>
              <linearGradient
                id="hero-cb-glow"
                x1="160"
                y1="80"
                x2="480"
                y2="300"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#00DDF5" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Perspective grid floor */}
            <g opacity="0.28" stroke="#1C3454" strokeWidth="1">
              <line x1="20" y1="335" x2="620" y2="335" />
              <line x1="60" y1="310" x2="580" y2="310" />
              <line x1="100" y1="288" x2="540" y2="288" />
              <line x1="320" y1="258" x2="80" y2="365" />
              <line x1="320" y1="258" x2="200" y2="365" />
              <line x1="320" y1="258" x2="320" y2="365" />
              <line x1="320" y1="258" x2="440" y2="365" />
              <line x1="320" y1="258" x2="560" y2="365" />
            </g>

            {/* Subtle CB Arch Echo Behind Bridge */}
            <path
              d="M275 88H212C155 88 122 128 122 190C122 252 155 292 212 292H280"
              stroke="url(#hero-cb-glow)"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M350 88H430C476 88 504 114 504 148C504 173 488 189 464 196C492 204 510 223 510 249C510 282 479 292 428 292H345"
              stroke="url(#hero-cb-glow)"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
            />

            {/* Suspension bridge vertical hanger lines */}
            <g stroke="#2B5B96" strokeWidth="1.5" opacity="0.85">
              <line x1="106" y1="226" x2="106" y2="246" />
              <line x1="142" y1="201" x2="142" y2="236" />
              <line x1="178" y1="162" x2="178" y2="229" />
              <line x1="252" y1="138" x2="252" y2="222" />
              <line x1="286" y1="156" x2="286" y2="220" />
              <line x1="320" y1="162" x2="320" y2="219" />
              <line x1="354" y1="156" x2="354" y2="220" />
              <line x1="388" y1="138" x2="388" y2="222" />
              <line x1="462" y1="162" x2="462" y2="229" />
              <line x1="498" y1="201" x2="498" y2="236" />
              <line x1="534" y1="226" x2="534" y2="246" />
            </g>

            {/* Main suspension cables */}
            <path
              d="M52 254 C 128 228, 178 164, 214 96 C 266 176, 374 176, 426 96 C 462 164, 512 228, 588 254"
              stroke="url(#hero-bridge-cable)"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Animated light trail pulse along cable */}
            <path
              d="M52 254 C 128 228, 178 164, 214 96 C 266 176, 374 176, 426 96 C 462 164, 512 228, 588 254"
              stroke="#00DDF5"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              className="animate-cb-signal"
            />

            {/* Bridge towers */}
            <g>
              <rect x="206" y="88" width="16" height="174" rx="4" fill="url(#hero-tower-grad)" />
              <rect x="202" y="122" width="24" height="6" rx="2" fill="#00DDF5" />
              <rect x="418" y="88" width="16" height="174" rx="4" fill="url(#hero-tower-grad)" />
              <rect x="414" y="122" width="24" height="6" rx="2" fill="#00DDF5" />
            </g>

            {/* Bridge curved deck / roadway */}
            <path
              d="M36 266 C 170 202, 470 202, 604 266"
              stroke="url(#hero-deck-grad)"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M56 261 C 180 212, 460 212, 584 261"
              stroke="#FFFFFF"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="8 8"
            />

            {/* Sweeping under-arch roadway connecting to foreground (matching logo) */}
            <path
              d="M242 355 C 296 312, 355 274, 418 238"
              stroke="url(#hero-bridge-cable)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />

            {/* Center code badge </> */}
            <g transform="translate(274, 240)">
              <rect
                x="0"
                y="0"
                width="92"
                height="44"
                rx="10"
                fill="#08152B"
                stroke="#00DDF5"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <path
                d="M32 14L22 22L32 30M60 14L70 22L60 30M49 11L43 33"
                stroke="#00DDF5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Left digital environment nodes (Concept / Strategy / UX) */}
            <g>
              <rect x="24" y="54" width="136" height="58" rx="12" fill="#0B1930" stroke="#1C3454" />
              <circle cx="42" cy="75" r="5" fill="#00DDF5" />
              <text
                x="55"
                y="79"
                fill="#FFFFFF"
                fontSize="11"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
              >
                Product Vision
              </text>
              <text x="42" y="98" fill="#AAB7CC" fontSize="10" fontFamily="Inter, sans-serif">
                UI/UX • Workflows
              </text>
            </g>

            {/* Right digital environment nodes (API / Cloud / Launch) */}
            <g>
              <rect
                x="480"
                y="54"
                width="136"
                height="58"
                rx="12"
                fill="#0B1930"
                stroke="#1C3454"
              />
              <circle cx="498" cy="75" r="5" fill="#086BFF" />
              <text
                x="511"
                y="79"
                fill="#FFFFFF"
                fontSize="11"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
              >
                Scalable Build
              </text>
              <text x="498" y="98" fill="#AAB7CC" fontSize="10" fontFamily="Inter, sans-serif">
                Web • Mobile • ERP
              </text>
            </g>

            {/* Floating code telemetry card */}
            <g transform="translate(24, 304)">
              <rect x="0" y="0" width="182" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
              <text x="14" y="23" fill="#00DDF5" fontSize="10.5" fontFamily="monospace">
                type Stack = "React" | "Spring"
              </text>
              <text x="14" y="43" fill="#AAB7CC" fontSize="10.5" fontFamily="monospace">
                status: "ready_to_scale"
              </text>
            </g>

            <g transform="translate(434, 304)">
              <rect x="0" y="0" width="182" height="62" rx="12" fill="#0B1930" stroke="#1C3454" />
              <text x="14" y="23" fill="#8CC5FF" fontSize="10.5" fontFamily="monospace">
                POST /api/v1/deploy
              </text>
              <text x="14" y="43" fill="#66EEFF" fontSize="10.5" fontFamily="monospace">
                200 OK • WCAG AA • SEO
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom strip summarizing real capabilities */}
        <div className="relative z-10 mt-3 grid grid-cols-3 gap-2 border-t border-[#1C3454]/80 pt-3 text-center">
          <div className="rounded-xl bg-[#08152B]/80 px-2 py-2">
            <p className="font-display text-xs font-semibold text-white sm:text-sm">Web & SaaS</p>
            <p className="mt-0.5 text-[11px] text-[#AAB7CC]">React • Next.js</p>
          </div>
          <div className="rounded-xl bg-[#08152B]/80 px-2 py-2">
            <p className="font-display text-xs font-semibold text-white sm:text-sm">Custom ERP</p>
            <p className="mt-0.5 text-[11px] text-[#AAB7CC]">Spring • SQL</p>
          </div>
          <div className="rounded-xl bg-[#08152B]/80 px-2 py-2">
            <p className="font-display text-xs font-semibold text-white sm:text-sm">Mobile Apps</p>
            <p className="mt-0.5 text-[11px] text-[#AAB7CC]">Flutter • Dart</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
