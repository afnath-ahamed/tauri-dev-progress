"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import { PhaseArchitectureGuide } from "@/components/architecture/phase-architecture-guide";
import {
  projectNamePattern,
  useProjectSession,
  windowsPathPattern,
} from "@/components/architecture/project-session";
import { Pencil } from "lucide-react";

const boundaries = [
  {
    title: "Application",
    path: "src/app/",
    detail:
      "Startup, routing, layouts, and providers as the application needs them.",
  },
  {
    title: "Features",
    path: "src/features/",
    detail: "Functional modules own their UI, state, services, and tests.",
  },
  {
    title: "Shared",
    path: "src/shared/",
    detail: "Reusable UI primitives, hooks, types, and utilities only.",
  },
  {
    title: "Tauri boundary",
    path: "src/infrastructure/tauri/",
    detail: "Typed IPC calls and frontend error handling in one place.",
  },
  {
    title: "Rust application",
    path: "src-tauri/src/app/ + commands/",
    detail: "Managed state and thin, validated Tauri commands.",
  },
  {
    title: "Rust domain",
    path: "src-tauri/src/modules/",
    detail: "Business rules grouped by real capabilities.",
  },
  {
    title: "Infrastructure",
    path: "src-tauri/src/infrastructure/",
    detail:
      "Local persistence, optional cloud adapters, credentials, and files.",
  },
  {
    title: "Synchronization",
    path: "src-tauri/src/modules/sync/",
    detail:
      "Future outbox, retries, conflict handling, and account-scoped sync.",
  },
  {
    title: "Cloud platform",
    path: "supabase/",
    detail:
      "Future remote migrations and server code when cloud mode is chosen.",
  },
  {
    title: "Documentation",
    path: "docs/",
    detail: "Architecture, development conventions, and decision records.",
  },
];

