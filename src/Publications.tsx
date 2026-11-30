import './Publications.css';
import SectionHead from './SectionHead';
import { PUBLICATIONS, View } from './data';
import { useLang } from './i18n';

export default function Publications({ full, go }: { full?: boolean; go?: (v: View) => void }) {
  const { lang } = useLang();
  const en = lang === 'en';
  const list = full ? PUBLICATIONS : PUBLICATIONS.slice(0, 4);
  return (
    <section className="pub" id="publications">
      {!full && <SectionHead k="publications" go={go} no="03" />}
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
        {list.map((p) => (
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
                  {en ? 'Inspect Record / Live Endpoint' : '查看记录 / 在线端点'} <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
