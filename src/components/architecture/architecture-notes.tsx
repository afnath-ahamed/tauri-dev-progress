"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Code2,
  LockKeyhole,
  Monitor,
  Smartphone,
  Terminal,
  Zap,
} from "lucide-react";
import { TornPaperFrame } from "./paper-tear-frame";
import { IntroWash } from "./intro-wash";

const layers = [
  {
    id: "frontend",
    label: "Frontend",
    eyebrow: "01 · INTERFACE",
    detail:
      "HTML, CSS and JavaScript render the interface inside the operating system’s WebView. Choose the frontend framework that fits your project.",
    chips: ["HTML + CSS", "TypeScript", "React or Vue"],
    icon: Code2,
  },
  {
    id: "bridge",
    label: "Tauri IPC",
    eyebrow: "02 · BRIDGE",
    detail:
      "The WebView and application core exchange messages through Tauri’s inter-process communication bridge. Commands and events connect the two sides.",
    chips: ["Commands", "Events", "Permissions"],
    icon: ArrowRight,
  },
  {
    id: "backend",
    label: "Rust core",
    eyebrow: "03 · NATIVE LOGIC",
    detail:
      "The Rust side manages application logic and accesses native capabilities. Tauri’s capability system helps control what each window or WebView may invoke.",
    chips: ["Rust", "Plugins", "Capabilities"],
    icon: Terminal,
  },
  {
    id: "system",
    label: "Operating system",
    eyebrow: "04 · PLATFORM",
    detail:
      "Tauri uses platform WebViews and native operating-system integration. Rendering and available APIs can vary across platforms.",
    chips: ["Windows", "macOS + Linux", "Android + iOS"],
    icon: Monitor,
  },
] as const;

const STEP_MS = 600;
const STEP_COUNT = layers.length * 2 - 1;

export function ArchitectureNotes() {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % STEP_COUNT);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [inView]);

  const glowIndex = Math.floor(step / 2);
  const pulseIndex = step % 2 === 1 ? (step - 1) / 2 : -1;
  const selected = layers[glowIndex];
  const Icon = selected.icon;

  function selectLayer(id: (typeof layers)[number]["id"]) {
    const index = layers.findIndex((layer) => layer.id === id);
    setStep(index * 2);
  }
  return (
    <section
      className="notes-section"
      style={{ "--step": `${STEP_MS}ms` } as CSSProperties}
      aria-labelledby="notes-title"
    >
      <div className="notes-heading">
        <div>
          <span className="notes-kicker notes-kicker-intro">INTRO</span>
          <h1 id="notes-title">
            Web experience.
            <br />
            <span>Native reach.</span>
          </h1>
        </div>
        <div className="notes-intro">
          <IntroWash />
          <p>
            Tauri is an open-source framework for building lightweight, secure,
            cross-platform applications using web technologies and Rust.
          </p>
        </div>
      </div>
      <div className="torn-sheet">
        <TornPaperFrame />
        <div className="architecture-board" ref={boardRef}>
          <div className="board-heading">
            <div>
              <span className="notes-kicker">EXPLORE THE ARCHITECTURE</span>
              <h2>Four layers, one application.</h2>
            </div>
            <span className="board-hint">Select a layer to explore</span>
          </div>
          <div
            className="layer-flow"
            role="group"
            aria-label="Tauri architecture layers"
          >
            {layers.map((layer, index) => {
              const LayerIcon = layer.icon;
              return (
                <div className="flow-item" key={layer.id}>
                  <button
                    type="button"
                    className={`layer-card ${glowIndex === index ? "is-active" : ""}`}
                    onClick={() => selectLayer(layer.id)}
                    aria-pressed={glowIndex === index}
                  >
                    <span className="layer-index">0{index + 1}</span>
                    <span className="layer-icon">
                      <LayerIcon size={24} strokeWidth={1.8} />
                    </span>
                    <strong>{layer.label}</strong>
                    <span className="layer-sub">{layer.eyebrow}</span>
                  </button>
                  {index < layers.length - 1 && (
                    <span
                      className={`flow-link ${pulseIndex === index ? "is-pulsing" : ""}`}
                      aria-hidden="true"
                    >
                      <span className="flow-pulse" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="layer-detail" aria-live="polite">
            <div className="detail-icon">
              <Icon size={26} />
            </div>
            <div>
              <span className="notes-kicker">{selected.eyebrow}</span>
              <h3>{selected.label}</h3>
              <p>{selected.detail}</p>
              <div className="detail-chips">
                {selected.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="notes-bottom">
          <div className="notes-block">
            <span className="notes-icon">
              <Smartphone size={23} />
            </span>
            <h3>One framework, five targets</h3>
            <p>
              Build for Windows, macOS, Linux, Android, and iOS from a shared
              application foundation.
            </p>
          </div>
          <div className="notes-block">
            <span className="notes-icon">
              <LockKeyhole size={23} />
            </span>
            <h3>Access with intention</h3>
            <p>
              Capabilities and permissions help define which native commands a
              window or WebView can use.
            </p>
          </div>
          <div className="notes-block">
            <span className="notes-icon">
              <Zap size={23} />
            </span>
            <h3>Built to stay lean</h3>
            <p>
              By using the system WebView instead of bundling Chromium, Tauri
              can produce smaller packages. Actual size and memory use depend on
              the app.
            </p>
          </div>
        </div>
        <p className="notes-source">
          Architecture and platform details:{" "}
          <a href="https://tauri.app/concept/architecture/">
            Tauri architecture
          </a>{" "}
          · <a href="https://tauri.app/security/capabilities/">Capabilities</a>
        </p>
      </div>
    </section>
  );
}
