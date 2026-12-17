"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

export function TauriHeroStage({ logoSrc }: { logoSrc: string }) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 170, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 170, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const shadowX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const shadowY = useTransform(springY, [-0.5, 0.5], [18, -6]);
  const filter = useMotionTemplate`drop-shadow(${shadowX}px ${shadowY}px 22px rgba(28, 38, 112, 0.16))`;

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      ref={stageRef}
      className="home-top"
      aria-label="Tauri"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="home-logo-3d"
        style={reduced ? undefined : { rotateX, rotateY, filter }}
      >
        <Image
          className="home-logo"
          src={logoSrc}
          alt="Tauri"
          width={432}
          height={137}
          priority
        />
      </motion.div>
    </section>
  );
}
