# PROJECT_RULES.md

<!--
PROJECT_RULES.md records the repository's current, enforceable operating contract. Describe what
exists and how contributors work with it today. Product aspirations, future capabilities, and
unresolved product decisions belong in VISION.md.

Keep the top-level sections below in this order. If an enforceable repository rule does not fit a
canonical section, add a descriptive third-level heading under "Additional Project Rules" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifest or configuration instead.

Follow the "Vision and Project Rules" section of conventions/nova.md: describe the present only,
write no counts, do not restate rules owned by CLAUDE.md, AGENTS.md, or conventions/*.md, and
keep this guide comment under any section that has no content yet instead of writing filler.
-->

## Project Identity

### Name and Description

- **Project name:** Jacky Liang (`mrjackyliang`)
- **Description:** Jacky Liang's personal site with versioned script downloads and GitHub profile README.
- **Primary languages:** TypeScript, Astro, CSS, plus hosted script assets (AppleScript, Python, shell, and other languages under `apps/website/scripts/`).
- **Frameworks / runtimes:** Astro static site (`output: 'static'`) on Node.js; deployed to GitHub Pages.

### Repository URL

- **URL:** https://github.com/mrjackyliang/mrjackyliang

## Repository Structure

### Repository Layout

```text
mrjackyliang/
├── .changelog/          — Pending changelog fragments recorded by `nova utility changelog`
├── .git-filters/        — Custom Git clean filter for `.applescript` files
├── .github/             — Nova-generated workflows, issue templates, and funding metadata
├── apps/
│   └── website/         — Static Astro website and versioned script store
├── assets/              — Project-owned supporting assets
├── conventions/         — Nova-generated coding conventions
├── packages/            — Reserved workspace container
├── tests/               — Root project-contract tests
├── tools/               — Root maintenance scripts (`link-nova.mjs`, `new-version.mjs`)
├── nova.config.json     — Nova project, profile README, workspace, and workflow configuration
├── package.json         — Root workspace manifest and orchestration scripts
└── SPONSOR_EXEMPT       — Exemption list for the sponsor-check workflow
```

### Source Structure

`apps/website/` owns the static site and script library:

- `scripts/` holds `categories.json` and one `<category>/<slug>/` directory per script, each containing `script.json` and versioned `<major>.<minor>.<patch>/` snapshot folders.
- `src/content/` holds `privacy.md` and `terms.md`, the only copies of the privacy policy and terms of use, which `src/pages/privacy.astro` and `src/pages/terms.astro` render.
- `src/content.config.ts` defines the Zod-validated `categories` and `scripts` Astro content collections.
- `src/lib/` holds pure helper runners (`scripts.ts` for version sorting, file listing, and deterministic ZIP creation; `routes.ts` for static download route expansion; `site.ts` for `NovaIdentity`, base-path URLs, `robots.txt`, and `site.webmanifest`; `theme.ts` for color-theme selection; `consent.ts` for the CookieGate banner, consent-gated Google Analytics and Microsoft Clarity, and the footer privacy choices; `regex.ts` for shared validation patterns).
- `src/pages/` holds Astro pages (`index.astro`, `404.astro`, `privacy.astro`, `terms.astro`, `scripts/index.astro`, `scripts/[category]/[slug]/index.astro`) and static endpoint routes (`robots.txt.ts`, `site.webmanifest.ts`, `scripts/[category]/[slug]/[version].zip.ts`, `scripts/[category]/[slug]/[version]/[...file].ts`).
- `src/layouts/`, `src/styles/`, `src/data/`, and `src/i18n/` hold shared layout, global styling, badge data, and English copy strings.
- `src/types/` mirrors `src/` and `tests/` with module type declarations.
- `tests/` holds Vitest suites covering `src/lib/`.

### Key Files

| File                                   | Purpose                                                                                           | When to modify                                                         |
|----------------------------------------|---------------------------------------------------------------------------------------------------|------------------------------------------------------------------------|
| `nova.config.json`                     | Project identity, GitHub profile README content, workspaces, workflows, and artifacts             | Updating profile badges, links, workspaces, or release/deploy settings |
| `apps/website/astro.config.mjs`        | Astro static site config deriving `site` and `base` from `nova.config.json` `urls.homepage`       | Changing Astro integrations, i18n routing, or static build settings    |
| `apps/website/src/content.config.ts`   | Astro content collection loaders and Zod schemas for categories and scripts                       | Changing `categories.json` or `script.json` schema fields              |
| `apps/website/scripts/categories.json` | Canonical list and display order of script categories                                             | Adding, renaming, or reordering script categories                      |
| `apps/website/src/lib/scripts.ts`      | Version sorting, directory walking, raw file reads, and deterministic ZIP archive builder         | Changing archive packaging, version ordering, or file discovery        |
| `apps/website/src/lib/routes.ts`       | Static path generation and response handlers for versioned and `latest` downloads                 | Changing download URL structure or archive/file response behavior      |
| `tools/new-version.mjs`                | CLI helper that copies a script's latest version folder and prepends a new entry in `script.json` | Changing the script-versioning workflow                                |
| `.git-filters/clean-applescript`       | Git clean filter converting UTF-16/CR `.applescript` files to UTF-8/LF                            | Changing AppleScript normalization behavior                            |

## Build and Tooling

### Prerequisites

| Tool    | Version source                       | Purpose                                      |
|---------|--------------------------------------|----------------------------------------------|
| Node.js | Root `package.json` `engines`        | Local development, checks, and static builds |
| npm     | Root `package.json` `packageManager` | Workspace-aware package manager              |

### Commands

All commands run from the repository root.

| Command                                                                           | What it does                                                                                                             |
|-----------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| `npm install`                                                                     | Install workspaces and run `postinstall` (`node ./tools/link-nova.mjs`)                                                  |
| `npm run dev`                                                                     | Start the Astro development server for `apps/website`                                                                    |
| `npm run prod`                                                                    | Preview the built `apps/website` static site                                                                             |
| `npm run check`                                                                   | Run root lint, type checks, and Vitest suites, then `apps/website` lint, `astro check`, type checks, tests, and coverage |
| `npm run build`                                                                   | Build `apps/website` into `apps/website/build` and assemble the `website` artifact                                       |
| `npm run deploy`                                                                  | Runs nothing: no workspace defines a `deploy` script; deployment runs via the GitHub Actions publish workflow            |
| `npm run clean`                                                                   | Clean `apps/website/build` and assembled root build artifacts                                                            |
| `npm run changelog`                                                               | Record changelog fragments, or preview and cut releases, through Nova                                                    |
| `npm run recipes`                                                                 | Apply the recipes enabled in `nova.config.json`                                                                          |
| `npm run new-version -- <category>/<slug> [<version> \| major \| minor \| patch]` | Copy a script's latest version folder to a new version folder and add its entry to `script.json`                         |

### Environment Variables

The repository reads no custom application environment variables. Root and `apps/website` `.env.sample` files contain only standard Nova CLI settings (`NODE_ENV`, `LOG_LEVEL`, `LOG_TIME`). The sponsor-check workflow reads `SGS_`-prefixed repository variables declared in `.github/workflows/nova-check-sponsor-gated-issues-sponsor-check.yml`.

## Workspace Rules

### Workspace Inventory

Workspaces are declared under `workspaces` in `nova.config.json`.

| Workspace        | Name                       | Role    | Policy    | Responsibility                                                            |
|------------------|----------------------------|---------|-----------|---------------------------------------------------------------------------|
| `./`             | `mrjackyliang-project`     | project | freezable | Root orchestration, contract tests, profile README, and maintenance tools |
| `./apps/website` | `mrjackyliang-app-website` | app     | trackable | Static Astro personal site and versioned script download library          |

### Versioning and Release Model

- `apps/website` is versioned (`trackable`); the root project is `freezable`. The version strategy and lock-step setting live under `settings` in `nova.config.json`.
- Release notes go to `apps/website/CHANGELOG.md`, generated by Nova from `.changelog/` fragments in `settings.changelog.workspaceOrder`.
- Individual hosted scripts inside `apps/website/scripts/` carry their own independent `major.minor.patch` version folders and `script.json` version lists, separate from the website's own release version.

### Manifest and Configuration Rules

- Root maintenance scripts live in `tools/` (not `scripts/`), so `postinstall` runs `node ./tools/link-nova.mjs` and `new-version` runs `node ./tools/new-version.mjs`.
- Keep `apps/website/scripts/categories.json` aligned with the `readme.profile.linkGroups` entries in `nova.config.json` when adding or renaming categories.
- Every version listed in a script's `script.json` must have a matching `<major>.<minor>.<patch>/` directory, a `YYYY-MM-DD` date, and non-empty `notes`.

### Naming Conventions

| Entity                | Convention                           | Example                |
|-----------------------|--------------------------------------|------------------------|
| Script category ID    | kebab-case matching folder name      | `applescript`, `ti-84` |
| Script slug           | kebab-case matching folder name      | `boggle-game`          |
| Script version folder | `major.minor.patch` semantic version | `1.0.0`                |

### Do / Don't

**Do:**
- Use `npm run new-version -- <category>/<slug>` when creating a new version of an existing hosted script so prior version folders remain untouched.
- Route all site links and asset paths through `site.ts` `withBase` / `absoluteUrl` so GitHub Pages subpath hosting (`/mrjackyliang/`) works cleanly.
- Keep ZIP archive generation deterministic by stamping entries with the version's `YYYY-MM-DD` date from `script.json`.

**Don't:**
- Don't modify or delete previously published script version folders in place; add a new version folder instead.
- Don't commit hidden OS files inside `apps/website/scripts/`; the directory walker skips dot-prefixed entries.

## Architecture and Data

### Architecture

Static Astro build pipeline backed by file-based content collections and build-time endpoint generators:

```text
nova.config.json  ──▶ NovaIdentity (site.ts) ──▶ Astro config, pages, robots.txt, manifest
apps/website/scripts/
  ├── categories.json ──▶ content.config.ts (categories collection) ──▶ scripts index page
  └── <cat>/<slug>/
        ├── script.json ──▶ content.config.ts (scripts collection) ──▶ detail pages & route targets
        └── <ver>/**    ──▶ scripts.ts + routes.ts ──▶ static raw files & deterministic .zip archives
```

### Data Flow and Ownership

1. **Identity** — `apps/website/astro.config.mjs` and `src/lib/site.ts` read `nova.config.json` via `NovaIdentity` for site title, description, copyright, origin, and base path.
2. **Script catalog** — `src/content.config.ts` loads `categories.json` and `*/*/script.json` with Zod validation at build time.
3. **Download generation** — `src/lib/routes.ts` expands every script version plus a `latest` alias pointing to the highest semantic version; `src/lib/scripts.ts` reads raw bytes and builds ZIP archives using Node's built-in `zlib` (`deflateRawSync`, `crc32`).
4. **Consent and analytics** — `src/layouts/layout.astro` loads the personal CookieGate banner script (`Runner['endpoint']` and `Runner['bannerId']` in `src/lib/consent.ts`); `consent.ts` registers Google Analytics and Microsoft Clarity through `window.CookieGate.onConsent`, so each tracker loads only after the banner allows its tag and is stopped, with its cookies expired, when the visitor turns it off. The banner's server config decides regional rules; the site has none.
5. **Static output** — `astro build` writes HTML pages, raw script files, `.zip` archives, `sitemap-index.xml`, `robots.txt`, and `site.webmanifest` to `apps/website/build/`.

### Error Strategy

- Invalid `categories.json` or `script.json` manifests (bad version strings, bad dates, empty notes) fail the Astro build via Zod schema validation in `src/content.config.ts`.
- `tools/new-version.mjs` validates arguments, existing `script.json`, and monotonic version ordering, writing diagnostics to `stderr` and setting `process.exitCode = 1` on error.
- Client-side theme storage parsing (`src/lib/theme.ts`) falls back to `'system'` for missing, blocked, or unrecognized values.
- When the CookieGate banner script fails to load, no tracker loads, and the footer "Your Privacy Choices" button shows a retry message in its `role="status"` line.

## Project Guardrails

### Security, Privacy, and Secrets

- The site is fully static with no authentication, user accounts, or runtime secrets.
- Third-party scripts are limited to the CookieGate banner (loaded with `referrerpolicy="no-referrer"`) and the trackers it allows; never add a tracker to page markup outside `src/lib/consent.ts`.
- `robots.txt` excludes no public content; `/404/` is filtered out of the generated sitemap in `astro.config.mjs`.

### Platform and Domain Rules

- `.gitattributes` applies the `applescript` clean filter (`.git-filters/clean-applescript`) to `*.applescript` files and marks `*.scpt` as binary.
- Raw script downloads are read and served as unmodified bytes (`application/octet-stream`) so encodings and line endings are preserved.

### Compatibility

- Local development and CI support the Node.js versions declared in root `package.json` `engines`.

## Testing and Verification

### Test Strategy

- **Website (`apps/website/tests/`)** — Vitest unit tests covering `src/lib/consent.ts`, `src/lib/scripts.ts`, `src/lib/site.ts`, and `src/lib/theme.ts`, enforced against `settings.coverage.minimum` in `nova.config.json`.
- **Root (`tests/`)** — Project-contract tests for root manifests and dotenv configuration.

### Required Verification

- Run `npm run check` and `npm run build` from the repository root before cutting a release or after adding/updating a script version.

## Documentation and Ownership

### Documentation Structure

- There is no separate Docusaurus documentation workspace.
- Root `README.md` serves as Jacky Liang's GitHub profile README (generated from `nova.config.json` `readme.profile`).
- `apps/website/` serves the public personal site, script catalog, privacy policy, and terms of use.

### Ownership and Maintenance

- **Nova-generated:** `CLAUDE.md`, `AGENTS.md`, `conventions/`, `.github/workflows/`, `.github/ISSUE_TEMPLATE/`, `.gitignore`, `.gitattributes`, `.editorconfig`, root and website `README.md`, `.env.sample` files, and `apps/website/CHANGELOG.md`.
- **Edited directly:** `nova.config.json`, `apps/website/src/`, `apps/website/scripts/`, `apps/website/tests/`, `tools/`, `VISION.md`, and `PROJECT_RULES.md`.
- **Build output:** `apps/website/build/`, `apps/website/.astro/`, `apps/website/coverage/`, and root `build/` are gitignored.

## Publishing and Deployment

### Release Process

- Publishing a GitHub Release runs `.github/workflows/nova-publish-project.yml`, which builds `apps/website`, assembles the `website` artifact, and deploys it to GitHub Pages.

### CI/CD Workflows

All workflows are generated by Nova from `workflows` in `nova.config.json`.

| Workflow file                                                         | Trigger                                        | What it does                                                           |
|-----------------------------------------------------------------------|------------------------------------------------|------------------------------------------------------------------------|
| `.github/workflows/nova-publish-project.yml`                          | Release published; manual (dry run by default) | Build `apps/website` and deploy the `website` artifact to GitHub Pages |
| `.github/workflows/nova-lock-inactive-issues-lock-inactive.yml`       | Weekly schedule; manual                        | Lock inactive closed issues and pull requests                          |
| `.github/workflows/nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue and issue-comment events                 | Run `mrjackyliang/sponsor-gated-support` on new issues and comments    |

### Environments

| Environment  | URL / Identifier                             | Purpose                                             |
|--------------|----------------------------------------------|-----------------------------------------------------|
| GitHub Pages | https://mrjackyliang.github.io/mrjackyliang/ | Public personal site and versioned script downloads |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
and move historical context or future intentions to VISION.md instead of placing them here.
-->
