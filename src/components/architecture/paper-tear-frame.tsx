const TEAR_CUTOUT_PATH =
  "M58 134 C130 112 205 84 290 66 C355 52 405 42 448 38 C490 58 545 84 610 88 C680 92 752 70 832 68 C908 66 968 72 1018 106 C1058 134 1082 178 1086 226 C1088 266 1054 302 998 318 C928 338 840 326 760 336 C695 344 652 352 595 342 C515 328 430 332 342 322 C252 312 184 282 132 238 C92 204 68 170 58 134 Z";

const SHEET_WITH_HOLE_PATH = `M-40 -40 H1240 V430 H-40 Z ${TEAR_CUTOUT_PATH}`;

export function PaperTearFrame() {
  return (
    <svg
      className="paper-tear-overlay"
      viewBox="0 0 1200 390"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="paper-tear-edge"
          x="-6%"
          y="-10%"
          width="112%"
          height="124%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.028 0.046"
            numOctaves="4"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="paper-fiber-rim"
          x="-6%"
          y="-10%"
          width="112%"
          height="124%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06 0.095"
            numOctaves="3"
            seed="11"
            result="fiberNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="fiberNoise"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="paper-cavity-shadow"
          x="-8%"
          y="-12%"
          width="116%"
          height="130%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.028 0.046"
            numOctaves="4"
            seed="7"
            result="edgeNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="edgeNoise"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
            result="tornShape"
          />
          <feDropShadow
            in="tornShape"
            dx="0"
            dy="9"
            stdDeviation="9"
            floodColor="#161d36"
            floodOpacity="0.26"
          />
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="2.5"
            floodColor="#161d36"
            floodOpacity="0.16"
          />
        </filter>

        <linearGradient id="paper-crease-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fcfcff" />
          <stop offset="30%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f7f8fc" />
          <stop offset="80%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fcfcff" />
        </linearGradient>

        <linearGradient id="paper-fold-highlight" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
          <stop offset="35%" stopColor="rgba(22,29,54,0.022)" />
          <stop offset="65%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="100%" stopColor="rgba(22,29,54,0.02)" />
        </linearGradient>

        <pattern
          id="paper-sheet-grid"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 48 0 L 0 0 0 48"
            fill="none"
            stroke="rgba(110, 120, 138, 0.13)"
            strokeWidth="1"
          />
        </pattern>

        <mask id="paper-tear-mask">
          <rect x="-40" y="-40" width="1280" height="470" fill="#ffffff" />
          <path
            d={TEAR_CUTOUT_PATH}
            fill="#000000"
            filter="url(#paper-tear-edge)"
          />
        </mask>
      </defs>

      {/* 1. Directional cast shadow into the recessed cavity */}
      <path
        d={SHEET_WITH_HOLE_PATH}
        fillRule="evenodd"
        fill="#fcfcff"
        filter="url(#paper-cavity-shadow)"
      />

      {/* 2. Torn white fibrous paper lip along the rip contour */}
      <path
        d={TEAR_CUTOUT_PATH}
        fill="none"
        stroke="#ffffff"
        strokeWidth="9"
        strokeLinejoin="round"
        filter="url(#paper-fiber-rim)"
        transform="translate(0, 2)"
      />

      {/* 3. Outer textured graph-paper sheet with soft crease lighting */}
      <g mask="url(#paper-tear-mask)">
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="470"
          fill="url(#paper-crease-light)"
        />
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="470"
          fill="url(#paper-sheet-grid)"
        />
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="470"
          fill="url(#paper-fold-highlight)"
        />
      </g>
    </svg>
  );
}
