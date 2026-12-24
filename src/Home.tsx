import { useState } from 'react';
import './Home.css';
import type { View } from './data';
import { useContent } from './contentStore';
import { t, useLang } from './i18n';
import { LinkIcon, SkillIcon, WorkIcon } from './ThemeIcons';
import { KubaiIcon } from './KubaiIcons';
import { useReveal } from './motion';
import Experience from './Experience';
import { PROFILE_LINKS, profileLabel, isExternal } from './profile';
import { WorkArt } from './CaseCover';

/** Keep Provenance-First (with its ZH parentheses) and 以及 on one line when the hero text wraps. Text itself is unchanged. */
function keepTogether(text: string) {
  return text.split(/([（(]Provenance-First[）)]|Provenance-First|student-athlete|以及)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="lx-nowrap">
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
};

/** "Network Science · SNAM Preprint · Zenodo DOI" -> "Network Science": the index rows keep one short kicker. */
function kicker(tag: string) {
  return tag.split(' · ')[0] ?? tag;
}

/**
 * Split the compound case title "Name — Tagline" into a short name and a tagline, so a work
 * entry reads as a clean title + subtitle instead of one long descriptive sentence. The full
 * tag and problem text stay on the case page. Titles with no dash keep the whole string as
 * the name and fall back to the first sentence of the subtitle.
 */
function splitTitle(raw: string, fallbackSub: string) {
  // No whitespace before the dash: Chinese titles write it as "…psychtool）— 可逐句溯源…".
  const m = raw.match(/^(.+?)\s*[—–]\s+(.+)$/) ?? raw.match(/^(.+?)\s+-\s+(.+)$/);
  if (m) return { name: m[1].trim(), tagline: m[2].trim() };
  const firstSentence = fallbackSub.split(/(?<=[.。])\s+/)[0] ?? fallbackSub;
  return { name: raw, tagline: firstSentence };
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

  // Highlighted projects come first, the rest stay a compact index. The flag lives on each work entry
  // (Keystatic checkbox), so promoting a project later is a CMS edit, not a code change.
  const featuredWork = work.filter((w) => w.featured);
  const leadWork = featuredWork.length > 0 ? featuredWork : work.slice(0, 6);
  const compactWork = work.filter((w) => !leadWork.includes(w));
  const credParts = t(hero.meta, lang).split(' · ');

  return (
    <main id="main-content" className="lx" tabIndex={-1} ref={rootRef}>
      {/* ---------- Hero: type only. Mono index line, one display line, lead + credentials. ---------- */}
      <header className="lx-hero">
        <p className="lx-kicker">
          <span className="lx-kicker-no" aria-hidden="true">00</span>
          <span className="lx-kicker-rule" aria-hidden="true" />
          {t(hero.role, lang)}
        </p>
        <h1 className="lx-name">
          {hero.namePrefix} <span className="lx-name-nick">{hero.nameNick}</span> {hero.nameSuffix}
        </h1>
        <div className="lx-hero-foot">
          <p className="lx-lead">{keepTogether(t(hero.lead, lang))}</p>
          {/* Credentials: the official Northwestern seal, then the agreed typographic line. */}
          <div className="lx-cred">
            <img
              className="lx-crest"
              src="/assets/logos/northwestern-seal.svg"
              alt=""
              aria-hidden="true"
              width="30"
              height="30"
              loading="lazy"
              decoding="async"
            />
            <p className="lx-meta">
              {credParts.map((part, i) => (
                <span key={i} className="lx-meta-part">
                  {part}
                  {i < credParts.length - 1 && <span className="lx-meta-sep"> · </span>}
                </span>
              ))}
            </p>
          </div>
        </div>
      </header>

      {/* ---------- 01 Selected Work: full-width ledger, then a compact two-column index. ---------- */}
      <section className="lx-sec" id="work" data-reveal>
        <header className="lx-head">
          <span className="lx-head-no" aria-hidden="true">01</span>
          <h2>{en ? 'Selected Work' : '精选作品'}</h2>
        </header>

        <ol className="lx-lead-list">
          {leadWork.map((cs) => {
            const { name, tagline } = splitTitle(t(cs.title, lang), t(cs.subtitle, lang));
            return (
              <li key={cs.id}>
                <button type="button" className="lx-row lx-row--lead" onClick={() => openWork(cs.id)}>
                  <span className="lx-row-main">
                    <span className="lx-row-eyebrow">
                      <WorkIcon id={cs.id} size={15} className="lx-row-gicon" />
                      <span className="lx-row-tag">{kicker(t(cs.tag, lang))}</span>
                    </span>
                    <strong className="lx-row-title">{name}</strong>
                    <span className="lx-row-sub">{tagline}</span>
                  </span>
                  <span className="lx-row-metric">
                    <b>{cs.metrics[0]?.value}</b>
                    <i>{cs.metrics[0] ? t(cs.metrics[0].label, lang) : ''}</i>
                  </span>
                  <span className="lx-row-arrow" aria-hidden="true">
                    <KubaiIcon name="arrow-up-right" size={18} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {compactWork.length > 0 && (
          <ol className="wk-grid">
            {compactWork.map((cs) => {
              const { name } = splitTitle(t(cs.title, lang), t(cs.subtitle, lang));
              return (
                <li key={cs.id} className="wk-cell">
                  <button type="button" className="wk-card" onClick={() => openWork(cs.id)}>
                    <span className="wk-art">
                      <WorkArt id={cs.id} />
                    </span>
                    <span className="wk-kicker">
                      <WorkIcon id={cs.id} size={15} className="wk-kicker-icon" />
                      <span>{kicker(t(cs.tag, lang))}</span>
                    </span>
                    <strong className="wk-title">{name}</strong>
                    <span className="wk-foot">
                      <span className="wk-status">{t(cs.status, lang)}</span>
                      <KubaiIcon name="arrow-up-right" size={16} className="wk-arrow" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* ---------- 02 Experience ---------- */}
      <section className="lx-sec" id="experience" data-reveal>
        <header className="lx-head">
          <span className="lx-head-no" aria-hidden="true">02</span>
          <h2>{en ? 'Experience' : '经历'}</h2>
        </header>
        <Experience items={experience} />
      </section>

      {/* ---------- 03 Publications ---------- */}
      <section className="lx-sec" id="publications" data-reveal>
        <header className="lx-head">
          <span className="lx-head-no" aria-hidden="true">03</span>
          <h2>{en ? 'Publications' : '学术发表'}</h2>
          <button type="button" className="lx-head-link" onClick={() => go('publications')}>
            {en ? 'All' : '全部'} <KubaiIcon name="arrow-right" size={14} />
          </button>
        </header>
        <ol className="lx-pubs">
          {publications.slice(0, 3).map((p) => (
            <li key={p.id} className="lx-pub">
              <span className="lx-pub-year">{p.year}</span>
              <span className="lx-pub-main">
                <strong>{p.title}</strong>
                <em>{p.venue}</em>
              </span>
              {p.link ? (
                <a className="lx-pub-doi" href={p.link} target="_blank" rel="noopener noreferrer">
                  DOI <KubaiIcon name="arrow-up-right" size={13} />
                </a>
              ) : (
                <span className="lx-pub-doi lx-pub-doi--none" aria-hidden="true">—</span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- 04 Skills ---------- */}
      <section className="lx-sec" id="skills" data-reveal>
        <header className="lx-head">
          <span className="lx-head-no" aria-hidden="true">04</span>
          <h2>{en ? 'Skills' : '技能'}</h2>
        </header>
        <div className="lx-skills">
          {skills.map((c) => (
            <div key={c.id} className="lx-skill">
              <h3>
                <SkillIcon id={c.id} size={16} className="lx-skill-icon" />
                {t(c.title, lang)}
              </h3>
              <p>{c.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- 05 Contact ---------- */}
      <section className="lx-sec lx-contact" id="contact" data-reveal>
        <header className="lx-head">
          <span className="lx-head-no" aria-hidden="true">05</span>
          <h2>{en ? 'Contact' : '联系'}</h2>
        </header>
        <div className="ct">
          <div className="ct-main">
            <p className="ct-status">
              <span className="ct-dot" aria-hidden="true" />
              <span>{t(hero.contactNote, lang)}</span>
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
              <a className="ct-btn" href="/cv">
                <KubaiIcon name="file-text" size={16} />
                {en ? 'View CV' : '查看简历'}
              </a>
            </div>
          </div>
          <ul className="ct-list">
            {PROFILE_LINKS.filter(
              (l) => l.label !== 'Email' && l.label !== 'CV' && l.label !== 'Dev Blog',
            ).map((l) => (
              <li key={l.label}>
                <a
                  className="ct-row"
                  href={l.url}
                  target={isExternal(l) ? '_blank' : undefined}
                  rel={isExternal(l) ? 'noopener noreferrer' : undefined}
                >
                  <span className="ct-row-icon" aria-hidden="true"><LinkIcon label={l.label} size={17} /></span>
                  <span className="ct-row-label">{profileLabel(l, lang)}</span>
                  <span className="ct-row-value">{CONTACT_VALUE[l.label]}</span>
                  <KubaiIcon name={isExternal(l) ? 'arrow-up-right' : 'arrow-right'} size={15} className="ct-row-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
