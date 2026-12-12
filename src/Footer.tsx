import './Footer.css';
import { NAV_ITEMS } from './Header';
import { t, useLang } from './i18n';
import { KubaiIcon } from './KubaiIcons';
import { ProfileIconLinks } from './profile';

/** Same system as the header: one glass capsule, 34px round icon buttons, same nav link style and type size. */
export default function Footer({ onHome }: { onHome: (anchor?: string) => void }) {
  const { lang } = useLang();
  const en = lang === 'en';
  return (
    <footer className="ft">
      <div className="ft-inner">
        <span className="ft-name">Xiaohan (Alex) Chen</span>
        <nav className="ft-nav" aria-label={en ? 'Footer navigation' : '页脚导航'}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" className="hd-nav-link ft-nav-link" onClick={() => onHome(item.anchor)}>
              <KubaiIcon name={item.icon} size={16} className="hd-nav-icon" />
              <span>{t(item.label, lang)}</span>
            </button>
          ))}
        </nav>
        <ProfileIconLinks className="ft-links" />
      </div>
    </footer>
  );
}
