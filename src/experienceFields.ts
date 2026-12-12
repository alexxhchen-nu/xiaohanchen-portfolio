import type { Lang, ExperienceOneLiner } from './i18n';

/** An experience entry split into its properties. Everything is read from the existing org / role / period text. */
export type EntryFields = {
  role: string;
  company: string;
  /** Parent institution when the org text names one ("COMAP Lab ... · Northwestern University"). */
  affiliation?: string;
  location?: string;
  /** On-Site / Remote / Hybrid, only when the text says so. */
  mode?: string;
  dates: string;
};

const MODE_ZH: Record<string, string> = { 'on-site': '现场', onsite: '现场', remote: '远程', hybrid: '混合' };

/** "On-Site & Remote" -> "现场与远程". Unknown words are kept as written. */
export function modeToZh(mode: string) {
  return mode
    .split(/\s*(?:&|\band\b|\/|,)\s*/i)
    .map((w) => MODE_ZH[w.trim().toLowerCase()] ?? w.trim())
    .join('与');
}

const MODE_RE_EN = /\s*\(([^()]*(?:on-?site|remote|hybrid)[^()]*)\)\s*$/i;
const MODE_RE_ZH = /\s*（([^（）]*(?:现场|远程|混合|线上)[^（）]*)）\s*$/;

export function parseEntry(x: ExperienceOneLiner, lang: Lang): EntryFields {
  // The work mode is only written in the EN org text ("... — Beijing (On-Site & Remote)"); ZH gets the same fact translated.
  const modeEn = x.org.en.match(MODE_RE_EN)?.[1];
  let org = x.org[lang];
  let mode: string | undefined;
  if (lang === 'en') {
    mode = modeEn;
    org = org.replace(MODE_RE_EN, '');
  } else {
    const z = org.match(MODE_RE_ZH);
    mode = z ? z[1] : modeEn ? modeToZh(modeEn) : undefined;
    org = org.replace(MODE_RE_ZH, '');
  }
  const [name, location] = org.split(/\s*[—–]\s*/).map((s) => s.trim());
  const [company, affiliation] = name.split(/\s+·\s+/).map((s) => s.trim());
  return { role: x.role[lang], company, affiliation, location, mode, dates: x.period[lang] };
}

/** Official organisation logos (see public/assets/logos/SOURCES.md). Keyed by the experience entry id (file slug). */
export const ORG_LOGOS: Record<string, { src: string; ratio: number }> = {
  burson: { src: '/assets/logos/burson.svg', ratio: 183 / 44 },
  technexus: { src: '/assets/logos/technexus.png', ratio: 587 / 153 },
  'roland-berger': { src: '/assets/logos/roland-berger.png', ratio: 1024 / 597 },
  huamao: { src: '/assets/logos/huamao.svg', ratio: 300 / 98 },
  comap: { src: '/assets/logos/comap-lab.png', ratio: 2506 / 707 },
  'knight-lab': { src: '/assets/logos/knight-lab.png', ratio: 1 },
};
