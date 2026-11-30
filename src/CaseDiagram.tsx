import { useLang } from './i18n';

const INK = '#141413';
const SOFT = '#363942';
const MUTE = '#555964';
const BLUE = '#1f4fe0';
const RED = '#e11d48';
const LINE = 'rgba(20, 20, 19, 0.16)';
const NODE_BG = 'rgba(255, 255, 255, 0.86)';
const BLUE_TINT = 'rgba(31, 79, 224, 0.08)';
const RED_TINT = 'rgba(225, 29, 72, 0.08)';
const MONO = "'JetBrains Mono', ui-monospace, monospace";
const SANS = "'Instrument Sans', 'PingFang SC', system-ui, sans-serif";

function ArrowDefs() {
  return (
    <defs>
      <marker id="cd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1 L 9 5 L 1 9 z" fill={MUTE} />
      </marker>
      <marker id="cd-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1 L 9 5 L 1 9 z" fill={BLUE} />
      </marker>
      <marker id="cd-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1 L 9 5 L 1 9 z" fill={RED} />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  h,
  kicker,
  title,
  sub,
  tone = 'default',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
  sub?: string;
  tone?: 'default' | 'blue' | 'red';
}) {
  const fill = tone === 'blue' ? BLUE_TINT : tone === 'red' ? RED_TINT : NODE_BG;
  const stroke = tone === 'blue' ? 'rgba(31,79,224,0.38)' : tone === 'red' ? 'rgba(225,29,72,0.38)' : LINE;
  const kColor = tone === 'red' ? RED : BLUE;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <text x={x + 16} y={y + 24} fill={kColor} fontFamily={MONO} fontSize="10.5" fontWeight="500" letterSpacing="0.06em">
        {kicker}
      </text>
      <text x={x + 16} y={y + 47} fill={INK} fontFamily={SANS} fontSize="14.5" fontWeight="600">
        {title}
      </text>
      {sub && (
        <text x={x + 16} y={y + 68} fill={MUTE} fontFamily={MONO} fontSize="11">
          {sub}
        </text>
      )}
    </g>
  );
}

