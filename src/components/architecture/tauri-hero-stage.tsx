"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, BookOpen } from "lucide-react";

const highlights = [
  "WebView UI",
  "IPC Bridge",
  "Rust Core",
  "5 Targets",
] as const;

export function TauriHeroStage({ logoSrc }: { logoSrc: string }) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(36, 200, 219, 0.14), rgba(17, 24, 181, 0.06) 45%, transparent 75%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(x - 0.5);
    pointerY.set(y - 0.5);
    glowX.set(x * 100);
    glowY.set(y * 100);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
    glowX.set(50);
    glowY.set(50);
  }

  return (
    <section className="home-top" aria-label="Tauri">
      <div
        ref={stageRef}
        className="hero-stage-perspective"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          className="hero-stage-card"
          style={reduced ? undefined : { rotateX, rotateY }}
        >
          <motion.div
            className="hero-stage-glow"
            style={{ background: spotlight }}
            aria-hidden="true"
          />

          <div className="hero-stage-bar">
            <span className="hero-stage-badge">
              <span className="hero-stage-dot" aria-hidden="true" />
              TAURI 2 · DEV PORTAL
            </span>
            <nav className="hero-stage-links" aria-label="Portal shortcuts">
              <Link href="/docs/" className="hero-stage-link">
                <BookOpen size={14} aria-hidden="true" />
                Docs
              </Link>
              <Link
                href="/docs/development-progress/"
                className="hero-stage-link"
              >
                Progress
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </nav>
          </div>

          <div className="hero-stage-logo-wrap">
            <Image
              className="home-logo"
              src={logoSrc}
              alt="Tauri"
              width={432}
              height={137}
              priority
            />
          </div>

          <div className="hero-stage-footer">
            <div className="hero-stage-chips" aria-label="Core capabilities">
              {highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <span className="hero-stage-hint">
              {reduced
                ? "Interactive architecture below"
                : "Move cursor to tilt"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
