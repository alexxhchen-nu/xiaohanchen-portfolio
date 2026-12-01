import './Home.css';
import type { View } from './data';
import { useContent } from './contentStore';
import { PERSONAL_LINKS, t, useLang } from './i18n';
import { GroupIcon, LinkIcon, SkillIcon, WorkIcon } from './ThemeIcons';

const LINK_ZH: Record<string, string> = {
  Email: '邮箱',
  'Zenodo Preprint': 'Zenodo 预印本',
  'Dev Blog': '技术博客',
};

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

  return (
    <main id="main-content" className="hm" tabIndex={-1}>
      <section className="hm-hero">
        <p className="hm-kicker">{t(hero.role, lang)}</p>
        <h1 className="hm-name">
          {hero.namePrefix} <span>{hero.nameNick}</span> {hero.nameSuffix}
        </h1>
        <div className="hm-hero-row">
          <p className="hm-lead">{t(hero.lead, lang)}</p>
          <div className="hm-hero-side">
            <p className="hm-meta">{t(hero.meta, lang)}</p>
            <div className="hm-links">
              {PERSONAL_LINKS.map((l) => {
                const isMail = l.url.startsWith('mailto:');
                const label = en ? l.label : LINK_ZH[l.label] ?? l.label;
                return (
                  <a
                    key={l.label}
                    href={isMail ? `mailto:${hero.email}` : l.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                  >
                    <LinkIcon label={l.label} size={16} className="hm-link-icon" />
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                );
              })}
              <a href="/cv">
                <LinkIcon label="CV" size={16} className="hm-link-icon" />
                {en ? 'CV' : '在线简历'} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="hm-sec" id="work">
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
                <li key={cs.id}>
                  <button type="button" className="hm-row" onClick={() => openWork(cs.id)}>
                    <span className="hm-row-id">
                      <span className="hm-row-icon" aria-hidden="true">
                        <WorkIcon id={cs.id} size={26} />
                      </span>
                      <span className="hm-row-no">{cs.no}</span>
                    </span>
                    <span className="hm-row-main">
                      <strong>{t(cs.title, lang)}</strong>
                      <em>{t(cs.subtitle, lang)}</em>
                    </span>
                    <span className="hm-row-tag">{t(cs.tag, lang)}</span>
                    <span className="hm-row-metric">
                      <b>{cs.metrics[0]?.value}</b>
                      <i>{cs.metrics[0] ? t(cs.metrics[0].label, lang) : ''}</i>
                    </span>
                    <span className="hm-row-arrow" aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="hm-sec" id="experience">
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

      <section className="hm-sec" id="publications">
        <header className="hm-sec-head">
          <span aria-hidden="true">03</span>
          <h2>{en ? 'Publications' : '学术发表'}</h2>
          <button type="button" onClick={() => go('publications')}>
            {en ? 'All' : '全部'} <span aria-hidden="true">→</span>
          </button>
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
                <a className="hm-td-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  DOI <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="hm-sec" id="skills">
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

      <section className="hm-sec hm-contact" id="contact">
        <header className="hm-sec-head">
          <span aria-hidden="true">05</span>
          <h2>{en ? 'Contact' : '联系'}</h2>
        </header>
        <a className="hm-mail" href={`mailto:${hero.email}`}>
          {hero.email}
        </a>
        <p>{t(hero.contactNote, lang)}</p>
      </section>
    </main>
  );
}
