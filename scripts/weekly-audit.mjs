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
        const priority = hasDesc && (age <= 30 || r.stargazers_count > 0) ? 'Recommend / 强烈建议' : 'Optional / 可选';
        unlisted.push({
          name: r.name,
          url: r.html_url,
          description: r.description?.trim() || '(No GitHub description / 暂无简介)',
          language: r.language || '—',
          pushedDays: age,
          stars: r.stargazers_count,
          priority,
        });
      }
    }

    unlisted.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority.startsWith('Recommend') ? -1 : 1;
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
          schemaIssues.push(
            `Duplicate \`order\` (${item.data.order}) in \`${item.file}\` and \`${orders.get(item.data.order)}\` / 排序值重复`,
          );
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
              reason: !en ? 'Missing EN text / 英文为空' : 'Missing ZH text / 中文为空',
            });
            return;
          }
          const enSegs = en.split('·').map((s) => s.trim()).filter(Boolean).length;
          const zhSegs = zh.split('·').map((s) => s.trim()).filter(Boolean).length;
          if (enSegs > 1 && zhSegs > 1 && enSegs !== zhSegs) {
            parityIssues.push({
              file: item.file,
              field: keyPath,
              reason: `Segment mismatch (EN ${enSegs} vs ZH ${zhSegs}) / 分段数不一致，可能只更新了一侧`,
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
                reason: `Length drift (EN ${en.length} chars vs ZH ${zh.length} chars) / 中英长度比例异常`,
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
      let res;
      try {
        res = await fetchWithTimeout(entry.url, { method: 'HEAD', redirect: 'follow' }, 9000);
      } catch (firstErr) {
        if (firstErr.name === 'AbortError') {
          res = await fetchWithTimeout(entry.url, { method: 'GET', redirect: 'follow' }, 15000);
        } else {
          throw firstErr;
        }
      }
      if (res.status === 405 || res.status === 403 || res.status === 400) {
        res = await fetchWithTimeout(entry.url, { method: 'GET', redirect: 'follow' }, 9000);
      }
      if (res.status >= 200 && res.status < 400) {
        results.push({ ...entry, ok: true, status: res.status, note: 'OK' });
      } else if (res.status === 403 || res.status === 429 || res.status === 999) {
        results.push({
          ...entry,
          ok: true,
          warn: true,
          status: res.status,
          note: 'Bot-blocked / rate-limited — verify manually / 防爬虫拦截，建议人工抽查',
        });
      } else {
        results.push({ ...entry, ok: false, status: res.status, note: `HTTP ${res.status}` });
      }
    } catch (err) {
      results.push({
        ...entry,
        ok: false,
        status: 'ERR',
        note: err.name === 'AbortError' ? 'Timeout / 超时' : err.message,
      });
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
    // Actual stack: Instrument Sans via Google Fonts, Instrument Serif + Cal Sans self-hosted (/fonts/*.woff2).
    // (Fraunces was the old display face; the live build ships Instrument Serif — see DESIGN.md drift.)
    const hasFonts = html.includes('Instrument+Sans') && html.includes('instrument-serif');
    const hasOg = html.includes('og:image');
    checks.push({
      name: 'Homepage / 前台首页 (`/`)',
      url: `${LIVE_ORIGIN}/`,
      ok: res.status === 200 && hasFonts && hasOg,
      detail: `HTTP ${res.status} · Fonts/字体 ${hasFonts ? '✅' : '❌'} · OG ${hasOg ? '✅' : '❌'}`,
    });
  } catch (err) {
    checks.push({ name: 'Homepage / 前台首页 (`/`)', url: `${LIVE_ORIGIN}/`, ok: false, detail: err.message });
  }

  // 2. OG Card
  try {
    const res = await fetchWithTimeout(`${LIVE_ORIGIN}/assets/og-card.png`, { method: 'HEAD' }, 9000);
    checks.push({
      name: 'OG Card / 分享卡片',
      url: `${LIVE_ORIGIN}/assets/og-card.png`,
      ok: res.status === 200,
      detail: `HTTP ${res.status}`,
    });
  } catch (err) {
    checks.push({ name: 'OG Card / 分享卡片', url: `${LIVE_ORIGIN}/assets/og-card.png`, ok: false, detail: err.message });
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
      detail: ok ? 'HTTP 307 → GitHub OAuth ✅' : `HTTP ${res.status} (Check Cloudflare Secrets / 请检查密钥)`,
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
      name: 'Legacy 301 Redirect / 旧域名跳转',
      url: `${LEGACY_ORIGIN}/`,
      ok,
      detail: ok ? `HTTP ${res.status} → ${loc}` : `HTTP ${res.status} (${loc || 'no redirect'})`,
    });
  } catch (err) {
    checks.push({ name: 'Legacy 301 Redirect / 旧域名跳转', url: `${LEGACY_ORIGIN}/`, ok: false, detail: err.message });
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
      suggestions.p0.push(`Live check failed / 线上异常: **${c.name}** (${c.detail})`);
    }
  }

  // Dead links -> P0
  for (const l of deadLinks) {
    score -= 8;
    suggestions.p0.push(`Broken link / 失效外链: \`${l.source}\` → ${l.label} (${l.url} → ${l.note})`);
  }

  // EN/ZH parity issues -> P1
  for (const p of parityIssues) {
    score -= 4;
    suggestions.p1.push(`Bilingual sync / 双语同步: \`${p.file}\` → \`${p.field}\` — ${p.reason}`);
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
      suggestions.p1.push(`Incomplete case structure / 案例结构缺失: \`${w.file}\` (missing problem/approach/outcome)`);
    }
  }

  if (missingLinks.length > 0) {
    score -= Math.min(8, missingLinks.length * 2);
    suggestions.p2.push(`Cases without external links / 暂无外链案例: ${missingLinks.join(', ')}`);
  }
  if (lowMetrics.length > 0) {
    score -= Math.min(6, lowMetrics.length * 2);
    suggestions.p2.push(`Cases with <2 quantified metrics / 量化指标不足 2 项: ${lowMetrics.join(', ')}`);
  }
  if (withCover < works.length) {
    suggestions.p2.push(
      `R2 cover image coverage / 实景封面覆盖率: **${withCover}/${works.length}** (others use minimal geometric SVG covers; add R2 URLs in Keystatic anytime)`,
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
        suggestions.p1.push(`Missing SEO tag / SEO 缺失: \`src/pages/index.astro\` → ${label}`);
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
    p0.unshift(`Build failed / 构建失败: \`pnpm build\` exited with error`);
  }
  for (const s of schemaIssues) p1.push(`Schema check / 数据校验: ${s}`);
  for (const r of gh.unlisted.filter((x) => x.priority.startsWith('Recommend'))) {
    p1.push(`New project candidate / 新增作品候选: **[${r.name}](${r.url})** (${r.pushedDays}d ago) — ${r.description}`);
  }
  for (const r of gh.updatedListed) {
    p2.push(
      `Active listed project / 已收录项目活跃: **[${r.name}](${r.url})** (\`${r.workNo}\`, ${r.pushedDays}d ago) — consider refreshing metrics/status`,
    );
  }
  for (const d of deps.outdated.filter((x) => x.isMajor)) {
    p2.push(`Major upgrade available / 主版本更新: \`${d.name}\` ${d.current} → ${d.latest}`);
  }

  const needsUpdate = p0.length > 0 || p1.length > 0;
  const verdict = p0.length > 0
    ? `🔴 **Action Required / 需要立即处理** — ${p0.length} P0 critical issue(s), ${p1.length} P1 update suggestion(s)`
    : needsUpdate
      ? `🟡 **Update Recommended / 建议更新作品集** — ${p1.length} P1 content/project suggestion(s), ${p2.length} P2 optional polish item(s)`
      : `🟢 **Healthy — No Update Needed / 状态健康，本周无需更新**`;

  const lines = [];
  lines.push(`# Weekly Portfolio Audit Report · 作品集每周巡检报告`);
  lines.push(``);
  lines.push(
    `> **Date / 日期**: ${TODAY_ISO}　|　**Health Score / 健康分**: **${editorial.score} / 100**　|　**Quick Edit / 快捷编辑**: [Open Keystatic CMS](${KEYSTATIC_URL})`,
  );
  lines.push(``);
  lines.push(`## Verdict · 本周结论`);
  lines.push(``);
  lines.push(verdict);
  lines.push(``);

  // Action Checklist
  lines.push(`## Action Checklist · 行动清单`);
  lines.push(``);
  if (p0.length === 0 && p1.length === 0 && p2.length === 0) {
    lines.push(`- [x] Nothing urgent this week. / 本周无待办项，保持现状即可。`);
  } else {
    if (p0.length > 0) {
      lines.push(`### P0 · Must Fix / 必须修复`);
      for (const item of p0) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
    if (p1.length > 0) {
      lines.push(`### P1 · Recommended Updates / 建议本周更新`);
      for (const item of p1) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
    if (p2.length > 0) {
      lines.push(`### P2 · Optional Polish / 可选优化`);
      for (const item of p2) lines.push(`- [ ] ${item}`);
      lines.push(``);
    }
  }

  // 1. GitHub Activity Radar
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 1. GitHub Activity Radar · 新项目与动态雷达`);
  lines.push(``);
  if (gh.error) {
    lines.push(`> ⚠️ GitHub API error / 拉取失败: ${gh.error}`);
  } else {
    lines.push(
      `Scanned **${gh.totalPublic}** non-fork public repos under \`${GITHUB_USER}\` against \`src/content/work/*.json\` (${editorial.totalWorks} case studies). / 已扫描 **${gh.totalPublic}** 个非 Fork 公开仓库，对比现有 ${editorial.totalWorks} 篇案例：`,
    );
    lines.push(``);
    if (gh.unlisted.length > 0) {
      lines.push(`### Active Unlisted Repos (Last 90d) · 尚未收录的活跃仓库`);
      lines.push(``);
      lines.push(`| Priority / 建议 | Repo / 仓库 | Lang / 语言 | Updated / 更新 | Stars | Description / 简介 |`);
      lines.push(`| :--- | :--- | :--- | :--- | :---: | :--- |`);
      for (const r of gh.unlisted) {
        lines.push(
          `| ${r.priority} | [${r.name}](${r.url}) | ${r.language} | ${r.pushedDays}d ago | ${r.stars} | ${r.description.replace(/\|/g, '\\|')} |`,
        );
      }
      lines.push(``);
    } else {
      lines.push(`- ✅ No unlisted active public repos in the last 90 days. / 近 90 天内没有遗漏的公开新项目。`);
      lines.push(``);
    }

    if (gh.updatedListed.length > 0) {
      lines.push(`### Recently Updated Listed Projects (Last 14d) · 已收录项目的近期更新`);
      lines.push(``);
      for (const r of gh.updatedListed) {
        lines.push(`- **[${r.name}](${r.url})** (\`${r.workNo}\`): pushed ${r.pushedDays}d ago (⭐ ${r.stars})`);
      }
      lines.push(``);
    }
  }

  // 2. Live Site, Links & Bilingual Health
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 2. Live Site, Links & Bilingual Parity · 线上可用性、死链与双语体检`);
  lines.push(``);
  lines.push(`### Live Endpoints · 线上端点监测`);
  lines.push(``);
  lines.push(`| Check / 检查项 | Status / 状态 | Detail / 详情 |`);
  lines.push(`| :--- | :---: | :--- |`);
  for (const c of liveChecks) {
    lines.push(`| ${c.name} | ${c.ok ? '✅' : '❌'} | ${c.detail} |`);
  }
  lines.push(``);

  lines.push(`### External Links · 外链健康 (${linkResults.length} checked)`);
  lines.push(``);
  if (deadLinks.length === 0 && warnLinks.length === 0) {
    lines.push(`- ✅ All ${linkResults.length} external links are reachable. / 全部外链均可正常访问。`);
  } else {
    for (const l of deadLinks) {
      lines.push(`- ❌ \`${l.source}\` — [${l.label}](${l.url}) (${l.note})`);
    }
    for (const l of warnLinks) {
      lines.push(`- ⚠️ \`${l.source}\` — [${l.label}](${l.url}) (HTTP ${l.status} · ${l.note})`);
    }
  }
  lines.push(``);

  lines.push(`### EN / ZH Bilingual Parity · 中英双语一致性`);
  lines.push(``);
  if (parityIssues.length === 0 && schemaIssues.length === 0) {
    lines.push(`- ✅ All bilingual fields and \`order\` values passed validation. / 全部双语与排序字段通过校验。`);
  } else {
    for (const s of schemaIssues) lines.push(`- ⚠️ ${s}`);
    for (const p of parityIssues) {
      lines.push(`- ⚠️ \`${p.file}\` → \`${p.field}\`: ${p.reason}`);
    }
  }
  lines.push(``);

  // 3. Build & Dependency Health
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 3. Build & Dependencies · 构建与依赖健康`);
  lines.push(``);
  if (build.ran) {
    lines.push(
      `- **Astro + Cloudflare Build**: ${build.ok ? `✅ Passed (${build.durationSec}s) / 构建通过` : `❌ Failed (${build.durationSec}s) / 构建失败`}`,
    );
    if (!build.ok && build.error) {
      lines.push('```text');
      lines.push(build.error);
      lines.push('```');
    }
  } else {
    lines.push(`- **Astro + Cloudflare Build**: Skipped (pass \`--run-build\` to enable; enabled by default in GitHub Actions).`);
  }
  lines.push(``);

  if (deps.error) {
    lines.push(`- ⚠️ Dependency check error / 依赖检查出错: ${deps.error}`);
  } else if (deps.outdated.length === 0) {
    lines.push(`- ✅ All core dependencies (Astro / Keystatic / React / Wrangler) are up to date. / 核心依赖均为最新。`);
  } else {
    lines.push(`| Package / 依赖包 | Current / 当前 | Latest / 最新 | Level / 级别 |`);
    lines.push(`| :--- | :---: | :---: | :---: |`);
    for (const d of deps.outdated) {
      lines.push(`| \`${d.name}\` | ${d.current} | ${d.latest} | ${d.isMajor ? '⚠️ Major' : 'Minor / Patch'} |`);
    }
  }
  lines.push(``);

  // 4. Editorial & SEO
  lines.push(`---`);
  lines.push(``);
  lines.push(`## 4. Editorial & SEO · 内容质量与 SEO 检查`);
  lines.push(``);
  lines.push(
    `- **R2 Cover Images / 实景封面覆盖**: ${editorial.withCover} / ${editorial.totalWorks} (remaining use minimal geometric SVG covers)`,
  );
  lines.push(`- **SEO Tags / 标签校验**: ${editorial.seoChecks.map((s) => `${s.ok ? '✅' : '❌'} ${s.label}`).join(' · ')}`);
  lines.push(``);
  lines.push(`---`);
  lines.push(`_Auto-generated by \`scripts/weekly-audit.mjs\` · Run locally via \`pnpm audit:weekly --run-build\`._`);
  lines.push(``);

  const cleanMd = (str) => str.replace(/\*\*/g, '').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const highlights = [...p0.slice(0, 2).map((x) => `[P0] ${cleanMd(x)}`), ...p1.slice(0, 3).map((x) => `[P1] ${cleanMd(x)}`)];

  return {
    markdown: lines.join('\n'),
    summary: {
      score: editorial.score,
      p0Count: p0.length,
      p1Count: p1.length,
      p2Count: p2.length,
      highlights,
    },
  };
}

