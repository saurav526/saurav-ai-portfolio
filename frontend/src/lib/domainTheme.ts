import { Project } from '../types/portfolio';

export interface DomainTheme {
  key: string;
  stageGradient: string;
  spotGlow: string;
  pillTint: string;
  accentText: string;
  borderHover: string;
  glareColor: string;
  accentHex: string;
  ringAccent: string;
}

export const DOMAIN_THEMES: Record<string, DomainTheme> = {
  mcp: {
    key: 'mcp',
    stageGradient: 'from-[#1f0a0c] via-[#130b0a] to-[#0b0707]',
    spotGlow: 'bg-red-500/16',
    pillTint: 'bg-red-500/14 text-red-200 border-red-400/40',
    accentText: 'text-red-300',
    borderHover: 'hover:border-red-400/45',
    glareColor: 'rgba(239, 68, 68, 0.24)',
    accentHex: '#ef4444',
    ringAccent: 'border-red-400/45',
  },
  mlops: {
    key: 'mlops',
    stageGradient: 'from-[#1b1210] via-[#130b0a] to-[#0b0707]',
    spotGlow: 'bg-white/[0.10]',
    pillTint: 'bg-white/10 text-white border-white/25',
    accentText: 'text-orange-200',
    borderHover: 'hover:border-white/40',
    glareColor: 'rgba(255, 255, 255, 0.16)',
    accentHex: '#fff7ed',
    ringAccent: 'border-white/35',
  },
  aiops: {
    key: 'aiops',
    stageGradient: 'from-[#1f1207] via-[#130c0a] to-[#0b0707]',
    spotGlow: 'bg-orange-400/16',
    pillTint: 'bg-orange-500/14 text-orange-200 border-orange-400/40',
    accentText: 'text-orange-300',
    borderHover: 'hover:border-orange-400/45',
    glareColor: 'rgba(251, 146, 60, 0.22)',
    accentHex: '#fb923c',
    ringAccent: 'border-orange-400/45',
  },
  cyber: {
    key: 'cyber',
    stageGradient: 'from-[#22090e] via-[#140b0b] to-[#0b0707]',
    spotGlow: 'bg-red-600/16',
    pillTint: 'bg-red-500/15 text-red-100 border-red-400/40',
    accentText: 'text-red-300',
    borderHover: 'hover:border-red-400/45',
    glareColor: 'rgba(220, 38, 38, 0.24)',
    accentHex: '#f87171',
    ringAccent: 'border-red-400/40',
  },
  rag: {
    key: 'rag',
    stageGradient: 'from-[#1c0f0a] via-[#130b0a] to-[#0b0707]',
    spotGlow: 'bg-orange-500/14',
    pillTint: 'bg-orange-500/12 text-orange-100 border-orange-300/35',
    accentText: 'text-orange-200',
    borderHover: 'hover:border-orange-300/45',
    glareColor: 'rgba(249, 115, 22, 0.22)',
    accentHex: '#fdba74',
    ringAccent: 'border-orange-300/40',
  },
  cobalt: {
    key: 'cobalt',
    stageGradient: 'from-[#18100f] via-[#120b0a] to-[#0b0707]',
    spotGlow: 'bg-red-400/14',
    pillTint: 'bg-white/10 text-orange-100 border-red-300/35',
    accentText: 'text-red-200',
    borderHover: 'hover:border-red-300/45',
    glareColor: 'rgba(248, 113, 113, 0.20)',
    accentHex: '#fca5a5',
    ringAccent: 'border-red-300/40',
  },
  commerce: {
    key: 'commerce',
    stageGradient: 'from-[#221107] via-[#140c0a] to-[#0b0707]',
    spotGlow: 'bg-orange-500/18',
    pillTint: 'bg-orange-500/16 text-orange-200 border-orange-400/45',
    accentText: 'text-orange-300',
    borderHover: 'hover:border-orange-400/50',
    glareColor: 'rgba(249, 115, 22, 0.26)',
    accentHex: '#f97316',
    ringAccent: 'border-orange-400/45',
  },
};

export function getProjectTheme(project: Project): DomainTheme {
  const cat = project.category.toLowerCase();
  const slug = project.slug.toLowerCase();

  if (slug.includes('shopmind')) {
    return DOMAIN_THEMES.commerce;
  }
  if (slug.includes('expense') || (cat.includes('tool') && !slug.includes('banking'))) {
    return DOMAIN_THEMES.cobalt;
  }
  if (cat.includes('mcp') || slug.includes('banking')) {
    return DOMAIN_THEMES.mcp;
  }
  if (cat.includes('mlops') || slug.includes('clinical')) {
    return DOMAIN_THEMES.mlops;
  }
  if (cat.includes('aiops') || slug.includes('opspilot')) {
    return DOMAIN_THEMES.aiops;
  }
  if (cat.includes('cyber') || cat.includes('graph') || slug.includes('cyber')) {
    return DOMAIN_THEMES.cyber;
  }
  if (cat.includes('rag') || slug.includes('medical')) {
    return DOMAIN_THEMES.rag;
  }
  return DOMAIN_THEMES.mlops;
}

export const SKILL_DOMAIN_THEMES: Record<string, DomainTheme> = {
  Programming: DOMAIN_THEMES.commerce,
  'AI and Machine Learning': DOMAIN_THEMES.mcp,
  'Generative AI and Agentic AI': DOMAIN_THEMES.rag,
  'Frameworks and Libraries': DOMAIN_THEMES.mlops,
  'Backend Development': DOMAIN_THEMES.cyber,
  Databases: DOMAIN_THEMES.aiops,
  'Cloud and MLOps': DOMAIN_THEMES.cobalt,
  'Analytics and Development Tools': DOMAIN_THEMES.aiops,
};
