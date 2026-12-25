// Decorative blue & navy geometric patterns echoing the MetaFlow Technologies logo:
// flowing infinity-ribbon curves, connected node dots, and the 4-point sparkle star.

export function FlowSparkle({ className = 'w-5 h-5 text-brand-blue' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5C12.9 7.1 16.9 11.1 22.5 12C16.9 12.9 12.9 16.9 12 22.5C11.1 16.9 7.1 12.9 1.5 12C7.1 11.1 11.1 7.1 12 1.5Z" />
    </svg>
  )
}

export function HeroFlowBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none absolute inset-0 h-full w-full opacity-[0.14]"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Left electric blue flowing loop inspired by logo */}
      <path
        d="M-60 440C80 180 260 110 420 260C580 410 740 460 920 270"
        stroke="#004CE8"
        strokeWidth="36"
        strokeLinecap="round"
      />
      {/* Right deep navy crossing loop */}
      <path
        d="M280 350C470 460 660 120 860 170C1040 215 1130 330 1270 190"
        stroke="#061029"
        strokeWidth="30"
        strokeLinecap="round"
      />
      {/* Node dots */}
      <circle cx="920" cy="270" r="24" fill="#004CE8" />
      <circle cx="280" cy="350" r="20" fill="#061029" />
      <circle cx="600" cy="95" r="22" fill="#004CE8" />
      {/* 4-point sparkle star */}
      <path
        d="M600 138C605 162 618 175 642 180C618 185 605 198 600 222C595 198 582 185 558 180C582 175 595 162 600 138Z"
        fill="#004CE8"
      />
    </svg>
  )
}

export function BrandFlowMark({ className = 'w-12 h-8' }) {
  return (
    <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
      {/* Left blue ribbon */}
      <path
        d="M14 50V30C14 13 31 8 44 21L75 52C82 59 90 61 98 56"
        stroke="#004CE8"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Right navy ribbon */}
      <path
        d="M26 56C35 61 44 58 53 49L78 23C91 10 106 14 106 31V49"
        stroke="#061029"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Nodes */}
      <circle cx="14" cy="57" r="7" fill="#004CE8" />
      <circle cx="106" cy="57" r="7" fill="#061029" />
      <circle cx="60" cy="11" r="6" fill="#004CE8" />
      {/* Sparkle */}
      <path
        d="M60 22C61.5 27.5 64.5 30.5 70 32C64.5 33.5 61.5 36.5 60 42C58.5 36.5 55.5 33.5 50 32C55.5 30.5 58.5 27.5 60 22Z"
        fill="#004CE8"
      />
    </svg>
  )
}

export function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#004CE8]/40" />
      <span className="h-1.5 w-1.5 rounded-full bg-navy-900" />
      <FlowSparkle className="w-3.5 h-3.5 text-brand-blue" />
      <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#004CE8]/40" />
    </div>
  )
}
