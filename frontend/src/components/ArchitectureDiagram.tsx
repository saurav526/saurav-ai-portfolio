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
  accentColor = '#f97316',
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
    <div className="rounded-2xl studio-hairline bg-[#0f0908]/95 p-5 md:p-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.09]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/20 shrink-0"
            style={{ backgroundColor: `${accentColor}24` }}
          >
            <Layers className="w-4 h-4 text-orange-300" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-display font-semibold text-white tracking-wide">
              Interactive 3D System Architecture Pipeline
            </h4>
            <p className="text-xs text-stone-300">
              Click a node to inspect layer data flow.
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-200 border border-orange-400/35 tabular-numerals shrink-0">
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
                  ? 'bg-gradient-to-br from-orange-500/16 via-[#190e0c] to-red-500/14 border-orange-400/65 shadow-[0_0_24px_rgba(249,115,22,0.18)]'
                  : 'bg-white/[0.03] border-white/[0.1] hover:border-red-400/40 hover:bg-white/[0.055]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.06] text-orange-200 border border-white/15 tabular-numerals">
                    <Cpu className="w-3 h-3 text-red-400 shrink-0" />
                    {String(index + 1).padStart(2, '0')} • {node.layer}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
                  )}
                </div>

                <div className="font-display font-semibold text-sm text-white mb-1">
                  {node.label}
                </div>
                {node.sublabel && (
                  <div className="text-xs text-stone-300 leading-relaxed">
                    {node.sublabel}
                  </div>
                )}
              </div>

              {outgoingEdge && (
                <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center gap-1.5 text-[11px] font-mono text-orange-200/90 min-w-0">
                  <ArrowRight className="w-3 h-3 text-red-400 shrink-0" />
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
        <div className="mt-5 rounded-xl bg-[#0a0606] border border-white/[0.1] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-orange-300 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-white shrink-0" />
              <span>
                ACTIVE MODULE INSPECTOR — [{selectedNode.layer.toUpperCase()}]
              </span>
            </div>
            <div className="text-sm font-display font-semibold text-white">
              {selectedNode.label}{' '}
              <span className="text-stone-300 font-sans font-normal">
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
                  className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-red-500/12 border border-red-400/30 text-white flex items-center gap-1.5"
                >
                  <span className="text-orange-300">{sourceLabel}</span>
                  <ArrowRight className="w-3 h-3 text-white shrink-0" />
                  <span className="text-red-300">{targetLabel}</span>
                  {edge.label && (
                    <span className="text-stone-300">({edge.label})</span>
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
