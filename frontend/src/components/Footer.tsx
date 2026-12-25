import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sliders,
} from 'lucide-react';
import { ProfileConfig } from '../types/portfolio';
import { asset } from '../lib/asset';

interface FooterProps {
  profile: ProfileConfig;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#06080c]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/[0.08]">
          {/* Column 1 */}
          <div className="md:col-span-2 space-y-3 min-w-0">
            <div className="flex items-center gap-3">
              <img
                src={asset('/saurav-profile.jpg')}
                alt={profile.name}
                className="w-10 h-10 rounded-xl object-cover border border-emerald-400/35 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-base font-display font-bold text-white truncate">
                  {profile.name}
                </h3>
                <p className="text-xs text-cyan-300 font-mono truncate">
                  {profile.professional_identity}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed prose-measure">
              {profile.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition min-w-0"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition tabular-numerals"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                {profile.phone}
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Flagship Systems
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <Link
                  to="/projects/banking-agentic-system"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  Banking Agentic System (MCP)
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/shopmind-ai-rag-intelligent-shopping-assistant"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  ShopMind AI — Shopping RAG Copilot
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/clinical-risk-patient-outcome-intelligence-system"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  Clinical Risk &amp; Patient Outcome AI
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/opspilot-ai-incident-intelligence-copilot"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  OpsPilot AI — Incident Copilot
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/autonomous-cyber-defense-system"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  Autonomous Cyber Defense System
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/ai-medical-chatbot"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  AI Medical RAG Chatbot
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/expense-tracker-mcp-server"
                  className="hover:text-cyan-300 transition inline-block py-0.5"
                >
                  Expense Tracker MCP Server
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Links &amp; Control
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-slate-200 transition"
              >
                <Github className="w-3.5 h-3.5 text-emerald-300" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-slate-200 transition"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={asset('/Saurav_Kumar_Resume.pdf')}
                download="Saurav_Kumar_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs text-emerald-200 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Résumé PDF</span>
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-xs text-cyan-200 transition"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Control Center</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="tabular-numerals">
              © {new Date().getFullYear()} {profile.name}. Engineered with React, TypeScript, Tailwind, FastAPI &amp; 3D Neural Canvas.
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-slate-300 hover:text-white transition"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
