import { PERSONAL_LINKS, type Lang, useLang } from './i18n';
import { LinkIcon } from './ThemeIcons';

export type ProfileLink = { label: string; url: string };

/** X handle supplied by Alex (@_axchen_). */
export const X_LINK: ProfileLink = { label: 'X', url: 'https://x.com/_axchen_' };

/** One list for the header capsule, the Menu drawer, the Contact section and the footer. */
export const PROFILE_LINKS: ProfileLink[] = [
  ...PERSONAL_LINKS.slice(0, 3),
  X_LINK,
  ...PERSONAL_LINKS.slice(3),
  { label: 'CV', url: '/cv' },
];

const LABEL_ZH: Record<string, string> = {
  Email: '邮箱',
  'Zenodo Preprint': 'Zenodo 预印本',
  'Dev Blog': '技术博客',
  CV: '在线简历',
};

export function profileLabel(l: ProfileLink, lang: Lang) {
  return lang === 'en' ? l.label : LABEL_ZH[l.label] ?? l.label;
}

export function isExternal(l: ProfileLink) {
  return l.url.startsWith('http');
}

/** Icon-only round buttons with an accessible name and a tooltip. Used by the header capsule and the footer bar. */
export function ProfileIconLinks({ className = 'hd-links' }: { className?: string }) {
  const { lang } = useLang();
  return (
    <nav className={className} aria-label={lang === 'en' ? 'Profile links' : '个人链接'}>
      {PROFILE_LINKS.map((l) => {
        const label = profileLabel(l, lang);
        return (
          <a
            key={l.label}
            className="hd-link"
            href={l.url}
            target={isExternal(l) ? '_blank' : undefined}
            rel={isExternal(l) ? 'noopener noreferrer' : undefined}
            aria-label={label}
            title={label}
            data-tip={label}
          >
            <LinkIcon label={l.label} size={17} />
          </a>
        );
      })}
    </nav>
  );
}
