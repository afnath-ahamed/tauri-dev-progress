const TEAR_CUTOUT_PATH =
  "M46 116 L112 124 L178 112 L242 132 L308 94 L388 76 L444 66 L508 82 L564 114 L622 92 L704 94 L788 88 L866 96 L910 86 L944 42 L978 72 L994 126 L1046 168 L1088 212 L1038 244 L982 264 L946 306 L844 312 L782 336 L668 342 L538 348 L412 344 L318 346 L218 344 L274 298 L214 256 L148 214 L96 168 Z";

const SHEET_WITH_HOLE_PATH = `M-40 -40 H1240 V430 H-40 Z ${TEAR_CUTOUT_PATH}`;

const TOP_CURL_LEFT =
  "M218 120 C252 92 298 76 346 72 C320 88 282 106 244 126 Z";

const TOP_CURL_CENTER = "M414 70 C442 52 480 56 516 78 C486 78 456 72 426 74 Z";

const TOP_CURL_RIGHT =
  "M584 102 C614 82 652 84 686 96 C652 96 618 96 584 102 Z";

const TOP_CURL_FAR_RIGHT =
  "M914 78 C932 46 958 42 982 72 C962 68 938 72 914 78 Z";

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
          id="paper-tear-macro"
          x="-6%"
          y="-12%"
          width="112%"
          height="128%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.024 0.042"
            numOctaves="4"
            seed="19"
            result="macroNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="macroNoise"
            scale="15"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="paper-fiber-micro"
          x="-6%"
          y="-12%"
          width="112%"
          height="128%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.095 0.14"
            numOctaves="4"
            seed="31"
            result="microNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="microNoise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="paper-ao-shadow"
          x="-8%"
          y="-14%"
          width="116%"
          height="136%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.024 0.042"
            numOctaves="4"
            seed="19"
            result="shadowNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="shadowNoise"
            scale="15"
            xChannelSelector="R"
            yChannelSelector="G"
            result="tornSheet"
          />
          <feDropShadow
            in="tornSheet"
            dx="0"
            dy="14"
            stdDeviation="13"
            floodColor="#14192b"
            floodOpacity="0.24"
          />
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="3.5"
            floodColor="#101526"
            floodOpacity="0.44"
          />
        </filter>

        <filter
          id="paper-curl-shadow"
          x="-20%"
          y="-30%"
          width="140%"
          height="170%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.07 0.1"
            numOctaves="3"
            seed="13"
            result="curlNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="curlNoise"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="roughCurl"
          />
          <feDropShadow
            in="roughCurl"
            dx="0"
            dy="3"
            stdDeviation="3"
            floodColor="#14192b"
            floodOpacity="0.18"
          />
        </filter>

        <linearGradient id="paper-cavity-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e8f0" />
          <stop offset="28%" stopColor="#f3f4f8" />
          <stop offset="72%" stopColor="#f6f7fa" />
          <stop offset="100%" stopColor="#eceef5" />
        </linearGradient>

        <linearGradient id="paper-curl-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#eceef4" />
          <stop offset="100%" stopColor="#cfd4e0" />
        </linearGradient>

        <mask id="paper-cavity-mask">
          <rect x="-40" y="-40" width="1280" height="470" fill="#000000" />
          <path
            d={TEAR_CUTOUT_PATH}
            fill="#ffffff"
            filter="url(#paper-tear-macro)"
          />
        </mask>
      </defs>

      {/* 1. Smooth matte inner cavity + two-stage directional top-lip shadow */}
      <g mask="url(#paper-cavity-mask)">
        <rect
          x="-40"
          y="-40"
          width="1280"
          height="470"
          fill="url(#paper-cavity-fill)"
        />
        <path
          d={SHEET_WITH_HOLE_PATH}
          fillRule="evenodd"
          fill="#fcfcff"
          filter="url(#paper-ao-shadow)"
        />
      </g>

      {/* 2. Micro fibrous white cotton-paper torn deckle lip */}
      <path
        d={TEAR_CUTOUT_PATH}
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinejoin="round"
        filter="url(#paper-fiber-micro)"
      />

      {/* 3. Crisp thin black outer border along the torn perimeter */}
      <path
        d={TEAR_CUTOUT_PATH}
        fill="none"
        stroke="rgba(20, 24, 34, 0.72)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        filter="url(#paper-tear-macro)"
      />

      {/* 4. Subtle curled-back torn paper flaps along top rip */}
      <g filter="url(#paper-curl-shadow)">
        <path d={TOP_CURL_LEFT} fill="url(#paper-curl-grad)" />
        <path d={TOP_CURL_CENTER} fill="url(#paper-curl-grad)" />
        <path d={TOP_CURL_RIGHT} fill="url(#paper-curl-grad)" />
        <path d={TOP_CURL_FAR_RIGHT} fill="url(#paper-curl-grad)" />
      </g>
    </svg>
  );
}
