import type { ReactNode } from 'react';

const INK = 'var(--ink, #141413)';
const BLUE = 'var(--blue, #1f4fe0)';
const RED = 'var(--red, #e11d48)';
const TINT = 'rgba(31, 79, 224, 0.14)';

type IconProps = {
  size?: number;
  className?: string;
};

function Svg({
  size = 20,
  className,
  children,
}: {
  size?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={INK}
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/**
 * Custom duotone SVGs modeled on familiar native emoji silhouettes,
 * rendered in the Liquid Editorial palette (Ink, Klein Blue, Signal Red).
 */
export function WorkIcon({ id, size = 20, className }: { id: string } & IconProps) {
  switch (id) {
    /* 🎙️ SpeakEasy */
    case 'speakeasy':
      return (
        <Svg size={size} className={className}>
          <rect x="9" y="3.5" width="6" height="10" rx="3" fill={TINT} stroke={BLUE} />
          <path d="M6 11a6 6 0 0 0 12 0" />
          <path d="M12 17v3.5M9 20.5h6" />
          <circle cx="18.5" cy="5.5" r="1.6" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🕸️ Legal Archive Network */
    case 'legal-archive':
      return (
        <Svg size={size} className={className}>
          <path d="M6.5 16.5L11 7.5L17.5 14.5L11 19Z" strokeOpacity="0.45" />
          <path d="M11 7.5L17.5 14.5" stroke={RED} />
          <circle cx="11" cy="7.5" r="2.6" fill={BLUE} stroke={BLUE} />
          <circle cx="6.5" cy="16.5" r="2" fill="none" />
          <circle cx="17.5" cy="14.5" r="2.2" fill={TINT} stroke={BLUE} />
          <circle cx="11" cy="19" r="1.5" fill={INK} stroke="none" />
        </Svg>
      );

    /* 🏺 Untangle (Archaeology + 3D) */
    case 'untangle':
      return (
        <Svg size={size} className={className}>
          <path d="M8.5 4.5h7M9.5 4.5v2.2c-2.6 1.2-4 3.5-4 6.3 0 3.4 2.4 6.5 6.5 6.5s6.5-3.1 6.5-6.5c0-2.8-1.4-5.1-4-6.3V4.5" fill={TINT} />
          <path d="M6.2 13h11.6" stroke={BLUE} />
          <circle cx="12" cy="9.5" r="1.3" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🎬 COMAP Short-Video Pipeline */
    case 'comap-pipeline':
      return (
        <Svg size={size} className={className}>
          <rect x="3.5" y="9" width="17" height="11" rx="2.5" fill={TINT} />
          <path d="M3.5 9l17-3.5" stroke={BLUE} />
          <path d="M7.5 8.2l1.8-3.4M13 7l1.8-3.4" stroke={BLUE} />
          <polygon points="10.5,12.2 15.2,14.6 10.5,17" fill={BLUE} stroke="none" />
          <circle cx="18.2" cy="11.2" r="1.2" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📋 psychtool Clinical Workspace */
    case 'psychtool':
      return (
        <Svg size={size} className={className}>
          <rect x="5" y="4.5" width="14" height="16" rx="2.5" fill={TINT} />
          <path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" stroke={BLUE} />
          <path d="M8.5 11.5h7M8.5 15h4.5" />
          <circle cx="16" cy="15.5" r="2.2" fill={BLUE} stroke="none" />
          <circle cx="16" cy="15.5" r="0.8" fill="#fff" stroke="none" />
          <circle cx="16.5" cy="8.2" r="1.2" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🔍 Trauma Leakage Audit */
    case 'trauma-audit':
      return (
        <Svg size={size} className={className}>
          <circle cx="10.5" cy="10.5" r="6" fill={TINT} />
          <path d="M15 15l5 5" stroke={BLUE} strokeWidth="2" />
          <path d="M8.2 12.2v-2.2M10.5 12.2V8.2M12.8 12.2v-3" stroke={BLUE} />
          <circle cx="12.8" cy="7.5" r="1.2" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🏛️ AgoraIQ Counterfactual Twin-World */
    case 'agoraiq':
      return (
        <Svg size={size} className={className}>
          <path d="M3.5 9.5L12 4.5l8.5 5z" fill={TINT} stroke={BLUE} />
          <path d="M6.5 10v8M12 10v8M17.5 10v8M4 18.5h16" />
          <circle cx="12" cy="7.3" r="1.1" fill={RED} stroke="none" />
        </Svg>
      );

    /* 👻 Archive Séance */
    case 'archive-seance':
      return (
        <Svg size={size} className={className}>
          <path
            d="M5.5 19.5V11a6.5 6.5 0 0 1 13 0v8.5l-2.3-1.8-2.1 1.8-2.1-1.8-2.1 1.8-2.1-1.8-2.3 1.8Z"
            fill={TINT}
            stroke={BLUE}
            strokeDasharray="3 1.5"
          />
          <circle cx="9.8" cy="11" r="1.15" fill={INK} stroke="none" />
          <circle cx="14.2" cy="11" r="1.15" fill={INK} stroke="none" />
          <circle cx="17.8" cy="5.5" r="1.4" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🗂️ MaestrIQ File Orchestrator */
    case 'maestriq':
      return (
        <Svg size={size} className={className}>
          <path d="M3.5 7.5a2 2 0 0 1 2-2h4.2l1.8 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10Z" fill={TINT} />
          <path d="M8 13l1.6 1.6L13 11.2" stroke={BLUE} strokeWidth="1.8" />
          <path d="M15 14h2.5" />
          <circle cx="17.5" cy="9.5" r="1.1" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🍐 pear Local Model Gateway */
    case 'pear':
      return (
        <Svg size={size} className={className}>
          <path
            d="M12 6.5c1.7 0 2.8 1.3 3.2 3.1.4 1.6 2.3 2.7 2.3 5.2A5.5 5.5 0 0 1 12 20.3a5.5 5.5 0 0 1-5.5-5.5c0-2.5 1.9-3.6 2.3-5.2.4-1.8 1.5-3.1 3.2-3.1Z"
            fill={TINT}
            stroke={BLUE}
          />
          <path d="M12 6.5c0-1.6.9-2.8 2.2-3.2" />
          <circle cx="15.3" cy="4.2" r="1.3" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📓 Inkstone Workspace */
    case 'inkstone-workspace':
      return (
        <Svg size={size} className={className}>
          <rect x="5" y="3.5" width="14" height="17" rx="2.2" fill={TINT} />
          <path d="M8.5 3.5v17" stroke={BLUE} />
          <path d="M11.5 9h4.5M11.5 12.5h3.5" />
          <path d="M14.5 3.5v4l1.5-1.1 1.5 1.1v-4" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📐 README Orchestrator */
    case 'readme-orchestrator':
      return (
        <Svg size={size} className={className}>
          <path d="M4.5 19.5V5.5l14 14h-14Z" fill={TINT} stroke={BLUE} />
          <path d="M8 16v-3.5l3.5 3.5H8Z" fill="none" />
          <circle cx="17.5" cy="7.5" r="1.6" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🧩 Studio Suite (4 Isolated Agents) */
    case 'studio-suite':
      return (
        <Svg size={size} className={className}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill={BLUE} stroke={BLUE} />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill={TINT} />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill={TINT} />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" />
          <circle cx="16.75" cy="16.75" r="1.3" fill={RED} stroke="none" />
        </Svg>
      );

    /* ⚔️ Data Journalism in Fencing */
    case 'fencing-dj':
      return (
        <Svg size={size} className={className}>
          <path d="M5 19L18.5 5.5M19 19L5.5 5.5" stroke={BLUE} />
          <path d="M6.5 14.5l3 3M17.5 14.5l-3 3" stroke={INK} strokeWidth="1.8" />
          <circle cx="12" cy="12" r="1.6" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📰 TechNexus Reporting */
    case 'technexus':
      return (
        <Svg size={size} className={className}>
          <rect x="4" y="4.5" width="16" height="15" rx="2.2" fill={TINT} />
          <rect x="7" y="7.5" width="10" height="3" rx="0.8" fill={BLUE} stroke="none" />
          <path d="M7 13.5h4.5M7 16.5h4.5M14 13.5h3M14 16.5h3" />
          <circle cx="17.2" cy="6.2" r="1.1" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📜 Tang Poetry Sentiment Map */
    case 'tang-poetry':
      return (
        <Svg size={size} className={className}>
          <path d="M7 4.5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" fill={TINT} />
          <path d="M5 7.5H3.5M5 15.5H3.5M20.5 7.5H19M20.5 15.5H19" stroke={BLUE} />
          <path d="M8.5 14.5l2.5-3 2 2 2.5-3.5" stroke={BLUE} />
          <circle cx="15.5" cy="9.2" r="1.4" fill={RED} stroke="none" />
        </Svg>
      );

    /* 📡 AI Creators on X */
    case 'ai-creators-on-x':
      return (
        <Svg size={size} className={className}>
          <circle cx="12" cy="10" r="2.2" fill={BLUE} stroke="none" />
          <path d="M8.5 13.5a5 5 0 0 1 0-7M15.5 6.5a5 5 0 0 1 0 7" stroke={BLUE} />
          <path d="M5.8 16.2a8.8 8.8 0 0 1 0-12.4M18.2 3.8a8.8 8.8 0 0 1 0 12.4" strokeOpacity="0.45" />
          <path d="M12 12.5v7.5M9 20h6" />
          <circle cx="12" cy="10" r="0.8" fill={RED} stroke="none" />
        </Svg>
      );

    /* 🧰 Karpathy Engineering Toolkit */
    case 'karpathy-toolkit':
      return (
        <Svg size={size} className={className}>
          <rect x="3.5" y="8.5" width="17" height="11" rx="2.2" fill={TINT} />
          <path d="M9 8.5V6.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
          <path d="M3.5 13h17" stroke={BLUE} />
          <rect x="10.2" y="11.5" width="3.6" height="3" rx="0.8" fill={RED} stroke="none" />
        </Svg>
      );

    default:
      return (
        <Svg size={size} className={className}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" fill={TINT} stroke={BLUE} />
          <circle cx="12" cy="12" r="2" fill={RED} stroke="none" />
        </Svg>
      );
  }
}

export function LinkIcon({ label, size = 14, className }: { label: string } & IconProps) {
  switch (label) {
    /* ✉️ Email */
    case 'Email':
      return (
        <Svg size={size} className={className}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill={TINT} />
          <path d="M4.5 7l7.5 5.5L19.5 7" stroke={BLUE} />
        </Svg>
      );
    /* 💻 GitHub */
    case 'GitHub':
      return (
        <Svg size={size} className={className}>
          <path d="M8.5 8.5L4.5 12l4 3.5M15.5 8.5l4 3.5-4 3.5M13.5 6.5l-3 11" stroke={BLUE} />
        </Svg>
      );
    /* 💼 LinkedIn */
    case 'LinkedIn':
      return (
        <Svg size={size} className={className}>
          <rect x="3.5" y="8" width="17" height="11.5" rx="2" fill={TINT} />
          <path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2" stroke={BLUE} />
        </Svg>
      );
    /* 🪪 ORCID */
    case 'ORCID':
      return (
        <Svg size={size} className={className}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill={TINT} />
          <circle cx="8.5" cy="11.5" r="2" stroke={BLUE} />
          <path d="M13 10h4.5M13 13.5h3.5" />
        </Svg>
      );
    /* 📄 Zenodo Preprint */
    case 'Zenodo Preprint':
      return (
        <Svg size={size} className={className}>
          <path d="M6.5 3.5h7.5l4 4v13h-11.5v-17Z" fill={TINT} />
          <path d="M14 3.5v4h4M9.5 12h5M9.5 15.5h3.5" stroke={BLUE} />
        </Svg>
      );
    /* ✍️ Dev Blog */
    case 'Dev Blog':
      return (
        <Svg size={size} className={className}>
          <path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5Z" fill={TINT} stroke={BLUE} />
        </Svg>
      );
    /* 📋 CV */
    case 'CV':
      return (
        <Svg size={size} className={className}>
          <rect x="5.5" y="4" width="13" height="16.5" rx="2" fill={TINT} />
          <path d="M9 9.5h6M9 13h6M9 16.5h4" stroke={BLUE} />
          <circle cx="15.5" cy="6.5" r="1.2" fill={RED} stroke="none" />
        </Svg>
      );
    default:
      return null;
  }
}

export function GroupIcon({ group, size = 15, className }: { group: 'systems' | 'journalism' } & IconProps) {
  if (group === 'systems') {
    /* ⚙️ AI systems & data engineering */
    return (
      <Svg size={size} className={className}>
        <circle cx="12" cy="12" r="3.2" fill={TINT} stroke={BLUE} />
        <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18" />
      </Svg>
    );
  }
  /* 📰 Data journalism & research */
  return (
    <Svg size={size} className={className}>
      <rect x="4" y="5" width="16" height="14" rx="2" fill={TINT} />
      <path d="M7.5 9h9M7.5 12.5h5M7.5 15.5h4" stroke={BLUE} />
      <circle cx="16" cy="14" r="1.4" fill={RED} stroke="none" />
    </Svg>
  );
}

export function SkillIcon({ id, size = 16, className }: { id: string } & IconProps) {
  switch (id) {
    /* 🤖 AI, NLP & Agentic */
    case 'ai-agents':
      return (
        <Svg size={size} className={className}>
          <rect x="4.5" y="7" width="15" height="11.5" rx="3" fill={TINT} stroke={BLUE} />
          <path d="M12 3.5V7" />
          <circle cx="9.2" cy="12.5" r="1.2" fill={INK} stroke="none" />
          <circle cx="14.8" cy="12.5" r="1.2" fill={INK} stroke="none" />
          <circle cx="12" cy="3.5" r="1.3" fill={RED} stroke="none" />
        </Svg>
      );
    /* ⚡ Full-Stack & Data */
    case 'fullstack-data':
      return (
        <Svg size={size} className={className}>
          <path d="M13 3.5L5.5 13h6l-1 7.5L18.5 11h-6l.5-7.5Z" fill={TINT} stroke={BLUE} />
        </Svg>
      );
    /* 📊 Data Journalism & CSS */
    case 'css-journalism':
      return (
        <Svg size={size} className={className}>
          <path d="M4.5 19.5h15" />
          <rect x="6" y="12" width="3" height="7.5" rx="0.8" fill={TINT} />
          <rect x="10.5" y="8" width="3" height="11.5" rx="0.8" fill={BLUE} stroke={BLUE} />
          <rect x="15" y="5" width="3" height="14.5" rx="0.8" fill={TINT} />
          <circle cx="16.5" cy="3.5" r="1.2" fill={RED} stroke="none" />
        </Svg>
      );
    /* 🗺️ Spatial, 3D & Design */
    case 'spatial-design':
      return (
        <Svg size={size} className={className}>
          <path d="M4 6.5l5.5-2 5 2 5.5-2v13l-5.5 2-5-2-5.5 2v-13Z" fill={TINT} stroke={BLUE} />
          <path d="M9.5 4.5v13M14.5 6.5v13" />
          <circle cx="14.5" cy="9.5" r="1.3" fill={RED} stroke="none" />
        </Svg>
      );
    default:
      return null;
  }
}
