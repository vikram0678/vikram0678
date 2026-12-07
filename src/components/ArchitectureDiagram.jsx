import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  VIGIL_NODES_INFO,
  CHATARCHIVE_NODES_INFO,
  PYDANTIC_NODES_INFO
} from './diagrams/diagramNodesInfo';
import {
  VigilFloodVerticalSvg,
  VigilFloodHorizontalSvg
} from './diagrams/VigilFloodSvg';
import {
  ChatArchiveVerticalSvg,
  ChatArchiveHorizontalSvg
} from './diagrams/ChatArchiveSvg';
import {
  PydanticVerticalSvg,
  PydanticHorizontalSvg
} from './diagrams/PydanticRouterSvg';

/**
 * Unified Registry for Process Flow Architecture SVG Diagrams
 * - Native Vertical SVG fits 100% of drawer width (Zero horizontal scroll)
 * - Horizontal Landscape SVG launches cleanly in Expand Horizontal View modal
 */
const PROCESS_FLOW_REGISTRY = {
  2: {
    headerEyebrow: 'ChatArchive // High-Resolution Architecture View',
    title: 'ChatArchive Process Flow Architecture',
    subtitle: 'Interactive 3-stage pipeline from async FastAPI/Redis ingestion to Qdrant vector search',
    fullscreenTitle: 'Non-Blocking Ingestion → Celery Async Compute → Dual Storage & Search',
    VerticalSvg: ChatArchiveVerticalSvg,
    HorizontalSvg: ChatArchiveHorizontalSvg,
    nodesInfo: CHATARCHIVE_NODES_INFO,
    defaultNode: 'celery'
  },
  15: {
    headerEyebrow: 'VIGIL-FLOOD // High-Resolution Architecture View',
    title: 'VIGIL-FLOOD Process Flow Architecture',
    subtitle: 'Interactive 3-stage pipeline from IMD/IoT ingestion to CAP-SACHET emergency alerts',
    fullscreenTitle: 'Multi-Source Ingestion → Dual-Hazard AI → Tactical Warning Dissemination',
    VerticalSvg: VigilFloodVerticalSvg,
    HorizontalSvg: VigilFloodHorizontalSvg,
    nodesInfo: VIGIL_NODES_INFO,
    defaultNode: 'ai_engine'
  },
  16: {
    headerEyebrow: 'Pydantic-Recovery-Router // High-Resolution Architecture View',
    title: 'Pydantic-Recovery-Router Process Flow Architecture',
    subtitle: 'Interactive 3-stage pipeline from Rust AST schema gate to self-healing retry loops',
    fullscreenTitle: 'AI Stream Ingress → Validation Routing & Reflection Loop → Clean SQL Sink',
    VerticalSvg: PydanticVerticalSvg,
    HorizontalSvg: PydanticHorizontalSvg,
    nodesInfo: PYDANTIC_NODES_INFO,
    defaultNode: 'core'
  }
};

const ArchitectureDiagram = ({ projectId, activeSimStage = null, onSelectNode }) => {
  const entry = PROCESS_FLOW_REGISTRY[projectId];
  const [selectedByProject, setSelectedByProject] = useState({});
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!entry) return null;

  const selectedId = selectedByProject[projectId] || entry.defaultNode;
  const activeInfo = entry.nodesInfo[selectedId] || entry.nodesInfo[entry.defaultNode];
  const VerticalSvgComponent = entry.VerticalSvg;
  const HorizontalSvgComponent = entry.HorizontalSvg;

  const handleSelect = (nodeId) => {
    setSelectedByProject((prev) => ({ ...prev, [projectId]: nodeId }));
    if (onSelectNode) {
      onSelectNode(entry.nodesInfo[nodeId]);
    }
  };

  return (
    <>
      <div className="p-4 sm:p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4 transition-all">
        {/* Header with Fullscreen Expand Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)]/60 pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-sans font-bold text-[15px] sm:text-base text-[var(--text)] tracking-tight">
                {entry.title}
              </h3>
            </div>
            <p className="font-sans text-xs text-[var(--muted)]">
              {entry.subtitle}
            </p>
          </div>

          <button
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-sans text-xs font-semibold border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            title="Expand horizontal widescreen diagram"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand Horizontal</span>
          </button>
        </div>

        {/* Native Vertical Top-to-Bottom SVG Diagram (Zero horizontal scroll, crisp legibility) */}
        <div className="rounded-xl border border-[var(--line)] bg-white/95 dark:bg-[#0f172a] p-2.5 sm:p-4">
          <VerticalSvgComponent
            selectedNode={selectedId}
            onSelectNode={handleSelect}
            activeSimStage={activeSimStage}
          />
        </div>

        {/* Interactive 1-Line Node Inspector */}
        {activeInfo && (
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/60 border-l-2 border-l-[var(--accent)] space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-sans font-semibold text-[13.5px] text-[var(--text)] flex items-center gap-2">
                <span>{activeInfo.title}</span>
                <span className="font-mono text-[11px] font-medium text-[var(--muted)]">
                  ({activeInfo.tech})
                </span>
              </span>
              <span className="font-sans text-[11px] text-[var(--muted)]">
                Click any node above
              </span>
            </div>
            <p className="font-sans text-[13px] text-[var(--muted)] leading-relaxed">
              {activeInfo.info}
            </p>
          </div>
        )}
      </div>

      {/* Fullscreen Horizontal Landscape Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-6xl rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl p-5 sm:p-8 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <div className="space-y-0.5">
                <div className="font-mono text-[11px] font-bold text-[var(--accent)] uppercase tracking-wider">
                  {entry.headerEyebrow}
                </div>
                <h4 className="font-display font-bold text-lg text-[var(--text)]">
                  {entry.fullscreenTitle}
                </h4>
              </div>
              <button
                onClick={() => setIsFullscreen(false)}
                className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] flex items-center justify-center hover:border-[var(--accent)] cursor-pointer transition-colors"
                aria-label="Close expanded architecture"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-white dark:bg-[#0f172a] p-4 sm:p-6 overflow-x-auto">
              <HorizontalSvgComponent
                selectedNode={selectedId}
                onSelectNode={handleSelect}
                activeSimStage={activeSimStage}
              />
            </div>

            {activeInfo && (
              <div className="p-4 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface-2)]/70 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-sm text-[var(--text)]">
                    {activeInfo.title} <span className="font-mono text-xs text-[var(--muted)] font-normal">({activeInfo.tech})</span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text)]/85 mt-0.5">
                    {activeInfo.info}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ArchitectureDiagram;
