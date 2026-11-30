import { useRef, useState } from 'react';
import './Studio.css';
import CaseCover from './CaseCover';
import { PortfolioContent, useContent } from './contentStore';
import { Lang, t, useLang } from './i18n';
import { WorkItem } from './work';

type Tab = 'hero' | 'work' | 'experience' | 'publications';

function readToken(): string {
  try {
    return window.sessionStorage.getItem('xc-studio-token') || '';
  } catch {
    return '';
  }
}

export default function Studio({ onExit }: { onExit: () => void }) {
  const { content, setContent, resetContent } = useContent();
  const { lang, setLang } = useLang();
  const [tab, setTab] = useState<Tab>('work');
  const [selectedWorkId, setSelectedWorkId] = useState<string>(content.work[0]?.id ?? '');
  const [token, setTokenState] = useState<string>(readToken);
  const [status, setStatus] = useState<{ kind: 'idle' | 'ok' | 'err' | 'busy'; msg: string }>({
    kind: 'idle',
    msg: '',
  });
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editLang: Lang = lang;
  const en = editLang === 'en';

  const setToken = (val: string) => {
    setTokenState(val);
    try {
      window.sessionStorage.setItem('xc-studio-token', val);
    } catch {
      // ignore storage errors
    }
  };

  const updateContent = (patch: Partial<PortfolioContent>) => {
    setContent({ ...content, ...patch });
  };

  const activeWork = content.work.find((w) => w.id === selectedWorkId) ?? content.work[0];

  const updateWorkItem = (id: string, updater: (w: WorkItem) => WorkItem) => {
    updateContent({
      work: content.work.map((w) => (w.id === id ? updater(w) : w)),
    });
  };

  const moveWork = (id: string, dir: -1 | 1) => {
    const idx = content.work.findIndex((w) => w.id === id);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= content.work.length) return;
    const next = [...content.work];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateContent({ work: next });
  };

  const addWork = () => {
    const id = `project-${Date.now().toString(36)}`;
    const nextItem: WorkItem = {
      id,
      no: `CS-0${content.work.length + 1}`,
      group: 'systems',
      tag: { en: 'New Project', zh: '新项目' },
      status: { en: 'In Progress', zh: '进行中' },
      title: { en: 'Untitled Project', zh: '未命名项目' },
      subtitle: { en: 'Short one-line summary of the project.', zh: '一句话概括项目核心价值。' },
      problem: { en: 'Describe the core problem.', zh: '描述要解决的核心问题。' },
      approach: { en: 'Describe the architecture and approach.', zh: '描述系统架构与实现方法。' },
      outcome: { en: 'Describe verified outcomes.', zh: '描述可验证的成果与影响。' },
      bullets: [],
      metrics: [{ value: '100%', label: { en: 'Key Metric', zh: '核心指标' } }],
      stack: ['TypeScript', 'Cloudflare Workers'],
      links: [],
    };
    updateContent({ work: [nextItem, ...content.work] });
    setSelectedWorkId(id);
  };

  const deleteWork = (id: string) => {
    if (content.work.length <= 1) return;
    const next = content.work.filter((w) => w.id !== id);
    updateContent({ work: next });
    if (selectedWorkId === id) {
      setSelectedWorkId(next[0]?.id ?? '');
    }
  };

  const uploadToR2 = async (file: File) => {
    if (!activeWork) return;
    setUploading(true);
    setStatus({ kind: 'busy', msg: en ? 'Uploading cover to Cloudflare R2…' : '正在上传封面至 Cloudflare R2…' });
    try {
      const form = new FormData();
      form.append('file', file);
      const headers: Record<string, string> = {};
      if (token.trim()) headers['X-Studio-Token'] = token.trim();
      const res = await fetch('/api/upload', { method: 'POST', headers, body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      updateWorkItem(activeWork.id, (w) => ({ ...w, coverImage: data.url }));
      setStatus({
        kind: 'ok',
        msg: en ? `Uploaded to R2: ${data.url}` : `已上传至 R2：${data.url}`,
      });
    } catch (err) {
      setStatus({
        kind: 'err',
        msg: `${en ? 'Upload failed' : '上传失败'}: ${err instanceof Error ? err.message : String(err)}`,
      });
    } finally {
      setUploading(false);
    }
  };

  const publishToR2 = async () => {
    setStatus({ kind: 'busy', msg: en ? 'Publishing live content to R2…' : '正在发布至 Cloudflare R2…' });
    try {
      const headers: Record<string, string> = { 'content-type': 'application/json' };
      if (token.trim()) headers['X-Studio-Token'] = token.trim();
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers,
        body: JSON.stringify(content),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setStatus({
        kind: 'ok',
        msg: en ? 'Published live to dev.xiaohanchen.cc!' : '已秒级发布上线至 dev.xiaohanchen.cc！',
      });
    } catch (err) {
      setStatus({
        kind: 'err',
        msg: `${en ? 'Publish failed' : '发布失败'}: ${err instanceof Error ? err.message : String(err)}`,
      });
    }
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-content.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main id="main-content" className="st" tabIndex={-1}>
      <header className="st-bar">
        <div className="st-bar-left">
          <span className="st-badge">STUDIO · R2 CMS</span>
          <div className="st-tabs" role="tablist">
            {(
              [
                ['work', en ? 'Work & Covers' : '作品与封面'],
                ['hero', en ? 'Hero & Contact' : '首页与联系'],
                ['experience', en ? 'Experience' : '经历'],
                ['publications', en ? 'Publications' : '学术发表'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                className={tab === k ? 'on' : ''}
                onClick={() => setTab(k)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="st-bar-right">
          <input
            type="password"
            className="st-token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder={en ? 'Studio Token (or CF Access)' : 'Studio Token（或 CF Access）'}
            aria-label="Studio Token"
          />
          <button type="button" className="st-btn" onClick={() => setLang(en ? 'zh' : 'en')}>
            {en ? 'Editing: EN' : '编辑语言：中'}
          </button>
          <button type="button" className="st-btn" onClick={downloadJson}>
            {en ? 'Export JSON' : '导出 JSON'}
          </button>
          <button type="button" className="st-btn" onClick={resetContent}>
            {en ? 'Reset' : '重置'}
          </button>
          <button type="button" className="st-btn st-btn--primary" onClick={publishToR2}>
            {en ? 'Publish Live' : '发布上线'}
          </button>
          <button type="button" className="st-btn" onClick={onExit}>
            {en ? 'Exit' : '退出'}
          </button>
        </div>
      </header>

      {status.msg && (
        <div className={`st-toast st-toast--${status.kind}`} role="status">
          {status.msg}
        </div>
      )}

      <div className="st-grid">
        {/* 左侧可视化编辑面板 */}
        <section className="st-editor">
          {tab === 'hero' && (
            <div className="st-form">
              <h2>{en ? 'Hero & Contact' : '首页与联系信息'}</h2>
              <label>
                <span>{en ? 'Role Kicker' : '身份标语'} ({editLang.toUpperCase()})</span>
                <input
                  value={content.hero.role[editLang]}
                  onChange={(e) =>
                    updateContent({
                      hero: {
                        ...content.hero,
                        role: { ...content.hero.role, [editLang]: e.target.value },
                      },
                    })
                  }
                />
              </label>
              <label>
                <span>{en ? 'Lead Statement' : '核心宣言'} ({editLang.toUpperCase()})</span>
                <textarea
                  rows={3}
                  value={content.hero.lead[editLang]}
                  onChange={(e) =>
                    updateContent({
                      hero: {
                        ...content.hero,
                        lead: { ...content.hero.lead, [editLang]: e.target.value },
                      },
                    })
                  }
                />
              </label>
              <label>
                <span>{en ? 'Affiliation / Bio Meta' : '学校与背景简介'} ({editLang.toUpperCase()})</span>
                <textarea
                  rows={2}
                  value={content.hero.meta[editLang]}
                  onChange={(e) =>
                    updateContent({
                      hero: {
                        ...content.hero,
                        meta: { ...content.hero.meta, [editLang]: e.target.value },
                      },
                    })
                  }
                />
              </label>
              <label>
                <span>{en ? 'Contact Email' : '联系邮箱'}</span>
                <input
                  value={content.hero.email}
                  onChange={(e) =>
                    updateContent({ hero: { ...content.hero, email: e.target.value } })
                  }
                />
              </label>
              <label>
                <span>{en ? 'Contact Note' : '联系附注'} ({editLang.toUpperCase()})</span>
                <input
                  value={content.hero.contactNote[editLang]}
                  onChange={(e) =>
                    updateContent({
                      hero: {
                        ...content.hero,
                        contactNote: { ...content.hero.contactNote, [editLang]: e.target.value },
                      },
                    })
                  }
                />
              </label>
            </div>
          )}

          {tab === 'work' && (
            <div className="st-work-wrap">
              <div className="st-work-list-head">
                <h2>{en ? 'Projects' : '作品列表'} ({content.work.length})</h2>
                <button type="button" className="st-btn st-btn--primary" onClick={addWork}>
                  + {en ? 'New' : '新建'}
                </button>
              </div>
              <div className="st-work-pills">
                {content.work.map((w, idx) => (
                  <div
                    key={w.id}
                    className={`st-work-pill ${activeWork?.id === w.id ? 'on' : ''}`}
                  >
                    <button
                      type="button"
                      className="st-work-pill-main"
                      onClick={() => setSelectedWorkId(w.id)}
                    >
                      <span>{w.no}</span>
                      <strong>{t(w.title, editLang)}</strong>
                    </button>
                    <div className="st-work-pill-ops">
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={idx === 0}
                        onClick={() => moveWork(w.id, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        disabled={idx === content.work.length - 1}
                        onClick={() => moveWork(w.id, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        aria-label="Delete project"
                        onClick={() => deleteWork(w.id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {activeWork && (
                <div className="st-form">
                  <div className="st-row-2">
                    <label>
                      <span>{en ? 'Index No.' : '编号'}</span>
                      <input
                        value={activeWork.no}
                        onChange={(e) =>
                          updateWorkItem(activeWork.id, (w) => ({ ...w, no: e.target.value }))
                        }
                      />
                    </label>
                    <label>
                      <span>{en ? 'Category' : '分组'}</span>
                      <select
                        value={activeWork.group}
                        onChange={(e) =>
                          updateWorkItem(activeWork.id, (w) => ({
                            ...w,
                            group: e.target.value as 'systems' | 'journalism',
                          }))
                        }
                      >
                        <option value="systems">AI Systems &amp; Data Engineering</option>
                        <option value="journalism">Data Journalism &amp; Research</option>
                      </select>
                    </label>
                  </div>

                  {/* Cloudflare R2 封面图拖拽上传区 */}
                  <div className="st-cover-box">
                    <span>{en ? 'Cover Image (Cloudflare R2)' : '项目封面图（直传 Cloudflare R2）'}</span>
                    <div
                      className={`st-dropzone ${dragging ? 'drag' : ''}`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                      }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragging(false);
                        const f = e.dataTransfer.files?.[0];
                        if (f) uploadToR2(f);
                      }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                        hidden
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadToR2(f);
                          e.target.value = '';
                        }}
                      />
                      {uploading
                        ? en
                          ? 'Uploading to R2…'
                          : '正在上传至 R2…'
                        : en
                          ? 'Drop cover image here or click to upload directly to R2 (PNG / WebP / JPG)'
                          : '拖拽封面图到此处，或点击直接上传至 Cloudflare R2'}
                    </div>
                    <div className="st-cover-url">
                      <input
                        value={activeWork.coverImage ?? ''}
                        onChange={(e) =>
                          updateWorkItem(activeWork.id, (w) => ({
                            ...w,
                            coverImage: e.target.value || undefined,
                          }))
                        }
                        placeholder={
                          en
                            ? 'Or paste existing R2 URL (leave empty for minimal geometric cover)'
                            : '或直接粘贴已有 R2 图片链接（留空自动使用极简几何封面）'
                        }
                      />
                      {activeWork.coverImage && (
                        <button
                          type="button"
                          className="st-btn"
                          onClick={() =>
                            updateWorkItem(activeWork.id, (w) => ({ ...w, coverImage: undefined }))
                          }
                        >
                          {en ? 'Clear' : '清空'}
                        </button>
                      )}
                    </div>
                  </div>

                  <label>
                    <span>{en ? 'Title' : '标题'} ({editLang.toUpperCase()})</span>
                    <input
                      value={activeWork.title[editLang]}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          title: { ...w.title, [editLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>{en ? 'Subtitle' : '副标题'} ({editLang.toUpperCase()})</span>
                    <textarea
                      rows={2}
                      value={activeWork.subtitle[editLang]}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          subtitle: { ...w.subtitle, [editLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <div className="st-row-2">
                    <label>
                      <span>{en ? 'Tag' : '标签'} ({editLang.toUpperCase()})</span>
                      <input
                        value={activeWork.tag[editLang]}
                        onChange={(e) =>
                          updateWorkItem(activeWork.id, (w) => ({
                            ...w,
                            tag: { ...w.tag, [editLang]: e.target.value },
                          }))
                        }
                      />
                    </label>
                    <label>
                      <span>{en ? 'Status' : '状态'} ({editLang.toUpperCase()})</span>
                      <input
                        value={activeWork.status[editLang]}
                        onChange={(e) =>
                          updateWorkItem(activeWork.id, (w) => ({
                            ...w,
                            status: { ...w.status, [editLang]: e.target.value },
                          }))
                        }
                      />
                    </label>
                  </div>

                  <label>
                    <span>{en ? 'Problem' : '问题'} ({editLang.toUpperCase()})</span>
                    <textarea
                      rows={3}
                      value={activeWork.problem[editLang]}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          problem: { ...w.problem, [editLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>{en ? 'Approach' : '方法'} ({editLang.toUpperCase()})</span>
                    <textarea
                      rows={3}
                      value={activeWork.approach[editLang]}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          approach: { ...w.approach, [editLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>{en ? 'Outcome' : '成果'} ({editLang.toUpperCase()})</span>
                    <textarea
                      rows={3}
                      value={activeWork.outcome[editLang]}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          outcome: { ...w.outcome, [editLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>{en ? 'Tech Stack (comma separated)' : '技术栈（英文逗号分隔）'}</span>
                    <input
                      value={activeWork.stack.join(', ')}
                      onChange={(e) =>
                        updateWorkItem(activeWork.id, (w) => ({
                          ...w,
                          stack: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }))
                      }
                    />
                  </label>
                </div>
              )}
            </div>
          )}

          {tab === 'experience' && (
            <div className="st-form">
              <h2>{en ? 'Experience' : '经历列表'}</h2>
              {content.experience.map((item, idx) => (
                <div key={item.id} className="st-subcard">
                  <div className="st-row-2">
                    <label>
                      <span>{en ? 'Period' : '时间'} ({editLang.toUpperCase()})</span>
                      <input
                        value={item.period[editLang]}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[idx] = {
                            ...item,
                            period: { ...item.period, [editLang]: e.target.value },
                          };
                          updateContent({ experience: next });
                        }}
                      />
                    </label>
                    <label>
                      <span>{en ? 'Organization' : '机构'} ({editLang.toUpperCase()})</span>
                      <input
                        value={item.org[editLang]}
                        onChange={(e) => {
                          const next = [...content.experience];
                          next[idx] = {
                            ...item,
                            org: { ...item.org, [editLang]: e.target.value },
                          };
                          updateContent({ experience: next });
                        }}
                      />
                    </label>
                  </div>
                  <label>
                    <span>{en ? 'Summary' : '一句话描述'} ({editLang.toUpperCase()})</span>
                    <input
                      value={item.line[editLang]}
                      onChange={(e) => {
                        const next = [...content.experience];
                        next[idx] = {
                          ...item,
                          line: { ...item.line, [editLang]: e.target.value },
                        };
                        updateContent({ experience: next });
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          )}

          {tab === 'publications' && (
            <div className="st-form">
              <h2>{en ? 'Publications' : '学术发表'}</h2>
              {content.publications.map((p, idx) => (
                <div key={p.id} className="st-subcard">
                  <label>
                    <span>Title</span>
                    <input
                      value={p.title}
                      onChange={(e) => {
                        const next = [...content.publications];
                        next[idx] = { ...p, title: e.target.value };
                        updateContent({ publications: next });
                      }}
                    />
                  </label>
                  <div className="st-row-2">
                    <label>
                      <span>Venue</span>
                      <input
                        value={p.venue}
                        onChange={(e) => {
                          const next = [...content.publications];
                          next[idx] = { ...p, venue: e.target.value };
                          updateContent({ publications: next });
                        }}
                      />
                    </label>
                    <label>
                      <span>DOI / URL</span>
                      <input
                        value={p.link ?? ''}
                        onChange={(e) => {
                          const next = [...content.publications];
                          next[idx] = { ...p, link: e.target.value || undefined };
                          updateContent({ publications: next });
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 右侧实时所见即所得预览画布 */}
        <aside className="st-preview" aria-label={en ? 'Live Preview' : '实时预览'}>
          <div className="st-preview-label">
            <span>LIVE PREVIEW · {editLang.toUpperCase()}</span>
          </div>

          {tab === 'work' && activeWork ? (
            <div className="st-preview-card">
              <p className="cp-kicker" style={{ marginTop: 0 }}>
                {activeWork.no} · {t(activeWork.tag, editLang)}
              </p>
              <h2 className="cp-title" style={{ fontSize: 'clamp(24px, 3vw, 40px)' }}>
                {t(activeWork.title, editLang)}
              </h2>
              <p className="cp-sub" style={{ fontSize: '16px' }}>
                {t(activeWork.subtitle, editLang)}
              </p>
              <CaseCover
                key={`${activeWork.id}-${activeWork.coverImage ?? 'svg'}`}
                id={activeWork.id}
                imageUrl={activeWork.coverImage}
                alt={t(activeWork.title, editLang)}
              />
              <div className="st-preview-sections">
                <div>
                  <h3>{en ? 'Problem' : '问题'}</h3>
                  <p>{t(activeWork.problem, editLang)}</p>
                </div>
                <div>
                  <h3>{en ? 'Approach' : '方法'}</h3>
                  <p>{t(activeWork.approach, editLang)}</p>
                </div>
                <div>
                  <h3>{en ? 'Outcome' : '成果'}</h3>
                  <p>{t(activeWork.outcome, editLang)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="st-preview-card">
              <p className="hm-kicker">{t(content.hero.role, editLang)}</p>
              <h2 className="hm-name" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
                {content.hero.namePrefix} <span>{content.hero.nameNick}</span> {content.hero.nameSuffix}
              </h2>
              <p className="hm-lead" style={{ marginTop: '18px', fontSize: '18px' }}>
                {t(content.hero.lead, editLang)}
              </p>
              <p className="hm-meta" style={{ marginTop: '14px' }}>
                {t(content.hero.meta, editLang)}
              </p>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
