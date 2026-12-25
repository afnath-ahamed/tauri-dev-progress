"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import {
  useProjectSession,
  windowsPathPattern,
} from "@/components/architecture/project-session";
import { useState } from "react";

const githubUrlPattern =
  /^(?:https:\/\/github\.com\/[^/\s]+\/[^/\s]+|git@github\.com:[^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/i;

export function PhaseRepository() {
  const [repositoryUrl, setRepositoryUrl] = useState("");
  const { localDirectory, setLocalDirectory } = useProjectSession();
  const validUrl = githubUrlPattern.test(repositoryUrl.trim());
  const validDirectory = windowsPathPattern.test(localDirectory.trim());
  const ready = validUrl && validDirectory;
  const request = [
    `Clone the GitHub repository ${repositoryUrl.trim() || "{{repository_url}}"} into ${localDirectory.trim() || "{{local_directory}}"} and open it in VS Code.`,
    "",
    "Verify Git availability, repository access, remote origin, active branch, latest commit, working tree status, and local project path.",
    "",
    "If the repository already exists locally, verify it instead of cloning again.",
    "",
    "Do not overwrite existing files, install dependencies, modify source code, commit, or push changes.",
    "",
    "Execute the required commands and provide a concise summary of the results, errors, and next steps.",
  ].join("\n");

  return (
    <section
      className="phase-section repository-phase"
      aria-labelledby="repository-phase-title"
    >
      <span className="notes-kicker">PHASE 02</span>
      <h2 id="repository-phase-title">GitHub repository setup and cloning</h2>
      <p className="phase-lead">
        Use the repository URL from Phase 01 and an absolute Windows folder,
        then copy the request to clone and verify.
      </p>
      <div className="phase-step repository-step">
        <div className="phase-step-head">
          <span className="phase-step-number">04</span>
          <div>
            <h3>Clone and verify the repository</h3>
            <p>Enter the destination before copying the request.</p>
          </div>
        </div>
        <div className="repository-fields">
          <div className="repository-field">
            <label htmlFor="repository-url">GitHub repository URL</label>
            <input
              id="repository-url"
              type="text"
              inputMode="url"
              placeholder="https://github.com/owner/project"
              value={repositoryUrl}
              onChange={(event) => setRepositoryUrl(event.target.value)}
              aria-invalid={repositoryUrl.length > 0 && !validUrl}
              aria-describedby="repository-url-help"
              spellCheck={false}
              autoComplete="off"
            />
            <p id="repository-url-help">
              Paste the HTTPS or SSH URL of your new repository.
            </p>
          </div>
          <div className="repository-field">
            <label htmlFor="local-directory">Local directory</label>
            <input
              id="local-directory"
              type="text"
              placeholder={"D:\\Projects\\my-tauri-app"}
              value={localDirectory}
              onChange={(event) => setLocalDirectory(event.target.value)}
              aria-invalid={localDirectory.length > 0 && !validDirectory}
              aria-describedby="local-directory-help"
              spellCheck={false}
              autoComplete="off"
            />
            <p id="local-directory-help">
              Use an absolute Windows folder path.
            </p>
          </div>
        </div>
        <div className="repository-request">
          <div className="repository-request-heading">
            <h4>Agent request</h4>
            <span>
              {ready ? "Ready to copy" : "Complete both fields to copy"}
            </span>
          </div>
          <p>
            Your agent will clone or inspect the folder and report what it
            finds.
          </p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">Plain text</span>
              <CopyButton
                text={request}
                label="Copy clone request"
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
