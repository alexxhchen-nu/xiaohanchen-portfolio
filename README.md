# Xiaohan (Alex) Chen — Portfolio

Live site: **`https://dev.xiaohanchen.cc`** (also routed on `https://xiaohanchen.cc`)  
Keystatic CMS Workbench: **`/keystatic`** (local dev zero-config; production GitHub mode at `https://dev.xiaohanchen.cc/keystatic`)  
Design System Contract: see [DESIGN.md](./DESIGN.md)

## Architecture
- **Framework**: Astro 7 + React 19 + `@astrojs/cloudflare` (Cloudflare Workers).
- **CMS**: **Keystatic** (`keystatic.config.ts`) storing structured bilingual JSON in `src/content/` (`site/hero.json`, `work/*.json`, `experience/*.json`, `publications/*.json`, `skills/*.json`).
  - **Local mode** (`pnpm dev`): edits save directly to `src/content/` on disk — zero configuration.
  - **Production mode** (`https://dev.xiaohanchen.cc/keystatic`): commits directly to `alexxhchen-nu/xiaohanchen-portfolio` via GitHub OAuth, triggering automatic Cloudflare Workers redeployment.
- **Cover Images**: Paste any public Cloudflare R2 image URL into a project's `coverImage` field in Keystatic; leave empty to render the bespoke minimalist geometric cover (`src/CaseCover.tsx`).
- **Legacy Redirects**:
  - `xiaohanchen-portfolio.pages.dev/*` → `301` to `https://dev.xiaohanchen.cc/*`
  - `xiaohanchen-portfolio.vercel.app/*` → `301` to `https://dev.xiaohanchen.cc/*`

## Local Development
```bash
pnpm install --frozen-lockfile
pnpm dev
# Portfolio: http://localhost:4321/
# Keystatic Workbench: http://localhost:4321/keystatic
```

## Production Keystatic GitHub Mode Setup (One-Time)
To edit online at `https://dev.xiaohanchen.cc/keystatic`:
1. Create a GitHub App (or visit `/keystatic` once deployed and click Keystatic's guided **Create GitHub App** setup).
2. Add the 3 secrets to Cloudflare Workers → `xiaohanchen-portfolio` → **Settings → Variables and Secrets**:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   (Also add a KV namespace binding named `SESSION` if prompted by Astro sessions.)