// ---------- 5. Optional iOS Pushover Notification ----------

async function sendPushoverNotification(summary) {
  const token = process.env.PUSHOVER_APP_TOKEN?.trim();
  const user = process.env.PUSHOVER_USER_KEY?.trim();
  if (!token || !user) {
    console.log('Pushover skipped (PUSHOVER_APP_TOKEN / PUSHOVER_USER_KEY not set).');
    return;
  }

  const statusEmoji = summary.p0Count > 0 ? '🔴' : summary.p1Count > 0 ? '🟡' : '🟢';
  const title = `${statusEmoji} Portfolio Audit (${summary.score}/100) · 作品集周报`;
  const lines = [
    `Date: ${TODAY_ISO} | P0: ${summary.p0Count} · P1: ${summary.p1Count} · P2: ${summary.p2Count}`,
  ];
  if (summary.highlights.length > 0) {
    lines.push('', ...summary.highlights.map((h) => `• ${h}`));
  } else {
    lines.push('', 'All checks passed — no updates needed this week. / 一切正常，本周无需更新。');
  }

  const message = lines.join('\n').slice(0, 1000);
  const body = new URLSearchParams({
    token,
    user,
    title,
    message,
    url: `https://github.com/${GITHUB_USER}/xiaohanchen-portfolio/blob/main/docs/weekly-audit.md`,
    url_title: 'Open Weekly Report / 查看完整周报',
    priority: summary.p0Count > 0 ? '1' : '0',
  });

  try {
    const res = await fetchWithTimeout(
      'https://api.pushover.net/1/messages.json',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      },
      10000,
    );
    if (!res.ok) {
      const text = await res.text();
      console.warn(`Pushover failed (HTTP ${res.status}): ${text}`);
    } else {
      console.log('Pushover notification sent to iOS.');
    }
  } catch (err) {
    console.warn(`Pushover error: ${err.message}`);
  }
}