export default function CaseDiagram({ id }: { id: string }) {
  const { lang } = useLang();
  const en = lang === 'en';

  const supported = ['speakeasy', 'legal-archive', 'untangle', 'comap-pipeline', 'psychtool', 'trauma-audit'];
  if (!supported.includes(id)) return null;

  const meta: Record<string, { label: [string, string]; caption: [string, string] }> = {
    speakeasy: {
      label: ['SYSTEM ARCHITECTURE', '系统架构'],
      caption: ['Zero-raw-audio WebRTC voice loop & server-only secret isolation', '零原始录音留存的 WebRTC 语音回路与服务端密钥隔离'],
    },
    'legal-archive': {
      label: ['ERROR PROPAGATION PIPELINE', '误差传播审计链路'],
      caption: ['How span-level NER / entity noise perturbs PageRank & modularity', '实体抽取与消歧误差如何沿链路放大并扭曲网络拓扑'],
    },
    untangle: {
      label: ['MULTI-SURFACE EXTRACTION', '多端可核验提取链路'],
      caption: ['From noisy excavation PDFs to schema-checked 3D & GIS outputs', '从高噪考古简报 PDF 到可核验结构化数据与 3D/GIS'],
    },
    'comap-pipeline': {
      label: ['EDGE STREAMING ARCHITECTURE', '边缘流式归档架构'],
      caption: ['Zero-local-storage cron ingestion streaming directly to Cloudflare R2', '零本地落盘的定时边缘采集管线，直写 Cloudflare R2'],
    },
    psychtool: {
      label: ['PROVENANCE & ISOLATION MODEL', '句级溯源与隔离模型'],
      caption: ['Composite FK case isolation + atomic stale-claim invalidation (ADR 0018)', '复合外键阻断串案 + 单事务原子失效连锁（ADR 0018）'],
    },
    'trauma-audit': {
      label: ['LEAKAGE AUDIT BENCHMARK', '数据泄露审计对比'],
      caption: ['Metadata & circular label leakage vs. honest source-grouped split (4,094 narratives)', '元数据与循环标签虚高 vs. 严格按来源切分的诚实评测（4,094 条语料）'],
    },
  };

  const [lblEn, lblZh] = meta[id].label;
  const [capEn, capZh] = meta[id].caption;

  return (
    <figure className="cp-diagram" aria-label={en ? capEn : capZh}>
      <figcaption className="cp-diagram-head">
        <span>{en ? lblEn : lblZh}</span>
        <em>{en ? capEn : capZh}</em>
      </figcaption>
      <div className="cp-diagram-canvas">
        {id === 'speakeasy' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={28} w={174} h={88} kicker="BROWSER CLIENT" title={en ? 'Scoped Token' : '限时房间令牌'} sub="LiveKit WebRTC" />
            <Box x={222} y={28} w={262} h={88} kicker="3-STATE CONTROLLER" title="Listening → Thinking → Speaking" sub={en ? 'Live speaker-labeled captions' : '实时分角色双语字幕'} tone="blue" />
            <Box x={516} y={28} w={172} h={88} kicker="PYTHON WORKER" title="FastAPI + Agent" sub="RESEARCH_DATA_SECRET" />
            <Box x={720} y={28} w={144} h={88} kicker="LOCAL SQLITE" title={en ? 'Structured DB' : '结构化入库'} sub="JSON / CSV Export" />

            <line x1={190} y1={72} x2={216} y2={72} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />
            <line x1={484} y1={72} x2={510} y2={72} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />
            <line x1={688} y1={72} x2={714} y2={72} stroke={MUTE} strokeWidth="1.5" markerEnd="url(#cd-arr)" />

            <rect x={16} y={142} width={848} height={46} rx="12" fill={RED_TINT} stroke="rgba(225,29,72,0.3)" strokeWidth="1.1" />
            <circle cx={38} cy={165} r="4.5" fill={RED} />
            <text x={54} y={169} fill={INK} fontFamily={MONO} fontSize="10.8">
              {en
                ? 'PRIVACY GUARDRAIL: Room recording disabled (0 bytes raw audio) · Server-only write secret isolated from browser'
                : '隐私护栏：房间级禁用录音（0 字节原始音频落盘）· 服务端写入密钥绝不暴露至浏览器'}
            </text>
          </svg>
        )}

        {id === 'legal-archive' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={32} w={180} h={88} kicker="01 · SOURCE" title={en ? 'DOJ PDF Releases' : '公开司法 PDF 档案'} sub={en ? 'Docket-scale records' : '卷宗级公开记录'} />
            <Box x={232} y={32} w={196} h={88} kicker="02 · EXTRACTION" title="NER + Entity Resolution" sub={en ? 'Aliases & OCR drift' : '别名冲突与 OCR 漂移'} tone="red" />
            <Box x={464} y={32} w={184} h={88} kicker="03 · GRAPH" title="505 Nodes / 434 Edges" sub="Gephi · NetworkX" tone="blue" />
            <Box x={684} y={32} w={180} h={88} kicker="04 · TOPOLOGY AUDIT" title="PageRank & Modularity" sub="Zenodo DOI: 23962378" />

            <line x1={196} y1={76} x2={226} y2={76} stroke={MUTE} strokeWidth="1.5" markerEnd="url(#cd-arr)" />
            <line x1={428} y1={76} x2={458} y2={76} stroke={RED} strokeWidth="1.6" markerEnd="url(#cd-arr-red)" />
            <line x1={648} y1={76} x2={678} y2={76} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />

            <rect x={16} y={144} width={848} height={44} rx="12" fill={NODE_BG} stroke={LINE} strokeWidth="1.1" />
            <text x={34} y={170} fill={SOFT} fontFamily={MONO} fontSize="11.5">
              {en
                ? 'KEY FINDING: Identity-split & false-merge errors at step 02 compound into centrality rank flips & community fragmentation.'
                : '核心发现：第 02 步的实体分裂与误合并会沿图谱放大，直接导致中心性排名翻转与社区碎片化。'}
            </text>
          </svg>
        )}

        {id === 'untangle' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={54} w={185} h={92} kicker="INPUT CORPUS" title={en ? 'Excavation PDFs' : '中文考古发掘简报'} sub={en ? 'Noisy scans & tables' : '复杂版面与器物表'} />
            <Box x={242} y={54} w={215} h={92} kicker="PARSER ENGINE" title="MinerU + Schema Check" sub={en ? 'Source-checked JSON/CSV' : '逐条回溯校验 JSON/CSV'} tone="blue" />

            <Box x={510} y={14} w={168} h={74} kicker="SURFACE 01" title="Web 3D & GIS" sub={en ? 'Tomb morphology' : '墓葬三维形态 + 地图'} />
            <Box x={696} y={14} w={168} h={74} kicker="SURFACE 02" title="CLI Batch Tool" sub="JSON / CSV / GeoJSON" />
            <Box x={510} y={114} w={168} h={74} kicker="SURFACE 03" title="MCP Server" sub={en ? 'Agent-callable tools' : '智能体可调用接口'} />
            <Box x={696} y={114} w={168} h={74} kicker="SURFACE 04" title="Obsidian Vault" sub={en ? 'Linked research notes' : '双链知识库卡片'} />

            <line x1={201} y1={100} x2={236} y2={100} stroke={MUTE} strokeWidth="1.5" markerEnd="url(#cd-arr)" />
            <path d="M 457 86 L 484 86 L 484 51 L 504 51" fill="none" stroke={BLUE} strokeWidth="1.5" markerEnd="url(#cd-arr-blue)" />
            <path d="M 457 114 L 484 114 L 484 151 L 504 151" fill="none" stroke={BLUE} strokeWidth="1.5" markerEnd="url(#cd-arr-blue)" />
          </svg>
        )}

        {id === 'comap-pipeline' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={32} w={180} h={88} kicker="SCHEDULER" title="Cloudflare Cron" sub="50 Keywords × 200 Videos" />
            <Box x={232} y={32} w={200} h={88} kicker="EDGE STREAMING" title="Workers + Playwright" sub={en ? 'Zero local disk buffer' : '零本地磁盘缓存'} tone="blue" />
            <Box x={468} y={32} w={180} h={88} kicker="OBJECT ARCHIVE" title="Cloudflare R2" sub="≤ 10,000 Videos / Day" />
            <Box x={684} y={32} w={180} h={88} kicker="ANALYSIS" title="DuckDB + SQLite" sub={en ? '3,000-video coding' : '3,000 条对比编码'} />

            <line x1={196} y1={76} x2={226} y2={76} stroke={MUTE} strokeWidth="1.5" markerEnd="url(#cd-arr)" />
            <line x1={432} y1={76} x2={462} y2={76} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />
            <line x1={648} y1={76} x2={678} y2={76} stroke={MUTE} strokeWidth="1.5" markerEnd="url(#cd-arr)" />

            <rect x={16} y={144} width={848} height={44} rx="12" fill={NODE_BG} stroke={LINE} strokeWidth="1.1" />
            <text x={34} y={170} fill={SOFT} fontFamily={MONO} fontSize="11.5">
              {en
                ? 'THROUGHPUT: Direct CDN-to-R2 streaming avoids local storage bottlenecks across Douyin & Channels daily snapshots.'
                : '吞吐机制：CDN 直推 R2 流式归档，彻底消除抖音与视频号每日快照的本地存储瓶颈。'}
            </text>
          </svg>
        )}

        {id === 'psychtool' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={24} w={196} h={92} kicker="PANE 01 · SOURCE CARDS" title={en ? 'Multi-Informant Records' : '多信息源证据卡'} sub={en ? 'Youth · Caregiver · Teacher' : '青少年 · 照护者 · 教师'} />
            <Box x={252} y={24} w={252} h={92} kicker="SQLITE SCHEMA v7 · 23 ADRS" title={en ? 'Composite FK Case Isolation' : '复合外键同案隔离'} sub="claim_evidence · hash audit_log" tone="blue" />
            <Box x={544} y={24} w={320} h={92} kicker="PANE 02 · PROVENANCE DRAFT" title={en ? 'Sentence-Level Citation Lock' : '句级溯源草稿锁'} sub={en ? 'Unverified flag · Human-only diagnosis' : '无出处自动标 Unverified · 诊断仅限人工'} />

            <line x1={212} y1={70} x2={246} y2={70} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />
            <line x1={504} y1={70} x2={538} y2={70} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />

            <rect x={16} y={140} width={848} height={48} rx="12" fill={RED_TINT} stroke="rgba(225,29,72,0.3)" strokeWidth="1.1" />
            <circle cx={38} cy={164} r="4.5" fill={RED} />
            <text x={54} y={168} fill={INK} fontFamily={MONO} fontSize="11.5">
              {en
                ? 'ADR 0018 ATOMIC CASCADE: Editing any source card resets dependent claims & paragraphs to "Needs review" in one transaction.'
                : 'ADR 0018 原子级连锁：上游来源卡一旦更正，同一 SQLite 事务内自动将下游陈述与段落退回「Needs review」。'}
            </text>
          </svg>
        )}

        {id === 'trauma-audit' && (
          <svg viewBox="0 0 880 210" role="img" aria-label={en ? capEn : capZh}>
            <ArrowDefs />
            <Box x={16} y={26} w={224} h={154} kicker="8 PUBLIC CORPORA" title="4,094 Narratives" sub={en ? 'RoBERTa-large · Modal GPU' : 'RoBERTa-large · Modal 推理'} />

            <rect x={274} y={26} width={590} height={154} rx="14" fill={NODE_BG} stroke={LINE} strokeWidth="1.2" />
            <text x={298} y={52} fill={BLUE} fontFamily={MONO} fontSize="10.5" fontWeight="500" letterSpacing="0.06em">
              {en ? 'ACCURACY AUDIT: LEAKAGE VS. HONEST SOURCE-GROUPED SPLIT' : '准确率审计：泄露虚高 vs. 严格按来源切分'}
            </text>

            {/* Inflated bar */}
            <text x={298} y={84} fill={INK} fontFamily={SANS} fontSize="13.5" fontWeight="600">
              {en ? 'Metadata & Circular-Label Split (Leaked)' : '含元数据与循环标签（存在泄露）'}
            </text>
            <rect x={298} y={93} width={450} height={18} rx="9" fill="rgba(20,20,19,0.06)" />
            <rect x={298} y={93} width={358} height={18} rx="9" fill={RED} opacity="0.85" />
            <text x={762} y={107} fill={RED} fontFamily={MONO} fontSize="14" fontWeight="600">0.795</text>

            {/* Honest bar */}
            <text x={298} y={138} fill={INK} fontFamily={SANS} fontSize="13.5" fontWeight="600">
              {en ? 'Source-Grouped Split (Honest Baseline)' : '按语料来源隔离切分（诚实基准）'}
            </text>
            <rect x={298} y={147} width={450} height={18} rx="9" fill="rgba(20,20,19,0.06)" />
            <rect x={298} y={147} width={145} height={18} rx="9" fill={BLUE} />
            <text x={762} y={161} fill={BLUE} fontFamily={MONO} fontSize="14" fontWeight="600">0.321</text>

            <line x1={240} y1={103} x2={268} y2={103} stroke={BLUE} strokeWidth="1.6" markerEnd="url(#cd-arr-blue)" />
          </svg>
        )}
      </div>
    </figure>
  );
}
