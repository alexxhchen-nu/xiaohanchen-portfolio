import { type BiText, CASE_STUDIES, type CaseLink, type CaseMetric, SMALLER_CARDS } from './i18n';

export type WorkItem = {
  id: string;
  no: string;
  group: 'systems' | 'journalism';
  tag: BiText;
  status: BiText;
  title: BiText;
  subtitle: BiText;
  problem: BiText;
  approach: BiText;
  outcome: BiText;
  bullets: BiText[];
  metrics: CaseMetric[];
  stack: string[];
  links: CaseLink[];
  coverImage?: string;
  /** Highlighted on the home page (the "Selected Work" lead list). Set from the Keystatic checkbox. */
  featured?: boolean;
};

export const WORK: WorkItem[] = [
  ...CASE_STUDIES.map(
    (c): WorkItem => ({
      id: c.id,
      no: c.no,
      group: 'systems',
      tag: c.tag,
      status: c.status,
      title: c.title,
      subtitle: c.subtitle,
      problem: c.problem,
      approach: c.architecture,
      outcome: c.outcome,
      bullets: c.bullets,
      metrics: c.metrics,
      stack: c.stack,
      links: c.links.filter((l) => !l.url.startsWith('#')),
      coverImage: (c as { coverImage?: string }).coverImage,
    }),
  ),
  ...SMALLER_CARDS.map(
    (c, i): WorkItem => ({
      id: c.id,
      no: `DJ-0${i + 1}`,
      group: 'journalism',
      tag: c.tag,
      status: c.status,
      title: c.title,
      subtitle: c.summary,
      problem: c.problem,
      approach: c.approach,
      outcome: c.impact,
      bullets: [],
      metrics: c.metrics,
      stack: [],
      links: c.links.filter((l) => !l.url.startsWith('#')),
      coverImage: (c as { coverImage?: string }).coverImage,
    }),
  ),
];
