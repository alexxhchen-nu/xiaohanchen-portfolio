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
      en: 'AI Builder & Data Journalist',
      zh: 'AI Builder & Data Journalist',
    },
    lead: {
      en: 'I build provenance-first AI workbenches, automated archival and social-data pipelines, and leakage-audited research systems where every claim traces back to verifiable evidence.',
      zh: '专注于构建溯源优先（Provenance-First）的 AI 工作台、自动化档案与社媒数据管线，以及经过严格数据泄露审计的计算社会科学系统。',
    },
    meta: {
      en: 'Northwestern University · Medill ’27 · HCI Certificate',
      zh: '西北大学 · Medill ’27 · HCI 证书',
    },
    email: 'alexchen2027@u.northwestern.edu',
    contactNote: {
      en: 'Open to internships and research collaborations in AI systems and data journalism.',
      zh: '目前在寻求 AI 系统与数据新闻方向的实习与科研合作。',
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
