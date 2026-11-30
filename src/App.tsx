import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import Header from './Header';
import Home from './Home';
import CasePage from './CasePage';
import Publications from './Publications';
import Studio from './Studio';
import Footer from './Footer';
import { SECTIONS, SectionKey, View } from './data';
import { BiText, Lang, LangContext, RoleLens, t, useLang } from './i18n';
import {
  ContentContext,
  DEFAULT_CONTENT,
  PortfolioContent,
  mergeWithDefault,
} from './contentStore';

type Route =
  | { kind: 'home' }
  | { kind: 'work'; id: string }
  | { kind: 'section'; key: SectionKey }
  | { kind: 'studio' };

const SECTION_COPY: Record<SectionKey, { title: BiText; blurb: BiText }> = {
  publications: {
    title: { en: 'Publications', zh: '学术发表' },
    blurb: {
      en: 'Preprints, research notes, and reproducible artifacts across computational social science and clinical NLP.',
      zh: '计算社会科学、网络科学与临床 NLP 方向的预印本、研究手稿与可复现数据产物。',
    },
  },
};

const VALID_SECTIONS = new Set<string>(SECTIONS.map((s) => s.key));

function sameRoute(a: Route, b: Route): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === 'work' && b.kind === 'work') return a.id === b.id;
  if (a.kind === 'section' && b.kind === 'section') return a.key === b.key;
  return true;
}

