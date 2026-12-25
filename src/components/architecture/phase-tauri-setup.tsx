"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import {
  projectNamePattern,
  useProjectSession,
  windowsPathPattern,
} from "@/components/architecture/project-session";
import { useState } from "react";
import { Pencil } from "lucide-react";

const stack = [
  { label: "Desktop framework", value: "Tauri 2" },
  { label: "Frontend", value: "React" },
  { label: "Language", value: "TypeScript" },
  { label: "Backend", value: "Rust" },
  { label: "Package manager", value: "pnpm" },
  { label: "Build tool", value: "Vite" },
];

function productNameFrom(projectName: string) {
  return projectName
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function identifierFrom(projectName: string) {
  const slug = projectName.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `com.${/^[a-z]/.test(slug) ? slug : `app${slug}`}.app`;
}

export function PhaseTauriSetup() {
  const { projectName, localDirectory } = useProjectSession();
  const [productNameOverride, setProductNameOverride] = useState<string | null>(
    null,
  );
  const [identifierOverride, setIdentifierOverride] = useState<string | null>(
    null,
  );
  const productName = productNameOverride ?? productNameFrom(projectName);
  const identifier = identifierOverride ?? identifierFrom(projectName);
  const validIdentifier = /^[a-z][a-z0-9]*(?:\.[a-z][a-z0-9]*){2,}$/.test(
    identifier.trim(),
  );
  const ready =
    projectNamePattern.test(projectName.trim()) &&
    productName.trim().length > 0 &&
    validIdentifier &&
    windowsPathPattern.test(localDirectory.trim());
  const request = [
    `Initialize ${productName.trim() || "{{product_name}}"} using Tauri 2, React, TypeScript, Rust, Vite, and pnpm inside the existing cloned GitHub repository at ${localDirectory.trim() || "{{local_directory}}"}.`,
    "",
    `Use ${identifier.trim() || "{{application_identifier}}"} as the application identifier and ${projectName.trim() || "{{project_name}}"} as the project name.`,
    "",
    "Use the official Tauri scaffolding tool, preserve any existing README and Git configuration, and avoid creating an unnecessary nested project directory. Inspect existing files before scaffolding and do not overwrite unrelated work.",
    "",
    "Install the required dependencies with pnpm and verify the generated project structure and configuration.",
    "",
    "Do not implement application features, install unrelated libraries, commit, or push changes.",
    "",
    "Execute the required commands and provide a concise summary of the completed setup, generated files, errors, and pending actions.",
  ].join("\n");

  return (
    <section
      className="phase-section tauri-phase"
      aria-labelledby="tauri-phase-title"
    >
      <span className="notes-kicker">PHASE 03</span>
      <h2 id="tauri-phase-title">Tauri 2 project initialization</h2>
      <p className="phase-lead">
        Initialize the desktop application inside the cloned repository using
        the selected stack and application identity.
      </p>
      <div className="phase-step phase-settings tauri-setup-step">
        <div className="phase-step-head">
          <span className="phase-step-number">05</span>
          <div>
            <h3>Initialization configuration</h3>
            <p>Review the product name, identifier, and cloned folder.</p>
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
            <tr>
              <th scope="row">Project name</th>
              <td>
                <div className="settings-edit-value">
                  <code className="settings-mono">{projectName}</code>
                  <a
                    className="settings-edit-link"
                    href="#phase-title"
                    aria-label="Edit project name in Phase 01"
                  >
                    <Pencil size={13} aria-hidden="true" />
                    <span>Edit in Phase 01</span>
                  </a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Product name</th>
              <td>
                <input
                  className="settings-input"
                  aria-label="Product name"
                  value={productName}
                  onChange={(event) =>
                    setProductNameOverride(event.target.value)
                  }
                />
              </td>
            </tr>
            <tr>
              <th scope="row">Application identifier</th>
              <td>
                <input
                  className="settings-input"
                  aria-label="Application identifier"
                  value={identifier}
                  onChange={(event) =>
                    setIdentifierOverride(event.target.value)
                  }
                  aria-invalid={!validIdentifier}
                  aria-describedby="identifier-help"
                  spellCheck={false}
                />
                <span id="identifier-help" className="settings-field-help">
                  Use a reverse-domain identifier such as com.example.app.
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">Cloned project folder</th>
              <td>
                <div className="settings-edit-value">
                  <code className="settings-mono tauri-folder-value">
                    {localDirectory.trim() || "Set in Phase 02"}
                  </code>
                  <a
                    className="settings-edit-link"
                    href="#repository-phase-title"
                    aria-label="Edit cloned project folder in Phase 02"
                  >
                    <Pencil size={13} aria-hidden="true" />
                    <span>Edit in Phase 02</span>
                  </a>
                </div>
              </td>
            </tr>
            {stack.map((item) => (
              <tr key={item.label}>
                <th scope="row">{item.label}</th>
                <td>{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="agent-request">
          <div className="repository-request-heading">
            <h4>Copy-ready initialization request</h4>
            <span>
              {ready ? "Ready to copy" : "Complete the configuration to copy"}
            </span>
          </div>
          <p>
            Copy this request into your agent after the repository is cloned.
          </p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">Plain text</span>
              <CopyButton
                text={request}
                label="Copy initialization request"
                disabled={!ready}
              />
            </div>
            <pre className="code-body">
              <code>{request}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
