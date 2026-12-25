"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";

type Check = { name: string; command: string; note?: string };

const STORAGE_KEY = "tauri-dev-portal-prerequisite-checks-v1";

export function PrerequisiteChecklist({ checks }: { checks: Check[] }) {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    let saved: string[] = [];
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(stored)) {
        saved = stored.filter(
          (name): name is string =>
            typeof name === "string" &&
            checks.some((check) => check.name === name),
        );
      }
    } catch {
      // Keep the checklist usable when browser storage is unavailable.
    }
    const timer = window.setTimeout(() => setCompleted(saved), 0);
    return () => window.clearTimeout(timer);
  }, [checks]);

  const count = checks.filter((check) => completed.includes(check.name)).length;
  const next = checks.find((check) => !completed.includes(check.name));

  function toggle(name: string) {
    const updated = completed.includes(name)
      ? completed.filter((item) => item !== name)
      : [...completed, name];
    setCompleted(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Progress remains available until the page is closed.
    }
  }

  return (
    <>
      <div className="check-progress" aria-label="Prerequisite check progress">
        <div className="check-progress-heading">
          <strong>Verification progress</strong>
          <span aria-live="polite">
            {count} of {checks.length} checked
          </span>
        </div>
        <progress
          value={count}
          max={checks.length}
          aria-label="Checks completed"
        />
        <p aria-live="polite">
          {next ? `Next: ${next.name}` : "All checks marked complete."}
        </p>
      </div>
      <ol className="check-list">
        {checks.map((check, index) => {
          const checked = completed.includes(check.name);
          return (
            <li
              className={`check-item${checked ? " is-checked" : ""}`}
              key={check.name}
            >
              <div className="check-title-row">
                <h4>
                  {index + 1}. {check.name}
                </h4>
                <label className="check-toggle">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(check.name)}
                    aria-label={`Mark ${check.name} as verified`}
                  />
                  <span>Verified</span>
                </label>
              </div>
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
              {check.note && <p className="check-note">{check.note}</p>}
            </li>
          );
        })}
      </ol>
    </>
  );
}
