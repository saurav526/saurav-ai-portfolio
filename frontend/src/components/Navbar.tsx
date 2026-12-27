import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Box,
  Download,
  Menu,
  Moon,
  Sliders,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { ProfileConfig } from '../types/portfolio';
import { asset } from '../lib/asset';

interface NavbarProps {
  profile: ProfileConfig;
  activeSection?: string;
  sceneMode: 'auto' | 'sphere' | 'lattice' | 'helix' | 'torus';
  onChangeSceneMode: (
    mode: 'auto' | 'sphere' | 'lattice' | 'helix' | 'torus'
  ) => void;
  onOpenAssistant: () => void;
  lightMode: boolean;
  onToggleLightMode: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'terminal', label: 'Terminal', href: '#terminal' },
  { id: 'education', label: 'Credentials', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeSection = 'hero',
  sceneMode,
  onChangeSceneMode,
  onOpenAssistant,
  lightMode,
  onToggleLightMode,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cycleSceneMode = () => {
    const order: ('auto' | 'sphere' | 'lattice' | 'helix' | 'torus')[] = [
      'auto',
      'sphere',
      'lattice',
      'helix',
      'torus',
    ];
    const next = order[(order.indexOf(sceneMode) + 1) % order.length];
    onChangeSceneMode(next);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.1] bg-[#0b0707]/88 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 rounded-xl"
        >
          <div className="relative w-9 h-9 shrink-0 rounded-xl overflow-hidden border border-orange-400/50 shadow-[0_0_16px_rgba(249,115,22,0.28)] group-hover:scale-105 transition-transform duration-200">
            <img
              src={asset('/saurav-profile.jpg')}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full border border-[#0b0707] ${
                profile.availability_active ? 'bg-orange-400' : 'bg-red-500'
              }`}
            />
          </div>
          <div className="shrink-0">
            <div className="text-sm font-display font-bold tracking-tight text-white flex items-center gap-1.5 whitespace-nowrap">
              <span>{profile.name}</span>
              <span className="shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-200 border border-orange-400/35">
                AI.ENG
              </span>
            </div>
            <div className="text-[11px] text-stone-300 hidden 2xl:block whitespace-nowrap">
              Data Science • ML • GenAI &amp; Agentic Systems
            </div>
          </div>
        </Link>

        {/* Desktop Links with Spatial layoutId Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-0.5 p-1 rounded-xl bg-white/[0.04] border border-white/[0.09] shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'text-white'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/45"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          {/* 3D Background Geometry Switcher */}
          <button
            type="button"
            onClick={cycleSceneMode}
            title="Switch 3D Background Geometry"
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-mono bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-orange-200 whitespace-nowrap transition-colors duration-150"
          >
            <Box className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span className="uppercase tabular-numerals">3D: {sceneMode}</span>
          </button>

          {/* Studio Contrast Mode Toggle */}
          <button
            type="button"
            onClick={onToggleLightMode}
            title={
              lightMode
                ? 'Switch to Volcanic Obsidian'
                : 'Switch to Elevated Garnet Contrast'
            }
            aria-label="Toggle Studio Surface Contrast"
            className="hidden lg:inline-flex p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-stone-200 hover:text-white transition-colors duration-150"
          >
            {lightMode ? (
              <Moon className="w-3.5 h-3.5 text-orange-300" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-red-400" />
            )}
          </button>

          {/* Saurav AI Assistant Trigger */}
          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-red-500/15 hover:bg-red-500/25 border border-red-400/40 text-white whitespace-nowrap transition-colors duration-150"
          >
            <Bot className="w-3.5 h-3.5 text-orange-300 shrink-0" />
            <span>Saurav AI</span>
          </button>

          {/* Open Control Dashboard */}
          <Link
            to="/admin"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white whitespace-nowrap transition-colors duration-150"
          >
            <Sliders className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span>Dashboard</span>
          </Link>

          {/* Resume Download */}
          <a
            href={asset('/Saurav_Kumar_Resume.pdf')}
            download="Saurav_Kumar_Resume.pdf"
            className="shimmer-sweep inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-600 via-red-600 to-red-500 hover:brightness-110 text-white shadow-[0_0_20px_rgba(239,68,68,0.32)] whitespace-nowrap transition"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>Résumé</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 xl:hidden shrink-0">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="md:hidden inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-xs font-medium bg-red-500/15 border border-red-400/40 text-white"
          >
            <Bot className="w-3.5 h-3.5 text-orange-300" />
            <span>AI</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden border-b border-white/10 bg-[#120a09]/98 backdrop-blur-2xl px-4 pt-3 pb-5 space-y-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  location.pathname === '/' && activeSection === item.id;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`text-left px-3.5 min-h-[44px] rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/45 text-white'
                        : 'text-stone-200 hover:bg-white/[0.06] border border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={cycleSceneMode}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-xs font-mono bg-white/[0.05] border border-white/15 text-orange-200"
              >
                <Box className="w-3.5 h-3.5 text-red-400" />
                <span>3D Mode: {sceneMode}</span>
              </button>
              <button
                type="button"
                onClick={onToggleLightMode}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-xs font-mono bg-white/[0.05] border border-white/15 text-white"
              >
                {lightMode ? (
                  <Moon className="w-3.5 h-3.5 text-orange-300" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-red-400" />
                )}
                <span>{lightMode ? 'Obsidian' : 'Garnet'}</span>
              </button>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 text-white"
              >
                <Terminal className="w-3.5 h-3.5 text-orange-400" />
                <span>Control Dashboard</span>
              </Link>
              <a
                href={asset('/Saurav_Kumar_Resume.pdf')}
                download="Saurav_Kumar_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-600 via-red-600 to-red-500 text-white"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Résumé</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