async function sendNtfyNotification(summary) {
  const topicUrl = process.env.NTFY_TOPIC_URL?.trim();
  if (!topicUrl) {
    console.log('ntfy.sh skipped (NTFY_TOPIC_URL not set).');
    return;
  }

  const title = `Portfolio Audit (${summary.score}/100)`;
  const lines = [
    `Date: ${TODAY_ISO} | P0: ${summary.p0Count} · P1: ${summary.p1Count} · P2: ${summary.p2Count}`,
  ];
  if (summary.highlights.length > 0) {
    lines.push('', ...summary.highlights.map((h) => `• ${h}`));
  } else {
    lines.push('', 'All checks passed — no updates needed this week. / 一切正常，本周无需更新。');
  }

  const reportUrl = `https://github.com/${GITHUB_USER}/xiaohanchen-portfolio/blob/main/docs/weekly-audit.md`;
  const headers = {
    Title: title,
    Priority: summary.p0Count > 0 ? 'high' : 'default',
    Tags: summary.p0Count > 0 ? 'rotating_light,memo' : summary.p1Count > 0 ? 'sparkles,memo' : 'white_check_mark,memo',
    Click: reportUrl,
    Actions: `view, Weekly Report, ${reportUrl}; view, Keystatic CMS, ${KEYSTATIC_URL}`,
    'Content-Type': 'text/plain; charset=utf-8',
  };
  if (process.env.NTFY_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.NTFY_TOKEN.trim()}`;
  }

  try {
    const res = await fetchWithTimeout(
      topicUrl,
      {
        method: 'POST',
        headers,
        body: lines.join('\n').slice(0, 3500),
      },
      10000,
    );
    if (!res.ok) {
      const text = await res.text();
      console.warn(`ntfy.sh failed (HTTP ${res.status}): ${text}`);
    } else {
      console.log('ntfy.sh notification sent.');
    }
  } catch (err) {
    console.warn(`ntfy.sh error: ${err.message}`);
  }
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

  const { markdown, summary } = renderReport({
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

  await Promise.all([
    sendNtfyNotification(summary),
    sendPushoverNotification(summary),
  ]);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
