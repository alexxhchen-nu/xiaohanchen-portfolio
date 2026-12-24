import { useState } from 'react';

const INK = '#1c1a17';
const BLUE = '#23406e';
const RED = '#7d97c4'; // second ink-blue tone (was the old oxblood accent; kept as a name to avoid churn)

export default function CaseCover({
  id,
  imageUrl,
  alt,
}: {
  id: string;
  imageUrl?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className="cp-cover">
        <img
          src={imageUrl}
          alt={alt ?? ''}
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="cp-cover">
      <WorkArt id={id} />
    </div>
  );
}

/**
 * The minimal geometric cover art for one work id (960×220, cropped by the container).
 * Shared by the case page cover and the home work grid so both stay in one place.
 */
export function WorkArt({ id, className }: { id: string; className?: string }) {
  const renderArt = () => {
    switch (id) {
      /* CS-01 SpeakEasy: 同心声波与三态节奏条 */
      case 'speakeasy':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <circle cx="210" cy="110" r="96" fill="rgba(35,64,110,0.07)" />
            <circle cx="210" cy="110" r="64" fill="rgba(255,255,255,0.72)" stroke={BLUE} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="210" cy="110" r="26" fill={BLUE} />
            <circle cx="210" cy="110" r="7" fill="#ffffff" />
            <rect x="356" y="64" width="440" height="14" rx="7" fill={INK} opacity="0.82" />
            <rect x="356" y="102" width="330" height="14" rx="7" fill={BLUE} opacity="0.58" />
            <rect x="356" y="140" width="210" height="14" rx="7" fill={INK} opacity="0.2" />
            <circle cx="834" cy="71" r="7" fill={RED} />
          </svg>
        );

      /* CS-02 Legal Archive: 极简网络拓扑图 */
      case 'legal-archive':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <g stroke={INK} strokeOpacity="0.18" strokeWidth="1.5">
              <line x1="150" y1="154" x2="340" y2="68" />
              <line x1="340" y1="68" x2="540" y2="144" />
              <line x1="540" y1="144" x2="760" y2="64" />
              <line x1="340" y1="68" x2="760" y2="64" strokeDasharray="5 6" />
              <line x1="150" y1="154" x2="540" y2="144" strokeDasharray="5 6" />
              <line x1="540" y1="144" x2="820" y2="162" />
            </g>
            <line x1="340" y1="68" x2="540" y2="144" stroke={RED} strokeWidth="2.2" strokeOpacity="0.7" />
            <circle cx="150" cy="154" r="14" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
            <circle cx="340" cy="68" r="24" fill={BLUE} />
            <circle cx="540" cy="144" r="20" fill={RED} />
            <circle cx="760" cy="64" r="16" fill={INK} />
            <circle cx="820" cy="162" r="10" fill="#ffffff" stroke={BLUE} strokeWidth="2" />
          </svg>
        );

      /* CS-03 Untangle & Archaeo-Tomb: 建筑剖面与等高几何 */
      case 'untangle':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <path d="M120 184 L320 44 L640 44 L840 184 Z" fill="rgba(255,255,255,0.68)" stroke={INK} strokeOpacity="0.45" strokeWidth="1.6" />
            <path d="M220 184 L366 80 L594 80 L740 184" fill="none" stroke={BLUE} strokeWidth="2" />
            <path d="M320 184 L412 118 L548 118 L640 184" fill="rgba(35,64,110,0.08)" stroke={INK} strokeOpacity="0.25" strokeWidth="1.4" />
            <rect x="456" y="136" width="48" height="48" rx="4" fill={INK} />
            <circle cx="480" cy="44" r="6" fill={RED} />
          </svg>
        );

      /* CS-04 Headless Short-Video Pipeline: 边缘流式时间脉冲 */
      case 'comap-pipeline':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <line x1="88" y1="168" x2="872" y2="168" stroke={INK} strokeOpacity="0.2" strokeWidth="1.5" />
            {[
              [120, 62, INK, 0.22],
              [184, 96, INK, 0.35],
              [248, 74, INK, 0.25],
              [312, 118, BLUE, 0.55],
              [376, 86, INK, 0.3],
              [440, 134, BLUE, 0.85],
              [504, 102, BLUE, 0.5],
              [568, 68, INK, 0.24],
              [632, 122, RED, 0.78],
              [696, 92, INK, 0.35],
              [760, 110, BLUE, 0.65],
              [824, 58, INK, 0.2],
            ].map(([x, h, fill, op], i) => (
              <rect
                key={i}
                x={Number(x)}
                y={168 - Number(h)}
                width="34"
                height={Number(h)}
                rx="8"
                fill={String(fill)}
                opacity={Number(op)}
              />
            ))}
          </svg>
        );

      /* CS-05 casemoor: 三栏溯源卡片与锁定锚点 */
      case 'casemoor':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="116" y="34" width="210" height="152" rx="18" fill="rgba(255,255,255,0.82)" stroke={INK} strokeOpacity="0.16" strokeWidth="1.4" />
            <rect x="374" y="34" width="212" height="152" rx="18" fill="rgba(35,64,110,0.1)" stroke={BLUE} strokeOpacity="0.45" strokeWidth="1.6" />
            <rect x="634" y="34" width="210" height="152" rx="18" fill="rgba(255,255,255,0.82)" stroke={INK} strokeOpacity="0.16" strokeWidth="1.4" />
            <line x1="326" y1="110" x2="374" y2="110" stroke={BLUE} strokeWidth="2" />
            <line x1="586" y1="110" x2="634" y2="110" stroke={BLUE} strokeWidth="2" />
            <rect x="148" y="72" width="110" height="10" rx="5" fill={INK} opacity="0.22" />
            <rect x="148" y="96" width="144" height="10" rx="5" fill={INK} opacity="0.14" />
            <rect x="408" y="72" width="136" height="10" rx="5" fill={BLUE} opacity="0.72" />
            <rect x="408" y="96" width="102" height="10" rx="5" fill={INK} opacity="0.25" />
            <circle cx="418" cy="144" r="7" fill={RED} />
            <rect x="668" y="72" width="130" height="10" rx="5" fill={INK} opacity="0.28" />
            <rect x="668" y="96" width="94" height="10" rx="5" fill={INK} opacity="0.14" />
          </svg>
        );

      /* CS-06 Trauma Audit: 极简双对比几何标尺 */
      case 'trauma-audit':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="120" y="56" width="720" height="36" rx="18" fill="rgba(20,20,19,0.06)" />
            <rect x="120" y="56" width="572" height="36" rx="18" fill={RED} opacity="0.82" />
            <rect x="120" y="128" width="720" height="36" rx="18" fill="rgba(20,20,19,0.06)" />
            <rect x="120" y="128" width="232" height="36" rx="18" fill={BLUE} />
            <line x1="352" y1="36" x2="352" y2="184" stroke={INK} strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 5" />
          </svg>
        );

      /* DJ-01 Fencing: 佩剑轨迹斜线与节拍点 */
      case 'fencing-dj':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <line x1="90" y1="184" x2="870" y2="36" stroke={INK} strokeWidth="2.4" />
            <line x1="90" y1="150" x2="760" y2="24" stroke={BLUE} strokeWidth="1.5" strokeOpacity="0.45" />
            <circle cx="310" cy="142" r="10" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <circle cx="530" cy="100" r="14" fill={BLUE} />
            <circle cx="720" cy="64" r="9" fill={RED} />
          </svg>
        );

      /* DJ-02 TechNexus: 编辑部版面分栏几何 */
      case 'technexus':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="120" y="34" width="320" height="152" rx="16" fill={INK} />
            <rect x="468" y="34" width="372" height="68" rx="16" fill="rgba(255,255,255,0.84)" stroke={INK} strokeOpacity="0.14" />
            <rect x="468" y="118" width="176" height="68" rx="16" fill={BLUE} opacity="0.88" />
            <rect x="664" y="118" width="176" height="68" rx="16" fill="rgba(255,255,255,0.84)" stroke={INK} strokeOpacity="0.14" />
            <circle cx="164" cy="76" r="10" fill={RED} />
          </svg>
        );

      /* CS-07 AgoraIQ: 双世界反事实镜像节点 */
      case 'agoraiq':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <line x1="480" y1="24" x2="480" y2="196" stroke={INK} strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="290" cy="110" r="62" fill="rgba(35,64,110,0.09)" stroke={BLUE} strokeOpacity="0.45" strokeWidth="1.6" />
            <circle cx="670" cy="110" r="62" fill="rgba(225,29,72,0.08)" stroke={RED} strokeOpacity="0.45" strokeWidth="1.6" />
            <line x1="290" y1="110" x2="670" y2="110" stroke={INK} strokeOpacity="0.28" strokeWidth="1.6" />
            <circle cx="290" cy="110" r="16" fill={BLUE} />
            <circle cx="670" cy="110" r="16" fill={RED} />
            <circle cx="480" cy="110" r="8" fill={INK} />
          </svg>
        );

      /* CS-08 Archive Séance: 实证节点与虚线幽灵节点 */
      case 'archive-seance':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="140" y="34" width="680" height="152" rx="18" fill="rgba(255,255,255,0.62)" stroke={INK} strokeOpacity="0.14" strokeWidth="1.4" />
            <line x1="250" y1="130" x2="440" y2="82" stroke={INK} strokeOpacity="0.35" strokeWidth="1.8" />
            <line x1="440" y1="82" x2="640" y2="136" stroke={BLUE} strokeWidth="1.8" strokeDasharray="6 6" />
            <line x1="440" y1="82" x2="710" y2="74" stroke={RED} strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="4 5" />
            <circle cx="250" cy="130" r="16" fill={INK} />
            <circle cx="440" cy="82" r="20" fill={BLUE} />
            <circle cx="640" cy="136" r="18" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="710" cy="74" r="12" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        );

      /* CS-09 MaestrIQ: 分步检查清单与安全闸门 */
      case 'maestriq':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            {[
              [62, 520, BLUE, 0.85],
              [104, 420, INK, 0.55],
              [146, 320, INK, 0.25],
            ].map(([y, w, fill, op], i) => (
              <g key={i}>
                <circle cx="196" cy={Number(y) + 7} r="9" fill={i === 0 ? BLUE : i === 1 ? INK : '#ffffff'} stroke={INK} strokeOpacity="0.35" strokeWidth="1.5" />
                <rect x="232" y={Number(y)} width={Number(w)} height="14" rx="7" fill={String(fill)} opacity={Number(op)} />
              </g>
            ))}
            <circle cx="770" cy="110" r="34" fill="rgba(255,255,255,0.86)" stroke={BLUE} strokeWidth="2" />
            <path d="M756 110 L766 120 L786 98" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      /* CS-10 pear: 静态单核网关汇聚路由 */
      case 'pear':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <path d="M160 56 C300 56, 340 110, 480 110 C620 110, 660 56, 800 56" fill="none" stroke={INK} strokeOpacity="0.28" strokeWidth="2" />
            <path d="M160 110 L800 110" fill="none" stroke={BLUE} strokeWidth="2.4" />
            <path d="M160 164 C300 164, 340 110, 480 110 C620 110, 660 164, 800 164" fill="none" stroke={INK} strokeOpacity="0.28" strokeWidth="2" />
            <rect x="444" y="74" width="72" height="72" rx="22" fill={INK} />
            <circle cx="480" cy="110" r="14" fill={BLUE} />
            <circle cx="160" cy="56" r="8" fill={INK} opacity="0.5" />
            <circle cx="160" cy="110" r="9" fill={BLUE} />
            <circle cx="160" cy="164" r="8" fill={INK} opacity="0.5" />
            <circle cx="800" cy="56" r="8" fill={RED} />
            <circle cx="800" cy="110" r="9" fill={BLUE} />
            <circle cx="800" cy="164" r="8" fill={INK} opacity="0.5" />
          </svg>
        );

      /* CS-11 Inkstone Workspace: 简繁双平行库对称卡片 */
      case 'inkstone-workspace':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="160" y="36" width="290" height="148" rx="18" fill="rgba(255,255,255,0.88)" stroke={INK} strokeOpacity="0.18" strokeWidth="1.5" />
            <rect x="510" y="36" width="290" height="148" rx="18" fill="rgba(255,255,255,0.88)" stroke={RED} strokeOpacity="0.35" strokeWidth="1.6" />
            <rect x="196" y="70" width="160" height="12" rx="6" fill={INK} opacity="0.72" />
            <rect x="196" y="98" width="210" height="10" rx="5" fill={INK} opacity="0.2" />
            <rect x="196" y="124" width="130" height="10" rx="5" fill={BLUE} opacity="0.55" />
            <rect x="546" y="70" width="160" height="12" rx="6" fill={RED} opacity="0.78" />
            <rect x="546" y="98" width="210" height="10" rx="5" fill={INK} opacity="0.2" />
            <rect x="546" y="124" width="130" height="10" rx="5" fill={INK} opacity="0.45" />
          </svg>
        );

      /* CS-12 README Orchestrator: 六维标尺与组件蓝图网格 */
      case 'readme-orchestrator':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <rect x="140" y="34" width="420" height="152" rx="18" fill="rgba(255,255,255,0.86)" stroke={BLUE} strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="172" y="64" width="240" height="16" rx="8" fill={INK} opacity="0.82" />
            <rect x="172" y="98" width="340" height="10" rx="5" fill={INK} opacity="0.18" />
            <rect x="172" y="124" width="150" height="32" rx="10" fill={BLUE} opacity="0.85" />
            <rect x="336" y="124" width="150" height="32" rx="10" fill="#eef1f6" stroke={INK} strokeOpacity="0.2" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={604 + i * 38} y={168 - (48 + ((i * 23) % 76))} width="22" height={48 + ((i * 23) % 76)} rx="6" fill={i === 4 ? RED : i % 2 === 0 ? BLUE : INK} opacity={i === 4 ? 0.85 : 0.65} />
            ))}
          </svg>
        );

      /* CS-13 Studio Suite: 四隔离专职节点环绕核心 */
      case 'studio-suite':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <line x1="250" y1="64" x2="480" y2="110" stroke={INK} strokeOpacity="0.22" strokeWidth="1.6" />
            <line x1="250" y1="156" x2="480" y2="110" stroke={INK} strokeOpacity="0.22" strokeWidth="1.6" />
            <line x1="710" y1="64" x2="480" y2="110" stroke={INK} strokeOpacity="0.22" strokeWidth="1.6" />
            <line x1="710" y1="156" x2="480" y2="110" stroke={INK} strokeOpacity="0.22" strokeWidth="1.6" />
            <circle cx="480" cy="110" r="28" fill={INK} />
            <circle cx="480" cy="110" r="9" fill={BLUE} />
            <rect x="194" y="42" width="112" height="44" rx="14" fill="#ffffff" stroke={BLUE} strokeWidth="1.6" />
            <rect x="194" y="134" width="112" height="44" rx="14" fill="#ffffff" stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />
            <rect x="654" y="42" width="112" height="44" rx="14" fill="#ffffff" stroke={RED} strokeOpacity="0.55" strokeWidth="1.6" />
            <rect x="654" y="134" width="112" height="44" rx="14" fill="#ffffff" stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />
          </svg>
        );

      /* DJ-04 AI Creators on X: 语料矩阵提炼为 6 张能力卡 */
      case 'ai-creators-on-x':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <circle key={`${row}-${col}`} cx={160 + col * 36} cy={46 + row * 32} r="6" fill={row === 1 && col === 2 ? RED : INK} opacity={0.18 + ((row + col) % 3) * 0.2} />
              )),
            )}
            <line x1="320" y1="110" x2="410" y2="110" stroke={BLUE} strokeWidth="2.2" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={440 + (i % 3) * 136}
                y={i < 3 ? 42 : 120}
                width="116"
                height="58"
                rx="14"
                fill={i === 0 ? BLUE : '#ffffff'}
                stroke={i === 0 ? BLUE : INK}
                strokeOpacity={i === 0 ? 1 : 0.16}
                strokeWidth="1.4"
              />
            ))}
          </svg>
        );

      /* DJ-05 Karpathy Toolkit: 九的进军阶梯可靠性曲线 */
      case 'karpathy-toolkit':
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <path d="M140 176 H300 V140 H460 V104 H620 V68 H820" fill="none" stroke={INK} strokeWidth="2.4" />
            <circle cx="300" cy="140" r="8" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <circle cx="460" cy="104" r="10" fill={BLUE} />
            <circle cx="620" cy="68" r="12" fill={RED} />
            <line x1="140" y1="44" x2="820" y2="44" stroke={BLUE} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5" />
          </svg>
        );

      /* DJ-03 Classical Poetry Map: 地理坐标点阵与航线 */
      default:
        return (
          <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="220" fill="#eef1f6" />
            <path d="M120 156 Q 310 42, 480 112 T 840 68" fill="none" stroke={BLUE} strokeWidth="2.2" />
            <path d="M160 176 Q 380 130, 560 76 T 820 148" fill="none" stroke={INK} strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="4 6" />
            {[
              [120, 156, INK, 8],
              [310, 74, BLUE, 12],
              [480, 112, RED, 10],
              [660, 126, INK, 8],
              [840, 68, BLUE, 11],
            ].map(([cx, cy, fill, r], i) => (
              <circle key={i} cx={Number(cx)} cy={Number(cy)} r={Number(r)} fill={String(fill)} />
            ))}
          </svg>
        );
    }
  };

  // A span, not a div: the home index nests it inside a <button>, which only takes phrasing content.
  return <span className={className ? `work-art ${className}` : 'work-art'}>{renderArt()}</span>;
}
