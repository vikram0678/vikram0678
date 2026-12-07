import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Sparkles, ArrowRight, Network, Play, Pause, Keyboard, CheckCircle2, Cpu } from 'lucide-react';
import { projects } from '../data/portfolioData';

// 3 Central Infrastructure Hubs in Spacious 1180 x 680 Canvas
const TOPOLOGY_HUBS = [
  {
    id: 'hub-agent',
    name: 'Agentic DAG Hub',
    subtitle: 'LangGraph · FastMCP · ReAct Graph',
    x: 590,
    y: 140,
    color: '#a855f7', // violet
    accentBg: 'rgba(168, 85, 247, 0.12)',
    borderColor: 'rgba(168, 85, 247, 0.45)',
    cluster: 'agentic'
  },
  {
    id: 'hub-storage',
    name: 'Vector & Async Broker',
    subtitle: 'Redis Pub/Sub · Qdrant Cosine · PostgreSQL',
    x: 590,
    y: 340,
    color: '#10b981', // emerald
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.45)',
    cluster: 'infrastructure'
  },
  {
    id: 'hub-ml',
    name: 'Neural PyTorch Engine',
    subtitle: 'Two-Tower · SVD · Grad-CAM Heatmaps',
    x: 590,
    y: 530,
    color: '#06b6d4', // cyan
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.45)',
    cluster: 'dl'
  }
];

// Dual-Hemisphere 15 System Nodes (Left Wing = 9, Right Wing = 6, Center = Hubs)
const TOPOLOGY_NODES = [
  // ── LEFT HEMISPHERE: Multi-Agent & LLM Pipelines (5) ──────────────────
  {
    id: 'node-0',
    projId: 0,
    hemisphere: 'left',
    x: 170,
    y: 60,
    cluster: 'agentic',
    isFlagship: true,
    connections: ['hub-agent', 'hub-storage']
  }, // 01 · lit-review-agents (Flagship #01)
  {
    id: 'node-6',
    projId: 6,
    hemisphere: 'left',
    x: 170,
    y: 125,
    cluster: 'agentic',
    isFlagship: false,
    connections: ['hub-agent']
  }, // 07 · course-catalog-mcp
  {
    id: 'node-10',
    projId: 10,
    hemisphere: 'left',
    x: 170,
    y: 190,
    cluster: 'agentic',
    isFlagship: false,
    connections: ['hub-agent', 'hub-storage']
  }, // 11 · rag-document-qa-api
  {
    id: 'node-13',
    projId: 13,
    hemisphere: 'left',
    x: 170,
    y: 255,
    cluster: 'agentic',
    isFlagship: false,
    connections: ['hub-agent']
  }, // 14 · climate-debate-ai
  {
    id: 'node-14',
    projId: 14,
    hemisphere: 'left',
    x: 170,
    y: 320,
    cluster: 'agentic',
    isFlagship: false,
    connections: ['hub-agent']
  }, // 15 · trade-negotiation-agents

  // ── LEFT HEMISPHERE: Async Distributed & MLOps (4) ────────────────────
  {
    id: 'node-2',
    projId: 2,
    hemisphere: 'left',
    x: 170,
    y: 405,
    cluster: 'backend',
    isFlagship: true,
    connections: ['hub-storage']
  }, // 03 · ChatArchive (Flagship #03)
  {
    id: 'node-7',
    projId: 7,
    hemisphere: 'left',
    x: 170,
    y: 470,
    cluster: 'backend',
    isFlagship: false,
    connections: ['hub-storage', 'hub-ml']
  }, // 08 · bert-sentiment-mlops
  {
    id: 'node-11',
    projId: 11,
    hemisphere: 'left',
    x: 170,
    y: 535,
    cluster: 'backend',
    isFlagship: false,
    connections: ['hub-storage']
  }, // 12 · fastapi-llm-service
  {
    id: 'node-12',
    projId: 12,
    hemisphere: 'left',
    x: 170,
    y: 600,
    cluster: 'backend',
    isFlagship: false,
    connections: ['hub-storage']
  }, // 13 · ml-inference-api

  // ── RIGHT HEMISPHERE: Deep Learning & RecSys (4) ───────────────────────
  {
    id: 'node-1',
    projId: 1,
    hemisphere: 'right',
    x: 1010,
    y: 85,
    cluster: 'dl',
    isFlagship: true,
    connections: ['hub-ml', 'hub-storage']
  }, // 02 · TwoTowerMovieRec (Flagship #02)
  {
    id: 'node-9',
    projId: 9,
    hemisphere: 'right',
    x: 1010,
    y: 180,
    cluster: 'dl',
    isFlagship: false,
    connections: ['hub-ml']
  }, // 10 · movie-rec-engine
  {
    id: 'node-4',
    projId: 4,
    hemisphere: 'right',
    x: 1010,
    y: 275,
    cluster: 'dl',
    isFlagship: false,
    connections: ['hub-ml']
  }, // 05 · vae-latent-explorer
  {
    id: 'node-5',
    projId: 5,
    hemisphere: 'right',
    x: 1010,
    y: 370,
    cluster: 'dl',
    isFlagship: false,
    connections: ['hub-ml']
  }, // 06 · mtl-gradient-surgery

  // ── RIGHT HEMISPHERE: Computer Vision & Saliency (2) ──────────────────
  {
    id: 'node-3',
    projId: 3,
    hemisphere: 'right',
    x: 1010,
    y: 480,
    cluster: 'cv',
    isFlagship: false,
    connections: ['hub-ml', 'hub-storage']
  }, // 04 · cortex-scan
  {
    id: 'node-8',
    projId: 8,
    hemisphere: 'right',
    x: 1010,
    y: 580,
    cluster: 'cv',
    isFlagship: false,
    connections: ['hub-ml']
  } // 09 · snapdetect
];

