import React, { useState, useEffect } from 'react';
import {
  Check,
  RotateCcw,
  Copy,
  ExternalLink,
  Play,
  Tv,
  Layers,
  ArrowDown,
  Activity,
  CheckCircle2
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { EXECUTIVE_DOSSIERS } from '../data/executiveDossiers';
import ArchitectureDiagram from './ArchitectureDiagram';

// Helper to convert watch/short YouTube URLs to embed format
const getYouTubeEmbedUrl = (url) => {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const matchWatch = url.match(/[?&]v=([^&]+)/);
  if (matchWatch) return `https://www.youtube.com/embed/${matchWatch[1]}?autoplay=1&mute=1`;
  const matchShort = url.match(/youtu\.be\/([^?&]+)/);
  if (matchShort) return `https://www.youtube.com/embed/${matchShort[1]}?autoplay=1&mute=1`;
  return url;
};

// Universal Cinema Player: Supports YouTube, MP4, GIF & Fallback Tactical HUD
// eslint-disable-next-line no-unused-vars
const MediaCinemaPlayer = ({ media, projectTitle, onTriggerSimulation }) => {
  if (media?.youtubeUrl) {
    const embedUrl = getYouTubeEmbedUrl(media.youtubeUrl);
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] overflow-hidden shadow-xl aspect-video w-full">
        <iframe
          src={embedUrl}
          title={media.title || `${projectTitle} Demo`}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (media?.mp4Url) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] overflow-hidden shadow-xl aspect-video w-full">
        <video
          src={media.mp4Url}
          controls
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (media?.gifUrl) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] overflow-hidden shadow-xl aspect-video w-full">
        <img
          src={media.gifUrl}
          alt={media.title || `${projectTitle} Demo`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Tactical Cinema HUD Simulation
  return (
    <div className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]/70 overflow-hidden shadow-xl aspect-[16/9] w-full flex flex-col justify-between p-4 sm:p-5 select-none group">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, var(--accent) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold text-[var(--text)] uppercase tracking-wider">
            {media?.badge || 'LIVE TELEMETRY STREAM // 1080P'}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--text)]/80 font-mono text-[9px] font-semibold">
          Interactive Telemetry Engine
        </span>
      </div>
      <div className="relative z-10 text-center space-y-2 max-w-md mx-auto my-auto">
        <div className="w-11 h-11 rounded-2xl bg-[var(--accent)]/15 border border-[var(--accent)] text-[var(--accent)] flex items-center justify-center mx-auto shadow-md">
          <Tv className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-display font-bold text-base text-[var(--text)] tracking-tight">
            {media?.title || `${projectTitle} Tactical Simulation`}
          </h4>
          <p className="text-xs text-[var(--muted)] leading-relaxed mt-0.5">
            {media?.caption || 'Simulated real-time packet ingestion and multi-tier pipeline routing.'}
          </p>
        </div>
      </div>
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[var(--line)]/60 font-mono text-[10px]">
        <span className="text-[var(--subtle)]">
          Status: Operational · Hardware Accelerated
        </span>
        <button
          onClick={onTriggerSimulation}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--text)] text-[var(--bg)] font-bold hover:bg-[var(--accent)] hover:text-white transition-all cursor-pointer shadow-xs"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>Launch Telemetry Trace</span>
        </button>
      </div>
    </div>
  );
};

