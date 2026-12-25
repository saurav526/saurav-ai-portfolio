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
    stageGradient: 'from-[#0b1620] via-[#0c121a] to-[#080b10]',
    spotGlow: 'bg-cyan-400/15',
    pillTint: 'bg-cyan-500/12 text-cyan-200 border-cyan-400/35',
    accentText: 'text-cyan-300',
    borderHover: 'hover:border-cyan-400/40',
    glareColor: 'rgba(34, 211, 238, 0.22)',
    accentHex: '#22d3ee',
    ringAccent: 'border-cyan-400/40',
  },
  mlops: {
    key: 'mlops',
    stageGradient: 'from-[#091916] via-[#0b1117] to-[#07090e]',
    spotGlow: 'bg-emerald-400/15',
    pillTint: 'bg-emerald-500/12 text-emerald-200 border-emerald-400/35',
    accentText: 'text-emerald-300',
    borderHover: 'hover:border-emerald-400/40',
    glareColor: 'rgba(16, 185, 129, 0.22)',
    accentHex: '#10b981',
    ringAccent: 'border-emerald-400/40',
  },
  aiops: {
    key: 'aiops',
    stageGradient: 'from-[#19140a] via-[#0d1117] to-[#07090e]',
    spotGlow: 'bg-amber-400/14',
    pillTint: 'bg-amber-500/12 text-amber-200 border-amber-400/35',
    accentText: 'text-amber-300',
    borderHover: 'hover:border-amber-400/40',
    glareColor: 'rgba(251, 191, 36, 0.20)',
    accentHex: '#fbbf24',
    ringAccent: 'border-amber-400/40',
  },
  cyber: {
    key: 'cyber',
    stageGradient: 'from-[#180d14] via-[#0d1117] to-[#07090e]',
    spotGlow: 'bg-rose-400/14',
    pillTint: 'bg-rose-500/12 text-rose-200 border-rose-400/35',
    accentText: 'text-rose-300',
    borderHover: 'hover:border-rose-400/40',
    glareColor: 'rgba(251, 113, 133, 0.20)',
    accentHex: '#fb7185',
    ringAccent: 'border-rose-400/40',
  },
  rag: {
    key: 'rag',
    stageGradient: 'from-[#091a19] via-[#0b1218] to-[#07090e]',
    spotGlow: 'bg-teal-400/15',
    pillTint: 'bg-teal-500/12 text-teal-200 border-teal-400/35',
    accentText: 'text-teal-300',
    borderHover: 'hover:border-teal-400/40',
    glareColor: 'rgba(45, 212, 191, 0.22)',
    accentHex: '#2dd4bf',
    ringAccent: 'border-teal-400/40',
  },
  cobalt: {
    key: 'cobalt',
    stageGradient: 'from-[#0c1424] via-[#0b1119] to-[#07090e]',
    spotGlow: 'bg-sky-400/15',
    pillTint: 'bg-sky-500/12 text-sky-200 border-sky-400/35',
    accentText: 'text-sky-300',
    borderHover: 'hover:border-sky-400/40',
    glareColor: 'rgba(56, 189, 248, 0.22)',
    accentHex: '#38bdf8',
    ringAccent: 'border-sky-400/40',
  },
  commerce: {
    key: 'commerce',
    stageGradient: 'from-[#1a1109] via-[#0e1218] to-[#07090e]',
    spotGlow: 'bg-orange-400/15',
    pillTint: 'bg-orange-500/12 text-orange-200 border-orange-400/35',
    accentText: 'text-orange-300',
    borderHover: 'hover:border-orange-400/40',
    glareColor: 'rgba(251, 146, 60, 0.22)',
    accentHex: '#fb923c',
    ringAccent: 'border-orange-400/40',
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
  Programming: DOMAIN_THEMES.mcp,
  'AI and Machine Learning': DOMAIN_THEMES.mlops,
  'Generative AI and Agentic AI': DOMAIN_THEMES.rag,
  'Frameworks and Libraries': DOMAIN_THEMES.cobalt,
  'Backend Development': DOMAIN_THEMES.mlops,
  Databases: DOMAIN_THEMES.aiops,
  'Cloud and MLOps': DOMAIN_THEMES.cobalt,
  'Analytics and Development Tools': DOMAIN_THEMES.aiops,
};
