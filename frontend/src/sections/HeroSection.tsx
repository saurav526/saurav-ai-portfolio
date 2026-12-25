import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Sparkles,
} from 'lucide-react';
import { ProfileConfig } from '../types/portfolio';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { asset } from '../lib/asset';

interface HeroSectionProps {
  profile: ProfileConfig;
  onOpenAssistant: () => void;
}

const ROLES = [
  'Data Scientist',
  'AI Engineer',
  'Machine Learning Engineer',
  'Generative AI Developer',
  'Agentic AI Systems Builder',
];

const ORBIT_NODES = [
  {
    label: 'LangGraph',
    sub: 'Multi-Agent',
    detail: 'Stateful coordinator + specialist agent graphs',
    tint: 'text-emerald-300 border-emerald-400/35',
  },
  {
    label: 'RAG + FAISS',
    sub: 'Vector Search',
    detail: 'Semantic chunking + cosine-ranked grounding',
    tint: 'text-cyan-300 border-cyan-400/35',
  },
  {
    label: 'SHAP XAI',
    sub: 'Explainable ML',
    detail: 'Patient-level feature attribution & MLflow',
    tint: 'text-amber-300 border-amber-400/35',
  },
  {
    label: 'FastMCP',
    sub: 'MCP Tool Server',
    detail: 'JSON-RPC tools & live SQLite resources',
    tint: 'text-teal-300 border-teal-400/35',
  },
  {
    label: 'FastAPI',
    sub: 'MLOps Serving',
    detail: 'Secured REST routes + Prometheus /metrics',
    tint: 'text-sky-300 border-sky-400/35',
  },
  {
    label: 'Graph ML',
    sub: 'Autoencoders + RL',
    detail: 'Self-supervised anomaly scoring + defense policy',
    tint: 'text-rose-300 border-rose-400/35',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onOpenAssistant,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const nodeTimer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 2400);
    return () => clearInterval(nodeTimer);
  }, [prefersReduced]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentNode = ORBIT_NODES[activeNode];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] pt-24 pb-16 flex items-center overflow-hidden"
    >
      <Section3DBackdrop variant="neural" accent="emerald" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Core Identity & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            {/* Availability & Location Telemetry */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d131b]/90 border border-white/10 backdrop-blur-md text-xs">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    profile.availability_active
                      ? 'bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse'
                      : 'bg-amber-400'
                  }`}
                />
                <span className="font-medium text-slate-200">
                  {profile.availability_status}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-200 font-mono">
                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span>{profile.location}</span>
              </div>
            </motion.div>

            {/* Name & Animated Technical Role Reveal */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-3.5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
                  {profile.name}
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-emerald-400/80 to-transparent" />
                <div className="h-6 flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-200 border border-emerald-400/35"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <h1 className="font-display-hero font-bold text-white">
                Engineering Intelligence.{' '}
                <span className="hero-gradient-text block sm:inline">
                  Building Systems That Think.
                </span>
              </h1>
            </motion.div>

            {/* Supporting Text */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-sm sm:text-base text-slate-300 prose-measure"
            >
              {profile.subheadline}
            </motion.p>

            {/* Domain Telemetry & Identity Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300"
            >
              {[
                'AI Engineer',
                'Data Scientist',
                'Machine Learning Engineer',
                'Generative AI Developer',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-[#0d121a] border border-white/[0.09] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="shimmer-sweep inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 shadow-[0_0_28px_rgba(16,185,129,0.32)] transition transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={asset('/Saurav_Kumar_Resume.pdf')}
                download="Saurav_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-[#101620] hover:bg-[#161f2d] border border-white/15 text-white transition transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 transition transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Let&apos;s Connect</span>
              </button>
            </motion.div>

            {/* Social & Assistant Quick Bar */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-1 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl bg-[#0d121a] hover:bg-[#131a25] border border-white/[0.09] text-xs text-slate-300 hover:text-white transition"
              >
                <Github className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>github.com/saurav526</span>
              </a>

              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl bg-[#0d121a] hover:bg-[#131a25] border border-white/[0.09] text-xs text-slate-300 hover:text-white transition"
              >
                <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl bg-[#0d121a] hover:bg-[#131a25] border border-white/[0.09] text-xs text-slate-300 hover:text-white transition"
              >
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl bg-emerald-500/12 hover:bg-emerald-500/20 border border-emerald-400/35 text-xs text-emerald-200 transition"
              >
                <Bot className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Ask Saurav AI</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Studio-Matted 3D Neural Core + Framed Portrait Stage */}
          <div className="lg:col-span-5 min-w-0">
            <Tilt3DCard
              intensity={8.5}
              pedestal
              glowColor="rgba(34, 211, 238, 0.22)"
              className="rounded-3xl"
            >
              <div className="relative rounded-3xl studio-hairline bg-gradient-to-br from-[#0e151f] via-[#0a0f17] to-[#07090d] p-5 sm:p-6 shadow-[0_28px_70px_rgba(0,0,0,0.75)] overflow-hidden">
                {/* Directional Studio Overhead Spot Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-44 rounded-full bg-emerald-400/12 blur-3xl"
                />

                {/* 3D Rotating Holographic Rings Behind Portrait */}
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center perspective-stage"
                  aria-hidden="true"
                >
                  <motion.div
                    animate={
                      prefersReduced
                        ? { rotateZ: 0, rotateX: 60 }
                        : { rotateZ: 360, rotateX: [56, 65, 56] }
                    }
                    transition={{
                      rotateZ: { duration: 24, repeat: Infinity, ease: 'linear' },
                      rotateX: {
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className="w-72 h-72 rounded-full border border-cyan-400/20 border-dashed"
                  />
                  <motion.div
                    animate={
                      prefersReduced
                        ? { rotateZ: 0, rotateY: 50 }
                        : { rotateZ: -360, rotateY: [44, 58, 44] }
                    }
                    transition={{
                      rotateZ: { duration: 30, repeat: Infinity, ease: 'linear' },
                      rotateY: {
                        duration: 7,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className="absolute w-80 h-80 rounded-full border border-emerald-400/20"
                  />
                </div>

                {/* Top Telemetry Header */}
                <div className="relative z-10 flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 shrink-0" />
                    <span className="ml-1 text-[11px] font-mono text-slate-400 truncate">
                      NEURAL_CORE://SAURAV_KUMAR.AI
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/12 text-cyan-300 border border-cyan-400/30 tabular-numerals">
                    B.Tech AI &amp; DS • 2028
                  </span>
                </div>

                {/* Central Matted Portrait + Pedestal + 3D Orbiting Architecture Nodes */}
                <div className="relative z-10 flex flex-col items-center py-2 preserve-3d">
                  <div className="relative depth-z-md">
                    {/* Studio Pedestal Floor Shadow */}
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full bg-black/70 blur-md"
                    />
                    <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-2xl p-[3px] bg-gradient-to-tr from-emerald-400 via-cyan-300 to-amber-300 shadow-[0_18px_45px_rgba(16,185,129,0.25)]">
                      <div className="w-full h-full rounded-[13px] overflow-hidden bg-[#07090d] ring-1 ring-inset ring-white/15">
                        <img
                          src={asset('/saurav-profile.jpg')}
                          alt="Saurav Kumar — AI Engineer & Data Scientist"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute -bottom-3.5 inset-x-0 flex justify-center pointer-events-none preserve-3d">
                        <div className="depth-z-lg whitespace-nowrap px-3.5 py-1 rounded-full bg-[#090d14]/95 border border-cyan-400/45 text-[11px] font-mono text-cyan-200 shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                          <BrainCircuit className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Saurav Kumar • AI Architect</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive 3D Neural Architecture Nodes Grid */}
                  <div className="w-full mt-7 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ORBIT_NODES.map((node, idx) => {
                      const isCurrent = idx === activeNode;
                      return (
                        <button
                          key={node.label}
                          type="button"
                          onMouseEnter={() => setActiveNode(idx)}
                          onFocus={() => setActiveNode(idx)}
                          onClick={() => scrollToSection('#projects')}
                          className={`relative text-left p-2.5 rounded-xl border transition-colors duration-150 min-w-0 ${
                            isCurrent
                              ? 'bg-emerald-500/14 border-cyan-400/55 shadow-[0_0_18px_rgba(34,211,238,0.18)]'
                              : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-display font-bold text-white truncate">
                              {node.label}
                            </span>
                            <Network
                              className={`w-3 h-3 shrink-0 ${
                                isCurrent ? 'text-cyan-300' : 'text-slate-500'
                              }`}
                            />
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 truncate mt-0.5">
                            {node.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Live Pipeline Telemetry Bar */}
                  <div className="w-full mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[10.5px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-300 min-w-0">
                      <Cpu className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{currentNode.detail}</span>
                    </span>
                    <span className="text-cyan-300 shrink-0 whitespace-nowrap tabular-numerals">
                      SHAP • RAG • MCP
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};
