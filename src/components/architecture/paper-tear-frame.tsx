"use client";

import { useEffect, useId, useRef, useState } from "react";

const TEAR_CUTOUT_PATH =
  "M46 116 L112 124 L178 112 L242 132 L308 94 L388 76 L444 66 L508 82 L564 114 L622 92 L704 94 L788 88 L866 96 L910 86 L944 42 L978 72 L994 126 L1046 168 L1088 212 L1038 244 L982 264 L946 306 L844 312 L782 336 L668 342 L538 348 L412 344 L318 346 L218 344 L274 298 L214 256 L148 214 L96 168 Z";

type Frame = { x: number; y: number; width: number; height: number };

function PaperTearArt({
  uid,
  viewBox,
  className,
  frame,
  cutoutPath,
  scale,
}: {
  uid: string;
  viewBox: string;
  className: string;
  frame: Frame;
  cutoutPath: string;
  scale: number;
}) {
  const macroId = `${uid}-tear-macro`;
  const shadowId = `${uid}-ao-shadow`;
  const fillId = `${uid}-cavity-fill`;
  const maskId = `${uid}-cavity-mask`;
  const sheetPath = `M${frame.x} ${frame.y} H${frame.x + frame.width} V${frame.y + frame.height} H${frame.x} Z ${cutoutPath}`;

  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id={macroId}
          filterUnits="userSpaceOnUse"
          x={frame.x}
          y={frame.y}
          width={frame.width}
          height={frame.height}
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
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id={shadowId}
          filterUnits="userSpaceOnUse"
          x={frame.x}
          y={frame.y}
          width={frame.width}
          height={frame.height}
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
            scale={scale}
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

        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e8f0" />
          <stop offset="28%" stopColor="#f3f4f8" />
          <stop offset="72%" stopColor="#f6f7fa" />
          <stop offset="100%" stopColor="#eceef5" />
        </linearGradient>

        <mask id={maskId}>
          <rect
            x={frame.x}
            y={frame.y}
            width={frame.width}
            height={frame.height}
            fill="#000000"
          />
          <path d={cutoutPath} fill="#ffffff" filter={`url(#${macroId})`} />
        </mask>
      </defs>

      {/* 1. Smooth matte inner cavity + pixel-locked directional top-lip shadow */}
      <g mask={`url(#${maskId})`}>
        <rect
          x={frame.x}
          y={frame.y}
          width={frame.width}
          height={frame.height}
          fill={`url(#${fillId})`}
        />
        <path
          d={sheetPath}
          fillRule="evenodd"
          fill="#fcfcff"
          filter={`url(#${shadowId})`}
        />
      </g>

      {/* 2. Pixel-locked white cotton-paper torn deckle lip */}
      <path
        d={cutoutPath}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinejoin="round"
        filter={`url(#${macroId})`}
      />

      {/* 3. Pixel-locked thin grey outer border along the exact torn edge */}
      <path
        d={cutoutPath}
        fill="none"
        stroke="rgba(105, 115, 136, 0.55)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        filter={`url(#${macroId})`}
      />
    </svg>
  );
}

export function PaperTearFrame() {
  return (
    <PaperTearArt
      uid="paper"
      viewBox="0 0 1200 390"
      className="paper-tear-overlay"
      frame={{ x: -40, y: -40, width: 1280, height: 470 }}
      cutoutPath={TEAR_CUTOUT_PATH}
      scale={15}
    />
  );
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createTornRectPath(width: number, height: number) {
  const k = Math.max(0.55, Math.min(1, width / 900));
  const rand = mulberry32(41);
  const inset = 26 * k;
  const drift = (rand() - 0.5) * 8 * k;
  const corners: [number, number][] = [
    [inset + drift, inset + drift],
    [width - inset - drift, inset + drift],
    [width - inset - drift, height - inset - drift],
    [inset + drift, height - inset - drift],
  ];
  const ring: [number, number][] = [];

  for (let index = 0; index < corners.length; index++) {
    const from = corners[index];
    const to = corners[(index + 1) % corners.length];
    ring.push(from);
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.hypot(dx, dy);
    const count = Math.max(2, Math.round(length / (58 * k)));
    const nx = -dy / length;
    const ny = dx / length;
    for (let step = 1; step < count; step++) {
      const t = step / count;
      const wave = (rand() * 2 - 1) * 5 * k;
      const notch =
        rand() < 0.18 ? (rand() < 0.5 ? -1 : 1) * (3 + rand() * 4) * k : 0;
      const offset = wave + notch;
      ring.push([
        from[0] + dx * t + nx * offset,
        from[1] + dy * t + ny * offset,
      ]);
    }
  }

  const path =
    ring
      .map(
        ([x, y], index) =>
          `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`,
      )
      .join(" ") + " Z";

  return { path, scale: 15 * k };
}

export function TornPaperFrame() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const update = () => {
      const next = {
        width: Math.round(host.clientWidth),
        height: Math.round(host.clientHeight),
      };
      setSize((current) =>
        current.width === next.width && current.height === next.height
          ? current
          : next,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const ready = size.width >= 160 && size.height >= 160;
  const torn = ready ? createTornRectPath(size.width, size.height) : null;

  return (
    <div ref={hostRef} className="torn-paper-frame" aria-hidden="true">
      {torn && (
        <PaperTearArt
          uid={uid}
          className="torn-paper-frame-art"
          viewBox={`0 0 ${size.width} ${size.height}`}
          frame={{ x: 0, y: 0, width: size.width, height: size.height }}
          cutoutPath={torn.path}
          scale={torn.scale}
        />
      )}
    </div>
  );
}
