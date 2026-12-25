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

const checks = [
  { name: "Git", command: "git --version" },
  { name: "Node.js", command: "node -v" },
  { name: "npm", command: "npm -v" },
  { name: "pnpm", command: "pnpm -v" },
  { name: "Rust", command: "rustc --version" },
  { name: "Cargo", command: "cargo --version" },
  { name: "Rustup", command: "rustup --version" },
  { name: "Visual Studio Code", command: "code --version" },
  {
    name: "Microsoft C++ Build Tools",
    command:
      '& "${env:ProgramFiles(x86)}\\Microsoft Visual Studio\\Installer\\vswhere.exe" -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath',
    note: "An installation path indicates that the C++ compiler component is installed. No output means it was not found by this check.",
  },
  {
    name: "Microsoft Edge WebView2 Runtime",
    command: [
      "$paths = @(",
      "    'HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\EdgeUpdate\\Clients\\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}',",
      "    'HKCU:\\SOFTWARE\\Microsoft\\EdgeUpdate\\Clients\\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'",
      ")",
      "",
      "Get-ItemProperty -Path $paths -ErrorAction SilentlyContinue | Select-Object name, pv",
    ].join("\n"),
    note: "A version in the pv column indicates a registered WebView2 Runtime. No output means these registry locations did not report one.",
  },
  {
    name: "Rust toolchain",
    command: "rustup show",
    note: "For Windows native builds, look for an active stable x86_64-pc-windows-msvc toolchain.",
  },
];

const completeVerificationCommand = [
  'Write-Host "`n===== DEVELOPMENT ENVIRONMENT CHECK =====" -ForegroundColor Cyan',
  "",
  ...checks.flatMap((check, index) => [
    `Write-Host "\`n[${String(index + 1).padStart(2, "0")}] ${check.name === "Rust toolchain" ? "Rust Toolchain" : check.name}" -ForegroundColor Yellow`,
    index === 9
      ? check.command
          .replace(
            "Select-Object name, pv",
            "Select-Object name, pv | Format-Table -AutoSize",
          )
          .replace("\n\nGet-ItemProperty", "\nGet-ItemProperty")
      : check.command,
    "",
  ]),
  'Write-Host "`n===== VERIFICATION FINISHED =====" -ForegroundColor Cyan',
].join("\n");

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
            <p>Open PowerShell and run each check separately.</p>
          </div>
        </div>
        <ol className="check-list">
          {checks.map((check, index) => (
            <li className="check-item" key={check.name}>
              <h4>
                {index + 1}. {check.name}
              </h4>
              <div className="code-card">
                <div className="code-head">
                  <span className="code-lang">
                    <Terminal size={15} aria-hidden="true" />
                    powershell
                  </span>
                  <CopyButton text={check.command} />
                </div>
                <pre className="code-body">
                  <code>{check.command}</code>
                </pre>
              </div>
              {"note" in check && <p className="check-note">{check.note}</p>}
            </li>
          ))}
        </ol>
        <div className="complete-check">
          <h4>Complete verification commands — All in one</h4>
          <p>
            Copy and paste the entire block into PowerShell to check everything
            at once.
          </p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">
                <Terminal size={15} aria-hidden="true" />
                powershell
              </span>
              <CopyButton text={completeVerificationCommand} />
            </div>
            <pre className="code-body">
              <code>{completeVerificationCommand}</code>
            </pre>
          </div>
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
