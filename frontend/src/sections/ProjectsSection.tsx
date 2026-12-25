import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { getProjectTheme } from '../lib/domainTheme';

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedArchSlug, setExpandedArchSlug] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => a.display_order - b.display_order);
  }, [projects]);

  const categories = useMemo(() => {
    return [
      'All',
      ...Array.from(
        new Set(sortedProjects.map((project) => project.category))
      ).sort((a, b) => a.localeCompare(b)),
    ];
  }, [sortedProjects]);

  const filteredProjects =
    selectedCategory === 'All'
      ? sortedProjects
      : sortedProjects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <Section3DBackdrop variant="cyber" accent="cyan" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-mono text-cyan-300 mb-3">
              <span>04 // FLAGSHIP ENGINEERING SYSTEMS</span>
            </div>

            <h2 className="font-display-section font-bold text-white">
              End-to-End{' '}
              <span className="hero-gradient-text">
                AI, ML, RAG &amp; Agentic Case Studies
              </span>
            </h2>

            <p className="text-sm text-slate-400 mt-2 prose-measure">
              Every project includes problem formulation, interactive system
              architecture diagrams, technical workflows, and GitHub source
              repositories.
            </p>
          </div>

          {/* Category Filters with Shared layoutId Pill */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#0c1118] border border-white/[0.08]">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 min-h-[38px] rounded-xl text-xs font-medium transition-colors duration-150 ${
                    active
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_16px_rgba(16,185,129,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Showcase */}
        <div className="space-y-10">
          {filteredProjects.map((project, index) => {
            const isArchOpen = expandedArchSlug === project.slug;
            const theme = getProjectTheme(project);

            return (
              <motion.div
                key={project.slug}
                initial={
                  prefersReduced
                    ? false
                    : {
                        opacity: 0.01,
                        y: 16,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt3DCard
                  intensity={5.5}
                  pedestal
                  glowColor={theme.glareColor}
                  className="rounded-3xl"
                >
                  <div
                    className={`relative rounded-3xl studio-hairline bg-gradient-to-br ${theme.stageGradient} p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden`}
                  >
                    {/* Directional Overhead Studio Glow + Watermark */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-24 right-8 w-72 h-52 rounded-full ${theme.spotGlow} blur-3xl`}
                    />
                    <Workflow
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -bottom-8 w-52 h-52 -rotate-12 opacity-[0.04] text-white"
                    />

                    <div className="relative z-10">
                      {/* Top Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border tabular-numerals ${theme.pillTint}`}
                          >
                            PROJECT{' '}
                            {String(project.display_order).padStart(2, '0')} //{' '}
                            {project.category}
                          </span>

                          <span
                            className={`text-xs font-mono ${theme.accentText} truncate`}
                          >
                            {project.subtitle}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-xs font-semibold text-emerald-200 transition"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                              <span>Live App</span>
                            </a>
                          )}

                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/15 text-xs font-medium text-slate-200 transition"
                            >
                              <Github
                                className={`w-4 h-4 ${theme.accentText} shrink-0`}
                              />
                              <span>GitHub Repository</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          )}

                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.28)] transition"
                          >
                            <span>Full Architecture &amp; Case Study</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          </Link>
                        </div>
                      </div>

                      {/* Title & Overview */}
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-3">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-5xl">
                        {project.overview}
                      </p>

                      {/* Disclaimer */}
                      {project.disclaimer && (
                        <div className="mb-6 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 flex items-start gap-3">
                          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                          <p className="text-xs text-amber-100/90 leading-relaxed">
                            {project.disclaimer}
                          </p>
                        </div>
                      )}

                      {/* Problem, Solution & Features */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-7">
                        <div className="lg:col-span-5 space-y-4 min-w-0">
                          <div className="rounded-2xl border border-white/[0.09] bg-[#070a0f]/75 p-4">
                            <div
                              className={`text-xs font-mono uppercase tracking-wider ${theme.accentText} mb-1.5 flex items-center gap-1.5`}
                            >
                              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                              Problem Statement
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {project.problem_statement}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-white/[0.09] bg-[#070a0f]/75 p-4">
                            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1.5 flex items-center gap-1.5">
                              <Workflow className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              Proposed Solution
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {project.proposed_solution}
                            </p>
                          </div>
                        </div>

                        <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#070a0f]/75 p-5 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-3 flex items-center gap-1.5">
                              <Cpu className="w-3.5 h-3.5 shrink-0" />
                              Key Engineering Features &amp; Capabilities
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {project.key_features.map((feature, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Technology Stack */}
                          <div className="mt-5 pt-4 border-t border-white/[0.08]">
                            <div className="text-[11px] font-mono text-slate-400 mb-2">
                              TECHNOLOGY STACK:
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {project.tech_stack.map((tech) => (
                                <span
                                  key={tech}
                                  className={`px-2.5 py-1 rounded-lg border text-xs font-mono ${theme.pillTint}`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Architecture Diagram Toggle */}
                      <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          aria-expanded={isArchOpen}
                          onClick={() =>
                            setExpandedArchSlug(
                              isArchOpen ? null : project.slug
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-xs font-mono text-cyan-300 transition"
                        >
                          <Layers className="w-4 h-4 text-emerald-400 shrink-0" />

                          <span>
                            {isArchOpen
                              ? 'Hide Interactive Architecture Diagram'
                              : 'Inspect Interactive System Architecture Diagram'}
                          </span>
                        </button>

                        <Link
                          to={`/projects/${project.slug}`}
                          className={`text-xs font-mono ${theme.accentText} hover:text-white inline-flex items-center gap-1 transition min-w-0`}
                        >
                          <span className="truncate">
                            Open Dedicated Case Study (/projects/{project.slug})
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      </div>

                      <AnimatePresence>
                        {isArchOpen && (
                          <motion.div
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, y: -8 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReduced ? undefined : { opacity: 0, y: -6 }
                            }
                            transition={{
                              duration: 0.24,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="mt-5"
                          >
                            <ArchitectureDiagram
                              nodes={project.architecture_nodes}
                              edges={project.architecture_edges}
                              accentColor={theme.accentHex}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 rounded-2xl border border-white/10 bg-[#0c1118]">
            <Layers className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-sm text-slate-300">
              No projects found in this category.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-3 text-xs font-mono text-cyan-300 hover:text-emerald-300 transition"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
