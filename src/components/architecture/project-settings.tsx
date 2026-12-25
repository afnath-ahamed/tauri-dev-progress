"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import {
  projectNamePattern,
  useProjectSession,
} from "@/components/architecture/project-session";
import { useState } from "react";

const settings = [
  { label: "Desktop framework", value: "Tauri 2" },
  { label: "Frontend", value: "React" },
  { label: "Language", value: "TypeScript" },
  { label: "Backend", value: "Rust" },
  { label: "Package manager", value: "pnpm" },
  { label: "Build tool", value: "Vite" },
  { label: "Version control", value: "Git" },
  { label: "Repository", value: "Private GitHub" },
];

export function ProjectSettings() {
  const { projectName, setProjectName } = useProjectSession();
  const [description, setDescription] = useState(
    "A cross-platform desktop application built with Tauri 2, React, TypeScript, Rust, Vite, and pnpm.",
  );
  const validName = projectNamePattern.test(projectName.trim());
  const canCopy = validName && description.trim().length > 0;
  const request = [
    `Create a private GitHub repository named \`${projectName.trim() || "[PROJECT_NAME]"}\`.`,
    "",
    `Description: ${description.trim().replace(/\.+$/, "") || "[Brief project purpose, key functionality, and technology stack]"}.`,
    "",
    "Do not initialize the repository with a README, .gitignore, or license. Keep it empty for local project initialization.",
    "",
    "Return the repository URL after creation.",
  ].join("\n");

  return (
    <>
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
              <input
                className="settings-input"
                aria-label="Project name"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                aria-invalid={!validName}
                aria-describedby={!validName ? "project-name-error" : undefined}
                spellCheck={false}
                autoComplete="off"
              />
              {!validName && (
                <span id="project-name-error" className="settings-error">
                  Use letters, numbers, periods, underscores, or hyphens; start
                  with a letter or number.
                </span>
              )}
            </td>
          </tr>
          {settings.map((item) => (
            <tr key={item.label}>
              <th scope="row">{item.label}</th>
              <td>{item.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="agent-request">
        <div className="repository-request-heading">
          <h4>GitHub repository request for your agent</h4>
          <span aria-live="polite">
            {canCopy ? "Ready to copy" : "Complete both fields to copy"}
          </span>
        </div>
        <p>
          Review the project name and description, then copy this request into
          your agent.
        </p>
        <label htmlFor="repository-description">Repository description</label>
        <textarea
          id="repository-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={2}
        />
        <div className="code-card">
          <div className="code-head">
            <span className="code-lang">Plain text</span>
            <CopyButton
              text={request}
              label="Copy agent request"
              disabled={!canCopy}
            />
          </div>
          <pre className="code-body">
            <code>{request}</code>
          </pre>
        </div>
      </div>
    </>
  );
}
