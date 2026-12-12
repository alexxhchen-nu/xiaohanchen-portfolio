import './CasePage.css';
import CaseCover from './CaseCover';
import { useContent } from './contentStore';
import { t, useLang } from './i18n';
import { WorkIcon } from './ThemeIcons';
import { KubaiIcon } from './KubaiIcons';
import { Button, Glass } from 'glisse';
import { GlassLink } from './GlassLink';

export default function CasePage({ id, open }: { id: string; open: (id: string | null) => void }) {
  const { lang } = useLang();
  const { content } = useContent();
  const en = lang === 'en';
  const idx = content.work.findIndex((w) => w.id === id);
  const w = content.work[idx];
  if (!w) return null;
  const next = content.work[(idx + 1) % content.work.length];

  return (
    <main id="main-content" className="cp" tabIndex={-1}>
      <Button type="button" className="cp-back" onClick={() => open(null)}>
        <KubaiIcon name="arrow-left" size={15} /> {en ? 'All work' : '全部作品'}
      </Button>
      <p className="cp-kicker">
        <span className="cp-kicker-icon" aria-hidden="true">
          <WorkIcon id={w.id} size={20} />
        </span>
        {w.no} · {t(w.tag, lang)}
      </p>
      <h1 className="cp-title">{t(w.title, lang)}</h1>
      <p className="cp-sub">{t(w.subtitle, lang)}</p>

      <CaseCover key={w.id} id={w.id} imageUrl={w.coverImage} alt={t(w.title, lang)} />

      <dl className="cp-facts">
        <div>
          <dt>{en ? 'Status' : '状态'}</dt>
          <dd>{t(w.status, lang)}</dd>
        </div>
        {w.metrics.map((m, i) => (
          <div key={`${w.id}-${m.label.en}-${i}`}>
            <dt>{t(m.label, lang)}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
        {w.stack.length > 0 && (
          <div className="cp-facts-wide">
            <dt>{en ? 'Stack' : '技术栈'}</dt>
            <dd>{w.stack.join(' · ')}</dd>
          </div>
        )}
      </dl>

      <div className="cp-body">
        <section>
          <h2>{en ? 'Problem' : '问题'}</h2>
          <p>{t(w.problem, lang)}</p>
        </section>
        <section>
          <h2>{en ? 'Approach' : '方法'}</h2>
          <p>{t(w.approach, lang)}</p>
        </section>
        <section>
          <h2>{en ? 'Outcome' : '成果'}</h2>
          <p>{t(w.outcome, lang)}</p>
        </section>
        {w.bullets.length > 0 && (
          <section>
            <h2>{en ? 'Key details' : '关键细节'}</h2>
            <ul>
              {w.bullets.map((b, i) => (
                <li key={i}>{t(b, lang)}</li>
              ))}
            </ul>
          </section>
        )}
        {w.links.length > 0 && (
          <section>
            <h2>{en ? 'Links' : '链接'}</h2>
            <p className="cp-links">
              {w.links.map((l) => {
                const isMail = l.url.startsWith('mailto:');
                return (
                  <GlassLink
                    key={l.url}
                    className="cp-link"
                    href={l.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                  >
                    {t(l.label, lang)} <KubaiIcon name="arrow-up-right" size={14} />
                  </GlassLink>
                );
              })}
            </p>
          </section>
        )}
      </div>

      <Glass
        className="cp-next-glass"
        variant="regular"
        interactive
        style={{ borderRadius: 24 }}
        onClick={() => open(next.id)}
      >
        <button type="button" className="cp-next" onClick={(e) => { e.stopPropagation(); open(next.id); }}>
          <span>{en ? 'Next project' : '下一个项目'}</span>
          <strong>
            {t(next.title, lang)} <KubaiIcon name="arrow-right" size={26} className="cp-next-arrow" />
          </strong>
        </button>
      </Glass>
    </main>
  );
}
