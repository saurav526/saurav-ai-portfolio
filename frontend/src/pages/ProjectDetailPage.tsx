import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Lightbulb,
  Play,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { getProjectTheme } from '../lib/domainTheme';

interface ProjectDetailPageProps {
  portfolio: PortfolioData;
}

const SIMULATION_OUTPUTS: Record<string, string[]> = {
  'banking-agentic-system': [
    '[1/5] Edge Security Gateway -> WAF signature check, rate limit & payload schema validated.',
    '[2/5] JWT Auth & Anti-BOLA -> Verified customer identity & deny-by-default RBAC permissions.',
    '[3/5] PII Vault -> Tokenized account/card identifiers prior to Coordinator LLM intent routing.',
    '[4/5] Specialist Agent -> Dispatched typed JSON-RPC `tools/call` to isolated Banking MCP server.',
    '[5/5] LLMOps Trace -> Recorded span, latency, token budget & 16-scenario eval readiness.',
  ],
  'shopmind-ai-rag-intelligent-shopping-assistant': [
    '[1/5] OWASP LLM01 Security Gate -> Verified zero prompt-injection / SQLi payloads & merged multi-turn budget constraint.',
    '[2/5] Hybrid Retrieval -> Executed 384-D FAISS semantic search (with TF-IDF L2 fallback) + Okapi BM25 across 114 products.',
    '[3/5] RRF + Cross-Feature Reranker -> Fused top-k results in <10ms and wrapped context in <UNTRUSTED_PRODUCT_EVIDENCE> tags.',
    '[4/5] LangGraph 8-Tool Agent -> Invoked `search_products` / `compare_products` and streamed grounded Google Gemini verdict.',
    '[5/5] Hallucination Verifier -> Confirmed cited Product IDs (`PROD-LAP-004`, `PROD-AUD-001`) exist in catalog with 99.95% faithfulness.',
  ],
  'clinical-risk-patient-outcome-intelligence-system': [
    '[1/5] Validating 5,000-record synthetic clinical dataset (30 features: vitals, labs, comorbidities)... OK',
    '[2/5] Benchmarking estimators (Logistic Regression, Random Forest, Gradient Boosting) via ROC-AUC in MLflow...',
    '[3/5] Computing local SHAP attributions for Patient ID #P100123 -> Top drivers: prior_admissions (+0.19), length_of_stay (+0.14), hba1c (+0.09)',
    '[4/5] Invoking Groq Agent Tool `explain_patient(patient_id="P100123")` via API-key-secured FastAPI route...',
    '[5/5] Logged prediction & agent event to PostgreSQL/SQLAlchemy audit table and updated Prometheus /metrics counter.',
  ],
  'opspilot-ai-incident-intelligence-copilot': [
    '[1/5] Scaling multi-service telemetry stream with StandardScaler (checkout, auth, payments)...',
    '[2/5] Scoring intervals with Isolation Forest -> Detected high anomaly score on service="checkout" (p95_latency=840ms, error_rate=6.4%)',
    '[3/5] Executing TF-IDF + Cosine Similarity query against operational runbooks -> Matched `checkout_latency_runbook.md` (score: 0.87)',
    '[4/5] Synthesizing read-only investigation steps via Incident Agent (with deterministic no-LLM fallback)...',
    '[5/5] Recorded immutable investigation audit entry in SQLite (`/audit/recent`).',
  ],
  'autonomous-cyber-defense-system': [
    '[1/5] Generating synthetic network telemetry flow graph (Nodes: Hosts/Subnets, Edges: Packet Flows)...',
    '[2/5] Computing normalized neighborhood feature aggregation across adjacency matrix...',
    '[3/5] Evaluating Self-Supervised Graph Autoencoder reconstruction error -> Node 10.0.4.18 residual: 3.92x threshold!',
    '[4/5] Querying Reinforcement Learning Response Policy for threat severity state [HIGH]...',
    '[5/5] Selected Graduated Defensive Action: ISOLATE_HOST (10.0.4.18) & exported telemetry report to Streamlit.',
  ],
  'ai-medical-chatbot': [
    '[1/5] Ingesting reference medical knowledge documents & executing context-preserving semantic chunking...',
    '[2/5] Encoding query and document chunks into dense vector embeddings via Hugging Face model...',
    '[3/5] Querying FAISS vector index using cosine-similarity top-k retrieval...',
    '[4/5] Injecting retrieved medical passages + LangChain conversational memory into grounded prompt template...',
    '[5/5] Generated context-grounded educational answer with zero unsupported claims.',
  ],
  'expense-tracker-mcp-server': [
    '[1/4] Initializing SQLite database (`expenses.db`) with automatic schema creation...',
    '[2/4] Reading live MCP resource `expense://categories` (`categories.json`)...',
    '[3/4] Executing `@mcp.tool() add_expense(date="2026-10-01", amount=1250.0, category="Cloud & Compute", note="GPU Experiment")` via parameterized SQL...',
    '[4/4] Executing `@mcp.tool() summarize(start_date="2026-10-01", end_date="2026-10-31")` -> Returned structured JSON to MCP client.',
  ],
};

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  portfolio,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const [simRunning, setSimRunning] = useState(false);
  const [simStep, setSimStep] = useState(5);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const projectIndex = portfolio.projects.findIndex((p) => p.slug === slug);
  const project = portfolio.projects[projectIndex];

  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-20 px-4 max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-display font-bold text-white mb-4">
          Project Not Found
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Could not locate a project with slug &quot;{slug}&quot;.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    );
  }

  const theme = getProjectTheme(project);
  const prevProject =
    projectIndex > 0 ? portfolio.projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < portfolio.projects.length - 1
      ? portfolio.projects[projectIndex + 1]
      : null;

  const simLines =
    SIMULATION_OUTPUTS[project.slug] ||
    SIMULATION_OUTPUTS['clinical-risk-patient-outcome-intelligence-system'];

  const triggerSimulation = () => {
    setSimRunning(true);
    setSimStep(1);
    let step = 1;
    const interval = setInterval(() => {
      step += 1;
      setSimStep(step);
      if (step >= simLines.length) {
        clearInterval(interval);
        setSimRunning(false);
      }
    }, 360);
  };

  return (
    <main className="relative min-h-screen pt-24 pb-24 overflow-hidden z-10">
      <Section3DBackdrop variant="cyber" accent="orange" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/15 text-xs font-mono text-stone-200 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4 text-orange-400 shrink-0" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/35 text-orange-200 tabular-numerals">
              Case Study {String(project.display_order).padStart(2, '0')} /{' '}
              {String(portfolio.projects.length).padStart(2, '0')}
            </span>
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-white hover:bg-orange-50 border border-white text-xs font-semibold text-[#140a08] transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>Open Live Vercel App</span>
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-gradient-to-r from-orange-600 via-red-600 to-red-500 hover:brightness-110 text-xs font-semibold text-white shadow-[0_0_20px_rgba(239,68,68,0.3)] transition"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
          </div>
        </div>

        {/* Hero Case-Study Banner */}
        <Tilt3DCard
          intensity={5}
          pedestal
          glowColor={theme.glareColor}
          className="rounded-3xl"
        >
          <div
            className={`relative rounded-3xl studio-hairline bg-gradient-to-br ${theme.stageGradient} p-6 sm:p-10 shadow-2xl space-y-5 overflow-hidden`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-20 right-12 w-72 h-52 rounded-full ${theme.spotGlow} blur-3xl`}
            />
            <div className="relative z-10 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${theme.pillTint}`}
                >
                  {project.category}
                </span>
                <span className={`text-xs font-mono ${theme.accentText}`}>
                  {project.subtitle}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-4xl">
                {project.overview}
              </p>

              {project.disclaimer && (
                <div className="rounded-xl border border-orange-400/35 bg-orange-500/12 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-300 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-orange-100 leading-relaxed">
                    {project.disclaimer}
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-white/[0.1] flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-lg border text-xs font-mono ${theme.pillTint}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Tilt3DCard>

        {/* Problem Statement & Proposed Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Tilt3DCard intensity={7} className="rounded-2xl">
            <div className="h-full rounded-2xl studio-hairline bg-[#140c0b] p-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-300 mb-3">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>Problem Statement</span>
              </div>
              <p className="text-sm text-stone-200 leading-relaxed">
                {project.problem_statement}
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={7} className="rounded-2xl">
            <div className="h-full rounded-2xl studio-hairline bg-[#140c0b] p-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-orange-300 mb-3">
                <Lightbulb className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Proposed Engineering Solution</span>
              </div>
              <p className="text-sm text-stone-200 leading-relaxed">
                {project.proposed_solution}
              </p>
            </div>
          </Tilt3DCard>
        </div>

        {/* Interactive System Architecture Diagram */}
        <ArchitectureDiagram
          nodes={project.architecture_nodes}
          edges={project.architecture_edges}
          accentColor={theme.accentHex}
        />

        {/* Interactive Pipeline Execution Simulator */}
        <div className="rounded-2xl studio-hairline border-orange-400/30 bg-[#0d0707] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-orange-300 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-red-400 shrink-0" />
                <span>Interactive System Workflow Trace</span>
              </div>
              <h3 className="text-base font-display font-bold text-white mt-0.5">
                Simulate End-to-End Execution Pipeline
              </h3>
            </div>
            <button
              type="button"
              onClick={triggerSimulation}
              disabled={simRunning}
              className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:brightness-110 text-xs font-semibold text-white transition"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>
                {simRunning ? 'Simulating Pipeline...' : 'Re-Run Pipeline Trace'}
              </span>
            </button>
          </div>

          <div className="rounded-xl bg-[#070404] border border-white/[0.1] p-4 font-mono text-xs space-y-2">
            {simLines.slice(0, simStep).map((line, i) => (
              <motion.div
                key={i}
                initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="text-orange-200 leading-relaxed"
              >
                {line}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Workflow & Key Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl studio-hairline bg-[#140c0b] p-6 space-y-4">
            <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Step-by-Step Technical Workflow</span>
            </h3>
            <div className="space-y-3">
              {project.technical_workflow.map((step, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.1] text-xs sm:text-sm text-stone-200 leading-relaxed"
                >
                  <span className="font-mono text-red-400 font-bold mr-2 tabular-numerals">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl studio-hairline bg-[#140c0b] p-6 space-y-3">
              <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Key Features</span>
              </h3>
              <div className="space-y-2.5">
                {project.key_features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl studio-hairline bg-[#140c0b] p-6 space-y-3">
              <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-red-400 shrink-0" />
                <span>Implementation Details</span>
              </h3>
              <div className="space-y-2.5">
                {project.implementation_details.map((det, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    <span>{det}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges & Future Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl studio-hairline bg-[#140c0b] p-6 space-y-3">
            <h3 className="text-base font-display font-bold text-white">
              Engineering Challenges &amp; Solutions
            </h3>
            {project.challenges.map((ch, i) => (
              <p
                key={i}
                className="text-xs sm:text-sm text-stone-200 leading-relaxed"
              >
                • {ch}
              </p>
            ))}
          </div>

          <div className="rounded-2xl studio-hairline bg-[#140c0b] p-6 space-y-3">
            <h3 className="text-base font-display font-bold text-white">
              Future Production Roadmap
            </h3>
            {project.future_improvements.map((imp, i) => (
              <p
                key={i}
                className="text-xs sm:text-sm text-stone-200 leading-relaxed"
              >
                • {imp}
              </p>
            ))}
          </div>
        </div>

        {/* Prev / Next Case Study Navigation */}
        <div className="pt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-center justify-between gap-4">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="w-full sm:w-auto inline-flex items-center gap-2.5 px-4 min-h-[46px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/15 text-xs text-white transition"
            >
              <ArrowLeft className="w-4 h-4 text-orange-300 shrink-0" />
              <span className="truncate">Previous: {prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-end gap-2.5 px-4 min-h-[46px] rounded-xl bg-[#160e0d] hover:bg-[#1f1210] border border-white/15 text-xs text-white transition"
            >
              <span className="truncate">Next: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4 text-red-400 shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
};
