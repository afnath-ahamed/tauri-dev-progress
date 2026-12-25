"use client";

import { CopyButton } from "@/components/architecture/copy-button";

const principles = [
  ["Modular monolith", "One desktop application with clear internal modules."],
  ["Feature-first frontend", "Keep each capability's UI and state together."],
  [
    "Domain-oriented Rust",
    "Group business rules by capability, behind thin commands.",
  ],
  [
    "Local-first",
    "The working copy remains usable without an account or network.",
  ],
  ["Optional cloud", "Sync selected data only after the user enables it."],
  [
    "Repository and adapter boundaries",
    "Separate business rules from storage and external services when needed.",
  ],
  ["Transactional outbox", "Record sync work atomically with local edits."],
];

const technology = [
  [
    "Desktop and frontend",
    "Tauri 2 · React · TypeScript · Vite · pnpm",
    "Current foundation",
  ],
  [
    "Styling and UI",
    "Tailwind CSS v4 · shadcn/ui",
    "Later design-system phase",
  ],
  ["Local data", "SQLite · SQLx", "Planned persistence phase"],
  [
    "Optional cloud",
    "Supabase PostgreSQL · Auth · Storage · optional Realtime",
    "Planned only if needed",
  ],
  [
    "Sync and security",
    "Rust sync engine · OS credential store or Stronghold · RLS",
    "Future implementation",
  ],
];

const frontend = [
  ["src/app/", "Application startup, layouts, routing, and providers."],
  ["src/features/", "Feature-owned screens, components, state, and services."],
  ["src/shared/", "Code proven useful across features."],
  [
    "src/infrastructure/tauri/",
    "Typed IPC calls and frontend error translation.",
  ],
  [
    "src/assets/ and src/styles/",
    "Static resources and global visual foundations.",
  ],
];

const backend = [
  ["src-tauri/src/app/", "Lifecycle and managed state."],
  ["src-tauri/src/commands/", "Thin, validated Tauri IPC entry points."],
  ["src-tauri/src/modules/", "Business rules and use cases."],
  ["src-tauri/src/infrastructure/database/", "Future local persistence."],
  ["src-tauri/src/infrastructure/cloud/", "Future cloud client boundary."],
  [
    "src-tauri/src/infrastructure/credentials/",
    "Secure token and credential storage.",
  ],
  ["src-tauri/src/shared/", "Common errors and utilities."],
];

const dataPlacement = [
  [
    "Prompts, folders, tags, revisions, templates",
    "Local working data",
    "Selected records, when sync is enabled",
  ],
  ["Test results and execution history", "Local", "Optional, by user choice"],
  ["Preferences", "Local", "Selected non-sensitive settings"],
  ["Sync outbox", "Local only", "Never copied as user content"],
  [
    "AI keys and session tokens",
    "Secure credential storage",
    "Never synchronized as ordinary records",
  ],
];

const generalDataPlacement = [
  [
    "Primary records",
    "Local working data",
    "Selected records, if sync is enabled",
  ],
  ["Preferences", "Local", "Selected non-sensitive settings"],
  ["Sync outbox", "Local only", "Never copied as user content"],
  [
    "Secrets and session tokens",
    "Secure credential storage",
    "Never synchronized as ordinary records",
  ],
];

const syncSteps = [
  ["01", "Validate", "Rust checks the requested change."],
  [
    "02",
    "Save locally",
    "Write the record and outbox event in one SQLite transaction.",
  ],
  ["03", "Continue working", "Update the interface immediately, even offline."],
  [
    "04",
    "Synchronize",
    "When enabled, authenticated, and online, push and pull incremental changes.",
  ],
  [
    "05",
    "Reconcile",
    "Apply authorization, idempotency, retries, tombstones, checkpoints, and conflict rules.",
  ],
];

const security = [
  ["Desktop", "Least-privilege Tauri capabilities and validated IPC."],
  ["Cloud", "Account-scoped access, server validation, and PostgreSQL RLS."],
  [
    "Secrets",
    "Secure OS storage; no service-role key or database password in the app.",
  ],
  [
    "Privacy",
    "Opt-in sync, user-initiated AI, and backups without credentials.",
  ],
];

const documents = [
  ["README.md", "Project overview and setup."],
  ["docs/architecture.md", "Actual structure and module boundaries."],
  ["docs/development.md", "Conventions and verification workflow."],
  ["docs/database.md", "Planned local and optional remote persistence."],
  [
    "docs/synchronization.md",
    "Outbox, conflicts, retries, and account isolation.",
  ],
  [
    "docs/security.md",
    "Credentials, capabilities, authorization, and privacy.",
  ],
  ["docs/decisions/", "Significant architecture decisions when justified."],
];

