import './References.css';
import { t, useLang, type BiText } from './i18n';

type RefItem = {
  name: string;
  note: BiText;
  href?: string;
};

type RefGroup = {
  key: string;
  title: BiText;
  items: RefItem[];
};

/** Everything this site is built from, cited in one place (mirrors CREDITS.md in the repo root). */
const GROUPS: RefGroup[] = [
  {
    key: 'fonts',
    title: { en: 'Typography', zh: '字体' },
    items: [
      {
        name: 'Curto Serif',
        note: {
          en: 'Display serif. Dev Chauhan, SIL OFL 1.1.',
          zh: '展示衬线体。作者 Dev Chauhan，SIL OFL 1.1 授权。',
        },
        href: 'https://github.com/dqev/curto',
      },
      {
        name: 'Instrument Sans',
        note: {
          en: 'UI and body text. Instrument, SIL OFL 1.1.',
          zh: '界面与正文。Instrument，SIL OFL 1.1 授权。',
        },
        href: 'https://fonts.google.com/specimen/Instrument+Sans',
      },
      {
        name: 'JetBrains Mono',
        note: {
          en: 'Metadata and numerals. JetBrains, SIL OFL 1.1.',
          zh: '元数据与数字。JetBrains，SIL OFL 1.1 授权。',
        },
        href: 'https://www.jetbrains.com/lp/mono/',
      },
    ],
  },
  {
    key: 'assets',
    title: { en: 'Assets', zh: '素材' },
    items: [
      {
        name: 'Hero artwork',
        note: {
          en: 'Self-authored SVG (hero-*.svg). No third-party licence.',
          zh: '自绘 SVG（hero-*.svg），无第三方授权。',
        },
      },
      {
        name: 'Kubai Icons',
        note: {
          en: 'svg-line icon set (kubai-icons-static). MIT Licence, see public/icons/kubai/LICENSE.',
          zh: 'svg-line 图标集（kubai-icons-static），MIT 授权，见 public/icons/kubai/LICENSE。',
        },
      },
      {
        name: 'Glisse',
        note: {
          en: 'Liquid-glass UI primitives (buttons, glass surfaces).',
          zh: '液态玻璃 UI 基础组件（按钮、玻璃面板）。',
        },
        href: 'https://github.com/0kzh/glisse',
      },
    ],
  },
  {
    key: 'repos',
    title: { en: 'Repositories & libraries', zh: '仓库与框架' },
    items: [
      {
        name: 'This portfolio',
        note: { en: 'Source repository.', zh: '本站源码仓库。' },
        href: 'https://github.com/alexxhchen-nu/xiaohanchen-portfolio',
      },
      {
        name: 'Astro',
        note: { en: 'Static site framework. MIT.', zh: '静态站点框架，MIT 授权。' },
        href: 'https://astro.build',
      },
      {
        name: 'React',
        note: { en: 'UI runtime. MIT.', zh: 'UI 运行时，MIT 授权。' },
        href: 'https://react.dev',
      },
      {
        name: 'Keystatic',
        note: { en: 'Content editing. MIT.', zh: '内容编辑，MIT 授权。' },
        href: 'https://keystatic.com',
      },
    ],
  },
  {
    key: 'tools',
    title: { en: 'References & tools', zh: '参考与工具' },
    items: [
      {
        name: 'Mobbin',
        note: {
          en: 'Mobile and web design reference library.',
          zh: '移动与网页设计参考库。',
        },
        href: 'https://mobbin.com',
      },
      {
        name: 'COLLINS',
        note: {
          en: 'wearecollins.com — primary visual reference.',
          zh: 'wearecollins.com — 主要视觉参考。',
        },
        href: 'https://wearecollins.com',
      },
      {
        name: 'Phantom · basement.studio · Vucko',
        note: {
          en: 'Additional reference sites for 3D, grid and editorial motion.',
          zh: '3D、网格与编辑部动效的补充参考站点。',
        },
      },
      {
        name: 'fontTools / pyftsubset',
        note: {
          en: 'Font subsetting and woff2 conversion.',
          zh: '字体子集化与 woff2 转换。',
        },
        href: 'https://github.com/fonttools/fonttools',
      },
    ],
  },
];

export default function References() {
  const lang = useLang();
  const en = lang === 'en';
  return (
    <section className="hm-sec hm-refs" id="references" data-reveal>
      <header className="hm-sec-head">
        <span aria-hidden="true">05</span>
        <h2>{en ? 'References & Credits' : '参考与致谢'}</h2>
      </header>
      <p className="hm-refs-note">
        {en
          ? 'The fonts, assets, libraries and references that shape this site, credited in full. The same list lives in CREDITS.md in the repository.'
          : '塑造本站的字体、素材、框架与参考，均在此完整署名；同一份清单也收录于仓库根目录的 CREDITS.md。'}
      </p>
      <div className="hm-refs-grid">
        {GROUPS.map((g) => (
          <div key={g.key} className="hm-refs-col">
            <h3 className="hm-refs-col-title">{t(g.title, lang)}</h3>
            <ul className="hm-refs-list">
              {g.items.map((it) => (
                <li key={it.name}>
                  {it.href ? (
                    <a
                      className="hm-refs-row"
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="hm-refs-name">{it.name}</span>
                      <span className="hm-refs-note-text">{t(it.note, lang)}</span>
                    </a>
                  ) : (
                    <span className="hm-refs-row hm-refs-row--plain">
                      <span className="hm-refs-name">{it.name}</span>
                      <span className="hm-refs-note-text">{t(it.note, lang)}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
