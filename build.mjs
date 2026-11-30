import { build } from 'esbuild';
import fs from 'fs';

const SITE = 'https://dev.xiaohanchen.cc';

const file = Object.fromEntries(
  ['.png', '.jpg', '.webp', '.avif', '.gif', '.svg', '.mp4', '.webm', '.mov', '.glb', '.bin'].map((e) => [e, 'file'])
);

await build({
  entryPoints: ['entry.tsx'],
  outdir: 'dist',
  bundle: true,
  minify: true,
  jsx: 'automatic',
  platform: 'browser',
  format: 'iife',
  loader: file,
  define: { 'process.env.NODE_ENV': '"production"' },
});

fs.cpSync('assets', 'dist/assets', { recursive: true });
fs.writeFileSync(
  'dist/_redirects',
  'https://xiaohanchen-portfolio.pages.dev/* https://dev.xiaohanchen.cc/:splat 301\n'
);
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Instrument+Sans:ital,wght@0,400..700;1,400..600&family=JetBrains+Mono:wght@400;500&display=swap';
fs.writeFileSync(
  'dist/index.html',
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Xiaohan (Alex) Chen — Data Journalist &amp; Computational Builder</title><meta name="description" content="Portfolio of Xiaohan (Alex) Chen (Northwestern University, Medill ’27): provenance-first AI tools, archival data pipelines, leakage-audited research systems, and data journalism."><meta name="theme-color" content="#eceef2"><link rel="canonical" href="${SITE}/"><link rel="icon" type="image/svg+xml" href="./assets/favicon.svg"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}/"><meta property="og:title" content="Xiaohan (Alex) Chen — Data Journalist &amp; Computational Builder"><meta property="og:description" content="Provenance-first AI tools, archival data pipelines, and leakage-audited research systems — so every claim traces back to evidence."><meta property="og:image" content="${SITE}/assets/og-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Xiaohan (Alex) Chen — Data Journalist &amp; Computational Builder"><meta name="twitter:description" content="Provenance-first AI tools, archival data pipelines, and leakage-audited research systems."><meta name="twitter:image" content="${SITE}/assets/og-card.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONTS_URL}"><link rel="stylesheet" href="./entry.css"></head><body><div id="root"></div><script src="./entry.js"></script></body></html>`
);
