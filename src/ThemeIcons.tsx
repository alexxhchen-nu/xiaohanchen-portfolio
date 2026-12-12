// Theme icons, now drawn with Kubai Icons (svg-line, currentColor). See ./KubaiIcons.tsx.
import { KubaiIcon, type KubaiName } from './KubaiIcons';

type IconProps = {
  size?: number;
  className?: string;
};

const WORK_ICONS: Record<string, KubaiName> = {
  speakeasy: 'mic', // voice interviewer
  'legal-archive': 'chart-network', // archive network graph
  untangle: 'landmark', // archaeology
  'comap-pipeline': 'clapperboard', // short-video pipeline
  psychtool: 'clipboard-list', // clinical workspace
  'trauma-audit': 'search', // leakage audit
  agoraiq: 'landmark', // civic / social science
  'archive-seance': 'ghost', // Archive Séance
  maestriq: 'folder-check', // file orchestrator
  pear: 'server', // local model gateway
  'inkstone-workspace': 'notebook', // Obsidian notes
  'readme-orchestrator': 'file-text',
  'studio-suite': 'blocks',
  'fencing-dj': 'trophy', // fencing results
  technexus: 'newspaper', // reporting
  'tang-poetry': 'scroll', // classical poetry
  'ai-creators-on-x': 'waypoints', // creator network
  'karpathy-toolkit': 'blocks',
  danmakucurve: 'message-circle', // live chat / danmaku
  'eagle-embed': 'image', // image search
  'auto-frontier': 'telescope', // research frontier
  'agent-skills-toolkits': 'blocks', // toolkits
};

export function WorkIcon({ id, size = 20, className }: { id: string } & IconProps) {
  return <KubaiIcon name={WORK_ICONS[id] ?? 'sparkles'} size={size} className={className} />;
}

const LINK_ICONS: Record<string, KubaiName> = {
  Email: 'mail',
  GitHub: 'code', // Kubai has no GitHub brand mark
  LinkedIn: 'briefcase', // Kubai has no LinkedIn brand mark
  X: 'message-circle', // Kubai has no X brand mark
  ORCID: 'id-badge', // Kubai has no ORCID brand mark
  'Zenodo Preprint': 'archive',
  'Dev Blog': 'rss',
  CV: 'file-text',
};

export function LinkIcon({ label, size = 14, className }: { label: string } & IconProps) {
  const name = LINK_ICONS[label];
  if (!name) return null;
  return <KubaiIcon name={name} size={size} className={className} />;
}

export function GroupIcon({ group, size = 15, className }: { group: 'systems' | 'journalism' } & IconProps) {
  return <KubaiIcon name={group === 'systems' ? 'cpu' : 'newspaper'} size={size} className={className} />;
}

const SKILL_ICONS: Record<string, KubaiName> = {
  'ai-agents': 'bot',
  'fullstack-data': 'database',
  'css-journalism': 'chart-column-increasing',
  'spatial-design': 'map',
};

export function SkillIcon({ id, size = 16, className }: { id: string } & IconProps) {
  const name = SKILL_ICONS[id];
  if (!name) return null;
  return <KubaiIcon name={name} size={size} className={className} />;
}
