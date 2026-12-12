import './Footer.css';
import { NAV_ITEMS } from './Header';
import { t, useLang } from './i18n';
import { Glass } from 'glisse';
import { KubaiIcon } from './KubaiIcons';

export default function Footer({ onHome }: { onHome: (anchor?: string) => void }) {
  const { lang } = useLang();
  const en = lang === 'en';
  return (
    <footer className="ft">
      <Glass className="ft-inner" variant="regular" style={{ borderRadius: 24 }}>
        <span>Xiaohan (Alex) Chen</span>
        <nav aria-label={en ? 'Footer navigation' : '页脚导航'}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" onClick={() => onHome(item.anchor)}>
              {t(item.label, lang)}
            </button>
          ))}
        </nav>
        <span className="ft-contact">
          <a href="mailto:alexchen2027@u.northwestern.edu"><KubaiIcon name="mail" size={14} />{en ? 'Email' : '邮箱'}</a>
          {' · '}
          <a href="https://www.linkedin.com/in/xiaohan-chen-530631293/" target="_blank" rel="noopener noreferrer">
            <KubaiIcon name="briefcase" size={14} />LinkedIn
          </a>
          {' · '}
          <a href="https://github.com/alexxhchen-nu" target="_blank" rel="noopener noreferrer">
            <KubaiIcon name="code" size={14} />GitHub
          </a>
          {' · '}
          <a href="https://orcid.org/0009-0003-7124-5208" target="_blank" rel="noopener noreferrer">
            <KubaiIcon name="id-badge" size={14} />ORCID
          </a>
        </span>
      </Glass>
    </footer>
  );
}
