import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react';
import { Skill } from '../types/portfolio';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { DOMAIN_THEMES, SKILL_DOMAIN_THEMES } from '../lib/domainTheme';

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORIES = [
  {
    number: '01',
    name: 'Programming',
    description:
      'Core programming languages, problem solving, and software development.',
    icon: Code2,
  },
  {
    number: '02',
    name: 'AI and Machine Learning',
    description:
      'Machine learning, deep learning, NLP, computer vision, and model development.',
    icon: BrainCircuit,
  },
  {
    number: '03',
    name: 'Generative AI and Agentic AI',
    description:
      'LLMs, RAG, AI agents, multi-agent systems, LLM evaluation, and AI security.',
    icon: Sparkles,
  },
  {
    number: '04',
    name: 'Frameworks and Libraries',
    description:
      'Libraries and frameworks for AI engineering, data science, and application development.',
    icon: Layers,
  },
  {
    number: '05',
    name: 'Backend Development',
    description:
      'API development, backend architecture, authentication, and system integration.',
    icon: Server,
  },
  {
    number: '06',
    name: 'Databases',
    description:
      'Relational databases, NoSQL databases, data modelling, and database management.',
    icon: Database,
  },
  {
    number: '07',
    name: 'Cloud and MLOps',
    description:
      'Cloud infrastructure, model deployment, CI/CD, monitoring, and LLMOps.',
    icon: Cloud,
  },
  {
    number: '08',
    name: 'Analytics and Development Tools',
    description:
      'Data visualization, business intelligence, version control, and development tools.',
    icon: BarChart3,
  },
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [activeCategory, setActiveCategory] = useState<string>(
    CATEGORIES[2].name
  );
  const prefersReduced = useReducedMotion();

  const groupedSkills = useMemo(() => {
    const map: Record<string, Skill[]> = {};
    for (const sk of skills) {
      if (!map[sk.category]) map[sk.category] = [];
      map[sk.category].push(sk);
    }
    return map;
  }, [skills]);

  const selectedDomain =
    CATEGORIES.find((c) => c.name === activeCategory) || CATEGORIES[0];
  const SelectedIcon = selectedDomain.icon;
  const domainTheme =
    SKILL_DOMAIN_THEMES[selectedDomain.name] || DOMAIN_THEMES.mlops;
  const domainSkills = groupedSkills[selectedDomain.name] || [];

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <Section3DBackdrop variant="matrix" accent="emerald" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-mono text-emerald-300 mb-4">
              <span>02 // TECHNICAL ARSENAL</span>
            </div>

            <h2 className="font-display-section font-bold text-white">
              Technical{' '}
              <span className="section-gradient-text">Expertise Matrix</span>
            </h2>

            <p className="text-sm text-slate-400 mt-3 prose-measure">
              Select any engineering domain to inspect all{' '}
              <span className="font-mono text-cyan-300 tabular-numerals">
                {skills.length}
              </span>{' '}
              applied technologies, frameworks, and infrastructure tools.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0d121a] border border-white/[0.09] text-xs font-mono text-slate-300 shrink-0 tabular-numerals">
            <span>08 DOMAINS</span>
            <span className="text-slate-600">//</span>
            <span className="text-emerald-300">
              {skills.length} TECHNOLOGIES
            </span>
          </div>
        </div>

        {/* Asymmetric 12-Column Interactive Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (5 cols): Domain Selector List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 min-w-0">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const count = (groupedSkills[category.name] || []).length;
              const isSelected = category.name === selectedDomain.name;
              const theme =
                SKILL_DOMAIN_THEMES[category.name] || DOMAIN_THEMES.mlops;

              return (
                <button
                  key={category.number}
                  type="button"
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={isSelected}
                  className={`relative text-left rounded-2xl p-3.5 sm:p-4 border transition-colors duration-150 min-w-0 ${
                    isSelected
                      ? 'border-cyan-400/45 bg-[#101822]'
                      : 'border-white/[0.08] bg-[#0b1017]/90 hover:bg-[#0f151f] hover:border-white/15'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="skills-active-domain"
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 26,
                      }}
                      className="absolute inset-0 rounded-2xl border border-cyan-400/45 bg-gradient-to-r from-emerald-500/[0.08] to-cyan-500/[0.06] pointer-events-none"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? theme.pillTint
                            : 'bg-white/[0.04] border-white/10 text-slate-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-slate-400 tabular-numerals">
                            {category.number}
                          </span>
                          <h3 className="text-xs sm:text-sm font-display font-bold text-white truncate">
                            {category.name}
                          </h3>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-[11px] font-mono px-2 py-0.5 rounded-md border tabular-numerals ${
                        isSelected
                          ? theme.pillTint
                          : 'bg-white/[0.04] border-white/10 text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Studio-Matted 3D Active Domain Stage */}
          <div className="lg:col-span-7 min-w-0">
            <Tilt3DCard
              intensity={6.5}
              pedestal
              glowColor={domainTheme.glareColor}
              className="rounded-3xl"
            >
              <div
                className={`relative rounded-3xl studio-hairline bg-gradient-to-br ${domainTheme.stageGradient} p-6 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.7)] overflow-hidden`}
              >
                {/* Spot Glow & Watermark */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-12 w-60 h-60 rounded-full ${domainTheme.spotGlow} blur-3xl`}
                />
                <SelectedIcon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-6 w-44 h-44 -rotate-12 opacity-[0.06] text-white"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDomain.name}
                    initial={
                      prefersReduced
                        ? false
                        : {
                            opacity: 0,
                            clipPath: 'inset(4% 0% 0% 0% round 12px)',
                          }
                    }
                    animate={{
                      opacity: 1,
                      clipPath: 'inset(0% 0% 0% 0% round 12px)',
                    }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 space-y-6"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/[0.09]">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border tabular-numerals ${domainTheme.pillTint}`}
                          >
                            DOMAIN // {selectedDomain.number}
                          </span>
                          <span className="text-xs font-mono text-slate-400 tabular-numerals">
                            {domainSkills.length} Verified Skills
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                          {selectedDomain.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 prose-measure">
                          {selectedDomain.description}
                        </p>
                      </div>
                    </div>

                    {/* Active Domain Skills Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {domainSkills.map((sk) => (
                        <div
                          key={sk.id}
                          className="rounded-xl border border-white/[0.08] bg-[#070a0f]/75 p-3.5 hover:border-white/20 transition-colors min-w-0 flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-sm font-display font-bold text-white truncate">
                              {sk.name}
                            </span>
                            <span
                              className={`text-[10px] font-mono shrink-0 ${domainTheme.accentText}`}
                            >
                              #{String(sk.display_order).padStart(2, '0')}
                            </span>
                          </div>
                          {sk.description && (
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {sk.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};
