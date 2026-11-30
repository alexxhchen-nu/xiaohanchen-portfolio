<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://dev.xiaohanchen.cc">
    <img src="./docs/readme/zh/hero.png" width="100%" alt="陈晓涵（Alex）个人作品集 — Liquid Editorial 视觉体系，基于 Astro 7、Keystatic CMS、Cloudflare Workers 与每周自动巡检">
  </a>
</p>

<p align="center">
  <a href="https://dev.xiaohanchen.cc"><strong>在线访问</strong></a> ·
  <a href="https://dev.xiaohanchen.cc/keystatic"><strong>Keystatic 后台</strong></a> ·
  <a href="./DESIGN.md"><strong>设计规范</strong></a> ·
  <a href="./docs/weekly-audit.md"><strong>每周巡检报告</strong></a>
</p>

---

## 首屏实景

把编辑排版、结构化案例研究与自动化运维统一在一个仓库里——线上通过 **Keystatic** 浏览器可视化编辑，每周自动体检并推送到手机。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://dev.xiaohanchen.cc">
        <img src="./docs/readme/preview-home.png" width="100%" alt="dev.xiaohanchen.cc 前台首页实景截图">
      </a>
      <br />
      <sub><strong>前台首页</strong> — Liquid Editorial 体系（<code>#ECEEF2</code> 画布 · Fraunces × Instrument Sans × JetBrains Mono）</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://dev.xiaohanchen.cc/keystatic">
        <img src="./docs/readme/preview-keystatic.png" width="100%" alt="Keystatic CMS 后台工作台截图，统一管理 Hero、案例、经历、论文与技能">
      </a>
      <br />
      <sub><strong>开箱即用 CMS</strong> — 官方 Keystatic 后台（<code>/keystatic</code>），保存即自动提交至 Git</sub>
    </td>
  </tr>
</table>

## 核心特性

| 视觉设计体系 | Git 托管无头后台 | 每周自动巡检与推送 |
| --- | --- | --- |
| 遵循 [DESIGN.md](./DESIGN.md) 的 **Liquid Editorial** 规范：液态玻璃悬浮卡片、18 套定制极简几何 SVG 封面（`src/CaseCover.tsx`），并支持随时贴入 Cloudflare R2 实景封面。 | **Keystatic**（[keystatic.config.ts](./keystatic.config.ts)）以结构化双语 JSON 托管全部内容于 `src/content/`——零外部数据库、零平台锁定、完整 Git 版本历史。 | **每周巡检**（[weekly-audit.mjs](./scripts/weekly-audit.mjs)）自动扫描 GitHub 新项目、线上端点、外链死链、中英一致性和构建健康，通过 **ntfy.sh** 秒推到 iOS / Android。 |

## 系统架构

<p align="center">
  <img src="./docs/readme/zh/architecture.png" width="100%" alt="系统架构图：Keystatic CMS 编辑提交 Git JSON，Astro 7 构建至 Cloudflare Workers 与 R2，每周巡检推送至 ntfy.sh">
</p>

- **内容集合（`src/content/`）**：`site/hero.json`（个人简介单例）、`work/*.json`（18 篇案例）、`experience/*.json`（6 段经历）、`publications/*.json`（4 篇论文）、`skills/*.json`（4 组技能）。
- **开发 / 生产自动分流（`astro.config.mjs`）**：本地 `pnpm dev` 使用 Astro Node.js 服务，Keystatic 本地模式零配置直接读写 `src/content/`；`pnpm build` 自动启用 `@astrojs/cloudflare` 生成边缘部署产物。

## 快速开始

```bash
pnpm install --frozen-lockfile
pnpm dev
# 作品集前台：       http://localhost:4321/
# Keystatic 后台：   http://localhost:4321/keystatic
```

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务与零配置 Keystatic 本地编辑器 |
| `pnpm build` | 构建静态预渲染前台 + Cloudflare Workers 服务端产物 |
| `pnpm audit:weekly` | 运行四维作品集健康巡检并刷新 `docs/weekly-audit.md` |
| `pnpm audit:weekly --run-build` | 完整巡检（含真实 `pnpm build` 构建验证） |

## 每周自动化巡检

每周一 `14:00 UTC`（北京时间 22:00，且支持随时在 Actions 手动触发），[weekly-audit.yml](./.github/workflows/weekly-audit.yml) 会自动执行：

1. **新项目雷达**：扫描 `alexxhchen-nu` 公开仓库并对比 `src/content/work/*.json`，提示尚未收录的活跃新项目与已收录项目的最新进展。
2. **线上与双语体检**：探测 `/`、`/assets/og-card.png`、`/keystatic`、OAuth `307` 与旧域名 `301`，检测全部外链并校验 EN/ZH 字段一致性。
3. **构建与依赖健康**：验证 `pnpm build` 并追踪 `astro`、`@keystatic/*`、`react`、`wrangler` 版本动态。
4. **双语周报与手机推送**：输出 0–100 分中英双语报告至 [docs/weekly-audit.md](./docs/weekly-audit.md)（带 `[skip ci]` 防重复构建），并通过 **ntfy.sh**（或 **Pushover**）推送至手机，通知自带「查看周报」与「打开 Keystatic」双按钮。

<details>
<summary><strong>线上密钥配置与旧域名重定向</strong></summary>

<br />

**Cloudflare Workers（`xiaohanchen-portfolio` → Settings → Variables and Secrets）**
- `KEYSTATIC_GITHUB_CLIENT_ID` — 已持久化在 `wrangler.toml` `[vars]`
- `KEYSTATIC_GITHUB_CLIENT_SECRET` — Cloudflare Secret
- `KEYSTATIC_SECRET` — Cloudflare Secret（32 位以上随机字符串）

**GitHub Actions Secrets（仓库 Settings → Secrets → Actions）**
- `NTFY_TOPIC_URL` — 例如 `https://ntfy.sh/<你的随机私有Topic>`（支持 iOS & Android 同时接收）
- 可选：`NTFY_TOKEN`，或 `PUSHOVER_APP_TOKEN` + `PUSHOVER_USER_KEY`

**旧域名 301 永久重定向**
- `https://xiaohanchen-portfolio.pages.dev/*` → `301` → `https://dev.xiaohanchen.cc/*`
- `https://xiaohanchen-portfolio.vercel.app/*` → `301` → `https://dev.xiaohanchen.cc/*`

</details>
