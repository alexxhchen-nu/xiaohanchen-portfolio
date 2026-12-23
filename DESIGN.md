# Design System — Xiaohan (Alex) Chen Portfolio

Canonical URL: `https://dev.xiaohanchen.cc`

## 1. Visual Direction
**Liquid Editorial** — Editorial serif hierarchy + restrained gallery/Bauhaus accents + translucent Liquid Glass surfaces on a single solid cool-gray canvas.

## 2. Color Tokens (`src/App.css`)
- **Canvas (Solid, no radial/linear gradients)**: `--bg: #eceef2`
- **Primary Ink**: `--ink: #141413`
- **Body / Secondary Ink**: `--ink-soft: #363942`
- **Muted Metadata (WCAG AA ~6.5:1)**: `--mute: #555964`
- **Primary Accent (Interactive / Links / Italic Highlight)**: `--blue: #1f4fe0`
- **Restrained Accent (Section Numbers / Status Dot Only)**: `--red: #e11d48`
- **Hairline Divider**: `--line: rgba(20, 20, 19, 0.09)`

## 3. Liquid Glass Surface Tokens
- `--glass-bg: rgba(255, 255, 255, 0.72)`
- `--glass-bg-strong: rgba(255, 255, 255, 0.82)`
- `--glass-border: rgba(255, 255, 255, 0.94)`
- `--glass-blur: blur(20px) saturate(160%)`
- Use `--glass-shadow` at rest and `--glass-shadow-hover` with `translateY(-2px)` on interactive cards.

## 4. Typography Pairing
- **Display / Section Titles / Contact Email**: `Curto Serif` (self-hosted, SIL OFL 1.1; weights `400`–`700` normal + italic, italic `400` in Klein blue for accents). CJK falls through to `Songti SC` / `STSong` / `Noto Serif SC`.
- **UI / Card Titles / Body Copy**: `Instrument Sans` (`400`–`600`) with CJK fallbacks (`PingFang SC`, `Hiragino Sans GB`, `Noto Sans SC`).
- **Indices / Metrics / Stack / Metadata**: `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Licensing**: Curto Serif (`public/fonts/LICENSE-CurtoSerif.txt`), Instrument Sans & JetBrains Mono via Google Fonts (SIL OFL 1.1). Full attribution in `CREDITS.md` and the on-site `#references` section.

## 5. Layout & Grid Discipline
- Unified outer container: `--container: 1440px`, horizontal gutter `--pad: clamp(16px, 3.4vw, 56px)`.
- Floating pill header (`Header.css`) and glass footer (`Footer.css`) align flush with main content edges at all desktop widths.
- Case study body (`CasePage.css`) uses an asymmetric two-column editorial grid (`220px + minmax(0, 760px)`) above `960px` and collapses cleanly to a single column below `960px`.

## 6. Adding New Content (Zero-Drift Checklist)
1. **New Case Study**: Add an entry to `CASE_STUDIES` or `SMALLER_CARDS` in `src/i18n.ts` (both `en` and `zh`).
2. **Cover Image (Cloudflare R2 or Minimal Geometric Fallback)**:
   - Optionally set `coverImage` to a public Cloudflare R2 image URL (recommended `16:5` or `16:9` aspect, WebP/PNG).
   - If omitted, `src/CaseCover.tsx` automatically renders a text-free minimalist geometric cover matching the palette.
3. **New Publication**: Append to `PUBLICATIONS` in `src/data.ts`.
4. **Build & Verify**: Run `pnpm build` so `dist/` stays in sync for Cloudflare Workers deployment.
