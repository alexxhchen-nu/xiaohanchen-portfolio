import { t, useLang, type ExperienceOneLiner } from './i18n';
import type { CSSProperties } from 'react';
import { KubaiIcon } from './KubaiIcons';
import { parseEntry, ORG_LOGOS } from './experienceFields';

/* Experience = two groups, internships first and heavier. Each entry follows the familiar profile-entry pattern
   (LinkedIn / Uxcel): role as the title, company under it, then labelled property lines with an icon for
   dates, location and work mode. Fields are read from the existing text; a property that isn't there isn't shown. */

export default function Experience({ items }: { items: ExperienceOneLiner[] }) {
  const { lang } = useLang();
  const en = lang === 'en';

  const rows = items.map((x) => {
    const isIntern =
      x.kind === 'internship' || (!x.kind && (/\bintern\b/i.test(x.role.en) || x.role.zh.includes('实习')));
    return { x, isIntern, f: parseEntry(x, lang) };
  });
  const groups = [
    { key: 'intern', icon: 'briefcase' as const, label: en ? 'Internships' : '实习', rows: rows.filter((r) => r.isIntern) },
    { key: 'research', icon: 'telescope' as const, label: en ? 'Research & lab roles' : '科研与实验室', rows: rows.filter((r) => !r.isIntern) },
  ].filter((g) => g.rows.length > 0);

  return (
    <div className="xp">
      {groups.map((g) => (
        <div key={g.key} className={`xp-block xp-block--${g.key}`} data-reveal>
          <h3 className="xp-group">
            <KubaiIcon name={g.icon} size={18} className="xp-gicon" />
            {g.label}
            <span className="xp-count" aria-hidden="true">{g.rows.length}</span>
          </h3>
          <ol className="xp-list">
            {g.rows.map(({ x, f }) => (
              <li key={x.id} className="xp-row">
                <span className="xp-logo" aria-hidden="true">
                  {ORG_LOGOS[x.id] && (
                    <span
                      className="xp-logo-img"
                      style={{ '--logo': 'url(' + ORG_LOGOS[x.id].src + ')', '--logo-ratio': ORG_LOGOS[x.id].ratio } as CSSProperties}
                    />
                  )}
                </span>
                <div className="xp-main">
                  <strong>{f.role}</strong>
                  <span className="xp-company">
                    {f.company}
                    {f.affiliation && <span className="xp-aff"> · {f.affiliation}</span>}
                  </span>
                </div>
                <p className="xp-line">{t(x.line, lang)}</p>
                <dl className="xp-props">
                  <div>
                    <dt>{en ? 'Dates' : '时间'}</dt>
                    <dd><KubaiIcon name="calendar" size={16} />{f.dates}</dd>
                  </div>
                  {f.location && (
                    <div>
                      <dt>{en ? 'Location' : '地点'}</dt>
                      <dd><KubaiIcon name="map-pin" size={16} />{f.location}</dd>
                    </div>
                  )}
                  {f.mode && (
                    <div>
                      <dt>{en ? 'Work mode' : '工作方式'}</dt>
                      <dd><KubaiIcon name="laptop" size={16} />{f.mode}</dd>
                    </div>
                  )}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