export function PhaseProjectArchitecture() {
  const { projectName, localDirectory } = useProjectSession();
  const ready =
    projectNamePattern.test(projectName.trim()) &&
    windowsPathPattern.test(localDirectory.trim());
  const request = [
    `Step 05 — Configure the architecture of ${projectName.trim() || "{{project_name}}"} in the existing Tauri 2 project at ${localDirectory.trim() || "{{local_directory}}"}.`,
    "",
    "Inspect the repository and its actual requirements first. Preserve the working Tauri 2, React, TypeScript, Vite, Rust, and pnpm application, including its identifier, configuration, capabilities, and existing behavior.",
    "",
    "Establish a modular monolith with feature-based frontend modules and domain-oriented Rust modules. Keep application setup in src/app/, real features in src/features/, reusable code in src/shared/, and typed IPC access in src/infrastructure/tauri/. Keep Rust setup in src-tauri/src/app/, thin validated IPC entry points in commands/, business logic in modules/, and external integrations in infrastructure/. Introduce directories and files only when they hold working code or useful documentation.",
    "",
    "Define clear module ownership and public interfaces. Shared code must not depend on features. Avoid circular dependencies, unnecessary global state, and speculative traits or adapters. Configure TypeScript and Vite path aliases consistently if useful. Preserve strict TypeScript checks and idiomatic Rust conventions.",
    "",
    "Plan local-first operation with no account or network requirement for core work. If this project's requirements call for cross-device access, document an optional cloud mode that retains offline use. Treat SQLite and SQLx as the planned local persistence boundary and Supabase PostgreSQL, Auth, Storage, and optional Realtime as proposed remote services, not installed dependencies or an automatic commitment. Choose cloud services only after confirming project needs.",
    "",
    "For optional sync, document compatible record IDs, ownership, local and remote migrations, a transactional outbox in the same SQLite transaction as each local write, incremental push and pull, idempotency, retry with backoff, deletion tombstones, checkpoints, and explicit conflict policies that avoid silent data loss. Keep sync logic in a separate Rust module rather than in every feature. Realtime may signal changes but cannot replace reconciliation. Do not build the sync engine in this step.",
    "",
    "Plan optional guest-to-cloud migration, account-scoped data isolation, and secure session handling. Keep sensitive operations under Rust control. Use least-privilege Tauri capabilities, validated IPC, HTTPS, server-side authorization and PostgreSQL row-level security if Supabase is chosen. Keep tokens and API keys in secure OS storage; never embed service-role keys or database passwords in the desktop app or sync provider keys by default. Require user opt-in for cloud sync and user-initiated AI execution.",
    "",
    "Document the actual structure, responsibilities, dependency direction, IPC flow, security boundaries, and development workflow in docs/architecture.md and docs/development.md. Add docs/database.md, docs/synchronization.md, and docs/security.md to explain the future local and optional cloud design. Record significant decisions under docs/decisions/ when justified, and update README.md only where needed. Describe future modules without creating empty scaffolding.",
    "",
    "This step is architecture and documentation only. Do not implement business features, add UI libraries, configure databases or authentication, build sync, create cloud resources, integrate AI providers, change the design, install unrelated dependencies, commit, or push.",
    "",
    "Verify TypeScript, the frontend production build, Rust formatting and compilation, existing tests, and the Tauri desktop launch where the environment permits. Report any check that could not run as unverified; do not imply it passed. Inspect for broken imports, circular dependencies, extra files, and regressions.",
    "",
    "Report the actual final structure, files changed, architectural decisions, local and cloud boundaries, commands and results, fixes, remaining limitations, and readiness for Step 06 — UI libraries and design system configuration.",
  ].join("\n");

  return (
    <section
      className="phase-section architecture-phase"
      aria-labelledby="architecture-phase-title"
    >
      <span className="notes-kicker">PHASE 05</span>
      <h2 id="architecture-phase-title">Local-first project architecture</h2>
      <p className="phase-lead">
        Keep core work available offline. Plan optional cloud storage and
        cross-device sync without making an account mandatory.
      </p>
      <div className="phase-step repository-step architecture-step">
        <div className="phase-step-head">
          <span className="phase-step-number">07</span>
          <div>
            <h3>Define the architecture</h3>
            <p>
              One application with clear local and optional cloud boundaries.
            </p>
          </div>
        </div>
        <div className="architecture-targets">
          <div>
            <span>Project</span>
            <code>{projectName.trim() || "Set in Phase 01"}</code>
            <a className="settings-edit-link" href="#phase-title">
              <Pencil size={13} aria-hidden="true" /> Edit in Phase 01
            </a>
          </div>
          <div>
            <span>Local folder</span>
            <code>{localDirectory.trim() || "Set in Phase 02"}</code>
            <a className="settings-edit-link" href="#repository-phase-title">
              <Pencil size={13} aria-hidden="true" /> Edit in Phase 02
            </a>
          </div>
        </div>
        <div className="architecture-boundaries">
          {boundaries.map((boundary) => (
            <article key={boundary.title}>
              <h4>{boundary.title}</h4>
              <code>{boundary.path}</code>
              <p>{boundary.detail}</p>
            </article>
          ))}
        </div>
        <div className="architecture-modes">
          <article>
            <h4>Local mode</h4>
            <p>Work offline without an account. Keep data on the device.</p>
          </article>
          <article>
            <h4>Optional cloud mode</h4>
            <p>
              Sync selected data across devices when the user opts in. Preserve
              offline access.
            </p>
          </article>
          <article>
            <h4>Reliable sync</h4>
            <p>
              Plan atomic local changes, an outbox, retries, checkpoints, and
              conflict handling before implementation.
            </p>
          </article>
        </div>
        <p className="architecture-scope">
          This is a target map. Create each directory only when the application
          needs it. SQLite, Supabase, UI libraries, and provider integrations
          are planned boundaries, not setup tasks in this phase.
        </p>
        <PhaseArchitectureGuide projectName={projectName} />
        <div className="repository-request">
          <div className="repository-request-heading">
            <h4>Copy-ready architecture request</h4>
            <span aria-live="polite">
              {ready
                ? "Ready to copy"
                : "Set the project name and folder in Phases 01–02 to copy"}
            </span>
          </div>
          <p>
            Give this request to your agent after the Phase 04 launch checks
            pass.
          </p>
          <div className="code-card">
            <div className="code-head">
              <span className="code-lang">Plain text</span>
              <CopyButton
                text={request}
                label="Copy architecture request"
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
