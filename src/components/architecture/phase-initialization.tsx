import { ExternalLink, Link2 } from "lucide-react";

const tools = [
  {
    name: "Git",
    role: "Version control",
    href: "https://git-scm.com/downloads",
  },
  {
    name: "VS Code",
    role: "Code editor",
    href: "https://code.visualstudio.com/Download",
  },
  {
    name: "Node.js (LTS)",
    role: "React development environment",
    href: "https://nodejs.org/en/download",
  },
  {
    name: "Rust + Cargo",
    role: "Native backend development",
    href: "https://rustup.rs/",
  },
  {
    name: "Microsoft C++ Build Tools",
    role: "Windows native compilation",
    href: "https://visualstudio.microsoft.com/visual-cpp-build-tools/",
  },
  {
    name: "Microsoft Edge WebView2",
    role: "Desktop UI rendering engine",
    href: "https://developer.microsoft.com/en-us/microsoft-edge/webview2/",
  },
];

export function PhaseInitialization() {
  return (
    <section className="phase-section" aria-labelledby="phase-title">
      <span className="notes-kicker">PHASE 01</span>
      <h2 id="phase-title">Project Initialization</h2>
      <p className="phase-lead">
        Set up the tools we need before we create the project.{" "}
        <strong>Step 01</strong> covers the development prerequisites for our
        selected stack on Windows.
      </p>
      <div className="phase-step">
        <div className="phase-step-head">
          <span className="phase-step-number">01</span>
          <div>
            <h3>Development prerequisites</h3>
            <p>Install these tools before you start.</p>
          </div>
        </div>
        <ul className="tool-list">
          {tools.map((tool) => (
            <li className="tool-row" key={tool.name}>
              <div className="tool-info">
                <strong>{tool.name}</strong>
                <span>{tool.role}</span>
              </div>
              <a
                className="tool-download"
                href={tool.href}
                target="_blank"
                rel="noreferrer"
              >
                Download
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="phase-note">
        <Link2 size={14} aria-hidden="true" />
        These are the required development tools for our selected stack on
        Windows.
        <span className="phase-chip">Tauri</span>
      </p>
    </section>
  );
}
