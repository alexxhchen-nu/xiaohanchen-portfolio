# Xiaohan (Alex) Chen — Portfolio

Live site: **`https://dev.xiaohanchen.cc`** (also routed on `https://xiaohanchen.cc`)  
Visual CMS: **`https://dev.xiaohanchen.cc/#/studio`**  
Design System Contract: see [DESIGN.md](./DESIGN.md)

## Architecture
- **Frontend**: React 19 + TypeScript + esbuild (`pnpm build` → `dist/`).
- **Backend & Storage**: Cloudflare Worker (`worker/index.ts`) + Static Assets (`dist/`) + Cloudflare R2 bucket (`MEDIA` → `xiaohanchen-portfolio-media`).
  - `GET /api/content` — loads live `portfolio/content.json` from R2 (silently falls back to bundled defaults if uninitialized or offline).
  - `PUT /api/content` — publishes Studio edits to R2 in seconds (requires `X-Studio-Token` or Cloudflare Access).
  - `POST /api/upload` & `GET /media/*` — uploads cover images directly to R2 and serves them with 1-year immutable caching.
- **Legacy Redirects**:
  - `xiaohanchen-portfolio.pages.dev/*` → `301` to `https://dev.xiaohanchen.cc/*`
  - `xiaohanchen-portfolio.vercel.app/*` → `301` to `https://dev.xiaohanchen.cc/*`

## Local Development
```bash
pnpm install --frozen-lockfile
pnpm build
```

## Operational Guardrails (Watch Out For)
1. **Single Source of Truth for Copy**: Once you click **Publish Live** in `/#/studio`, live site content is served from R2 (`portfolio/content.json`) and overrides bundled defaults in `src/i18n.ts`. Edit copy/projects/covers in `/#/studio` and use **Export JSON** occasionally for local backups; use code commits for UI/layout/feature changes.
2. **Protect Publishing Auth**: Never commit `STUDIO_TOKEN` to git. Rotate it anytime in Cloudflare Dashboard → Workers & Pages → `xiaohanchen-portfolio` → Settings → Variables and Secrets (or enable Cloudflare Access on `dev.xiaohanchen.cc/api/*` for passwordless email login).
3. **Do Not Delete These 3 Resources**:
   - R2 bucket `xiaohanchen-portfolio-media` (holds live `content.json` and uploaded cover images).
   - Legacy Pages project `xiaohanchen-portfolio.pages.dev` (maintains the permanent 301 redirect for resume links).
   - Keep `xiaohanchen.cc` domain auto-renew enabled.
4. **Keep Visual Consistency**: Follow [DESIGN.md](./DESIGN.md) (`#eceef2` solid canvas, Liquid Glass tokens, `Fraunces × Instrument Sans × JetBrains Mono`).
5. **Future CMS Migration (e.g. Sanity)**: All UI views consume the unified `PortfolioContent` shape in `src/contentStore.ts`. Switching to Sanity later only requires replacing the `fetch('/api/content')` loader in `src/App.tsx` and importing your exported `portfolio-content.json`.