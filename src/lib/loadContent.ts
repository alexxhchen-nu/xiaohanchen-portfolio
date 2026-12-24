import { DEFAULT_CONTENT, type HeroContent, type PortfolioContent } from '../contentStore';
import type { Publication } from '../data';
import type { ExperienceOneLiner, SkillCategory } from '../i18n';
import type { WorkItem } from '../work';

type JsonModule<T> = { default: T };

const heroModules = import.meta.glob<JsonModule<HeroContent>>('../content/site/hero.json', {
  eager: true,
});
const workModules = import.meta.glob<JsonModule<Omit<WorkItem, 'id'> & { order?: number }>>(
  '../content/work/*.json',
  { eager: true },
);
const expModules = import.meta.glob<
  JsonModule<Omit<ExperienceOneLiner, 'id'> & { order?: number }>
>('../content/experience/*.json', { eager: true });
const pubModules = import.meta.glob<JsonModule<Omit<Publication, 'id'> & { order?: number }>>(
  '../content/publications/*.json',
  { eager: true },
);
const skillModules = import.meta.glob<JsonModule<Omit<SkillCategory, 'id'> & { order?: number }>>(
  '../content/skills/*.json',
  { eager: true },
);

function slugFromPath(filePath: string): string {
  const base = filePath.split('/').pop() ?? filePath;
  return base.replace(/\.json$/i, '');
}

export function loadPortfolioContent(): PortfolioContent {
  const heroEntry = Object.values(heroModules)[0]?.default;

  const work: WorkItem[] = Object.entries(workModules)
    .map(([filePath, mod]) => {
      const data = mod.default;
      const id = slugFromPath(filePath);
      return {
        order: data.order ?? 999,
        item: {
          id,
          no: data.no,
          group: data.group,
          tag: data.tag,
          status: data.status,
          title: data.title,
          subtitle: data.subtitle,
          problem: data.problem,
          approach: data.approach,
          outcome: data.outcome,
          bullets: data.bullets ?? [],
          metrics: data.metrics ?? [],
          stack: data.stack ?? [],
          links: data.links ?? [],
          coverImage: data.coverImage?.trim() ? data.coverImage.trim() : undefined,
          featured: !!data.featured,
        } satisfies WorkItem,
      };
    })
    .sort((a, b) => a.order - b.order)
    .map((x) => x.item);

  const experience: ExperienceOneLiner[] = Object.entries(expModules)
    .map(([filePath, mod]) => ({
      order: mod.default.order ?? 999,
      item: {
        id: slugFromPath(filePath),
        kind: mod.default.kind,
        period: mod.default.period,
        org: mod.default.org,
        role: mod.default.role,
        line: mod.default.line,
      } satisfies ExperienceOneLiner,
    }))
    .sort((a, b) => a.order - b.order)
    .map((x) => x.item);

  const publications: Publication[] = Object.entries(pubModules)
    .map(([, mod]) => ({
      order: mod.default.order ?? 999,
      data: mod.default,
    }))
    .sort((a, b) => a.order - b.order)
    .map((x, idx) => ({
      id: idx,
      year: x.data.year,
      venue: x.data.venue,
      status: x.data.status,
      title: x.data.title,
      authors: x.data.authors,
      orcid: x.data.orcid,
      summary: x.data.summary,
      artifacts: x.data.artifacts ?? [],
      link: x.data.link?.trim() ? x.data.link.trim() : undefined,
    }));

  const skills: SkillCategory[] = Object.entries(skillModules)
    .map(([filePath, mod]) => ({
      order: mod.default.order ?? 999,
      item: {
        id: slugFromPath(filePath),
        title: mod.default.title,
        items: mod.default.items ?? [],
      } satisfies SkillCategory,
    }))
    .sort((a, b) => a.order - b.order)
    .map((x) => x.item);

  return {
    version: 1,
    hero: heroEntry ? { ...DEFAULT_CONTENT.hero, ...heroEntry } : DEFAULT_CONTENT.hero,
    work: work.length > 0 ? work : DEFAULT_CONTENT.work,
    experience: experience.length > 0 ? experience : DEFAULT_CONTENT.experience,
    publications: publications.length > 0 ? publications : DEFAULT_CONTENT.publications,
    skills: skills.length > 0 ? skills : DEFAULT_CONTENT.skills,
  };
}