const projectModules = [
  [
    "Prompts and organization",
    "Creation, folders, tags, search, and filtering.",
  ],
  [
    "Editor, revisions, templates",
    "Editing, history, variables, and rendering.",
  ],
  ["Playground, improvement, testing", "Optional AI execution and evaluation."],
  ["Auth, sync, account", "Optional cloud identity and cross-device data."],
  [
    "Dashboard, providers, settings, backup",
    "Workspace overview and supporting workflows.",
  ],
];

function GuideTable({
  headings,
  rows,
}: {
  headings: string[];
  rows: string[][];
}) {
  return (
    <div className="architecture-table-wrap">
      <table className="architecture-table">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th key={heading} scope="col">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={index}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const targetStructure = (projectName: string, isPromptLibrary: boolean) =>
  isPromptLibrary
    ? `${projectName}/
├── src/
│   ├── app/                      # App.tsx, routes.tsx, providers.tsx, layouts/
│   ├── features/
│   │   ├── auth/                 # optional cloud identity
│   │   ├── dashboard/            # workspace overview
│   │   ├── prompts/              # prompt lifecycle
│   │   ├── organization/         # folders, tags, search
│   │   ├── editor/
│   │   ├── revisions/
│   │   ├── templates/
│   │   ├── playground/
│   │   ├── improvement/
│   │   ├── testing/
│   │   ├── providers/
│   │   ├── sync/                  # optional cloud mode
│   │   ├── account/               # optional cloud mode
│   │   ├── settings/
│   │   └── backup/
│   ├── shared/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   └── common/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── types/
│   │   ├── constants/
│   │   └── utils/
│   ├── infrastructure/tauri/     # client.ts, errors.ts
│   ├── assets/
│   ├── styles/
│   ├── main.tsx
│   └── vite-env.d.ts
├── src-tauri/
│   ├── src/
│   │   ├── app/                  # mod.rs, state.rs
│   │   ├── commands/             # mod.rs and thin IPC commands
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── prompts/
│   │   │   ├── organization/
│   │   │   ├── revisions/
│   │   │   ├── templates/
│   │   │   ├── execution/
│   │   │   ├── improvement/
│   │   │   ├── testing/
│   │   │   ├── sync/
│   │   │   ├── account/
│   │   │   ├── settings/
│   │   │   └── backup/
│   │   ├── infrastructure/
│   │   │   ├── database/sqlite/
│   │   │   ├── cloud/supabase/    # client.rs, auth.rs, storage.rs, realtime.rs
│   │   │   ├── providers/
│   │   │   ├── credentials/
│   │   │   ├── filesystem/
│   │   │   └── network/
│   │   ├── shared/               # error.rs, utils.rs
│   │   ├── lib.rs
│   │   └── main.rs
│   ├── migrations/               # future local database migrations
│   ├── capabilities/
│   ├── icons/
│   ├── tests/
│   ├── build.rs
│   ├── Cargo.toml
│   ├── Cargo.lock
│   └── tauri.conf.json
├── supabase/                      # future cloud setup only
│   ├── migrations/
│   ├── functions/
│   ├── tests/
│   ├── config.toml
│   └── seed.sql
├── docs/
│   ├── architecture.md
│   ├── development.md
│   ├── database.md
│   ├── synchronization.md
│   ├── security.md
│   └── decisions/
├── tests/e2e/
├── public/
├── .github/workflows/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── package.json
├── pnpm-lock.yaml
├── .env.example
├── .gitignore
└── README.md`
    : `${projectName}/
├── src/
│   ├── app/                      # startup, layouts, routing when needed
│   ├── features/                 # modules derived from this project's requirements
│   ├── shared/                   # cross-feature components, hooks, types, utils
│   ├── infrastructure/tauri/     # typed IPC boundary
│   ├── assets/ and styles/
│   └── main.tsx
├── src-tauri/
│   ├── src/
│   │   ├── app/                  # lifecycle and state
│   │   ├── commands/             # IPC entry points
│   │   ├── modules/              # business domains added as needed
│   │   ├── infrastructure/       # database/, cloud/, credentials/, network/
│   │   ├── shared/
│   │   ├── lib.rs
│   │   └── main.rs
│   ├── migrations/               # local database, when configured
│   ├── capabilities/
│   └── tauri.conf.json
├── supabase/                      # remote migrations/functions, only if chosen
├── docs/                          # architecture, development, data, sync, security
├── tests/                         # tests created with working features
├── public/
├── .github/workflows/
├── package.json
└── README.md`;

export function PhaseArchitectureGuide({
  projectName,
}: {
  projectName: string;
}) {
  const isPromptLibrary = projectName.trim() === "prompt-library-studio";
  const structure = targetStructure(
    projectName.trim() || "{{project_name}}",
    isPromptLibrary,
  );

  return (
    <div className="architecture-guide">
      <div className="architecture-guide-heading">
        <span className="notes-kicker">ARCHITECTURE GUIDE</span>
        <h3>How the pieces fit together</h3>
        <p>
          A target design for the selected project. Phase 05 establishes useful
          boundaries and documentation; later phases implement the services.
        </p>
      </div>
      <div className="architecture-guide-section">
        <h4>01 / Design principles</h4>
        <GuideTable headings={["Principle", "Purpose"]} rows={principles} />
      </div>
      <div className="architecture-guide-section">
        <h4>02 / Technology by stage</h4>
        <GuideTable
          headings={["Layer", "Technology", "When"]}
          rows={technology}
        />
        <p className="architecture-guide-note">
          Supabase is a proposed cloud platform for projects that need accounts
          and sync. These services are not installed in this phase.
        </p>
      </div>
      <div className="architecture-guide-section">
        <h4>03 / System flow</h4>
        <div
          className="architecture-system-flow"
          aria-label="Application layers"
        >
          <div>
            <strong>React presentation</strong>
            <span>Screens and feature state</span>
          </div>
          <span aria-hidden="true">↓ Tauri IPC</span>
          <div>
            <strong>Rust application</strong>
            <span>Commands and domain rules</span>
          </div>
          <span aria-hidden="true">↓ Infrastructure</span>
          <div className="architecture-flow-branches">
            <div>
              <strong>Local SQLite</strong>
              <span>Primary working data · offline</span>
            </div>
            <div>
              <strong>Optional sync</strong>
              <span>Outbox → Supabase PostgreSQL</span>
            </div>
          </div>
        </div>
        <p className="architecture-guide-note">
          AI provider adapters are a separate optional integration. The frontend
          never reads the database or credentials directly.
        </p>
      </div>
      <div className="architecture-guide-section">
        <h4>04 / Target folder map</h4>
        <p>Use this as a map, not a command to create empty directories.</p>
        <div className="code-card">
          <div className="code-head">
            <span className="code-lang">Plain text</span>
            <CopyButton text={structure} label="Copy target folder map" />
          </div>
          <pre className="code-body">
            <code>{structure}</code>
          </pre>
        </div>
      </div>
      <div className="architecture-guide-section architecture-guide-pair">
        <div>
          <h4>05 / Frontend ownership</h4>
          <GuideTable headings={["Path", "Responsibility"]} rows={frontend} />
        </div>
        <div>
          <h4>06 / Rust ownership</h4>
          <GuideTable headings={["Path", "Responsibility"]} rows={backend} />
        </div>
      </div>
      <div className="architecture-guide-section">
        <h4>07 / Where data belongs</h4>
        <GuideTable
          headings={["Data", "On device", "Optional cloud"]}
          rows={isPromptLibrary ? dataPlacement : generalDataPlacement}
        />
        <p className="architecture-guide-note">
          Local and cloud schemas may differ. Record IDs, ownership, versions,
          and sync metadata must remain compatible.
        </p>
      </div>
      <div className="architecture-guide-section">
        <h4>08 / Synchronization lifecycle</h4>
        <ol className="architecture-sync-steps">
          {syncSteps.map(([number, title, detail]) => (
            <li key={number}>
              <span>{number}</span>
              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="architecture-guide-note">
          Realtime can announce remote changes, but reliable sync still needs
          reconciliation and conflict handling.
        </p>
      </div>
      <div className="architecture-guide-section">
        <h4>09 / Accounts and security</h4>
        <p>
          Launch into a local workspace without signing in. A user may later opt
          into a cloud workspace and migrate selected data without losing
          offline access. Keep each account and workspace isolated.
        </p>
        <GuideTable headings={["Boundary", "Rule"]} rows={security} />
      </div>
      {isPromptLibrary && (
        <div className="architecture-guide-section">
          <h4>10 / Prompt Library Studio examples</h4>
          <p>
            Candidate modules for this project, introduced only when their
            functionality is built. Other projects should derive modules from
            their own requirements.
          </p>
          <GuideTable
            headings={["Module group", "Responsibility"]}
            rows={projectModules}
          />
        </div>
      )}
      <div className="architecture-guide-section">
        <h4>{isPromptLibrary ? "11" : "10"} / Architecture documents</h4>
        <GuideTable headings={["Document", "Purpose"]} rows={documents} />
      </div>
    </div>
  );
}
