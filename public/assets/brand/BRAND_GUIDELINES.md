# Xiaohan (Alex) Chen · 陈孝涵 — Personal Brand Identity Kit (`v1.0` Production)

> **Positioning Thesis**: *"Every claim traces back to verifiable evidence."* — **Liquid Editorial** (`#ECEEF2` cool newsprint canvas × `#141413` warm Montblanc fountain-pen & sumi charcoal × `#1F4FE0` International Klein Blue optical spark).

---

## 1. Architecture: 4 Pure-Vector Ink Pillars + 3 Pure-`XC` Liquid-Blade Artifacts

All active monograms use **strictly two letters (`XC` = Xiaohan Chen — zero middle letter `A`)**. Chinese handwritten typography (`陈孝涵.`) is reserved for a dedicated future font-design pass (explorations archived in `round7_chinese_signatures_gpt26/`).

### Part A — 4 Locked Pure-Vector Ink Pillars (`brand_kit_xiaohanchen/masters/`)
Every file is **100% pure `<path fill-rule="evenodd">` Cubic-Bézier SVG** (zero `<text>`, zero `<image>`, zero external fonts), audited via `logo-design/scripts/svg_audit.py`:

| ID | Mark | SVG Master Files (`primary` & `dark`) | `svg_audit` | Role in Ecosystem |
| :--- | :--- | :--- | :---: | :--- |
| **`1A`** | **Fountain-Nib Initials (`XC.`)** | `xiaohanchen-initials-1a-{primary,dark}.svg` | **`99/100`** | Primary `glisse` Liquid Glass navbar pill button (`<XiaohanInitialsXC />`) |
| **`S2`** | **English Signature (`Xiaohan Chen.`)** | `xiaohanchen-signature-{primary,dark,mono-ink,mono-white,small-x,small-x-dark}.svg` | **`84–99/100`** | `/cv` masthead & PDF letterhead, email sign-off (`<XiaohanSignature />`) |
| **`T3`** | **Branchless Negative-Space Snow Leopard** | `xiaohanchen-snow-leopard-t3-{primary,dark}.svg` | **`92/100`** | Standalone spirit totem (Gestalt open-contour closure), subtle footer/banner emblem (`<XiaohanSnowLeopard />`) |
| **`V1`** | **Tight-Fused Leopard × `S2` Colophon** | `xiaohanchen-crest-v1-{primary,dark}.svg` | **`84/100`** | Case-study & investigation article end-sign-off colophon + `1200×630` OG Cards (`<XiaohanColophonCrest />`) |
| **`XC-Blade`** | **Pure-`XC` Blade Serif (30° Sword Cut)** | `xiaohanchen-blade-serif-xc-{primary,dark}.svg` | **`92/100`** | Flat vector counterpart of the Liquid-Blade `XC` family + `favicon.svg` (`92/100`) (`<XiaohanBladeXC />`) |

### Part B — 3 Pure-`XC` Liquid-Blade Specialty Artifacts (`exports/specialty_liquid_blade/`)
Bridges `Curto Serif` blade geometry and 30° negative-space sword-cuts with `dev.xiaohanchen.cc`'s **Liquid Glass** optical refraction (zero Y2K tribal distortion, zero middle `A`):
1. **`FB1` (`xc-obsidian-liquid-blade-seal.png`)** — `#141413` Dark Obsidian Liquid-Glass & Diamond-Bevel `XC` Seal → `favicon.ico` (16/32/48), `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`, `github-avatar-obsidian-1024.png`.
2. **`FB2` (`xc-wet-obsidian-katana-monogram.png`)** — Wet-Obsidian Katana-Bevel `XC` with 30° `#1F4FE0` Klein Blue laser-sword cut → Hero interactive hover flare / dark-foil print mark.
3. **`FB3` (`xc-clear-liquid-glass-prism-badge.png`)** — Translucent Clear Liquid-Glass Optical Prism `XC` Badge → Light-mode twin of `FB1`, `github-avatar-liquid-glass-1024.png`, README showcase badge.

---

## 2. Provenance & Colour Tokens (100% Synced with `xiaohanchen-portfolio/DESIGN.md`)
- **`#ECEEF2` Cool Editorial Canvas** (`--bg-canvas`) — `RGB(236, 238, 242)`
- **`#141413` Warm Fountain Charcoal** (`--ink-primary`) — `RGB(20, 20, 19)` · **WCAG `15.2 : 1` AAA** on `#ECEEF2` (replaces pure `#000000` per `logo-design/references/color.md` §5)
- **`#1F4FE0` International Klein Blue** (`--accent-blue`) — `RGB(31, 79, 224)` · Provenance period dot, alpine 4-point star & 30° sword refraction (`#4D7CFE` optical lift on `#141413` dark surfaces)

---

## 3. Reproducible Build Pipeline & Zero-Waste Archive
- Rebuild entire kit: `python scripts/package_final_xiaohanchen_brand_kit.py`
- Audit vectors: `python ~/.agents/skills/logo-design/scripts/svg_audit.py brand_kit_xiaohanchen/masters/*.svg`
- All 12 exploration rounds (including retired liquid-chrome `99_Archive_Vault/liquid_metal_retired/`, retired `X·A·C` `99_Archive_Vault/xac_with_middle_a_retired/`, Bernese Mountain Dog `P1`, and standalone Chinese signature pre-studies `CN1–CN3`) are preserved intact for full design provenance.
