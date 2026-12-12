import { useMemo, useState } from 'react';
import { t, useLang, type ExperienceOneLiner } from './i18n';
import { KubaiIcon } from './KubaiIcons';

/* Experience = two groups on one shared time axis.
   Internships come first and carry more visual weight; research and lab roles follow as a lighter group.
   Every row draws its own span on the same axis, so overlaps line up vertically. Spans are read from the existing
   period text (EN), never typed in separately; a period that can't be read simply gets no bar. */

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

type Span = { start: number; end: number; open: boolean };

/** Month index = year * 12 + month. Reads "Jul–Sep 2026", "Jul 2025–Jul 2026", "Oct 2026–Present". */
export function parsePeriod(en: string): Span | null {
  const parts = en.split(/\s*[–—-]\s*/);
  if (parts.length !== 2) return null;
  const read = (s: string) => {
    const m = s.trim().match(/^([A-Za-z]{3})[a-z]*\.?(?:\s+(\d{4}))?$/);
    return m ? { month: MONTHS.indexOf(m[1].toLowerCase()), year: m[2] ? Number(m[2]) : null } : null;
  };
  const a = read(parts[0]);
  const right = parts[1].trim();
  const open = /^(present|now|current)$/i.test(right);
  const b = open ? null : read(right);
  if (!a || a.month < 0 || (!open && (!b || b.month < 0))) return null;
  const endYear = b?.year ?? null;
  const startYear = a.year ?? endYear;
  if (startYear == null) return null;
  const start = startYear * 12 + a.month;
  if (open) return { start, end: start, open: true };
  const end = (endYear ?? startYear) * 12 + (b as { month: number }).month;
  return end >= start ? { start, end, open: false } : null;
}

/** "Burson — Beijing" -> "Burson"; "COMAP Lab (Dr. Yingdan Lu) · Northwestern University" -> "COMAP Lab". */
export function shortOrg(org: string) {
  return org
    .split(/\s+[—·–-]\s+|—/)[0]
    .replace(/\s*[（(][^）)]*[）)]/g, '')
    .trim();
}

export default function Experience({ items }: { items: ExperienceOneLiner[] }) {
  const { lang } = useLang();
  const en = lang === 'en';
  const [hl, setHl] = useState<string | null>(null);

  const model = useMemo(() => {
    const rows = items.map((x) => {
      const isIntern =
        x.kind === 'internship' || (!x.kind && (/\bintern\b/i.test(x.role.en) || x.role.zh.includes('实习')));
      return { x, isIntern, span: parsePeriod(x.period.en) };
    });
    const spans = rows.flatMap((r) => (r.span ? [r.span.start, r.span.end] : []));
    const minYear = Math.floor(Math.min(...spans) / 12);
    const maxYear = Math.floor(Math.max(...spans) / 12);
    const axisStart = minYear * 12;
    const axisEnd = (maxYear + 1) * 12;
    const total = axisEnd - axisStart;
    const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);
    const resolved = rows.map((r) => {
      if (!r.span) return { ...r, left: 0, width: 0, a: 0, b: 0 };
      const a = r.span.start;
      const b = r.span.open ? axisEnd - 1 : r.span.end;
      return { ...r, a, b, left: ((a - axisStart) / total) * 100, width: ((b + 1 - a) / total) * 100 };
    });
    return { rows: resolved, years, total, axisStart };
  }, [items]);

  const overlaps = (id: string) => {
    const me = model.rows.find((r) => r.x.id === id);
    if (!me || !me.span) return [];
    return model.rows.filter((r) => r.span && r.x.id !== id && r.a <= me.b && me.a <= r.b);
  };
  const hot = hl ? model.rows.find((r) => r.x.id === hl) : null;
  const hotWith = hl ? new Set(overlaps(hl).map((r) => r.x.id)) : null;

  const groups = [
    { key: 'intern', icon: 'briefcase' as const, label: en ? 'Internships' : '实习', rows: model.rows.filter((r) => r.isIntern) },
    { key: 'research', icon: 'telescope' as const, label: en ? 'Research & lab roles' : '科研与实验室', rows: model.rows.filter((r) => !r.isIntern) },
  ].filter((g) => g.rows.length > 0);

  return (
    <div className={hl ? 'xp is-hover' : 'xp'} style={{ ['--xp-years' as string]: model.years.length }} onMouseLeave={() => setHl(null)}>
      {groups.map((g) => (
        <div key={g.key} className={`xp-block xp-block--${g.key}`} data-reveal>
          <div className="xp-ghead">
            <h3 className="xp-group">
              <KubaiIcon name={g.icon} size={18} className="xp-gicon" />
              {g.label}
              <span className="xp-count" aria-hidden="true">{g.rows.length}</span>
            </h3>
            <div className="xp-axis" aria-hidden="true">
              {model.years.map((y, i) => (
                <span key={y} style={{ left: `${(i / model.years.length) * 100}%` }}>{y}</span>
              ))}
            </div>
          </div>
          <ol className="xp-list">
            {g.rows.map((r) => {
              const with_ = overlaps(r.x.id);
              const cls = ['xp-row'];
              if (hl === r.x.id) cls.push('is-hl');
              else if (hotWith?.has(r.x.id)) cls.push('is-with');
              return (
                <li key={r.x.id} className={cls.join(' ')} onMouseEnter={() => setHl(r.x.id)}>
                  <div className="xp-main">
                    <strong>{t(r.x.org, lang)}</strong>
                    <em>{t(r.x.role, lang)}</em>
                  </div>
                  <p className="xp-line">{t(r.x.line, lang)}</p>
                  <div className="xp-time">
                    <span className="xp-period">{t(r.x.period, lang)}</span>
                    {r.span && (
                      <span className="xp-track" aria-hidden="true">
                        <i className={r.span.open ? 'xp-bar is-open' : 'xp-bar'} style={{ left: `${r.left}%`, width: `${r.width}%` }} />
                      </span>
                    )}
                    {hot && hot.span && (
                      <i
                        className="xp-band"
                        aria-hidden="true"
                        style={{ left: `${hot.left}%`, width: `${hot.width}%` }}
                      />
                    )}
                    {with_.length > 0 && (
                      <span className="xp-with">
                        <span>{en ? 'Alongside' : '同期'}</span>
                        {with_.map((o) => shortOrg(t(o.x.org, lang))).join(' · ')}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}
