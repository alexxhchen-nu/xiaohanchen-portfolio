import { useEffect, useRef, useState } from 'react';
import { Glass, SegmentedControl, Toolbar, type ToolbarEntry } from 'glisse';
import { PERSONAL_LINKS } from './i18n';
import { LinkIcon } from './ThemeIcons';
import './Header.css';
import { type BiText, t, useLang } from './i18n';
import { KubaiIcon, type KubaiName } from './KubaiIcons';

export type NavItem = {
  id: string;
  no: string;
  label: BiText;
  anchor: string;
  icon: KubaiName;
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', no: '01', label: { en: 'Work', zh: '作品' }, anchor: 'work' , icon: 'blocks' },
  { id: 'exp', no: '02', label: { en: 'Experience', zh: '经历' }, anchor: 'experience' , icon: 'briefcase' },
  { id: 'pubs', no: '03', label: { en: 'Publications', zh: '发表' }, anchor: 'publications' , icon: 'newspaper' },
  { id: 'skills', no: '04', label: { en: 'Skills', zh: '技能' }, anchor: 'skills' , icon: 'brain' },
  { id: 'contact', no: '05', label: { en: 'Contact', zh: '联系' }, anchor: 'contact' , icon: 'mail' },
];

const LINK_ZH: Record<string, string> = {
  Email: '邮箱',
  'Zenodo Preprint': 'Zenodo 预印本',
  'Dev Blog': '技术博客',
};

/** The seven hero links (six profiles + CV), now in the header on desktop and in the Menu drawer on phones. */
const HEADER_LINKS: { label: string; url: string }[] = [...PERSONAL_LINKS, { label: 'CV', url: '/cv' }];

export default function Header({
  isSubView,
  onHome,
}: {
  isSubView: boolean;
  onHome: (anchor?: string) => void;
}) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  // Drawer stays mounted through its exit transition (oil-ui-pro: exit is the reverse of enter, ~65% of the time).
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        if (raf2) cancelAnimationFrame(raf2);
      };
    }
    setShown(false);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(() => setMounted(false), reduced ? 0 : 220);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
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

  const items: ToolbarEntry[] = [
    [
      {
        label: 'XC',
        onSelect: () => {
          setOpen(false);
          onHome();
        },
      },
    ],
    ...(isSubView
      ? [
          [
            {
              label: (
                <span className="hd-back-label">
                  <KubaiIcon name="arrow-left" size={15} />
                  {lang === 'en' ? 'Overview' : '返回总览'}
                </span>
              ) as unknown as string,
              onSelect: () => {
                setOpen(false);
                onHome();
              },
            },
          ] as ToolbarEntry,
        ]
      : []),
    'spacer',
    <nav key="nav" className="hd-nav" aria-label={lang === 'en' ? 'Primary navigation' : '主导航'}>
      {NAV_ITEMS.map((item) => (
        <button key={item.id} type="button" className="hd-nav-link" title={t(item.label, lang)} onClick={() => navigateItem(item)}>
          <KubaiIcon name={item.icon} size={16} className="hd-nav-icon" />
          <span className="hd-nav-text">{t(item.label, lang)}</span>
        </button>
      ))}
    </nav>,
    'spacer',
    <div key="actions" className="hd-actions">
      <nav className="hd-links" aria-label={lang === 'en' ? 'Profile links' : '个人链接'}>
        {HEADER_LINKS.map((l) => {
          const isMail = l.url.startsWith('mailto:');
          const external = !isMail && l.url.startsWith('http');
          const label = lang === 'en' ? l.label : LINK_ZH[l.label] ?? l.label;
          return (
            <a
              key={l.label}
              className="hd-link"
              href={l.url}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
              title={label}
              data-tip={label}
            >
              <LinkIcon label={l.label} size={17} />
            </a>
          );
        })}
      </nav>
      <span className="hd-actions-sep" aria-hidden="true" />
      <SegmentedControl
        key="lang"
        className="hd-lang"
        size="md"
        aria-label={lang === 'en' ? 'Language switcher' : '语言切换'}
        items={[
          { value: 'en', label: 'EN' },
          { value: 'zh', label: '中' },
        ]}
        value={lang}
        onValueChange={(v) => setLang(v === 'zh' ? 'zh' : 'en')}
      />
    </div>,
    [
      {
        label: (
          <span className="hd-menu-label">
            <span className="hd-menu-icon" data-open={open ? '' : undefined}>
              <KubaiIcon name={open ? 'x' : 'menu'} size={16} />
            </span>
            {open ? (lang === 'en' ? 'Close' : '收起') : lang === 'en' ? 'Menu' : '菜单'}
          </span>
        ) as unknown as string,
        onSelect: () => setOpen(!open),
      },
    ],
  ];

  return (
    <header
      className={(isSubView ? 'hd hd--sub' : 'hd') + (scrolled ? ' hd--scrolled' : '')}
      data-theme="light"
    >
      <div className="hd-inner">
        <Toolbar className="hd-toolbar" aria-label={lang === 'en' ? 'Site toolbar' : '站点工具栏'} items={items} />

        {mounted && (
          <Glass
            className={'hd-drawer' + (shown ? ' is-open' : '')}
            id="hd-drawer"
            variant="regular"
            aria-hidden={open ? undefined : true}
            style={{ borderRadius: 24 }}
          >
            <nav aria-label={lang === 'en' ? 'Mobile navigation' : '移动端导航'}>
              {NAV_ITEMS.map((item) => (
                <button key={item.id} type="button" onClick={() => navigateItem(item)}>
                  <span aria-hidden="true">{item.no}</span>
                  <KubaiIcon name={item.icon} size={18} className="hd-drawer-icon" />
                  {t(item.label, lang)}
                </button>
              ))}
            </nav>
            <div className="hd-drawer-links" role="group" aria-label={lang === 'en' ? 'Profile links' : '个人链接'}>
              <span className="hd-drawer-links-label">{lang === 'en' ? 'Links' : '链接'}</span>
              <div className="hd-drawer-links-grid">
                {HEADER_LINKS.map((l) => {
                  const isMail = l.url.startsWith('mailto:');
                  const external = !isMail && l.url.startsWith('http');
                  const label = lang === 'en' ? l.label : LINK_ZH[l.label] ?? l.label;
                  return (
                    <a
                      key={l.label}
                      className="hd-drawer-link"
                      href={l.url}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <LinkIcon label={l.label} size={16} />
                      {label}
                    </a>
                  );
                })}
              </div>
            </div>
          </Glass>
        )}
      </div>
    </header>
  );
}
