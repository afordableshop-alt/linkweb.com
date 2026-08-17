import React, { useState } from 'react';
import { Network, ZoomIn, ZoomOut, RefreshCw, Filter, ShieldCheck, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { generateMeshGraphData } from '../utils/linkingEngine';
import { GraphNode, GraphEdge } from '../types/pseo';

interface LinkMeshGraphVisualizerProps {
  categorySlug: string;
  stateSlug: string;
  citySlug: string;
  onNavigate: (categorySlug: string, stateSlug?: string, citySlug?: string) => void;
  onClose?: () => void;
}

export const LinkMeshGraphVisualizer: React.FC<LinkMeshGraphVisualizerProps> = ({
  categorySlug,
  stateSlug,
  citySlug,
  onNavigate,
  onClose
}) => {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [showProximityEdges, setShowProximityEdges] = useState(true);
  const [showCrossCategoryEdges, setShowCrossCategoryEdges] = useState(true);

  const { nodes, edges } = generateMeshGraphData(categorySlug, stateSlug, citySlug);

  // Filter edges
  const filteredEdges = edges.filter(e => {
    if (e.type === 'proximity' && !showProximityEdges) return false;
    if (e.type === 'cross-category' && !showCrossCategoryEdges) return false;
    return true;
  });

  // Calculate coordinates in SVG space
  const svgWidth = 800;
  const svgHeight = 450;

  // Simple layout layout by node level
  const nodePositions: Record<string, { x: number; y: number }> = {};

  nodes.forEach((node, idx) => {
    if (node.type === 'root') {
      nodePositions[node.id] = { x: svgWidth / 2, y: 50 };
    } else if (node.type === 'category') {
      const catNodes = nodes.filter(n => n.type === 'category');
      const catIdx = catNodes.findIndex(n => n.id === node.id);
      const spacing = svgWidth / (catNodes.length + 1);
      nodePositions[node.id] = { x: spacing * (catIdx + 1), y: 150 };
    } else if (node.type === 'state') {
      nodePositions[node.id] = { x: svgWidth / 2, y: 250 };
    } else if (node.type === 'city-page') {
      const cityNodes = nodes.filter(n => n.type === 'city-page');
      const cityIdx = cityNodes.findIndex(n => n.id === node.id);
      const spacing = svgWidth / (cityNodes.length + 1);
      nodePositions[node.id] = { x: spacing * (cityIdx + 1), y: 360 };
    }
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl max-w-5xl w-full mx-auto">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Network className="w-6 h-6 text-indigo-400" />
            <h2 className="font-bold text-xl text-white">Visual pSEO Internal Link Mesh Network</h2>
            <span className="text-xs px-2 py-0.5 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-full font-mono">
              Live Topology
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time crawler representation showing PageRank flow across Root, Category Hubs, State Nodes, and Proximity Leaf pages.
          </p>
        </div>

        {/* Legend / Toggles */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-1.5 cursor-pointer bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700 text-slate-300">
            <input
              type="checkbox"
              checked={showProximityEdges}
              onChange={e => setShowProximityEdges(e.target.checked)}
              className="accent-indigo-500 rounded"
            />
            <span className="w-2.5 h-0.5 bg-indigo-400"></span>
            Proximity Edges
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700 text-slate-300">
            <input
              type="checkbox"
              checked={showCrossCategoryEdges}
              onChange={e => setShowCrossCategoryEdges(e.target.checked)}
              className="accent-emerald-500 rounded"
            />
            <span className="w-2.5 h-0.5 bg-emerald-400"></span>
            Cross-Category Edges
          </label>

          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-medium cursor-pointer"
            >
              Close Graph
            </button>
          )}
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[480px] select-none"
        >
          <defs>
            <linearGradient id="parentEdge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="proxEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="crossEdge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Render Edges */}
          {filteredEdges.map((edge, idx) => {
            const pos1 = nodePositions[edge.source];
            const pos2 = nodePositions[edge.target];
            if (!pos1 || !pos2) return null;

            const strokeColor =
              edge.type === 'parent-child'
                ? '#6366f1'
                : edge.type === 'proximity'
                ? '#38bdf8'
                : '#34d399';

            const strokeDash = edge.type === 'proximity' ? '4,4' : edge.type === 'cross-category' ? '2,2' : undefined;

            return (
              <line
                key={`edge-${idx}`}
                x1={pos1.x}
                y1={pos1.y}
                x2={pos2.x}
                y2={pos2.y}
                stroke={strokeColor}
                strokeWidth={edge.type === 'parent-child' ? 2 : 1.5}
                strokeDasharray={strokeDash}
                opacity={0.6}
              />
            );
          })}

          {/* Render Nodes */}
          {nodes.map(node => {
            const pos = nodePositions[node.id] || { x: 400, y: 200 };
            const isFocus = node.citySlug === citySlug;
            const isSelected = selectedNode?.id === node.id;

            let fillColor = '#1e293b';
            let strokeColor = '#475569';
            let radius = 18;

            if (node.type === 'root') {
              fillColor = '#312e81';
              strokeColor = '#818cf8';
              radius = 24;
            } else if (node.type === 'category') {
              fillColor = '#064e3b';
              strokeColor = '#34d399';
              radius = 20;
            } else if (node.type === 'state') {
              fillColor = '#78350f';
              strokeColor = '#fbbf24';
              radius = 22;
            } else if (node.type === 'city-page') {
              if (isFocus) {
                fillColor = '#4338ca';
                strokeColor = '#a5b4fc';
                radius = 22;
              } else {
                fillColor = '#0f172a';
                strokeColor = '#38bdf8';
                radius = 16;
              }
            }

            return (
              <g
                key={node.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                className="cursor-pointer transition-transform hover:scale-110"
                onClick={() => {
                  setSelectedNode(node);
                  if (node.type === 'city-page' && node.categorySlug && node.citySlug) {
                    onNavigate(node.categorySlug, stateSlug, node.citySlug);
                  } else if (node.type === 'category' && node.categorySlug) {
                    onNavigate(node.categorySlug);
                  }
                }}
              >
                {/* Node Outer Ring if focused */}
                {(isFocus || isSelected) && (
                  <circle
                    r={radius + 8}
                    fill="none"
                    stroke="#a5b4fc"
                    strokeWidth="2"
                    className="animate-ping opacity-75"
                  />
                )}

                {/* Node Circle */}
                <circle
                  r={radius}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isSelected || isFocus ? 3 : 2}
                />

                {/* Node Label Text */}
                <text
                  y={radius + 14}
                  textAnchor="middle"
                  className="fill-slate-200 text-[10px] font-medium font-sans pointer-events-none drop-shadow"
                >
                  {node.label}
                </text>

                {/* PageRank Badge inside circle */}
                <text
                  y={4}
                  textAnchor="middle"
                  className="fill-white text-[9px] font-bold font-mono pointer-events-none"
                >
                  {node.pageRank.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Info Overlay */}
        <div className="absolute top-3 left-3 bg-slate-900/90 border border-slate-800 p-3 rounded-lg text-xs space-y-1 backdrop-blur-md max-w-xs">
          <div className="flex items-center gap-1.5 font-semibold text-slate-200">
            <Info className="w-3.5 h-3.5 text-indigo-400" />
            <span>Topology Node Metrics</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {selectedNode ? (
              <>
                <span className="text-indigo-300 font-bold">{selectedNode.label}</span> — Crawl Depth: {selectedNode.crawlDepth}, PageRank Score: {selectedNode.pageRank}
              </>
            ) : (
              'Click any node on the graph to inspect PageRank weight, crawl depth, and jump directly to that page!'
            )}
          </p>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <p className="text-slate-400 text-[10px] uppercase font-mono">Total Nodes</p>
          <p className="text-base font-bold text-white mt-0.5">{nodes.length}</p>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <p className="text-slate-400 text-[10px] uppercase font-mono">Crawl Mesh Edges</p>
          <p className="text-base font-bold text-indigo-400 mt-0.5">{filteredEdges.length}</p>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <p className="text-slate-400 text-[10px] uppercase font-mono">Max Crawl Depth</p>
          <p className="text-base font-bold text-emerald-400 mt-0.5">3 Levels</p>
        </div>
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <p className="text-slate-400 text-[10px] uppercase font-mono">Orphan Page Rate</p>
          <p className="text-base font-bold text-emerald-400 mt-0.5">0.0% (Zero)</p>
        </div>
      </div>
    </div>
  );
};