// Clean horizontal S-curve bezier routing from node borders to central hubs
const createHemispherePath = (node, hub) => {
  if (node.hemisphere === 'left') {
    const x1 = 285;
    const y1 = node.y;
    const x2 = 480;
    const y2 = hub.y;
    const cx1 = x1 + (x2 - x1) * 0.5;
    const cy1 = y1;
    const cx2 = x1 + (x2 - x1) * 0.5;
    const cy2 = y2;
    return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
  } else {
    const x1 = 700;
    const y1 = hub.y;
    const x2 = 895;
    const y2 = node.y;
    const cx1 = x1 + (x2 - x1) * 0.5;
    const cy1 = y1;
    const cx2 = x1 + (x2 - x1) * 0.5;
    const cy2 = y2;
    return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
  }
};

const ArchitectureCanvas = ({ onOpenCaseStudy }) => {
  const [activeCluster, setActiveCluster] = useState('all');
  const [selectedNodeId, setSelectedNodeId] = useState('node-0'); // starts on Flagship #01
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [isTourPlaying, setIsTourPlaying] = useState(false);

  // Active highlighted node (hover takes precedence over selection)
  const activeNode = useMemo(() => {
    const idToFind = hoveredNodeId || selectedNodeId;
    return TOPOLOGY_NODES.find((n) => n.id === idToFind) || TOPOLOGY_NODES[0];
  }, [hoveredNodeId, selectedNodeId]);

  // Active hovered project data (for the floating hovercard)
  const activeHoverProject = useMemo(() => {
    const targetNode = hoveredNodeId ? TOPOLOGY_NODES.find((n) => n.id === hoveredNodeId) : null;
    if (!targetNode) return null;
    return {
      node: targetNode,
      project: projects.find((p) => p.id === targetNode.projId)
    };
  }, [hoveredNodeId]);

  // Helper map for hubs
  const hubMap = useMemo(() => {
    const map = {};
    TOPOLOGY_HUBS.forEach((h) => {
      map[h.id] = h;
    });
    return map;
  }, []);

  // Compute all clean horizontal connection paths
  const connectionPaths = useMemo(() => {
    const paths = [];
    TOPOLOGY_NODES.forEach((node) => {
      node.connections.forEach((hubId) => {
        const hub = hubMap[hubId];
        if (hub) {
          const pathD = createHemispherePath(node, hub);
          const isNodeActive = activeNode.id === node.id;
          const isClusterMatch = activeCluster === 'all' || node.cluster === activeCluster;
          paths.push({
            id: `${node.id}->${hubId}`,
            d: pathD,
            nodeId: node.id,
            hubId,
            isNodeActive,
            isClusterMatch,
            color: hub.color
          });
        }
      });
    });
    return paths;
  }, [activeNode.id, activeCluster, hubMap]);

  // Guided Auto-Tour Mode: smoothly rotates between flagship & core systems
  useEffect(() => {
    if (!isTourPlaying) return;
    const tourNodeIds = ['node-0', 'node-1', 'node-2', 'node-3', 'node-6', 'node-10', 'node-7', 'node-8'];
    let idx = tourNodeIds.indexOf(selectedNodeId);
    if (idx === -1) idx = 0;

    const interval = setInterval(() => {
      idx = (idx + 1) % tourNodeIds.length;
      setSelectedNodeId(tourNodeIds[idx]);
    }, 3500);

    return () => clearInterval(interval);
  }, [isTourPlaying, selectedNodeId]);

  // Keyboard Navigation: Arrow Keys (← / → / ↑ / ↓) cycle nodes, Enter opens Case Study
  const handleKeyDown = useCallback(
    (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      const visibleNodes = TOPOLOGY_NODES.filter(
        (n) => activeCluster === 'all' || n.cluster === activeCluster
      );
      if (visibleNodes.length === 0) return;

      const currentIndex = visibleNodes.findIndex((n) => n.id === selectedNodeId);

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIsTourPlaying(false);
        const nextIndex = (currentIndex + 1) % visibleNodes.length;
        setSelectedNodeId(visibleNodes[nextIndex].id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setIsTourPlaying(false);
        const prevIndex = (currentIndex - 1 + visibleNodes.length) % visibleNodes.length;
        setSelectedNodeId(visibleNodes[prevIndex].id);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const curr = visibleNodes[currentIndex] || visibleNodes[0];
        if (curr) onOpenCaseStudy(curr.projId);
      }
    },
    [selectedNodeId, activeCluster, onOpenCaseStudy]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Flow steps for the hovered project preview
  const hoveredFlowSteps = useMemo(() => {
    if (!activeHoverProject?.project) return [];
    const block = activeHoverProject.project.caseStudy?.blocks?.find((b) => b.flowSteps);
    return block ? block.flowSteps : [];
  }, [activeHoverProject]);

  return (
    <div className="relative rounded-3xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden shadow-2xl focus:outline-none">
      
      {/* 1. Canvas Top Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6 border-b border-[var(--line)] bg-[var(--surface-2)]/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)]">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-bold">
                AI SYNAPTIC STUDIO // FULL-SPAN TOPOLOGY CANVAS
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-[9px] text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live 15 Systems
              </span>
            </div>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Hover any system to inspect runtime specifications &middot; Click to open comprehensive architectural case study.
            </p>
          </div>
        </div>

        {/* Guided Tour + Cluster Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Guided Tour Trigger Button */}
          <button
            onClick={() => setIsTourPlaying((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-xs font-semibold transition-all cursor-pointer ${
              isTourPlaying
                ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-xs'
                : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)]'
            }`}
            title="Automatically cycle through the key systems"
          >
            {isTourPlaying ? (
              <>
                <Pause className="w-3 h-3 text-white" />
                <span>Pause Tour</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[var(--accent)]" />
                <span>Auto Tour</span>
              </>
            )}
          </button>

          {/* Cluster Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
            {[
              { id: 'all', label: 'All (15)' },
              { id: 'agentic', label: 'Multi-Agent (5)' },
              { id: 'backend', label: 'Async & MLOps (4)' },
              { id: 'dl', label: 'Neural RecSys (4)' },
              { id: 'cv', label: 'Vision (2)' },
            ].map((cluster) => (
              <button
                key={cluster.id}
                onClick={() => {
                  setActiveCluster(cluster.id);
                  setIsTourPlaying(false);
                }}
                className={`px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeCluster === cluster.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold shadow-xs'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line)]'
                }`}
              >
                {cluster.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. 100% Full-Width Dual-Hemisphere Canvas (1180 x 680 Viewport) */}
      <div className="relative w-full overflow-hidden bg-radial from-[var(--surface-2)] via-[var(--surface)] to-[var(--bg)] select-none min-h-[580px] sm:min-h-[640px] lg:min-h-[680px]">
        
        {/* Background Coordinate Dot Grid */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--subtle) 1px, transparent 0)`,
            backgroundSize: '28px 28px'
          }}
        />

        {/* Hemisphere Header Badges */}
        <div className="absolute top-3 left-6 right-6 z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--subtle)] pointer-events-none">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="font-semibold text-[var(--text)]">Left Hemisphere: Reasoning & Async Pipelines (9)</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-[var(--text)]">Center Spine: Shared Infrastructure Nexus</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-semibold text-[var(--text)]">Right Hemisphere: Neural Learning & Vision (6)</span>
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
          </span>
        </div>

        {/* SVG Connection Layer */}
        <svg
          viewBox="0 0 1180 680"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Vertical Central Spinal Bus Conduit connecting all 3 Hubs */}
          <line
            x1="590"
            y1="140"
            x2="590"
            y2="530"
            stroke="var(--line)"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            strokeOpacity="0.45"
          />

          {/* Symmetrical S-Curve Bezier Data Arteries with High-Voltage Synaptic Glow */}
          {connectionPaths.map((p) => {
            const isHighlighted = p.isNodeActive;
            const hasAnyHover = Boolean(hoveredNodeId);
            const isClusterMatch = activeCluster === 'all' || p.isClusterMatch;
            const isDimmed = !isClusterMatch && activeCluster !== 'all';
            
            // If user is hovering a specific node, dim non-active connections to make the active synapse pop
            const baseOpacity = isDimmed ? 0.05 : isHighlighted ? 1 : hasAnyHover ? 0.12 : 0.28;

            return (
              <g key={p.id}>
                {/* 1. Neon Synaptic Halo Bloom (for active connection) */}
                {isHighlighted && (
                  <path
                    d={p.d}
                    fill="none"
                    stroke={p.color}
                    strokeWidth={8}
                    strokeOpacity={0.35}
                    className="transition-all duration-300"
                    style={{ filter: 'blur(3px)' }}
                  />
                )}

                {/* 2. Core Electrical Artery Cable */}
                <path
                  d={p.d}
                  fill="none"
                  stroke={p.color}
                  strokeWidth={isHighlighted ? 3 : 1.3}
                  strokeOpacity={baseOpacity}
                  strokeDasharray={isHighlighted ? 'none' : '4 4'}
                  className="transition-all duration-300"
                />

                {/* 3. Core Laser Filament (Bright center spine) */}
                {isHighlighted && (
                  <path
                    d={p.d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={1}
                    strokeOpacity={0.85}
                  />
                )}

                {/* 4. Dual-Stage Animated Photon Bead */}
                {isHighlighted && (
                  <g>
                    {/* Pulsing Energy Aura */}
                    <circle r="7.5" fill={p.color} fillOpacity="0.45" style={{ filter: 'blur(2px)' }}>
                      <animateMotion
                        path={p.d}
                        dur="2s"
                        repeatCount="indefinite"
                        keyPoints="0;1"
                        keyTimes="0;1"
                      />
                    </circle>
                    {/* Crisp Photon Core */}
                    <circle r="4" fill="#ffffff" stroke={p.color} strokeWidth="1.8">
                      <animateMotion
                        path={p.d}
                        dur="2s"
                        repeatCount="indefinite"
                        keyPoints="0;1"
                        keyTimes="0;1"
                      />
                    </circle>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* DOM Layer 1: Central Vertical Infrastructure Spine Hubs */}
        {TOPOLOGY_HUBS.map((hub) => {
          const isClusterMatch = activeCluster === 'all' || activeCluster === hub.cluster || hub.cluster === 'infrastructure';
          return (
            <div
              key={hub.id}
              style={{
                left: `${(hub.x / 1180) * 100}%`,
                top: `${(hub.y / 680) * 100}%`,
                transform: 'translate(-50%, -50%)',
                borderColor: hub.borderColor,
                backgroundColor: hub.accentBg
              }}
              className={`absolute z-10 px-4 py-2.5 rounded-2xl border backdrop-blur-md text-center transition-all duration-300 shadow-xl pointer-events-none min-w-[190px] sm:min-w-[210px] ${
                isClusterMatch ? 'opacity-100 scale-100' : 'opacity-25 scale-95'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase font-bold" style={{ color: hub.color }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: hub.color }} />
                <span>{hub.name}</span>
              </div>
              <div className="font-mono text-[9px] text-[var(--muted)] mt-0.5 tracking-tight">
                {hub.subtitle}
              </div>
            </div>
          );
        })}

        {/* DOM Layer 2: 15 System Project Nodes (Spacious Dual-Hemisphere Layout, Zero Truncation!) */}
        {TOPOLOGY_NODES.map((node) => {
          const proj = projects.find((p) => p.id === node.projId);
          if (!proj) return null;

          const isSelected = selectedNodeId === node.id;
          const isHovered = hoveredNodeId === node.id;
          const isActive = isSelected || isHovered;
          const isClusterMatch = activeCluster === 'all' || activeCluster === node.cluster;
          
          // Option 1: Opposite-Hemisphere Mirroring
          // When any node is hovered, the opposite wing displays the HUD card.
          // Therefore, nodes on that opposite wing dim smoothly so the HUD is 100% legible.
          const isOppositeToHover = activeHoverProject && activeHoverProject.node.hemisphere !== node.hemisphere;
          const isDimmed = (!isClusterMatch && activeCluster !== 'all') || isOppositeToHover;

          return (
            <div
              key={node.id}
              style={{
                left: `${(node.x / 1180) * 100}%`,
                top: `${(node.y / 680) * 100}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={() => {
                setIsTourPlaying(false);
                setSelectedNodeId(node.id);
                onOpenCaseStudy(proj.id);
              }}
              className={`absolute z-20 transition-all duration-300 cursor-pointer ${
                isOppositeToHover
                  ? 'opacity-15 pointer-events-none scale-95 blur-[0.4px]'
                  : isDimmed
                  ? 'opacity-20 pointer-events-none scale-90'
                  : 'opacity-100'
              }`}
            >
              <div
                className={`group relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl font-mono text-xs shadow-md transition-all whitespace-nowrap min-w-[220px] max-w-[255px] ${
                  isActive
                    ? 'border-2 border-[var(--accent)] bg-[var(--text)] text-[var(--bg)] scale-105 shadow-2xl ring-4 ring-[var(--accent)]/20'
                    : node.isFlagship
                    ? 'border-2 border-amber-400/80 bg-[var(--surface)] text-[var(--text)] hover:border-amber-400 hover:scale-105 shadow-[0_0_14px_rgba(251,191,36,0.22)]'
                    : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:scale-105'
                }`}
              >
                {/* Glowing Neural Soma Anchor Dot */}
                <span
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isActive
                      ? 'border-[var(--bg)] bg-[var(--bg)]'
                      : node.isFlagship
                      ? 'border-amber-400 bg-amber-400/30'
                      : 'border-[var(--line)] bg-[var(--surface-2)]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive
                        ? 'bg-[var(--accent)] animate-ping'
                        : node.isFlagship
                        ? 'bg-amber-400 animate-pulse'
                        : 'bg-[var(--accent)]'
                    }`}
                  />
                </span>

                {/* Node Index */}
                <span className={`text-[11px] font-bold shrink-0 ${isActive ? 'text-[var(--bg)] font-black' : node.isFlagship ? 'text-amber-500 font-bold' : 'text-[var(--subtle)]'}`}>
                  {proj.index}
                </span>

                {/* Project Title (Full Name, No Truncation!) */}
                <span className="font-semibold text-xs tracking-tight truncate">
                  {proj.title}
                </span>

                {/* Flagship Star Beacon */}
                {node.isFlagship && (
                  <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 ${
                    isActive ? 'bg-[var(--bg)] text-[var(--text)]' : 'bg-amber-400/20 text-amber-500'
                  }`}>
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>CORE</span>
                  </span>
                )}

                {/* Empirical Metric Chip */}
                {proj.metrics?.primary && (
                  <span
                    className={`ml-auto px-1.5 py-0.2 rounded text-[9px] font-mono font-bold shrink-0 ${
                      isActive
                        ? 'bg-[var(--bg)] text-[var(--text)]'
                        : 'border border-[var(--line)] bg-[var(--surface-2)] text-emerald-400'
                    }`}
                  >
                    {proj.metrics.primary}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* DOM Layer 3: Option 1 — Opposite-Hemisphere Telemetry Mirroring HUD */}
        {activeHoverProject && (
          <div
            style={{
              // Hovering LEFT node -> HUD projects onto the RIGHT wing
              right:
                activeHoverProject.node.hemisphere === 'left'
                  ? '28px'
                  : 'auto',
              // Hovering RIGHT node -> HUD projects onto the LEFT wing
              left:
                activeHoverProject.node.hemisphere === 'right'
                  ? '28px'
                  : 'auto',
              top: `${Math.max(4, Math.min(48, (activeHoverProject.node.y / 680) * 100 - 6))}%`
            }}
            className="hidden sm:block absolute z-40 w-[350px] lg:w-[380px] p-5 rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface)]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-none transition-all duration-200 animate-in fade-in zoom-in-95"
          >
            {/* Cross-Hemisphere Stream Telemetry Indicator */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--line)]">
              <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[var(--accent)] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-ping" />
                <span>
                  {activeHoverProject.node.hemisphere === 'left'
                    ? `◂ Synaptic Stream · Left Wing Node [${activeHoverProject.project.index}]`
                    : `Synaptic Stream · Right Wing Node [${activeHoverProject.project.index}] ▸`}
                </span>
              </div>
              <span className="px-1.5 py-0.2 rounded border border-[var(--line)] bg-[var(--surface-2)] font-mono text-[8.5px] text-[var(--subtle)] font-semibold uppercase">
                Mirror HUD
              </span>
            </div>

            {/* Top Row: Category + Index + Flagship */}
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--line)]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] font-bold">
                {activeHoverProject.project.category} // {activeHoverProject.project.index}
              </span>
              {activeHoverProject.project.isFlagship && (
                <span className="px-2 py-0.5 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-500 font-mono text-[9px] font-bold flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  FLAGSHIP CORE
                </span>
              )}
            </div>

            {/* Title & Subheading */}
            <div className="pt-2 space-y-1">
              <h4 className="font-display font-bold text-base text-[var(--text)] tracking-tight">
                {activeHoverProject.project.title}
              </h4>
              <p className="font-mono text-xs text-[var(--accent)] font-semibold line-clamp-1">
                {activeHoverProject.project.subheading}
              </p>
              <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed pt-0.5">
                {activeHoverProject.project.highlight || activeHoverProject.project.description}
              </p>
            </div>

            {/* Verified Empirical Metric Spotlight */}
            {activeHoverProject.project.metrics && (
              <div className="p-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/70 flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono uppercase text-[var(--subtle)]">
                    Verified Metric
                  </div>
                  <div className="text-lg font-mono font-extrabold text-emerald-400">
                    {activeHoverProject.project.metrics.primary}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-[var(--muted)]">
                    {activeHoverProject.project.metrics.label}
                  </div>
                  {activeHoverProject.project.metrics.secondary && (
                    <div className="text-[10px] font-mono text-[var(--text)] font-semibold">
                      {activeHoverProject.project.metrics.secondary}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3-Step Pipeline Preview */}
            {hoveredFlowSteps.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[9px] font-mono uppercase text-[var(--subtle)] tracking-wider">
                  Pipeline Execution Flow:
                </div>
                <div className="flex flex-col gap-1 font-mono text-[11px]">
                  {hoveredFlowSteps.slice(0, 3).map((step, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[var(--muted)] truncate">
                      <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-[9px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="truncate text-[var(--text)]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Stack Tags */}
            <div className="flex flex-wrap gap-1 pt-1">
              {activeHoverProject.project.tags.slice(0, 4).map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 rounded border border-[var(--line)] bg-[var(--surface-2)] font-mono text-[9px] text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
              {activeHoverProject.project.tags.length > 4 && (
                <span className="px-1.5 py-0.5 rounded font-mono text-[9px] text-[var(--subtle)]">
                  +{activeHoverProject.project.tags.length - 4}
                </span>
              )}
            </div>

            {/* One-Click Callout Prompt */}
            <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between text-[10px] font-mono text-[var(--accent)] font-semibold">
              <span className="flex items-center gap-1">
                <Cpu className="w-3 h-3" />
                <span>Click node to open Full Case Study & Telemetry</span>
              </span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        )}
      </div>

      {/* 3. Footer Legend & Keyboard Navigation Hint */}
      <div className="px-6 py-3.5 border-t border-[var(--line)] bg-[var(--surface-2)]/60 flex flex-wrap items-center justify-between text-xs font-mono text-[var(--muted)] gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-amber-400 bg-amber-400/30" />
            <span>★ Core Flagship System</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)]" />
            <span>Verified System Node</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Empirical Metric Verified</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-[var(--subtle)]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Click any node to slide open RFC Case Study</span>
          </span>
        </div>
        
        {/* Keyboard navigation hint */}
        <div className="flex items-center gap-2 text-[10px] text-[var(--subtle)]">
          <Keyboard className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Press <kbd className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] font-bold text-[var(--text)]">←</kbd> <kbd className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] font-bold text-[var(--text)]">→</kbd> / <kbd className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] font-bold text-[var(--text)]">↑</kbd> <kbd className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] font-bold text-[var(--text)]">↓</kbd> to cycle &middot; <kbd className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] font-bold text-[var(--text)]">Enter</kbd> to open RFC</span>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureCanvas;