// Interactive 3-Tier Architecture Visualizer (Spacious 2-column layout with ZERO truncation)
const ThreeTierVisualizer = ({ threeTiers }) => {
  if (!threeTiers?.tiers) return null;

  return (
    <div className="p-5 sm:p-6 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] space-y-5 shadow-sm">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[var(--accent)]" />
          <h3 className="font-display font-bold text-base text-[var(--text)] tracking-tight">
            {threeTiers.heading || 'System Architecture (3 Synchronized Tiers)'}
          </h3>
        </div>
        <p className="text-xs text-[var(--muted)]">
          {threeTiers.subtitle}
        </p>
      </div>

      <div className="space-y-3.5">
        {threeTiers.tiers.map((tier, tIdx) => (
          <div key={tIdx} className="space-y-2">
            <div className="p-3.5 sm:p-4 rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/60 space-y-2.5">
              <div className="flex items-center justify-between border-b border-[var(--line)]/50 pb-2">
                <span className="font-mono text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
                  {tier.name}
                </span>
                <span className="px-2 py-0.5 rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[9px] text-[var(--muted)] font-semibold">
                  {tier.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {tier.nodes.map((nodeName, nIdx) => (
                  <div
                    key={nIdx}
                    className="p-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono text-[11px] text-[var(--text)] font-medium transition-colors flex items-center gap-2 shadow-2xs"
                    title={nodeName}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span className="leading-tight">{nodeName}</span>
                  </div>
                ))}
              </div>
            </div>

            {tIdx < threeTiers.tiers.length - 1 && (
              <div className="flex items-center justify-center gap-2 py-0.5 text-[var(--accent)]">
                <div className="h-2 w-px bg-[var(--line)]" />
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                <div className="h-2 w-px bg-[var(--line)]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SIMULATION_CONFIGS = {
  // 0: lit-review-agents (Multi-Agent + LangGraph)
  0: {
    btnLabel: 'Run LangGraph Multi-Agent Trace',
    stages: [
      { idx: 0, delay: 250, log: { time: '+18ms', text: 'SearchAgent: Querying arXiv & Semantic Scholar APIs for "neural retrieval cold-start". 42 papers found.', type: 'info' } },
      { idx: 1, delay: 600, log: { time: '+45ms', text: 'FilterAgent: Applying citation threshold (>15) & semantic cosine filter (>0.78). 12 high-impact papers kept.', type: 'accent' } },
      { idx: 2, delay: 1000, log: { time: '+84ms', text: 'SynthesizerAgent: Generated comparative methodology matrix & draft review sections.', type: 'accent' } },
      { idx: 3, delay: 1400, log: { time: '+125ms', text: 'CritiqueAgent: Audited citations against paper abstract embeddings. 0 hallucinations found.', type: 'accent' } },
      { idx: 4, delay: 1750, log: { time: '+160ms', text: 'Redis Checkpoint: Graph state persisted to key "review:8492". 100% fault-tolerant resume verified.', type: 'success' } }
    ]
  },
  // 1: TwoTowerMovieRec (Deep Learning & RecSys)
  1: {
    btnLabel: 'Simulate Cold-Start Routing & Neural Retrieval',
    stages: [
      { idx: 0, delay: 250, log: { time: '+2.4ms', text: 'User Profile Intake: Ingested User #8492 rating history (total ratings: 3).', type: 'info' } },
      { idx: 1, delay: 550, log: { time: '+5.1ms', text: 'Hybrid Router: Evaluated rating volume (<10 ratings). Routed to Content-Similarity fallback.', type: 'accent' } },
      { idx: 2, delay: 900, log: { time: '+8.6ms', text: 'SentenceTransformers: Encoded recent user preference tags into 384-dim semantic space.', type: 'accent' } },
      { idx: 3, delay: 1250, log: { time: '+11.8ms', text: 'FAISS Search: Scanned item candidate pool via cosine dot product in 3.2ms.', type: 'accent' } },
      { idx: 4, delay: 1600, log: { time: '+14.2ms', text: 'Top-K Output: Returned 10 ranked recommendations. Cold-start recall@10 improved +245%!', type: 'success' } }
    ]
  },
  // 2: ChatArchive (Distributed Backend & Vector DB)
  2: {
    btnLabel: 'Run Async Celery / Qdrant Pipeline',
    stages: [
      { idx: 0, delay: 250, log: { time: '+14ms', text: 'FastAPI Gateway: Ingested chat stream payload. Raw record saved in PostgreSQL.', type: 'info' } },
      { idx: 1, delay: 550, log: { time: '+28ms', text: 'Celery Broker: Dispatched background job #task_481 to Redis queue.', type: 'info' } },
      { idx: 2, delay: 900, log: { time: '+54ms', text: 'Worker Node: spaCy pipeline extracted 4 named entities and sentiment score.', type: 'accent' } },
      { idx: 3, delay: 1300, log: { time: '+82ms', text: 'Embedding Model: Generated 384-dim dense vector representation.', type: 'accent' } },
      { idx: 4, delay: 1650, log: { time: '+105ms', text: 'Qdrant Persistence: Vector indexed with cosine distance. Search ready in <45ms.', type: 'success' } }
    ]
  },
  // 3: cortex-scan (Medical AI + Computer Vision)
  3: {
    btnLabel: 'Run Dual-Task Clinical Vision Inference',
    stages: [
      { idx: 0, delay: 250, log: { time: '+12ms', text: 'DICOM Ingestion: Preprocessed 1024x1024 radiologic chest scan and normalized pixel channels.', type: 'info' } },
      { idx: 1, delay: 600, log: { time: '+35ms', text: 'ResNet50 Backbone: Forward pass computed. Pneumonia diagnosis probability: 96.4% (ROC-AUC 0.98).', type: 'accent' } },
      { idx: 2, delay: 950, log: { time: '+68ms', text: 'Grad-CAM Engine: Backpropagated gradients through final conv layer (layer4.2.conv3).', type: 'accent' } },
      { idx: 3, delay: 1300, log: { time: '+95ms', text: 'Visual Saliency: Overlaid clinical attention heatmap highlighting bilateral consolidations.', type: 'accent' } },
      { idx: 4, delay: 1650, log: { time: '+120ms', text: 'U-Net Segmentation: Parallel MRI channel segmented brain tumor boundaries with 1.0 Dice score.', type: 'success' } }
    ]
  },
  // 6: course-catalog-mcp (MCP Server)
  6: {
    btnLabel: 'Run FastMCP Protocol & DAG Validation',
    stages: [
      { idx: 0, delay: 200, log: { time: '+4ms', text: 'MCP Transport: Claude sent JSON-RPC tool call "validate_course_prereqs(code=\'CS_402\')".', type: 'info' } },
      { idx: 1, delay: 500, log: { time: '+12ms', text: 'Schema Gate: Pydantic v2 validated parameter bounds and student transcript input.', type: 'info' } },
      { idx: 2, delay: 800, log: { time: '+22ms', text: 'NetworkX Graph: Traversed Directed Acyclic Graph (DAG) for curriculum dependencies.', type: 'accent' } },
      { idx: 3, delay: 1150, log: { time: '+32ms', text: 'Cycle Detection: Verified 0 cycles; confirmed prerequisite path [CS_101 -> CS_201 -> CS_402].', type: 'accent' } },
      { idx: 4, delay: 1450, log: { time: '+38ms', text: 'MCP Tool Response: Returned structured validation payload to Claude with 0ms hallucination.', type: 'success' } }
    ]
  },
  // 15: VIGIL-FLOOD (Real-Time IoT & Telemetry Failover)
  15: {
    btnLabel: 'Simulate Live WebSocket Ingestion & Failover',
    stages: [
      { idx: 0, delay: 200, log: { time: '+2ms', text: 'WebSocket Gateway: Ingested telemetry packet from River Sensor #042 (Water Level: 4.82m, Flow: 140 m3/s).', type: 'info' } },
      { idx: 1, delay: 500, log: { time: '+6ms', text: 'Moving-Average Filter: Evaluated 15-min rolling rate of rise (+0.35m/hr). Warning threshold: OK.', type: 'info' } },
      { idx: 2, delay: 850, log: { time: '+14ms', text: 'Hardware Fault Injection: Simulated physical river sensor signal loss (Heartbeat timeout 3000ms).', type: 'accent' } },
      { idx: 3, delay: 1200, log: { time: '+18ms', text: 'Autonomous Failover: Dead-man switch engaged. Ingestion switched to satellite synthetic aperture radar feed.', type: 'accent' } },
      { idx: 4, delay: 1550, log: { time: '+22ms', text: 'Dashboard Broadcast: Emergency telemetry stream maintained with 0ms alert downtime. 100% failover verified.', type: 'success' } }
    ]
  },
  // 16: Pydantic-Recovery-Router (AI Gateway & Guardrails)
  16: {
    btnLabel: 'Run Self-Healing Schema Validation Loop',
    stages: [
      { idx: 0, delay: 200, log: { time: '+5ms', text: 'AI Gateway: Intercepted raw LLM JSON response from upstream generation pipeline.', type: 'info' } },
      { idx: 1, delay: 500, log: { time: '+12ms', text: 'Pydantic Core: Schema validation error detected -> Missing required field "confidence_score", invalid type for "timestamp".', type: 'accent' } },
      { idx: 2, delay: 850, log: { time: '+28ms', text: 'Error Reflection Compiler: Generated minimal JSON schema error diff payload for micro-retry.', type: 'accent' } },
      { idx: 3, delay: 1250, log: { time: '+54ms', text: 'Self-Healing Retry Loop: LLM reprompted with exact error diff. Model corrected structure on 1st retry.', type: 'accent' } },
      { idx: 4, delay: 1600, log: { time: '+68ms', text: 'PostgreSQL Persistence: Validated payload committed to downstream database. 98% error reduction achieved.', type: 'success' } }
    ]
  }
};

// Eyebrow display mapping: Featured systems show sequence (01/03, 02/03, 03/03) with graceful fallback for 15 catalog items
const FEATURED_SYSTEM_DISPLAY = {
  2: { index: '01', total: '03' }, // ChatArchive
  15: { index: '02', total: '03' }, // VIGIL-FLOOD
  16: { index: '03', total: '03' }, // Pydantic-Recovery-Router
};

const CaseStudyModal = ({ projectId, onClose }) => {
  // Default to the visual 'architecture' view (5-second diagram scan -> 15-second bullet highlights)
  const [activeTab, setActiveTab] = useState('architecture');
  const [copied, setCopied] = useState(false);

  // Interactive Live Pipeline Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [simActiveStage, setSimActiveStage] = useState(null);
  const [showPayloadDiff, setShowPayloadDiff] = useState(false);

  const project = projects.find((p) => p.id === projectId);
  const displayMeta = FEATURED_SYSTEM_DISPLAY[project?.id] || { index: project?.index || '01', total: '15' };
  const dossier = EXECUTIVE_DOSSIERS[project?.id];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy;
  const flowBlock = caseStudy.blocks.find((b) => b.flowSteps);
  const flowSteps = flowBlock ? flowBlock.flowSteps : [];

  // Dynamic simulation configuration with custom overrides
  const simConfig = SIMULATION_CONFIGS[project.id] || {
    btnLabel: `Run ${project.title} Trace`,
    stages: flowSteps.map((step, idx) => ({
      idx,
      delay: 200 + idx * 300,
      log: {
        time: `+${idx * 18 + 12}ms`,
        text: `${step}: State verified. Operational contract satisfied.`,
        type: idx === flowSteps.length - 1 ? 'success' : (idx % 2 === 0 ? 'info' : 'accent')
      }
    }))
  };

  const handleCopySummary = async () => {
    const text = `${project.title}\n${caseStudy.lead}\nTechnology: ${project.tags.join(', ')}\n\n${caseStudy.blocks.map(b => b.title + ': ' + b.content).join('\n\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleRunSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setShowPayloadDiff(false);
    setSimulationLogs([{ time: '0.0ms', text: `Initiating runtime telemetry trace for ${project.title}...`, type: 'info' }]);

    simConfig.stages.forEach(({ idx, delay, log }) => {
      setTimeout(() => {
        setSimActiveStage(idx);
        setSimulationLogs((prev) => [...prev, log]);
        if (idx === simConfig.stages.length - 1) {
          setIsSimulating(false);
          setShowPayloadDiff(true);
        }
      }, delay);
    });
  };

  const handleResetSimulation = () => {
    setSimActiveStage(null);
    setIsSimulating(false);
    setShowPayloadDiff(false);
    setSimulationLogs([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-md transition-opacity"
      />

      {/* Slide-over Panel */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="caseStudyTitle"
        className="relative w-full max-w-2xl bg-[var(--bg)] border-l border-[var(--line)] shadow-2xl p-6 sm:p-10 overflow-y-auto z-10 flex flex-col justify-between animate-in slide-in-from-right duration-250"
      >
        <div className="space-y-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-sans font-semibold tracking-wide text-[var(--muted)] uppercase">
                Project
              </span>
              <span className="text-[var(--subtle)]">/</span>
              <span className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--line)] font-mono text-[11px] font-semibold text-[var(--text)]">
                {displayMeta.index} of {displayMeta.total}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/15 font-sans text-xs font-semibold transition-colors"
                  title="Open Live Production Web App"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] font-sans text-xs font-semibold transition-colors"
                title="View GitHub Source Repository"
              >
                <span>Source Repo</span>
                <ExternalLink className="w-3 h-3 text-[var(--muted)]" />
              </a>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] flex items-center justify-center text-lg cursor-pointer transition-colors ml-0.5"
                aria-label="Close case study"
              >
                &times;
              </button>
            </div>
          </div>

          {/* Project Header Block */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
              <span className="px-2.5 py-0.5 rounded-md border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] font-medium">
                {project.category}
              </span>
              {project.isFlagship && (
                <span className="px-2.5 py-0.5 rounded-md border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                  Core Flagship
                </span>
              )}
            </div>

            <h2
              id="caseStudyTitle"
              className="text-2xl sm:text-3xl font-sans font-bold tracking-[-0.025em] text-[var(--text)] leading-tight"
            >
              {project.title}
            </h2>

            <p className="text-[14px] sm:text-[15px] text-[var(--muted)] leading-[1.6] font-sans max-w-[58ch]">
              {caseStudy.lead}
            </p>
          </div>

          {/* Clean Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {caseStudy.tags.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] font-mono text-[11px] font-medium hover:text-[var(--text)] hover:border-[var(--text)]/30 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Executive Segmented Control Tabs (Clean Sans-Serif, Linear/Stripe aesthetic) */}
          <div
            role="tablist"
            className="grid grid-cols-2 gap-1 p-1 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] font-sans text-[13px]"
          >
            {[
              { id: 'architecture', label: 'Architecture' },
              { id: 'highlights', label: 'Key Highlights' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center justify-center ${activeTab === tab.id
                  ? 'bg-[var(--surface)] text-[var(--text)] font-semibold shadow-2xs border border-[var(--line)]'
                  : 'text-[var(--muted)] font-medium hover:text-[var(--text)]'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: Architecture (Visual Process Flow Diagram + Live Trace + Hero Metrics) */}
          {activeTab === 'architecture' && (
            <div className="space-y-4">
              {dossier ? (
                <>
                  {/* Visual SVG Process Flow Flowchart */}
                  <ArchitectureDiagram
                    projectId={project.id}
                    activeSimStage={simActiveStage}
                  />

                  {/* Compact Live Telemetry Trace Bar */}
                  <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <span className="font-sans font-semibold text-sm text-[var(--text)]">
                          Interactive Telemetry Simulation
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleRunSimulation}
                          disabled={isSimulating}
                          className={`px-3.5 py-1.5 rounded-lg font-sans text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${isSimulating
                            ? 'bg-[var(--surface-2)] text-[var(--subtle)] cursor-not-allowed'
                            : 'bg-[var(--text)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white'
                            }`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{isSimulating ? 'Tracing...' : simConfig.btnLabel}</span>
                        </button>
                        {simulationLogs.length > 0 && (
                          <button
                            onClick={handleResetSimulation}
                            className="p-1.5 rounded-lg border border-[var(--line)] text-xs text-[var(--muted)] hover:text-[var(--text)] cursor-pointer transition-colors"
                            title="Reset simulation"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {simulationLogs.length > 0 && (
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 font-mono text-xs space-y-1">
                        <div className="text-[10px] text-[var(--muted)] uppercase tracking-wider pb-1 border-b border-[var(--line)] flex items-center justify-between">
                          <span>Execution Stream</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">● Active</span>
                        </div>
                        <div className="space-y-1 max-h-36 overflow-y-auto pt-1">
                          {simulationLogs.map((log, lIdx) => (
                            <div key={lIdx} className="flex items-start gap-2 text-[11px]">
                              <span className="text-[var(--subtle)] shrink-0">{log.time}</span>
                              <span className={log.type === 'success' ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : log.type === 'accent' ? 'text-[var(--accent)]' : 'text-[var(--text)]'}>
                                {log.text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {showPayloadDiff && project.id === 2 && (
                      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5 space-y-2 animate-in fade-in duration-200 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                            Qdrant HNSW Vector Point Verified
                          </span>
                          <span className="text-[var(--muted)] text-[10px]">customer_support_v2</span>
                        </div>
                        <pre className="text-[11px] leading-tight overflow-x-auto text-[var(--text)] p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                          {`{
  "point_id": "7f8b9c2a-4d3e-4f1a",
  "dense_vector_dim": 384,
  "distance_metric": "Cosine",
  "payload": {
    "ticket_id": 481,
    "entities": ["FastAPI", "Celery", "Postgres"],
    "intent": "escalated_bug_report"
  }
}`}
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Hero Empirical Performance Metrics (Monochrome Card + Restrained Semantic Emerald Value) */}
                  {project.metrics && (
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                        <div className="text-2xl sm:text-[26px] font-sans font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
                          {project.metrics.primary}
                        </div>
                        <div className="text-[13px] font-sans font-medium text-[var(--muted)] mt-0.5">
                          {project.metrics.label}
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                        <div className="text-2xl sm:text-[26px] font-sans font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
                          {project.metrics.secondary}
                        </div>
                        <div className="text-[13px] font-sans font-medium text-[var(--muted)] mt-0.5">
                          {project.metrics.sublabel}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Fallback for catalog projects without custom dossier */
                <div className="space-y-4">
                  {caseStudy.threeTiers && (
                    <ThreeTierVisualizer threeTiers={caseStudy.threeTiers} />
                  )}
                  {project.metrics && (
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                        <div className="text-2xl font-sans font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
                          {project.metrics.primary}
                        </div>
                        <div className="text-[13px] font-sans font-medium text-[var(--muted)] mt-0.5">
                          {project.metrics.label}
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                        <div className="text-2xl font-sans font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
                          {project.metrics.secondary}
                        </div>
                        <div className="text-[13px] font-sans font-medium text-[var(--muted)] mt-0.5">
                          {project.metrics.sublabel}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Key Highlights (Linear / Stripe-Grade Typography & Single-Accent Discipline) */}
          {activeTab === 'highlights' && (
            <div className="space-y-4">
              {dossier?.highlights ? (
                <>
                  {/* Section 01: Problem & Solution */}
                  <div className="p-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3.5">
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-[var(--line)]/60">
                      <span className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--line)] font-mono text-[11px] font-semibold text-[var(--muted)]">
                        01
                      </span>
                      <h3 className="font-sans text-[15px] sm:text-base font-bold text-[var(--text)] tracking-tight">
                        Problem &amp; Architecture Fix
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {dossier.highlights.problemFix.map((item, idx) => (
                        <div
                          key={idx}
                          className="border-l-2 border-[var(--accent)] pl-3.5 space-y-0.5"
                        >
                          <div className="font-sans text-[13.5px] font-semibold text-[var(--text)] leading-snug">
                            {item.label}
                          </div>
                          <p className="font-sans text-[13px] text-[var(--muted)] leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section 02: Key Tech Choices */}
                  <div className="p-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3.5">
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-[var(--line)]/60">
                      <span className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--line)] font-mono text-[11px] font-semibold text-[var(--muted)]">
                        02
                      </span>
                      <h3 className="font-sans text-[15px] sm:text-base font-bold text-[var(--text)] tracking-tight">
                        Architecture Decisions
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {dossier.highlights.techChoices.map((tc, idx) => (
                        <div
                          key={idx}
                          className="border-l-2 border-[var(--line)] hover:border-[var(--accent)] pl-3.5 space-y-0.5 transition-colors"
                        >
                          <div className="font-sans text-[13.5px] font-semibold text-[var(--text)] leading-snug">
                            {tc.choice}
                          </div>
                          <p className="font-sans text-[13px] text-[var(--muted)] leading-relaxed">
                            {tc.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section 03: Verified Scale & Impact */}
                  <div className="p-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--line)]/60">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--line)] font-mono text-[11px] font-semibold text-[var(--muted)]">
                          03
                        </span>
                        <h3 className="font-sans text-[15px] sm:text-base font-bold text-[var(--text)] tracking-tight">
                          Verified Outcomes
                        </h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-md font-sans text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        Verified
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {dossier.highlights.impact.map((imp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 font-sans text-[13.5px] font-medium text-[var(--text)] leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                caseStudy.blocks.map((block, i) => (
                  <div key={i} className="p-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                    <h3 className="font-sans text-[15px] font-bold text-[var(--text)] tracking-tight">
                      {block.title}
                    </h3>
                    <p className="font-sans text-[13px] text-[var(--muted)] leading-relaxed">
                      {block.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Foot Actions */}
        <div className="pt-6 mt-6 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3 font-sans text-xs font-semibold">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">Copied to clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy summary</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold hover:bg-emerald-500/15 transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Launch Live App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--text)] text-[var(--bg)] font-semibold hover:bg-[#6d4bd1] dark:hover:bg-violet-600 hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore Source Repo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyModal;
