"use client";

import { useId } from "react";

const WASH_BODY_PATH =
  "M1118 30 L1122 55 L1138 74 L1157 81 L1164 104 L1242 103 L1253 92 L1309 91 L1340 74 L1368 72 L1387 99 L1408 101 L1414 111 L1440 105 L1454 127 L1460 159 L1484 156 L1489 175 L1523 177 L1526 189 L1558 212 L1552 223 L1544 215 L1529 215 L1528 231 L1545 245 L1548 259 L1563 263 L1563 274 L1518 370 L1494 372 L1489 391 L1481 376 L1468 373 L1470 349 L1437 350 L1423 365 L1423 380 L1432 387 L1429 413 L1362 422 L1357 435 L1330 450 L1299 446 L1282 456 L1277 426 L1262 425 L1252 439 L1224 444 L1221 463 L1206 477 L1122 485 L1067 458 L1052 458 L1029 471 L990 472 L959 495 L905 495 L861 512 L741 509 L737 501 L717 500 L712 492 L690 493 L681 466 L599 475 L571 489 L558 484 L496 490 L442 487 L436 470 L415 464 L408 454 L385 456 L376 475 L350 482 L347 498 L304 503 L281 499 L250 480 L210 486 L197 475 L158 476 L138 463 L134 448 L107 454 L79 419 L56 420 L53 442 L42 441 L53 424 L45 386 L36 372 L28 275 L42 245 L36 189 L45 169 L66 157 L59 136 L74 135 L78 147 L99 147 L120 121 L158 101 L200 97 L311 93 L319 102 L391 104 L428 99 L445 89 L517 92 L525 68 L548 75 L550 104 L586 104 L611 90 L626 71 L652 70 L707 77 L725 93 L731 113 L745 113 L752 105 L780 104 L833 89 L841 60 L872 44 L916 36 L954 61 L969 61 L980 55 L985 36 L990 61 L1031 68 L1048 57 L1113 51 Z";

const WASH_POOLS = [
  { cx: 1235, cy: 125, rx: 130, ry: 34, tone: "deep" },
  { cx: 1150, cy: 150, rx: 90, ry: 34, tone: "mid" },
  { cx: 1320, cy: 148, rx: 70, ry: 32, tone: "deep" },
  { cx: 1080, cy: 105, rx: 80, ry: 28, tone: "mid" },
  { cx: 1380, cy: 180, rx: 60, ry: 30, tone: "mid" },
  { cx: 640, cy: 140, rx: 110, ry: 34, tone: "soft" },
  { cx: 350, cy: 115, rx: 100, ry: 26, tone: "soft" },
  { cx: 880, cy: 90, rx: 70, ry: 20, tone: "soft" },
  { cx: 1430, cy: 250, rx: 90, ry: 46, tone: "soft" },
  { cx: 1470, cy: 300, rx: 60, ry: 40, tone: "mid" },
  { cx: 905, cy: 452, rx: 140, ry: 42, tone: "mid" },
  { cx: 955, cy: 478, rx: 75, ry: 24, tone: "deep" },
  { cx: 800, cy: 425, rx: 70, ry: 28, tone: "soft" },
  { cx: 140, cy: 430, rx: 85, ry: 28, tone: "mid" },
  { cx: 280, cy: 470, rx: 80, ry: 18, tone: "soft" },
  { cx: 1190, cy: 432, rx: 90, ry: 26, tone: "soft" },
  { cx: 75, cy: 180, rx: 45, ry: 60, tone: "soft" },
  { cx: 110, cy: 255, rx: 55, ry: 40, tone: "soft" },
  { cx: 500, cy: 190, rx: 120, ry: 36, tone: "soft" },
] as const;

const WASH_DROPS = [
  [81, 95, 6, 5, 0.55],
  [102, 102, 4, 4, 0.4],
  [526, 73, 6, 5, 0.62],
  [541, 85, 4, 3, 0.5],
  [612, 33, 6, 5, 0.6],
  [1443, 122, 10, 8, 0.42],
  [1552, 215, 7, 8, 0.6],
  [42, 351, 8, 7, 0.58],
  [1422, 396, 10, 9, 0.5],
  [1487, 386, 5, 5, 0.5],
  [1342, 466, 5, 5, 0.6],
  [1285, 448, 9, 8, 0.55],
  [48, 439, 6, 6, 0.62],
  [110, 449, 6, 5, 0.48],
] as const;

