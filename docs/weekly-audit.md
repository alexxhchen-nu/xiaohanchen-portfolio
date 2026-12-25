# Weekly Portfolio Audit Report · 作品集每周巡检报告

> **Date / 日期**: 2026-12-21　|　**Health Score / 健康分**: **77 / 100**　|　**Quick Edit / 快捷编辑**: [Open Keystatic CMS](https://dev.xiaohanchen.cc/keystatic)

## Verdict · 本周结论

🔴 **Action Required / 需要立即处理** — 2 P0 critical issue(s), 5 P1 update suggestion(s)

## Action Checklist · 行动清单

### P0 · Must Fix / 必须修复
- [ ] Live check failed / 线上异常: **Homepage / 前台首页 (`/`)** (HTTP 200 · Fonts/字体 ❌ · OG ✅)
- [ ] Broken link / 失效外链: `src/content/work/legal-archive.json` → Zenodo Preprint (DOI) (https://doi.org/10.5281/zenodo.23962378 → Timeout / 超时)

### P1 · Recommended Updates / 建议本周更新
- [ ] New project candidate / 新增作品候选: **[pelagic-glass](https://github.com/alexxhchen-nu/pelagic-glass)** (4d ago) — Pelagic Glass — Liquid frosted glass & multi-species shark icon themes for Obsidian, Typora 2.0, and Typora 1.x
- [ ] New project candidate / 新增作品候选: **[lantern](https://github.com/alexxhchen-nu/lantern)** (7d ago) — Lantern — a frosted-glass RSS reader (clickable prototype + research)
- [ ] New project candidate / 新增作品候选: **[lantern-ios](https://github.com/alexxhchen-nu/lantern-ios)** (9d ago) — Lantern — native SwiftUI iOS RSS reader
- [ ] New project candidate / 新增作品候选: **[looks-bakery](https://github.com/alexxhchen-nu/looks-bakery)** (16d ago) — Agent skill that stores image looks as reusable blocks and bakes them into image-generation prompts, with checked, reversible writes.
- [ ] New project candidate / 新增作品候选: **[ux-design-playbook-skill](https://github.com/alexxhchen-nu/ux-design-playbook-skill)** (17d ago) — An agent skill that answers UX, product and AI-design questions from 12 distilled capability cards.

### P2 · Optional Polish / 可选优化
- [ ] R2 cover image coverage / 实景封面覆盖率: **1/18** (others use minimal geometric SVG covers; add R2 URLs in Keystatic anytime)
- [ ] Active listed project / 已收录项目活跃: **[danmakucurve](https://github.com/alexxhchen-nu/danmakucurve)** (`CS-05`, 5d ago) — consider refreshing metrics/status
- [ ] Active listed project / 已收录项目活跃: **[casemoor](https://github.com/alexxhchen-nu/casemoor)** (`CS-08`, 7d ago) — consider refreshing metrics/status
- [ ] Active listed project / 已收录项目活跃: **[AgoraIQ](https://github.com/alexxhchen-nu/AgoraIQ)** (`CS-01`, 12d ago) — consider refreshing metrics/status
- [ ] Active listed project / 已收录项目活跃: **[eagle-embed](https://github.com/alexxhchen-nu/eagle-embed)** (`CS-02`, 13d ago) — consider refreshing metrics/status
- [ ] Active listed project / 已收录项目活跃: **[auto-frontier](https://github.com/alexxhchen-nu/auto-frontier)** (`CS-06`, 13d ago) — consider refreshing metrics/status
- [ ] Major upgrade available / 主版本更新: `@astrojs/cloudflare` 14.4.9 → 15.0.0

---

## 1. GitHub Activity Radar · 新项目与动态雷达

Scanned **23** non-fork public repos under `alexxhchen-nu` against `src/content/work/*.json` (18 case studies). / 已扫描 **23** 个非 Fork 公开仓库，对比现有 18 篇案例：

### Active Unlisted Repos (Last 90d) · 尚未收录的活跃仓库

| Priority / 建议 | Repo / 仓库 | Lang / 语言 | Updated / 更新 | Stars | Description / 简介 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| Recommend / 强烈建议 | [pelagic-glass](https://github.com/alexxhchen-nu/pelagic-glass) | JavaScript | 4d ago | 0 | Pelagic Glass — Liquid frosted glass & multi-species shark icon themes for Obsidian, Typora 2.0, and Typora 1.x |
| Recommend / 强烈建议 | [lantern](https://github.com/alexxhchen-nu/lantern) | TypeScript | 7d ago | 0 | Lantern — a frosted-glass RSS reader (clickable prototype + research) |
| Recommend / 强烈建议 | [lantern-ios](https://github.com/alexxhchen-nu/lantern-ios) | Swift | 9d ago | 0 | Lantern — native SwiftUI iOS RSS reader |
| Recommend / 强烈建议 | [looks-bakery](https://github.com/alexxhchen-nu/looks-bakery) | Python | 16d ago | 0 | Agent skill that stores image looks as reusable blocks and bakes them into image-generation prompts, with checked, reversible writes. |
| Recommend / 强烈建议 | [ux-design-playbook-skill](https://github.com/alexxhchen-nu/ux-design-playbook-skill) | — | 17d ago | 0 | An agent skill that answers UX, product and AI-design questions from 12 distilled capability cards. |
| Optional / 可选 | [bobamama-landing](https://github.com/alexxhchen-nu/bobamama-landing) | JavaScript | 17d ago | 0 | (No GitHub description / 暂无简介) |

### Recently Updated Listed Projects (Last 14d) · 已收录项目的近期更新

- **[danmakucurve](https://github.com/alexxhchen-nu/danmakucurve)** (`CS-05`): pushed 5d ago (⭐ 0)
- **[casemoor](https://github.com/alexxhchen-nu/casemoor)** (`CS-08`): pushed 7d ago (⭐ 0)
- **[AgoraIQ](https://github.com/alexxhchen-nu/AgoraIQ)** (`CS-01`): pushed 12d ago (⭐ 0)
- **[eagle-embed](https://github.com/alexxhchen-nu/eagle-embed)** (`CS-02`): pushed 13d ago (⭐ 0)
- **[auto-frontier](https://github.com/alexxhchen-nu/auto-frontier)** (`CS-06`): pushed 13d ago (⭐ 0)

---

## 2. Live Site, Links & Bilingual Parity · 线上可用性、死链与双语体检

### Live Endpoints · 线上端点监测

| Check / 检查项 | Status / 状态 | Detail / 详情 |
| :--- | :---: | :--- |
| Homepage / 前台首页 (`/`) | ❌ | HTTP 200 · Fonts/字体 ❌ · OG ✅ |
| OG Card / 分享卡片 | ✅ | HTTP 200 |
| Keystatic CMS (`/keystatic`) | ✅ | HTTP 200 |
| Keystatic GitHub OAuth | ✅ | HTTP 307 → GitHub OAuth ✅ |
| Legacy 301 Redirect / 旧域名跳转 | ✅ | HTTP 301 → https://dev.xiaohanchen.cc/ |

### External Links · 外链健康 (31 checked)

- ❌ `src/content/work/legal-archive.json` — [Zenodo Preprint (DOI)](https://doi.org/10.5281/zenodo.23962378) (Timeout / 超时)

### EN / ZH Bilingual Parity · 中英双语一致性

- ✅ All bilingual fields and `order` values passed validation. / 全部双语与排序字段通过校验。

---

## 3. Build & Dependencies · 构建与依赖健康

- **Astro + Cloudflare Build**: ✅ Passed (5.4s) / 构建通过

| Package / 依赖包 | Current / 当前 | Latest / 最新 | Level / 级别 |
| :--- | :---: | :---: | :---: |
| `astro` | 7.4.13 | 7.5.3 | Minor / Patch |
| `@astrojs/cloudflare` | 14.4.9 | 15.0.0 | ⚠️ Major |
| `@astrojs/react` | 7.1.9 | 7.1.11 | Minor / Patch |
| `react` | 19.2.4 | 19.3.1 | Minor / Patch |
| `react-dom` | 19.2.4 | 19.3.1 | Minor / Patch |
| `wrangler` | 4.169.1 | 4.176.2 | Minor / Patch |

---

## 4. Editorial & SEO · 内容质量与 SEO 检查

- **R2 Cover Images / 实景封面覆盖**: 1 / 18 (remaining use minimal geometric SVG covers)
- **SEO Tags / 标签校验**: ✅ <title> · ✅ meta description · ✅ og:title · ✅ og:image · ✅ canonical URL · ✅ html lang

---
_Auto-generated by `scripts/weekly-audit.mjs` · Run locally via `pnpm audit:weekly --run-build`._

---

## 2026-12-24 · 首页改版上线后的三个问题（回答 @ 15:00）

### 1. Keystatic 是什么，现在能用吗？

**能用。** `/keystatic` 已在生产上线（返回 200，页面带 `Keystatic` 标记）。
`@keystatic/astro` 在 `output: 'static'` 下自动注入路由，`dist/server` 里有
`keystatic-api_Bc_wZSZX.mjs`。

它是一个**内容后台**：18 个 work 条目、experience、publications、skills、hero、cv
全是 JSON（`src/content/*/*.json`），Keystatic 给这些 JSON 套一层可视化编辑界面。

- **本地开发**：`storage: local`，直接改文件
- **生产**：`storage: github`（repo `alexxhchen-nu/xiaohanchen-portfolio`），
  在网页里编辑后直接提交到 GitHub，不用碰代码

**注意**：生产环境走 GitHub 模式，需要 Cloudflare Pages 那边配好 OAuth；
`/api/keystatic` 根路径返回 404 是正常的，子路径才有。

### 2. 英文版做了吗？

**没做。** 全站 `lang="en"`，`loadPortfolioContent()` 没有 lang 参数。

但**数据结构已经准备好了**：`keystatic.config.ts` 里 `biText()` 让每个文本字段
都有 `en` + `zh` 两份（hero、cv、work、experience、publications、skills 全部）。
现在只渲染 `en`，`zh` 字段是空转的。

要做英文版（其实现在只有英文，所以是**中文版**）只需两步：
1. `loadPortfolioContent(lang)` 加参数，返回对应语言
2. 加 `/zh` 路由（或按 Accept-Language 分流）

### 3. 以后怎么加新东西？有自动化流程吗？

**有，就是 Keystatic。** 不用写代码：

- 打开 `https://dev.xiaohanchen.cc/keystatic`
- 选 **Content → work**（或 experience / publications / skills）
- 点 **Create**，填中英双语字段
- `featured` 打勾 = 出现在首页"Selected Work"，不打勾 = 进下面的紧凑索引
- 保存 → Keystatic 直接提交到 GitHub → CI 自动构建部署

`no`（索引编号，如 CS-01）、`order`（排序）、`group`（systems / journalism）也在同一个表单里。

**唯一需要代码的地方**：`coverImage` 为空时用几何 SVG 封面，目前 18 条里只有 1 条有
R2 实景封面（见第 4 节审计）。