function parseRouteFromHash(): Route {
  const hash = window.location.hash || '';
  if (hash === '#/studio') {
    return { kind: 'studio' };
  }
  const workMatch = hash.match(/^#\/work\/([^/?#]+)$/);
  if (workMatch) {
    let id = workMatch[1];
    try {
      id = decodeURIComponent(workMatch[1]);
    } catch {
      // Keep raw segment so NotFoundWork renders safely on malformed percent-encoding.
    }
    return { kind: 'work', id };
  }
  const secMatch = hash.match(/^#\/([^/?#]+)$/);
  if (secMatch && VALID_SECTIONS.has(secMatch[1])) {
    return { kind: 'section', key: secMatch[1] as SectionKey };
  }
  return { kind: 'home' };
}

function readInitialAnchor(): string | null {
  const hash = window.location.hash || '';
  if (hash.startsWith('#') && !hash.startsWith('#/') && hash.length > 1) {
    return hash.slice(1);
  }
  return null;
}

function readInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('xc-lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore storage access errors
  }
  return 'en';
}

function scrollToAnchor(anchor: string) {
  const el = document.getElementById(anchor);
  if (!el) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
  window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

function Page({ k, onHome }: { k: SectionKey; onHome: () => void }) {
  const { lang } = useLang();
  const s = SECTIONS.find((x) => x.key === k)!;
  const copy = SECTION_COPY[k];
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <button type="button" className="page-back-btn" onClick={onHome}>
        <span aria-hidden="true">←</span> {lang === 'en' ? 'Back to Portfolio Overview' : '返回作品集总览'}
      </button>
      <p className="page-no">
        {s.no} / {t(copy.title, lang)}
      </p>
      <h1 className="page-title">{t(copy.title, lang)}</h1>
      <p className="page-blurb">{t(copy.blurb, lang)}</p>
      <div className="page-body">
        {k === 'publications' && <Publications />}
      </div>
    </main>
  );
}

function NotFoundWork({ id, onHome }: { id: string; onHome: () => void }) {
  const { lang } = useLang();
  const en = lang === 'en';
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <button type="button" className="page-back-btn" onClick={onHome}>
        <span aria-hidden="true">←</span> {en ? 'Back to Portfolio Overview' : '返回作品集总览'}
      </button>
      <p className="page-no">404 / {en ? 'Project not found' : '未找到项目'}</p>
      <h1 className="page-title">{en ? 'Case study not found' : '未找到该案例'}</h1>
      <p className="page-blurb">
        {en
          ? `No case study matches "${id}". Return to the overview to browse all projects.`
          : `未找到标识为 “${id}” 的案例，请返回首页浏览全部作品。`}
      </p>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRouteFromHash);
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const [lens, setLens] = useState<RoleLens>('default');
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_CONTENT);
  const isFirstRender = useRef(true);
  const pendingAnchorRef = useRef<string | null>(readInitialAnchor());
  const routeRef = useRef<Route>(route);
  routeRef.current = route;

  const resetContent = useCallback(() => setContent(DEFAULT_CONTENT), []);

  // Redirect legacy *.pages.dev links seamlessly to canonical domain while preserving path & hash.
  useEffect(() => {
    if (window.location.hostname.endsWith('.pages.dev')) {
      const target =
        'https://dev.xiaohanchen.cc' +
        window.location.pathname +
        window.location.search +
        window.location.hash;
      window.location.replace(target);
    }
  }, []);

  // Load live content from Cloudflare R2 via /api/content if available; silently keep defaults otherwise.
  useEffect(() => {
    let cancelled = false;
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const merged = mergeWithDefault(data);
        if (merged) setContent(merged);
      })
      .catch(() => {
        // Static preview or offline mode: keep bundled defaults.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('xc-lang', next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onHash = () => {
      const next = parseRouteFromHash();
      setRoute((prev) => (sameRoute(prev, next) ? prev : next));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigateHome = useCallback((anchor?: string) => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (routeRef.current.kind === 'home') {
      if (anchor) {
        scrollToAnchor(anchor);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    pendingAnchorRef.current = anchor ?? null;
    setRoute({ kind: 'home' });
  }, []);

  const openWork = useCallback(
    (id: string | null) => {
      if (!id) {
        navigateHome();
        return;
      }
      window.location.hash = `/work/${encodeURIComponent(id)}`;
      const next: Route = { kind: 'work', id };
      setRoute((prev) => (sameRoute(prev, next) ? prev : next));
    },
    [navigateHome],
  );

  const go = useCallback(
    (v: View) => {
      if (v === 'home') {
        navigateHome();
        return;
      }
      window.location.hash = `/${v}`;
      const next: Route = { kind: 'section', key: v };
      setRoute((prev) => (sameRoute(prev, next) ? prev : next));
    },
    [navigateHome],
  );

  useEffect(() => {
    const targetAnchor = pendingAnchorRef.current;
    if (route.kind === 'home' && targetAnchor) {
      pendingAnchorRef.current = null;
      isFirstRender.current = false;
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => scrollToAnchor(targetAnchor));
      });
      return () => {
        cancelAnimationFrame(raf1);
        if (raf2) cancelAnimationFrame(raf2);
      };
    }
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    const rafId = requestAnimationFrame(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(rafId);
  }, [route]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    if (route.kind === 'studio') {
      document.title = lang === 'en' ? 'Studio — Xiaohan (Alex) Chen' : '可视化编辑器 — 陈晓涵';
    } else if (route.kind === 'work') {
      const item = content.work.find((w) => w.id === route.id);
      document.title = item
        ? `${t(item.title, lang)} — Xiaohan (Alex) Chen`
        : `${lang === 'en' ? 'Not Found' : '未找到'} — Xiaohan (Alex) Chen`;
    } else if (route.kind === 'section') {
      const copy = SECTION_COPY[route.key];
      document.title = `${t(copy.title, lang)} — Xiaohan (Alex) Chen`;
    } else {
      document.title =
        lang === 'en'
          ? 'Xiaohan (Alex) Chen — Data Journalist & Computational Builder'
          : '陈晓涵 (Alex Chen) — 数据记者与计算型开发者';
    }
  }, [lang, route, content.work]);

  const isSubView = route.kind !== 'home';
  const activeWork = route.kind === 'work' ? content.work.find((w) => w.id === route.id) : null;

  return (
    <ContentContext.Provider value={{ content, setContent, resetContent }}>
      <LangContext.Provider value={{ lang, setLang, lens, setLens }}>
        <div className="app">
          <a
            className="skip-link"
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('main-content')?.focus();
            }}
          >
            {lang === 'en' ? 'Skip to content' : '跳至正文'}
          </a>
          {route.kind !== 'studio' && <Header isSubView={isSubView} onHome={navigateHome} />}
          {route.kind === 'studio' && <Studio onExit={() => navigateHome()} />}
          {route.kind === 'home' && <Home go={go} openWork={openWork} />}
          {route.kind === 'work' &&
            (activeWork ? (
              <CasePage id={activeWork.id} open={openWork} />
            ) : (
              <NotFoundWork id={route.id} onHome={() => navigateHome()} />
            ))}
          {route.kind === 'section' && <Page k={route.key} onHome={() => navigateHome()} />}
          {route.kind !== 'studio' && <Footer onHome={navigateHome} />}
        </div>
      </LangContext.Provider>
    </ContentContext.Provider>
  );
}
