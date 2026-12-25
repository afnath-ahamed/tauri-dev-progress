"use client";

import { CopyButton } from "@/components/architecture/copy-button";

const principles = [
  [
    "Modular Monolith",
    "Maintain a modular, independently deployable desktop application",
  ],
  ["Feature-Based Architecture", "Organize frontend functionality"],
  ["Domain-Oriented Modular Architecture", "Organize backend business modules"],
  [
    "Layered Architecture",
    "Separate business logic, communication and infrastructure",
  ],
  ["Local-First Architecture", "Support full offline functionality"],
  [
    "Cloud-Enabled Architecture",
    "Support optional online storage and synchronization",
  ],
  [
    "Repository Pattern",
    "Separate business logic from persistence implementations",
  ],
  ["Adapter Pattern", "Support different AI and cloud service providers"],
  ["Outbox Pattern", "Track local changes awaiting cloud synchronization"],
  ["Dependency Inversion", "Reduce infrastructure coupling"],
  ["Separation of Concerns", "Maintain clear module responsibilities"],
];
const technology = [
  ["Desktop framework", "Tauri 2", "Foundation"],
  ["Frontend", "React", "Foundation"],
  ["Frontend language", "TypeScript", "Foundation"],
  ["Build tool", "Vite", "Foundation"],
  ["Styling", "Tailwind CSS v4", "Phase 06"],
  ["UI components", "shadcn/ui", "Phase 06"],
  ["Backend language", "Rust", "Foundation"],
  ["Local database", "SQLite", "Planned"],
  ["Local database access", "SQLx", "Planned"],
  ["Cloud database", "PostgreSQL", "Optional cloud"],
  ["Cloud backend platform", "Supabase", "Optional cloud"],
  ["Cloud authentication", "Supabase Auth", "Optional cloud"],
  ["Cloud file storage", "Supabase Storage", "Optional cloud"],
  ["Realtime notifications", "Supabase Realtime", "Optional cloud"],
  [
    "Cloud authorization",
    "PostgreSQL Row-Level Security (RLS)",
    "Optional cloud",
  ],
  ["Synchronization", "Rust-based synchronization engine", "Optional cloud"],
  [
    "Secure credential storage",
    "OS credential storage or Tauri Stronghold",
    "Planned",
  ],
  ["Desktop communication", "Tauri IPC", "Foundation"],
  ["Cloud communication", "HTTPS / REST APIs", "Optional cloud"],
  ["Package manager", "pnpm", "Foundation"],
  ["Version control", "Git + GitHub", "Foundation"],
];
const frontend = [
  ["app/", "Application initialization, routing and layouts"],
  ["features/", "Independent business functionality"],
  ["shared/", "Reusable components, hooks, utilities and types"],
  ["infrastructure/tauri/", "Centralized typed IPC communication"],
  ["assets/", "Static resources"],
  ["styles/", "Global styles and design tokens"],
];
const backend = [
  ["app/", "Application lifecycle and managed state"],
  ["commands/", "Tauri IPC entry points"],
  ["modules/", "Business domains and use cases"],
  ["infrastructure/database/", "Local SQLite persistence"],
  ["infrastructure/cloud/", "Cloud backend integration"],
  ["infrastructure/providers/", "AI provider implementations"],
  ["infrastructure/credentials/", "Secure credential storage"],
  ["infrastructure/filesystem/", "Local file operations"],
  ["infrastructure/network/", "Network connectivity and HTTP utilities"],
  ["shared/", "Common errors and utilities"],
];
const dataPlacement = [
  ["Prompts", "Yes", "Yes"],
  ["Folders", "Yes", "Yes"],
  ["Tags", "Yes", "Yes"],
  ["Prompt revisions", "Yes", "Yes"],
  ["Templates", "Yes", "Yes"],
  ["Variables", "Yes", "Yes"],
  ["Test cases", "Yes", "Yes"],
  ["Test results", "Yes", "Optional"],
  ["Execution history", "Yes", "Optional"],
  ["User preferences", "Yes", "Selected preferences"],
  ["User accounts", "Session metadata only", "Supabase Auth"],
  ["AI API keys", "Credential vault only", "Never"],
  ["Synchronization outbox", "Yes", "No"],
  ["Synchronization metadata", "Yes", "Yes"],
  ["Backup files", "Local files", "Optional object storage"],
];
const syncRules = [
  ["Offline-first writes", "Continue working without internet"],
  ["Transactional outbox", "Prevent untracked local changes"],
  ["Incremental synchronization", "Transfer only relevant changes"],
  ["Idempotent operations", "Prevent duplicate processing"],
  ["Retry mechanism", "Recover from temporary failures"],
  ["Exponential backoff", "Avoid excessive retry requests"],
  ["Conflict detection", "Identify concurrent changes"],
  ["Conflict resolution", "Prevent silent data loss"],
  ["Deletion tombstones", "Synchronize deleted records"],
  ["Sync checkpoints", "Resume interrupted synchronization"],
  ["Account isolation", "Prevent cross-account data leakage"],
  ["Manual synchronization", "Allow user-controlled synchronization"],
  ["Automatic synchronization", "Synchronize when enabled and available"],
];
const auth = [
  ["Local guest mode", "No authentication required"],
  ["Cloud registration", "Optional"],
  ["Cloud login", "Optional"],
  ["Email verification", "Supported"],
  ["Password recovery", "Supported"],
  ["Session management", "Secure token handling"],
  ["Logout", "Clear active credentials and isolate account data"],
  ["Offline access", "Allow appropriate access to existing local data"],
  ["Account deletion", "Explicit confirmation and controlled data removal"],
];
const security = [
  ["Cloud data isolation", "PostgreSQL Row-Level Security"],
  ["Authentication", "Supabase Auth"],
  ["API key protection", "OS credential storage or Tauri Stronghold"],
  ["Session protection", "Secure token storage"],
  ["Network security", "HTTPS/TLS"],
  ["Input validation", "Frontend and Rust backend validation"],
  ["Desktop permissions", "Least-privilege Tauri capabilities"],
  ["Cloud authorization", "RLS and server-side validation"],
  ["Secret management", "Environment configuration and secure storage"],
  ["Account separation", "Account-scoped local and remote data"],
  ["Sensitive logging", "Never log credentials or tokens"],
  ["Cloud privacy", "Explicit user opt-in"],
  ["AI privacy", "User-initiated AI execution"],
  ["Backup security", "Exclude credentials and authentication tokens"],
];
const projectModules = [
  ["Authentication", "Optional cloud account authentication"],
  ["Dashboard", "Workspace overview"],
  ["Prompts", "Prompt lifecycle management"],
  ["Organization", "Folders, tags, search and filtering"],
  ["Editor", "Editing, autosave and recovery"],
  ["Revisions", "Version history and restoration"],
  ["Templates", "Variables, presets and rendering"],
  ["Playground", "AI execution and comparison"],
  ["Improvement", "AI-assisted prompt improvement"],
  ["Testing", "Test cases and evaluation"],
  ["Providers", "AI provider configuration"],
  ["Synchronization", "Local and cloud data synchronization"],
  ["Account", "Cloud account management"],
  ["Settings", "Application preferences"],
  ["Backup", "Local and optional cloud backup"],
];
const documents = [
  ["README.md", "Project overview and setup"],
  ["docs/architecture.md", "Overall system architecture"],
  ["docs/development.md", "Engineering standards"],
  ["docs/database.md", "Local and cloud database architecture"],
  ["docs/synchronization.md", "Synchronization design and conflict policies"],
  ["docs/security.md", "Security and privacy architecture"],
  ["docs/decisions/", "Architecture Decision Records"],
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
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   ├── providers.tsx
│   │   └── layouts/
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
│   ├── infrastructure/tauri/
│   │   ├── client.ts
│   │   └── errors.ts
│   ├── assets/
│   ├── styles/
│   ├── main.tsx
│   └── vite-env.d.ts
├── src-tauri/
│   ├── src/
│   │   ├── app/
│   │   │   ├── mod.rs
│   │   │   └── state.rs
│   │   ├── commands/
│   │   │   └── mod.rs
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
│   │   │   ├── cloud/supabase/
│   │   │   │   ├── client.rs
│   │   │   │   ├── auth.rs
│   │   │   │   ├── storage.rs
│   │   │   │   └── realtime.rs
│   │   │   ├── providers/
│   │   │   ├── credentials/
│   │   │   ├── filesystem/
│   │   │   └── network/
│   │   ├── shared/
│   │   │   ├── error.rs
│   │   │   └── utils.rs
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
│   ├── assets/
│   ├── styles/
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
  const isPromptLibrary =
    projectName.trim().toLowerCase() === "prompt-library-studio";
  const structure = targetStructure(
    projectName.trim() || "your-project",
    isPromptLibrary,
  );

  return (
    <div className="architecture-guide">
      <p className="architecture-scope">
        Use this target design to plan the work. Create folders only when they
        contain working code or documentation. Database setup, sign-in and sync
        come later.
      </p>
      <details className="architecture-guide-section">
        <summary>01 / Architecture decisions</summary>
        <GuideTable headings={["Pattern", "Purpose"]} rows={principles} />
      </details>
      <details className="architecture-guide-section">
        <summary>02 / Technology by stage</summary>
        <GuideTable
          headings={["Layer", "Technology", "Stage"]}
          rows={technology}
        />
      </details>
      <details className="architecture-guide-section" open>
        <summary>03 / System flow</summary>{" "}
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
          {isPromptLibrary
            ? "When you save a prompt, React sends the edit to Rust. Rust validates it and saves it locally. Only selected records enter the sync queue. Sending a prompt to an AI provider requires a separate user action."
            : "Rust validates edits and saves them locally. Only records selected for sync enter the queue. The interface never reads credentials or the database directly."}
        </p>
      </details>
      <details className="architecture-guide-section">
        <summary>04 / Workspace modes</summary>
        <div className="architecture-flow-branches">
          <div>
            <strong>Local workspace</strong>
            <p>
              Start without an account. Edit, review history and back up data on
              this device.
            </p>
          </div>
          <div>
            <strong>Optional cloud workspace</strong>
            <p>
              Sign in and select what to sync. Continue working offline and
              resume transfers when connected. Backups need their own restore
              policy.
            </p>
          </div>
        </div>
      </details>
      <details className="architecture-guide-section">
        <summary>05 / Target folder map</summary>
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
      </details>
      <details className="architecture-guide-section">
        <summary>06 / Frontend architecture</summary>
        <GuideTable
          headings={["Under src/", "Responsibility"]}
          rows={frontend}
        />
        <p className="architecture-guide-note">
          Keep screens, hooks, services, state and tests together. Export a
          public interface through index.ts. Shared code must never import a
          feature.
        </p>
        {isPromptLibrary && (
          <pre className="example-tree">
            {
              "features/prompts/\n├── components/\n├── pages/\n├── hooks/\n├── services/\n├── store/\n├── types/\n├── schemas/\n├── utils/\n├── tests/\n└── index.ts"
            }
          </pre>
        )}
      </details>
      <details className="architecture-guide-section">
        <summary>07 / Rust architecture</summary>
        <GuideTable
          headings={["Under src-tauri/src/", "Responsibility"]}
          rows={backend}
        />
        <p className="architecture-guide-note">
          Commands validate input and call domain services. Keep the sync engine
          independent so each feature can save locally without handling network
          retries.
        </p>
        <pre className="example-tree">
          {isPromptLibrary ? "modules/prompts/" : "modules/example/"}
          {
            "\n├── mod.rs\n├── model.rs\n├── dto.rs\n├── service.rs\n├── repository.rs\n├── validation.rs\n└── tests.rs\n\nmodules/sync/\n├── mod.rs\n├── engine.rs\n├── outbox.rs\n├── pull.rs\n├── push.rs\n├── conflicts.rs\n├── retry.rs\n├── state.rs\n├── model.rs\n└── tests.rs"
          }
        </pre>
      </details>
      <details className="architecture-guide-section">
        <summary>08 / Local and cloud data</summary>
        <p>
          SQLite holds working records. Supabase PostgreSQL receives authorized
          records after opt-in. Keep IDs, ownership, versions and deletion
          markers compatible across separate migrations.
        </p>
        <GuideTable
          headings={["Data", "Device", "Cloud after opt-in"]}
          rows={isPromptLibrary ? dataPlacement : generalDataPlacement}
        />
      </details>
      <details className="architecture-guide-section">
        <summary>09 / Synchronization lifecycle</summary>
        <p>
          For a workspace with sync enabled, follow each edit through seven
          steps.
        </p>
        <ol className="architecture-sync-steps">
          {[
            "Create, edit or delete a record.",
            "Validate the change in Rust.",
            "Save the record and outbox entry in one SQLite transaction.",
            "Refresh the interface after the local commit.",
            "Push pending changes when signed in and online.",
            "Check ownership and versions before applying changes remotely.",
            "Confirm delivery, pull remote edits and advance the checkpoint.",
          ].map((step, i) => (
            <li key={step}>
              <span>0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <p className="architecture-guide-note">
          If two devices edit the same version, preserve both revisions for
          review. Realtime notifications can trigger a pull. Reconcile after
          reconnecting even if no notification arrived.
        </p>
        <GuideTable headings={["Capability", "Purpose"]} rows={syncRules} />
      </details>
      <details className="architecture-guide-section">
        <summary>10 / Authentication and accounts</summary>
        <p>
          Start locally or sign in with Supabase Auth. Before linking a local
          workspace, confirm the destination account and keep the local copy
          until reconciliation succeeds.
        </p>
        <GuideTable headings={["Action", "Policy"]} rows={auth} />
      </details>
      <details className="architecture-guide-section">
        <summary>11 / Security and privacy</summary>
        <GuideTable headings={["Boundary", "Control"]} rows={security} />
        <p className="architecture-guide-note">
          Keep service-role keys and database passwords out of distributed apps.
          Exclude secrets from source control, logs and backups.
        </p>
      </details>
      <details className="architecture-guide-section">
        <summary>12 / Functional modules</summary>
        {isPromptLibrary ? (
          <>
            <p>
              Prompt Library Studio can share Rust services across screens. For
              example, the editor uses both prompts and revisions.
            </p>
            <GuideTable
              headings={["Module", "Purpose"]}
              rows={projectModules}
            />
          </>
        ) : (
          <p>
            Identify the actions users take in this project. Group related
            screens by task and share Rust services when they enforce the same
            rules. Add account and sync modules only if the project needs them.
          </p>
        )}
      </details>
      <details className="architecture-guide-section">
        <summary>13 / Architecture documentation</summary>
        <GuideTable
          headings={["Document", "Responsibility"]}
          rows={documents}
        />
      </details>
    </div>
  );
}
