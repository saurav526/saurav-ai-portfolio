import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Award,
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { PortfolioStats, ProfileConfig } from '../types/portfolio';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { asset } from '../lib/asset';

interface AboutSectionProps {
  profile: ProfileConfig;
  stats: PortfolioStats;
}

const CORE_PILLARS = [
  {
    index: '01',
    title: 'Agentic AI & Multi-Agent Orchestration',
    desc: 'Coordinator and specialist agent workflows using LangGraph, RBAC, and confirmation gates.',
    tags: ['LangGraph', 'Coordinator/Specialist', 'Tool Calling'],
    icon: Workflow,
    featured: true,
    accent: 'text-orange-300 border-orange-400/30',
  },
  {
    index: '02',
    title: 'RAG Systems & Model Context Protocol (MCP)',
    desc: 'FAISS and TF-IDF retrieval paired with JSON-RPC FastMCP servers.',
    tags: ['FastMCP', 'JSON-RPC', 'FAISS + TF-IDF'],
    icon: Server,
    featured: true,
    accent: 'text-red-300 border-red-400/30',
  },
  {
    index: '03',
    title: 'Data Science & Artificial Intelligence',
    desc: 'Exploratory analysis, feature engineering, and statistical modeling.',
    icon: BrainCircuit,
    featured: false,
    accent: 'text-white border-white/[0.12]',
  },
  {
    index: '04',
    title: 'Machine Learning & Deep Learning',
    desc: 'Classification, Isolation Forest, and Graph Autoencoders.',
    icon: Cpu,
    featured: false,
    accent: 'text-orange-300 border-white/[0.12]',
  },
  {
    index: '05',
    title: 'Generative AI & LLM Applications',
    desc: 'Grounded LLM answers with prompt constraints and PII tokenization.',
    icon: Sparkles,
    featured: false,
    accent: 'text-red-300 border-white/[0.12]',
  },
  {
    index: '06',
    title: 'Backend Development & Deployment',
    desc: 'Secured FastAPI services, SQLAlchemy persistence, and Docker Compose.',
    icon: Code2,
    featured: false,
    accent: 'text-white border-white/[0.12]',
  },
  {
    index: '07',
    title: 'Model Evaluation & Explainability (SHAP)',
    desc: 'ROC-AUC selection, MLflow runs, agent evals, and SHAP.',
    icon: ShieldCheck,
    featured: false,
    accent: 'text-orange-300 border-white/[0.12]',
  },
  {
    index: '08',
    title: 'System Reliability & Observability',
    desc: 'SQL audit logs, Prometheus metrics, Pytest checks, and fallbacks.',
    icon: Activity,
    featured: false,
    accent: 'text-red-300 border-white/[0.12]',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  profile,
  stats,
}) => {
  const prefersReduced = useReducedMotion();

  const verifiedStats = [
    {
      label: 'Flagship AI & ML Systems',
      value: `${stats.flagship_projects}`,
      sub: 'End-to-End Repositories',
      icon: Layers,
      accent: 'text-orange-400',
    },
    {
      label: 'Technical Domains',
      value: `${stats.technical_domains}`,
      sub: 'ML, GenAI, Backend & MLOps',
      icon: BrainCircuit,
      accent: 'text-red-400',
    },
    {
      label: 'Programming Languages',
      value: `${stats.programming_languages}`,
      sub: 'Python, SQL, C++, HTML',
      icon: Code2,
      accent: 'text-white',
    },
    {
      label: 'Industry Virtual Internship',
      value: `${stats.internship_weeks} Wks`,
      sub: 'EduSkills • AICTE & Siemens',
      icon: Award,
      accent: 'text-orange-300',
    },
  ];

  const featuredPillars = CORE_PILLARS.filter((p) => p.featured);
  const corePillars = CORE_PILLARS.filter((p) => !p.featured);

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <Section3DBackdrop variant="orbital" accent="red" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/12 border border-orange-400/30 text-xs font-mono text-orange-200 mb-3">
            <span>01 // ABOUT ME &amp; ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 className="font-display-section font-bold text-white">
            Full-Lifecycle AI Engineering —{' '}
            <span className="section-gradient-text">
              From Raw Data to Explainable Decisions
            </span>
          </h2>
        </div>

        {/* Biography + Framed Portrait Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Framed Portrait Card */}
          <div className="lg:col-span-4 min-w-0">
            <Tilt3DCard intensity={8} pedestal glowColor="rgba(239, 68, 68, 0.2)" className="h-full rounded-2xl">
              <div className="h-full rounded-2xl studio-hairline bg-[#140c0b] p-5 flex flex-col justify-between shadow-[0_22px_50px_rgba(0,0,0,0.6)]">
                <div className="relative rounded-xl overflow-hidden border border-orange-400/30 aspect-[4/4.2] depth-z-md">
                  <img
                    src={asset('/saurav-profile.jpg')}
                    alt={profile.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0707] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#120a09]/92 border border-white/15 backdrop-blur-md">
                    <div className="text-sm font-display font-bold text-white truncate">
                      {profile.name}
                    </div>
                    <div className="text-[11px] font-mono text-orange-300 truncate tabular-numerals">
                      {profile.education_degree} • {profile.education_duration}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.1] flex items-center justify-between gap-2 text-xs text-stone-200">
                  <span className="inline-flex items-center gap-1.5 font-mono text-orange-200 min-w-0 truncate">
                    <GraduationCap className="w-4 h-4 text-red-400 shrink-0" />
                    <span className="truncate">MIT ADT University, Pune</span>
                  </span>
                  <span className="text-white font-mono shrink-0">
                    AI &amp; DS
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Biography + Factual Stats */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6 min-w-0">
            <Tilt3DCard intensity={5} className="rounded-2xl">
              <div className="rounded-2xl studio-hairline bg-[#140c0b] p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-orange-300">
                    Professional Biography
                  </span>
                  <span className="text-xs font-mono text-stone-300">
                    {profile.location}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-white prose-measure">
                  {profile.bio}
                </p>
                <p className="text-xs sm:text-sm text-stone-300 prose-measure">
                  My projects pair{' '}
                  <strong className="text-white font-medium">
                    modeling and SHAP explainability with MLflow tracking, FastAPI endpoints, database audit logs, Pytest suites,
                  </strong>{' '}
                  and offline fallbacks.
                </p>
              </div>
            </Tilt3DCard>

            {/* Verified Factual Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {verifiedStats.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <Tilt3DCard key={idx} intensity={8.5} className="rounded-2xl">
                    <div className="h-full rounded-2xl studio-hairline bg-[#140c0b] p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-3">
                        <Icon className={`w-4 h-4 ${st.accent}`} />
                        <span className="text-[10px] font-mono text-stone-400 tabular-numerals">
                          0{idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight tabular-numerals">
                          {st.value}
                        </div>
                        <div className="text-xs font-semibold text-white mt-1">
                          {st.label}
                        </div>
                        <div className="text-[11px] font-mono text-stone-300 mt-0.5">
                          {st.sub}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Studio Bento: 2 Featured Pillars + 6 Core Capabilities */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {featuredPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          clipPath: 'inset(8% 0% 0% 0% round 16px)',
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="md:col-span-6 min-w-0"
                >
                  <Tilt3DCard intensity={7} className="h-full rounded-2xl">
                    <div className="relative h-full rounded-2xl studio-hairline bg-gradient-to-br from-[#1d0f0b] via-[#130b0a] to-[#0b0707] p-6 flex flex-col justify-between overflow-hidden group">
                      {/* Oversized subtle watermark */}
                      <Icon
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 -bottom-4 w-32 h-32 -rotate-12 opacity-[0.06] text-orange-400"
                      />
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-mono text-orange-300 tabular-numerals">
                            CORE DISCIPLINE // {pillar.index}
                          </span>
                          <Icon className="w-4 h-4 text-red-400 shrink-0" />
                        </div>
                        <h3 className="text-lg font-display font-bold text-white mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed prose-measure">
                          {pillar.desc}
                        </p>
                      </div>
                      {pillar.tags && (
                        <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.1] flex flex-wrap gap-1.5">
                          {pillar.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-red-500/12 border border-red-400/30 text-orange-100"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {corePillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.36,
                    delay: i * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="min-w-0"
                >
                  <Tilt3DCard intensity={7.5} className="h-full rounded-2xl">
                    <div className="relative h-full rounded-2xl studio-hairline bg-[#130b0a] hover:border-orange-400/40 p-5 flex flex-col justify-between transition-colors overflow-hidden">
                      <Icon
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-3 -bottom-3 w-20 h-20 -rotate-12 opacity-[0.05] text-orange-400"
                      />
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-mono text-stone-400 tabular-numerals">
                            {pillar.index}
                          </span>
                          <Icon
                            className={`w-4 h-4 ${
                              pillar.accent.split(' ')[0]
                            } shrink-0`}
                          />
                        </div>
                        <h3 className="text-sm sm:text-base font-display font-bold text-white mb-1.5">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
