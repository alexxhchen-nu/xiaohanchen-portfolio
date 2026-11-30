#!/usr/bin/env node
/**
 * Weekly Portfolio Audit — zero-dependency Node 22 ESM script
 *
 * Checks:
 *  1. GitHub Activity Radar (unlisted active repos & recent updates to listed projects)
 *  2. Content & Live Site Health (schema/order, EN/ZH parity, dead links, live endpoints)
 *  3. Build & Dependency Health (optional `pnpm build` + key dependency versions)
 *  4. Editorial & SEO Rubric (0–100 score + prioritized P0/P1/P2 action checklist)
 *
 * Output: docs/weekly-audit.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'src', 'content');
const OUTPUT_PATH = path.join(ROOT, 'docs', 'weekly-audit.md');

const GITHUB_USER = 'alexxhchen-nu';
const LIVE_ORIGIN = 'https://dev.xiaohanchen.cc';
const LEGACY_ORIGIN = 'https://xiaohanchen-portfolio.pages.dev';
const KEYSTATIC_URL = `${LIVE_ORIGIN}/keystatic`;

const IGNORE_REPOS = new Set([
  'xiaohanchen-portfolio',
  'alexxhchen-nu',
  'picgo',
]);

const WATCHED_DEPS = [
  'astro',
  '@astrojs/cloudflare',
  '@astrojs/react',
  '@keystatic/core',
  '@keystatic/astro',
  'react',
  'react-dom',
  'wrangler',
];

const RUN_BUILD = process.argv.includes('--run-build');
const NOW = new Date();
const TODAY_ISO = NOW.toISOString().slice(0, 10);

// ---------- Helpers ----------

function readJsonFiles(subdir) {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((file) => {
      const fullPath = path.join(dir, file);
      const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      return {
        id: file.replace(/\.json$/, ''),
        file: `src/content/${subdir}/${file}`,
        data,
      };
    });
}

function daysAgo(isoString) {
  if (!isoString) return Infinity;
  const ms = NOW.getTime() - new Date(isoString).getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': 'xiaohanchen-portfolio-weekly-audit/1.0',
        ...(options.headers || {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

function isBiText(val) {
  return (
    val &&
    typeof val === 'object' &&
    !Array.isArray(val) &&
    'en' in val &&
    'zh' in val &&
    typeof val.en === 'string' &&
    typeof val.zh === 'string'
  );
}

// ---------- 1. GitHub Activity Radar ----------

async function auditGitHubActivity(works, publications) {
  const referencedRepoNames = new Set();
  const repoToWork = new Map();

  const extractRepo = (url) => {
    if (typeof url !== 'string') return null;
    const m = url.match(/github\.com\/[^/]+\/([^/?#]+)/i);
    return m ? m[1].replace(/\.git$/i, '').toLowerCase() : null;
  };

  for (const w of works) {
    referencedRepoNames.add(w.id.toLowerCase());
    for (const l of w.data.links || []) {
      const r = extractRepo(l.url);
      if (r) {
        referencedRepoNames.add(r);
        repoToWork.set(r, w);
      }
    }
  }
  for (const p of publications) {
    const r = extractRepo(p.data.link);
    if (r) referencedRepoNames.add(r);
  }

  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetchWithTimeout(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`,
      { headers },
      12000,
    );
    if (!res.ok) {
      return { error: `GitHub API returned HTTP ${res.status}`, unlisted: [], updatedListed: [], totalPublic: 0 };
    }
    const repos = await res.json();
    const activeOwn = repos.filter((r) => !r.fork && !r.archived && !IGNORE_REPOS.has(r.name));

    const unlisted = [];
    const updatedListed = [];

    for (const r of activeOwn) {
      const key = r.name.toLowerCase();
      const age = daysAgo(r.pushed_at);
      if (referencedRepoNames.has(key)) {
        if (age <= 14) {
          const linkedWork = repoToWork.get(key);
          updatedListed.push({
            name: r.name,
            url: r.html_url,
            pushedDays: age,
            stars: r.stargazers_count,
            workNo: linkedWork?.data?.no || linkedWork?.id || key,
          });
        }
      } else if (age <= 90) {
        const hasDesc = Boolean(r.description && r.description.trim().length >= 12);
        const priority = hasDesc && (age <= 30 || r.stargazers_count > 0) ? '强烈建议收录' : '可选收录';
        unlisted.push({
          name: r.name,
          url: r.html_url,
          description: r.description?.trim() || '（暂无 GitHub 简介）',
          language: r.language || '—',
          pushedDays: age,
          stars: r.stargazers_count,
          priority,
        });
      }
    }

    unlisted.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority === '强烈建议收录' ? -1 : 1;
      return a.pushedDays - b.pushedDays;
    });

    return { error: null, unlisted, updatedListed, totalPublic: activeOwn.length };
  } catch (err) {
    return { error: err.message, unlisted: [], updatedListed: [], totalPublic: 0 };
  }
}

// ---------- 2. Content, Bilingual Parity & Link Health ----------

function auditContentAndParity(allGroups) {
  const schemaIssues = [];
  const parityIssues = [];
  const urlsToCheck = [];

  for (const [groupName, items] of Object.entries(allGroups)) {
    const orders = new Map();
    for (const item of items) {
      if (groupName !== 'site' && typeof item.data.order === 'number') {
        if (orders.has(item.data.order)) {
          schemaIssues.push(`\`${item.file}\` 与 \`${orders.get(item.data.order)}\` 的 \`order\` 重复（均为 ${item.data.order}）`);
        } else {
          orders.set(item.data.order, item.file);
        }
      }

      const walk = (node, keyPath) => {
        if (isBiText(node)) {
          const en = node.en.trim();
          const zh = node.zh.trim();
          if (!en || !zh) {
            parityIssues.push({
              file: item.file,
              field: keyPath,
              reason: !en ? '英文为空' : '中文为空',
            });
            return;
          }
          const enSegs = en.split('·').map((s) => s.trim()).filter(Boolean).length;
          const zhSegs = zh.split('·').map((s) => s.trim()).filter(Boolean).length;
          if (enSegs > 1 && zhSegs > 1 && enSegs !== zhSegs) {
            parityIssues.push({
              file: item.file,
              field: keyPath,
              reason: `分段数不一致（EN ${enSegs} 段 vs ZH ${zhSegs} 段，可能只改了一侧）`,
            });
            return;
          }
          // CJK density heuristic: English chars are roughly 1.5x–4x Chinese char count
          if (en.length >= 25 && zh.length >= 10) {
            const ratio = en.length / zh.length;
            if (ratio < 0.7 || ratio > 5.5) {
              parityIssues.push({
                file: item.file,
                field: keyPath,
                reason: `中英长度比例异常（EN ${en.length} 字符 vs ZH ${zh.length} 字符）`,
              });
            }
          }
          return;
        }
        if (Array.isArray(node)) {
          node.forEach((child, idx) => walk(child, `${keyPath}[${idx}]`));
        } else if (node && typeof node === 'object') {
          for (const [k, v] of Object.entries(node)) {
            walk(v, keyPath ? `${keyPath}.${k}` : k);
          }
        }
      };

      walk(item.data, '');

      // Collect URLs
      if (Array.isArray(item.data.links)) {
        for (const l of item.data.links) {
          if (typeof l.url === 'string' && /^https?:\/\//i.test(l.url)) {
            urlsToCheck.push({ source: item.file, label: l.label?.en || 'link', url: l.url });
          }
        }
      }
      if (typeof item.data.coverImage === 'string' && /^https?:\/\//i.test(item.data.coverImage)) {
        urlsToCheck.push({ source: item.file, label: 'coverImage', url: item.data.coverImage });
      }
      if (typeof item.data.link === 'string' && /^https?:\/\//i.test(item.data.link)) {
        urlsToCheck.push({ source: item.file, label: 'publication link', url: item.data.link });
      }
    }
  }

  return { schemaIssues, parityIssues, urlsToCheck };
}

async function checkExternalLinks(urls) {
  const results = [];
  for (const entry of urls) {
    try {
      let res = await fetchWithTimeout(entry.url, { method: 'HEAD', redirect: 'follow' }, 9000);
      if (res.status === 405 || res.status === 403 || res.status === 400) {
        res = await fetchWithTimeout(entry.url, { method: 'GET', redirect: 'follow' }, 9000);
      }
      if (res.status >= 200 && res.status < 400) {
        results.push({ ...entry, ok: true, status: res.status, note: 'OK' });
      } else if (res.status === 403 || res.status === 429 || res.status === 999) {
        results.push({ ...entry, ok: true, warn: true, status: res.status, note: '防爬虫/限流，建议人工抽查' });
      } else {
        results.push({ ...entry, ok: false, status: res.status, note: `HTTP ${res.status}` });
      }
    } catch (err) {
      results.push({ ...entry, ok: false, status: 'ERR', note: err.name === 'AbortError' ? '超时' : err.message });
    }
  }
  return results;
}

async function auditLiveEndpoints() {
  const checks = [];

  // 1. Homepage
  try {
    const res = await fetchWithTimeout(`${LIVE_ORIGIN}/`, { redirect: 'follow' }, 10000);
    const html = await res.text();
    const hasFonts = html.includes('Fraunces') && html.includes('Instrument+Sans');
    const hasOg = html.includes('og:image');
    checks.push({
      name: '前台首页 (`/`)',
      url: `${LIVE_ORIGIN}/`,
      ok: res.status === 200 && hasFonts && hasOg,
      detail: `HTTP ${res.status} · 字体 ${hasFonts ? '✅' : '❌'} · OG ${hasOg ? '✅' : '❌'}`,
    });
  } catch (err) {
    checks.push({ name: '前台首页 (`/`)', url: `${LIVE_ORIGIN}/`, ok: false, detail: err.message });
  }

  // 2. OG Card
  try {
    const res = await fetchWithTimeout(`${LIVE_ORIGIN}/assets/og-card.png`, { method: 'HEAD' }, 9000);
    checks.push({
      name: 'OG 分享卡片',
      url: `${LIVE_ORIGIN}/assets/og-card.png`,
      ok: res.status === 200,
      detail: `HTTP ${res.status}`,
    });
  } catch (err) {
    checks.push({ name: 'OG 分享卡片', url: `${LIVE_ORIGIN}/assets/og-card.png`, ok: false, detail: err.message });
  }

  // 3. Keystatic UI
  try {
    const res = await fetchWithTimeout(KEYSTATIC_URL, { redirect: 'manual' }, 9000);
    checks.push({
      name: 'Keystatic CMS (`/keystatic`)',
      url: KEYSTATIC_URL,
      ok: res.status === 200 || res.status === 307 || res.status === 302,
      detail: `HTTP ${res.status}`,
    });
  } catch (err) {
    checks.push({ name: 'Keystatic CMS (`/keystatic`)', url: KEYSTATIC_URL, ok: false, detail: err.message });
  }

  // 4. Keystatic OAuth Login
  try {
    const res = await fetchWithTimeout(`${LIVE_ORIGIN}/api/keystatic/github/login`, { redirect: 'manual' }, 9000);
    const loc = res.headers.get('location') || '';
    const ok = res.status === 307 && loc.startsWith('https://github.com/login/oauth/authorize');
    checks.push({
      name: 'Keystatic GitHub OAuth',
      url: `${LIVE_ORIGIN}/api/keystatic/github/login`,
      ok,
      detail: ok ? 'HTTP 307 → GitHub OAuth ✅' : `HTTP ${res.status}（请检查 Cloudflare Secrets）`,
    });
  } catch (err) {
    checks.push({ name: 'Keystatic GitHub OAuth', url: `${LIVE_ORIGIN}/api/keystatic/github/login`, ok: false, detail: err.message });
  }

  // 5. Legacy pages.dev 301 redirect
  try {
    const res = await fetchWithTimeout(`${LEGACY_ORIGIN}/`, { redirect: 'manual' }, 9000);
    const loc = res.headers.get('location') || '';
    const ok = (res.status === 301 || res.status === 308) && loc.startsWith(LIVE_ORIGIN);
    checks.push({
      name: '旧域名 301 跳转',
      url: `${LEGACY_ORIGIN}/`,
      ok,
      detail: ok ? `HTTP ${res.status} → ${loc}` : `HTTP ${res.status} (${loc || '无跳转'})`,
    });
  } catch (err) {
    checks.push({ name: '旧域名 301 跳转', url: `${LEGACY_ORIGIN}/`, ok: false, detail: err.message });
  }

  return checks;
}

// ---------- 3. Build & Dependency Health ----------

function auditDependencies() {
  try {
    let raw = '';
    try {
      raw = execSync('pnpm outdated --json', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (err) {
      // `pnpm outdated` exits with code 1 when outdated packages exist
      raw = err.stdout || '';
    }
    if (!raw.trim()) return { error: null, outdated: [] };
    const parsed = JSON.parse(raw);
    const outdated = [];
    for (const pkg of WATCHED_DEPS) {
      if (parsed[pkg]) {
        const info = parsed[pkg];
        const curMajor = String(info.current || '').split('.')[0];
        const latMajor = String(info.latest || '').split('.')[0];
        outdated.push({
          name: pkg,
          current: info.current,
          latest: info.latest,
          isMajor: curMajor !== latMajor,
        });
      }
    }
    return { error: null, outdated };
  } catch (err) {
    return { error: err.message, outdated: [] };
  }
}

function auditBuild() {
  if (!RUN_BUILD) return { ran: false, ok: true, durationSec: null, error: null };
  const start = Date.now();
  try {
    execSync('pnpm build', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { ran: true, ok: true, durationSec: ((Date.now() - start) / 1000).toFixed(1), error: null };
  } catch (err) {
    return {
      ran: true,
      ok: false,
      durationSec: ((Date.now() - start) / 1000).toFixed(1),
      error: (err.stderr || err.stdout || err.message).slice(-400),
    };
  }
}

// ---------- 4. Editorial & SEO Rubric (0-100) ----------

function auditEditorialAndSeo(works, liveChecks, parityIssues, deadLinks) {
  let score = 100;
  const suggestions = { p0: [], p1: [], p2: [] };

  // Live endpoint failures -> P0
  for (const c of liveChecks) {
    if (!c.ok) {
      score -= 15;
      suggestions.p0.push(`线上异常：**${c.name}**（${c.detail}）`);
    }
  }

  // Dead links -> P0
  for (const l of deadLinks) {
    score -= 8;
    suggestions.p0.push(`失效外链：\`${l.source}\` 中的 ${l.label}（${l.url} → ${l.note}）`);
  }

  // EN/ZH parity issues -> P1
  for (const p of parityIssues) {
    score -= 4;
    suggestions.p1.push(`双语同步：\`${p.file}\` → \`${p.field}\`：${p.reason}`);
  }

  // Case study completeness & cover images
  let withCover = 0;
  const missingLinks = [];
  const lowMetrics = [];
  for (const w of works) {
    const d = w.data;
    if (d.coverImage && d.coverImage.trim()) withCover += 1;
    if (!d.links || d.links.length === 0) missingLinks.push(`${d.no} (${w.id})`);
    if (!d.metrics || d.metrics.length < 2) lowMetrics.push(`${d.no} (${w.id})`);
    if (!d.problem?.en || !d.approach?.en || !d.outcome?.en) {
      score -= 3;
      suggestions.p1.push(`案例结构不完整：\`${w.file}\` 缺少 problem / approach / outcome 段落`);
    }
  }

  if (missingLinks.length > 0) {
    score -= Math.min(8, missingLinks.length * 2);
    suggestions.p2.push(`以下案例暂无外部演示/仓库链接，可考虑补充：${missingLinks.join('、')}`);
  }
  if (lowMetrics.length > 0) {
    score -= Math.min(6, lowMetrics.length * 2);
    suggestions.p2.push(`以下案例量化指标不足 2 项：${lowMetrics.join('、')}`);
  }
  if (withCover < works.length) {
    suggestions.p2.push(
      `实景封面覆盖率：当前 **${withCover}/${works.length}** 篇使用 Cloudflare R2 实景封面（其余使用极简几何 SVG 封面，可在 Keystatic 随时为重点案例补图）`,
    );
  }

  // index.astro SEO checks
  const indexAstroPath = path.join(ROOT, 'src', 'pages', 'index.astro');
  const seoChecks = [];
  if (fs.existsSync(indexAstroPath)) {
    const html = fs.readFileSync(indexAstroPath, 'utf8');
    const rules = [
      ['<title>', /<title>[^<]+<\/title>/],
      ['meta description', /name="description"/],
      ['og:title', /property="og:title"/],
      ['og:image', /property="og:image"/],
      ['canonical URL', /rel="canonical"/],
      ['html lang', /<html[^>]+lang="/],
    ];
    for (const [label, regex] of rules) {
      const ok = regex.test(html);
      seoChecks.push({ label, ok });
      if (!ok) {
        score -= 3;
        suggestions.p1.push(`SEO 缺失：\`src/pages/index.astro\` 缺少 ${label}`);
      }
    }
  }

  score = Math.max(0, Math.min(100, score));
  return { score, suggestions, seoChecks, withCover, totalWorks: works.length };
}

// ---------- Report Rendering ----------

function renderReport({
  gh,
  schemaIssues,
  parityIssues,
  linkResults,
  liveChecks,
  deps,
  build,
  editorial,
}) {
  const deadLinks = linkResults.filter((r) => !r.ok);
  const warnLinks = linkResults.filter((r) => r.warn);

  const p0 = [...editorial.suggestions.p0];
  const p1 = [...editorial.suggestions.p1];
  const p2 = [...editorial.suggestions.p2];

  if (build.ran && !build.ok) {
    p0.unshift(`构建失败：\`pnpm build\` 报错，请立即修复`);
  }
  for (const s of schemaIssues) p1.push(`数据校验：${s}`);
  for (const r of gh.unlisted.filter((x) => x.priority === '强烈建议收录')) {
    p1.push(`新增作品候选：**[${r.name}](${r.url})**（${r.pushedDays} 天前更新）— ${r.description}`);
  }
  for (const r of gh.updatedListed) {
    p2.push(`已收录项目近期活跃：**[${r.name}](${r.url})**（对应 \`${r.workNo}\`，${r.pushedDays} 天前更新），可检查指标/状态是否需刷新`);
  }
  for (const d of deps.outdated.filter((x) => x.isMajor)) {
    p2.push(`主版本升级可用：\`${d.name}\` ${d.current} → ${d.latest}`);
  }

  const needsUpdate = p0.length > 0 || p1.length > 0;
  const verdict = p0.length > 0
    ? `🔴 **需要立即处理**（发现 ${p0.length} 项 P0 严重问题，${p1.length} 项 P1 建议更新）`
    : needsUpdate
      ? `🟡 **建议更新作品集**（发现 ${p1.length} 项内容/双语/新项目建议，${p2.length} 项可选优化）`
      : `🟢 **状态健康，本周无需更新**（所有线上检测与内容校验均通过）`;

  const lines = [];
  lines.push(`# Weekly Portfolio Audit Report`);
  lines.push(``);
  lines.push(`> **巡检日期**：${TODAY_ISO}　|　**健康评分**：**${editorial.score} / 100**　|　**快捷编辑**：[打开 Keystatic CMS 后台](${KEYSTATIC_URL})`);
  lines.push(``);
  lines.push(`## 本周结论`);
  lines.push(``);
  lines.push(verdict);
  lines.push(``);

  // Action Checklist
  lines.push(`## 行动清单（按优先级）`);
  lines.push(``);
  if (p0.length === 0 && p1.length === 0 && p2.length === 0) {
    lines.push(`- [x] 本周无待办项，保持现状即可。`);
  } else {
    if (p0.length > 0) {
      lines.push(`### P0 · 必须修复`);
      for (const item of p0) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
    if (p1.length > 0) {
      lines.push(`### P1 · 建议本周更新`);
      for (const item of p1) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
    if (p2.length > 0) {
      lines.push(`### P2 · 可选优化`);
      for (const item of p2) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
  }

  // 1. GitHub Activity Radar
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 1. GitHub 新项目与活跃更新雷达`);
  lines.push(``);
  if (gh.error) {
    lines.push(`> ⚠️ GitHub API 拉取失败：${gh.error}`);
  } else {
    lines.push(`已扫描 \`${GITHUB_USER}\` 下 **${gh.totalPublic}** 个非 Fork 公开仓库，对比 \`src/content/work/*.json\`（共 ${editorial.totalWorks} 篇案例）：`);
    lines.push(``);
    if (gh.unlisted.length > 0) {
      lines.push(`### 尚未收录的活跃仓库（近 90 天）`);
      lines.push(``);
      lines.push(`| 建议级别 | 仓库 | 语言 | 最近更新 | Stars | 简介 |`);
      lines.push(`| :--- | :--- | :--- | :--- | :---: | :--- |`);
      for (const r of gh.unlisted) {
        lines.push(`| ${r.priority} | [${r.name}](${r.url}) | ${r.language} | ${r.pushedDays} 天前 | ${r.stars} | ${r.description.replace(/\|/g, '\\|')} |`);
      }
      lines.push(``);
    } else {
      lines.push(`- ✅ 近 90 天内没有遗漏的公开新项目。`);
      lines.push(``);
    }

    if (gh.updatedListed.length > 0) {
      lines.push(`### 已收录项目的近期更新（近 14 天）`);
      lines.push(``);
      for (const r of gh.updatedListed) {
        lines.push(`- **[${r.name}](${r.url})**（作品集编号 \`${r.workNo}\`）：${r.pushedDays} 天前有新提交（⭐ ${r.stars}）`);
      }
      lines.push(``);
    }
  }

  // 2. Live Site, Links & Bilingual Health
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 2. 线上可用性、死链与双语体检`);
  lines.push(``);
  lines.push(`### 线上端点监测`);
  lines.push(``);
  lines.push(`| 检查项 | 状态 | 详情 |`);
  lines.push(`| :--- | :---: | :--- |`);
  for (const c of liveChecks) {
    lines.push(`| ${c.name} | ${c.ok ? '✅' : '❌'} | ${c.detail} |`);
  }
  lines.push(``);

  lines.push(`### 外链健康（共检测 ${linkResults.length} 条）`);
  lines.push(``);
  if (deadLinks.length === 0 && warnLinks.length === 0) {
    lines.push(`- ✅ 全部 ${linkResults.length} 条外链均可正常访问。`);
  } else {
    for (const l of deadLinks) {
      lines.push(`- ❌ \`${l.source}\` — [${l.label}](${l.url})（${l.note}）`);
    }
    for (const l of warnLinks) {
      lines.push(`- ⚠️ \`${l.source}\` — [${l.label}](${l.url})（HTTP ${l.status} · ${l.note}）`);
    }
  }
  lines.push(``);

  lines.push(`### 中英双语一致性检查`);
  lines.push(``);
  if (parityIssues.length === 0 && schemaIssues.length === 0) {
    lines.push(`- ✅ 全部中英双语字段与排序字段均通过校验。`);
  } else {
    for (const s of schemaIssues) lines.push(`- ⚠️ ${s}`);
    for (const p of parityIssues) {
      lines.push(`- ⚠️ \`${p.file}\` → \`${p.field}\`：${p.reason}`);
    }
  }
  lines.push(``);

  // 3. Build & Dependency Health
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 3. 构建与依赖健康`);
  lines.push(``);
  if (build.ran) {
    lines.push(`- **Astro + Cloudflare 构建**：${build.ok ? `✅ 通过（耗时 ${build.durationSec}s）` : `❌ 失败（${build.durationSec}s）`}`);
    if (!build.ok && build.error) {
      lines.push('```text');
      lines.push(build.error);
      lines.push('```');
    }
  } else {
    lines.push(`- **Astro + Cloudflare 构建**：本次未传 \`--run-build\`，跳过（GitHub Actions 每周自动开启构建验证）。`);
  }
  lines.push(``);

  if (deps.error) {
    lines.push(`- ⚠️ 依赖检查出错：${deps.error}`);
  } else if (deps.outdated.length === 0) {
    lines.push(`- ✅ 全部核心依赖（Astro / Keystatic / React / Wrangler）均为最新。`);
  } else {
    lines.push(`| 依赖包 | 当前版本 | 最新版本 | 级别 |`);
    lines.push(`| :--- | :---: | :---: | :---: |`);
    for (const d of deps.outdated) {
      lines.push(`| \`${d.name}\` | ${d.current} | ${d.latest} | ${d.isMajor ? '⚠️ Major' : 'Minor / Patch'} |`);
    }
  }
  lines.push(``);

  // 4. Editorial & SEO
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 4. 内容质量与 SEO 检查`);
  lines.push(``);
  lines.push(`- **R2 实景封面覆盖**：${editorial.withCover} / ${editorial.totalWorks} 篇（其余展示极简几何 SVG 封面）`);
  lines.push(`- **SEO 标签校验**：${editorial.seoChecks.map((s) => `${s.ok ? '✅' : '❌'} ${s.label}`).join(' · ')}`);
  lines.push(``);
  lines.push(`---`);
  lines.push(`_由 \`scripts/weekly-audit.mjs\` 自动生成 · 可运行 \`pnpm audit:weekly --run-build\` 本地复现。_`);
  lines.push(``);

  return lines.join('\n');
}

// ---------- Main ----------

async function main() {
  const allGroups = {
    site: readJsonFiles('site'),
    work: readJsonFiles('work'),
    experience: readJsonFiles('experience'),
    publications: readJsonFiles('publications'),
    skills: readJsonFiles('skills'),
  };

  console.log('1/4 Scanning GitHub public repos...');
  const gh = await auditGitHubActivity(allGroups.work, allGroups.publications);

  console.log('2/4 Checking bilingual parity, external links & live endpoints...');
  const { schemaIssues, parityIssues, urlsToCheck } = auditContentAndParity(allGroups);
  const [linkResults, liveChecks] = await Promise.all([
    checkExternalLinks(urlsToCheck),
    auditLiveEndpoints(),
  ]);

  console.log('3/4 Checking dependencies & build...');
  const deps = auditDependencies();
  const build = auditBuild();

  console.log('4/4 Computing editorial & SEO score...');
  const deadLinks = linkResults.filter((r) => !r.ok);
  const editorial = auditEditorialAndSeo(allGroups.work, liveChecks, parityIssues, deadLinks);

  const markdown = renderReport({
    gh,
    schemaIssues,
    parityIssues,
    linkResults,
    liveChecks,
    deps,
    build,
    editorial,
  });

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, markdown, 'utf8');
  console.log(`Done! Report written to ${path.relative(ROOT, OUTPUT_PATH)} (Score: ${editorial.score}/100)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
