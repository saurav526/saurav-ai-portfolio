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
  'AI Engineer',
  'Data Scientist',
];

const ORBIT_NODES = [
  {
    label: 'LangGraph',
    sub: 'Multi-Agent',
    detail: 'Stateful coordinator + specialist agent graphs',
    tint: 'text-orange-300 border-orange-400/35',
  },
  {
    label: 'RAG + FAISS',
    sub: 'Vector Search',
    detail: 'Semantic chunking + cosine-ranked grounding',
    tint: 'text-white border-white/30',
  },
  {
    label: 'SHAP XAI',
    sub: 'Explainable ML',
    detail: 'Patient-level feature attribution & MLflow',
    tint: 'text-red-300 border-red-400/35',
  },
  {
    label: 'FastMCP',
    sub: 'MCP Tool Server',
    detail: 'JSON-RPC tools & live SQLite resources',
    tint: 'text-orange-200 border-orange-300/35',
  },
  {
    label: 'FastAPI',
    sub: 'MLOps Serving',
    detail: 'Secured REST routes + Prometheus /metrics',
    tint: 'text-red-200 border-red-400/35',
  },
  {
    label: 'Graph ML',
    sub: 'Autoencoders + RL',
    detail: 'Self-supervised anomaly scoring + defense policy',
    tint: 'text-white border-white/35',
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
      <Section3DBackdrop variant="neural" accent="orange" />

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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#160e0d]/90 border border-white/15 backdrop-blur-md text-xs">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    profile.availability_active
                      ? 'bg-orange-500 shadow-[0_0_10px_#f97316] animate-pulse'
                      : 'bg-red-500'
                  }`}
                />
                <span className="font-medium text-white">
                  {profile.availability_status}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/12 border border-red-400/30 text-xs text-orange-100 font-mono">
                <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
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
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-white">
                  {profile.name}
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-orange-500 via-red-500 to-transparent" />
                <div className="h-6 flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-orange-500/15 text-orange-200 border border-orange-400/40"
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
              className="text-sm sm:text-base text-stone-200 prose-measure"
            >
              {profile.subheadline}
            </motion.p>

            {/* Domain Telemetry & Identity Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center gap-2 text-xs font-mono text-white"
            >
              {[
                'AI Engineer',
                'Data Scientist',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-[#160e0d] border border-orange-400/30 text-orange-100"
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
                className="shimmer-sweep inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-orange-600 via-red-600 to-red-500 hover:brightness-110 text-white shadow-[0_0_28px_rgba(239,68,68,0.38)] transition transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={asset('/Saurav_Kumar_Resume.pdf')}
                download="Saurav_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-orange-50 border border-white text-[#140a08] shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-red-600 shrink-0" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl text-xs sm:text-sm font-semibold bg-red-500/12 hover:bg-red-500/22 border border-red-400/40 text-white transition transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Let&apos;s Connect</span>
              </button>
            </motion.div>

            {/* Social & Assistant Quick Bar */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-1 pr-14 sm:pr-0 flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 min-h-[44px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/[0.12] text-xs text-stone-200 hover:text-white transition"
              >
                <Github className="w-4 h-4 text-orange-400 shrink-0" />
                <span>github.com/saurav526</span>
              </a>

              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 min-h-[44px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/[0.12] text-xs text-stone-200 hover:text-white transition"
              >
                <Linkedin className="w-4 h-4 text-red-400 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 min-h-[44px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/[0.12] text-xs text-stone-200 hover:text-white transition"
              >
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 min-h-[44px] rounded-xl bg-orange-500/14 hover:bg-orange-500/24 border border-orange-400/40 text-xs text-white transition"
              >
                <Bot className="w-4 h-4 text-orange-300 shrink-0" />
                <span>Ask Saurav AI</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Studio-Matted 3D Neural Core + Framed Portrait Stage */}
          <div className="lg:col-span-5 min-w-0">
            <Tilt3DCard
              intensity={8.5}
              pedestal
              glowColor="rgba(249, 115, 22, 0.24)"
              className="rounded-3xl"
            >
              <div className="relative rounded-3xl studio-hairline bg-gradient-to-br from-[#1f100c] via-[#130b0a] to-[#0b0707] p-5 sm:p-6 shadow-[0_28px_70px_rgba(0,0,0,0.75)] overflow-hidden">
                {/* Directional Studio Overhead Spot Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-44 rounded-full bg-orange-500/16 blur-3xl"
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
                    className="w-72 h-72 rounded-full border border-orange-400/25 border-dashed"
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
                    className="absolute w-80 h-80 rounded-full border border-red-500/25"
                  />
                </div>

                {/* Top Telemetry Header */}
                <div className="relative z-10 flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.1]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-400 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/90 shrink-0" />
                    <span className="ml-1 text-[11px] font-mono text-stone-300 truncate">
                      NEURAL_CORE://SAURAV_KUMAR.AI
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-white border border-white/25 tabular-numerals">
                    B.Tech AI &amp; DS • 2028
                  </span>
                </div>

                {/* Central Matted Portrait + Pedestal + 3D Orbiting Architecture Nodes */}
                <div className="relative z-10 flex flex-col items-center py-2 preserve-3d">
                  <div className="relative depth-z-md">
                    {/* Studio Pedestal Floor Shadow */}
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full bg-black/75 blur-md"
                    />
                    <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-2xl p-[3px] bg-gradient-to-tr from-white via-orange-500 to-red-600 shadow-[0_18px_45px_rgba(249,115,22,0.3)]">
                      <div className="w-full h-full rounded-[13px] overflow-hidden bg-[#0b0707] ring-1 ring-inset ring-white/20">
                        <img
                          src={asset('/saurav-profile.jpg')}
                          alt="Saurav Kumar — AI Engineer & Data Scientist"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute -bottom-3.5 inset-x-0 flex justify-center pointer-events-none preserve-3d">
                        <div className="depth-z-lg whitespace-nowrap px-3.5 py-1 rounded-full bg-[#120a09]/95 border border-orange-400/50 text-[11px] font-mono text-white shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                          <BrainCircuit className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          <span>Saurav Kumar • AI Engineer</span>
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
                              ? 'bg-gradient-to-br from-orange-500/18 to-red-500/15 border-orange-400/60 shadow-[0_0_18px_rgba(249,115,22,0.22)]'
                              : 'bg-white/[0.03] border-white/[0.1] hover:bg-white/[0.07]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-display font-bold text-white truncate">
                              {node.label}
                            </span>
                            <Network
                              className={`w-3 h-3 shrink-0 ${
                                isCurrent ? 'text-orange-300' : 'text-stone-400'
                              }`}
                            />
                          </div>
                          <div className="text-[10px] font-mono text-stone-300 truncate mt-0.5">
                            {node.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Live Pipeline Telemetry Bar */}
                  <div className="w-full mt-4 pt-3 border-t border-white/[0.1] flex items-center justify-between gap-2 text-[10.5px] font-mono text-stone-300">
                    <span className="flex items-center gap-1.5 text-orange-200 min-w-0">
                      <Cpu className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span className="truncate">{currentNode.detail}</span>
                    </span>
                    <span className="text-white shrink-0 whitespace-nowrap tabular-numerals">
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
