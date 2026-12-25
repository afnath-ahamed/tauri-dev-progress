"use client";

import { CopyButton } from "@/components/architecture/copy-button";
import { PhaseArchitectureGuide } from "@/components/architecture/phase-architecture-guide";
import {
  projectNamePattern,
  useProjectSession,
  windowsPathPattern,
} from "@/components/architecture/project-session";
import { Pencil } from "lucide-react";

export function PhaseProjectArchitecture() {
  const { projectName, localDirectory } = useProjectSession();
  const name = projectName.trim();
  const folder = localDirectory.trim();
  const studio = name.toLowerCase() === "prompt-library-studio";
  const validName = projectNamePattern.test(name);
  const validFolder = windowsPathPattern.test(folder);
  const ready = validName && validFolder;
  const status =
    !validName && !validFolder
      ? "Complete Phases 01 and 02 to copy"
      : !validName
        ? "Check the project name in Phase 01"
        : !validFolder
          ? "Set a valid folder in Phase 02 to copy"
          : "Ready to copy";
  const request = ready
    ? `# Step 05 — Professional Local-First and Cloud-Enabled Project Architecture

Project: ${name}
Local folder: ${folder}

Act as a senior software architect and experienced Tauri 2, Rust, React, TypeScript, SQLite, PostgreSQL, and Supabase engineer.

Inspect the existing project repository and establish a professional, scalable, maintainable, secure, local-first and cloud-enabled architectural foundation.

## Technology Stack

Retain the existing Tauri 2, React, Vite, TypeScript, Rust, and pnpm stack.

Plan the architecture for Tailwind CSS v4, shadcn/ui, SQLite, SQLx, PostgreSQL, Supabase Auth, Supabase Storage, Supabase Realtime, secure credential storage, and a Rust-based synchronization engine.

Do not install or configure these future dependencies during this step unless already required by the existing project.

## Architectural Principles

Apply:

- Modular Monolith Architecture
- Feature-Based Frontend Architecture
- Domain-Oriented Modular Backend Architecture
- Layered Architecture
- Local-First Architecture
- Optional Cloud-Enabled Architecture
- Repository Pattern
- Provider Adapter Pattern
- Transactional outbox pattern
- Separation of Concerns
- Dependency Inversion where justified

Avoid unnecessary abstractions, premature optimization, microservices, and excessive boilerplate.

## Frontend Architecture

Organize the frontend around:

- \`src/app/\` — application initialization, routing, layouts, and global providers.
- \`src/features/\` — independent business functionality.
- \`src/shared/\` — reusable UI components, hooks, types, constants, utilities, and library configurations.
- \`src/infrastructure/tauri/\` — centralized, typed Tauri IPC communication and error handling.
- \`src/assets/\` — static resources.
- \`src/styles/\` — global styles and design tokens.

${studio ? "Define feature boundaries for authentication, dashboard, prompts, organization, editor, revisions, templates, playground, improvement, testing, providers, synchronization, account, settings, and backup." : "Define feature boundaries from this project’s requirements. Document optional integrations only where relevant."}

Keep feature-specific components, pages, hooks, services, stores, types, schemas, utilities, and tests within their respective features.

Establish explicit public module interfaces and prevent circular dependencies.

## Rust Backend Architecture

Organize the backend around:

- \`src-tauri/src/app/\` — application lifecycle and managed state.
- \`src-tauri/src/commands/\` — Tauri IPC entry points.
- \`src-tauri/src/modules/\` — domain-oriented business modules.
- \`src-tauri/src/infrastructure/database/\` — local SQLite persistence.
- \`src-tauri/src/infrastructure/cloud/\` — Supabase integration boundaries.
- \`src-tauri/src/infrastructure/providers/\` — AI provider adapters.
- \`src-tauri/src/infrastructure/credentials/\` — secure credential storage.
- \`src-tauri/src/infrastructure/filesystem/\` — local file operations.
- \`src-tauri/src/infrastructure/network/\` — network connectivity and HTTP utilities.
- \`src-tauri/src/shared/\` — common errors and utilities.

${studio ? "Define backend module boundaries for authentication, prompts, organization, revisions, templates, execution, improvement, testing, synchronization, account, settings, and backup." : "Define backend module boundaries from this project’s requirements. Document optional integrations only where relevant."}

Keep Tauri commands thin and separate business logic from infrastructure implementations.

## Local and Cloud Persistence Architecture

Design SQLite as the primary working database for local application functionality.

Design PostgreSQL through Supabase as the optional remote synchronization and cloud persistence layer.

Maintain clear boundaries between local repositories, remote persistence adapters, and synchronization services.

Define compatible record identifiers, ownership boundaries, schema migration strategies, record versions, synchronization metadata, and deletion tombstones.

Plan separate migration directories for SQLite and Supabase PostgreSQL.

Do not create or configure actual databases during this step.

## Synchronization Architecture

Define an independent Rust synchronization module responsible for:

- Transactional outbox processing.
- Atomic local writes with a transactional outbox for records selected for sync.
- Incremental push and pull synchronization.
- Idempotent remote operations.
- Retry and exponential backoff.
- Conflict detection and resolution.
- Deletion synchronization.
- Synchronization checkpoints.
- Connectivity recovery.
- Account-scoped synchronization.
- Manual and automatic synchronization.
- Synchronization status reporting.

Treat Supabase Realtime as an optional change notification mechanism, not a complete synchronization solution.

Document synchronization boundaries and policies without implementing the synchronization engine during this step.

## Authentication and Workspace Modes

Design the application to support:

1. Local mode without a mandatory account.
2. Optional authenticated cloud mode.
3. Migration from a local workspace to a cloud-enabled workspace.
4. Continued offline functionality after cloud synchronization is enabled.
5. Secure session management.
6. Explicit account and workspace isolation.

Keep core work available without cloud authentication.

## Security and Privacy

Establish architectural boundaries for:

- PostgreSQL Row-Level Security.
- Secure credential and session token storage.
- Least-privilege Tauri capabilities.
- HTTPS communication.
- Typed and validated IPC requests.
- Account-scoped data access.
- Secure backup and restoration.
- Structured error handling.
- Sensitive-data-safe logging.
- Explicit user opt-in for cloud sync.
- User-initiated AI execution.

Never expose database passwords, Supabase service-role keys, API credentials, or authentication tokens in frontend code, logs, Git history, or backup files.

Keep provider keys in local secure storage. Exclude them from synchronization.

## Cloud Infrastructure

Plan a root-level \`supabase/\` directory for future PostgreSQL migrations, configuration, tests, and server-side functions where necessary.

Do not initialize a live Supabase project, deploy functions, create cloud resources, or configure authentication during this architecture step.

## Engineering Requirements

- Configure consistent TypeScript and Vite path aliases.
- Preserve strict TypeScript configuration.
- Preserve existing Tauri configuration and application identifiers.
- Follow idiomatic Rust and React conventions.
- Establish consistent naming and module dependency rules.
- Preserve existing application behavior.
- Use feature-local state by default.
- Create only necessary foundational files and directories.
- Document future modules instead of generating unnecessary empty scaffolding.

## Documentation

Create or update:

- \`README.md\`
- \`docs/architecture.md\`
- \`docs/development.md\`
- \`docs/database.md\`
- \`docs/synchronization.md\`
- \`docs/security.md\`
- Architecture Decision Records where justified.

Document the complete target architecture, module boundaries, communication flow, local and cloud operating modes, persistence strategy, synchronization strategy, security model, architectural decisions, and implementation constraints.

## Scope Restrictions

This step is strictly for architectural foundation and documentation.

Do not implement business features, install UI libraries, configure databases, implement authentication, build the synchronization engine, integrate AI providers, create live cloud resources, or introduce unrelated dependencies.

Do not build the sync engine in this phase. Do not commit or push changes.

## Verification

After restructuring:

- Verify TypeScript configuration and path aliases.
- Run the frontend production build.
- Run Rust formatting and compilation checks.
- Run existing tests where available.
- Verify the Tauri desktop application launches successfully.
- Review changes for broken imports, circular dependencies, security regressions, unnecessary abstractions, and existing functionality regressions.

Do not claim successful verification for checks that could not be performed.

## Final Report

Provide:

1. Architecture implemented.
2. Actual resulting folder structure.
3. Created, modified, moved, and removed files.
4. Architectural decisions and rationale.
5. Local and cloud integration boundaries.
6. Verification commands and results.
7. Errors encountered and fixes applied.
8. Remaining issues, assumptions, and limitations.
9. Readiness for Step 06 — UI Libraries and Design System.

Execute the necessary architectural changes rather than only providing recommendations.`
    : "";
  return (
    <section
      className="phase-section architecture-phase"
      aria-labelledby="architecture-phase-title"
    >
      <span className="notes-kicker">PHASE 05</span>
      <h2 id="architecture-phase-title">
        Local-first architecture with optional cloud sync
      </h2>
      <p className="phase-lead">
        Keep core work available offline. Plan optional cloud storage and
        cross-device sync without making an account mandatory.
      </p>
      <div className="phase-step repository-step architecture-step">
        <div className="phase-step-head">
          <div>
            <h3>Project details</h3>
            <p>Review the project and folder before copying the request.</p>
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
        <PhaseArchitectureGuide projectName={projectName} />
        <div className="repository-request">
          <div className="repository-request-heading">
            <h4>14 / Copy-ready architecture request</h4>
            <span aria-live="polite">{status}</span>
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
            {ready ? (
              <pre className="code-body" tabIndex={0}>
                <code>{request}</code>
              </pre>
            ) : (
              <p className="phase-missing">
                The request will appear here once the project name and folder
                are valid.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
