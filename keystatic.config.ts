import { collection, config, fields, singleton } from '@keystatic/core';

const isProd =
  typeof process !== 'undefined'
    ? process.env.NODE_ENV === 'production'
    : import.meta.env?.PROD === true;

const biText = (label: string, multiline = false) =>
  fields.object(
    {
      en: fields.text({ label: `${label} (EN)`, multiline }),
      zh: fields.text({ label: `${label} (中文)`, multiline }),
    },
    { label },
  );

export default config({
  storage: isProd
    ? {
        kind: 'github',
        repo: 'alexxhchen-nu/xiaohanchen-portfolio',
      }
    : {
        kind: 'local',
      },
  ui: {
    brand: {
      name: 'Xiaohan Chen · Portfolio CMS',
    },
    navigation: {
      Profile: ['hero', 'cv'],
      Content: ['work', 'experience', 'publications', 'skills'],
    },
  },
  singletons: {
    hero: singleton({
      label: 'Hero & Contact',
      path: 'src/content/site/hero',
      format: { data: 'json' },
      schema: {
        namePrefix: fields.text({ label: 'Name Prefix', defaultValue: 'Xiaohan' }),
        nameNick: fields.text({ label: 'Italic Accent Nickname', defaultValue: '(Alex)' }),
        nameSuffix: fields.text({ label: 'Name Suffix', defaultValue: 'Chen' }),
        role: biText('Role Kicker'),
        lead: biText('Lead Statement', true),
        meta: biText('Bio / Affiliation Meta', true),
        email: fields.text({ label: 'Contact Email' }),
        contactNote: biText('Contact Note'),
      },
    }),
    cv: singleton({
      label: 'CV Academic Profile',
      path: 'src/content/site/cv',
      format: { data: 'json' },
      schema: {
        updatedLabel: fields.text({ label: 'Updated Stamp (e.g. Updated Nov 2026)', defaultValue: 'Updated Nov 2026' }),
        location: fields.text({ label: 'Location', defaultValue: 'Evanston, IL' }),
        summary: fields.text({ label: 'Summary & Research Interests', multiline: true }),
        educationSchool: fields.text({ label: 'University & School' }),
        educationLocation: fields.text({ label: 'University Location' }),
        educationGrad: fields.text({ label: 'Expected Graduation' }),
        educationDetails: fields.text({ label: 'Degree, GPA & Honors', multiline: true }),
        quantCoursework: fields.text({ label: 'Quantitative Coursework', multiline: true }),
        cssCoursework: fields.text({ label: 'Computational Social Science Coursework', multiline: true }),
        independentTitle: fields.text({ label: 'Independent Publishing Role' }),
        independentOrg: fields.text({ label: 'Independent Publication Name' }),
        independentPeriod: fields.text({ label: 'Independent Publishing Period' }),
        independentBullets: fields.array(fields.text({ label: 'Bullet', multiline: true }), {
          label: 'Independent Publishing Bullets',
          itemLabel: (props) => props.value?.slice(0, 60) || 'Bullet',
        }),
        athleticsTitle: fields.text({ label: 'Athletics Title' }),
        athleticsOrg: fields.text({ label: 'Athletics Institution' }),
        athleticsPeriod: fields.text({ label: 'Athletics Period' }),
        athleticsSummary: fields.text({ label: 'Athletics Achievements', multiline: true }),
      },
    }),
  },
  collections: {
    work: collection({
      label: 'Selected Work',
      slugField: 'id',
      path: 'src/content/work/*',
      format: { data: 'json' },
      columns: ['featured', 'no', 'group', 'order'],
      schema: {
        id: fields.slug({ name: { label: 'Slug ID (URL key)' } }),
        order: fields.integer({ label: 'Display Order (lower first)', defaultValue: 10 }),
        featured: fields.checkbox({
          label: 'Featured / Highlight on the home page',
          description:
            'Checked entries form the "Selected Work" list on the home page; the rest drop into the compact index below it. Tick this whenever a project is worth leading with — no code change needed.',
          defaultValue: false,
        }),
        no: fields.text({ label: 'Index Label (e.g. CS-01, DJ-01)' }),
        group: fields.select({
          label: 'Category Group',
          options: [
            { label: 'AI Systems & Data Engineering', value: 'systems' },
            { label: 'Data Journalism & Research', value: 'journalism' },
          ],
          defaultValue: 'systems',
        }),
        coverImage: fields.text({
          label: 'Cover Image URL (Cloudflare R2 — leave empty for minimal geometric cover)',
        }),
        tag: biText('Tag'),
        status: biText('Status'),
        title: biText('Title'),
        subtitle: biText('Subtitle', true),
        problem: biText('Problem', true),
        approach: biText('Approach / Architecture', true),
        outcome: biText('Outcome / Impact', true),
        bullets: fields.array(biText('Bullet Point', true), {
          label: 'Key Details',
          itemLabel: (props) => props.fields.en.value || 'Bullet',
        }),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Value (e.g. 505 / 434)' }),
            label: biText('Label'),
          }),
          {
            label: 'Key Metrics',
            itemLabel: (props) => props.fields.value.value || 'Metric',
          },
        ),
        stack: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Tech Stack',
          itemLabel: (props) => props.value || 'Tech',
        }),
        links: fields.array(
          fields.object({
            label: biText('Link Label'),
            url: fields.text({ label: 'URL (https://... or mailto:...)' }),
          }),
          {
            label: 'External Links',
            itemLabel: (props) => props.fields.label.fields.en.value || props.fields.url.value || 'Link',
          },
        ),
      },
    }),

    experience: collection({
      label: 'Experience',
      slugField: 'id',
      path: 'src/content/experience/*',
      format: { data: 'json' },
      columns: ['order', 'kind'],
      schema: {
        id: fields.slug({ name: { label: 'ID' } }),
        order: fields.integer({ label: 'Display Order', defaultValue: 10 }),
        kind: fields.select({
          label: 'Type',
          options: [
            { label: 'Internship', value: 'internship' },
            { label: 'Research / Lab', value: 'research' },
          ],
          defaultValue: 'internship',
        }),
        period: biText('Period'),
        org: biText('Organization'),
        role: biText('Role'),
        line: biText('One-line Summary', true),
      },
    }),

    publications: collection({
      label: 'Publications',
      slugField: 'slug',
      path: 'src/content/publications/*',
      format: { data: 'json' },
      columns: ['year', 'order'],
      schema: {
        slug: fields.slug({ name: { label: 'Slug' } }),
        order: fields.integer({ label: 'Display Order', defaultValue: 10 }),
        year: fields.text({ label: 'Year', defaultValue: '2026' }),
        venue: fields.text({ label: 'Venue / Target' }),
        status: fields.text({ label: 'Status' }),
        title: fields.text({ label: 'Paper Title' }),
        authors: fields.text({ label: 'Authors' }),
        orcid: fields.text({ label: 'ORCID', defaultValue: '0009-0003-7124-5208' }),
        summary: fields.text({ label: 'Abstract / Summary', multiline: true }),
        artifacts: fields.array(fields.text({ label: 'Artifact Tag' }), {
          label: 'Artifacts',
          itemLabel: (props) => props.value || 'Artifact',
        }),
        link: fields.text({ label: 'DOI / Live URL (optional)' }),
      },
    }),

    skills: collection({
      label: 'Skills',
      slugField: 'id',
      path: 'src/content/skills/*',
      format: { data: 'json' },
      columns: ['order'],
      schema: {
        id: fields.slug({ name: { label: 'ID' } }),
        order: fields.integer({ label: 'Display Order', defaultValue: 10 }),
        title: biText('Category Title'),
        items: fields.array(fields.text({ label: 'Skill' }), {
          label: 'Skill Items',
          itemLabel: (props) => props.value || 'Skill',
        }),
      },
    }),
  },
});
