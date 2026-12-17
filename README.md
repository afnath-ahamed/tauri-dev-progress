# Tauri Dev Portal

An independent Tauri 2 development journal, built with Next.js App Router, TypeScript, Tailwind CSS v4, MDX, and Motion.

## Development

Use `D:\Project\afn\tauri-dev-progress`. CI uses Node.js 24 and the project pins pnpm 11.25.0.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Edit the homepage in `src/app/page.tsx` and documentation in `src/content/`.

## Verification

```powershell
pnpm check
pnpm build
pnpm preview
# In another terminal, with Chrome installed:
pnpm test
```

The static preview is at http://localhost:4173. For development-server tests, set `$env:TEST_BASE_URL = "http://localhost:3000"` first.

## Structure

`src/app` contains routes and layouts; `src/content` contains MDX; `src/components` contains shared UI and animations. Future command-library, progress-tracking, and search features have reserved directories. They are not implemented features yet.

## Deployment

GitHub Actions checks and exports the site on pushes to `main`, with `/tauri-dev-progress` as its base path. The deployment job requires GitHub Pages enabled with the GitHub Actions source.

**Current blocker:** GitHub rejected enabling Pages because the account plan does not support Pages for this private repository. Upgrade the GitHub plan or explicitly choose public visibility before enabling Pages and rerunning the workflow. The source remains private.

Static export does not support runtime server APIs. Images use unoptimized delivery. Motion respects reduced-motion preferences and content remains visible without JavaScript.

ESLint 9 and TypeScript 5.9 are retained to satisfy the installed Next.js lint-plugin peer ranges. ESLint 9 reports an upstream support deprecation; reassess when those plugins support ESLint 10.
