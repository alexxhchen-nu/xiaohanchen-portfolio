import { useEffect, useRef, useState } from 'react';
import './Header.css';
import { type BiText, t, useLang } from './i18n';

export type NavItem = {
  id: string;
  no: string;
  label: BiText;
  anchor: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', no: '01', label: { en: 'Work', zh: '作品' }, anchor: 'work' },
  { id: 'exp', no: '02', label: { en: 'Experience', zh: '经历' }, anchor: 'experience' },
  { id: 'pubs', no: '03', label: { en: 'Publications', zh: '发表' }, anchor: 'publications' },
  { id: 'skills', no: '04', label: { en: 'Skills', zh: '技能' }, anchor: 'skills' },
  { id: 'contact', no: '05', label: { en: 'Contact', zh: '联系' }, anchor: 'contact' },
];

export default function Header({
  isSubView,
  onHome,
}: {
  isSubView: boolean;
  onHome: (anchor?: string) => void;
}) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia?.('(min-width: 861px)');
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    mq?.addEventListener?.('change', onMqChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mq?.removeEventListener?.('change', onMqChange);
    };
  }, [open]);

  const navigateItem = (item: NavItem) => {
    setOpen(false);
    onHome(item.anchor);
  };

  return (
    <header className="hd">
      <div className="hd-inner">
        <div className="hd-bar">
          <div className="hd-left">
            <button
              type="button"
              className="hd-logo"
              onClick={() => {
                setOpen(false);
                onHome();
              }}
              aria-label={lang === 'en' ? 'Home' : '返回首页'}
            >
              XC
            </button>
            {isSubView && (
              <button
                type="button"
                className="hd-back"
                onClick={() => {
                  setOpen(false);
                  onHome();
                }}
              >
                <span aria-hidden="true">←</span> {lang === 'en' ? 'Overview' : '返回总览'}
              </button>
            )}
          </div>

          <nav className="hd-nav" aria-label={lang === 'en' ? 'Primary navigation' : '主导航'}>
            {NAV_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => navigateItem(item)}>
                <span className="hd-no" aria-hidden="true">{item.no}</span> {t(item.label, lang)}
              </button>
            ))}
          </nav>

          <div className="hd-right">
            <div className="hd-lang" role="group" aria-label={lang === 'en' ? 'Language switcher' : '语言切换'}>
              <button
                type="button"
                className={lang === 'en' ? 'on' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'zh' ? 'on' : ''}
                aria-pressed={lang === 'zh'}
                onClick={() => setLang('zh')}
              >
                中
              </button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="hd-toggle"
              aria-expanded={open}
              aria-controls="hd-drawer"
              onClick={() => setOpen(!open)}
            >
              {open ? (lang === 'en' ? 'Close' : '收起') : lang === 'en' ? 'Menu' : '菜单'}
            </button>
          </div>
        </div>

        {open && (
          <nav id="hd-drawer" className="hd-drawer" aria-label={lang === 'en' ? 'Mobile navigation' : '移动端导航'}>
            {NAV_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => navigateItem(item)}>
                <span aria-hidden="true">{item.no}</span>
                {t(item.label, lang)}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
