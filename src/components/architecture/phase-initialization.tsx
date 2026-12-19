import { CopyButton } from "@/components/architecture/copy-button";
import { ExternalLink, Link2, Terminal } from "lucide-react";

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

const checkCommands = [
  "git --version",
  "node -v",
  "npm -v",
  "pnpm -v",
  "rustc --version",
  "cargo --version",
  "rustup --version",
  "code --version",
];

const settings = [
  { label: "Project name", value: "prompt-library-studio", mono: true },
  { label: "Desktop framework", value: "Tauri 2" },
  { label: "Frontend", value: "React" },
  { label: "Language", value: "TypeScript" },
  { label: "Backend", value: "Rust" },
  { label: "Package manager", value: "pnpm" },
  { label: "Build tool", value: "Vite" },
  { label: "Version control", value: "Git" },
  { label: "Repository", value: "Private GitHub" },
];

export function PhaseInitialization() {
  return (
    <section className="phase-section" aria-labelledby="phase-title">
      <span className="notes-kicker">PHASE 01</span>
      <h2 id="phase-title">Project Initialization</h2>
      <p className="phase-lead">
        Set up the tools we need before we create the project.{" "}
        <strong>Steps 01–03</strong> cover the development prerequisites, the
        version check, and the project initialization settings for our selected
        stack on Windows.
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
      <div className="phase-step">
        <div className="phase-step-head">
          <span className="phase-step-number">02</span>
          <div>
            <h3>Check what is already installed</h3>
            <p>Open PowerShell and run these commands.</p>
          </div>
        </div>
        <div className="code-card">
          <div className="code-head">
            <span className="code-lang">
              <Terminal size={15} aria-hidden="true" />
              powershell
            </span>
            <CopyButton text={checkCommands.join("\n")} />
          </div>
          <pre className="code-body">
            <code>
              {checkCommands.map((cmd) => (
                <span className="code-line" key={cmd}>
                  {cmd}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <div className="phase-step">
        <div className="phase-step-head">
          <span className="phase-step-number">03</span>
          <div>
            <h3>Project initialization settings</h3>
            <p>
              Once the environment is ready, we will initialize the project
              using the official Tauri scaffolding tool.
              <span className="phase-chip">Tauri</span>
            </p>
          </div>
        </div>
        <table className="settings-table">
          <thead>
            <tr>
              <th scope="col">Configuration</th>
              <th scope="col">Selection</th>
            </tr>
          </thead>
          <tbody>
            {settings.map((item) => (
              <tr key={item.label}>
                <td>{item.label}</td>
                <td>
                  {item.mono ? (
                    <code className="settings-mono">{item.value}</code>
                  ) : (
                    item.value
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
