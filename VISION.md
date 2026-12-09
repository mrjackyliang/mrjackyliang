# VISION.md

<!--
VISION.md records the durable product intent behind the repository. Describe why the project
exists, what it should become, and the boundaries that should continue to guide it. Current
repository mechanics, commands, and implementation rules belong in PROJECT_RULES.md.

Keep the top-level sections below in this order. If important vision material does not fit any
canonical section, add a descriptive third-level heading under "Additional Vision Notes" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifests or configuration when relevant.

Follow the "Vision and Project Rules" section of conventions/nova.md: write no counts, leave
history and shipped roadmap items to git and the changelog, and keep this guide comment under any
section that has no content yet instead of writing filler.
-->

## Purpose

### Origin

<!-- What experience, unmet need, or recurring frustration led to this project? -->

### Problem Statement

Small personal utilities, AppleScripts, games, code snippets, and calculator programs rarely warrant separate repositories, yet hosting them as loose files in a GitHub profile repository makes them hard to browse, version, and download cleanly. Visitors need a readable catalog where each script's history, notes, and downloadable files are easy to inspect without digging through raw git trees.

### Target Audience

- **Visitors to Jacky Liang's GitHub profile** — Developers and users discovering the profile README and looking for personal utilities, scripts, snippets, or calculator programs.
- **Users downloading specific script versions** — People who need either the latest release of a script or a pinned older version as individual files or a ready-to-extract ZIP archive.
- **Jacky Liang** — The maintainer publishing new script versions and keeping profile links, legal pages, and downloads organized in one place.

### Value Proposition

`mrjackyliang/mrjackyliang` pairs Jacky Liang's GitHub profile README with a static Astro website on GitHub Pages that serves a versioned script library. Every script carries structured metadata, version history with release notes, raw per-file downloads, deterministic ZIP archives, and a `latest` alias that updates automatically on build.

## Product Direction

### Principles

- **Static and self-contained** — The site compiles to static files on GitHub Pages with no backend server or runtime database.
- **Immutable versioned downloads** — Past script versions stay intact alongside newer releases so existing download links keep working.
- **Single source of identity** — Site metadata, profile copy, and links flow from `nova.config.json` rather than duplicated hand-edited strings.

### Scope

- GitHub profile README generated from `nova.config.json`.
- Static personal site hosting the categorized script catalog, per-script detail pages, versioned raw file and ZIP downloads, `latest` download aliases, and legal pages (privacy policy and terms of use).
- Local tooling for copying a script's latest version folder into a new versioned snapshot.

### Explicit Non-Goals

- **Package registry publishing** — Scripts are distributed as direct file and ZIP downloads on GitHub Pages, not as npm packages.
- **Dynamic server features** — No user accounts, comments, analytics dashboards, or server-side APIs.
- **General blog or portfolio CMS** — Long-form portfolio and company content live in separate repositories.

## Product Design

### Core Capabilities

- **Categorized script catalog** — Groups scripts by the categories defined in `apps/website/scripts/categories.json` (`applescript`, `games`, `scripts`, `snippets`, `ti-84`).
- **Versioned file and archive downloads** — Generates static routes for every file and a deterministic ZIP archive for each recorded version, plus a `latest` alias pointing to the highest semantic version.
- **Theme preference** — Supports cycling through `system`, `light`, and `dark` themes while defaulting to the visitor's operating system preference.
- **Metadata and crawlability** — Generates `sitemap-index.xml`, `robots.txt`, and `site.webmanifest` aligned with the configured base path.

### User Experience

<!-- Describe the intended user journey, important interaction expectations, and the experience the project should create. -->

### Domain Model

| Concept        | Description                                                                                                                                             |
|----------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| Category       | A top-level grouping defined in `apps/website/scripts/categories.json` with `id`, `title`, `description`, and display `order`.                          |
| Script         | A folder under `apps/website/scripts/<category>/<slug>/` containing a `script.json` manifest and one folder per semantic version.                       |
| Script Version | A `major.minor.patch` directory holding the full snapshot of that release's files, paired with a `version`, `date`, and `notes` entry in `script.json`. |
| Latest Alias   | A build-time route target (`latest`) that resolves to the highest semantic version in a script's `versions` list.                                       |

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                                                  | Alternatives                                                     |
|-------------------------------------------------------------------------------|------------------------------------------------------------------|
| Versioned per-file and deterministic ZIP downloads with a `latest` alias      | Raw GitHub blob URLs that shift with branch edits                |
| Profile README and personal download site managed from one `nova.config.json` | Separate profile README and manually maintained download pages   |
| Schema-validated script manifests checked at build time                       | Unchecked directory listings where broken metadata slips through |

## Risks and Future

### Risks

<!-- Record assumptions, technical constraints, adoption risks, or product risks that could materially affect success. -->

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Jacky Liang's personal site with versioned script downloads.

### Elevator Pitch

The personal site of Jacky Liang, a self-taught web developer from New York. Browse AppleScript utilities, games, scripts, snippets, and TI-84 programs, and download any version of each one as individual files or a ZIP archive.

### Key Features

- **Versioned script library** — Every script preserves its full version history with release dates and notes.
- **Individual file and ZIP downloads** — Download a single file or a complete archive for any version, or use the `latest` path to grab the newest release.
- **Static GitHub Pages hosting** — Fast, zero-backend static site generated with Astro.
- **GitHub profile integration** — Shares identity, badges, and category links with the `mrjackyliang` GitHub profile README.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term             | Definition                                                                                                                                    |
|------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Script store     | The `apps/website/scripts/` directory holding `categories.json` and every `<category>/<slug>/` script folder.                                 |
| Script manifest  | The `script.json` file inside each script folder declaring its title, category, description, language, and version history.                   |
| Version snapshot | A `<major>.<minor>.<patch>/` folder containing the complete file tree for that script release.                                                |
| Latest alias     | The `/scripts/<category>/<slug>/latest.zip` and `/scripts/<category>/<slug>/latest/<file>` routes resolved from the highest semantic version. |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
