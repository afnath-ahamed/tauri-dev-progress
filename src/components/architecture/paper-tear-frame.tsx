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
          id="paper-inner-shadow"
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
            dy="8"
            stdDeviation="9"
            floodColor="#161d36"
            floodOpacity="0.28"
          />
        </filter>

        <mask id="paper-cavity-mask">
          <rect x="-40" y="-40" width="1280" height="470" fill="#000000" />
          <path
            d={TEAR_CUTOUT_PATH}
            fill="#ffffff"
            filter="url(#paper-tear-edge)"
          />
        </mask>
      </defs>

      {/* 1. Grey recessed cavity + inner shadow clipped strictly inside the tear */}
      <g mask="url(#paper-cavity-mask)">
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="470"
          fill="rgba(202, 209, 226, 0.52)"
        />
        <path
          d={SHEET_WITH_HOLE_PATH}
          fillRule="evenodd"
          fill="#fcfcff"
          filter="url(#paper-inner-shadow)"
        />
      </g>

      {/* 2. Torn white fibrous paper lip along the rip contour */}
      <path
        d={TEAR_CUTOUT_PATH}
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinejoin="round"
        filter="url(#paper-fiber-rim)"
      />
    </svg>
  );
}
