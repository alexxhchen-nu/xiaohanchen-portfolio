import { useState } from 'react';
import './Home.css';
import type { View } from './data';
import { useContent } from './contentStore';
import { t, useLang } from './i18n';
import { GroupIcon, LinkIcon, SkillIcon, WorkIcon } from './ThemeIcons';
import { KubaiIcon } from './KubaiIcons';
import { GlassLink } from './GlassLink';
import { Button, Glass } from 'glisse';
import { useReveal } from './motion';
import DotsField from './DotsField';
import { PROFILE_LINKS, profileLabel, isExternal } from './profile';

/** Keep Provenance-First (with its ZH parentheses) and 以及 on one line when the hero text wraps. Text itself is unchanged. */
function keepTogether(text: string) {
  return text.split(/([（(]Provenance-First[）)]|Provenance-First|student-athlete|以及)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="hm-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Visible handle/ID next to each contact label; every value below comes from an existing site link or Alex's own message. */
const CONTACT_VALUE: Record<string, string> = {
  GitHub: 'alexxhchen-nu',
  LinkedIn: 'in/xiaohan-chen-530631293',
  X: '@_axchen_',
  ORCID: '0009-0003-7124-5208',
  'Zenodo Preprint': 'doi 10.5281/zenodo.23962378',
  'Dev Blog': 'dev.xiaohanchen.cc',
  CV: '/cv',
};

/** Turns the literal "/cv" in the availability note into a link; the note text itself is unchanged. */
function renderNote(note: string) {
  const parts = note.split('/cv');
  if (parts.length !== 2) return note;
  return (
    <>
      {parts[0]}
      <a href="/cv">/cv</a>
      {parts[1]}
    </>
  );
}

export default function Home({
  go,
  openWork,
}: {
  go: (v: View) => void;
  openWork: (id: string) => void;
}) {
  const { lang } = useLang();
  const { content } = useContent();
  const en = lang === 'en';
  const { hero, work, experience, publications, skills } = content;
  const rootRef = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hero.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = hero.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable: the mailto link still works */ }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main id="main-content" className="hm" tabIndex={-1} ref={rootRef}>
      <section className="hm-hero">
        {(['warm', 'cool'] as const).map((p) => (
          <img
            key={p}
            className={`hm-hero-art hm-hero-art--${p}`}
            data-glisse-backdrop=""
            src={`/assets/hero-${p}.svg`}
            alt=""
            aria-hidden="true"
            decoding="async"
          />
        ))}
        <DotsField className="hm-hero-dots" pattern="plasma" />
        <div className="hm-hero-copy">
          <p className="hm-kicker">{t(hero.role, lang)}</p>
          <h1 className="hm-name">
            {hero.namePrefix} <span>{hero.nameNick}</span> {hero.nameSuffix}
          </h1>
          <p className="hm-lead">{keepTogether(t(hero.lead, lang))}</p>
          <p className="hm-meta">
            {t(hero.meta, lang)
              .split(' · ')
              .map((part, i, arr) => (
                <span key={i} className={i === arr.length - 1 && arr.length > 3 ? 'hm-meta-part hm-meta-part--last' : 'hm-meta-part'}>
                  {part}
                  {i < arr.length - 1 && <span className="hm-meta-sep"> · </span>}
                </span>
              ))}
          </p>
        </div>
      </section>

      <section className="hm-sec" id="work" data-reveal>
        <header className="hm-sec-head">
          <span aria-hidden="true">01</span>
          <h2>{en ? 'Selected Work' : '精选作品'}</h2>
        </header>
        {(['systems', 'journalism'] as const).map((g) => (
          <div key={g}>
            <h3 className="hm-group">
              <GroupIcon group={g} size={18} className="hm-group-icon" />
              {g === 'systems'
                ? en ? 'AI systems & data engineering' : 'AI 系统与数据工程'
                : en ? 'Data journalism & research' : '数据新闻与研究'}
            </h3>
            <ol className="hm-work">
              {work.filter((w) => w.group === g).map((cs) => (
                <li key={cs.id} data-reveal>
                  <button type="button" className="hm-row" onClick={() => openWork(cs.id)}>
                    <span className="hm-row-id">
                      <span className="hm-row-icon" aria-hidden="true">
                        <WorkIcon id={cs.id} size={26} />
                      </span>
                    </span>
                    <span className="hm-row-main">
                      <span className="hm-row-tag">{t(cs.tag, lang)}</span>
                      <strong>{t(cs.title, lang)}</strong>
                      <em>{t(cs.subtitle, lang)}</em>
                    </span>
                    <span className="hm-row-metric">
                      <b>{cs.metrics[0]?.value}</b>
                      <i>{cs.metrics[0] ? t(cs.metrics[0].label, lang) : ''}</i>
                    </span>
                    <span className="hm-row-arrow" aria-hidden="true"><KubaiIcon name="arrow-right" size={18} /></span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="hm-sec" id="experience" data-reveal>
        <header className="hm-sec-head">
          <span aria-hidden="true">02</span>
          <h2>{en ? 'Experience' : '经历'}</h2>
        </header>
        <div className="hm-table">
          {experience.map((x) => {
            const isIntern =
              x.kind === 'internship' ||
              (!x.kind && (/\bintern\b/i.test(x.role.en) || x.role.zh.includes('实习')));
            return (
              <div key={x.id} className={isIntern ? 'hm-tr hm-tr--intern' : 'hm-tr'}>
                <span className="hm-td-period">{t(x.period, lang)}</span>
                <span className="hm-td-main">
                  <strong>{t(x.org, lang)}</strong>
                  <em>
                    {t(x.role, lang)}
                    {isIntern && (
                      <span className="hm-td-badge">{en ? 'Internship' : '实习'}</span>
                    )}
                  </em>
                </span>
                <p>{t(x.line, lang)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="hm-sec" id="publications" data-reveal>
        <header className="hm-sec-head">
          <span aria-hidden="true">03</span>
          <h2>{en ? 'Publications' : '学术发表'}</h2>
          <Button type="button" size="md" className="hm-all" onClick={() => go('publications')}>
            {en ? 'All' : '全部'} <KubaiIcon name="arrow-right" size={15} />
          </Button>
        </header>
        <div className="hm-table">
          {publications.slice(0, 3).map((p) => (
            <div key={p.id} className="hm-tr hm-tr--pub">
              <span className="hm-td-period">{p.year}</span>
              <span className="hm-td-main">
                <strong>{p.title}</strong>
                <em>{p.venue}</em>
              </span>
              {p.link ? (
                <GlassLink className="hm-td-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  DOI <KubaiIcon name="arrow-up-right" size={14} />
                </GlassLink>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="hm-sec" id="skills" data-reveal>
        <header className="hm-sec-head">
          <span aria-hidden="true">04</span>
          <h2>{en ? 'Skills' : '技能'}</h2>
        </header>
        <div className="hm-skills">
          {skills.map((c) => (
            <div key={c.id}>
              <h3>
                <SkillIcon id={c.id} size={20} className="hm-skill-icon" />
                {t(c.title, lang)}
              </h3>
              <p>{c.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hm-sec hm-contact" id="contact" data-reveal>
        <header className="hm-sec-head">
          <span aria-hidden="true">05</span>
          <h2>{en ? 'Contact' : '联系'}</h2>
        </header>
        <div className="ct">
          <div className="ct-main">
            <p className="ct-status">
              <span className="ct-dot" aria-hidden="true" />
              <span>{renderNote(t(hero.contactNote, lang))}</span>
            </p>
            <a className="ct-email" href={`mailto:${hero.email}`}>{hero.email}</a>
            <div className="ct-actions">
              <button type="button" className="ct-btn ct-btn--primary" onClick={copyEmail}>
                <KubaiIcon name={copied ? 'check' : 'copy'} size={16} />
                <span aria-live="polite">{copied ? (en ? 'Copied' : '已复制') : en ? 'Copy email' : '复制邮箱'}</span>
              </button>
              <a className="ct-btn" href={`mailto:${hero.email}`}>
                <KubaiIcon name="mail" size={16} />
                {en ? 'Write an email' : '写邮件'}
              </a>
            </div>
          </div>
          <ul className="ct-list">
            {PROFILE_LINKS.filter((l) => l.label !== 'Email').map((l) => (
              <li key={l.label}>
                <a
                  className="ct-row"
                  href={l.url}
                  target={isExternal(l) ? '_blank' : undefined}
                  rel={isExternal(l) ? 'noopener noreferrer' : undefined}
                >
                  <span className="ct-row-icon" aria-hidden="true"><LinkIcon label={l.label} size={18} /></span>
                  <span className="ct-row-label">{profileLabel(l, lang)}</span>
                  <span className="ct-row-value">{CONTACT_VALUE[l.label]}</span>
                  <KubaiIcon name={isExternal(l) ? 'arrow-up-right' : 'arrow-right'} size={16} className="ct-row-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
