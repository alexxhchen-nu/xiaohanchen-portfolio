import { createContext, useContext } from 'react';
import { PUBLICATIONS, type Publication } from './data';
import {
  type BiText,
  EXPERIENCE_ONE_LINERS,
  type ExperienceOneLiner,
  SKILL_CATEGORIES,
  type SkillCategory,
} from './i18n';
import { WORK, type WorkItem } from './work';

export type HeroContent = {
  namePrefix: string;
  nameNick: string;
  nameSuffix: string;
  role: BiText;
  lead: BiText;
  meta: BiText;
  email: string;
  contactNote: BiText;
};

export type PortfolioContent = {
  version: number;
  hero: HeroContent;
  work: WorkItem[];
  experience: ExperienceOneLiner[];
  publications: Publication[];
  skills: SkillCategory[];
};

export const DEFAULT_CONTENT: PortfolioContent = {
  version: 1,
  hero: {
    namePrefix: 'Xiaohan',
    nameNick: '(Alex)',
    nameSuffix: 'Chen',
    role: {
      en: 'Data journalist & computational builder',
      zh: '数据记者 / 计算型开发者',
    },
    lead: {
      en: 'I build provenance-first AI tools, archival data pipelines and leakage-audited research systems, so every claim traces back to evidence.',
      zh: '我构建溯源优先的 AI 工具、档案数据管线与经过泄露审计的研究系统，让每一条结论都能追溯到证据。',
    },
    meta: {
      en: 'Northwestern University · Medill ’27 · HCI Certificate · Ex-NCAA D1 & Canadian national sabre fencer',
      zh: '西北大学 · Medill ’27 · HCI 证书 · 前 NCAA D1 与加拿大国家队佩剑运动员',
    },
    email: 'alexchen2027@u.northwestern.edu',
    contactNote: {
      en: 'Open to internships and research collaborations. CV on request.',
      zh: '欢迎实习与科研合作，简历可邮件索取。',
    },
  },
  work: WORK,
  experience: EXPERIENCE_ONE_LINERS,
  publications: PUBLICATIONS,
  skills: SKILL_CATEGORIES,
};

export type ContentContextValue = {
  content: PortfolioContent;
  setContent: (next: PortfolioContent) => void;
  resetContent: () => void;
};

export const ContentContext = createContext<ContentContextValue>({
  content: DEFAULT_CONTENT,
  setContent: () => {},
  resetContent: () => {},
});

export function useContent() {
  return useContext(ContentContext);
}

export function mergeWithDefault(raw: unknown): PortfolioContent | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<PortfolioContent>;
  if (!r.hero || !Array.isArray(r.work)) return null;
  return {
    version: typeof r.version === 'number' ? r.version : 1,
    hero: { ...DEFAULT_CONTENT.hero, ...r.hero },
    work: r.work,
    experience: Array.isArray(r.experience) ? r.experience : DEFAULT_CONTENT.experience,
    publications: Array.isArray(r.publications) ? r.publications : DEFAULT_CONTENT.publications,
    skills: Array.isArray(r.skills) ? r.skills : DEFAULT_CONTENT.skills,
  };
}
