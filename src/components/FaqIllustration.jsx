// Clean flat vector illustration matching the MetaFlow blue & deep navy palette:
// a thinking student with a laptop beside a giant question mark.

export default function FaqIllustration({ className = 'w-full max-w-md' }) {
  return (
    <svg
      viewBox="0 0 520 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Student thinking next to a large question mark"
    >
      {/* Soft organic ice-blue backdrop blobs */}
      <path
        d="M270 370C230 330 245 250 305 225C365 200 445 215 470 280C490 330 465 372 420 374L270 370Z"
        fill="#E8F0FE"
      />
      <ellipse cx="225" cy="235" rx="28" ry="38" transform="rotate(-18 225 235)" fill="#F1F5FF" />

      {/* Decorative subtle blocks top-left */}
      <rect x="82" y="128" width="46" height="22" rx="4" stroke="#CBD5E1" strokeWidth="2" fill="#FFFFFF" />
      <rect x="116" y="150" width="46" height="22" rx="4" stroke="#CBD5E1" strokeWidth="2" fill="#FFFFFF" />

      {/* Giant Electric-Blue Question Mark (?) */}
      <g className="animate-float-slow">
        <path
          d="M294 148C294 102 332 72 384 72C434 72 468 100 468 145C468 184 442 206 410 222C388 233 382 246 382 268"
          stroke="#004CE8"
          strokeWidth="44"
          strokeLinecap="round"
        />
        {/* Inner highlight curve for polished depth */}
        <path
          d="M312 138C316 106 344 88 380 88"
          stroke="#60A5FA"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="382" cy="340" r="28" fill="#004CE8" />
        <circle cx="372" cy="331" r="6" fill="#93C5FD" opacity="0.65" />
      </g>

      {/* Subtle floating sparkle */}
      <path
        d="M250 112C252 121 257 126 266 128C257 130 252 135 250 144C248 135 243 130 234 128C243 126 248 121 250 112Z"
        fill="#1E6BFF"
      />

      {/* Thought bubble above the student */}
      <g>
        <circle cx="136" cy="208" r="29" fill="#DCE8FF" />
        <circle cx="124" cy="208" r="3.5" fill="#004CE8" />
        <circle cx="136" cy="208" r="3.5" fill="#004CE8" />
        <circle cx="148" cy="208" r="3.5" fill="#004CE8" />
        <circle cx="163" cy="242" r="7" fill="#DCE8FF" />
        <circle cx="174" cy="259" r="4.5" fill="#DCE8FF" />
      </g>

      {/* Ground baseline */}
      <line x1="36" y1="372" x2="484" y2="372" stroke="#061029" strokeWidth="3" strokeLinecap="round" />

      {/* Student Illustration (cross-legged, royal blue sweater, navy pants, laptop) */}
      {/* Back arm raised thinking */}
      <path
        d="M126 300C106 286 106 254 134 252L152 256"
        stroke="#004CE8"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hand touching head */}
      <circle cx="155" cy="254" r="9" fill="#F6C8A5" />

      {/* Torso (royal blue sweater) */}
      <path
        d="M118 308C120 278 148 266 178 266C208 266 232 280 238 312L242 346H116L118 308Z"
        fill="#004CE8"
      />
      {/* Sweater collar detail */}
      <path
        d="M161 268C168 279 188 279 195 268"
        stroke="#93C5FD"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Right arm resting toward laptop */}
      <path
        d="M226 286C246 300 248 324 226 334"
        stroke="#004CE8"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle cx="220" cy="334" r="9" fill="#F6C8A5" />

      {/* Neck & Head */}
      <rect x="169" y="253" width="18" height="20" rx="6" fill="#F6C8A5" />
      <circle cx="178" cy="236" r="22" fill="#F6C8A5" />
      {/* Hair (deep navy) */}
      <path
        d="M155 234C155 216 170 207 186 211C200 214 203 226 200 235C194 226 181 224 166 227C162 228 158 231 155 234Z"
        fill="#061029"
      />
      {/* Cute simple facial features */}
      <circle cx="172" cy="236" r="2" fill="#061029" />
      <circle cx="185" cy="236" r="2" fill="#061029" />
      <path
        d="M175 245C178 247 182 247 184 245"
        stroke="#061029"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Crossed legs (deep navy pants) */}
      <path
        d="M114 346C96 346 88 370 116 371H240C268 370 260 346 242 346H114Z"
        fill="#061029"
      />
      {/* Subtle shoes */}
      <ellipse cx="104" cy="368" rx="14" ry="7" fill="#172C5C" />
      <ellipse cx="252" cy="368" rx="14" ry="7" fill="#172C5C" />

      {/* Open Laptop */}
      <rect x="136" y="302" width="84" height="54" rx="7" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="2.5" />
      <rect x="130" y="354" width="96" height="8" rx="4" fill="#061029" />
      {/* Tiny emblem on laptop lid */}
      <circle cx="178" cy="329" r="7" fill="#FFFFFF" />
      <circle cx="178" cy="329" r="3" fill="#004CE8" />
    </svg>
  )
}
