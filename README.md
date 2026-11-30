<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://dev.xiaohanchen.cc">
    <img src="./docs/readme/en/hero.png" width="100%" alt="Xiaohan (Alex) Chen Portfolio — Liquid Editorial portfolio powered by Astro 7, Keystatic CMS, Cloudflare Workers, and Weekly Audit automation">
  </a>
</p>

<p align="center">
  <a href="https://dev.xiaohanchen.cc"><strong>Live Site</strong></a> ·
  <a href="https://dev.xiaohanchen.cc/keystatic"><strong>Keystatic CMS</strong></a> ·
  <a href="./DESIGN.md"><strong>Design System</strong></a> ·
  <a href="./docs/weekly-audit.md"><strong>Weekly Audit Report</strong></a>
</p>

---

## Proof First

A personal portfolio that treats editorial typography, structured case studies, and operational hygiene as one system—editable in the browser via **Keystatic** and audited automatically every week.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://dev.xiaohanchen.cc">
        <img src="./docs/readme/preview-home.png" width="100%" alt="Live Liquid Editorial portfolio homepage at dev.xiaohanchen.cc">
      </a>
      <br />
      <sub><strong>Live Front-End</strong> — Liquid Editorial UI on <code>#ECEEF2</code> with Fraunces × Instrument Sans × JetBrains Mono</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://dev.xiaohanchen.cc/keystatic">
        <img src="./docs/readme/preview-keystatic.png" width="100%" alt="Keystatic CMS workbench managing Hero, Selected Work, Experience, Publications, and Skills">
      </a>
      <br />
      <sub><strong>Out-of-the-Box CMS</strong> — Official Keystatic workbench at <code>/keystatic</code> committing directly to Git</sub>
    </td>
  </tr>
</table>

## Why This Stack

| Visual System | Git-Backed CMS | Autonomous Weekly Ops |
| --- | --- | --- |
| **Liquid Editorial** design contract ([DESIGN.md](./DESIGN.md)) with floating glass cards, 18 bespoke geometric SVG covers (`src/CaseCover.tsx`), and optional Cloudflare R2 `coverImage` overrides. | **Keystatic** ([keystatic.config.ts](./keystatic.config.ts)) manages all bilingual EN/ZH content as plain JSON in `src/content/`—zero external database, zero vendor lock-in. | **Weekly Audit** ([weekly-audit.mjs](./scripts/weekly-audit.mjs)) scans GitHub repos, live endpoints, external links, EN/ZH parity, and builds every Monday, pushing a bilingual summary to iOS/Android via **ntfy.sh**. |

## Architecture

<p align="center">
  <img src="./docs/readme/en/architecture.png" width="100%" alt="Architecture flow from Keystatic CMS and Git JSON through Astro 7 and Cloudflare Workers to Weekly Audit and ntfy.sh">
</p>

- **Content Collections (`src/content/`)**: `site/hero.json` (singleton), `work/*.json` (18 case studies), `experience/*.json` (6), `publications/*.json` (4), `skills/*.json` (4).
- **Dev vs. Edge Split (`astro.config.mjs`)**: `pnpm dev` runs Astro's Node.js server so Keystatic's local mode edits `src/content/` directly on disk; `pnpm build` enables `@astrojs/cloudflare` for Cloudflare Workers deployment.

## Quick Start

```bash
pnpm install --frozen-lockfile
pnpm dev
# Portfolio:           http://localhost:4321/
# Keystatic Workbench: http://localhost:4321/keystatic
```

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Local Astro dev server + zero-config Keystatic local editor |
| `pnpm build` | Build prerendered site + Cloudflare Workers server bundle |
| `pnpm audit:weekly` | Run the 4-dimension portfolio health check & refresh `docs/weekly-audit.md` |
| `pnpm audit:weekly --run-build` | Full audit including live `pnpm build` verification |

## Weekly Automation

Every Monday at `14:00 UTC` (and anytime via manual `workflow_dispatch`), [weekly-audit.yml](./.github/workflows/weekly-audit.yml):

1. Compares public repositories under `alexxhchen-nu` against `src/content/work/*.json` to surface active unlisted projects and recent updates.
2. Verifies live endpoints (`/`, `/assets/og-card.png`, `/keystatic`, `/api/keystatic/github/login` `307`, legacy `pages.dev` `301`), external links, and EN/ZH bilingual parity.
3. Validates `pnpm build` and monitors core dependency versions (`astro`, `@keystatic/*`, `react`, `wrangler`).
4. Writes a 0–100 bilingual report to [docs/weekly-audit.md](./docs/weekly-audit.md) (`[skip ci]`) and pushes an instant alert to **ntfy.sh** (or **Pushover**) with quick links to the report and Keystatic CMS.

<details>
<summary><strong>Production Secrets &amp; Legacy Domain Redirects</strong></summary>

<br />

**Cloudflare Workers (`xiaohanchen-portfolio` → Settings → Variables and Secrets)**
- `KEYSTATIC_GITHUB_CLIENT_ID` — persisted in `wrangler.toml` `[vars]`
- `KEYSTATIC_GITHUB_CLIENT_SECRET` — Cloudflare Secret
- `KEYSTATIC_SECRET` — Cloudflare Secret (32+ random chars)

**GitHub Actions Secrets (Repo Settings → Secrets → Actions)**
- `NTFY_TOPIC_URL` — e.g. `https://ntfy.sh/<private-random-topic>` (iOS & Android push)
- Optional: `NTFY_TOKEN`, or `PUSHOVER_APP_TOKEN` + `PUSHOVER_USER_KEY`

**Legacy Redirects**
- `https://xiaohanchen-portfolio.pages.dev/*` → `301` → `https://dev.xiaohanchen.cc/*`
- `https://xiaohanchen-portfolio.vercel.app/*` → `301` → `https://dev.xiaohanchen.cc/*`

</details>