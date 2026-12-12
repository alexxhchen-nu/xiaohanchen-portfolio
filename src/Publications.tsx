import './Publications.css';
import { useContent } from './contentStore';
import { useLang } from './i18n';
import { KubaiIcon } from './KubaiIcons';

export default function Publications() {
  const { lang } = useLang();
  const { content } = useContent();
  const en = lang === 'en';
  return (
    <section className="pub" id="publications">
      <div className="pub-bar">
        <span>
          ORCID iD:{' '}
          <a href="https://orcid.org/0009-0003-7124-5208" target="_blank" rel="noopener noreferrer">
            https://orcid.org/0009-0003-7124-5208
          </a>
        </span>
        <span>
          {en
            ? 'Focus: Computational Social Science · Network Science · Clinical NLP · Digital Humanities'
            : '研究方向：计算社会科学 · 网络科学 · 临床 NLP · 数字人文'}
        </span>
      </div>
      <div className="pub-list">
        {content.publications.map((p) => (
          <article key={p.id} className="pub-item">
            <div className="pub-meta">
              <span className="pub-venue">{p.venue}</span>
              <span className="pub-status">{p.status}</span>
            </div>
            <h3 className="pub-title">{p.title}</h3>
            <p className="pub-authors">
              {p.authors} · <span className="mono">ORCID: {p.orcid}</span>
            </p>
            <p className="pub-summary">{p.summary}</p>
            <div className="pub-foot">
              <div className="pub-tags">
                {p.artifacts.map((a) => (
                  <span key={a} className="pub-tag">{a}</span>
                ))}
              </div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="pub-link">
                  {en ? 'View record / live API' : '查看记录 / 在线接口'} <KubaiIcon name="arrow-right" size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