export function IntroWash() {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const edge = `${rawId}-edge`;
  const bleed = `${rawId}-bleed`;
  const blot = `${rawId}-blot`;
  const mottle = `${rawId}-mottle`;
  const grain = `${rawId}-grain`;
  const rim = `${rawId}-rim`;
  const drop = `${rawId}-drop`;
  const bodyMask = `${rawId}-body-mask`;
  const tones = {
    deep: `${rawId}-deep`,
    mid: `${rawId}-mid`,
    soft: `${rawId}-soft`,
  };

  return (
    <div className="intro-wash" aria-hidden="true">
      <svg
        className="intro-wash-art"
        viewBox="0 0 1600 535"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={edge} x="-6%" y="-10%" width="112%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.034"
              numOctaves="4"
              seed="8"
              result="edgeNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="edgeNoise"
              scale="34"
              xChannelSelector="R"
              yChannelSelector="G"
              result="edgeWobble"
            />
            <feGaussianBlur in="edgeWobble" stdDeviation="1.1" />
          </filter>

          <filter id={bleed} x="-8%" y="-14%" width="116%" height="128%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.01 0.016"
              numOctaves="3"
              seed="21"
              result="bleedNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="bleedNoise"
              scale="46"
              xChannelSelector="R"
              yChannelSelector="G"
              result="bleedWobble"
            />
            <feGaussianBlur in="bleedWobble" stdDeviation="7" />
          </filter>

          <filter id={blot} x="-40%" y="-80%" width="180%" height="260%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.022"
              numOctaves="4"
              seed="12"
              result="blotNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blotNoise"
              scale="60"
              xChannelSelector="R"
              yChannelSelector="G"
              result="blotWobble"
            />
            <feGaussianBlur in="blotWobble" stdDeviation="7" />
          </filter>

          <filter id={mottle} x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.019"
              numOctaves="4"
              seed="5"
              result="mottleNoise"
            />
            <feColorMatrix
              in="mottleNoise"
              type="matrix"
              values="0 0 0 0 0.42 0 0 0 0 0.43 0 0 0 0 0.45 0 0 0 1.7 -0.75"
              result="mottleInk"
            />
            <feComposite
              in="mottleInk"
              in2="SourceGraphic"
              operator="in"
              result="mottleClipped"
            />
            <feGaussianBlur in="mottleClipped" stdDeviation="3.2" />
          </filter>

          <filter id={grain} x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04 0.06"
              numOctaves="3"
              seed="9"
              result="grainNoise"
            />
            <feColorMatrix
              in="grainNoise"
              type="matrix"
              values="0 0 0 0 0.36 0 0 0 0 0.37 0 0 0 0 0.39 0 0 0 2 -0.95"
              result="grainInk"
            />
            <feComposite
              in="grainInk"
              in2="SourceGraphic"
              operator="in"
              result="grainClipped"
            />
            <feGaussianBlur in="grainClipped" stdDeviation="0.7" />
          </filter>

          <filter id={rim} x="-4%" y="-8%" width="108%" height="116%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.034"
              numOctaves="4"
              seed="8"
              result="rimNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="rimNoise"
              scale="34"
              xChannelSelector="R"
              yChannelSelector="G"
              result="rimWobble"
            />
            <feGaussianBlur in="rimWobble" stdDeviation="4.5" />
          </filter>

          <filter id={drop} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>

          <radialGradient id={tones.deep}>
            <stop offset="0%" stopColor="#75777b" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#a2a4a7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#c2c3c6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={tones.mid}>
            <stop offset="0%" stopColor="#93959a" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#bfc0c3" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#d2d3d5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={tones.soft}>
            <stop offset="0%" stopColor="#c6c7ca" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#dcdddf" stopOpacity="0" />
          </radialGradient>

          <mask
            id={bodyMask}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1600"
            height="535"
          >
            <path d={WASH_BODY_PATH} fill="#fff" filter={`url(#${edge})`} />
          </mask>
        </defs>

        {/* Soft bleed that sits outside the main edge. */}
        <path
          d={WASH_BODY_PATH}
          fill="#dfe0e3"
          opacity="0.45"
          filter={`url(#${bleed})`}
        />

        <g mask={`url(#${bodyMask})`}>
          <rect x="0" y="0" width="1600" height="535" fill="#f0f0f2" />
          <rect
            x="0"
            y="0"
            width="1600"
            height="535"
            fill="#000"
            filter={`url(#${mottle})`}
            opacity="0.6"
          />
          <g filter={`url(#${blot})`}>
            {WASH_POOLS.map((pool) => (
              <ellipse
                key={`${pool.cx}-${pool.cy}`}
                cx={pool.cx}
                cy={pool.cy}
                rx={pool.rx}
                ry={pool.ry}
                fill={`url(#${tones[pool.tone]})`}
              />
            ))}
          </g>
          <rect
            x="0"
            y="0"
            width="1600"
            height="535"
            fill="#000"
            filter={`url(#${grain})`}
            opacity="0.45"
          />
          <path
            d={WASH_BODY_PATH}
            fill="none"
            stroke="#7c7f84"
            strokeWidth="14"
            filter={`url(#${rim})`}
            opacity="0.42"
          />
        </g>

        <g fill="#a9aaad" filter={`url(#${drop})`}>
          {WASH_DROPS.map(([cx, cy, rx, ry, opacity]) => (
            <ellipse
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              opacity={opacity}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
