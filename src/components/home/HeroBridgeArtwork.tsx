import { motion } from "motion/react";

export function HeroBridgeArtwork() {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mx-auto w-full max-w-[600px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#1C3454] bg-gradient-to-b from-[#0A1830] via-[#071226] to-[#020817] p-4 shadow-[0_24px_64px_-28px_rgba(8,107,255,0.35)] sm:p-6">
        <div
          className="pointer-events-none absolute -top-16 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#00DDF5]/10 blur-3xl"
          aria-hidden="true"
        />

        {/* Top chrome bar */}
        <div className="relative z-10 mb-3 flex items-center justify-between border-b border-[#1C3454]/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#086BFF]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00DDF5]" aria-hidden="true" />
            <span className="ml-1 font-mono text-[11px] text-[#AAB7CC]">
              architecture://codebridge.dev
            </span>
          </div>
          <span className="rounded-full border border-[#00DDF5]/35 bg-[#00DDF5]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#66EEFF]">
            IDEA → PRODUCTION
          </span>
        </div>

        {/* Clean CB Bridge Digital Span SVG */}
        <div className="relative z-10">
          <svg
            viewBox="0 0 640 360"
            className="h-auto w-full"
            role="img"
            aria-label="CodeBridge digital suspension bridge connecting product vision to scalable software engineering"
          >
            <defs>
              <linearGradient
                id="hero-bridge-cable"
                x1="40"
                y1="150"
                x2="600"
                y2="150"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" />
                <stop offset="50%" stopColor="#00DDF5" />
                <stop offset="100%" stopColor="#086BFF" />
              </linearGradient>
              <linearGradient
                id="hero-deck-grad"
                x1="36"
                y1="245"
                x2="604"
                y2="245"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#00DDF5" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#086BFF" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient
                id="hero-tower-grad"
                x1="0"
                y1="78"
                x2="0"
                y2="255"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#7BB8FF" />
              </linearGradient>
              <linearGradient
                id="hero-cb-glow"
                x1="140"
                y1="70"
                x2="500"
                y2="290"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#086BFF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#00DDF5" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            {/* Perspective grid floor */}
            <g opacity="0.26" stroke="#1C3454" strokeWidth="1">
              <line x1="24" y1="322" x2="616" y2="322" />
              <line x1="64" y1="296" x2="576" y2="296" />
              <line x1="104" y1="272" x2="536" y2="272" />
              <line x1="320" y1="246" x2="96" y2="348" />
              <line x1="320" y1="246" x2="208" y2="348" />
              <line x1="320" y1="246" x2="320" y2="348" />
              <line x1="320" y1="246" x2="432" y2="348" />
              <line x1="320" y1="246" x2="544" y2="348" />
            </g>

            {/* Subtle CB Arch Silhouette Behind Bridge */}
            <path
              d="M275 82H214C158 82 126 120 126 180C126 240 158 278 214 278H278"
              stroke="url(#hero-cb-glow)"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M352 82H428C472 82 500 107 500 140C500 163 485 178 462 185C489 193 506 211 506 236C506 268 476 278 426 278H348"
              stroke="url(#hero-cb-glow)"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />

            {/* Suspension bridge vertical hanger lines */}
            <g stroke="#2B5B96" strokeWidth="1.5" opacity="0.85">
              <line x1="106" y1="216" x2="106" y2="236" />
              <line x1="142" y1="191" x2="142" y2="226" />
              <line x1="178" y1="152" x2="178" y2="219" />
              <line x1="252" y1="128" x2="252" y2="212" />
              <line x1="286" y1="146" x2="286" y2="210" />
              <line x1="320" y1="152" x2="320" y2="209" />
              <line x1="354" y1="146" x2="354" y2="210" />
              <line x1="388" y1="128" x2="388" y2="212" />
              <line x1="462" y1="152" x2="462" y2="219" />
              <line x1="498" y1="191" x2="498" y2="226" />
              <line x1="534" y1="216" x2="534" y2="236" />
            </g>

            {/* Main suspension cables */}
            <path
              d="M52 244 C 128 218, 178 154, 214 86 C 266 166, 374 166, 426 86 C 462 154, 512 218, 588 244"
              stroke="url(#hero-bridge-cable)"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Animated light trail pulse along cable */}
            <path
              d="M52 244 C 128 218, 178 154, 214 86 C 266 166, 374 166, 426 86 C 462 154, 512 218, 588 244"
              stroke="#00DDF5"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              className="animate-cb-signal"
            />

            {/* Bridge towers */}
            <g>
              <rect x="206" y="78" width="16" height="174" rx="4" fill="url(#hero-tower-grad)" />
              <rect x="202" y="112" width="24" height="6" rx="2" fill="#00DDF5" />
              <rect x="418" y="78" width="16" height="174" rx="4" fill="url(#hero-tower-grad)" />
              <rect x="414" y="112" width="24" height="6" rx="2" fill="#00DDF5" />
            </g>

            {/* Bridge curved deck / roadway */}
            <path
              d="M36 256 C 170 192, 470 192, 604 256"
              stroke="url(#hero-deck-grad)"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M56 251 C 180 202, 460 202, 584 251"
              stroke="#FFFFFF"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="8 8"
            />

            {/* Left & Right anchor terminal dots */}
            <circle cx="40" cy="255" r="5" fill="#086BFF" stroke="#00DDF5" strokeWidth="2" />
            <circle cx="600" cy="255" r="5" fill="#086BFF" stroke="#00DDF5" strokeWidth="2" />

            {/* Center code badge </> clearly anchored below deck */}
            <g transform="translate(274, 240)">
              <rect
                x="0"
                y="0"
                width="92"
                height="42"
                rx="10"
                fill="#08152B"
                stroke="#00DDF5"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <path
                d="M32 13L22 21L32 29M60 13L70 21L60 29M49 10L43 32"
                stroke="#00DDF5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Top-left & Top-right environment nodes cleanly positioned in open corners */}
            <g>
              <rect x="20" y="24" width="154" height="54" rx="12" fill="#0B1930" stroke="#1C3454" />
              <circle cx="38" cy="44" r="4.5" fill="#00DDF5" />
              <text
                x="50"
                y="48"
                fill="#FFFFFF"
                fontSize="11.5"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
              >
                Product Strategy
              </text>
              <text x="38" y="65" fill="#AAB7CC" fontSize="10" fontFamily="Inter, sans-serif">
                Discovery • UI/UX
              </text>
            </g>

            <g>
              <rect
                x="466"
                y="24"
                width="154"
                height="54"
                rx="12"
                fill="#0B1930"
                stroke="#1C3454"
              />
              <circle cx="484" cy="44" r="4.5" fill="#086BFF" />
              <text
                x="496"
                y="48"
                fill="#FFFFFF"
                fontSize="11.5"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
              >
                Production Launch
              </text>
              <text x="484" y="65" fill="#AAB7CC" fontSize="10" fontFamily="Inter, sans-serif">
                Web • Mobile • ERP
              </text>
            </g>

            {/* Bottom status chips */}
            <g transform="translate(20, 296)">
              <rect x="0" y="0" width="184" height="44" rx="10" fill="#0B1930" stroke="#1C3454" />
              <text x="14" y="26" fill="#00DDF5" fontSize="10.5" fontFamily="monospace">
                Type-Safe • WCAG 2.2 AA
              </text>
            </g>

            <g transform="translate(436, 296)">
              <rect x="0" y="0" width="184" height="44" rx="10" fill="#0B1930" stroke="#1C3454" />
              <text x="14" y="26" fill="#9CC7FF" fontSize="10.5" fontFamily="monospace">
                APIs • Cloud • Support
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom capability strip */}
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
