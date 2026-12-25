import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { ArchitectureEdge, ArchitectureNode } from '../types/portfolio';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  accentColor?: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  edges,
  accentColor = '#10b981',
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    nodes[0]?.id || ''
  );
  const prefersReduced = useReducedMotion();

  const selectedNode =
    nodes.find((n) => n.id === selectedNodeId) || nodes[0] || null;

  const connectedEdges = edges.filter(
    (e) => e.source === selectedNodeId || e.target === selectedNodeId
  );

  return (
    <div className="rounded-2xl studio-hairline bg-[#080c12]/95 p-5 md:p-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/15 shrink-0"
            style={{ backgroundColor: `${accentColor}1f` }}
          >
            <Layers className="w-4 h-4 text-cyan-300" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-display font-semibold text-white tracking-wide">
              Interactive 3D System Architecture Pipeline
            </h4>
            <p className="text-xs text-slate-400">
              Click any architectural node to inspect data flow &amp; layer responsibilities
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-300 border border-emerald-400/30 tabular-numerals shrink-0">
          {nodes.length} Active Modules
        </span>
      </div>

      {/* Node Grid with Animated Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 perspective-stage">
        {nodes.map((node, index) => {
          const isSelected = node.id === selectedNodeId;
          const outgoingEdge = edges.find((e) => e.source === node.id);

          return (
            <motion.button
              key={node.id}
              type="button"
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.01 }}
              whileTap={prefersReduced ? undefined : { scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={() => setSelectedNodeId(node.id)}
              className={`text-left relative rounded-xl p-4 border transition-colors duration-150 min-w-0 flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-br from-emerald-500/14 via-[#0f1722] to-cyan-500/12 border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.14)]'
                  : 'bg-white/[0.025] border-white/[0.09] hover:border-emerald-400/35 hover:bg-white/[0.045]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.05] text-cyan-300 border border-white/10 tabular-numerals">
                    <Cpu className="w-3 h-3 shrink-0" />
                    {String(index + 1).padStart(2, '0')} • {node.layer}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  )}
                </div>

                <div className="font-display font-semibold text-sm text-white mb-1">
                  {node.label}
                </div>
                {node.sublabel && (
                  <div className="text-xs text-slate-400 leading-relaxed">
                    {node.sublabel}
                  </div>
                )}
              </div>

              {outgoingEdge && (
                <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-mono text-emerald-300/90 min-w-0">
                  <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span className="truncate">
                    {outgoingEdge.label || 'Data Stream'}
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected Node Telemetry Inspector */}
      {selectedNode && (
        <div className="mt-5 rounded-xl bg-[#05070b] border border-white/[0.09] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                ACTIVE MODULE INSPECTOR — [{selectedNode.layer.toUpperCase()}]
              </span>
            </div>
            <div className="text-sm font-display font-semibold text-white">
              {selectedNode.label}{' '}
              <span className="text-slate-400 font-sans font-normal">
                — {selectedNode.sublabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-wrap gap-2">
            {connectedEdges.map((edge, idx) => {
              const sourceLabel =
                nodes.find((n) => n.id === edge.source)?.label || edge.source;
              const targetLabel =
                nodes.find((n) => n.id === edge.target)?.label || edge.target;
              return (
                <div
                  key={idx}
                  className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-400/25 text-slate-200 flex items-center gap-1.5"
                >
                  <span className="text-emerald-300">{sourceLabel}</span>
                  <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span className="text-cyan-300">{targetLabel}</span>
                  {edge.label && (
                    <span className="text-slate-400">({edge.label})</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
