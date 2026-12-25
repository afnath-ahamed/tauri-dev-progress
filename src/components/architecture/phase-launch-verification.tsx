"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import {
  useProjectSession,
  windowsPathPattern,
} from "@/components/architecture/project-session";
import { Pencil, Terminal } from "lucide-react";

const checks = [
  {
    command: "pnpm tauri info",
    purpose: "Confirm the Tauri toolchain and environment.",
  },
  { command: "pnpm build", purpose: "Verify the frontend production build." },
  {
    command: "pnpm tauri dev",
    purpose: "Compile Rust and confirm the desktop window opens.",
  },
];

export function PhaseLaunchVerification() {
  const { localDirectory } = useProjectSession();
  const ready = windowsPathPattern.test(localDirectory.trim());
  const manualCommand = `Set-Location -LiteralPath '${(localDirectory.trim() || "{{local_directory}}").replace(/'/g, "''")}'\npnpm tauri dev`;
  const request = [
    `Verify the initialized Tauri 2 project in ${localDirectory.trim() || "{{local_directory}}"} by running pnpm tauri info, pnpm build, and pnpm tauri dev.`,
    "",
    "Ensure the frontend builds successfully, the Rust backend compiles, and the desktop application window opens correctly. Close the development process cleanly after checking the window.",
    "",
    "Fix only initialization-related errors. Do not implement features, install unrelated dependencies, commit, or push changes.",
    "",
    "Provide a concise verification report with the result of each command, any errors and fixes, and remaining issues. If the desktop window cannot be observed, report launch verification as incomplete.",
  ].join("\n");

  return (
    <section
      className="phase-section launch-phase"
      aria-labelledby="launch-phase-title"
    >
      <span className="notes-kicker">PHASE 04</span>
      <h2 id="launch-phase-title">Verify desktop application launch</h2>
      <p className="phase-lead">
        Check the Tauri environment, build the frontend, and confirm the desktop
        window opens.
      </p>
      <div className="phase-step repository-step launch-step">
        <div className="phase-step-head">
          <span className="phase-step-number">06</span>
          <div>
            <h3>Run the launch checks</h3>
            <p>
              Use the cloned folder from Phase 02 after initialization is
              complete.
            </p>
          </div>
        </div>
        <div className="launch-target">
          <span>Project folder</span>
          <code>{localDirectory.trim() || "Set the folder in Phase 02"}</code>
          <a
            className="settings-edit-link"
            href="#repository-phase-title"
            aria-label="Edit project folder in Phase 02"
          >
            <Pencil size={13} aria-hidden="true" />
            Edit in Phase 02
          </a>
        </div>
        <ol className="launch-checks">
          {checks.map((check, index) => (
            <li key={check.command}>
              <span className="launch-check-number">0{index + 1}</span>
              <code>{check.command}</code>
              <p>{check.purpose}</p>
            </li>
          ))}
        </ol>
        <div className="repository-request">
          <div className="repository-request-heading">
            <h4>Copy-ready verification request</h4>
            <span aria-live="polite">
              {ready ? "Ready to copy" : "Set the folder in Phase 02 to copy"}
            </span>
          </div>
          <p>
            Ask your agent to run the checks locally and report what it
            observes.
          </p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">Plain text</span>
              <CopyButton
                text={request}
                label="Copy verification request"
                disabled={!ready}
              />
            </div>
            <pre className="code-body">
              <code>{request}</code>
            </pre>
          </div>
        </div>
        <div className="launch-manual">
          <h4>Launch it yourself</h4>
          <p>From the cloned project folder, run:</p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">
                <Terminal size={15} aria-hidden="true" />
                powershell
              </span>
              <CopyButton
                text={manualCommand}
                label="Copy launch commands"
                disabled={!ready}
              />
            </div>
            <pre className="code-body">
              <code>{manualCommand}</code>
            </pre>
          </div>
          <p>
            This starts Vite, compiles the Rust backend, and opens the desktop
            app.
          </p>
          <p>
            To stop, press <kbd>Ctrl+C</kbd> in the terminal and confirm with{" "}
            <kbd>Y</kbd> if prompted.
          </p>
        </div>
      </div>
    </section>
  );
}
