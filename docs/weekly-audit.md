# Weekly Portfolio Audit Report

> **巡检日期**：2026-11-30　|　**健康评分**：**88 / 100**　|　**快捷编辑**：[打开 Keystatic CMS 后台](https://dev.xiaohanchen.cc/keystatic)

## 本周结论

🔴 **需要立即处理**（发现 1 项 P0 严重问题，10 项 P1 建议更新）

## 行动清单（按优先级）

### P0 · 必须修复
- [ ] 失效外链：`src/content/publications/pub-02.json` 中的 publication link（https://alexxhchen-nu--project4-multimodal-api.us-east.modal.run → HTTP 404）

### P1 · 建议本周更新
- [ ] 双语同步：`src/content/site/hero.json` → `meta`：分段数不一致（EN 3 段 vs ZH 4 段，可能只改了一侧）
- [ ] 新增作品候选：**[archive-seance](https://github.com/alexxhchen-nu/archive-seance)**（0 天前更新）— Archive Séance — Chrome MV3 extension: PDF entity graph with Firebase AI Logic hybrid inference (Gemini Nano + cloud fallback)
- [ ] 新增作品候选：**[AgoraIQ](https://github.com/alexxhchen-nu/AgoraIQ)**（0 天前更新）— AgoraIQ — Empirically grounded automated qualitative coding, discourse graph extraction, and agent-based social simulation for Computational Social Science, built on risk-tiered safety guardrails.
- [ ] 新增作品候选：**[oil-studio-suite](https://github.com/alexxhchen-nu/oil-studio-suite)**（0 天前更新）— Antigravity-native EGM-style plugin unifying Oil UI Pro, multi-source UI inspiration, VibeHub, and 4 isolated subagents
- [ ] 新增作品候选：**[inkstone-workspace](https://github.com/alexxhchen-nu/inkstone-workspace)**（2 天前更新）— Obsidian starter vault in Simplified and Traditional Chinese
- [ ] 新增作品候选：**[MaestrIQ](https://github.com/alexxhchen-nu/MaestrIQ)**（3 天前更新）— MaestrIQ — Orchestrate your everyday files and multi-step tasks with plain-English clarity, safety guardrails, and step-by-step confidence.
- [ ] 新增作品候选：**[readme-orchestrator](https://github.com/alexxhchen-nu/readme-orchestrator)**（10 天前更新）— Intelligent README design router, component blueprint library, and 100-point rubric auditor for Agent Skills runtimes — 智能 README 视觉路由、组件蓝图仓与 100 分六维审计总控台。
- [ ] 新增作品候选：**[pear](https://github.com/alexxhchen-nu/pear)**（12 天前更新）— Local, declarative AI model gateway in one static binary: OpenAI/Anthropic/Responses protocols, routing groups, quota-aware OAuth pools. Install with mise.
- [ ] 新增作品候选：**[andrej-karpathy-perspective](https://github.com/alexxhchen-nu/andrej-karpathy-perspective)**（23 天前更新）— Andrej Karpathy 的工程思维与编码框架 — a distilled toolkit of Karpathy's training recipes, reliability frameworks (march of nines), minimal-implementation philosophy, and practical LLM/agent usage patterns. 纯实用向，非角色扮演。
- [ ] 新增作品候选：**[ai-creators-on-x](https://github.com/alexxhchen-nu/ai-creators-on-x)**（23 天前更新）— 20 Chinese X AI Creators (1,145 Tech Posts) Distilled into 6 Callable RIA++ Agent Playbooks · Cangjie v2.5 × Darwin v2.1

### P2 · 可选优化
- [ ] 实景封面覆盖率：当前 **0/9** 篇使用 Cloudflare R2 实景封面（其余使用极简几何 SVG 封面，可在 Keystatic 随时为重点案例补图）
- [ ] 已收录项目近期活跃：**[psychtool](https://github.com/alexxhchen-nu/psychtool)**（对应 `CS-05`，3 天前更新），可检查指标/状态是否需刷新
- [ ] 已收录项目近期活跃：**[untangle](https://github.com/alexxhchen-nu/untangle)**（对应 `CS-03`，6 天前更新），可检查指标/状态是否需刷新
- [ ] 已收录项目近期活跃：**[archaeo-tomb-parser](https://github.com/alexxhchen-nu/archaeo-tomb-parser)**（对应 `CS-03`，10 天前更新），可检查指标/状态是否需刷新
- [ ] 已收录项目近期活跃：**[livekit-market-research-agent](https://github.com/alexxhchen-nu/livekit-market-research-agent)**（对应 `CS-01`，12 天前更新），可检查指标/状态是否需刷新

---

## 1. GitHub 新项目与活跃更新雷达

已扫描 `alexxhchen-nu` 下 **16** 个非 Fork 公开仓库，对比 `src/content/work/*.json`（共 9 篇案例）：

### 尚未收录的活跃仓库（近 90 天）

| 建议级别 | 仓库 | 语言 | 最近更新 | Stars | 简介 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| 强烈建议收录 | [archive-seance](https://github.com/alexxhchen-nu/archive-seance) | TypeScript | 0 天前 | 0 | Archive Séance — Chrome MV3 extension: PDF entity graph with Firebase AI Logic hybrid inference (Gemini Nano + cloud fallback) |
| 强烈建议收录 | [AgoraIQ](https://github.com/alexxhchen-nu/AgoraIQ) | Python | 0 天前 | 0 | AgoraIQ — Empirically grounded automated qualitative coding, discourse graph extraction, and agent-based social simulation for Computational Social Science, built on risk-tiered safety guardrails. |
| 强烈建议收录 | [oil-studio-suite](https://github.com/alexxhchen-nu/oil-studio-suite) | — | 0 天前 | 0 | Antigravity-native EGM-style plugin unifying Oil UI Pro, multi-source UI inspiration, VibeHub, and 4 isolated subagents |
| 强烈建议收录 | [inkstone-workspace](https://github.com/alexxhchen-nu/inkstone-workspace) | Python | 2 天前 | 0 | Obsidian starter vault in Simplified and Traditional Chinese |
| 强烈建议收录 | [MaestrIQ](https://github.com/alexxhchen-nu/MaestrIQ) | Python | 3 天前 | 1 | MaestrIQ — Orchestrate your everyday files and multi-step tasks with plain-English clarity, safety guardrails, and step-by-step confidence. |
| 强烈建议收录 | [readme-orchestrator](https://github.com/alexxhchen-nu/readme-orchestrator) | Python | 10 天前 | 0 | Intelligent README design router, component blueprint library, and 100-point rubric auditor for Agent Skills runtimes — 智能 README 视觉路由、组件蓝图仓与 100 分六维审计总控台。 |
| 强烈建议收录 | [pear](https://github.com/alexxhchen-nu/pear) | Go | 12 天前 | 0 | Local, declarative AI model gateway in one static binary: OpenAI/Anthropic/Responses protocols, routing groups, quota-aware OAuth pools. Install with mise. |
| 强烈建议收录 | [andrej-karpathy-perspective](https://github.com/alexxhchen-nu/andrej-karpathy-perspective) | — | 23 天前 | 0 | Andrej Karpathy 的工程思维与编码框架 — a distilled toolkit of Karpathy's training recipes, reliability frameworks (march of nines), minimal-implementation philosophy, and practical LLM/agent usage patterns. 纯实用向，非角色扮演。 |
| 强烈建议收录 | [ai-creators-on-x](https://github.com/alexxhchen-nu/ai-creators-on-x) | TypeScript | 23 天前 | 0 | 20 Chinese X AI Creators (1,145 Tech Posts) Distilled into 6 Callable RIA++ Agent Playbooks · Cangjie v2.5 × Darwin v2.1 |
| 可选收录 | [bobamama-landing](https://github.com/alexxhchen-nu/bobamama-landing) | JavaScript | 0 天前 | 0 | （暂无 GitHub 简介） |
| 可选收录 | [danmakucurve](https://github.com/alexxhchen-nu/danmakucurve) | Python | 6 天前 | 0 | （暂无 GitHub 简介） |

### 已收录项目的近期更新（近 14 天）

- **[psychtool](https://github.com/alexxhchen-nu/psychtool)**（作品集编号 `CS-05`）：3 天前有新提交（⭐ 0）
- **[untangle](https://github.com/alexxhchen-nu/untangle)**（作品集编号 `CS-03`）：6 天前有新提交（⭐ 0）
- **[archaeo-tomb-parser](https://github.com/alexxhchen-nu/archaeo-tomb-parser)**（作品集编号 `CS-03`）：10 天前有新提交（⭐ 0）
- **[livekit-market-research-agent](https://github.com/alexxhchen-nu/livekit-market-research-agent)**（作品集编号 `CS-01`）：12 天前有新提交（⭐ 0）

---

## 2. 线上可用性、死链与双语体检

### 线上端点监测

| 检查项 | 状态 | 详情 |
| :--- | :---: | :--- |
| 前台首页 (`/`) | ✅ | HTTP 200 · 字体 ✅ · OG ✅ |
| OG 分享卡片 | ✅ | HTTP 200 |
| Keystatic CMS (`/keystatic`) | ✅ | HTTP 200 |
| Keystatic GitHub OAuth | ✅ | HTTP 307 → GitHub OAuth ✅ |
| 旧域名 301 跳转 | ✅ | HTTP 301 → https://dev.xiaohanchen.cc/ |

### 外链健康（共检测 13 条）

- ❌ `src/content/publications/pub-02.json` — [publication link](https://alexxhchen-nu--project4-multimodal-api.us-east.modal.run)（HTTP 404）

### 中英双语一致性检查

- ⚠️ `src/content/site/hero.json` → `meta`：分段数不一致（EN 3 段 vs ZH 4 段，可能只改了一侧）

---

## 3. 构建与依赖健康

- **Astro + Cloudflare 构建**：✅ 通过（耗时 15.5s）

| 依赖包 | 当前版本 | 最新版本 | 级别 |
| :--- | :---: | :---: | :---: |
| `react` | 19.2.4 | 19.3.1 | Minor / Patch |
| `react-dom` | 19.2.4 | 19.3.1 | Minor / Patch |

---

## 4. 内容质量与 SEO 检查

- **R2 实景封面覆盖**：0 / 9 篇（其余展示极简几何 SVG 封面）
- **SEO 标签校验**：✅ <title> · ✅ meta description · ✅ og:title · ✅ og:image · ✅ canonical URL · ✅ html lang

---
_由 `scripts/weekly-audit.mjs` 自动生成 · 可运行 `pnpm audit:weekly --run-build` 本地复现。_
